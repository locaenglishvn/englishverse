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
