/* EnglishVerse – THÍ NGHIỆM RIÊNG: chương 4 + Marie Curie, Dmitri Mendeleev (chuẩn chất lượng: đầu file parts/quests/labs.js). */

/* 🔭 GALILEO – lắp kính thiên văn, chỉnh nét, quan sát Sao Mộc 4 đêm, tự phát hiện 4 "ngôi sao nhỏ" là MẶT TRĂNG quay quanh Sao Mộc (1610).
   Vị trí 4 mặt trăng theo chu kỳ thật (Io 1,77 · Europa 3,55 · Ganymede 7,15 · Callisto 16,7 ngày), mặt trăng nằm sau Sao Mộc thì bị che. */
LABS.galileo = function (L) {
  const { x } = L.stage({ title: "Build a telescope and watch Jupiter" }), W = 640, H = 360;
  const stars = Array.from({ length: 70 }, (_, i) => [(i * 97.3) % W, (i * 53.7) % H, 0.6 + (i % 3) * 0.5, i]);
  const MO = [[1.77, 34, "#f4d27a"], [3.55, 52, "#e8e2d0"], [7.15, 80, "#c9b79a"], [16.7, 118, "#9a8f84"]];
  let ph = 0, big = null, small = null, knob = 120, target = 430, night = 0, seen = [], tapped = [], drag = false;
  const lensBig = { x: 140, y: 290, r: 34 }, lensSmall = { x: 250, y: 300, r: 18 }, TUBE = { x: 300, y: 120, w: 300, h: 56 };
  const moonsAt = n => MO.map(([P, r, c], i) => { const a = 2 * Math.PI * (n * 1.0 + i * 0.37) / P; return { x: Math.cos(a) * r, z: Math.sin(a), c, i }; });
  function sky() { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#050a1f"); g.addColorStop(1, "#1a2350"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    stars.forEach(([sx, sy, s, i]) => { x.globalAlpha = 0.5 + 0.5 * Math.sin(performance.now() / 600 + i); x.fillStyle = "#fff"; x.fillRect(sx, sy, s, s); }); x.globalAlpha = 1; }
  function lens(o, r, label) { const g = x.createRadialGradient(o.x - r * 0.3, o.y - r * 0.3, 2, o.x, o.y, r); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#7fc8f0");
    x.fillStyle = g; x.beginPath(); x.ellipse(o.x, o.y, r * 0.35, r, 0, 0, 7); x.fill(); x.strokeStyle = "#c9a227"; x.lineWidth = 3; x.stroke();
    x.fillStyle = "#ffe9a8"; x.font = "bold 15px system-ui"; x.textAlign = "center"; x.fillText(label, o.x, o.y + r + 20); }
  function bench() {   // bàn gỗ + ống đồng + 2 thấu kính
    sky(); x.fillStyle = "#5a3a20"; x.fillRect(0, 250, W, 110); x.fillStyle = "#6b4a32"; x.fillRect(0, 250, W, 10);
    const g = x.createLinearGradient(0, TUBE.y, 0, TUBE.y + TUBE.h); g.addColorStop(0, "#e9c46a"); g.addColorStop(0.5, "#c9a227"); g.addColorStop(1, "#7a5a12");
    x.fillStyle = g; L.rr(x, TUBE.x, TUBE.y, TUBE.w, TUBE.h, 10); x.fill(); x.fillStyle = "#3a2a10"; [TUBE.x + 4, TUBE.x + TUBE.w - 12].forEach(X => x.fillRect(X, TUBE.y - 4, 8, TUBE.h + 8));
    x.fillStyle = "#ffe9a8"; x.font = "bold 14px system-ui"; x.textAlign = "left"; x.fillText("FRONT →", TUBE.x + TUBE.w - 70, TUBE.y - 12); x.fillText("← BACK (eye)", TUBE.x, TUBE.y - 12);
    if (big) lens({ x: TUBE.x + TUBE.w - 8, y: TUBE.y + TUBE.h / 2 }, 30, ""); else lens(lensBig, lensBig.r, "big lens");
    if (small) lens({ x: TUBE.x + 8, y: TUBE.y + TUBE.h / 2 }, 16, ""); else lens(lensSmall, lensSmall.r, "small lens");
    L.emoji(x, "👁️", TUBE.x - 36, TUBE.y + TUBE.h / 2, 34);
  }
  function view(blur, n, mark) {   // nhìn qua thị kính: vòng tròn tối, Sao Mộc + mặt trăng
    sky(); const cx = 250, cy = 180, R = 150;
    x.save(); x.beginPath(); x.arc(cx, cy, R, 0, 7); x.clip(); x.fillStyle = "#02040c"; x.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    const ms = moonsAt(n), draw = (dx, dy, a) => { x.globalAlpha = a;
      ms.filter(m => m.z < 0).forEach(m => { x.fillStyle = m.c; x.beginPath(); x.arc(cx + m.x + dx, cy + dy, 4, 0, 7); x.fill(); });
      const g = x.createRadialGradient(cx - 6 + dx, cy - 6 + dy, 2, cx + dx, cy + dy, 22); g.addColorStop(0, "#fff3d6"); g.addColorStop(1, "#c98a4a"); x.fillStyle = g; x.beginPath(); x.arc(cx + dx, cy + dy, 22, 0, 7); x.fill();
      x.fillStyle = "rgba(140,80,40,.45)"; [-8, 0, 8].forEach(o => x.fillRect(cx - 21 + dx, cy + o - 2 + dy, 42, 3));
      ms.filter(m => m.z >= 0 && Math.abs(m.x) > 22).forEach(m => { x.fillStyle = m.c; x.beginPath(); x.arc(cx + m.x + dx, cy + dy, 4, 0, 7); x.fill(); }); };
    if (blur > 2) { const k = Math.min(14, blur); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; draw(Math.cos(a) * k, Math.sin(a) * k, 0.12); } } else draw(0, 0, 1);
    x.globalAlpha = 1; x.restore();
    const v = x.createRadialGradient(cx, cy, R * 0.75, cx, cy, R); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.85)"); x.fillStyle = v; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
    x.strokeStyle = "#c9a227"; x.lineWidth = 6; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
    if (mark) mark.forEach(m => { x.strokeStyle = "#51cf66"; x.lineWidth = 2.5; x.beginPath(); x.arc(cx + m, cy, 11, 0, 7); x.stroke(); });
    return { cx, cy, ms };
  }
  function notebook() {   // sổ ghi chép của Galileo: mỗi đêm 1 dòng
    x.fillStyle = "#f4ead2"; L.rr(x, 420, 30, 205, 300, 8); x.fill(); x.fillStyle = "#3a2a10"; x.font = "bold 15px Georgia"; x.textAlign = "left"; x.fillText("My notes", 432, 54);
    seen.forEach((row, i) => { const Y = 90 + i * 62; x.font = "13px Georgia"; x.fillStyle = "#3a2a10"; x.fillText("Night " + (i + 1), 432, Y - 14); x.fillStyle = "#c98a4a"; x.beginPath(); x.arc(522, Y, 7, 0, 7); x.fill();
      row.forEach(m => { x.fillStyle = "#3a2a10"; x.beginPath(); x.arc(522 + m * 0.55, Y, 2.6, 0, 7); x.fill(); }); });
  }
  L.loop(() => {
    if (ph <= 1) bench();
    else if (ph === 2) { view(Math.abs(knob - target) / 9, 0); x.fillStyle = "#2c365f"; L.rr(x, 40, 330, 560, 14, 7); x.fill(); x.fillStyle = "#ffd43b"; x.beginPath(); x.arc(knob, 337, 20, 0, 7); x.fill();
      x.fillStyle = "#2a1a00"; x.font = "bold 13px system-ui"; x.textAlign = "center"; x.fillText("focus", knob, 341); }
    else if (ph >= 3) { const v = view(0, night, tapped); if (ph >= 4) notebook(); }
  });
  // 1) lắp kính
  L.step(1, 4, "Put the big lens at the front of the tube.", "Đặt thấu kính to ở đầu trước của ống."); L.word("lens", "🔍", "thấu kính"); L.word("tube", "🟫", "ống");
  L.pointer({ down(X, Y) {
    if (ph === 0) { const hitB = Math.hypot(X - lensBig.x, Y - lensBig.y) < 50, hitS = Math.hypot(X - lensSmall.x, Y - lensSmall.y) < 40;
      if (!big && hitB) { big = true; L.fb("✅ The big lens is at the front."); L.say("Now put the small lens at the back, near your eye.", "Giờ đặt thấu kính nhỏ ở đầu sau, gần mắt."); return; }
      if (!big && hitS) { L.fb("Hmm, the small lens goes at the back. Find the big lens 🙂"); return; }
      if (big && hitS) { small = true; ph = 1; L.fb("✅ Your telescope is ready!"); L.word("telescope", "🔭", "kính thiên văn");
        setTimeout(() => { ph = 2; L.step(2, 4, "Look at Jupiter. Drag the knob to focus.", "Nhìn Sao Mộc. Kéo núm để chỉnh cho nét."); L.word("focus", "🎯", "chỉnh nét"); }, 1500); } }
    else if (ph === 2) drag = Math.abs(Y - 337) < 40;
    else if (ph === 4) { const ms = moonsAt(night).filter(m => !(m.z >= 0 && Math.abs(m.x) <= 22) && !(m.z < 0 && Math.abs(m.x) <= 22));
      const hit = ms.find(m => Math.hypot(X - (250 + m.x), Y - 180) < 22 && !tapped.includes(m.x)); if (!hit) { L.fb("Tap the little stars next to Jupiter."); return; }
      tapped.push(hit.x); L.fb("⭐ " + tapped.length + "/" + ms.length);
      if (tapped.length === ms.length) { seen.push(tapped.slice()); L.btns(night < 3 ? [["🌙 Next night", () => nextNight(), "ok"]] : [["📓 Look at my notes", () => think(), "ok"]]); } }
  }, move(X, Y, held) { if (ph === 2 && drag && held) { knob = Math.max(60, Math.min(580, X)); if (Math.abs(knob - target) < 14) { drag = false; knob = target; sharp(); } } }, up() { drag = false; } });
  function sharp() { ph = 3; L.fb("✅ Sharp! Now Jupiter is clear.");
    L.predict("Look! There are little stars next to Jupiter. Will they move?", "Có vài 'ngôi sao nhỏ' cạnh Sao Mộc. Chúng có di chuyển không?",
      [["Yes, I think they will move.", true, "Let's watch for four nights!"], ["No, stars never move.", false, "Let's watch for four nights and see!"]], () => { ph = 4; nextNight(true); }); }
  function nextNight(first) { if (!first) night++; tapped = []; L.btns([]);
    L.step(3, 4, "Night " + (night + 1) + ". Tap each little star near Jupiter.", "Đêm " + (night + 1) + ". Chạm vào từng ngôi sao nhỏ cạnh Sao Mộc để ghi lại."); }
  function think() { ph = 5; L.step(4, 4, "Look at your notes. The little stars change places every night.", "Xem sổ: các ngôi sao nhỏ đổi chỗ mỗi đêm.");
    setTimeout(() => L.choose("They stay near Jupiter, left and right. So they go … Jupiter.", "Chúng luôn ở gần Sao Mộc, lúc bên trái lúc bên phải. Vậy chúng đi … Sao Mộc.",
      [["around", true, "Yes! They go around Jupiter."], ["into", false, "They never go into Jupiter. Look again 🙂"], ["far away from", false, "They always stay near Jupiter 🙂"]], () => {
        L.word("moon", "🌕", "mặt trăng"); L.word("go around", "🔄", "quay quanh");
        L.choose("So what are the little stars?", "Vậy các 'ngôi sao nhỏ' là gì?", [["They are moons of Jupiter.", true, "Galileo saw them in 1610!"], ["They are birds.", false, "Birds can't fly in space 🙂"], ["They are lights on a plane.", false, "There were no planes in 1610 🙂"]], L.finish); }), 1400); }
};

/* ☢️ MARIE CURIE – đồ bảo hộ, nghiền quặng, dò bằng máy đếm (kim + tiếng tách), tìm lọ RADIUM rồi tắt đèn: radium phát sáng xanh. Bài học: phải cẩn thận. */
LABS.curie = function (L) {
  const { x } = L.stage({ title: "Find the glowing element" }), W = 640, H = 360;
  let ph = 0, gear = { gloves: false, goggles: false }, grind = 0, det = { x: 120 }, dark = 0, found = false, clicks = [];
  const bottles = [0, 1, 2, 3, 4, 5].map(i => ({ x: 110 + i * 85, y: 250, hot: i === 4 ? 1 : i === 1 ? 0.25 : 0.05 }));
  const ITEMS = { gloves: { x: 160, y: 250, e: "🧤" }, goggles: { x: 300, y: 250, e: "🥽" } };
  function room() { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#dfe7ea"); g.addColorStop(1, "#b8c4c8"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = "#6b4a32"; x.fillRect(0, 285, W, 75); x.fillStyle = "#7a5a3e"; x.fillRect(0, 285, W, 8);
    x.fillStyle = "#9fb3b9"; L.rr(x, 30, 30, 150, 110, 6); x.fill(); x.fillStyle = "#e8f4f8"; L.rr(x, 38, 38, 134, 94, 4); x.fill(); x.fillStyle = "#3a4a50"; x.font = "bold 13px Georgia"; x.textAlign = "center"; x.fillText("Paris, 1898", 105, 90); }
  function bottle(b, i) { const glow = dark * b.hot; if (glow > 0.05) { const gg = x.createRadialGradient(b.x, b.y - 20, 2, b.x, b.y - 20, 60 * glow + 10); gg.addColorStop(0, "rgba(120,255,200," + (0.9 * glow) + ")"); gg.addColorStop(1, "rgba(120,255,200,0)"); x.fillStyle = gg; x.beginPath(); x.arc(b.x, b.y - 20, 70, 0, 7); x.fill(); }
    x.fillStyle = "rgba(200,230,240,.55)"; L.rr(x, b.x - 18, b.y - 50, 36, 56, 6); x.fill(); x.strokeStyle = "#5a6a70"; x.lineWidth = 2; x.stroke(); x.fillStyle = "#5a6a70"; x.fillRect(b.x - 8, b.y - 60, 16, 10);
    x.fillStyle = glow > 0.3 ? "#7dffcf" : "#8a8a7a"; x.fillRect(b.x - 14, b.y - 18, 28, 20); x.fillStyle = dark > 0.5 ? "#cfe" : "#334"; x.font = "bold 13px system-ui"; x.fillText("#" + (i + 1), b.x, b.y + 22); }
  L.loop((t, dt) => {
    room();
    if (ph === 0) { Object.entries(ITEMS).forEach(([k, o]) => { if (!gear[k]) { x.fillStyle = "#fff8"; x.beginPath(); x.arc(o.x, o.y, 42, 0, 7); x.fill(); L.emoji(x, o.e, o.x, o.y, 52); } });
      L.emoji(x, "🧑‍🔬", 500, 200, 110); if (gear.gloves) L.emoji(x, "🧤", 470, 250, 34); if (gear.goggles) L.emoji(x, "🥽", 500, 160, 40); }
    if (ph === 1) { x.fillStyle = "#8a8a7a"; x.beginPath(); x.ellipse(320, 250, 110, 34, 0, 0, 7); x.fill(); x.fillStyle = "#5a5a4a"; x.beginPath(); x.ellipse(320, 240, 95, 22, 0, 0, 7); x.fill();
      for (let i = 0; i < 18 - grind / 6; i++) { x.fillStyle = "#4a4a3e"; x.beginPath(); x.arc(250 + (i * 37) % 140, 236 + (i * 13) % 10, 9 - grind / 14, 0, 7); x.fill(); }
      x.fillStyle = "#b5a58a"; x.beginPath(); x.ellipse(320, 240, grind * 0.9, grind * 0.2, 0, 0, 7); x.fill();
      const py = 150 + Math.abs(Math.sin(t * 3)) * 0; x.save(); x.translate(360, py); x.rotate(-0.5); x.fillStyle = "#7a6a5a"; L.rr(x, -12, -90, 24, 110, 10); x.fill(); x.restore();
      x.fillStyle = "#2c365f"; L.rr(x, 170, 320, 300, 16, 8); x.fill(); x.fillStyle = "#ffd43b"; L.rr(x, 170, 320, 3 * grind, 16, 8); x.fill(); }
    if (ph >= 2) { if (ph === 4) dark = Math.min(1, dark + dt * 0.8);
      bottles.forEach(bottle); if (dark > 0) { x.fillStyle = "rgba(5,10,25," + 0.85 * dark + ")"; x.fillRect(0, 0, W, H); bottles.forEach(bottle); }
      if (ph === 2 || ph === 3) { const near = bottles.reduce((a, b) => Math.max(a, b.hot * Math.max(0, 1 - Math.abs(b.x - det.x) / 70)), 0);
        if (Math.random() < near * 1.2 + 0.02) clicks.push({ x: det.x + 40, y: 120, a: 1 }); clicks.forEach(c => { c.y -= 40 * dt; c.a -= dt; x.globalAlpha = Math.max(0, c.a); x.fillStyle = "#e03131"; x.font = "bold 14px system-ui"; x.fillText("click", c.x, c.y); }); x.globalAlpha = 1; clicks = clicks.filter(c => c.a > 0);
        x.fillStyle = "#343a40"; L.rr(x, det.x - 40, 120, 80, 56, 8); x.fill(); x.fillStyle = "#f8f9fa"; x.beginPath(); x.arc(det.x, 168, 30, Math.PI, 0); x.fill();
        x.strokeStyle = "#e03131"; x.lineWidth = 3; x.beginPath(); x.moveTo(det.x, 168); const a = Math.PI + 0.2 + near * 2.7; x.lineTo(det.x + Math.cos(a) * 26, 168 + Math.sin(a) * 26); x.stroke();
        x.strokeStyle = "#868e96"; x.lineWidth = 4; x.beginPath(); x.moveTo(det.x, 176); x.lineTo(det.x, 196); x.stroke(); } }
  });
  const take = k => { if (gear[k]) return; gear[k] = true; L.word(k === "gloves" ? "gloves" : "goggles", ITEMS[k].e, k === "gloves" ? "găng tay" : "kính bảo hộ");
    if (gear.gloves && gear.goggles) { L.fb("✅ Safe! Now you can work."); L.word("safe", "🦺", "an toàn"); setTimeout(grindStep, 1300); } };
  function grindStep() { ph = 1; L.step(2, 4, "Grind the rock into powder. Tap the bowl many times.", "Nghiền quặng thành bột: chạm vào cối nhiều lần."); L.word("rock", "🪨", "đá / quặng"); L.word("powder", "🫙", "bột"); }
  const pound = () => { grind = Math.min(100, grind + 9); if (grind >= 100 && ph === 1) { ph = 2; L.fb("✅ Fine powder! Marie and Pierre made many bottles from tons of rock.");
    setTimeout(() => L.predict("This machine counts tiny invisible rays. More clicks means…", "Máy này đếm 'tia' vô hình. Càng nhiều tiếng 'tách' nghĩa là…",
      [["more rays here.", true, "Yes! Let's find the bottle with the most clicks."], ["the machine is broken.", false, "Let's see!"]], () => { ph = 3; L.step(3, 4, "Drag the counter over the bottles. Tap the bottle with the most clicks.", "Kéo máy đếm qua các lọ. Chạm vào lọ kêu nhiều nhất."); L.word("counter", "📟", "máy đếm"); }), 1500); } };
  const pick = i => { if (bottles[i].hot < 1) { L.fb("Only a few clicks here. Try another bottle 🙂"); return; } ph = 4; found = true; L.fb("✅ Bottle #5 is very strong!");
    L.say("Turn off the lights. Look at bottle number five.", "Tắt đèn. Nhìn lọ số 5."); setTimeout(() => { L.word("glow", "✨", "phát sáng"); L.word("radium", "🟢", "chất radium");
      L.choose("It glows in the dark! Can we hold it in our hands all day?", "Nó phát sáng trong bóng tối! Ta có thể cầm nó cả ngày không?", [["No. We must be careful with it.", true, "Right! Its rays can hurt us. Marie Curie got sick from them."], ["Yes, it's a toy.", false, "Hmm… the rays can hurt our body 🙂"]], L.finish); }, 2200); };
  L.step(1, 4, "Safety first! Put on the gloves and the goggles.", "An toàn trước! Đeo găng tay và kính bảo hộ.");
  let drag = false;
  L.pointer({ down(X, Y) { if (ph === 0) { Object.entries(ITEMS).forEach(([k, o]) => { if (Math.hypot(X - o.x, Y - o.y) < 55) take(k); }); }
      else if (ph === 1) { if (Math.hypot(X - 320, Y - 240) < 140) pound(); }
      else if (ph === 3) { if (Y > 110 && Y < 200) drag = true; else { const i = bottles.findIndex(b => Math.abs(X - b.x) < 35 && Y > 190); if (i >= 0) pick(i); } } },
    move(X, Y, held) { if (ph >= 2 && ph <= 3 && (drag || held)) det.x = Math.max(60, Math.min(580, X)); }, up() { drag = false; } });
  L.expose({ take, pound, pick, ph: () => ph });
};

/* 🃏 MENDELEEV – xếp thẻ nguyên tố theo cân nặng, xếp "bạn giống nhau" vào cùng cột, đoán ô trống (gallium 1875), ghép H + H + O thành nước. */
LABS.mendeleev = function (L) {
  const { x } = L.stage({ title: "Put the elements in order" }), W = 640, H = 360;
  const ROW1 = [["Li", 7, "#ff8787"], ["Be", 9, "#ffa94d"], ["B", 11, "#ffd43b"], ["C", 12, "#adb5bd"], ["N", 14, "#74c0fc"], ["O", 16, "#4dabf7"], ["F", 19, "#b197fc"]];
  let ph = 0, deck = L.shuffle(ROW1.map((c, i) => ({ s: c[0], w: c[1], col: c[2], i }))), placed = [], row2 = [], gap = false, mol = [], drop = 0;
  const card = (X, Y, c, w2, glow) => { x.fillStyle = glow ? "#fff3bf" : "#fdfbf5"; L.rr(x, X, Y, w2 || 70, 86, 8); x.fill(); x.strokeStyle = c.col || "#868e96"; x.lineWidth = 4; x.stroke();
    x.fillStyle = "#2b2b2b"; x.textAlign = "center"; x.font = "bold 30px Georgia"; x.fillText(c.s, X + (w2 || 70) / 2, Y + 46); x.font = "13px system-ui"; x.fillText(c.w != null ? c.w + "" : "", X + (w2 || 70) / 2, Y + 74); };
  L.loop((t, dt) => {
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#3b2a1a"); g.addColorStop(1, "#5a3e26"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = "rgba(255,255,255,.06)"; for (let i = 0; i < 7; i++) x.fillRect(40 + i * 82, 30, 72, 300);
    placed.forEach((c, i) => card(40 + i * 82, 40, c));
    if (ph === 0) deck.forEach((c, i) => card(40 + i * 82, 230, c));
    if (ph >= 1) { row2.forEach(c => card(40 + c.col * 82, 140, { s: c.s, w: c.w, col: "#63e6be" }));
      if (ph === 1) [["Na", 23, "soft metal · fizzes in water", 0], ["Mg", 24, "light metal · burns bright", 1]].forEach(([s, w, d], k) => { if (row2.some(r => r.s === s)) return; card(180 + k * 170, 250, { s, w, col: "#63e6be" }, 150); x.fillStyle = "#ffe9a8"; x.font = "12px system-ui"; x.fillText(d, 255 + k * 170, 352); }); }
    if (ph >= 2) { card(40 + 2 * 82, 140, { s: "Al", w: 27, col: "#63e6be" }); card(40, 240, { s: "K", w: 39, col: "#63e6be" }); card(122, 240, { s: "Ca", w: 40, col: "#63e6be" });
      const X = 40 + 2 * 82, Y = 240; if (!gap) { x.strokeStyle = "#ffd43b"; x.setLineDash([6, 5]); x.lineWidth = 3; L.rr(x, X, Y, 70, 86, 8); x.stroke(); x.setLineDash([]); x.fillStyle = "#ffd43b"; x.font = "bold 36px Georgia"; x.fillText("?", X + 35, Y + 55); } else card(X, Y, { s: "Ga", w: 70, col: "#63e6be" }, 70, true); }
    if (ph === 4) { x.fillStyle = "rgba(10,20,40,.75)"; x.fillRect(0, 0, W, H); [["H", 140, 250, "#f8f9fa"], ["H", 260, 250, "#f8f9fa"], ["O", 400, 250, "#ff6b6b"]].forEach(([s, X0, Y0, c], k) => {
        const used = mol.includes(k), X = used ? 300 + [-40, 40, 0][k] : X0, Y = used ? 120 + [12, 12, -8][k] : Y0; x.fillStyle = c; x.beginPath(); x.arc(X, Y, k === 2 ? 34 : 24, 0, 7); x.fill(); x.fillStyle = "#222"; x.font = "bold 22px Georgia"; x.fillText(s, X, Y + 8); });
      if (mol.length === 3) { drop = Math.min(1, drop + dt); x.fillStyle = "rgba(77,171,247," + drop + ")"; x.beginPath(); x.moveTo(520, 70); x.quadraticCurveTo(570, 150, 520, 170); x.quadraticCurveTo(470, 150, 520, 70); x.fill(); x.fillStyle = "#fff"; x.font = "bold 20px system-ui"; x.fillText("H₂O = water", 520, 210); } }
  });
  L.step(1, 4, "Tap the cards from the lightest to the heaviest.", "Chạm các thẻ từ NHẸ nhất tới NẶNG nhất (số dưới là cân nặng)."); L.word("element", "🧪", "nguyên tố"); L.word("light", "🪶", "nhẹ"); L.word("heavy", "🏋️", "nặng");
  const tapCard = k => { const c = deck[k]; if (!c) return; const want = Math.min(...deck.map(d => d.w)); if (c.w !== want) { L.fb("Hmm, is there a lighter one? 🙂"); return; }
    placed.push(c); deck.splice(k, 1); L.speak(c.s); if (!deck.length) { L.fb("✅ From light to heavy!"); setTimeout(friends, 1200); } };
  function friends() { ph = 1; L.step(2, 4, "Elements in a family act the same. Put Na under Li, and Mg under Be.", "Nguyên tố cùng 'gia đình' giống nhau. Na giống Li, Mg giống Be: đặt mỗi thẻ dưới bạn của nó."); L.word("family", "👨‍👩‍👧", "gia đình / nhóm"); }
  const putFriend = (s, col) => { const want = { Na: 0, Mg: 1 }[s]; if (col !== want) { L.fb(s === "Na" ? "Na is soft like Li. Find Li 🙂" : "Mg is like Be. Find Be 🙂"); return; } row2.push({ s, w: s === "Na" ? 23 : 24, col });
    if (row2.length === 2) { L.fb("✅ Friends in the same column!"); setTimeout(gapStep, 1200); } };
  let pickFriend = null;
  function gapStep() { ph = 2; L.say("Look! There is an empty box under Al.", "Có một ô trống dưới Al.");
    L.predict("Mendeleev left empty boxes in his table. Why?", "Mendeleev để lại các ô trống. Vì sao?", [["Some elements were not found yet.", true, "Yes! He even said what they would be like."], ["He was tired.", false, "Let's see!"]], () => {
      gap = true; L.say("Years later, scientists found new elements for his empty boxes, like gallium in 1875!", "Nhiều năm sau, người ta tìm ra nguyên tố mới cho các ô trống, như gallium năm 1875!"); L.word("table", "🧾", "bảng (tuần hoàn)");
      L.btns([["➡️ Next", water, "ok"]]); }); }
  function water() { ph = 4; mol = []; L.btns([]); L.step(4, 4, "Elements make everything. Tap two H and one O to make water.", "Nguyên tố tạo nên mọi thứ. Chạm 2 H và 1 O để tạo nước."); L.word("water", "💧", "nước"); }
  const atom = k => { if (mol.includes(k)) return; mol.push(k); if (mol.length === 3) { L.fb("✅ Two hydrogen + one oxygen = water!");
      setTimeout(() => L.choose("So what are all things made of?", "Vậy mọi vật được làm từ gì?", [["Elements.", true, "Yes! About 90 natural elements make everything."], ["Paper.", false, "Think about the table 🙂"], ["Magic.", false, "Not magic – elements! 🙂"]], L.finish), 1500); } };
  L.pointer({ down(X, Y) {
    if (ph === 0 && Y > 230 && Y < 316) { const k = Math.floor((X - 40) / 82); if (X - 40 - k * 82 < 72) tapCard(k); }
    else if (ph === 1) { if (Y > 250 && Y < 336) { pickFriend = X < 340 ? "Na" : "Mg"; if (row2.some(r => r.s === pickFriend)) pickFriend = null; else L.fb("Now tap the column for " + pickFriend + "."); }
      else if (pickFriend && Y > 30 && Y < 230) { putFriend(pickFriend, Math.floor((X - 40) / 82)); pickFriend = null; } }
    else if (ph === 4) { [[140, 250], [260, 250], [400, 250]].forEach(([ax, ay], k) => { if (Math.hypot(X - ax, Y - ay) < 45) atom(k); }); } } });
  L.expose({ tapCard: s => tapCard(deck.findIndex(c => c.s === s)), putFriend, atom, ph: () => ph });
};
