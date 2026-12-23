/* EnglishVerse – CHẾ ĐỘ PILOT NGHIÊN CỨU (ghi nhận + lưu tập trung). Người chơi thường KHÔNG bị ghi gì.
   BẬT: học sinh nhập MÃ HỌC SINH (vd. VG-K7M2-Q9XP, giáo viên tạo ở docs/pilot/test.html) vào ô mã mời khi mở game,
   hoặc mở link …/index.html?pilot=1 rồi nhập mã. Mã vừa là "chìa khoá" vào game, vừa là mã người tham gia trong dữ liệu.
   - MÁY CHỦ (Supabase, cài bằng docs/setup/pilot.sql): tiến độ game + dữ liệu tự gửi lên mỗi ~30 giây và khi thoát.
     Thoát trình duyệt / xoá dữ liệu / đổi máy: nhập lại mã là chơi tiếp đúng chỗ cũ. Không cần xuất file.
     Nhóm đối chứng (C) chưa được mở game thì nhập mã sẽ thấy thông báo chờ.
   - Chưa cài máy chủ: chạy kiểu cũ – dữ liệu nằm trên máy, xuất bằng nút 🧪.
   - Không thu tên thật. Ghi: mỗi lần nói khi đánh quái (đề, câu đích, máy nghe được gì, Perfect/Good/Weak/Miss), hội thoại NPC (nói hay bấm),
     từng bước nhiệm vụ Voice Guard, thẻ nhận được, mỗi lần thẻ lên ⭐, lên cấp; thời gian chơi THẬT (chỉ tính khi màn hình mở và có thao tác trong 60 giây).
   API: PILOT.on() · PILOT.log(kind, obj) · PILOT.cast(task, alts, acc, err) · PILOT.xpMul() · PILOT.open() · PILOT.login(code) · PILOT.why(r) */
const PILOT = (function () {
  const KEY = "ev_pilot", VER = 1, IDLE = 60, BEAT = 5, GAP = 30 * 60, SYNC = 30;
  const SKIP = ["ev_pilot", "ev_pcode", "ev_psync", "ev_pbest", "ev_invite", "ev_qa", "ev_vgtest"];   // khoá KHÔNG đưa vào bản lưu game
  let P = null; try { P = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
  const q = new URLSearchParams(location.search);
  if (!P && q.has("pilot")) P = { v: VER, id: "", group: q.get("group") || "", created: Date.now(), cfg: { xp: Math.max(0.5, Math.min(3, +q.get("xp") || 1)) }, act: 0, sessions: [], ev: [] };
  const on = () => !!(P && P.id);
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let CODE = lsGet("ev_pcode") || "", ready = false, syncAt = 0, syncMsg = "", lastSnap = "", lastData = "", nextSync = 0;

  /* ---------- máy chủ ---------- */
  async function rpc(fn, args, keep) {   // → { ok, val } · { err: "noserver" | "offline" }
    try {
      const ac = new AbortController(); setTimeout(() => ac.abort(), 12000);
      const r = await fetch(SUPABASE_URL + "/rest/v1/rpc/" + fn, { method: "POST", keepalive: !!keep, signal: keep ? undefined : ac.signal,
        headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "application/json" }, body: JSON.stringify(args) });
      if (r.status === 404) return { err: "noserver" };
      if (!r.ok) return { err: "offline" };
      return { ok: true, val: await r.json() };
    } catch (e) { return { err: "offline" }; }
  }
  const gameKeys = () => { try { return Object.keys(localStorage).filter(k => /^ev_/.test(k) && SKIP.indexOf(k) < 0); } catch (e) { return []; } };
  function snapshot() { const o = {}; gameKeys().forEach(k => { const v = lsGet(k); if (v != null && v.length < 300000) o[k] = v; }); return o; }
  /* 23/12 SỬA LỖI "vào lại bị về Lv.1": nạp bản lưu máy chủ xong thì trang tự tải lại; lúc trang đóng, game lưu lần cuối (pagehide → saveNow)
     → ghi đè bản TRỐNG trong bộ nhớ lên bản vừa nạp, rồi lần mở sau gửi bản trống đó lên máy chủ. Nay:
     ① freeze(): sau khi nạp, chặn mọi lần ghi ev_… cho tới khi trang tải lại;
     ② lưới an toàn: nhớ mức tiến độ cao nhất (cấp + bài Voice Guard + số thẻ). Bản sắp gửi THẤP hơn → không gửi, lấy lại bản máy chủ. */
  function freeze() { window.EV_NOSAVE = true; const o = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) { if (/^ev_/.test(k)) return; return o.call(this, k, v); }; }
  function prog(o) {   // mức tiến độ của 1 bản lưu: cấp ×1000 + bài Voice Guard ×100 + bước + số thẻ (chỉ tăng, không giảm)
    let s = null, c = []; try { s = JSON.parse((o && o.ev_save) || "null"); c = JSON.parse((o && o.ev_cards) || "[]"); } catch (e) {}
    if (!s) return 0; const v = s.vg || {};
    return (s.level || 1) * 1000 + (v.done ? 500 : (v.l || 0) * 100 + (v.s || 0) * 10) + Math.min(9, (c.length || 0) >> 2);
  }
  const best = () => +lsGet("ev_pbest") || 0;
  function apply(r) {   // đưa bản lưu trên máy chủ vào máy này (xoá tiến độ của người trước)
    gameKeys().forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
    if (r.save) Object.keys(r.save).forEach(k => /^ev_/.test(k) && SKIP.indexOf(k) < 0 && lsSet(k, r.save[k]));
    const d = r.data && r.data.ev ? r.data : null; if (d) { delete d.summary; delete d.items; }
    P = d || { v: VER, id: r.code, group: r.grp, created: Date.now(), cfg: {}, act: 0, sessions: [], ev: [] };
    P.id = r.code; P.group = r.grp; P.cfg = Object.assign({}, P.cfg, { xp: Math.max(0.5, Math.min(3, +r.xp || 1)) }); P.srv = 1;
    lsSet(KEY, JSON.stringify(P)); lsSet("ev_pcode", r.code); lsSet("ev_psync", String(r.save_t || 0)); CODE = r.code;
    lsSet("ev_pbest", String(prog(r.save))); freeze();   // sau đây trang sẽ tải lại: không để game ghi đè
  }
  async function login(code) {   // → { ok } · { err: "unknown" | "locked" | "offline" | "noserver" }
    code = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
    const r = await rpc("pilot_login", { p_code: code });
    if (!r.ok) return r; if (!r.val) return { err: "unknown" }; if (!r.val.play) return { err: "locked" };
    if (needPre(r.val)) return { err: "pre" };
    apply(r.val); return { ok: true, fresh: !r.val.save };
  }
  /* 17/12: máy chủ đã chạy CẬP NHẬT 3 (docs/setup/pilot-update-3.sql) → chưa nộp bài nói TRƯỚC thì chưa vào game (giáo viên tắt "gate" để mở ngoại lệ).
     Máy chủ cũ không có pre_done → không khoá. */
  const needPre = v => v && v.gate !== false && v.pre_done === false;
  const HUB = "docs/pilot/hoc-sinh.html";
  const why = r => ({ pre: "Em làm BÀI NÓI TRƯỚC rồi mới vào game nhé. / Do the speaking test first.",
    unknown: "Mã chưa đúng, em kiểm tra lại nhé. / This code is not right.",
    locked: "Em thuộc nhóm làm bài kiểm tra trước – game sẽ mở cho em sau buổi kiểm tra cuối. Cảm ơn em! / The game opens for you after the last test.",
    offline: "Không kết nối được máy chủ. Em kiểm tra wifi / 4G rồi thử lại nhé. / No connection, try again.",
    noserver: "Máy chủ pilot chưa được cài (docs/setup/pilot.sql). Báo thầy/cô nhé." })[r && r.err] || "Có lỗi, thử lại nhé.";
  function payload() { return Object.assign({}, P, { summary: summary(), items: items() }); }
  /* 15/12 sửa lỗi "đang chơi tự tải lại trang, về quảng trường": trước đây 2 lần gửi có thể chạy chồng nhau (đồng hồ 30 giây + lúc ẩn app),
     lần gửi cũ tới máy chủ sau bị báo "stale" (cũ hơn) → game tưởng MÁY KHÁC vừa lưu → tải lại trang. Nay: mỗi lúc chỉ 1 lần gửi,
     và nhớ các mốc thời gian chính máy này đã gửi: bản trên máy chủ là của mình thì không tải lại. */
  const mine = [];   // mốc save_t máy này đã gửi (20 mốc gần nhất)
  let pushing = null, pushAgain = false;
  function push(keep) {
    if (keep) return pushNow(true);   // trang sắp đóng: gửi ngay, không chờ
    if (pushing) { pushAgain = true; return pushing; }
    pushing = pushNow(false).finally(() => { pushing = null; if (pushAgain) { pushAgain = false; push(); } });
    return pushing;
  }
  async function pushNow(keep) {   // gửi bản lưu game (nếu đổi) + dữ liệu nghiên cứu (nếu đổi)
    if (!ready || !CODE || !on()) return;
    try { if (typeof saveNow === "function") saveNow(); } catch (e) {}
    store();
    const s = JSON.stringify(snapshot()), d = JSON.stringify(payload()), t = Date.now();
    if (s === lastSnap && d === lastData) return;
    if (s !== lastSnap) { const pg = prog(JSON.parse(s));
      if (pg < best()) { log("save_guard", { local: pg, best: best() }); syncMsg = "⚠️ Đang lấy lại tiến độ đã lưu…"; return restore(); }
      if (pg > best()) lsSet("ev_pbest", String(pg)); }
    const args = { p_code: CODE, p_save: s === lastSnap ? null : JSON.parse(s), p_save_t: t, p_data: d === lastData ? null : JSON.parse(d) };
    if (args.p_save) { mine.push(t); if (mine.length > 20) mine.shift(); }
    const r = await rpc("pilot_sync", args, keep && JSON.stringify(args).length < 60000);
    if (!r.ok) { syncMsg = "⚠️ Chưa gửi được (mất mạng?) – sẽ thử lại"; return; }
    if (r.val === "ok") { if (args.p_save) { lastSnap = s; lsSet("ev_psync", String(t)); } if (args.p_data) lastData = d; syncAt = Date.now(); syncMsg = ""; }
    else if (r.val === "stale") check();   // máy khác vừa lưu bản mới hơn → lấy bản đó về
    else if (r.val === "locked") lockScreen();
    else syncMsg = "⚠️ Máy chủ trả lời: " + r.val;
  }
  let restoring = false;
  async function restore() {   // bản trên máy thấp hơn tiến độ đã lưu → nạp lại bản máy chủ (1 lần mỗi trang)
    if (restoring) return; restoring = true;
    const r = await rpc("pilot_login", { p_code: CODE });
    if (r.ok && r.val && r.val.save && prog(r.val.save) >= best()) { apply(r.val); location.reload(); return; }
    lsSet("ev_pbest", "0"); restoring = false;   // máy chủ cũng không có bản cao hơn: thôi chặn
  }
  async function check() {   // mỗi lần mở game: lấy nhóm / EXP mới nhất; máy chủ có bản mới hơn (chơi ở máy khác) → dùng bản đó
    const r = await rpc("pilot_login", { p_code: CODE });
    if (!r.ok) { if (r.err === "noserver") return; setTimeout(check, 20000); return; }   // mất mạng: chưa gửi gì cho tới khi kiểm tra được
    if (!r.val) { syncMsg = "⚠️ Mã " + CODE + " không còn trên máy chủ"; return; }
    if (!r.val.play) return lockScreen();
    if (needPre(r.val)) return lockScreen("pre");
    const st = +r.val.save_t || 0;
    if (st > (+lsGet("ev_psync") || 0)) {
      if (mine.indexOf(st) >= 0) { lsSet("ev_psync", String(st)); lastSnap = ""; }   // bản mới nhất trên máy chủ do chính máy này gửi: không tải lại, gửi lại bản hiện tại
      else { apply(r.val); location.reload(); return; } }   // máy khác (đổi máy) vừa lưu → dùng bản đó
    if (!best() && r.val.save) lsSet("ev_pbest", String(prog(r.val.save)));   // máy đã đăng nhập từ trước bản sửa 23/12
    P.group = r.val.grp; P.cfg.xp = Math.max(0.5, Math.min(3, +r.val.xp || 1)); P.srv = 1; store();
    ready = true; push();
  }
  function lockScreen(k) {
    const o = document.createElement("div"); o.style.cssText = "position:fixed;inset:0;z-index:120;display:flex;align-items:center;justify-content:center;padding:16px;background:#0b1024;color:#fff;text-align:center;font:16px system-ui";
    o.innerHTML = k === "pre" ? "<div style='max-width:360px'><div style='font-size:44px'>🎙️</div><p><b>Em làm BÀI NÓI TRƯỚC đã nhé!</b><br>Làm xong bài nói, em quay lại đây là vào game được.</p>" +
        "<p><a href='" + HUB + "?c=" + encodeURIComponent(CODE) + "' style='display:inline-block;background:#0ca678;color:#fff;padding:12px 20px;border-radius:12px;font-weight:700;text-decoration:none'>▶ Làm bài nói trước</a></p><p style='opacity:.7'>Mã: " + esc(CODE) + "</p><button id='plOut' style='font-size:15px;padding:8px 18px'>Đổi mã khác</button></div>"
      : "<div style='max-width:360px'><div style='font-size:44px'>⏳</div><p>" + esc(why({ err: "locked" })) + "</p><p style='opacity:.7'>Mã: " + esc(CODE) + "</p><button id='plOut' style='font-size:15px;padding:8px 18px'>Đổi mã khác</button></div>";
    document.body.appendChild(o); o.querySelector("#plOut").onclick = signOut;
  }
  function signOut() {
    window.EV_NOSAVE = true;
    [...gameKeys(), "ev_pilot", "ev_pcode", "ev_psync", "ev_pbest"].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
    location.href = location.pathname + (q.has("pilot") ? "?pilot=1" : "");
  }
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let dirty = false, lastIn = Date.now() / 1000;
  function store() { if (!P) return; try { localStorage.setItem(KEY, JSON.stringify(P)); dirty = false; } catch (e) {} }
  const lv = () => (typeof save !== "undefined" && save && save.level) || 1;
  function sess() {   // phiên chơi: cách nhau > 30 phút là phiên mới
    const now = Math.round(Date.now() / 1000), S = P.sessions[P.sessions.length - 1];
    if (!S || now - S.e > GAP) { P.sessions.push({ s: now, e: now, a: 0 }); P.ev.push({ t: now * 1000, a: P.act, lv: lv(), k: "session", n: P.sessions.length }); }
    else S.e = now;
    return P.sessions[P.sessions.length - 1];
  }
  function log(k, o) {
    if (!on()) return; sess();
    P.ev.push(Object.assign({ t: Date.now(), a: P.act, lv: lv(), k }, o || {})); dirty = true;
  }
  function cast(task, alts, acc, err) {
    if (!on() || !task) return;
    log("cast", { task: task.type, target: task.target || "", card: task.card || "", heard: (alts && alts[0]) || "", alt2: (alts && alts[1]) || "", acc: acc == null ? null : acc,
      grade: acc == null ? "silent" : acc === 1 ? "perfect" : acc >= 0.7 ? "good" : acc > 0 ? "weak" : "miss", err: err || "", know: task.know ? 1 : 0, read: task.read ? 1 : 0 });
  }
  /* thời gian chơi thật: cộng 5 giây mỗi nhịp nếu tab đang mở + có chạm / phím trong 60 giây gần nhất */
  ["pointerdown", "keydown", "touchstart"].forEach(e => addEventListener(e, () => { lastIn = Date.now() / 1000; }, true));
  setInterval(() => {
    if (!on()) return;
    if (document.visibilityState === "visible" && Date.now() / 1000 - lastIn < IDLE) { P.act += BEAT; sess().a += BEAT; dirty = true; }
    if (dirty) store();
    if (Date.now() >= nextSync) { nextSync = Date.now() + SYNC * 1000; push(); }   // gửi lên máy chủ ~30 giây / lần
  }, BEAT * 1000);
  addEventListener("pagehide", () => { if (on()) { log("pause", {}); store(); push(true); } });
  document.addEventListener("visibilitychange", () => { if (on() && document.visibilityState === "hidden") { log("pause", {}); store(); push(true); } });

  /* ---------- tổng hợp ---------- */
  const min = s => Math.round(s / 6) / 10;
  function items() {   // 18 mục của nhiệm vụ Voice Guard: lúc nhận, số lần luyện khi đánh quái, sao cuối
    const all = typeof VG !== "undefined" ? VG.all() : [];
    return all.map(c => {
      const got = P.ev.find(e => e.k === "card" && e.id === c.id), casts = P.ev.filter(e => e.k === "cast" && e.card === c.id), heardAcc = casts.filter(e => e.acc != null);
      return { item: c.id, type: c.t, word: c.w, lesson: c.li + 1, got_min: got ? min(got.a) : "", stars: (typeof save !== "undefined" && save.mastery && save.mastery[c.id]) || 0,
        cast_n: casts.length, cast_good: casts.filter(e => e.acc >= 0.7).length, cast_mean_acc: heardAcc.length ? Math.round(heardAcc.reduce((a, e) => a + e.acc, 0) / heardAcc.length * 100) / 100 : "",
        stars_events: P.ev.filter(e => e.k === "star" && e.id === c.id).length };
    });
  }
  function summary() {
    const ev = P.ev, casts = ev.filter(e => e.k === "cast"), g = k => casts.filter(e => e.grade === k).length;
    const lvAt = L => { const e = ev.find(x => x.k === "level" && x.lv >= L); return e ? min(e.a) : ""; };
    const vg = typeof save !== "undefined" && save.vg, vgDone = ev.find(e => e.k === "vg_done");
    const steps = ev.filter(e => e.k === "vg_step"), npc = ev.filter(e => e.k === "npc");
    const its = items(), types = ["repeat", "name", "listen", "answer", "build", "fill", "sounds", "ask"];
    const r = { participant: P.id, group: P.group, started: new Date(P.created).toISOString(), xp_mul: P.cfg.xp, active_min: min(P.act), sessions: P.sessions.length,
      final_level: lv(), vg_done: vg && vg.done > 0 ? 1 : 0, vg_done_min: vgDone ? min(vgDone.a) : "", lv2_min: lvAt(2), lv3_min: lvAt(3), lv4_min: lvAt(4), lv5_min: lvAt(5),
      speak_total: casts.length, perfect: g("perfect"), good: g("good"), weak: g("weak"), miss: g("miss"), silent: g("silent"),
      speak_good_rate: casts.length ? Math.round((g("perfect") + g("good")) / casts.length * 100) / 100 : "",
      vg_steps_voice: steps.filter(e => e.by === "voice").length, vg_steps_tap: steps.filter(e => e.by === "tap").length,
      npc_voice: npc.filter(e => e.by === "voice").length, npc_tap: npc.filter(e => e.by === "tap").length,
      cards_owned: typeof owned !== "undefined" ? owned.length : "", target_cards: its.filter(i => i.got_min !== "").length,
      target_stars_mean: its.length ? Math.round(its.reduce((a, i) => a + i.stars, 0) / its.length * 100) / 100 : "",
      target_2star: its.filter(i => i.stars >= 2).length };
    types.forEach(t => { const c = casts.filter(e => e.task === t); r["n_" + t] = c.length; r["good_" + t] = c.filter(e => e.acc >= 0.7).length; });
    return r;
  }
  const csvCell = v => { v = v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  const toCsv = rows => { if (!rows.length) return ""; const H = Object.keys(rows[0]); rows.forEach(r => Object.keys(r).forEach(k => H.indexOf(k) < 0 && H.push(k)));
    return "﻿" + [H.join(",")].concat(rows.map(r => H.map(h => csvCell(r[h])).join(","))).join("\n"); };
  function eventRows() {
    let sN = 0; return P.ev.map(e => { if (e.k === "session") sN = e.n; const { t, a, lv, k, ...o } = e;
      return { participant: P.id, time: new Date(t).toISOString(), active_min: min(a), session: sN, level: lv, kind: k, task: o.task || "", target: o.target || "", card: o.card || o.id || "", heard: o.heard || "", acc: o.acc == null ? "" : o.acc, grade: o.grade || "", by: o.by || "", detail: o }; });
  }
  function pack() {
    store();
    const stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "");
    return { json: { file: "EV_" + P.id + "_" + stamp + ".json", type: "application/json", text: JSON.stringify(Object.assign({}, P, { summary: summary(), items: items(), save: { level: lv(), vg: (typeof save !== "undefined" && save.vg) || null, mastery: (typeof save !== "undefined" && save.mastery) || {}, cards: typeof owned !== "undefined" ? owned : [] } }), null, 1) },
      events: { file: "EV_" + P.id + "_events.csv", type: "text/csv", text: toCsv(eventRows()) },
      summary: { file: "EV_" + P.id + "_summary.csv", type: "text/csv", text: toCsv([summary()]) },
      items: { file: "EV_" + P.id + "_items.csv", type: "text/csv", text: toCsv(items().map(i => Object.assign({ participant: P.id }, i))) } };
  }
  function download(f) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([f.text], { type: f.type + ";charset=utf-8" })); a.download = f.file; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
  async function shareAll() {
    const F = pack(), files = Object.values(F).map(f => new File([f.text], f.file, { type: f.type }));
    try { if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files, title: "EnglishVerse pilot " + P.id }); log("export", { how: "share" }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    download(F.json); log("export", { how: "download" });   // máy không chia sẻ được: tải file JSON (đủ mọi thứ, trang gộp dữ liệu đọc được)
  }

  /* ---------- giao diện (chỉ hiện ở chế độ pilot) ---------- */
  const css = `#plBtn{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:116px;width:44px;height:44px;border-radius:50%;border:0;font-size:20px;z-index:5;background:linear-gradient(180deg,#3a4677,#1b2340);box-shadow:inset 0 0 0 2px #38d9a9,0 3px 0 #0b5d4a}
#plOver{position:fixed;inset:0;z-index:40;display:none;align-items:center;justify-content:center;background:rgba(5,8,20,.75);padding:12px}
#plOver .ev-panel{width:min(100%,420px)} #plOver .ev-in{padding:14px;color:var(--ev-fg);max-height:88vh;overflow:auto}
#plOver input{width:100%;font:700 20px system-ui;padding:8px 10px;border-radius:8px;border:1px solid var(--ev-line);background:#10162d;color:#fff;text-transform:uppercase;box-sizing:border-box}
#plOver .k{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:14px} #plOver .k b{color:#38d9a9}
#plOver .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px} #plOver .row .ev-btn{flex:1 1 140px}
#plOver .note{font-size:12px;color:var(--ev-mut);margin-top:8px;line-height:1.4}`;
  let ui = false;
  function initUI() {
    if (ui || !P) return; ui = true;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const o = document.createElement("div"); o.id = "plOver"; o.innerHTML = '<div class="ev-panel"><div class="ev-in" id="plIn"></div></div>'; document.body.appendChild(o);
    const b = document.createElement("button"); b.id = "plBtn"; b.textContent = "🧪"; b.title = "Pilot"; b.onclick = e => { e.stopPropagation(); open(); }; document.body.appendChild(b);
  }
  function show(html) { initUI(); $("plIn").innerHTML = html; $("plOver").style.display = "flex"; }
  function hide() { const o = $("plOver"); if (o) o.style.display = "none"; }
  function setup() {   // lần đầu: nhập MÃ HỌC SINH (không nhập tên thật)
    show(`<div class="ev-title">🧪 Pilot · Mã học sinh</div>
      <p style="font-size:14px">Nhập mã thầy/cô phát (vd. <b>VG-K7M2-Q9XP</b>). <b>Không nhập tên thật.</b></p>
      <input id="plId" maxlength="20" placeholder="VG-XXXX-XXXX" autocomplete="off"><div class="note" id="plMsg">Tiến độ tự lưu lên máy chủ: thoát ra, vào lại hay đổi máy chỉ cần nhập lại mã này.</div>
      <div class="row"><button class="ev-btn" id="plOk">Bắt đầu</button></div>`);
    $("plOk").onclick = async () => { const v = ($("plId").value || "").trim().toUpperCase().replace(/\s+/g, "");
      if (!/^[A-Z0-9_-]{2,20}$/.test(v)) { $("plMsg").textContent = "Mã chưa hợp lệ: chỉ chữ / số."; return; }
      $("plOk").disabled = true; $("plMsg").textContent = "Đang kiểm tra…";
      const r = await login(v);
      if (r.ok) { location.reload(); return; }
      if (r.err === "noserver") {   // chưa cài máy chủ: chạy kiểu cũ, dữ liệu chỉ trên máy
        P.id = v; P.created = Date.now(); store(); log("start", { ua: navigator.userAgent.slice(0, 160), sr: !!(window.SpeechRecognition || window.webkitSpeechRecognition), xp: P.cfg.xp, url: location.pathname, srv: 0 }); hide(); return; }
      $("plOk").disabled = false; $("plMsg").textContent = why(r); };
  }
  function open() {
    if (!P) return; if (!P.id) return setup();
    if (CODE) {   // 17/12: có máy chủ → dữ liệu tự gửi về, học sinh dùng máy riêng → chỉ còn mã + Đăng xuất (khi nhập nhầm mã); số liệu xem ở trang giáo viên
      show(`<div class="ev-title">🧪 ${esc(P.id)}</div><div class="note">${esc(syncMsg || (syncAt ? "☁️ Đã lưu lúc " + new Date(syncAt).toLocaleTimeString().slice(0, 5) : "☁️ Đang kết nối…"))}</div>
        <div class="row"><button class="ev-btn alt" id="plRs">🚪 Đăng xuất</button><button class="ev-btn" id="plX">Đóng</button></div>
        <div class="note">Chỉ đăng xuất khi em nhập nhầm mã. Tiến độ đã lưu trên máy chủ: nhập lại mã là chơi tiếp.</div>`);
      $("plX").onclick = hide;
      $("plRs").onclick = async () => { if (!confirm("Đăng xuất mã " + CODE + " khỏi máy này?")) return;
        $("plRs").disabled = true; lastSnap = lastData = ""; await push();
        if (syncMsg && !confirm("Chưa gửi được lần cuối (mất mạng?). Vẫn đăng xuất? Phần chơi từ lần lưu trước sẽ mất.")) { $("plRs").disabled = false; return; }
        signOut(); };
      return;
    }
    const s = summary(), vg = typeof save !== "undefined" && save.vg;
    const row = (k, v) => `<div class="k"><span>${k}</span><b>${esc(v)}</b></div>`;
    show(`<div class="ev-title">🧪 Pilot · ${esc(P.id)}</div>
      ${row("Thời gian chơi thật", s.active_min + " phút · " + s.sessions + " buổi")}
      ${row("Cấp hiện tại", "Lv." + s.final_level + (P.cfg.xp !== 1 ? " (EXP ×" + P.cfg.xp + ")" : ""))}
      ${row("Nhiệm vụ Voice Guard", vg && vg.done > 0 ? "✅ Xong ở phút " + s.vg_done_min : "Bài " + ((vg && vg.l) || 0) + "/4")}
      ${row("Thẻ mục tiêu / ⭐⭐", s.target_cards + "/18 · " + s.target_2star + " thẻ ⭐⭐")}
      ${row("Lượt nói khi đánh quái", s.speak_total + " (Perfect " + s.perfect + " · Good " + s.good + " · Weak " + s.weak + " · Miss " + s.miss + ")")}
      ${row("Số sự kiện đã ghi", P.ev.length)}
      ${CODE ? row("☁️ Máy chủ", syncMsg || (syncAt ? "Đã lưu lúc " + new Date(syncAt).toLocaleTimeString().slice(0, 5) : "Đang kết nối…")) : row("💾 Lưu", "Chỉ trên máy này – nhớ xuất")}
      <div class="row"><button class="ev-btn" id="plSh">📤 Xuất dữ liệu</button><button class="ev-btn alt" id="plDl">⬇️ Tải 4 file</button></div>
      <div class="row"><button class="ev-btn alt" id="plRs">${CODE ? "🚪 Đăng xuất (máy dùng chung)" : "🔄 Người tiếp theo (xoá máy)"}</button><button class="ev-btn alt" id="plX">Đóng</button></div>
      <div class="note">${CODE ? "Dữ liệu đã tự gửi về máy chủ – giáo viên tải ở trang giáo viên, KHÔNG cần xuất file. Xuất ở đây chỉ để dự phòng.<br>🚪 Đăng xuất: lưu lần cuối rồi xoá khỏi máy này để bạn khác dùng; nhập lại mã là chơi tiếp." :
        "📤 Xuất: gửi qua Zalo / Drive / email (máy hỗ trợ chia sẻ), không thì tải file JSON. ⬇️ Tải 4 file: JSON + 3 CSV (mở bằng Excel).<br>🔄 Chỉ bấm SAU KHI đã xuất: xoá toàn bộ tiến độ + dữ liệu trên máy để học sinh khác dùng."}</div>`);
    $("plSh").onclick = shareAll;
    $("plDl").onclick = () => { const F = pack(); [F.json, F.events, F.summary, F.items].forEach((f, i) => setTimeout(() => download(f), i * 700)); log("export", { how: "files" }); };
    $("plX").onclick = hide;
    $("plRs").onclick = async () => {
      if (CODE) { if (!confirm("Đăng xuất mã " + CODE + " khỏi máy này?")) return;
        $("plRs").disabled = true; lastSnap = lastData = ""; await push();
        if (syncMsg && !confirm("Chưa gửi được lần cuối (mất mạng?). Vẫn đăng xuất? Phần chơi từ lần lưu trước sẽ mất.")) { $("plRs").disabled = false; return; }
        return signOut(); }
      const v = prompt("Gõ lại mã " + P.id + " để XOÁ toàn bộ dữ liệu và tiến độ trên máy này (nhớ xuất dữ liệu trước!):");
      if ((v || "").trim().toUpperCase() !== P.id) return;
      try { Object.keys(localStorage).filter(k => /^ev_/.test(k) && k !== "ev_invite" && k !== "ev_qa").forEach(k => localStorage.removeItem(k)); } catch (e) {}
      P = null; location.href = location.pathname + "?pilot=1" + (q.get("xp") ? "&xp=" + q.get("xp") : "");
    };
  }
  addEventListener("load", () => {
    if (!P) return; initUI(); if (!P.id) { setTimeout(setup, 600); return; }
    if (CODE) { if (!P.ev.some(e => e.k === "start")) log("start", { ua: navigator.userAgent.slice(0, 160), sr: !!(window.SpeechRecognition || window.webkitSpeechRecognition), xp: P.cfg.xp, url: location.pathname, srv: 1 }); check(); }
  });
  return { hub: HUB, on, log, cast, xpMul: () => on() ? P.cfg.xp || 1 : 1, open, login, why, summary: () => on() ? summary() : null, _data: () => P, _sync: () => push() };
})();
