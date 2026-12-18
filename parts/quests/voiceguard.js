/* EnglishVerse – NHIỆM VỤ MỞ ĐẦU "TRỞ THÀNH VOICE GUARD" (Lv.1–5, tuyến tính). Nội dung: voiceguard.js (thư mục gốc, VG_QUEST).
   Ai cũng nhận cùng 18 thẻ theo cùng thứ tự từ Commander Vy (đứng ở quảng trường, cạnh chỗ xuất hiện).
   Dữ liệu lưu (chủ dự án đồng ý 14/12): save.vg = { l: số bài đã xong 0–4, s: bước đang học dở, t0: lúc bắt đầu, done: lúc xong | -1 = người chơi cũ, bỏ qua }.
   Nối với lõi (mỗi chỗ 1 dòng, có kiểm tra typeof VG):
     index.html: allCards (thẻ của nhiệm vụ) · gainCard (chặn sưu tầm tự do khi chưa xong) · updateCity (nearSpot)
     parts/ui/progress.js: gateNeed (cổng ⭐⭐ tính theo thẻ nhiệm vụ) · cardSource (chỉ đường về Vy)
   Ghi nhận pilot: PILOT.log(...) (parts/ui/pilot.js) – chỉ ghi khi đang ở chế độ pilot. */
const VG = (function () {
  const D = VG_QUEST, LS = D.lessons, $ = id => document.getElementById(id);
  const S = () => save.vg;
  const lvl = () => save.level || 1;
  const log = (k, o) => { if (typeof PILOT !== "undefined") PILOT.log(k, o); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const idOf = st => st.t + ":" + st.w;
  const ALL = []; LS.forEach((L, li) => L.steps.forEach((st, si) => ALL.push(Object.assign({ li, si, id: idOf(st) }, st))));
  const IDS = new Set(ALL.map(c => c.id));

  /* ---------- ai được nhận nhiệm vụ: người chơi mới (chưa có thẻ, Lv.1). Người chơi cũ → bỏ qua. QA tự động bỏ qua trừ khi đặt localStorage ev_vgtest = "1". ---------- */
  let ready = false;
  function init() {
    if (ready) return; ready = true;
    if (save.vg) return;
    let qa = false; try { qa = localStorage.getItem("ev_qa") === "1" && localStorage.getItem("ev_vgtest") !== "1"; } catch (e) {}
    const fresh = lvl() === 1 && !owned.length && !qa;
    save.vg = fresh ? { l: 0, s: 0, t0: Date.now(), done: 0 } : { l: LS.length, s: 0, done: -1 };
    saveNow(); if (fresh) log("vg_start", {});
  }
  const active = () => { init(); return !!S() && !S().done; };

  /* ---------- thẻ ---------- */
  function cards() {   // cho allCards (index.html): thẻ của nhiệm vụ đứng TRƯỚC từ vựng các nơi (cùng từ thì dùng câu ví dụ của nhiệm vụ)
    return ALL.map(c => c.t === "v" ? { id: c.id, type: "v", w: c.w, pic: c.pic, pos: c.pos, kind: c.kind, say: c.say, ex: c.ex, from: D.giver.name }
      : { id: c.id, type: c.t, w: c.w, pic: c.pic, ex: c.w, from: D.giver.name });
  }
  let giving = false;
  const blocks = id => active() && !giving;   // đang làm nhiệm vụ: mọi thẻ chỉ nhận từ Commander Vy (kể cả từ trùng ở nơi khác)
  function give(c) {
    giving = true; let got = false;
    try { got = gainCard(c.t === "v" ? { w: c.w, pic: c.pic, ex: c.ex, say: c.say } : { w: c.w, pic: c.pic, ex: c.w }, c.t); } finally { giving = false; }
    CARDS = null; return got;
  }
  function gateNeed(type, L) {   // từ Lv.3: 70% số thẻ nhiệm vụ của các bài đã mở (bài ≤ cấp hiện tại) phải đạt ⭐⭐
    const n = ALL.filter(c => c.t === type && LS[c.li].lv <= Math.min(L, LS.length)).length;
    return Math.round(0.7 * n);
  }
  const maxLevel = () => { const s = S(); return s.l < LS.length ? LS[s.l].lv : D.final.lv; };   // chưa học bài kế thì EXP dừng ở cấp này (progress.js levelGate)
  const giverPos = () => ({ name: D.giver.name, npc: true, x: D.giver.x, z: D.giver.z });
  function source() { const g = giverPos(); return Object.assign(g, { label: D.giver.name + " (on the plaza)", n: 1 }); }

  /* ---------- nhân vật Commander Vy ---------- */
  let vy = null, mark = null;
  function build() {
    if (vy || typeof makeChar !== "function") return;
    vy = makeChar(D.giver.color, "commander");   // mô hình Tripo riêng (assets/characters/commander.glb)
     vy.position.set(D.giver.x, 0, D.giver.z); vy.rotation.y = Math.atan2(0 - D.giver.x, 34 - D.giver.z);
    vy.add(nameTag(D.giver.name, D.giver.job)); scene.add(vy); solid(D.giver.x, D.giver.z, 0.4, 0.4);
    const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d"); x.fillStyle = "#ffd43b"; x.strokeStyle = "#7a4a00"; x.lineWidth = 5;
    x.font = "bold 54px system-ui"; x.textAlign = "center"; x.textBaseline = "middle"; x.strokeText("!", 32, 34); x.fillText("!", 32, 34);
    mark = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), depthTest: false, transparent: true })); mark.scale.setScalar(0.9); mark.renderOrder = 10; scene.add(mark);
  }

  /* ---------- việc tiếp theo (ô gợi ý) ---------- */
  function plan() {
    const s = S(), L = LS[s.l];
    if (L && lvl() >= L.lv) return { talk: true, text: "🎖️ Talk to Commander Vy", sub: "Lesson " + (s.l + 1) + "/" + LS.length + " · " + L.title, vi: "Gặp Commander Vy ở quảng trường để học bài " + (s.l + 1) + "." };
    if (!L && lvl() >= D.final.lv) return { talk: true, text: "🎖️ Get your Voice Guard badge", sub: "Commander Vy · plaza", vi: "Về gặp Commander Vy nhận huy hiệu Voice Guard." };
    const to = L ? L.lv : D.final.lv, g = typeof levelGate === "function" ? levelGate() : null;
    if (g && g.missing && g.near) return { talk: false, text: "⭐ Practise your cards to ⭐⭐", sub: "Need " + g.missing + " more · Lv." + to, vi: "Nói đúng thẻ nhiều lần khi đánh quái để thẻ lên ⭐⭐ rồi mới lên cấp được." };
    return { talk: false, text: "⚔️ Train in the wild to Lv." + to, sub: "Go out of the city gate · say your cards", vi: "Ra cổng thành đánh quái, giữ nút chiêu và nói các thẻ vừa học để lên Lv." + to + "." };
  }
  function nearestGate() {
    const p = player.position, G = (typeof WILDS !== "undefined" && WILDS.gates) || [{ dir: "S", x: 0, z: 156 }];
    return G.slice().sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
  }
  function guide() {
    close(); const p = plan();
    if (room) { flash("🚪 Go outside first.", 2000); return; }
    if (typeof CB !== "undefined" && CB.on && !p.talk) { flash("⚔️ You are in the wild. Fight monsters and say your cards!", 2600); return; }
    if (p.talk) guideTo(giverPos()); else { const g = nearestGate(); guideTo({ say: "the city gate", x: g.x, z: g.z }); }
  }

  /* ---------- giao diện ---------- */
  const css = `
#vgChip{position:fixed;left:12px;top:calc(130px + env(safe-area-inset-top,0px));display:none;z-index:5;max-width:min(78vw,340px);background:linear-gradient(180deg,#b2f2e5,#38d9a9 50%,#12b886);color:#062b22;font:700 12px var(--ev-font,system-ui);padding:5px 12px 5px 10px;clip-path:polygon(0 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,0 100%);border:0;text-align:left}
#vgChip small{display:block;font-weight:500;opacity:.8}
#vgOver{position:fixed;inset:0;z-index:36;display:none;align-items:center;justify-content:center;background:rgba(5,8,20,.72);padding:max(12px,env(safe-area-inset-top,0px)) 12px max(12px,env(safe-area-inset-bottom,0px))}
#vgOver .ev-panel{width:min(100%,440px)}
#vgOver .ev-in{max-height:88vh;overflow-y:auto;padding:14px;color:var(--ev-fg)}
#vgOver .kick{font:700 11px var(--ev-font);letter-spacing:.12em;text-transform:uppercase;color:#38d9a9}
#vgOver h2{margin:2px 0 8px;font:800 20px var(--ev-font);line-height:1.15}
#vgOver .say{background:rgba(255,255,255,.06);border-left:3px solid #38d9a9;padding:8px 10px;margin:6px 0;font-size:15px;line-height:1.4;cursor:pointer}
#vgOver .tgt{border-left-color:var(--ev-gold);font-size:18px}
#vgOver .vi{font-size:13px;color:var(--ev-mut);margin:4px 0 8px}
#vgOver .pic{width:150px;height:150px;margin:6px auto;display:flex;align-items:center;justify-content:center;font-size:96px;background:#fff;border-radius:14px}
#vgOver .pic img{width:100%;height:100%;object-fit:contain}
#vgOver .word{text-align:center;font:800 22px var(--ev-font);margin:4px 0}
#vgOver .ch{display:block;width:100%;text-align:left;margin:6px 0;background:#2c365f;color:var(--ev-fg);border:1px solid var(--ev-line);border-radius:8px;padding:9px 10px;font:600 14px system-ui}
#vgOver .ch.ok{background:#1f6a45;border-color:var(--ev-ok)} #vgOver .ch.no{background:#6a2a2a;border-color:var(--ev-bad)}
#vgOver .fb{min-height:18px;font-size:13px;margin:6px 0;color:var(--ev-gold);text-align:center}
#vgOver .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;justify-content:flex-end}
#vgOver .mic{width:76px;height:76px;border-radius:50%;border:0;font-size:32px;background:linear-gradient(180deg,#ffe9a8,#ffc94a);box-shadow:0 4px 0 #8a5a12;margin:6px auto;display:block;touch-action:none}
#vgOver .mic.rec{background:linear-gradient(180deg,#ffb0b0,#ff6b6b);animation:vgpulse 1s infinite}
#vgOver .les{display:flex;gap:8px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:13px} #vgOver .les.now{color:#38d9a9;font-weight:700} #vgOver .les.done{opacity:.6}
@keyframes vgpulse{50%{transform:scale(1.08)}}`;
  let ui = false;
  function initUI() {
    if (ui) return; ui = true;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const o = document.createElement("div"); o.id = "vgOver"; o.innerHTML = '<div class="ev-panel"><div class="ev-in" id="vgIn"></div></div>'; document.body.appendChild(o);
    const c = document.createElement("button"); c.id = "vgChip"; c.onclick = openLog; document.body.appendChild(c);
  }
  function open(html) { initUI(); $("vgIn").innerHTML = html; $("vgOver").style.display = "flex"; talking = true; $("vgIn").scrollTop = 0;
    $("vgIn").querySelectorAll("[data-say]").forEach(e => e.onclick = () => speak(e.dataset.say)); }
  function close() { const o = $("vgOver"); if (o) o.style.display = "none"; talking = false; }
  const lines = (a, vi) => a.map(l => `<div class="say" data-say="${esc(l)}">🔊 ${esc(l)}</div>`).join("") + (vi ? `<div class="vi">🇻🇳 ${esc(vi)}</div>` : "");
  const btn = (id, t, alt) => `<button class="ev-btn${alt ? " alt" : ""}" id="${id}">${t}</button>`;
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const picHtml = c => typeof PIC !== "undefined" ? PIC.html(c.w, c.pic) : c.pic;

  function openLog() {
    if (!active()) return; const s = S(), p = plan();
    const rows = LS.map((L, i) => `<div class="les ${i < s.l ? "done" : i === s.l ? "now" : ""}">${i < s.l ? "✅" : i === s.l ? "➡️" : "⬜"} Lv.${L.lv} · ${esc(L.title)} <span style="opacity:.7">· ${L.steps.map(c => c.t === "v" ? "📦" : c.t === "p" ? "💬" : "❓").join("")}</span></div>`).join("")
      + `<div class="les ${s.l >= LS.length ? "now" : ""}">${s.l >= LS.length ? "➡️" : "⬜"} Lv.${D.final.lv} · 🎖️ Voice Guard badge</div>`;
    open(`<div class="kick">🎖️ Quest · Become a Voice Guard</div><h2>${esc(p.text)}</h2><div class="vi">${esc(p.sub)}<br>🇻🇳 ${esc(p.vi)}</div>${rows}
      <div class="row">${btn("vgGd", "🧭 Guide me")}${btn("vgX", "Close", 1)}</div>`);
    $("vgGd").onclick = guide; $("vgX").onclick = close;
  }

  /* ---------- nói chuyện với Vy ---------- */
  function talk() {
    if (!active()) { open(`<div class="kick">🎖️ Voice Guard</div><h2>${esc(D.giver.name)}</h2>${lines(["Hello, Voice Guard! Keep using your voice every day."], "")}<div class="row">${btn("vgX", "Bye!")}</div>`); $("vgX").onclick = close; speak("Hello, Voice Guard! Keep using your voice every day."); return; }
    const s = S(), L = LS[s.l];
    if (L && lvl() >= L.lv) return s.s ? step() : intro();
    if (!L && lvl() >= D.final.lv) return finale();
    const to = L ? L.lv : D.final.lv;
    const say = ["You need level " + to + " for the next lesson.", "Go out of the city gate and fight Echo monsters. Hold a skill and say your cards!"];
    open(`<div class="kick">🎖️ Voice Guard training</div><h2>${esc(D.giver.name)}</h2>${lines(say, "Cần Lv." + to + " cho bài tiếp theo. Ra cổng thành đánh quái, giữ nút chiêu và nói các thẻ đã học.")}
      <div class="row">${btn("vgGd", "🧭 Show me the gate")}${btn("vgX", "OK", 1)}</div>`);
    speak(say.join(" ")); $("vgGd").onclick = guide; $("vgX").onclick = close;
  }
  function intro() {
    const s = S(), L = LS[s.l];
    open(`<div class="kick">🎖️ Lesson ${s.l + 1}/${LS.length} · Lv.${L.lv}</div><h2>${esc(L.title)}</h2>${lines(L.intro, L.vi)}<div class="row">${btn("vgGo", "I'm ready! ▶")}${btn("vgX", "Later", 1)}</div>`);
    speak(L.intro.join(" ")); $("vgGo").onclick = step; $("vgX").onclick = close;
    log("vg_lesson", { l: s.l + 1, lv: lvl() });
  }
  function step() {
    const s = S(), L = LS[s.l], c = L.steps[s.s]; if (!c) return outro();
    const cc = ALL.find(a => a.li === s.l && a.si === s.s), head = `<div class="kick">🎖️ Lesson ${s.l + 1} · ${s.s + 1}/${L.steps.length} · ${c.t === "v" ? "📦 New word" : c.t === "p" ? "💬 New phrase" : "❓ New question"}</div>`;
    const t0 = performance.now(); let tries = 0, heard = [];
    const done = by => {   // nhận thẻ + sang bước sau
      const got = give(cc); score += 10; $("score").textContent = score; addCoins(2); if (typeof renderHud === "function") renderHud();
      log("vg_step", { l: s.l + 1, i: s.s + 1, id: cc.id, by, tries, heard: heard.slice(-3), sec: Math.round((performance.now() - t0) / 100) / 10, got });
      s.s++; saveNow();
      const r = $("vgRow"); r.innerHTML = btn("vgNx", s.s < L.steps.length ? "Next ▶" : "Finish ▶"); $("vgNx").onclick = step;
    };
    if (c.t === "v") {
      open(`${head}<h2>${esc(D.giver.name)}</h2>${lines([c.line], "Giữ nút 🎤 và hỏi: “What is this?”")}<div class="pic">${picHtml(c)}</div><div class="word" id="vgW">❓ ❓ ❓</div>
        <button class="mic" id="vgMic">🎤</button><div class="fb" id="vgFb">Hold 🎤 and ask: <b>“What is this?”</b></div><div id="vgCh"></div><div class="row" id="vgRow"></div>`);
      speak(c.line);
      const reveal = by => { $("vgMic").style.display = "none"; $("vgCh").innerHTML = ""; $("vgW").innerHTML = esc(c.w); $("vgFb").innerHTML = "🔊 " + esc(c.say) + "<br><span style='color:var(--ev-mut)'>" + esc(c.ex) + "</span>";
        speak(c.say + " " + c.ex); done(by); };
      const choose = () => { if ($("vgCh").childElementCount) return; $("vgFb").textContent = "Choose the right question:";
        shuffle([["What is this?", 1], ["What this is?", 0], ["Is this what?", 0]]).forEach(([t, ok]) => { const b = document.createElement("button"); b.className = "ch"; b.textContent = t;
          b.onclick = () => { speak(t); if (ok) { b.classList.add("ok"); setTimeout(() => reveal("tap"), 700); } else { b.classList.add("no"); tries++; } }; $("vgCh").appendChild(b); }); };
      micFor(c, alts => { const h = alts.join(" ").toLowerCase(); return /\bwhat/.test(h) && /\b(this|that|it|these|those)\b/.test(h); }, () => reveal("voice"), choose, n => { tries = n; }, h => heard.push(h));
      return;
    }
    open(`${head}<h2>${esc(D.giver.name)}</h2>${lines([c.line], c.vi)}<div class="say tgt" data-say="${esc(c.w)}">🗣️ <b>${esc(c.w)}</b></div>
      <button class="mic" id="vgMic">🎤</button><div class="fb" id="vgFb">Hold 🎤 and say it. / Giữ nút mic và nói câu trên.</div><div id="vgCh"></div><div class="row" id="vgRow"></div>`);
    speak(c.line + " " + c.w);
    const pass = by => { $("vgMic").style.display = "none"; $("vgCh").querySelectorAll("button").forEach(b => b.disabled = true); $("vgFb").textContent = by === "voice" ? "✅ Great!" : "✅ Good! Try saying it out loud next time."; done(by); };
    const choose = () => { if ($("vgCh").childElementCount) return; $("vgFb").textContent = "Choose the right sentence:";
      shuffle([[c.w, 1]].concat(c.wrong.map(w => [w, 0]))).forEach(([t, ok]) => { const b = document.createElement("button"); b.className = "ch"; b.textContent = t;
        b.onclick = () => { speak(t); if (ok) { b.classList.add("ok"); setTimeout(() => pass("tap"), 700); } else { b.classList.add("no"); tries++; } }; $("vgCh").appendChild(b); }); };
    micFor(c, alts => Math.max(...alts.map(h => match(c.w, h))) >= 0.6, () => pass("voice"), choose, n => { tries = n; }, h => heard.push(h));
  }
  /* nút mic chung: ok(alts) → đúng? · 2 lần chưa được / không có mic / bấm "Choose instead" → chọn bằng tay */
  function micFor(c, ok, pass, choose, setTries, keep) {
    let n = 0; const row = $("vgRow");
    const ci = document.createElement("button"); ci.className = "ev-btn alt"; ci.textContent = "⌨️ Choose instead"; ci.onclick = () => { ci.remove(); log("vg_choose", { id: idOf(c) }); choose(); }; row.appendChild(ci);
    const x = document.createElement("button"); x.className = "ev-btn alt"; x.textContent = "Later"; x.onclick = close; row.appendChild(x);
    if (typeof SR === "undefined" || !SR) { $("vgMic").style.display = "none"; $("vgFb").textContent = "No microphone here."; ci.remove(); choose(); return; }
    holdMic($("vgMic"), t => $("vgFb").textContent = "🎙️ " + t, (alts, conf, err) => {
      if (typeof MIC_DENIED === "function" && MIC_DENIED(err)) { $("vgFb").textContent = "Chưa có quyền micro."; ci.remove(); choose(); return; }
      if (alts.length) keep(alts[0]);
      if (alts.length && ok(alts)) { if (typeof spokeOk === "function") spokeOk(); pass(); return; }
      n++; setTries(n);
      $("vgFb").innerHTML = alts.length ? "🙂 I heard “" + esc(alts[0]) + "”. Listen 🔊 and try again." : "I didn't hear you. Speak louder." + (err ? " <span style='opacity:.5;font-size:11px'>(" + esc(err) + ")</span>" : "");   // 17/12: mã lỗi nhỏ để chẩn đoán từ ảnh chụp
      if (n >= 2) { ci.remove(); choose(); }
    });
  }
  function outro() {
    const s = S(), L = LS[s.l];
    s.l++; s.s = 0; saveNow(); log("vg_lesson_done", { l: s.l, lv: lvl() });
    open(`<div class="kick">🎖️ Lesson ${s.l}/${LS.length} done</div><h2>${esc(D.giver.name)}</h2>${lines(L.outro, L.outroVi)}<div class="row">${btn("vgGd", "🧭 Show me the gate")}${btn("vgX", "OK", 1)}</div>`);
    speak(L.outro.join(" ")); $("vgGd").onclick = guide; $("vgX").onclick = close;
  }
  function finale() {
    const s = S(), F = D.final;
    open(`<div class="kick">🎖️ Quest complete</div><h2>You are a Voice Guard!</h2><div style="font-size:72px;text-align:center">🎖️</div>${lines(F.lines, F.vi)}<div class="row">${btn("vgOk", "Thank you, Commander!")}</div>`);
    speak(F.lines.join(" "));
    $("vgOk").onclick = () => { s.done = Date.now(); addCoins(F.coins || 0); saveNow(); CARDS = null; close(); log("vg_done", { min: s.t0 ? Math.round((s.done - s.t0) / 600) / 100 : null, lv: lvl() });
      if (typeof charAct === "function") charAct(player, "Cheer");
      flash("🎖️ VOICE GUARD! +" + (F.coins || 0) + " 🪙<div style='font-size:13px;font-weight:400'>" + esc(F.after) + " / Giờ em có thể sưu tầm thẻ ở khắp thành phố!</div>", 4200); };
  }

  /* ---------- nối với lõi ---------- */
  function nearSpot() {
    if (!vy || room) return null;
    if (Math.hypot(player.position.x - D.giver.x, player.position.z - D.giver.z) > 2.6) return null;
    return { label: "🎖️ Talk to Commander Vy", fn: talk };
  }
  let tT = 0;
  function tick(dt, t) {
    if (typeof save === "undefined" || !save) return;
    init(); build(); if (!vy) return;
    vy.visible = !room;
    const on = active(), p = on ? plan() : null;
    if ((tT -= dt) <= 0) { tT = 0.4; initUI();
      const c = $("vgChip"), g = $("gateChip"), hide = typeof creating !== "undefined" && creating;
      c.style.display = on && !hide ? "block" : "none";
      if (on) c.innerHTML = esc(p.text) + "<small>" + esc(p.sub) + " ›</small>";
      c.style.top = "calc(" + (g && g.style.display === "block" ? 158 : 130) + "px + env(safe-area-inset-top,0px))"; }
    mark.visible = !!(on && p.talk && !room); if (mark.visible) mark.position.set(D.giver.x, 2.9 + Math.sin(t * 3) * 0.15, D.giver.z);
  }
  if (typeof TICKS !== "undefined") TICKS.push(tick);
  return { active, cards, blocks, gateNeed, maxLevel, source, nearSpot, talk, openLog, plan, ids: () => Array.from(IDS), all: () => ALL };
})();
