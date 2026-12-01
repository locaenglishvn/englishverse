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

/* 🌌 HUBBLE – soi tấm kính ảnh: "đám mây mờ" thực ra là cả 1 thiên hà; bơm quả bóng chấm bi: các chấm rời xa nhau, chấm càng xa càng chạy nhanh → vũ trụ đang lớn dần. */
LABS.hubble = function (L) {
  const { x } = L.stage({ title: "Is the universe getting bigger?" }), W = 640, H = 360;
  let ph = 0, zoom = 0, size = 1, ruler = [], pumps = 0;
  const rnd = i => { const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); }, stars = Array.from({ length: 90 }, (_, i) => [rnd(i) * W, rnd(i + 500) * H, i]);
  const dots = [[0, 0, "#ffd43b", "us"], [40, -10, "#ff8787", "A"], [-75, 35, "#74c0fc", "B"], [95, 60, "#b197fc", "C"]];
  L.loop((t, dt) => {
    if (ph <= 1) { x.fillStyle = "#0a0a0a"; x.fillRect(0, 0, W, H); x.fillStyle = "#e9ecef"; L.rr(x, 30, 20, 580, 320, 6); x.fill();
      x.fillStyle = "#f8f9fa"; stars.forEach(([sx, sy]) => { x.fillStyle = "#222"; x.fillRect(40 + sx * 0.88, 30 + sy * 0.83, 2, 2); });
      const cx = 400, cy = 160, z = 1 + zoom * 2.4; x.save(); x.beginPath(); x.rect(30, 20, 580, 320); x.clip(); x.translate(cx, cy); x.scale(z, z); x.rotate(-0.5);
      x.fillStyle = "rgba(60,60,60,.35)"; x.beginPath(); x.ellipse(0, 0, 40, 14, 0, 0, 7); x.fill(); x.fillStyle = "rgba(30,30,30,.6)"; x.beginPath(); x.ellipse(0, 0, 12, 5, 0, 0, 7); x.fill();
      if (zoom > 0.5) for (let i = 0; i < 160; i++) { const a = i * 2.4, r = (i % 40); x.fillStyle = "#111"; x.fillRect(Math.cos(a) * r, Math.sin(a) * r * 0.35, 0.7, 0.7); }
      x.restore(); if (ph === 1) zoom = Math.min(1, zoom + dt * 0.6);
      x.fillStyle = "#555"; x.font = "12px Georgia"; x.textAlign = "left"; x.fillText("Glass plate · Mount Wilson · 1923", 44, 332); }
    else { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#081030"); g.addColorStop(1, "#1d2b5c"); x.fillStyle = g; x.fillRect(0, 0, W, H);
      if (ph === 3) size += (1 + pumps * 0.35 - size) * Math.min(1, dt * 3);
      const cx = 250, cy = 170, R = 70 * size; const bg = x.createRadialGradient(cx - R * 0.3, cy - R * 0.3, 5, cx, cy, R); bg.addColorStop(0, "#ff8fab"); bg.addColorStop(1, "#c2255c"); x.fillStyle = bg; x.beginPath(); x.ellipse(cx, cy, R, R * 1.1, 0, 0, 7); x.fill();
      x.strokeStyle = "#862e9c"; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, cy + R * 1.1); x.lineTo(cx, cy + R * 1.1 + 14); x.stroke();
      const pt = d => [cx + d[0] * size * 0.62, cy + d[1] * size * 0.62];
      dots.forEach(d => { const [X, Y] = pt(d); x.fillStyle = d[2]; x.beginPath(); x.arc(X, Y, 6 + size, 0, 7); x.fill(); x.fillStyle = "#fff"; x.font = "bold 12px system-ui"; x.textAlign = "center"; x.fillText(d[3], X, Y - 12 - size); });
      const [ux, uy] = pt(dots[0]); dots.slice(1).forEach(d => { const [X, Y] = pt(d); x.strokeStyle = "rgba(255,255,255,.5)"; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(ux, uy); x.lineTo(X, Y); x.stroke(); x.setLineDash([]); });
      x.fillStyle = "#f4ead2"; L.rr(x, 400, 30, 230, 190, 8); x.fill(); x.fillStyle = "#3a2a10"; x.font = "bold 18px Georgia"; x.textAlign = "left"; x.fillText("Distance from us", 414, 60);
      dots.slice(1).forEach((d, i) => { const base = Math.round(Math.hypot(d[0], d[1]) * 0.1), now = Math.round(base * size); x.font = "bold 17px Georgia"; x.fillStyle = "#3a2a10"; x.fillText(d[3] + ": " + base + " → " + now + " cm", 432, 98 + i * 42); x.fillStyle = d[2]; x.beginPath(); x.arc(420, 92 + i * 42, 6, 0, 7); x.fill(); x.fillStyle = "#2b8a3e"; x.font = "bold 15px system-ui"; x.fillText("+" + (now - base), 580, 98 + i * 42); });
      L.emoji(x, "🎈", 560, 290, 46); }
  });
  L.step(1, 4, "This is an old photo of the night sky. Tap the fuzzy cloud.", "Đây là ảnh bầu trời đêm trên tấm kính. Chạm vào 'đám mây mờ'."); L.word("glass plate", "🎞️", "tấm kính ảnh");
  const tapCloud = () => { if (ph !== 0) return; ph = 1; L.say("Zoom in… It is not a cloud. It is millions of stars!", "Phóng to… Không phải mây, mà là hàng triệu ngôi sao!"); L.word("galaxy", "🌌", "thiên hà"); L.word("far", "🔭", "xa");
    setTimeout(() => { L.fb("Hubble showed it is far, far away – another galaxy like our Milky Way!"); L.btns([["➡️ Next", balloonStep, "ok"]]); }, 2200); };
  function balloonStep() { ph = 2; L.btns([]); L.step(2, 4, "The dots on this balloon are galaxies. We live on the yellow dot.", "Các chấm trên quả bóng là thiên hà. Chúng ta ở chấm vàng.");
    setTimeout(() => L.predict("If we blow up the balloon, what happens to the dots?", "Nếu thổi quả bóng to ra, các chấm sẽ ra sao?",
      [["They move away from each other.", true, "Let's try it!"], ["They come closer.", false, "Let's try it!"], ["Nothing happens.", false, "Let's try it!"]], () => { ph = 3; L.step(3, 4, "Tap the pump three times. Watch the numbers.", "Bấm bơm 3 lần. Xem các con số."); L.word("balloon", "🎈", "quả bóng"); L.btns([["💨 Pump", pump, "ok"]]); }), 1600); }
  function pump() { pumps++; if (pumps >= 3) { L.btns([]); L.word("move away", "↔️", "ra xa"); L.fb("✅ All dots move away. The far dot C moves the most!");
      setTimeout(() => L.choose("Hubble saw far galaxies moving away faster. So the universe is…", "Hubble thấy thiên hà càng xa càng ra xa nhanh hơn. Vậy vũ trụ đang…", [["getting bigger.", true, "Yes! The universe is getting bigger."], ["getting smaller.", false, "Look at the numbers again 🙂"], ["standing still.", false, "The dots moved, right? 🙂"]], L.finish), 1800); } }
  L.pointer({ down(X, Y) { if (ph === 0 && Math.hypot(X - 400, Y - 160) < 70) tapCloud(); else if (ph === 0) L.fb("Find the fuzzy cloud on the right 🙂"); } });
  L.expose({ tapCloud, pump });
};

/* 🚀 ARMSTRONG – phóng tên lửa (giữ nút đổ đầy lực đẩy, tách tầng), hạ cánh tàu Eagle nhẹ nhàng (giữ để phanh), cân trên Trái Đất vs Mặt Trăng (1/6), nhảy thử. */
LABS.armstrong = function (L) {
  const { x } = L.stage({ title: "Fly to the Moon" }), W = 640, H = 360;
  let ph = 0, fuel = 0, hold = false, ry = 0, alt = 260, vy = 0, burn = 1, landed = false, kg = 60, jump = [0, 0], jv = [0, 0];
  const stars = Array.from({ length: 60 }, (_, i) => [(i * 97.1) % W, (i * 41.3) % 220]);
  L.loop((t, dt) => {
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, ph === 0 ? "#6fb7ff" : "#02040e"); g.addColorStop(1, ph === 0 ? "#cfe8ff" : "#10183a"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    if (ph > 0) { x.fillStyle = "#fff"; stars.forEach(([a, b]) => x.fillRect(a, b, 1.5, 1.5)); }
    if (ph === 0) { x.fillStyle = "#6c757d"; x.fillRect(0, 320, W, 40); x.fillStyle = "#adb5bd"; x.fillRect(250, 120 - ry, 12, 200);
      if (hold) fuel = Math.min(100, fuel + dt * 45); const X = 320, Y = 300 - ry; x.fillStyle = "#f8f9fa"; L.rr(x, X - 16, Y - 150, 32, 150, 6); x.fill(); x.fillStyle = "#e03131"; x.beginPath(); x.moveTo(X - 16, Y - 150); x.lineTo(X, Y - 185); x.lineTo(X + 16, Y - 150); x.fill(); x.fillStyle = "#343a40"; x.fillRect(X - 16, Y - 60, 32, 6);
      if (hold || ry > 0) { x.fillStyle = "#ffa94d"; x.beginPath(); x.moveTo(X - 14, Y); x.lineTo(X, Y + 30 + fuel * 0.6 + Math.random() * 10); x.lineTo(X + 14, Y); x.fill(); }
      if (fuel >= 100) ry += dt * 160; x.fillStyle = "#2c365f"; L.rr(x, 470, 80, 30, 220, 8); x.fill(); x.fillStyle = "#ffd43b"; L.rr(x, 470, 300 - fuel * 2.2, 30, fuel * 2.2, 8); x.fill(); x.fillStyle = "#13315c"; x.font = "bold 13px system-ui"; x.textAlign = "center"; x.fillText("thrust", 485, 318);
      if (ry > 420 && ph === 0) { ph = 1; landStep(); } }
    if (ph === 1 || ph === 2) { x.fillStyle = "#868e96"; x.beginPath(); x.moveTo(0, 330); for (let i = 0; i <= W; i += 40) x.lineTo(i, 322 + Math.sin(i) * 6); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      if (ph === 1 && !landed) { vy += (1.62 - (hold && burn > 0 ? 4 : 0)) * dt * 6; if (hold) burn = Math.max(0, burn - dt * 0.08); alt -= vy * dt * 10;
        if (alt <= 0) { alt = 0; landed = true; if (vy > 9) { L.fb("Bump! Too fast. Hold the button longer to slow down 🙂"); setTimeout(() => { alt = 260; vy = 0; burn = 1; landed = false; }, 1500); } else touchDown(); } }
      const X = 320, Y = 300 - alt; x.fillStyle = "#e0b33a"; x.fillRect(X - 22, Y - 22, 44, 22); x.fillStyle = "#ced4da"; x.beginPath(); x.arc(X, Y - 34, 18, 0, 7); x.fill(); x.strokeStyle = "#adb5bd"; x.lineWidth = 3; [-1, 1].forEach(s => { x.beginPath(); x.moveTo(X + s * 18, Y - 6); x.lineTo(X + s * 30, Y + 18); x.stroke(); });
      if (hold && burn > 0 && !landed) { x.fillStyle = "#ffa94d"; x.beginPath(); x.moveTo(X - 8, Y); x.lineTo(X, Y + 26); x.lineTo(X + 8, Y); x.fill(); }
      x.fillStyle = vy > 9 ? "#ff6b6b" : "#8ce99a"; x.font = "bold 15px system-ui"; x.textAlign = "left"; x.fillText("speed " + vy.toFixed(1), 20, 30); x.fillText("height " + Math.round(alt) + " m", 20, 52);
      if (ph === 1 && !landed) { const e = x.createRadialGradient(560, 70, 5, 560, 70, 40); e.addColorStop(0, "#74c0fc"); e.addColorStop(1, "#1864ab"); x.fillStyle = e; x.beginPath(); x.arc(560, 70, 34, 0, 7); x.fill(); } }
    if (ph === 3) { x.fillStyle = "#6c757d"; x.fillRect(0, 300, 320, 60); x.fillStyle = "#adb5bd"; x.fillRect(320, 300, 320, 60); x.fillStyle = "#fff"; x.font = "bold 16px system-ui"; x.textAlign = "center"; x.fillText("EARTH 🌍", 160, 335); x.fillText("MOON 🌕", 480, 335);
      [0, 1].forEach(k => { jump[k] += jv[k] * dt * 60; jv[k] -= (k ? 0.16 : 1) * dt * 60 * 0.06; if (jump[k] <= 0) { jump[k] = 0; jv[k] = 0; } const X = 160 + k * 320, Y = 296 - jump[k];
        L.emoji(x, "🧑‍🚀", X, Y - 30, 54); x.fillStyle = "#343a40"; L.rr(x, X - 40, 300, 80, 10, 3); x.fill(); x.fillStyle = "#ffd43b"; x.font = "bold 18px system-ui"; x.fillText(k ? kg : 60, X + 70, 290); x.fillText("kg", X + 98, 290); }); }
  });
  L.step(1, 4, "Hold the button to fill the thrust. Then the rocket can go up!", "Giữ nút để nạp lực đẩy. Đủ lực thì tên lửa bay lên!"); L.word("rocket", "🚀", "tên lửa"); L.word("launch", "🔥", "phóng");
  const holdBtn = (lbl) => { const [b] = L.btns([[lbl, () => {}, "ok"]]); b.onpointerdown = () => hold = true; ["pointerup", "pointerleave", "pointercancel"].forEach(e => b.addEventListener(e, () => hold = false)); };
  holdBtn("🔥 Hold to launch");
  function landStep() { L.step(2, 4, "Land the Eagle softly. Hold the button to slow down.", "Hạ tàu Eagle thật nhẹ. Giữ nút để giảm tốc (tốc độ dưới 9)."); L.word("land", "🛬", "hạ cánh"); holdBtn("🔥 Hold to slow down"); }
  function touchDown() { ph = 2; L.btns([]); L.fb("✅ “The Eagle has landed.” – July 20, 1969"); L.word("the Moon", "🌕", "Mặt Trăng");
    setTimeout(() => { ph = 3; kg = "?"; L.step(3, 4, "On Earth, the astronaut weighs 60 kilograms.", "Trên Trái Đất, phi hành gia nặng 60 kg."); L.word("weigh", "⚖️", "cân nặng");
      L.predict("How much will he weigh on the Moon?", "Trên Mặt Trăng anh ấy nặng bao nhiêu?", [["10 kg", true, "Yes! Six times less."], ["60 kg", false, "Let's look at the scale!"], ["360 kg", false, "Let's look at the scale!"]], () => {
        kg = 10; L.fb("⚖️ 60 ÷ 6 = 10 kg. The Moon pulls six times less."); L.step(4, 4, "Now jump on Earth and on the Moon!", "Giờ thử nhảy trên Trái Đất và trên Mặt Trăng!"); L.word("jump", "🦘", "nhảy");
        L.btns([["🦘 Jump!", () => { jv = [3, 3]; setTimeout(() => L.choose("Where can you jump higher?", "Ở đâu nhảy cao hơn?", [["On the Moon, because I weigh less.", true, "Yes – about six times higher!"], ["On Earth.", false, "Watch the jump again 🙂"]], L.finish), 2600); }, "ok"]]); }); }, 1800); }
  L.expose({ fuel: () => { fuel = 100; }, land: () => { landed = true; alt = 0; vy = 0; touchDown(); }, ph: () => ph });
};

/* 💡 EINSTEIN – hiệu ứng quang điện (Nobel 1921): chiếu ánh sáng ĐỎ rất mạnh vào tấm kim loại → không có electron; ánh sáng TÍM yếu thôi → electron bật ra.
   Ánh sáng là những "gói" nhỏ (photon): gói tím mạnh hơn gói đỏ. */
LABS.einstein = function (L) {
  const { x } = L.stage({ title: "Light on metal" }), W = 640, H = 360;
  let ph = 0, col = "red", bright = 0.2, el = [], tried = { red: false, violet: false }, packets = [];
  const C = { red: ["#ff4d4d", 0], green: ["#51cf66", 0], violet: ["#9c36b5", 1] };
  L.loop((t, dt) => {
    x.fillStyle = "#11152a"; x.fillRect(0, 0, W, H);
    x.fillStyle = "#adb5bd"; L.rr(x, 420, 90, 26, 200, 4); x.fill(); x.fillStyle = "#e9ecef"; x.fillRect(423, 94, 6, 192); x.fillStyle = "#fff"; x.font = "bold 13px system-ui"; x.textAlign = "center"; x.fillText("metal", 433, 310);
    x.fillStyle = "#495057"; L.rr(x, 40, 160, 90, 60, 8); x.fill(); x.fillStyle = C[col][0]; x.beginPath(); x.arc(130, 190, 16, 0, 7); x.fill();
    if (ph >= 1) { const a = 0.08 + bright * 0.35; const g = x.createLinearGradient(130, 0, 420, 0); g.addColorStop(0, C[col][0]); g.addColorStop(1, C[col][0]); x.globalAlpha = a; x.fillStyle = g; x.beginPath(); x.moveTo(130, 175); x.lineTo(420, 110); x.lineTo(420, 270); x.lineTo(130, 205); x.fill(); x.globalAlpha = 1;
      if (Math.random() < bright * 0.9) packets.push({ x: 140, y: 190 + (Math.random() - 0.5) * 20, vy: (Math.random() - 0.5) * 60 });
      packets.forEach(p => { p.x += 260 * dt; p.y += p.vy * dt; x.fillStyle = C[col][0]; x.beginPath(); x.arc(p.x, p.y, 3, 0, 7); x.fill(); if (p.x > 418) { p.dead = true; if (C[col][1] && Math.random() < 0.8) el.push({ x: 448, y: p.y, vx: 90 + Math.random() * 80, vy: (Math.random() - 0.5) * 80, a: 1.5 }); } });
      packets = packets.filter(p => !p.dead);
      el.forEach(e => { e.x += e.vx * dt; e.y += e.vy * dt; e.a -= dt; x.fillStyle = "#ffe066"; x.beginPath(); x.arc(e.x, e.y, 5, 0, 7); x.fill(); x.fillStyle = "#333"; x.font = "bold 8px system-ui"; x.fillText("e", e.x, e.y + 3); }); el = el.filter(e => e.a > 0);
      x.fillStyle = "#2c365f"; L.rr(x, 40, 320, 300, 14, 7); x.fill(); x.fillStyle = "#ffd43b"; x.beginPath(); x.arc(40 + bright * 300, 327, 16, 0, 7); x.fill(); x.fillStyle = "#fff"; x.font = "12px system-ui"; x.fillText("bright", 40 + bright * 300, 300);
      x.fillStyle = "#8ce99a"; x.font = "bold 15px system-ui"; x.textAlign = "left"; x.fillText("electrons: " + (C[col][1] ? "YES ✨" : "none"), 470, 40); }
  });
  L.step(1, 4, "This lamp shines light on a metal plate.", "Đèn chiếu ánh sáng vào tấm kim loại."); L.word("light", "💡", "ánh sáng"); L.word("metal", "🔩", "kim loại");
  setTimeout(() => L.predict("Very bright red light hits the metal. Will tiny electrons jump out?", "Ánh sáng ĐỎ rất mạnh chiếu vào. Các electron bé xíu có bật ra không?",
    [["Yes, bright light is strong.", false, "Let's test it!"], ["No.", true, "Let's test it!"]], () => { ph = 1; col = "red"; L.word("electron", "⚛️", "electron (hạt rất nhỏ)"); L.step(2, 4, "Drag the slider. Make the red light very bright.", "Kéo thanh trượt cho ánh sáng đỏ thật mạnh."); }), 1500);
  function setBright(v) { bright = Math.max(0, Math.min(1, v)); if (col === "red" && bright > 0.9 && !tried.red) { tried.red = true; L.fb("😮 Very bright… but no electrons!"); L.btns([["🟣 Try violet light", () => { col = "violet"; bright = 0.15; L.btns([]); L.step(3, 4, "Now a weak violet light. Look at the metal!", "Giờ ánh sáng TÍM rất yếu. Nhìn tấm kim loại!"); L.word("violet", "🟣", "tím"); setTimeout(() => { tried.violet = true; L.fb("✨ Even weak violet light pushes electrons out!"); L.btns([["➡️ Why?", why, "ok"]]); }, 2500); }, "ok"]]); } }
  function why() { L.btns([]); L.step(4, 4, "Einstein said: light comes in tiny packets. Violet packets are stronger than red ones.", "Einstein: ánh sáng gồm những 'gói' nhỏ. Gói tím mạnh hơn gói đỏ."); L.word("packet", "📦", "gói");
    setTimeout(() => L.choose("So what can light do?", "Vậy ánh sáng làm được gì?", [["Light can push out electrons.", true, "Yes! This idea won Einstein the Nobel Prize in 1921."], ["Light makes metal cold.", false, "Look at the yellow dots 🙂"], ["Light is too slow.", false, "Light is the fastest thing! 🙂"]], L.finish), 2500); }
  let drag = false;
  L.pointer({ down(X, Y) { if (ph === 1 && Y > 290) { drag = true; setBright((X - 40) / 300); } }, move(X, Y, held) { if (drag && held) setBright((X - 40) / 300); }, up() { drag = false; } });
  L.expose({ setBright, ph: () => ph });
};

/* 🤖 ADA LOVELACE – viết chương trình bằng thẻ lệnh (đi thẳng / rẽ trái / rẽ phải / lặp lại) cho rô-bốt tới hộp quà; máy làm ĐÚNG những gì ta viết. */
LABS.lovelace = function (L) {
  const { x } = L.stage({ title: "Write a program for a robot" }), W = 640, H = 360, N = 5, S = 56, OX = 30, OY = 30;
  const LV = [{ start: [0, 4, 0], goal: [3, 1], walls: [[1, 3], [2, 3]] }, { start: [0, 4, 0], goal: [4, 0], walls: [[1, 1], [3, 3], [2, 2]] }];
  let lv = 0, prog = [], run = null, bot = null, ph = 0, trail = [];
  const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]], CARD = { F: "⬆️ forward", L: "↰ left", R: "↱ right", "2": "🔁 ×4 (next card)" };
  const reset = () => { const s = LV[lv].start; bot = { x: s[0], y: s[1], d: s[2], ok: true }; trail = []; };
  reset();
  L.loop((t, dt) => {
    x.fillStyle = "#1b2138"; x.fillRect(0, 0, W, H); const Lv = LV[lv];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { x.fillStyle = (i + j) % 2 ? "#2c365f" : "#323d6b"; x.fillRect(OX + i * S, OY + j * S, S - 2, S - 2); }
    Lv.walls.forEach(([i, j]) => { x.fillStyle = "#868e96"; L.rr(x, OX + i * S + 4, OY + j * S + 4, S - 10, S - 10, 6); x.fill(); L.emoji(x, "🪨", OX + i * S + S / 2, OY + j * S + S / 2, 30); });
    L.emoji(x, "🎁", OX + Lv.goal[0] * S + S / 2, OY + Lv.goal[1] * S + S / 2, 34);
    trail.forEach(([i, j]) => { x.fillStyle = "rgba(255,212,59,.35)"; x.beginPath(); x.arc(OX + i * S + S / 2, OY + j * S + S / 2, 6, 0, 7); x.fill(); });
    x.save(); x.translate(OX + bot.x * S + S / 2, OY + bot.y * S + S / 2); x.rotate(bot.d * Math.PI / 2); L.emoji(x, "🤖", 0, 0, 36); x.fillStyle = "#ffd43b"; x.beginPath(); x.moveTo(0, -26); x.lineTo(-7, -16); x.lineTo(7, -16); x.fill(); x.restore();
    x.fillStyle = "#f4ead2"; L.rr(x, 330, 30, 290, 290, 8); x.fill(); x.fillStyle = "#3a2a10"; x.font = "bold 17px Georgia"; x.textAlign = "left"; x.fillText("My program (" + prog.length + "/8)", 344, 56);
    prog.forEach((c, i) => { const y = 70 + i * 30; x.fillStyle = run && run.i === i ? "#ffd43b" : "#e9dcc0"; L.rr(x, 344, y, 262, 26, 5); x.fill(); x.fillStyle = "#3a2a10"; x.font = "15px system-ui"; x.fillText((i + 1) + ". " + CARD[c], 352, y + 18);
      x.fillStyle = "#3a2a10"; for (let h = 0; h < 4; h++) if ("FLR2".indexOf(c) === h) { x.beginPath(); x.arc(580 - h * 9, y + 13, 3, 0, 7); x.fill(); } });
    if (run && t >= run.at) tick(t);
  });
  function tick(now) { const c = prog[run.i]; if (c === undefined) return done(); let times = 1; if (c === "2") { run.rep = 4; run.i++; run.at = now + 0.2; return; }
    times = run.rep || 1; run.rep = 0;
    for (let k = 0; k < times; k++) { if (c === "L") bot.d = (bot.d + 3) % 4; if (c === "R") bot.d = (bot.d + 1) % 4;
      if (c === "F") { const nx = bot.x + DIR[bot.d][0], ny = bot.y + DIR[bot.d][1]; if (nx < 0 || ny < 0 || nx >= N || ny >= N || LV[lv].walls.some(w => w[0] === nx && w[1] === ny)) { bot.ok = false; return done("bump"); } bot.x = nx; bot.y = ny; trail.push([nx, ny]); } }
    run.i++; run.at = now + 0.55; }
  function done(why) { run = null; const g = LV[lv].goal, ok = bot.x === g[0] && bot.y === g[1];
    if (ok) { L.fb("✅ The robot found the gift!"); if (lv === 0) { setTimeout(() => { lv = 1; prog = []; reset(); L.step(3, 4, "Level 2: use 🔁 ×4 to repeat the next card 4 times. Make the program short!", "Màn 2: thẻ 🔁 ×4 lặp lại thẻ kế tiếp 4 lần. Viết chương trình thật ngắn!"); L.word("repeat", "🔁", "lặp lại"); pad(); }, 1500); }
      else setTimeout(() => L.choose("The robot did exactly what you wrote. So a program is…", "Rô-bốt làm đúng y những gì bạn viết. Vậy chương trình là…", [["a list of instructions.", true, "Yes! Ada Lovelace wrote the first one in 1843."], ["a toy.", false, "Think about your cards 🙂"], ["a robot's dream.", false, "Robots follow steps, not dreams 🙂"]], L.finish), 1400); }
    else { L.fb(why === "bump" ? "Bump! The robot hit a rock. Fix your program 🙂" : "The robot stopped, but not at the gift. Fix your program 🙂"); L.btns([["↩ Try again", () => { reset(); pad(); }, "ok"]]); } }
  function pad() { L.btns([["⬆️", () => add("F")], ["↰", () => add("L")], ["↱", () => add("R")], ...(lv ? [["🔁×4", () => add("2")]] : []), ["⌫", () => { prog.pop(); }, "alt"], ["▶ Run", go, "ok"]]); }
  const add = c => { if (prog.length < 8 && !run) prog.push(c); };
  function go() { if (!prog.length) return; reset(); run = { i: 0, at: performance.now() / 1000 + 0.4, rep: 0 }; L.btns([]); L.fb(""); }
  L.step(1, 4, "The robot wants the gift. A robot can't think – it only follows instructions.", "Rô-bốt muốn lấy hộp quà. Rô-bốt không biết nghĩ – chỉ làm theo lệnh."); L.word("robot", "🤖", "rô-bốt"); L.word("instruction", "📋", "lệnh / chỉ dẫn");
  setTimeout(() => L.predict("If your program has a mistake, what will the robot do?", "Nếu chương trình viết sai, rô-bốt sẽ làm gì?", [["It will do the mistake too.", true, "Yes – it follows the program exactly."], ["It will fix it by itself.", false, "Let's see!"]], () => {
    L.step(2, 4, "Tap the cards to write a program. Then tap Run.", "Chạm các thẻ để viết chương trình, rồi bấm Run."); L.word("program", "💾", "chương trình"); pad(); }), 1500);
  L.expose({ set: p => { prog = p.split(""); }, go, lv: () => lv });
};

/* 📻 HEDY LAMARR (1942, cùng George Antheil) – nhảy tần: kẻ địch chặn 1 kênh; gửi trên 1 kênh cố định bị chặn; hai bên cùng "bản nhạc" đổi kênh liên tục → tin nhắn qua được. */
LABS.lamarr = function (L) {
  const { x } = L.stage({ title: "Can the enemy block it?" }), W = 640, H = 360, CH = 5;
  let ph = 0, jam = 2, sent = [], fixed = true, song = [3, 0, 4, 1, 2, 4, 0, 3], k = 0, msg = "HELP IS COMING", got = "";
  L.loop((t, dt) => {
    x.fillStyle = "#0f172a"; x.fillRect(0, 0, W, H);
    for (let c = 0; c < CH; c++) { const y = 60 + c * 52; x.fillStyle = c === jam ? "rgba(224,49,49,.35)" : "rgba(116,192,252,.12)"; x.fillRect(110, y - 18, 420, 36); x.fillStyle = "#adb5bd"; x.font = "bold 13px system-ui"; x.textAlign = "left"; x.fillText("ch " + (c + 1), 70, y + 5);
      if (c === jam) { x.fillStyle = "#ff6b6b"; x.font = "bold 13px system-ui"; x.fillText("⚡ jammed", 455, y + 5); } }
    L.emoji(x, "📡", 60, 330, 34); L.emoji(x, "🚢", 580, 330, 40); L.emoji(x, "👾", 320, 340, 30);
    sent.forEach(p => { p.x += dt * 260; const y = 60 + p.c * 52; if (p.c === jam && p.x > 300 && !p.dead) { p.dead = true; }
      if (!p.dead && p.x > 530 && !p.arr) { p.arr = true; got += p.ch; } x.globalAlpha = p.dead ? Math.max(0, 1 - (p.x - 300) / 60) : 1; x.fillStyle = "#ffd43b"; L.rr(x, p.x - 12, y - 12, 24, 24, 5); x.fill(); x.fillStyle = "#222"; x.font = "bold 14px monospace"; x.textAlign = "center"; x.fillText(p.ch, p.x, y + 5); x.globalAlpha = 1; });
    sent = sent.filter(p => p.x < 560);
    x.fillStyle = "#f8f9fa"; x.font = "bold 16px monospace"; x.textAlign = "left"; x.fillText("ship gets: " + got, 110, 26);
    if (ph === 3) { x.fillStyle = "#2c365f"; L.rr(x, 110, 318, 420, 34, 6); x.fill(); song.forEach((c, i) => { x.fillStyle = i === k % song.length ? "#ffd43b" : "#495057"; x.fillRect(118 + i * 51, 322 + (4 - c) * 5, 40, 6); }); x.fillStyle = "#fff"; x.font = "11px system-ui"; x.fillText("piano roll", 118, 315); }
  });
  function sendLetter(c) { const i = (got.length + sent.filter(p => !p.dead && !p.arr).length); if (i >= msg.length) return; sent.push({ x: 110, c, ch: msg[i] }); }
  L.step(1, 4, "Send a message to the ship. The enemy jams one channel.", "Gửi tin tới tàu. Kẻ địch 'phá sóng' một kênh."); L.word("message", "✉️", "tin nhắn"); L.word("channel", "📶", "kênh");
  setTimeout(() => L.predict("We send all letters on channel 3. What will happen?", "Gửi hết các chữ trên kênh 3. Chuyện gì xảy ra?", [["The enemy finds it and blocks it.", true, "Let's see!"], ["The ship gets it all.", false, "Let's see!"]], () => {
    ph = 1; jam = 2; let n = 0; const iv = setInterval(() => { if (!L.alive() || n > 6) { clearInterval(iv); if (L.alive()) after(); return; } if (n === 2) { jam = 2; L.fb("⚡ The enemy found channel 3!"); } sendLetter(2); n++; }, 450); }), 1500);
  function after() { got = ""; sent = []; L.fb("❌ The message was blocked."); L.word("block", "⛔", "chặn");
    L.step(2, 4, "Hedy's idea: jump channels again and again, like notes on a piano!", "Ý tưởng của Hedy: nhảy kênh liên tục, như các nốt trên đàn piano!"); L.word("piano", "🎹", "đàn piano");
    setTimeout(() => { ph = 3; got = ""; L.step(3, 4, "Tap the lit key on the piano roll. Both radios jump together.", "Chạm phím đang sáng trên cuộn nhạc. Hai máy cùng nhảy kênh."); L.word("jump", "🦘", "nhảy"); keys(); }, 1800); }
  function keys() { L.btns([0, 1, 2, 3, 4].map(c => ["ch " + (c + 1), () => press(c)])); }
  function press(c) { if (c !== song[k % song.length]) { L.fb("Follow the piano roll: the yellow note 🙂"); return; } jam = k ? song[(k - 1) % song.length] : jam === c ? (c + 1) % CH : jam; sendLetter(c); k++;   // địch đuổi theo kênh vừa dùng – luôn chậm 1 nhịp
    if (k >= msg.length) { L.btns([]); setTimeout(() => { L.fb("✅ The ship got: " + got); L.choose("Why couldn't the enemy block it?", "Vì sao địch không chặn được?", [["The message jumped channels too fast.", true, "Yes! Today Wi-Fi and Bluetooth use this idea."], ["The enemy was sleeping.", false, "The enemy was there! Think about the channels 🙂"]], L.finish); }, 2200); } }
  L.expose({ press: () => press(song[k % song.length]), k: () => k });
};

/* 🔐 TURING – bánh xe mã (dịch chữ): tự mã hoá CAT; giải mật thư địch bằng "từ đoán trước" (crib: thư thời tiết luôn có chữ WEATHER), máy thử rất nhanh mọi chìa. */
LABS.turing = function (L) {
  const { x } = L.stage({ title: "Break the code" }), W = 640, H = 360, A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let ph = 0, key = 0, spin = 0, target = 0, auto = false, tries = 0;
  const enc = (s, k) => s.replace(/[A-Z]/g, c => A[(A.indexOf(c) + k + 26) % 26]), SECRET = "WEATHER IS COLD", KEY = 3, CODE = enc(SECRET, KEY);
  L.loop((t, dt) => {
    spin += (key - spin) * Math.min(1, dt * 8);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1f2b1f"); g.addColorStop(1, "#2f3f2a"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    const cx = 170, cy = 180; [[130, "#e9dcc0", 0], [96, "#c9a227", spin]].forEach(([R, c, off], ring) => { x.fillStyle = c; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill(); x.strokeStyle = "#3a2a10"; x.lineWidth = 2; x.stroke();
      for (let i = 0; i < 26; i++) { const a = (i - (ring ? off : 0)) / 26 * Math.PI * 2 - Math.PI / 2, r = R - 16; x.fillStyle = "#2b1d12"; x.font = "bold " + (ring ? 13 : 15) + "px monospace"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(A[i], cx + Math.cos(a) * r, cy + Math.sin(a) * r); } });
    x.fillStyle = "#2b1d12"; x.beginPath(); x.arc(cx, cy, 64, 0, 7); x.fill(); x.fillStyle = "#ffd43b"; x.font = "bold 22px system-ui"; x.fillText("key " + key, cx, cy); x.textBaseline = "alphabetic";
    x.fillStyle = "#e03131"; x.beginPath(); x.moveTo(cx, cy - 136); x.lineTo(cx - 8, cy - 150); x.lineTo(cx + 8, cy - 150); x.fill();
    x.fillStyle = "#f4ead2"; L.rr(x, 330, 30, 290, 300, 8); x.fill(); x.fillStyle = "#3a2a10"; x.textAlign = "left"; x.font = "bold 16px Georgia";
    if (ph <= 1) { x.fillText("Your word:  CAT", 346, 70); x.font = "bold 26px monospace"; x.fillText("→ " + enc("CAT", key), 346, 120); x.font = "14px Georgia"; x.fillText("Outer letter → inner letter", 346, 160); }
    else { x.fillText("Enemy message:", 346, 60); x.font = "bold 20px monospace"; x.fillText(CODE, 346, 92); x.font = "bold 16px Georgia"; x.fillText("Try key " + key + ":", 346, 140); x.font = "bold 20px monospace"; const dec = enc(CODE, -key);
      x.fillStyle = dec.startsWith("WEATHER") ? "#2b8a3e" : "#3a2a10"; x.fillText(dec, 346, 172); x.fillStyle = "#3a2a10"; x.font = "14px Georgia"; x.fillText("Crib: weather reports start with", 346, 220); x.fillText("“WEATHER”.", 346, 240);
      if (ph === 3) { x.fillText("Machine tries: " + tries + " keys", 346, 290); } }
    if (auto && t >= auto) { { auto = t + 0.1; tries++; key = (key + 1) % 26; if (key === KEY && tries > 20) { auto = false; L.fb("✅ The machine found key " + KEY + " in a moment!"); setTimeout(endQ, 1400); } } }
  });
  const turn = d => { if (auto) return; key = (key + d + 26) % 26; if (ph === 0 && key === 3) { ph = 1; L.fb("✅ With key 3, CAT becomes FDW."); L.word("secret", "🤫", "bí mật"); setTimeout(crack, 1600); }
    if (ph === 2 && enc(CODE, -key).startsWith("WEATHER")) { ph = 3; L.fb("✅ “" + SECRET + "”!"); L.word("break", "🔓", "phá (mã)"); setTimeout(machine, 1600); } };
  L.step(1, 4, "Turn the inner wheel to key 3. Watch CAT change.", "Xoay vòng trong tới chìa số 3. Xem chữ CAT biến đổi."); L.word("code", "🔐", "mật mã"); L.word("key", "🔑", "chìa (khoá mã)");
  L.btns([["◀ −1", () => turn(-1)], ["+1 ▶", () => turn(1), "ok"]]);
  function crack() { ph = 2; key = 0; L.step(2, 4, "Now read the enemy message. Turn the wheel until you see WEATHER.", "Giờ đọc thư của địch. Xoay tới khi thấy chữ WEATHER."); L.word("message", "✉️", "thư / tin nhắn"); }
  function machine() { L.btns([]); L.predict("There are 26 keys. Real enemy machines had millions! How can we try them all?", "Có 26 chìa. Máy thật của địch có hàng triệu! Làm sao thử hết?",
      [["Build a machine to try them fast.", true, "That's what Turing did!"], ["Try them by hand for 100 years.", false, "Too slow! Let's see Turing's idea."]], () => { ph = 3; key = 0; tries = 0; auto = performance.now() / 1000; L.step(3, 4, "Turing's machine tries keys very fast.", "Máy của Turing thử các chìa rất nhanh."); L.word("machine", "⚙️", "máy"); }); }
  function endQ() { L.step(4, 4, "The secret message is “weather is cold”.", "Thư bí mật là “trời lạnh”.");
    L.choose("So what does a code do?", "Vậy mật mã làm gì?", [["It changes letters to keep a message secret.", true, "Yes! Turing's work helped end the war sooner."], ["It makes letters bigger.", false, "Look at CAT → FDW 🙂"], ["It deletes the message.", false, "The message is still there – just hidden 🙂"]], L.finish); }
  L.pointer({ down(X, Y) { if (X < 320) turn(X < 170 ? -1 : 1); } });
  L.expose({ turn, key: () => key, ph: () => ph });
};

/* 🌐 PAUL BARAN (1960s) – mạng phân tán: cả bức thư đi 1 đường qua 1 trạm → trạm hỏng là mất; chia thư thành GÓI nhỏ có số, mỗi gói tự tìm đường vòng, bên nhận xếp lại đúng thứ tự. */
LABS.baran = function (L) {
  const { x } = L.stage({ title: "Send a message like the Internet" }), W = 640, H = 360;
  const NODES = [[70, 180], [180, 80], [180, 280], [320, 180], [320, 60], [320, 300], [460, 80], [460, 280], [570, 180]];
  const EDGES = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 6], [3, 7], [4, 6], [5, 7], [6, 8], [7, 8]];
  const PATHS = [[0, 1, 4, 6, 8], [0, 2, 5, 7, 8], [0, 1, 4, 6, 8], [0, 2, 5, 7, 8]];
  let ph = 0, broken = -1, packets = [], inbox = [], order = [], MSG = ["HEL", "LO ", "FRI", "END"];
  L.loop((t, dt) => {
    x.fillStyle = "#0b1a14"; x.fillRect(0, 0, W, H);
    EDGES.forEach(([a, b]) => { x.strokeStyle = (a === broken || b === broken) ? "rgba(224,49,49,.35)" : "rgba(140,233,154,.5)"; x.lineWidth = 3; x.beginPath(); x.moveTo(...NODES[a]); x.lineTo(...NODES[b]); x.stroke(); });
    NODES.forEach(([X, Y], i) => { x.fillStyle = i === broken ? "#e03131" : i === 0 ? "#ffd43b" : i === 8 ? "#4dabf7" : "#2b8a3e"; x.beginPath(); x.arc(X, Y, i === 0 || i === 8 ? 24 : 16, 0, 7); x.fill(); if (i === broken) L.emoji(x, "💥", X, Y, 26); });
    L.emoji(x, "🏠", 70, 180, 22); L.emoji(x, "🏫", 570, 180, 22);
    packets.forEach(p => { if (p.dead) return; p.s = (t - p.t0) * 1.3; if (p.s < 0) return; const k = Math.floor(p.s), f = p.s - k; if (k >= p.path.length - 1) { if (!p.arr) { p.arr = true; inbox.push(p); } return; }
      const A2 = NODES[p.path[k]], B = NODES[p.path[k + 1]]; if (p.path[k + 1] === broken && f > 0.7) { p.dead = true; return; } const X = A2[0] + (B[0] - A2[0]) * f, Y = A2[1] + (B[1] - A2[1]) * f;
      x.fillStyle = "#ffd43b"; L.rr(x, X - (p.big ? 40 : 18), Y - 12, p.big ? 80 : 36, 24, 5); x.fill(); x.fillStyle = "#222"; x.font = "bold 12px monospace"; x.textAlign = "center"; x.fillText(p.big ? "HELLO FRIEND" : p.n + ":" + p.txt, X, Y + 4); });
    if (ph === 4) { x.fillStyle = "#f4ead2"; L.rr(x, 140, 120, 360, 120, 8); x.fill(); x.fillStyle = "#3a2a10"; x.font = "bold 15px Georgia"; x.textAlign = "center"; x.fillText("Inbox – tap the packets 1, 2, 3, 4", 320, 145);
      L.shuffle; inboxOrder.forEach((p, i) => { const X = 175 + i * 82, done = order.includes(p.n); x.fillStyle = done ? "#b2f2bb" : "#ffd43b"; L.rr(x, X, 165, 70, 30, 5); x.fill(); x.fillStyle = "#222"; x.font = "bold 14px monospace"; x.fillText(p.n + ":" + p.txt, X + 35, 186); });
      x.font = "bold 18px monospace"; x.fillText(order.map(n => MSG[n - 1]).join(""), 320, 225); }
  });
  let inboxOrder = [];
  L.step(1, 4, "Send “HELLO FRIEND” from home to school.", "Gửi “HELLO FRIEND” từ nhà tới trường."); L.word("network", "🕸️", "mạng lưới"); L.word("send", "📤", "gửi");
  setTimeout(() => L.predict("The whole message goes on one road. What if one station breaks?", "Cả bức thư đi 1 đường. Nếu 1 trạm hỏng thì sao?", [["The message is lost.", true, "Let's see!"], ["Nothing happens.", false, "Let's see!"]], () => {
    ph = 1; packets = [{ path: [0, 1, 3, 6, 8], s: 0, t0: performance.now() / 1000, big: true }]; setTimeout(() => { broken = 3; L.fb("💥 Oh no! The middle station broke."); }, 900);
    setTimeout(() => { L.fb("❌ The message is lost."); L.btns([["✂️ Cut it into packets", split, "ok"]]); }, 3600); }), 1500);
  function split() { L.btns([]); ph = 2; packets = []; inbox = []; L.step(2, 4, "Cut the message into small packets. Give each packet a number.", "Cắt thư thành các gói nhỏ, đánh số từng gói."); L.word("packet", "📦", "gói (dữ liệu)"); L.word("number", "🔢", "số");
    setTimeout(() => { ph = 3; L.step(3, 4, "Each packet finds its own road around the broken station.", "Mỗi gói tự tìm đường vòng qua trạm hỏng.");
      packets = PATHS.map((path, i) => ({ path, s: 0, t0: performance.now() / 1000 + i * 0.45, n: i + 1, txt: MSG[i] })); const iv = setInterval(() => { if (!L.alive()) return clearInterval(iv); if (inbox.length === 4) { clearInterval(iv); ph = 4; inboxOrder = L.shuffle(inbox); L.step(4, 4, "The packets arrived in a mixed order. Put them in order: 1, 2, 3, 4.", "Các gói tới lộn xộn. Xếp lại theo số 1, 2, 3, 4."); } }, 300); }, 1600); }
  const tapPacket = n => { if (ph !== 4 || order.includes(n)) return; if (n !== order.length + 1) { L.fb("Look at the numbers. Which comes next? 🙂"); return; } order.push(n);
    if (order.length === 4) { L.fb("✅ “HELLO FRIEND” – the whole message!"); setTimeout(() => L.choose("How does the Internet send messages?", "Internet gửi tin nhắn thế nào?", [["In small packets.", true, "Yes! Every photo and video travels this way."], ["In one big piece.", false, "Remember the broken station 🙂"], ["By post.", false, "The Internet is much faster 🙂"]], L.finish), 1400); } };
  L.pointer({ down(X, Y) { if (ph === 4 && Y > 160 && Y < 200) { const i = Math.floor((X - 175) / 82); if (inboxOrder[i]) tapPacket(inboxOrder[i].n); } } });
  L.expose({ split, tapPacket, ph: () => ph });
};

/* 🔢 AL-KHWARIZMI (~820) – số La Mã khó cộng; 10 chữ số + SỐ 0 giữ chỗ (2_5 cần 0 thành 205); cộng theo cột có nhớ = một "algorithm" (từ tên ông). */
LABS.khwarizmi = function (L) {
  const { x } = L.stage({ title: "Ten digits and a zero" }), W = 640, H = 360;
  let ph = 0, slots = [null, null, null], ans = [null, null], carry = false;
  L.loop(() => {
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f4e4c1"); g.addColorStop(1, "#e2c99a"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = "#b08d57"; x.lineWidth = 6; x.strokeRect(10, 10, W - 20, H - 20); x.fillStyle = "#3a2a10"; x.textAlign = "center";
    if (ph <= 1) { x.font = "bold 34px Georgia"; x.fillText("XLVIII + XXVII = ?", 320, 110); x.font = "bold 34px Georgia"; x.fillText("48 + 27 = ?", 320, 220); x.font = "15px Georgia"; x.fillText("Roman numbers", 320, 70); x.fillText("Our numbers (from India, through Baghdad)", 320, 180); }
    if (ph === 2) { x.font = "bold 20px Georgia"; x.fillText("Two hundreds, NO tens, five ones", 320, 60);
      ["hundreds", "tens", "ones"].forEach((lb, i) => { const X = 200 + i * 120; x.fillStyle = "#fffaf0"; L.rr(x, X - 45, 90, 90, 110, 8); x.fill(); x.strokeStyle = "#b08d57"; x.lineWidth = 3; x.stroke(); x.fillStyle = "#3a2a10"; x.font = "14px Georgia"; x.fillText(lb, X, 225);
        x.font = "bold 64px Georgia"; x.fillText(slots[i] == null ? "" : slots[i], X, 170); });
      for (let i = 0; i < 2; i++) for (let k = 0; k < 10; k++) {} x.font = "bold 24px system-ui"; x.fillText("Tap a box, then a digit below 👇", 320, 290); }
    if (ph === 3) { x.font = "bold 46px monospace"; x.textAlign = "right"; x.fillText("48", 380, 100); x.fillText("+ 27", 380, 155); x.fillRect(250, 172, 140, 4); x.fillText((ans[0] == null ? "_" : ans[0]) + "" + (ans[1] == null ? "_" : ans[1]), 380, 230);
      if (carry) { x.fillStyle = "#e03131"; x.font = "bold 22px monospace"; x.fillText("1", 322, 60); } x.fillStyle = "#3a2a10"; x.textAlign = "left"; x.font = "15px Georgia"; x.fillText(ans[1] == null ? "Step 1: ones: 8 + 7 = ?" : ans[0] == null ? "Step 2: tens: 4 + 2 + 1 = ?" : "Done!", 420, 130); }
  });
  L.step(1, 4, "Look at the two sums. They are the same numbers!", "Nhìn hai phép cộng. Chúng là cùng những con số!"); L.word("number", "🔢", "số");
  setTimeout(() => L.predict("Which sum is easier?", "Phép cộng nào dễ hơn?", [["48 + 27", true, "Yes! Our digits make it easy."], ["XLVIII + XXVII", false, "Try it… it's very hard! 🙂"]], () => {
    ph = 2; L.step(2, 4, "Write two hundred and five. Tap a box, then a digit.", "Viết số hai trăm linh năm: chạm 1 ô rồi chạm chữ số."); L.word("digit", "🔟", "chữ số"); L.word("zero", "0️⃣", "số không"); digits(); }), 1500);
  let sel = 0;
  function digits() { L.btns([..."0123456789"].map(d => [d, () => put(+d)])); }
  function put(d) { if (ph === 2) { slots[sel] = d; sel = Math.min(2, sel + 1); if (slots.every(v => v != null)) { if (slots.join("") === "205") { L.fb("✅ 205! The zero keeps the tens place empty."); setTimeout(addStep, 1700); } else { L.fb(slots[1] !== 0 ? "No tens… what digit means “nothing”? 🙂" : "Two hundreds and five ones 🙂"); slots = [null, null, null]; sel = 0; } } }
    else if (ph === 3) { if (ans[1] == null) { if (d === 5) { ans[1] = 5; carry = true; L.fb("✅ 8 + 7 = 15. Write 5, carry 1!"); L.word("carry", "➕", "nhớ (sang cột bên)"); } else L.fb("8 + 7 = 15. Write the ones digit 🙂"); }
      else if (ans[0] == null) { if (d === 7) { ans[0] = 7; L.btns([]); L.fb("✅ 48 + 27 = 75"); L.word("algorithm", "📜", "thuật toán"); setTimeout(() => L.say("Steps in order to solve a problem are an “algorithm” – from his name, al-Khwarizmi!", "Các bước theo thứ tự để giải bài gọi là “algorithm” – từ tên al-Khwarizmi!"), 900);
          setTimeout(() => L.choose("What makes maths easy?", "Điều gì làm toán dễ?", [["Zero and ten digits.", true, "Yes! 0 1 2 3 4 5 6 7 8 9."], ["Roman letters.", false, "Remember XLVIII 🙂"], ["Big numbers.", false, "Think about the zero 🙂"]], L.finish), 4200); } else L.fb("4 + 2 + the carried 1 = ? 🙂"); } } }
  function addStep() { ph = 3; L.step(3, 4, "Add like al-Khwarizmi: ones first, then tens.", "Cộng như al-Khwarizmi: hàng đơn vị trước, rồi hàng chục."); L.word("add", "➕", "cộng"); digits(); }
  L.pointer({ down(X, Y) { if (ph === 2 && Y > 90 && Y < 200) { const i = Math.round((X - 200) / 120); if (i >= 0 && i < 3) { sel = i; L.fb("Box: " + ["hundreds", "tens", "ones"][i]); } } } });
  L.expose({ put, ph: () => ph });
};
