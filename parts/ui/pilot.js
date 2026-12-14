/* EnglishVerse – CHẾ ĐỘ PILOT NGHIÊN CỨU (ghi nhận + xuất dữ liệu). Chỉ chạy khi mở game bằng đường link có ?pilot
   (vd. https://…/index.html?pilot=1, tuỳ chọn &xp=1.5 để tăng tốc lên cấp cho buổi ngắn). Người chơi thường KHÔNG bị ghi gì.
   - Không thu tên thật: chỉ MÃ NGƯỜI THAM GIA (vd. HS07) do người nghiên cứu phát.
   - Dữ liệu chỉ nằm trên máy (localStorage "ev_pilot") cho tới khi người nghiên cứu bấm Xuất. Không gửi lên mạng.
   - Ghi: mỗi lần nói khi đánh quái (đề, câu đích, máy nghe được gì, Perfect/Good/Weak/Miss), hội thoại NPC (nói hay bấm),
     từng bước nhiệm vụ Voice Guard, thẻ nhận được, mỗi lần thẻ lên ⭐, lên cấp; thời gian chơi THẬT (chỉ tính khi màn hình mở và có thao tác trong 60 giây).
   - Xuất: JSON đầy đủ + 3 file CSV (sự kiện · tổng hợp 1 dòng · từng mục học). Gộp nhiều người: docs/pilot/test.html (thẻ "Gộp dữ liệu game").
   API: PILOT.on() · PILOT.log(kind, obj) · PILOT.cast(task, alts, acc, err) · PILOT.xpMul() · PILOT.open() */
const PILOT = (function () {
  const KEY = "ev_pilot", VER = 1, IDLE = 60, BEAT = 5, GAP = 30 * 60;
  let P = null; try { P = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
  const q = new URLSearchParams(location.search);
  if (!P && q.has("pilot")) P = { v: VER, id: "", group: q.get("group") || "", created: Date.now(), cfg: { xp: Math.max(0.5, Math.min(3, +q.get("xp") || 1)) }, act: 0, sessions: [], ev: [] };
  const on = () => !!(P && P.id);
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
      grade: acc == null ? "silent" : acc === 1 ? "perfect" : acc >= 0.7 ? "good" : acc > 0 ? "weak" : "miss", err: err || "", know: task.know ? 1 : 0 });
  }
  /* thời gian chơi thật: cộng 5 giây mỗi nhịp nếu tab đang mở + có chạm / phím trong 60 giây gần nhất */
  ["pointerdown", "keydown", "touchstart"].forEach(e => addEventListener(e, () => { lastIn = Date.now() / 1000; }, true));
  setInterval(() => {
    if (!on()) return;
    if (document.visibilityState === "visible" && Date.now() / 1000 - lastIn < IDLE) { P.act += BEAT; sess().a += BEAT; dirty = true; }
    if (dirty) store();
  }, BEAT * 1000);
  addEventListener("pagehide", () => { if (on()) { log("pause", {}); store(); } });
  document.addEventListener("visibilitychange", () => { if (on() && document.visibilityState === "hidden") { log("pause", {}); store(); } });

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
  function setup() {   // lần đầu: nhập mã người tham gia (không nhập tên thật)
    show(`<div class="ev-title">🧪 Pilot · Mã người tham gia</div>
      <p style="font-size:14px">Nhập mã do giáo viên / người nghiên cứu phát (vd. <b>HS07</b>). <b>Không nhập tên thật.</b></p>
      <input id="plId" maxlength="12" placeholder="HS07" autocomplete="off"><div class="note" id="plMsg">Chỉ chữ và số, 2–12 ký tự. Dữ liệu chỉ lưu trên máy này cho tới khi xuất.</div>
      <div class="row"><button class="ev-btn" id="plOk">Bắt đầu</button></div>`);
    $("plOk").onclick = () => { const v = ($("plId").value || "").trim().toUpperCase();
      if (!/^[A-Z0-9_-]{2,12}$/.test(v)) { $("plMsg").textContent = "Mã chưa hợp lệ: chỉ chữ / số, 2–12 ký tự."; return; }
      P.id = v; P.created = Date.now(); store(); log("start", { ua: navigator.userAgent.slice(0, 160), sr: !!(window.SpeechRecognition || window.webkitSpeechRecognition), xp: P.cfg.xp, url: location.pathname }); hide(); };
  }
  function open() {
    if (!P) return; if (!P.id) return setup();
    const s = summary(), vg = typeof save !== "undefined" && save.vg;
    const row = (k, v) => `<div class="k"><span>${k}</span><b>${esc(v)}</b></div>`;
    show(`<div class="ev-title">🧪 Pilot · ${esc(P.id)}</div>
      ${row("Thời gian chơi thật", s.active_min + " phút · " + s.sessions + " buổi")}
      ${row("Cấp hiện tại", "Lv." + s.final_level + (P.cfg.xp !== 1 ? " (EXP ×" + P.cfg.xp + ")" : ""))}
      ${row("Nhiệm vụ Voice Guard", vg && vg.done > 0 ? "✅ Xong ở phút " + s.vg_done_min : "Bài " + ((vg && vg.l) || 0) + "/4")}
      ${row("Thẻ mục tiêu / ⭐⭐", s.target_cards + "/18 · " + s.target_2star + " thẻ ⭐⭐")}
      ${row("Lượt nói khi đánh quái", s.speak_total + " (Perfect " + s.perfect + " · Good " + s.good + " · Weak " + s.weak + " · Miss " + s.miss + ")")}
      ${row("Số sự kiện đã ghi", P.ev.length)}
      <div class="row"><button class="ev-btn" id="plSh">📤 Xuất dữ liệu</button><button class="ev-btn alt" id="plDl">⬇️ Tải 4 file</button></div>
      <div class="row"><button class="ev-btn alt" id="plRs">🔄 Người tiếp theo (xoá máy)</button><button class="ev-btn alt" id="plX">Đóng</button></div>
      <div class="note">📤 Xuất: gửi qua Zalo / Drive / email (máy hỗ trợ chia sẻ), không thì tải file JSON. ⬇️ Tải 4 file: JSON + 3 CSV (mở bằng Excel).<br>🔄 Chỉ bấm SAU KHI đã xuất: xoá toàn bộ tiến độ + dữ liệu trên máy để học sinh khác dùng.</div>`);
    $("plSh").onclick = shareAll;
    $("plDl").onclick = () => { const F = pack(); [F.json, F.events, F.summary, F.items].forEach((f, i) => setTimeout(() => download(f), i * 700)); log("export", { how: "files" }); };
    $("plX").onclick = hide;
    $("plRs").onclick = () => {
      const v = prompt("Gõ lại mã " + P.id + " để XOÁ toàn bộ dữ liệu và tiến độ trên máy này (nhớ xuất dữ liệu trước!):");
      if ((v || "").trim().toUpperCase() !== P.id) return;
      try { Object.keys(localStorage).filter(k => /^ev_/.test(k) && k !== "ev_invite" && k !== "ev_qa").forEach(k => localStorage.removeItem(k)); } catch (e) {}
      P = null; location.href = location.pathname + "?pilot=1" + (q.get("xp") ? "&xp=" + q.get("xp") : "");
    };
  }
  addEventListener("load", () => { if (!P) return; initUI(); if (!P.id) setTimeout(setup, 600); });
  return { on, log, cast, xpMul: () => on() ? P.cfg.xp || 1 : 1, open, summary: () => on() ? summary() : null, _data: () => P };
})();
