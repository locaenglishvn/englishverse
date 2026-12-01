/* EnglishVerse – HỆ THỐNG NHIỆM VỤ DANH NHÂN (QUEST). Nội dung nhiệm vụ: quests.js (thư mục gốc).
   7 nhịp (b): 1 GẶP · 2 TÌM · 3 LÀM · 4 NÓI · 5 DẠY LẠI · 6 HỒI ỨC (0 = chưa nhận: NHẬN ở Collector).
   Dữ liệu lưu (chủ dự án đồng ý 30/11): save.quests = { cur: id | null, st: { id: { b } }, done: { id: thời điểm xong } }.
   Mảnh / Trang / quà nằm trong túi (save.items) như vật phẩm thường.
   Giao diện: ô "Gợi ý tiếp theo" (#qChip, dưới ô cấp) → chạm mở NHẬT KÝ (từng nhịp, mảnh nào lấy ở đâu, nút 🧭 dẫn đường);
   dấu ❗ vàng trên đầu nơi cần tới; bảng hội thoại (#qOver, khung parts/ui/theme.js).
   Nối với lõi: index.html (nearSpot trong updateCity, tick trong vòng lặp), engine.js (rewardKill → onKill), lore.js (gated: chiêu chờ nhiệm vụ),
   parts/interiors/scholars.js (onStatue, isDone), parts/interiors/archive.js (station). */
const QUEST = (function () {
  const BEAT = ["📜 Accept", "🔔 Meet", "🔍 Find", "🧪 Make", "🎤 Tell", "🧑‍🏫 Teach", "📖 Remember"];
  const BEAT_VI = ["Nhận nhiệm vụ", "Gặp danh nhân", "Tìm 3 mảnh tri thức", "Làm thí nghiệm", "Báo lại Collector", "Dạy lại danh nhân", "Nghe hồi ức"];
  const $ = id => document.getElementById(id);
  const S = () => { save.quests = save.quests || { cur: null, st: {}, done: {} }; return save.quests; };
  const lvl = () => (save.level || 1);
  const Q = () => { const s = S(); return s.cur && QUESTS[s.cur] ? QUESTS[s.cur] : null; };
  const beat = () => { const s = S(); return s.cur ? (s.st[s.cur] || {}).b || 1 : 0; };
  const setBeat = b => { const s = S(); s.st[s.cur] = s.st[s.cur] || {}; s.st[s.cur].b = b; saveNow(); };
  const has = id => (save.items[id] || 0) > 0;
  const next = () => Object.keys(QUESTS).find(id => !S().done[id] && QUESTS[id].lv <= lvl());
  const npcOf = name => (LESSONS || []).find(L => L.name === name);
  const COLLECTOR = "The Knowledge Collector – Archive Keeper";
  /* bổ sung phần lặp lại cho nhiệm vụ viết gọn trong quests.js + thêm vật phẩm riêng của nhiệm vụ vào ITEMS */
  (function prep() {
    const ids = Object.keys(QUESTS);
    ids.forEach(id => { const q = QUESTS[id], him = q.g === "she" ? "her" : q.g === "they" ? "them" : "him", his = q.g === "she" ? "her" : q.g === "they" ? "their" : "his", He = q.g === "she" ? "She" : q.g === "they" ? "They" : "He";
      q.g = q.g || "he"; q.him = him; q.He = He;
      Object.keys(q.items || {}).forEach(k => { if (ITEMS[k]) return; const [icon, name, price, rarity, desc] = q.items[k]; ITEMS[k] = { name, icon, price, desc, quest: id }; if (rarity) ITEMS[k].rarity = rarity; });
      q.give = q.give || { lines: [(q.g === "they" ? "Two great minds have lost " : "Another great mind has lost ") + his + " memory. Oblivia took it away.", "Go to the Hall of Scholars and find " + q.hint + "."],
        vi: "Thêm một danh nhân mất trí nhớ. Hãy tới Đền Danh Nhân, tìm " + q.hint + ".",
        choices: [["Yes! I will find " + him + ".", 1, "Wonderful! The Hall of Scholars is south of the plaza."], ["Yes! I find " + him + " yesterday.", 0, "Việc sắp làm thì dùng “will”: “I will find " + him + ".”"], ["Find who " + him + "?", 0, "Hãy nói đơn giản: “Yes! I will find " + him + ".”"]] };
      q.meet.no = q.meet.no || "No… that's not me. Ask another statue.";
      q.find.forEach(f => { if (f.how !== "drop") return; const m = (typeof QUEST_MON !== "undefined" && QUEST_MON[f.mon]) || [f.mon, "?", "", "common"];   // quái thiết kế (QUEST_MON trong quests.js)
        f.name = m[0]; f.area = m[1]; f.dir = m[2]; f.rate = f.rate || ({ common: 0.08, elite: 0.12, rare: 0.15, boss: 0.15 })[m[3]] || 0.08; f.where = m[0] + " · " + m[1];
        f.vi = f.vi || "Đánh " + m[0] + " ở " + m[1] + " để nhặt mảnh này (" + Math.round(f.rate * 100) + "%)."; });
      q.meet.others = q.meet.others || ids.filter(o => o !== id).slice(0, 2).map(o => QUESTS[o].meet.ask);
      q.teach = Object.assign({ give: "Here is your note page, " + q.show + "." }, q.teach || {});
      q.thanks = q.thanks || "Thank you, my young friend. You taught me again. Take my skill: " + ((typeof SKILLS !== "undefined" && SKILLS[q.skill]) ? SKILLS[q.skill].name : "") + "!";
    });
  })();
  const GATE = { N: { x: 0, z: -146 }, NE: { x: 146, z: -146 }, E: { x: 146, z: 0 }, SE: { x: 146, z: 146 }, S: { x: 0, z: 146 } };   // cổng ra vùng hoang dã (wilds.js)

  /* ---------- CSS + khung ---------- */
  const css = `
#qChip{position:fixed;left:12px;top:calc(130px + env(safe-area-inset-top,0px));display:none;z-index:5;max-width:min(78vw,340px);background:linear-gradient(180deg,#ffe9a8,#ffc94a 50%,#e0a12e);color:#2a1a00;font:700 12px var(--ev-font,system-ui);padding:5px 12px 5px 10px;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);filter:drop-shadow(0 2px 0 #8a5a12);cursor:pointer;text-align:left;line-height:1.25}
#qChip small{display:block;font-weight:500;opacity:.8}
#qOver{position:fixed;inset:0;z-index:36;display:none;align-items:center;justify-content:center;background:rgba(5,8,20,.72);padding:max(12px,env(safe-area-inset-top,0px)) 12px max(12px,env(safe-area-inset-bottom,0px))}
#qOver .ev-panel{width:min(100%,440px)}
#qOver .ev-in{max-height:86vh;overflow-y:auto;padding:14px;color:var(--ev-fg)}
#qOver .kick{font:700 11px var(--ev-font);letter-spacing:.12em;text-transform:uppercase;color:var(--ev-gold)}
#qOver h2{margin:2px 0 8px;font:800 20px var(--ev-font);line-height:1.15}
#qOver .say{background:rgba(255,255,255,.06);border-left:3px solid var(--ev-gold);padding:8px 10px;margin:6px 0;font-size:15px;line-height:1.4;cursor:pointer}
#qOver .vi{font-size:13px;color:var(--ev-mut);margin:4px 0 8px}
#qOver .ch{display:block;width:100%;text-align:left;margin:6px 0;background:#2c365f;color:var(--ev-fg);border:1px solid var(--ev-line);border-radius:8px;padding:9px 10px;font:600 14px system-ui}
#qOver .ch.ok{background:#1f6a45;border-color:var(--ev-ok)} #qOver .ch.no{background:#6a2a2a;border-color:var(--ev-bad)}
#qOver .fb{min-height:18px;font-size:13px;margin:6px 0;color:var(--ev-gold)}
#qOver .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
#qOver .beat{display:flex;gap:8px;align-items:center;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:13px}
#qOver .beat.now{color:var(--ev-gold);font-weight:700} #qOver .beat.done{opacity:.55}
#qOver .piece{font-size:13px;margin:3px 0 3px 22px}
#qOver .mic{width:72px;height:72px;border-radius:50%;border:0;font-size:30px;background:linear-gradient(180deg,#ffe9a8,#ffc94a);box-shadow:0 4px 0 #8a5a12;margin:6px auto;display:block;touch-action:none}
#qOver .mic.rec{background:linear-gradient(180deg,#ffb0b0,#ff6b6b);animation:qpulse 1s infinite}
@keyframes qpulse{50%{transform:scale(1.08)}}
#qOver canvas{width:100%;height:auto;border-radius:8px;background:#9fd3f0;display:block}
#qOver .read p{margin:5px 0;line-height:1.45;font-size:15px;cursor:pointer} #qOver .read p .v{display:block;font-size:12.5px;color:var(--ev-mut)}`;
  let ui = false;
  function initUI() {
    if (ui) return; ui = true;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const o = document.createElement("div"); o.id = "qOver"; o.innerHTML = '<div class="ev-panel"><div class="ev-in" id="qIn"></div></div>'; document.body.appendChild(o);
    const c = document.createElement("button"); c.id = "qChip"; c.onclick = openLog; document.body.appendChild(c);
  }
  let onCloseFn = null;
  function open(html) { initUI(); $("qIn").innerHTML = html; $("qOver").style.display = "flex"; talking = true; $("qIn").scrollTop = 0; }
  function close() { $("qOver").style.display = "none"; talking = false; const f = onCloseFn; onCloseFn = null; if (f) f(); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const sayHtml = (lines, vi) => lines.map(l => `<div class="say" data-say="${esc(l)}">🔊 ${esc(l)}</div>`).join("") + (vi ? `<div class="vi">🇻🇳 ${esc(vi)}</div>` : "");
  function wireSay() { $("qIn").querySelectorAll("[data-say]").forEach(e => e.onclick = () => speak(e.dataset.say)); }
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  /* hội thoại chung: who, kick, lines (tiếng Anh, chạm nghe lại), vi, choices [[câu, đúng?, phản hồi]], done() khi chọn đúng */
  function dialog(o) {
    open(`<div class="kick">${esc(o.kick || "")}</div><h2>${esc(o.who)}</h2>${sayHtml(o.lines, o.vi)}<div id="qCh"></div><div class="fb" id="qFb"></div><div class="row" id="qRow"></div>`);
    wireSay(); speak(o.lines.join(" "));
    const box = $("qCh");
    if (o.choices) shuffle(o.choices).forEach(([t, ok, fb]) => { const b = document.createElement("button"); b.className = "ch"; b.textContent = t;
      b.onclick = () => { speak(t); $("qFb").textContent = fb || ""; if (ok) { b.classList.add("ok"); box.querySelectorAll("button").forEach(x => x.disabled = true); setTimeout(() => o.done && o.done(), 1300); } else b.classList.add("no"); }; box.appendChild(b); });
    else { const b = document.createElement("button"); b.className = "ev-btn"; b.textContent = o.btn || "OK"; b.onclick = () => o.done ? o.done() : close(); $("qRow").appendChild(b); }
    if (o.closable !== false) { const x = document.createElement("button"); x.className = "ev-btn alt"; x.textContent = "Later"; x.onclick = close; $("qRow").appendChild(x); }
  }
  /* nói 1 câu tiếng Anh: giữ mic → chấm (match ≥ 0,6); 2 lần chưa được hoặc không có mic → chọn câu đúng */
  function speakTask(o) {
    open(`<div class="kick">${esc(o.kick)}</div><h2>${esc(o.who)}</h2>${sayHtml(o.lines || [], "")}
      <div class="say" data-say="${esc(o.target)}" style="border-color:var(--ev-ok)">🗣️ <b>${esc(o.target)}</b></div><div class="vi">🇻🇳 ${esc(o.vi || "")}</div>
      <button class="mic" id="qMic">🎤</button><div class="fb" id="qFb" style="text-align:center">Hold the mic and say the sentence. / Giữ nút mic và nói câu trên.</div><div id="qCh"></div><div class="row" id="qRow"></div>`);
    wireSay(); speak((o.lines || []).join(" "));
    let fails = 0;
    const pass = (msg) => { $("qFb").textContent = msg; $("qMic").disabled = true; setTimeout(o.done, 1300); };
    const fallback = () => { if ($("qCh").childElementCount) return; $("qFb").textContent += " — or choose the right sentence:";
      shuffle([[o.target, 1]].concat(o.wrong.map(w => [w, 0]))).forEach(([t, ok]) => { const b = document.createElement("button"); b.className = "ch"; b.textContent = t;
        b.onclick = () => { speak(t); if (ok) { b.classList.add("ok"); pass("✅ Good! Try saying it out loud next time."); } else { b.classList.add("no"); $("qFb").textContent = "Not this one. Listen again 🔊"; } }; $("qCh").appendChild(b); }); };
    if (typeof SR === "undefined" || !SR) { $("qMic").style.display = "none"; $("qFb").textContent = "No microphone here."; fallback(); }
    else holdMic($("qMic"), t => $("qFb").textContent = "🎙️ " + t, (alts, conf, err) => {
      if (typeof MIC_DENIED === "function" && MIC_DENIED(err)) { $("qFb").textContent = "Chưa có quyền micro."; return fallback(); }
      let best = 0; alts.forEach(h => best = Math.max(best, match(o.target, h)));
      if (best >= 0.6) pass("✅ Great! " + Math.round(best * 100) + "%");
      else { fails++; $("qFb").textContent = (alts.length ? "🙂 Almost (" + Math.round(best * 100) + "%). Listen 🔊 and try again." : "I didn't hear you. Speak louder."); if (fails >= 2) fallback(); }
    });
    const ci = document.createElement("button"); ci.className = "ev-btn alt"; ci.textContent = "⌨️ Choose instead"; ci.onclick = () => { ci.remove(); fallback(); }; $("qRow").appendChild(ci);   // không tiện nói (ồn, trong lớp…)
    const x = document.createElement("button"); x.className = "ev-btn alt"; x.textContent = "Later"; x.onclick = close; $("qRow").appendChild(x);
  }

  /* ---------- các nhịp ---------- */
  function accept(id) {   // 📜 NHẬN
    const q = QUESTS[id];
    dialog({ kick: "📜 New quest · " + q.show, who: "The Knowledge Collector", lines: q.give.lines, vi: q.give.vi, choices: q.give.choices,
      done: () => { const s = S(); s.cur = id; s.st[id] = { b: 1 }; saveNow(); close(); flash("📜 <b>New quest!</b><br><span style='font-size:13px'>Find " + esc(q.hint) + " in the Hall of Scholars.</span>", 2800); } });
  }
  function onStatue(o) {   // chạm tượng trong Đền Danh Nhân (parts/interiors/scholars.js) – true = nhiệm vụ đã xử lý
    const q = Q(), b = beat(); if (!q) return false;
    if (b === 1) {
      const right = o.name === q.who;
      dialog({ kick: "🔔 Meet · Ask the statue", who: right ? "A lost spirit" : "A spirit", lines: ["Who am I? I can't remember…"], vi: "Hãy hỏi đúng câu để tìm " + q.hint + ".",
        choices: [[q.meet.ask, 1, right ? q.meet.yes : q.meet.no]].concat(q.meet.others.map(t => [t, 0, "Hmm… that's not the right question."])),
        done: () => { if (!right) { dialog({ kick: "🔔 Meet", who: "A spirit", lines: [q.meet.no], btn: "OK", done: close }); return; }
          dialog({ kick: "🔔 Meet · " + q.show, who: q.show + " (memory lost)", lines: [q.meet.yes, q.meet.question].concat(q.meet.clues), vi: q.meet.vi, btn: "I will help you!",
            done: () => { setBeat(2); close(); flash("🔍 <b>Find 3 knowledge pieces</b><br><span style='font-size:13px'>Tap the quest box to see where.</span>", 2800); } }); } });
      return true;
    }
    if (o.name !== q.who) return false;
    if (b === 5) { teach(); return true; }
    if (b === 6) { remember(); return true; }
    if (b >= 2) { dialog({ kick: BEAT[b], who: q.show, lines: [q.meet.question].concat(q.meet.clues), vi: BEAT_VI[b] + ".", btn: "OK", done: close }); return true; }
    return false;
  }
  function getPiece(f) {   // 💬 hỏi / 📍 nhặt
    const q = Q(); if (has(f.item)) return;
    dialog({ kick: "🔍 Find · knowledge piece", who: f.how === "ask" ? f.npc.split(" – ")[0] : "📍 " + f.area, lines: f.lines, vi: f.vi, btn: "Take it",
      done: () => { if (!addItem(save.items, BAG_SIZE, f.item)) { flash(bagFullMsg(f.item)); return; } saveNow(); close(); const it = ITEMS[f.item]; flash(it.icon + " <b>" + esc(it.name) + "</b><br><span style='font-size:13px'>Knowledge piece " + pieces().got + "/3</span>", 2400); } });
  }
  const pieces = () => { const q = Q(); return { got: q ? q.find.filter(f => has(f.item)).length : 0, all: q ? q.find.length : 3 }; };
  /* quái thiết kế đã có trong game chưa: mô hình trong parts/combat/models.js đặt file = mã quái (vd "to-he"), quái khu văn hoá đặt M.design = mã */
  const monId = M => (M.model && M.model.id) || M.design || null;
  function monReady(id) { try { return !!(typeof MONSTER_MODELS !== "undefined" && MONSTER_MODELS.ids && MONSTER_MODELS.ids().includes(id)) || !!(window.MON_READY && window.MON_READY[id]); } catch (e) { return false; } }
  function onKill(M) {   // ⚔️ mảnh rơi cho MỌI người đánh đúng quái thiết kế (không cần đang làm nhiệm vụ)
    const mid = monId(M); if (!mid) return;
    Object.keys(QUESTS).forEach(id => QUESTS[id].find.forEach(f => { if (f.how !== "drop" || f.mon !== mid) return;
      if (Math.random() < f.rate && typeof dropAt === "function") dropAt(M.g.position.x, M.g.position.z - 0.8, f.item); }));
  }
  function soonCopy(f) {   // quái chưa có trong game: Collector đưa bản sao mảnh (bật / tắt: QUEST_SOON_COPY trong quests.js)
    const it = ITEMS[f.item];
    dialog({ kick: "🚧 Coming soon · " + f.name, who: "The Knowledge Collector", lines: ["The " + f.name + " is not here yet. It is still sleeping in the mist.", "Take this copy of the piece for now."],
      vi: f.name + " chưa xuất hiện trong game. Collector tạm đưa bạn bản sao mảnh này.", btn: "Thank you!",
      done: () => { if (!addItem(save.items, BAG_SIZE, f.item)) { flash(bagFullMsg(f.item)); return; } saveNow(); close(); flash(it.icon + " <b>" + esc(it.name) + "</b>", 2000); } });
  }
  function makeDone(q, msg, ms) { q.find.forEach(f => takeItem(save.items, f.item)); setBeat(4); saveNow(); speak(msg);
    setTimeout(() => { close(); flash("🧪 <b>Experiment done!</b><br><span style='font-size:13px'>" + esc(msg) + "<br>Tell the Knowledge Collector what you found.</span>", 3200); }, ms || 1800); }
  function experiment() { const q = Q();
    if (typeof LABS !== "undefined" && LABS[S().cur]) return LABS[S().cur](LAB_KIT(q, { open, close, speak, esc, shuffle, onClose: f => { onCloseFn = f; }, done: (qq, msg) => makeDone(qq, msg, 4200) }));   // thí nghiệm riêng (parts/quests/labs*.js)
    if (q.make.kind === "order") return makeOrder(q); if (q.make.kind === "sort") return makeSort(q); return makeBoat(); }
  function makeOrder(q) {   // 🧪 xếp các bước đúng thứ tự: chạm lần lượt
    const m = q.make; let k = 0;
    open(`<div class="kick">🧪 Make · Experiment station</div><h2>${esc(m.title)}</h2><div class="vi">${esc(m.ask)}</div><div id="qDone"></div><div id="qCh"></div><div class="fb" id="qFb"></div><div class="row" id="qRow"></div>`);
    speak(m.ask);
    shuffle(m.steps.map((st, i) => [st, i])).forEach(([[ic, en, vi], i]) => { const b = document.createElement("button"); b.className = "ch"; b.innerHTML = ic + " " + esc(en) + `<div class="vi" style="margin:2px 0 0">${esc(vi)}</div>`;
      b.onclick = () => { if (i !== k) { $("qFb").textContent = "Not this step yet. What comes first? 🙂"; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 600); return; }
        speak(en); b.remove(); const d = document.createElement("div"); d.className = "beat done"; d.style.opacity = 1; d.textContent = (k + 1) + ". " + ic + " " + en; $("qDone").appendChild(d); k++; $("qFb").textContent = "";
        if (k === m.steps.length) { $("qFb").textContent = "✅ " + m.done; makeDone(q, m.done); } }; $("qCh").appendChild(b); });
    const x = document.createElement("button"); x.className = "ev-btn alt"; x.textContent = "Later"; x.onclick = close; $("qRow").appendChild(x);
  }
  function makeSort(q) {   // 🧪 chia đồ vật vào 2 nhóm: mỗi lần 1 món
    const m = q.make, list = shuffle(m.items); let k = 0;
    open(`<div class="kick">🧪 Make · Experiment station</div><h2>${esc(m.title)}</h2><div class="say" id="qItem" style="font-size:22px;text-align:center"></div><div class="vi" style="text-align:center">${esc(m.ask)}</div>
      <div class="row" id="qBins" style="justify-content:center"></div><div class="fb" id="qFb" style="text-align:center"></div><div id="qDone" style="display:flex;gap:10px"></div><div class="row" id="qRow"></div>`);
    const cols = m.bins.map(([ic, lb]) => { const c = document.createElement("div"); c.style.cssText = "flex:1;font-size:13px"; c.innerHTML = `<b>${ic} ${esc(lb)}</b>`; $("qDone").appendChild(c); return c; });
    const show = () => { const [ic, en] = list[k]; $("qItem").textContent = ic + " " + en; speak(en + ". " + m.ask); };
    m.bins.forEach(([ic, lb], bi) => { const b = document.createElement("button"); b.className = "ev-btn"; b.textContent = ic + " " + lb;
      b.onclick = () => { const [iic, en, right] = list[k]; if (bi !== right) { $("qFb").textContent = "Hmm, think again 🙂"; return; }
        $("qFb").textContent = "✅"; const d = document.createElement("div"); d.textContent = iic + " " + en; cols[bi].appendChild(d); k++;
        if (k === list.length) { $("qBins").innerHTML = ""; $("qItem").textContent = "✨"; $("qFb").textContent = "✅ " + m.done; makeDone(q, m.done); } else show(); }; $("qBins").appendChild(b); });
    show();
    const x = document.createElement("button"); x.className = "ev-btn alt"; x.textContent = "Later"; x.onclick = close; $("qRow").appendChild(x);
  }
  function makeBoat() {   // 🧪 LÀM – cân voi bằng thuyền (Lương Thế Vinh)
    const q = Q(), m = q.make, W = [2600, 3200, 3800][Math.floor(Math.random() * 3)];
    let ph = 0, stones = [], line = null;
    open(`<div class="kick">🧪 Make · Experiment station</div><h2>${esc(m.title)}</h2><canvas id="qCv" width="640" height="340"></canvas>
      <div class="say" id="qStep"></div><div class="vi" id="qStepVi"></div><div class="row" id="qBtns"></div><div class="fb" id="qFb"></div><div class="row" id="qRow"></div>`);
    const cv = $("qCv"), x = cv.getContext("2d"), load = () => (ph === 0 ? 0 : ph <= 2 && ph >= 1 && line !== null && stones.length === 0 && phElephant ? W : 0) + stones.reduce((a, b) => a + b, 0);
    let phElephant = false, sink = 0;
    const draw = () => {
      const L = (phElephant ? W : 0) + stones.reduce((a, b) => a + b, 0), target = Math.min(1.25, L / 4000) * 70; sink += (target - sink) * 0.2;
      x.clearRect(0, 0, 640, 340); const sky = x.createLinearGradient(0, 0, 0, 200); sky.addColorStop(0, "#bfe6ff"); sky.addColorStop(1, "#eaf6ff"); x.fillStyle = sky; x.fillRect(0, 0, 640, 200);
      const wy = 200; x.fillStyle = "#3b8fd6"; x.fillRect(0, wy, 640, 140); x.fillStyle = "rgba(255,255,255,.25)"; for (let i = 0; i < 640; i += 40) x.fillRect(i + (Date.now() / 60 % 40), wy + 6, 20, 3);
      const by = wy - 46 + sink;   // đáy thuyền
      x.fillStyle = "#8a5a2b"; x.beginPath(); x.moveTo(170, by); x.lineTo(470, by); x.lineTo(440, by + 60); x.lineTo(200, by + 60); x.closePath(); x.fill();
      x.fillStyle = "#6b4426"; x.fillRect(170, by - 6, 300, 8);
      if (line !== null) { x.strokeStyle = "#ffd43b"; x.lineWidth = 4; x.setLineDash([10, 6]); x.beginPath(); x.moveTo(180, by + line); x.lineTo(460, by + line); x.stroke(); x.setLineDash([]); x.fillStyle = "#ffd43b"; x.font = "bold 18px system-ui"; x.fillText("water line", 470, by + line + 6); }
      x.save(); x.beginPath(); x.rect(0, wy, 640, 140); x.clip(); x.fillStyle = "rgba(59,143,214,.55)"; x.fillRect(150, wy, 340, 80); x.restore();   // nước phủ phần thuyền chìm
      x.font = "84px 'Apple Color Emoji','Segoe UI Emoji',system-ui"; if (phElephant) x.fillText("🐘", 270, by - 4); else x.fillText("🐘", 520, wy - 20);
      x.font = "30px 'Apple Color Emoji','Segoe UI Emoji',system-ui"; stones.forEach((s, i) => x.fillText(s >= 500 ? "🪨" : "🪨", 190 + (i % 9) * 30, by - 4 - Math.floor(i / 9) * 26 - (s >= 500 ? 0 : 6)));
      x.fillStyle = "#13315c"; x.font = "bold 20px system-ui"; x.fillText("On the boat: " + (phElephant ? "elephant" : stones.length ? stones.reduce((a, b) => a + b, 0) + " kg of stones" : "nothing"), 14, 28);
      if (ph < 5 && $("qCv")) requestAnimationFrame(draw);
    };
    const btn = (t, fn, cls) => { const b = document.createElement("button"); b.className = "ev-btn " + (cls || ""); b.textContent = t; b.onclick = fn; $("qBtns").appendChild(b); return b; };
    const stepUI = () => { $("qBtns").innerHTML = ""; $("qStep").textContent = "Step " + (ph + 1) + ": " + m.steps[ph]; $("qStepVi").textContent = "🇻🇳 " + m.vi[ph]; speak(m.steps[ph]);
      if (ph === 0) btn("🐘 Put the elephant on", () => { phElephant = true; ph = 1; stepUI(); });
      if (ph === 1) btn("🖊️ Mark the line", () => { line = 46 - sink; ph = 2; $("qFb").textContent = "The water line is marked!"; stepUI(); });
      if (ph === 2) btn("🐘 Take the elephant off", () => { phElephant = false; ph = 3; stepUI(); });
      if (ph === 3) { const check = () => { const sum = stones.reduce((a, b) => a + b, 0);
          if (sum === W) { $("qFb").textContent = "✅ The water is at the line again!"; speak("The water is at the line again!"); ph = 4; setTimeout(stepUI, 900); }
          else $("qFb").textContent = sum > W ? "Too many stones! The water is above the line. Take one off." : "Not yet. The water is under the line."; };
        btn("+ 🪨 500 kg", () => { stones.push(500); check(); }); btn("+ 🪨 100 kg", () => { stones.push(100); check(); }); btn("↩ Take one off", () => { stones.pop(); check(); }, "alt"); }
      if (ph === 4) { const big = stones.filter(s => s === 500).length, small = stones.filter(s => s === 100).length;
        $("qFb").textContent = big + " × 500 kg + " + small + " × 100 kg = ?";
        shuffle([W, W - 400, W + 500]).forEach(v => { const b = btn(v + " kg", () => { if (v === W) { b.classList.add("ok"); speak("The elephant weighs " + W + " kilograms!"); $("qFb").textContent = "✅ The elephant weighs " + W + " kg!";
            ph = 5; q.find.forEach(f => takeItem(save.items, f.item)); setBeat(4); saveNow(); setTimeout(() => { close(); flash("🧪 <b>Experiment done!</b><br><span style='font-size:13px'>Tell the Knowledge Collector what you found.</span>", 2800); }, 1600); }
            else { $("qFb").textContent = "Count again: " + big + " × 500 + " + small + " × 100."; } }); }); }
    };
    void load; stepUI(); draw();
    const xx = document.createElement("button"); xx.className = "ev-btn alt"; xx.textContent = "Later"; xx.onclick = () => { ph = 5; close(); }; $("qRow").appendChild(xx);
  }
  function tell() {   // 🎤 NÓI – báo Collector → Trang Ghi Chép
    const q = Q();
    speakTask({ kick: "🎤 Tell · Grand Archive", who: "The Knowledge Collector", lines: ["Welcome back! What did you find?"], target: q.say, vi: q.sayVi, wrong: q.sayWrong,
      done: () => { addItem(save.items, BAG_SIZE, q.note); setBeat(5); close(); const it = ITEMS[q.note];
        flash(it.icon + " <b>" + esc(it.name) + "</b><br><span style='font-size:13px'>Take it to " + esc(q.show) + " in the Hall of Scholars.</span>", 3000); } });
  }
  function teach() {   // 🧑‍🏫 DẠY LẠI – đưa Trang + nói lại
    const q = Q();
    if (!has(q.note)) { dialog({ kick: "🧑‍🏫 Teach", who: q.show, lines: ["Do you have the note page?"], vi: "Bạn cần Trang Ghi Chép. Hãy quay lại Grand Archive gặp Collector.", btn: "OK", done: () => { setBeat(4); close(); } }); return; }
    speakTask({ kick: "🧑‍🏫 Teach · " + q.show, who: q.show, lines: [q.teach.give, "Now you are the teacher. Tell " + q.him + " what you learned."], target: q.say, vi: q.sayVi, wrong: q.sayWrong,
      done: () => { takeItem(save.items, q.note); setBeat(6); saveNow(); dialog({ kick: "🧑‍🏫 Teach", who: q.show, lines: [q.teach.thanks], btn: "Listen to " + (q.g === "she" ? "her" : q.g === "they" ? "their" : "his") + " story", done: remember }); } });
  }
  function remember() {   // 📖 HỒI ỨC – bài đọc + 3 câu hỏi + câu Why? → thưởng
    const q = Q(), st = q.story;
    open(`<div class="kick">📖 Remember · ${esc(q.show)}</div><h2>${esc(st.title)}</h2><div class="row" style="margin:0 0 6px"><button class="ev-btn alt" id="qAll">🔊 Read to me</button><button class="ev-btn alt" id="qVi">🇻🇳 Dịch</button></div>
      <div class="read" id="qRead">${st.en.map((l, i) => `<p data-say="${esc(l)}">${esc(l)}<span class="v" style="display:none">${esc(st.vi[i] || "")}</span></p>`).join("")}</div><div class="row"><button class="ev-btn" id="qGo">Questions →</button></div>`);
    wireSay(); let viOn = false;
    $("qAll").onclick = () => speak(st.en.join(" "));
    $("qVi").onclick = () => { viOn = !viOn; $("qRead").querySelectorAll(".v").forEach(e => e.style.display = viOn ? "block" : "none"); };
    $("qGo").onclick = () => quiz(0);
    const quiz = (k) => {
      const last = k >= st.quiz.length, [qq, opts, ok, expl] = last ? st.why : st.quiz[k];
      open(`<div class="kick">📖 ${last ? "Why?" : "Question " + (k + 1) + "/" + st.quiz.length}</div><h2>${esc(qq)}</h2><div id="qCh"></div><div class="fb" id="qFb"></div><div class="row"><button class="ev-btn alt" id="qBack">← Story</button></div>`);
      speak(qq); $("qBack").onclick = remember;
      opts.map((t, i) => [t, i === ok]).forEach(([t, good]) => { const b = document.createElement("button"); b.className = "ch"; b.textContent = t;
        b.onclick = () => { if (good) { b.classList.add("ok"); $("qFb").textContent = expl || "✅ Correct!"; speak(t); $("qCh").querySelectorAll("button").forEach(x => x.disabled = true); setTimeout(() => last ? finish() : quiz(k + 1), expl ? 2600 : 1100); }
          else { b.classList.add("no"); $("qFb").textContent = "Read the story again 🙂"; } }; $("qCh").appendChild(b); });
    };
  }
  function finish() {   // trao chiêu + quà ngẫu nhiên + tượng hoá vàng
    const q = Q(), id = S().cur;
    let r = Math.random() * 100, gift = q.gifts[0][0]; for (const [g, p] of q.gifts) { if ((r -= p) < 0) { gift = g; break; } }
    addItem(save.items, BAG_SIZE, gift); addCoins(50);
    S().done[id] = Date.now(); S().cur = null; delete S().st[id]; saveNow();
    if (typeof SCHOLAR_HALL !== "undefined") SCHOLAR_HALL.refresh();
    const it = ITEMS[gift], known = save.combat && save.combat.learned && save.combat.learned[q.skill];
    dialog({ kick: "✨ Memory restored", who: q.show, lines: [q.thanks], vi: "Danh nhân đã nhớ lại! Quà: " + it.icon + " " + it.name + " · +50 🪙 · 📘 Trang mới trong Sổ Tri Thức (nút 📘)", btn: "Thank you!", closable: false,
      done: () => { close(); if (!known && typeof LORE !== "undefined") LORE.learn(q.skill); else flash(it.icon + " <b>" + esc(it.name) + "</b> · +50 🪙", 2400); } });
  }

  /* ---------- việc tiếp theo: gợi ý, nơi cần tới, chỗ bấm ---------- */
  function cityTarget(id) { const P = CITY.find(c => c.id === id); return P ? { name: P.name, say: P.type === "home" ? "your home" : "the " + P.type, x: P.doorPos.x, z: P.doorPos.z } : null; }
  function plan() {   // { text, vi, place (id phòng / null = ngoài trời / "wild"), x, z (chỗ dấu ❗), guide }
    const q = Q(), b = beat();
    if (!q) { const nid = next(); if (!nid) return null; const L = npcOf(COLLECTOR);
      return { text: "📜 New quest! Talk to the Knowledge Collector", sub: "Grand Archive · east of the plaza", vi: "Nhận nhiệm vụ mới ở Grand Archive", place: "archive", mark: L && L.mesh, spot: L && { label: "📜 New quest", fn: () => accept(nid) }, guide: cityTarget("archive") }; }
    if (b === 1) return { text: "🔔 Find " + q.hint, sub: "Hall of Scholars · ask the statues", vi: "Vào Đền Danh Nhân, hỏi các tượng ở Chương " + q.ch, place: "scholars", guide: cityTarget("scholars") };
    if (b === 2) { const f = q.find.find(f => !has(f.item)), n = pieces();
      if (!f) { setBeat(3); return plan(); }
      const base = { text: "🔍 Find 3 knowledge pieces (" + n.got + "/" + n.all + ")", vi: "Tìm 3 mảnh tri thức" };
      if (f.how === "ask") { const L = npcOf(f.npc); return Object.assign(base, { sub: "Ask " + f.npc.split(" – ")[0] + " · " + ((CITY.find(c => c.id === f.place) || {}).name || "outside"), place: f.place, mark: L && L.mesh, spot: L && { label: f.label, fn: () => getPiece(f) }, guide: f.place ? cityTarget(f.place) : L && { name: f.npc.split(" – ")[0], say: f.npc.split(" – ")[0], x: L.x, z: L.z, npc: true } }); }
      if (f.how === "pick" && f.place) { const P = CITY.find(c => c.id === f.place), R = P && P.room; return Object.assign(base, { sub: "Pick it up · " + f.area, place: f.place, x: R ? R.cx + f.rx : null, z: R ? R.cz + f.rz : null, spot: { label: f.label, fn: () => getPiece(f) }, guide: cityTarget(f.place) }); }
      if (f.how === "pick") return Object.assign(base, { sub: "Pick it up · " + f.area, place: null, x: f.x, z: f.z, spot: { label: f.label, fn: () => getPiece(f) }, guide: { name: f.area, say: "the " + f.area.toLowerCase(), x: f.x, z: f.z } });
      if (!monReady(f.mon)) { const L = npcOf(COLLECTOR); return Object.assign(base, { sub: "🚧 " + f.name + " (" + f.area + ") is coming soon" + (typeof QUEST_SOON_COPY !== "undefined" && QUEST_SOON_COPY ? " · ask the Collector for a copy" : ""),
        place: "archive", mark: QUEST_SOON_COPY && L && L.mesh, spot: QUEST_SOON_COPY && L && { label: "📜 Ask for a copy", fn: () => soonCopy(f) }, guide: cityTarget("archive") }); }
      const gt = GATE[f.dir]; return Object.assign(base, { sub: "⚔️ " + f.where + " (" + Math.round(f.rate * 100) + "%)", place: "wild", guide: gt ? { name: f.where, say: "the gate to " + f.area, x: gt.x, z: gt.z } : cityTarget("archive") }); }
    if (b === 3) { let at = (q.make && q.make.at) || "archive"; if (!STATIONS[at] || !CITY.find(c => c.id === at)) at = "archive";   // trạm thí nghiệm theo nơi (make.at), chưa có thì về Grand Archive
      const st = STATIONS[at] || (typeof ARCHIVE_HALL !== "undefined" && ARCHIVE_HALL.station && ARCHIVE_HALL.station()), PN = CITY.find(c => c.id === at).name;
      return { text: "🧪 Do the experiment", sub: PN + " · experiment station", vi: "Làm thí nghiệm ở Trạm thí nghiệm (" + PN + ")", place: at, x: st && st.x, z: st && st.z, spot: st && { label: "🧪 Experiment", fn: experiment }, guide: cityTarget(at) }; }
    if (b === 4) { const L = npcOf(COLLECTOR); return { text: "🎤 Tell the Collector what you found", sub: "Grand Archive", vi: "Về Grand Archive, nói kết quả cho Collector", place: "archive", mark: L && L.mesh, spot: L && { label: "🎤 Tell him", fn: tell }, guide: cityTarget("archive") }; }
    const sp = typeof SCHOLAR_HALL !== "undefined" && SCHOLAR_HALL.slotOf && SCHOLAR_HALL.slotOf(q.who);
    return { text: b === 5 ? "🧑‍🏫 Teach " + q.show : "📖 Hear " + q.show + "'s story", sub: "Hall of Scholars · Chapter " + ["I", "II", "III", "IV"][q.ch - 1], vi: b === 5 ? "Mang Trang Ghi Chép tới dạy lại danh nhân" : "Nghe danh nhân kể chuyện", place: "scholars", x: sp && sp.x, z: sp && sp.z, y: sp && sp.y, guide: cityTarget("scholars") };
  }
  function here(p) { return p.place === "wild" ? false : p.place ? !!(room && room.P.id === p.place) : !room; }
  function nearSpot() {   // index.html updateCity: chỗ bấm của nhiệm vụ (ưu tiên hơn chỗ bấm thường)
    const p = cur; if (!p || !p.spot || !here(p)) return null;
    const pos = p.mark ? p.mark.position : { x: p.x, z: p.z }; if (pos.x == null) return null;
    return Math.hypot(player.position.x - pos.x, player.position.z - pos.z) < (p.mark ? 2.6 : 1.8) ? p.spot : null;
  }
  function guide() { const p = cur; if (!p || !p.guide) return; close();
    if (room) { if (here(p)) { flash("❗ It's here! Look for the gold mark.", 2000); return; }
      const up = p.place && CITY.find(c => c.id === p.place); if (up && up.inside === room.P.id) { flash("⬆️ Go up the spiral stairs to the " + up.name + ".", 2400); return; }   // phòng tầng trên (Codebreak)
      flash("🚪 Go outside first, then follow the arrow.", 2200); return; }
    if (typeof guideTo === "function") guideTo(p.guide); }
  function openLog() {
    const q = Q(), b = beat(), p = cur;
    if (!q) { if (!p) return; open(`<div class="kick">📜 Quest log</div><h2>${esc(p.text)}</h2><div class="vi">🇻🇳 ${esc(p.vi)}</div><div class="row"><button class="ev-btn" id="qGd">🧭 Guide me</button><button class="ev-btn alt" id="qX">Close</button></div>`);
      $("qGd").onclick = guide; $("qX").onclick = close; return; }
    const rows = BEAT.map((t, i) => { const st = i < b ? "done" : i === b ? "now" : ""; let h = `<div class="beat ${st}">${i < b ? "✅" : i === b ? "➡️" : "⬜"} ${t} <span style="opacity:.7">· ${BEAT_VI[i]}</span></div>`;
      if (i === 2) h += q.find.map(f => { const it = ITEMS[f.item]; return `<div class="piece">${has(f.item) || b > 2 ? "✅" : "⬜"} ${it.icon} ${esc(it.name)} <span style="opacity:.7">· ${f.how === "ask" ? "💬 " + esc(f.npc.split(" – ")[0]) : f.how === "pick" ? "📍 " + esc(f.area) : (monReady(f.mon) ? "⚔️ " : "🚧 ") + esc(f.where) + " " + Math.round(f.rate * 100) + "%"}</span></div>`; }).join(""); return h; }).join("");
    open(`<div class="kick">📜 Quest log · Chapter ${q.ch}</div><h2>${esc(q.show)}</h2><div class="vi">Lv.${q.lv} · ${esc(q.who)}</div>${rows}
      <div class="say" style="margin-top:10px">${esc(p ? p.text : "")}<div class="vi" style="margin:2px 0 0">${esc(p ? p.sub || "" : "")} · ${esc(p ? p.vi : "")}</div></div>
      <div class="row"><button class="ev-btn" id="qGd">🧭 Guide me</button><button class="ev-btn alt" id="qX">Close</button></div>`);
    $("qGd").onclick = guide; $("qX").onclick = close;
  }
  /* ---------- tick: cập nhật ô gợi ý + dấu ❗ ---------- */
  let cur = null, tT = 0, mark = null;
  function tick(dt, t) {
    if ((tT -= dt) <= 0) { tT = 0.4; initUI();
      cur = (lvl() >= 10 || Q()) ? plan() : null;
      const c = $("qChip"), g = $("gateChip"); c.style.display = cur && !(typeof CB !== "undefined" && CB.on && false) ? "block" : "none";
      if (cur) c.innerHTML = esc(cur.text) + (cur.sub ? "<small>" + esc(cur.sub) + " ›</small>" : "");
      c.style.top = "calc(" + (g && g.style.display === "block" ? 158 : 130) + "px + env(safe-area-inset-top,0px))"; }
    if (!mark) { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d"); x.fillStyle = "#ffd43b"; x.strokeStyle = "#7a4a00"; x.lineWidth = 5; x.font = "bold 54px system-ui"; x.textAlign = "center"; x.textBaseline = "middle"; x.strokeText("!", 32, 34); x.fillText("!", 32, 34);
      mark = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), depthTest: false, transparent: true })); mark.scale.setScalar(0.9); mark.renderOrder = 10; scene.add(mark); }
    const p = cur; let show = false;
    if (p && here(p)) { const pos = p.mark ? p.mark.position : (p.x != null ? { x: p.x, z: p.z, y: p.y || 0 } : null);
      if (pos) { show = true; mark.position.set(pos.x, (p.mark ? 2.9 : (pos.y || 0) + 3.4) + Math.sin(t * 3) * 0.15, pos.z); } }
    mark.visible = show;
  }
  /* chiêu đang chờ nhiệm vụ: không tự mở theo cấp (parts/combat/lore.js) */
  function gated(skillId) { return Object.keys(QUESTS).some(id => QUESTS[id].skill === skillId && !S().done[id]); }
  function isDone(name) { return Object.keys(QUESTS).some(id => QUESTS[id].who === name && S().done[id]); }
  return { tick, nearSpot, onKill, onStatue, gated, isDone, openLog, accept, monReady, experiment, plan: () => cur };
})();
