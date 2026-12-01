/* EnglishVerse – THÍ NGHIỆM RIÊNG: chương 1 + Leeuwenhoek, Pasteur (chuẩn chất lượng: đầu file parts/quests/labs.js).
   12 thí nghiệm: Addis, Nightingale, Dickson, Newton, Anning, Gutenberg, da Vinci, Bell, Niépce, Röntgen, Leeuwenhoek, Pasteur.
   Mỗi cái: ĐOÁN (L.predict) → TỰ TAY làm trên canvas → THẤY hiện tượng → TỰ RÚT KẾT LUẬN (L.choose) → L.finish(). Canvas 640 × 360, bấm ≥ 60 px.
   Công cụ riêng của file (không sửa labs.js): T (chữ), grad (nền chuyển màu), bar (thanh), drag (kéo thả nhiều vật), scrub (vuốt chà), rn (số giả ngẫu nhiên cố định). */
(function () {
  const W = 640, H = 360, rn = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const T = (x, s, X, Y, sz, c, al) => { x.fillStyle = c || "#fff"; x.font = "bold " + (sz || 14) + "px system-ui, sans-serif"; x.textAlign = al || "center"; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const grad = (x, a, b, Y0, Y1) => { Y0 = Y0 || 0; Y1 = Y1 || H; const g = x.createLinearGradient(0, Y0, 0, Y1); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, Y0, W, Y1 - Y0); };
  const bar = (L, x, X, Y, w, h, v, c) => { x.fillStyle = "rgba(0,0,0,.35)"; L.rr(x, X, Y, w, h, h / 2); x.fill(); if (v > 0.001) { x.fillStyle = c || "#51cf66"; L.rr(x, X, Y, Math.max(h, w * Math.min(1, v)), h, h / 2); x.fill(); } };
  const circ = (x, X, Y, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); };
  const sparkle = (x, t, X, Y, n) => { for (let i = 0; i < (n || 8); i++) { const a = i / (n || 8) * 6.28 + t, r = 20 + 14 * Math.sin(t * 3 + i); T(x, "✨", X + Math.cos(a) * r * 2, Y + Math.sin(a) * r, 18); } };
  function drag(L, items, onDrop, onTap) {   // kéo thả: items = [{x, y, r, locked}], onDrop(item, X, Y), onTap(X, Y) khi chạm ra ngoài vật
    let cur = null;
    L.pointer({ down(X, Y) { const it = items().filter(i => !i.locked && !i.hidden).reverse().find(i => Math.hypot(X - i.x, Y - i.y) < (i.r || 36)); if (it) { cur = it; it.ox = X - it.x; it.oy = Y - it.y; it.drag = true; } else if (onTap) onTap(X, Y); },
      move(X, Y, h) { if (cur && h) { cur.x = X - cur.ox; cur.y = Y - cur.oy; } }, up(X, Y) { if (cur) { const c = cur; cur = null; c.drag = false; onDrop && onDrop(c, X, Y); } } });
  }
  function scrub(L, onMove, onDown) {   // vuốt chà trên canvas: onMove(X, Y, quãng đường)
    let held = false, lx = 0, ly = 0;
    L.pointer({ down(X, Y) { held = true; lx = X; ly = Y; onDown && onDown(X, Y); onMove(X, Y, 0, 0, 0); }, move(X, Y) { if (!held) return; const dx = X - lx, dy = Y - ly; lx = X; ly = Y; onMove(X, Y, Math.hypot(dx, dy), dx, dy); }, up() { held = false; } });
  }

  /* 🦷 ADDIS (1770s, England): khoan lỗ trên xương → cắm lông lợn → keo → đánh răng 2 phút (chà lên xuống, mảng bám mất dần). */
  LABS.addis = function (L) {
    const { x } = L.stage({ title: "Make the first toothbrush" });
    const holes = []; for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) holes.push({ x: 462 + i * 46, y: 152 + j * 44, open: false, tuft: false });
    const tufts = Array.from({ length: 6 }, (_, i) => ({ x: 90 + i * 66, y: 305, r: 34, home: [90 + i * 66, 305], placed: false }));
    const spots = Array.from({ length: 34 }, (_, i) => ({ x: 250 + rn(i) * 140, y: 70 + rn(i + 50) * 190, r: 7 + rn(i + 9) * 8, a: 1 }));
    let ph = 0, glueT = 0, pos = [320, 200], clean = 0, t0 = 0;
    const bone = () => { const g = x.createLinearGradient(0, 120, 0, 240); g.addColorStop(0, "#fff4d6"); g.addColorStop(1, "#d9c18c"); x.fillStyle = g; L.rr(x, 60, 160, 400, 40, 18); x.fill(); L.rr(x, 420, 118, 180, 124, 34); x.fill(); x.strokeStyle = "#b39a63"; x.lineWidth = 3; L.rr(x, 420, 118, 180, 124, 34); x.stroke(); };
    L.loop((t) => {
      if (ph < 4) {
        grad(x, "#5b3a22", "#3b2414"); x.fillStyle = "rgba(255,255,255,.06)"; for (let i = 0; i < 14; i++) x.fillRect(0, 20 + i * 26, W, 2); bone();
        holes.forEach(h => { if (h.open) { circ(x, h.x, h.y, 11, "#3a2a14"); circ(x, h.x - 2, h.y - 2, 6, "#1e1408"); } else if (ph === 0) { circ(x, h.x, h.y, 9 + 3 * Math.sin(t * 5), "rgba(255,212,59,.85)"); T(x, "tap", h.x, h.y - 24, 11, "#ffe9a8"); }
          if (h.tuft) { x.strokeStyle = glueT > 0.5 ? "#fff8e6" : "#f1e3c3"; x.lineWidth = 2; for (let k = -5; k <= 5; k++) { x.beginPath(); x.moveTo(h.x + k * 1.2, h.y); x.lineTo(h.x + k * 2.6, h.y - 24 + Math.abs(k) * 1.5); x.stroke(); } if (glueT > 0) circ(x, h.x, h.y + 2, 8 * Math.min(1, glueT), "rgba(255,255,255,.55)"); } });
        if (ph === 1) tufts.forEach(f => { if (f.placed) return; x.strokeStyle = "#f1e3c3"; x.lineWidth = 3; for (let k = -6; k <= 6; k++) { x.beginPath(); x.moveTo(f.x + k * 1.6, f.y + 14); x.lineTo(f.x + k * 2.8, f.y - 18); x.stroke(); } circ(x, f.x, f.y + 16, 4, "#a67c52"); });
        if (ph === 2 && glueT > 0 && glueT < 1) glueT += 0.012; if (ph === 2 && glueT >= 1) { ph = 3; L.fb("✅ The bristles are fixed!"); setTimeout(startBrush, 1100); }
        x.fillStyle = "rgba(0,0,0,.35)"; L.rr(x, 14, 14, 150, 28, 14); x.fill(); T(x, "holes " + holes.filter(h => h.open).length + "/6 · bristles " + holes.filter(h => h.tuft).length + "/6", 89, 28, 11);
      } else {   // chà răng
        grad(x, "#bde7f5", "#e9f7fb"); x.fillStyle = "#ffb3ba"; L.rr(x, 150, 250, 340, 90, 40); x.fill();
        const g = x.createLinearGradient(0, 40, 0, 260); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#e8e4d8"); x.fillStyle = g; x.beginPath(); x.moveTo(230, 250); x.quadraticCurveTo(200, 60, 280, 56); x.quadraticCurveTo(320, 90, 360, 56); x.quadraticCurveTo(440, 60, 410, 250); x.quadraticCurveTo(380, 270, 360, 200); x.lineTo(280, 200); x.quadraticCurveTo(260, 270, 230, 250); x.fill();
        spots.forEach(s => { if (s.a > 0.02) { x.globalAlpha = s.a; circ(x, s.x, s.y, s.r, "#9a7b3c"); circ(x, s.x + 2, s.y + 2, s.r * 0.6, "#7b5f27"); x.globalAlpha = 1; } });
        if (ph === 5) { x.save(); x.translate(pos[0], pos[1]); x.rotate(-0.4); x.fillStyle = "#e8d6a8"; L.rr(x, -10, -10, 150, 20, 8); x.fill(); x.fillStyle = "#fff"; for (let k = 0; k < 7; k++) x.fillRect(-4 + k * 6, -26, 3, 18); x.restore(); }
        bar(L, x, 150, 14, 340, 16, clean, "#51cf66"); const sec = Math.round(120 * clean); T(x, "⏱️ " + Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0") + " / 2:00", 320, 22, 12); if (clean >= 1) sparkle(x, t, 320, 150, 6);
      }
    });
    L.step(1, 4, "Tap each dot to make a hole in the bone.", "Chạm từng chấm vàng để khoan lỗ trên xương."); L.word("bone", "🦴", "xương"); L.word("hole", "🕳️", "lỗ");
    L.pointer({ down(X, Y) { if (ph !== 0) return; const h = holes.find(o => !o.open && Math.hypot(X - o.x, Y - o.y) < 28); if (!h) return; h.open = true; L.fb("🔩 " + holes.filter(o => o.open).length + "/6");
      if (holes.every(o => o.open)) { ph = 1; setTimeout(() => { L.step(2, 4, "Drag the bristles into the holes.", "Kéo từng túm lông vào các lỗ."); L.word("bristles", "🪥", "lông bàn chải"); drag(L, () => tufts, (f) => { const h = holes.find(o => o.open && !o.tuft && Math.hypot(f.x - o.x, f.y - 10 - o.y) < 46); if (h) { h.tuft = true; f.placed = true; f.hidden = true; L.fb("✅ " + holes.filter(o => o.tuft).length + "/6"); if (holes.every(o => o.tuft)) { ph = 2; L.step(3, 4, "Put glue in the holes to hold them.", "Bơm keo vào các lỗ để giữ chặt lông."); L.word("glue", "🧴", "keo"); L.btns([["🧴 Add glue", (b) => { b.disabled = true; glueT = 0.01; }, "ok"]]); } } else { f.x = f.home[0]; f.y = f.home[1]; L.fb("Put it in an empty hole 🙂"); } }); }, 600); } } });
    function startBrush() { ph = 4; L.btns([]); L.step(4, 4, "How long should we brush? Guess!", "Chúng ta nên đánh răng bao lâu? Đoán xem!"); L.word("tooth", "🦷", "răng"); L.word("plaque", "🟤", "mảng bám");
      L.predict("How long should we brush our teeth?", "Chúng ta nên đánh răng bao lâu?", [["Two minutes.", true, "Right! Let's brush for two minutes."], ["Five seconds.", false, "Too short! Let's try two minutes."], ["One hour.", false, "Too long! Two minutes is enough."]], () => { ph = 5; L.step(4, 4, "Brush up and down. Clean the tooth!", "Chà lên xuống để làm sạch răng!");
        scrub(L, (X, Y, d, dx, dy) => { pos = [X, Y]; if (Math.abs(dy) > Math.abs(dx) * 0.6) { spots.forEach(s => { if (Math.hypot(s.x - X, s.y - Y) < 50) s.a = Math.max(0, s.a - d * 0.0045); }); clean = 1 - spots.reduce((a, s) => a + s.a, 0) / spots.length; if (clean > 0.97 && ph === 5) { ph = 6; clean = 1; spots.forEach(s => s.a = 0); L.fb("✨ Clean teeth!");
          setTimeout(() => L.choose("How many times a day should we brush?", "Mỗi ngày nên đánh răng mấy lần?", [["Two times a day.", true, "Yes! Morning and night."], ["Only on Sunday.", false, "No, every day 🙂"], ["Never.", false, "Teeth need brushing 🙂"]], L.finish), 1200); } } }); }); }
  };

  /* 🏥 NIGHTINGALE (Scutari 1855): mở cửa sổ (vi trùng bay ra) → rửa tay đủ 20 nhịp → thay ga bẩn → biểu đồ cột trước / sau (42 → 2 trên 100 lính). */
  LABS.nightingale = function (L) {
    const { x } = L.stage({ title: "Make the hospital healthy" });
    const germs = Array.from({ length: 46 }, (_, i) => ({ x: 40 + rn(i) * 560, y: 70 + rn(i + 7) * 200, v: rn(i + 3) * 6.28, out: false }));
    let ph = 0, win = 0, rubs = 0, rubD = 0, sheet = 0, show = 0, level = 1, bub = [], pos = [320, 200];
    const bedAt = i => [150 + i * 190, 270];
    L.loop((t, dt) => {
      if (ph < 3) {
        grad(x, "#2b3340", "#46505f"); x.fillStyle = "#3a3224"; x.fillRect(0, 290, W, 70);
        x.fillStyle = "#1c2430"; L.rr(x, 30, 40, 110, 130, 6); x.fill(); const gw = x.createLinearGradient(0, 50, 0, 160); gw.addColorStop(0, win > 0 ? "#bfe6ff" : "#4a5a70"); gw.addColorStop(1, win > 0 ? "#eaf7ff" : "#37465a"); x.fillStyle = gw; x.fillRect(38, 48, 94, 114);
        x.fillStyle = "#1c2430"; x.fillRect(84, 48, 4, 114); x.fillRect(38, 100, 94, 4); if (win > 0) { x.fillStyle = "rgba(255,255,255,.7)"; x.fillRect(38, 48, 94 * (1 - win) * 0.5, 114); }
        if (ph === 0 && win === 0) { T(x, "👆 tap the window", 85, 188, 13, "#ffe9a8"); }
        for (let i = 0; i < 3; i++) { const [bx, by] = bedAt(i); x.fillStyle = "#5a4a3a"; x.fillRect(bx - 70, by - 10, 140, 50); const dirty = (i === 1 ? 1 - sheet : 1 - Math.max(sheet, 0.4)); x.fillStyle = i === 1 ? (sheet > 0 ? "#f4f7fa" : "#b9a77c") : "#e8ecef"; L.rr(x, bx - 66, by - 30, 132, 34, 10); x.fill(); if (i === 1 && sheet === 0) { x.fillStyle = "rgba(90,70,30,.5)"; circ(x, bx - 20, by - 14, 12, "rgba(90,70,30,.5)"); circ(x, bx + 25, by - 12, 9, "rgba(90,70,30,.5)"); } x.fillStyle = "#fff"; L.rr(x, bx - 62, by - 38, 40, 16, 7); x.fill(); }
        if (ph === 2 && sheet === 0) T(x, "👆 tap the dirty sheet", bedAt(1)[0], 208, 13, "#ffe9a8");
        germs.forEach((g, i) => { if (win > 0 && ph >= 0 && g.out !== undefined && i % 5 !== 0 && ph < 2) { const tx = 85, ty = 105; g.x += (tx - g.x) * dt * 0.7 * win; g.y += (ty - g.y) * dt * 0.7 * win; if (Math.hypot(g.x - tx, g.y - ty) < 14) { g.x = 60 + rn(i + t | 0) * 500; g.y = -50; g.out = true; } }
          if (rubs >= 20 || sheet > 0) { if (i % 3 === 0) g.out = true; } if (sheet > 0 && i % 4 !== 0) g.out = true;
          if (g.out) return; g.x += Math.sin(t * 2 + g.v) * 0.4; g.y += Math.cos(t * 1.7 + g.v) * 0.3; x.fillStyle = "rgba(120,200,60,.75)"; x.beginPath(); x.arc(g.x, g.y, 5, 0, 7); x.fill(); x.fillStyle = "rgba(60,120,20,.9)"; x.fillRect(g.x - 1, g.y - 9, 2, 4); x.fillRect(g.x - 1, g.y + 5, 2, 4); });
        if (win > 0) { x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 2; for (let i = 0; i < 4; i++) { const yy = 70 + i * 28, o = (t * 120 + i * 40) % 160; x.beginPath(); x.moveTo(40 + o, yy); x.lineTo(70 + o, yy + 4); x.stroke(); } }
        const left = germs.filter(g => !g.out).length; T(x, "🦠 " + left, 580, 24, 16); if (win > 0 && win < 1) win = Math.min(1, win + dt * 0.8);
      } else if (ph === 3) {   // rửa tay
        grad(x, "#d8f0f8", "#9fd0e0"); x.fillStyle = "#cfd8dc"; L.rr(x, 200, 250, 240, 60, 14); x.fill(); x.fillStyle = "#90a4ae"; x.fillRect(300, 190, 40, 70); x.fillStyle = "#b0bec5"; L.rr(x, 280, 170, 120, 26, 10); x.fill(); x.fillStyle = "rgba(100,180,255,.6)"; x.fillRect(318, 196, 6, 44 + 4 * Math.sin(t * 20));
        x.fillStyle = "#f2c9a0"; L.rr(x, pos[0] - 56, pos[1] - 34, 112, 68, 26); x.fill(); for (let k = 0; k < 4; k++) { L.rr(x, pos[0] - 48 + k * 26, pos[1] - 62, 20, 40, 9); x.fill(); } T(x, "🧼", pos[0], pos[1], 30);
        bub.forEach(b => { b.y -= dt * 20; b.a -= dt * 0.5; x.globalAlpha = Math.max(0, b.a); x.strokeStyle = "#fff"; x.lineWidth = 2; x.beginPath(); x.arc(b.x, b.y, b.r, 0, 7); x.stroke(); }); x.globalAlpha = 1; bub = bub.filter(b => b.a > 0);
        bar(L, x, 150, 18, 340, 18, rubs / 20, "#4dabf7"); T(x, "Rub: " + Math.min(20, rubs) + " / 20", 320, 27, 13);
      } else {   // biểu đồ
        grad(x, "#f4ead2", "#e6d5ab"); x.strokeStyle = "#3a2a10"; x.lineWidth = 3; x.beginPath(); x.moveTo(110, 40); x.lineTo(110, 300); x.lineTo(560, 300); x.stroke(); T(x, "Soldiers who died (out of 100)", 330, 22, 14, "#3a2a10");
        [0, 20, 40].forEach(v => { T(x, v, 94, 300 - v * 5.6, 12, "#3a2a10", "right"); x.strokeStyle = "rgba(0,0,0,.12)"; x.lineWidth = 1; x.beginPath(); x.moveTo(110, 300 - v * 5.6); x.lineTo(560, 300 - v * 5.6); x.stroke(); });
        const b1 = 42 * 5.6; x.fillStyle = "#d9480f"; x.fillRect(180, 300 - b1, 90, b1); T(x, "Before", 225, 318, 15, "#3a2a10"); T(x, "42", 225, 300 - b1 - 14, 16, "#d9480f");
        const b2 = 2 * 5.6 * show; if (show > 0) { x.fillStyle = "#2f9e44"; x.fillRect(380, 300 - b2, 90, b2); T(x, "After", 425, 318, 15, "#3a2a10"); T(x, show > 0.95 ? "2" : "", 425, 300 - b2 - 14, 16, "#2f9e44"); } else T(x, "After: ?", 425, 270, 22, "#3a2a10");
        T(x, "Scutari hospital, 1855", 560, 340, 11, "#6b5a30", "right"); if (show > 0 && show < 1) show = Math.min(1, show + dt * 0.7);
      }
    });
    L.step(1, 4, "Look! Germs are in the room. Open the window.", "Nhìn! Có vi trùng trong phòng. Hãy mở cửa sổ."); L.word("window", "🪟", "cửa sổ"); L.word("germs", "🦠", "vi trùng");
    L.predict("Open the window. Where will the germs go?", "Mở cửa sổ ra thì vi trùng đi đâu?", [["They go outside.", true, "Yes! Fresh air takes germs out."], ["They stay inside.", false, "Let's open it and see!"]], () => {
      L.pointer({ down(X, Y) { if (ph === 0 && X < 170 && Y < 190 && win === 0) { win = 0.01; L.fb("💨 Fresh air comes in!"); L.word("fresh air", "💨", "không khí trong lành"); setTimeout(() => { ph = 1; L.step(2, 4, "Wash your hands. Rub 20 times.", "Rửa tay: chà 20 lần."); L.word("wash", "🧼", "rửa"); L.word("soap", "🫧", "xà phòng"); ph = 3; scrub(L, (X2, Y2, d) => { pos = [X2, Y2]; rubD += d; while (rubD > 36 && rubs < 20) { rubD -= 36; rubs++; bub.push({ x: X2 + (Math.random() - 0.5) * 60, y: Y2 + 10, r: 5 + Math.random() * 7, a: 1 }); } if (rubs >= 20 && ph === 3) { ph = 2; L.fb("✅ 20 rubs. Clean hands!"); setTimeout(() => { L.step(3, 4, "Now change the dirty bed sheet. Tap it.", "Giờ thay ga giường bẩn. Chạm vào nó."); L.word("sheet", "🛏️", "ga giường"); L.pointer({ down(X3, Y3) { const [bx, by] = bedAt(1); if (ph === 2 && Math.abs(X3 - bx) < 90 && Math.abs(Y3 - by) < 60) { sheet = 1; L.fb("✅ A clean sheet!"); ph = 9; setTimeout(chart, 1500); } } }); ph = 2; }, 1300); } }); }, 2400); } } }); });
    function chart() { ph = 4; L.step(4, 4, "Florence made a chart. Look at the red bar.", "Florence vẽ biểu đồ. Nhìn cột đỏ (trước khi dọn)."); L.word("chart", "📊", "biểu đồ");
      L.predict("After cleaning, will the next bar be higher or lower?", "Sau khi dọn sạch, cột tiếp theo cao hơn hay thấp hơn?", [["Lower.", true, "Let's see!"], ["Higher.", false, "Let's see!"]], () => { show = 0.01; setTimeout(() => L.choose("Fewer soldiers died! What keeps people healthy?", "Ít lính chết hơn! Điều gì giúp mọi người khoẻ mạnh?", [["Clean hands and fresh air.", true, "Yes! That's Florence's lesson."], ["Dark, closed rooms.", false, "No, open the window 🙂"], ["Dirty sheets.", false, "No, clean sheets 🙂"]], L.finish), 2300); }); }
  };

  /* 🩹 DICKSON (1920): rửa vết cắt → lau khô → gạc đặt giữa băng keo → dán lên vết thương. */
  LABS.dickson = function (L) {
    const { x } = L.stage({ title: "Help a small cut" });
    const dirt = Array.from({ length: 16 }, (_, i) => ({ x: 270 + rn(i) * 100, y: 140 + rn(i + 4) * 90, a: 1 }));
    let ph = 0, wet = 0, pos = [320, 190], washed = 0, dried = 0, bandage = { x: 320, y: 305, r: 60, locked: true }, gauze = { x: 110, y: 200, r: 40, placed: false }, stuck = false;
    const tapeRect = () => [bandage.x - 130, bandage.y - 22, 260, 44];
    L.loop((t, dt) => {
      grad(x, "#e8f4f8", "#c9e2ea"); x.fillStyle = "#f1c7a0"; L.rr(x, 200, 90, 240, 170, 50); x.fill(); for (let k = 0; k < 4; k++) { L.rr(x, 214 + k * 56, 20 + (k === 1 || k === 2 ? -14 : 0), 44, 100, 20); x.fill(); } L.rr(x, 440, 150, 80, 36, 16); x.fill(); x.fillStyle = "#e4b48a"; for (let k = 0; k < 3; k++) x.fillRect(240, 160 + k * 26, 150, 2);
      x.strokeStyle = "#c92a2a"; x.lineWidth = 5; x.lineCap = "round"; if (!stuck) { x.beginPath(); x.moveTo(290, 180); x.quadraticCurveTo(320, 168, 350, 182); x.stroke(); circ(x, 320, 178, 3, "#e03131"); }
      dirt.forEach(d => { if (d.a > 0.02) { x.globalAlpha = d.a; circ(x, d.x, d.y, 6, "#6b4a2a"); x.globalAlpha = 1; } });
      if (wet > 0.02) { x.fillStyle = "rgba(120,190,255," + (0.35 * wet) + ")"; L.rr(x, 210, 100, 220, 150, 40); x.fill(); }
      if (ph === 1) { x.fillStyle = "rgba(100,180,255,.7)"; for (let i = 0; i < 6; i++) x.fillRect(pos[0] - 14 + i * 5, pos[1] - 60 + ((t * 300 + i * 40) % 60), 3, 12); T(x, "🚰", pos[0], pos[1] - 80, 34); }
      if (ph === 2) { x.fillStyle = "#fff"; x.save(); x.translate(pos[0], pos[1]); x.rotate(0.3); L.rr(x, -36, -26, 72, 52, 10); x.fill(); x.strokeStyle = "#ced4da"; x.lineWidth = 2; x.stroke(); x.restore(); }
      if (ph >= 3) { if (!stuck) { const [tx, ty, tw, th] = tapeRect(); x.fillStyle = "#e9c99b"; L.rr(x, tx, ty, tw, th, 8); x.fill(); x.strokeStyle = "#c9a36a"; x.lineWidth = 2; x.stroke(); if (!gauze.placed) { x.setLineDash([6, 5]); x.strokeStyle = "rgba(81,207,102,.9)"; x.strokeRect(tx + tw / 2 - 40, ty + 3, 80, th - 6); x.setLineDash([]); }
          if (gauze.placed) { x.fillStyle = "#fff"; x.fillRect(tx + tw / 2 - 40, ty + 4, 80, th - 8); x.strokeStyle = "#dee2e6"; x.lineWidth = 1; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(tx + tw / 2 - 40 + k * 16, ty + 4); x.lineTo(tx + tw / 2 - 40 + k * 16, ty + th - 4); x.stroke(); } }
          if (!gauze.placed) { x.fillStyle = "#fff"; x.fillRect(gauze.x - 36, gauze.y - 24, 72, 48); x.strokeStyle = "#adb5bd"; x.lineWidth = 2; x.strokeRect(gauze.x - 36, gauze.y - 24, 72, 48); T(x, "gauze", gauze.x, gauze.y, 13, "#6c757d"); } }
        else { x.fillStyle = "#e9c99b"; L.rr(x, 235, 164, 170, 34, 8); x.fill(); x.fillStyle = "#fff"; x.fillRect(285, 168, 70, 26); sparkle(x, t, 320, 120, 5); } }
      if (ph === 1) bar(L, x, 200, 328, 240, 14, washed, "#4dabf7"); if (ph === 2) bar(L, x, 200, 328, 240, 14, dried, "#ffd43b");
    });
    L.step(1, 5, "Earle's wife has a small cut. Can she fix it alone?", "Vợ của Earle bị cắt nhẹ. Cô ấy tự dán được không?"); L.word("cut", "🩸", "vết cắt");
    L.predict("Gauze and tape are in two pieces. Is it easy to fix a cut alone?", "Gạc và băng keo là hai mảnh rời. Tự băng một mình có dễ không?", [["No, it is hard.", true, "Yes! So Earle made one piece."], ["Yes, very easy.", false, "Try it with one hand! It's hard 🙂"]], () => {
      ph = 1; L.step(2, 5, "Wash the cut. Rub it with clean water.", "Rửa vết cắt: vuốt dưới vòi nước sạch."); L.word("wash", "🚰", "rửa");
      scrub(L, (X, Y, d) => { pos = [X, Y]; if (Math.hypot(X - 320, Y - 170) < 120) { washed = Math.min(1, washed + d * 0.0025); wet = Math.min(1, wet + d * 0.003); dirt.forEach(o => o.a = Math.max(0, 1 - washed * 1.15)); } if (washed >= 1 && ph === 1) { ph = 2; L.fb("✅ Clean!"); setTimeout(dry, 900); } });
    });
    function dry() { L.step(3, 5, "Dry the skin with a clean cloth.", "Lau khô da bằng khăn sạch."); L.word("dry", "🧻", "lau khô"); scrub(L, (X, Y, d) => { pos = [X, Y]; if (Math.hypot(X - 320, Y - 170) < 130) { dried = Math.min(1, dried + d * 0.0028); wet = Math.max(0, 1 - dried * 1.1); } if (dried >= 1 && ph === 2) { ph = 3; wet = 0; L.fb("✅ Dry!"); setTimeout(tape, 900); } }); }
    function tape() { L.step(4, 5, "Drag the gauze to the middle of the tape.", "Kéo miếng gạc vào giữa băng keo."); L.word("gauze", "⬜", "gạc"); L.word("tape", "🟫", "băng keo");
      drag(L, () => [gauze], (g) => { const [tx, ty, tw, th] = tapeRect(); if (Math.abs(g.x - (tx + tw / 2)) < 36 && Math.abs(g.y - (ty + th / 2)) < 30) { g.placed = true; g.hidden = true; L.fb("✅ In the middle!"); setTimeout(stick, 800); } else { L.fb("Hmm, put it in the middle of the tape 🙂"); g.x = 110; g.y = 200; } }); }
    function stick() { L.step(5, 5, "Drag the bandage onto the cut.", "Kéo miếng băng lên vết cắt."); L.word("bandage", "🩹", "băng dán"); bandage.locked = false;
      drag(L, () => [bandage], (b) => { if (Math.hypot(b.x - 320, b.y - 180) < 60) { stuck = true; L.fb("✅ Covered!"); setTimeout(() => L.choose("What do we do first?", "Ta làm gì trước tiên?", [["Clean the cut.", true, "Yes! First clean, then cover."], ["Cover it with dirt.", false, "No 🙂 Clean first."], ["Do nothing.", false, "A cut needs care 🙂"]], L.finish), 1500); } else { b.x = 320; b.y = 305; L.fb("Put the bandage on the cut 🙂"); } }); }
  };

  /* 🍎 NEWTON: táo + lông chim rơi trong ống có không khí (lông chậm) → đoán → bơm hết khí → rơi cùng lúc → Trái Đất kéo. */
  LABS.newton = function (L) {
    const { x } = L.stage({ title: "Drop test: apple and feather" });
    const TOP = 70, BOT = 285; let ph = 0, air = 1, pump = 0, drop = null, tmax = 0, trails = [];
    const body = (X, Y, kind) => { if (kind === "apple") { circ(x, X, Y, 14, "#e03131"); circ(x, X - 4, Y - 4, 4, "rgba(255,255,255,.5)"); x.fillStyle = "#37b24d"; x.fillRect(X - 1, Y - 20, 3, 8); } else { x.save(); x.translate(X, Y); x.rotate(Math.sin(performance.now() / 300) * 0.4 * (drop ? 1 : 0.2)); x.fillStyle = "#a5d8ff"; x.beginPath(); x.ellipse(0, 0, 6, 22, 0.4, 0, 7); x.fill(); x.strokeStyle = "#4dabf7"; x.lineWidth = 2; x.beginPath(); x.moveTo(-4, 16); x.lineTo(5, -18); x.stroke(); x.restore(); } };
    function fall(t, kind) { const g = 270, vt = air > 0.5 ? (kind === "apple" ? 330 : 38) : (air > 0.05 ? (kind === "apple" ? 400 : 120) : 9999); let y = TOP + 15, v = 0, tt = 0; const k = Math.min(t, 6); const dtq = 0.01; while (tt < k) { v = Math.min(vt, v + g * dtq); y += v * dtq; tt += dtq; if (y > BOT - 14) return BOT - 14; } return y; }
    L.loop((t, dt) => {
      grad(x, "#dff1ff", "#b3d9ee"); x.fillStyle = "#6b8e5a"; x.fillRect(0, 300, W, 60); x.fillStyle = "rgba(255,255,255,.6)"; L.rr(x, 235, 40, 100, 270, 22); x.fill(); x.strokeStyle = "#7fa8c0"; x.lineWidth = 4; L.rr(x, 235, 40, 100, 270, 22); x.stroke(); x.fillStyle = "#8d6e63"; x.fillRect(225, 292, 120, 16); x.fillRect(225, 36, 120, 10);
      for (let i = 0; i < 40; i++) { if (rn(i) < air) { x.fillStyle = "rgba(120,160,200,.35)"; x.beginPath(); x.arc(245 + rn(i + 9) * 80 + Math.sin(t + i) * 4, 55 + rn(i + 3) * 235 + Math.cos(t * 0.8 + i) * 4, 2, 0, 7); x.fill(); } }
      L.emoji(x, "🌍", 285, 335, 36); x.fillStyle = "#1c7ed6"; x.fillRect(400, 80, 18, 210); x.fillStyle = "#ced4da"; L.rr(x, 396, 70, 26, 16, 5); x.fill(); x.fillStyle = "#e9ecef"; L.rr(x, 380, 290, 58, 22, 6); x.fill(); T(x, "air " + Math.round(air * 100) + "%", 409, 301, 12, "#495057"); x.fillStyle = "#e03131"; x.fillRect(400, 290 - 210 * air, 18, 210 * air); T(x, "PUMP", 409, 58, 12, "#1864ab");
      if (drop !== null) { drop += dt; const ya = fall(drop, "apple"), yf = fall(drop, "feather"); trails.push([ya, yf]); body(268, ya, "apple"); body(302, yf, "feather"); if (drop > 0.2 && drop < 6) { x.strokeStyle = "rgba(224,49,49,.25)"; x.lineWidth = 3; x.beginPath(); x.moveTo(268, TOP); x.lineTo(268, ya); x.stroke(); x.strokeStyle = "rgba(77,171,247,.35)"; x.beginPath(); x.moveTo(302, TOP); x.lineTo(302, yf); x.stroke(); }
        if (ph === 5 && ya >= BOT - 14 && yf >= BOT - 14) { ph = 6; arrows(); } }
      else { body(268, TOP + 15, "apple"); body(302, TOP + 18, "feather"); }
      if (ph >= 6) { x.strokeStyle = "#ffd43b"; x.lineWidth = 5; [268, 302].forEach(X => { x.beginPath(); x.moveTo(X, 200); x.lineTo(X, 270); x.stroke(); x.beginPath(); x.moveTo(X - 7, 262); x.lineTo(X, 274); x.lineTo(X + 7, 262); x.stroke(); }); T(x, "The Earth pulls!", 285, 24, 16, "#e8590c"); }
    });
    L.step(1, 4, "Look! An apple and a feather. Drop them in the air.", "Nhìn! Một quả táo và một chiếc lông. Thả chúng trong không khí."); L.word("feather", "🪶", "lông chim"); L.word("air", "💨", "không khí");
    L.btns([["⬇️ Drop", (b) => { b.disabled = true; drop = 0.001; L.fb("The apple falls fast. The feather falls slowly."); setTimeout(() => { drop = null; ph = 1; step2(); }, 3600); }, "ok"]]);
    function step2() { L.btns([]); L.step(2, 4, "No air in the tube. What will happen?", "Nếu hút hết không khí thì sao?"); L.word("tube", "🧪", "ống");
      L.predict("Without air, which one falls first?", "Không có không khí thì cái nào rơi trước?", [["They fall together.", true, "Let's pump the air out and see!"], ["The apple first.", false, "Let's pump and see!"], ["The feather first.", false, "Let's pump and see!"]], () => { ph = 3; L.step(3, 4, "Pump the air out. Tap Pump many times.", "Bơm không khí ra: bấm Pump nhiều lần."); L.word("pump", "🔧", "bơm");
        L.btns([["🔧 Pump", (b) => { pump++; air = Math.max(0, 1 - pump / 12); L.fb("Air: " + Math.round(air * 100) + "%"); if (air <= 0) { b.disabled = true; ph = 4; L.fb("✅ No air in the tube!"); setTimeout(() => { L.btns([["⬇️ Drop again", (b2) => { b2.disabled = true; ph = 5; drop = 0.001; }, "ok"]]); L.step(3, 4, "Now drop them again. Watch!", "Giờ thả lại. Quan sát nhé!"); }, 900); } }, "ok"]]); }); }
    function arrows() { L.fb("They fell together! 👀"); setTimeout(() => { L.step(4, 4, "Look at the arrows. The Earth pulls everything.", "Nhìn các mũi tên: Trái Đất kéo mọi vật."); L.word("gravity", "🌍", "trọng lực");
      setTimeout(() => L.choose("Why do things fall?", "Vì sao mọi vật rơi?", [["The Earth pulls them.", true, "Yes! That is gravity."], ["They are tired.", false, "Haha, no 🙂"], ["The air pushes them down only.", false, "No air, but they still fell 🙂"]], L.finish), 1800); }, 1500); }
  };

  /* 🦖 ANNING (Lyme Regis, 1811): quét cát lúc triều rút để lộ xương → ghép bộ xương "rồng biển" (ichthyosaur). */
  LABS.anning = function (L) {
    const { x } = L.stage({ title: "Find the sea dragon" });
    const cov = document.createElement("canvas"); cov.width = W; cov.height = H; const cx = cov.getContext("2d");
    const grd = cx.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, "#c9b790"); grd.addColorStop(1, "#a8946b"); cx.fillStyle = grd; cx.fillRect(0, 0, W, H); for (let i = 0; i < 700; i++) { cx.fillStyle = i % 2 ? "rgba(255,255,255,.18)" : "rgba(80,60,30,.2)"; cx.fillRect(rn(i) * W, rn(i + 1) * H, 2 + rn(i + 2) * 3, 2); }
    // xương (toạ độ lắp ráp đúng) + chỗ tản mát lúc kéo
    const P = [["skull", 150, 170, 84, "#fffaf0"], ["neck", 235, 172, 34, "#f6efdc"], ["ribs", 320, 170, 56, "#fffaf0"], ["flipper", 340, 238, 40, "#f6efdc"], ["hip", 420, 172, 34, "#fffaf0"], ["tail", 510, 178, 60, "#f6efdc"]];
    const bones = P.map(([n, X, Y, r, c], i) => ({ n, hx: X, hy: Y, r, c, x: X, y: Y, locked: true, placed: false }));
    const cells = new Set(); let ph = 0, prog = 0, brush = [-99, -99], total = 0;
    const need = new Set(); bones.forEach(b => { for (let a = -b.r; a <= b.r; a += 20) for (let c = -34; c <= 34; c += 20) need.add(Math.round((b.hx + a) / 20) + "," + Math.round((b.hy + c) / 20)); });
    function draw(b, X, Y, a) { x.globalAlpha = a || 1; x.fillStyle = b.c; x.strokeStyle = "#8b7a52"; x.lineWidth = 2;
      if (b.n === "skull") { x.beginPath(); x.moveTo(X - 70, Y + 2); x.quadraticCurveTo(X - 10, Y - 30, X + 32, Y - 22); x.quadraticCurveTo(X + 48, Y + 6, X + 30, Y + 26); x.quadraticCurveTo(X - 10, Y + 20, X - 70, Y + 2); x.fill(); x.stroke(); circ(x, X + 16, Y - 4, 8, "#3a2a10"); x.fillStyle = "#3a2a10"; for (let k = 0; k < 7; k++) x.fillRect(X - 56 + k * 9, Y + 2, 2, 6); }
      else if (b.n === "neck" || b.n === "hip") { for (let k = 0; k < 3; k++) { x.beginPath(); x.ellipse(X - 20 + k * 20, Y, 8, 17, 0, 0, 7); x.fill(); x.stroke(); } }
      else if (b.n === "ribs") { for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(X - 33 + k * 22, Y + 8, 7, 34, 0, 0, 7); x.fill(); x.stroke(); } }
      else if (b.n === "flipper") { x.beginPath(); x.moveTo(X - 30, Y - 14); x.quadraticCurveTo(X + 10, Y + 22, X + 36, Y + 26); x.quadraticCurveTo(X + 10, Y - 4, X - 30, Y - 14); x.fill(); x.stroke(); for (let k = 0; k < 4; k++) circ(x, X - 18 + k * 16, Y + 2 + k * 5, 5, "#fffaf0"); }
      else { for (let k = 0; k < 6; k++) { x.beginPath(); x.ellipse(X - 50 + k * 18, Y + k * 3 - 6, 7 - k * 0.6, 14 - k * 1.5, 0.2, 0, 7); x.fill(); x.stroke(); } x.beginPath(); x.moveTo(X + 52, Y + 8); x.lineTo(X + 78, Y - 20); x.lineTo(X + 78, Y + 38); x.closePath(); x.fill(); x.stroke(); }
      x.globalAlpha = 1; }
    L.loop((t) => {
      grad(x, "#8fd0ee", "#cfeaf5", 0, 120); x.fillStyle = "#7a7468"; x.fillRect(0, 80, W, 280); x.fillStyle = "#8d8576"; for (let i = 0; i < 30; i++) x.fillRect(rn(i) * W, 90 + rn(i + 2) * 260, 40 + rn(i + 3) * 60, 3);
      x.fillStyle = "#5f7f95"; x.fillRect(0, 0, W, 38); x.fillStyle = "rgba(255,255,255,.4)"; for (let i = 0; i < 8; i++) x.fillRect((i * 100 + t * 30) % W, 12 + (i % 2) * 8, 60, 3); T(x, "🌊 low tide · Lyme Regis, 1811", 140, 20, 12, "#eaf6fb");
      if (ph <= 1) { bones.forEach(b => draw(b, b.hx, b.hy)); x.drawImage(cov, 0, 0); if (ph === 0) { x.save(); x.translate(brush[0], brush[1]); x.rotate(-0.6); L.emoji(x, "🖌️", 0, 0, 40); x.restore(); T(x, Math.round(prog * 100) + "%", 600, 60, 16, "#fff"); } }
      else { x.fillStyle = "rgba(0,0,0,.28)"; x.fillRect(0, 80, W, 280); x.setLineDash([8, 6]); x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 2; bones.forEach(b => { x.strokeRect(b.hx - b.r, b.hy - 40, b.r * 2, 80); }); x.setLineDash([]); bones.forEach(b => { if (!b.placed) { draw(b, b.x, b.y); } else draw(b, b.hx, b.hy); }); if (ph === 3) { sparkle(x, t, 320, 120, 7); T(x, "ICHTHYOSAUR", 320, 300, 20, "#fffaf0"); } T(x, "sea dragon", 320, 62, 16, "#ffe9a8"); }
    });
    L.step(1, 4, "Look at the rock. What is inside? Guess!", "Nhìn vách đá. Bên trong có gì? Đoán xem!"); L.word("rock", "🪨", "đá"); L.word("tide", "🌊", "thủy triều");
    L.predict("Mary finds something in the rock. What is it?", "Mary tìm thấy gì trong đá?", [["Old bones.", true, "Let's brush the sand and see!"], ["A hot drink.", false, "Let's brush and see 🙂"], ["A new toy.", false, "Let's brush and see 🙂"]], () => {
      L.step(2, 4, "Brush the sand away. Find the bones.", "Quét cát đi để tìm xương."); L.word("brush", "🖌️", "cọ quét"); L.word("bones", "🦴", "xương");
      scrub(L, (X, Y, d) => { brush = [X, Y]; cx.globalCompositeOperation = "destination-out"; cx.beginPath(); cx.arc(X, Y, 26, 0, 7); cx.fill(); cx.globalCompositeOperation = "source-over"; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const k = Math.round((X + a * 18) / 20) + "," + Math.round((Y + c * 18) / 20); if (need.has(k)) cells.add(k); } prog = Math.min(1, cells.size / (need.size * 0.7));
        if (prog >= 1 && ph === 0) { ph = 1; L.fb("🦴 Bones!"); setTimeout(assemble, 800); } }); });
    function assemble() { ph = 2; x.globalAlpha = 1; L.step(3, 4, "Drag the bones to the dotted boxes. Make the skeleton.", "Kéo xương vào các ô nét đứt để ghép bộ xương."); L.word("skeleton", "💀", "bộ xương"); L.word("fossil", "🦴", "hoá thạch");
      bones.forEach((b, i) => { b.locked = false; b.x = 90 + i * 100; b.y = 322; });
      drag(L, () => bones, (b) => { if (Math.abs(b.x - b.hx) < 56 && Math.abs(b.y - b.hy) < 56) { b.placed = true; b.locked = true; L.fb("✅ " + bones.filter(o => o.placed).length + "/" + bones.length); if (bones.every(o => o.placed)) { ph = 3; L.fb("🎉 A sea dragon!"); setTimeout(() => { L.step(4, 4, "It is an ichthyosaur. It lived in the sea long ago.", "Đây là ngư long. Nó sống ở biển từ rất lâu rồi."); setTimeout(() => L.choose("What is a fossil?", "Hoá thạch là gì?", [["A very old animal turned into stone.", true, "Yes! Mary found a fossil."], ["A new toy.", false, "No 🙂 Think of the bones in the rock."], ["A kind of fish food.", false, "No 🙂"]], L.finish), 1800); }, 1500); } } else { L.fb("Try the dotted box that fits 🙂"); b.x = 90 + bones.indexOf(b) * 100; b.y = 322; } }); }
  };

  /* 📖 GUTENBERG (~1450): xếp chữ kim loại NGƯỢC → lăn mực → ép → chữ xuôi trên giấy → in nhiều bản. */
  LABS.gutenberg = function (L) {
    const { x } = L.stage({ title: "Print a page" });
    const WORD = "READ", slots = WORD.split("").map((c, i) => ({ c, x: 190 + i * 70, y: 150, filled: null }));
    const types = L.shuffle(WORD.split("").map((c, i) => ({ c, x: 0, y: 0, r: 32, home: [0, 0], placed: false }))); types.forEach((o, i) => { o.x = o.home[0] = 190 + i * 70; o.y = o.home[1] = 300; });
    let ph = 0, ink = 0, roller = { x: 120, y: 90 }, press = 0, paper = 0, copies = 0;
    const letter = (c, X, Y, mirror, col, bg) => { x.save(); x.translate(X, Y); if (mirror) x.scale(-1, 1); x.fillStyle = bg || "#9aa4ad"; x.fillRect(-28, -28, 56, 56); x.strokeStyle = "#6b747c"; x.lineWidth = 2; x.strokeRect(-28, -28, 56, 56); x.fillStyle = col || "#2b2f33"; x.font = "bold 44px Georgia, serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(c, 0, 3); x.restore(); };
    L.loop((t, dt) => {
      grad(x, "#d9c8a0", "#b99d6a"); x.fillStyle = "#6b4a2a"; x.fillRect(0, 240, W, 120); x.fillStyle = "#7b5a38"; x.fillRect(0, 240, W, 8);
      if (ph < 4) { x.fillStyle = "#4a3320"; L.rr(x, 160, 112, 300, 76, 8); x.fill(); slots.forEach(s => { x.strokeStyle = "rgba(255,233,168,.6)"; x.lineWidth = 2; x.setLineDash([5, 4]); x.strokeRect(s.x - 30, s.y - 30, 60, 60); x.setLineDash([]); if (s.filled) letter(s.c, s.x, s.y, true, ink > 0.6 ? "#111" : "#2b2f33", ink > 0 ? "#2b2f33" : "#9aa4ad"); });
        if (ph === 0) types.forEach(o => { if (!o.placed) letter(o.c, o.x, o.y, true); });
        if (ph === 1) { x.fillStyle = "#222"; L.rr(x, roller.x - 36, roller.y - 12, 72, 24, 12); x.fill(); x.fillStyle = "#555"; x.fillRect(roller.x - 4, roller.y - 36, 8, 26); bar(L, x, 200, 20, 240, 14, ink, "#212529"); T(x, "ink", 180, 27, 12, "#3a2a10", "right"); } }
      if (ph === 2 || ph === 3) { x.fillStyle = "#4a3320"; L.rr(x, 160, 150 + press * 30, 300, 40, 8); x.fill(); const py = 150 + press * 30; x.fillStyle = "#8d6e63"; x.fillRect(150, 60, 14, 190); x.fillRect(456, 60, 14, 190); x.fillRect(150, 60, 320, 18); x.fillStyle = "#c9a227"; x.fillRect(300, 78, 20, 40 + press * 30); x.fillStyle = "#bfa27a"; x.fillRect(190, py - 10 + 0, 240, 10);
        slots.forEach(s => letter(s.c, s.x, 205, true, "#111", "#2b2f33")); T(x, "↓ press ↓", 310, 40, 14, "#3a2a10"); if (ph === 2 && press > 0 && press < 1) press = Math.min(1, press + dt * 1.6); }
      if (ph >= 3) { const pp = Math.min(1, paper); x.fillStyle = "#fffdf5"; x.strokeStyle = "#cbbf9a"; x.lineWidth = 2; for (let k = Math.min(copies, 5); k >= 1; k--) { x.fillRect(470 + k * 8, 250 - k * 6, 130, 90); x.strokeRect(470 + k * 8, 250 - k * 6, 130, 90); } L.rr(x, 460, 250, 130, 90, 4); x.fill(); x.stroke(); T(x, "READ", 525, 295, 38 * pp, "#111"); x.font = "bold 40px Georgia"; T(x, "× " + copies, 580, 350, 22, "#3a2a10"); if (ph === 3 && paper < 1) paper = Math.min(1, paper + dt * 1.2); }
    });
    L.step(1, 4, "Look at the metal letters. They are backwards! Why?", "Nhìn chữ kim loại: chúng bị NGƯỢC! Vì sao?"); L.word("letter", "🔠", "chữ cái"); L.word("backwards", "↔️", "ngược");
    L.predict("Why are the metal letters backwards?", "Vì sao các chữ kim loại bị ngược?", [["The print will be the right way round.", true, "Let's find out!"], ["It is a mistake.", false, "Let's find out 🙂"], ["It is a funny game.", false, "Let's find out 🙂"]], () => {
      L.step(2, 4, "Put the letters in order: R - E - A - D.", "Xếp chữ theo thứ tự: R - E - A - D."); L.word("press", "🖨️", "máy ép / máy in"); L.word("ink", "🖋️", "mực");
      drag(L, () => types, (o) => { const s = slots.find(q => !q.filled && Math.abs(o.x - q.x) < 38 && Math.abs(o.y - q.y) < 38); if (s && s.c === o.c && slots.indexOf(s) === slots.findIndex(q => !q.filled)) { s.filled = o.c; o.placed = true; o.hidden = true; L.fb("✅ " + o.c); if (slots.every(q => q.filled)) { ph = 1; setTimeout(inkIt, 700); } } else { o.x = o.home[0]; o.y = o.home[1]; L.fb(s ? "Hmm, the order is R - E - A - D 🙂" : "Put it in the first empty box 🙂"); } }); });
    function inkIt() { L.step(3, 4, "Roll the ink over the letters. Drag the roller.", "Lăn mực lên các chữ: kéo con lăn qua lại."); scrub(L, (X, Y, d) => { roller.x = X; roller.y = Math.min(Math.max(Y, 60), 100); if (Y > 90 || Y < 70 || true) { if (X > 170 && X < 450) ink = Math.min(1, ink + d * 0.0016); } if (ink >= 1 && ph === 1) { ph = 2; L.btns([["⬇️ Pull the lever", (b) => { b.disabled = true; press = 0.01; setTimeout(() => { ph = 3; paper = 0.01; L.btns([]); show(); }, 1300); }, "ok"]]); L.fb("✅ Black ink!"); } }); }
    function show() { L.step(4, 4, "Look! The words are the right way round. Print more!", "Nhìn! Chữ đã xuôi. In thêm nào!"); L.fb("🎉 READ!"); setTimeout(() => L.btns([["🖨️ Print more", (b) => { copies++; if (copies >= 5) { b.disabled = true; setTimeout(() => L.choose("Many copies in a few minutes! What did the press do?", "Nhiều bản chỉ trong ít phút! Máy in đã làm gì?", [["It made books for everyone.", true, "Yes! More people could read."], ["It made books very slow.", false, "No, it was fast 🙂"], ["It made books for kings only.", false, "No, for everyone 🙂"]], L.finish), 700); } }, "ok"]]), 900); }
  };

  /* 🪶 DA VINCI: đọc chữ gương (kéo gương) → thử cánh đá / gỗ / lông+vải trên đồi → chim vỗ cánh rồi lượn → cánh phải nhẹ. */
  LABS.davinci = function (L) {
    const { x } = L.stage({ title: "Design wings that can glide" });
    let ph = 0, mx = 120, mat = null, g = null, tt = 0, tried = {};
    const MATS = { stone: ["🧱 Stone", 6, 0], wood: ["🪵 Wood", 3.2, 0.1], light: ["🪶 Feathers + paper", 0.5, 1] };
    L.loop((t, dt) => {
      if (ph <= 1) { grad(x, "#f4e6c4", "#e2c98d"); x.fillStyle = "#3a2a10"; for (let i = 0; i < 7; i++) x.fillRect(40, 60 + i * 38, 560, 1); x.save(); x.beginPath(); x.rect(mx - 70, 40, 140, 280); x.clip(); x.restore();
        const lines = ["I want to fly", "like a bird."]; lines.forEach((s, i) => { x.save(); x.translate(560, 110 + i * 70); x.scale(-1, 1); x.fillStyle = "#4a2f10"; x.font = "italic 44px Georgia, serif"; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(s, 0, 0); x.restore(); });
        x.save(); x.beginPath(); L.rr(x, mx - 70, 40, 140, 280, 12); x.clip(); x.fillStyle = "rgba(220,240,255,.88)"; x.fillRect(mx - 70, 40, 140, 280);
        lines.forEach((s, i) => { x.save(); x.translate(560, 110 + i * 70); x.scale(-1, 1); x.fillStyle = "#4a2f10"; x.font = "italic 44px Georgia, serif"; x.textAlign = "left"; x.textBaseline = "middle"; x.save(); x.translate(560 - mx * 0 , 0); x.restore(); x.restore(); });
        x.fillStyle = "#1c3d5a"; x.font = "italic 44px Georgia, serif"; x.textAlign = "left"; x.textBaseline = "middle"; const reflect = (s, rx, ry) => { x.save(); x.translate(2 * mx - 0, 0); x.scale(-1, 1); x.translate(0, 0); x.restore(); };
        lines.forEach((s, i) => { x.save(); x.translate(2 * mx, 0); x.scale(-1, 1); x.translate(0, 0); x.fillStyle = "#1c3d5a"; x.save(); x.translate(0, 0); x.restore(); x.restore(); }); x.restore();
        x.save(); x.beginPath(); L.rr(x, mx - 70, 40, 140, 280, 12); x.clip(); lines.forEach((s, i) => { x.save(); x.translate(2 * mx - 560, 0); x.scale(1, 1); x.restore(); }); x.restore();
        x.strokeStyle = "#8fa8bd"; x.lineWidth = 8; L.rr(x, mx - 70, 40, 140, 280, 12); x.stroke(); T(x, "🪞", mx, 340, 22); }
      else {
        grad(x, "#a8d8f0", "#e6f4fa"); x.fillStyle = "#6fae52"; x.beginPath(); x.moveTo(0, 360); x.lineTo(0, 120); x.quadraticCurveTo(160, 110, 300, 250); x.lineTo(640, 300); x.lineTo(640, 360); x.fill(); x.fillStyle = "#4f8f3a"; x.beginPath(); x.moveTo(0, 360); x.lineTo(0, 300); x.lineTo(640, 330); x.lineTo(640, 360); x.fill();
        if (ph === 2 && g) { tt += dt; const m = MATS[mat]; let gx = g.x, gy = g.y; if (m[2] === 0) { g.vy += 500 * dt; g.vx *= 0.99; } else { g.vy = Math.min(g.vy + 100 * dt, 26); g.vx = Math.min(g.vx + 60 * dt, 120); }
          g.x += g.vx * dt; g.y += g.vy * dt; g.tr.push([g.x, g.y]); const gnd = g.x < 160 ? 150 + g.x * 0.2 : 250 + (g.x - 300) * 0.04; if (g.y > Math.max(gnd, 120 + g.x * 0.6) && m[2] === 0 || g.y > 322 || g.x > 600) { g.done = true; }
          x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 2; x.setLineDash([4, 5]); x.beginPath(); g.tr.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); x.setLineDash([]);
          x.save(); x.translate(g.x, g.y); x.rotate(m[2] ? Math.atan2(g.vy, g.vx) : 1.2); x.fillStyle = m[2] ? "#fff" : "#8d6e63"; if (m[2]) { x.beginPath(); x.moveTo(-30, -2); x.quadraticCurveTo(0, -22, 30, -2); x.quadraticCurveTo(0, 6, -30, -2); x.fill(); x.fillStyle = "#c92a2a"; L.rr(x, -6, -2, 12, 10, 3); x.fill(); } else { L.rr(x, -26, -6, 52, 12, 4); x.fill(); } x.restore(); }
        else if (ph === 3) { const bx = 80 + ((t * 80) % 480), flap = (t % 4) < 2.2; const by = 120 - (flap ? Math.sin(t * 10) * 6 : 0) + ((t % 4) > 2.2 ? ((t % 4) - 2.2) * 14 : 0); x.save(); x.translate(bx, by); x.fillStyle = "#e9ecef"; x.beginPath(); const w = flap ? Math.sin(t * 10) * 26 : 8; x.moveTo(-34, 0); x.quadraticCurveTo(-14, -26 - w, 0, -4); x.quadraticCurveTo(14, -26 - w, 34, 0); x.quadraticCurveTo(0, 12, -34, 0); x.fill(); circ(x, 36, -2, 6, "#e9ecef"); x.restore(); T(x, flap ? "flap, flap!" : "glide…", bx, by + 40, 16, "#1864ab"); }
        if (ph === 2 || ph === 1) { x.fillStyle = "rgba(0,0,0,.25)"; L.rr(x, 14, 12, 200, 26, 12); x.fill(); T(x, mat ? MATS[mat][0] + " · weight " + MATS[mat][1] : "Pick a material", 114, 25, 12); } }
    });
    // chữ gương: vẽ lại đúng phần nhìn qua gương (chữ ngược → xuôi) bằng 2 lớp clip
    const baseLoop = null;
    L.step(1, 4, "Leonardo wrote backwards. Drag the mirror and read.", "Leonardo viết ngược. Kéo chiếc gương để đọc.");
    L.word("mirror", "🪞", "gương"); L.word("backwards", "↔️", "ngược");
    scrub(L, (X, Y, d) => { mx = Math.max(90, Math.min(520, X)); });
    setTimeout(function chk() { if (!L.alive() || ph !== 0) return; if (mx > 330 && mx < 480) { ph = 1; L.fb("✅ I can read it: “I want to fly like a bird.”"); setTimeout(wings, 1800); } else setTimeout(chk, 300); }, 1500);
    function wings() { ph = 1; L.step(2, 4, "Build wings. Which material is best? Guess!", "Làm cánh. Vật liệu nào tốt nhất? Đoán xem!"); L.word("wings", "🪽", "cánh"); L.word("light", "🪶", "nhẹ"); L.word("heavy", "🧱", "nặng");
      L.predict("Which wings can glide like a bird?", "Cánh nào lượn được như chim?", [["Light wings.", true, "Let's test them on the hill!"], ["Heavy wings.", false, "Let's test them!"]], () => { L.step(3, 4, "Choose a material. Then drop it from the hill.", "Chọn vật liệu rồi thả từ đồi."); pick(); }); }
    function pick() { ph = 1; mat = null; g = null; L.btns(Object.keys(MATS).map(k => [MATS[k][0], (b) => { mat = k; launch(); }, k === "light" ? "ok" : "alt"])); }
    function launch() { L.btns([]); ph = 2; tt = 0; g = { x: 150, y: 128, vx: mat === "light" ? 40 : 4, vy: 0, tr: [], done: false }; const ck = () => { if (!L.alive()) return; if (!g.done) return setTimeout(ck, 200);
        if (mat === "light") { L.fb("🎉 It glides far!"); setTimeout(birds, 1300); } else { L.fb("Too heavy! It falls fast 🙂 Try again."); setTimeout(pick, 1500); } }; setTimeout(ck, 600); }
    function birds() { ph = 3; L.step(4, 4, "Watch the bird. It flaps, then it glides.", "Xem con chim: nó vỗ cánh rồi lượn."); L.word("flap", "🦅", "vỗ cánh"); L.word("glide", "🕊️", "lượn");
      setTimeout(() => L.choose("What must our wings be?", "Cánh của chúng ta phải thế nào?", [["Light.", true, "Yes! Birds flap and glide. Our wings must be light."], ["Heavy.", false, "No, heavy things fall 🙂"], ["Made of stone.", false, "Stone is very heavy 🙂"]], L.finish), 4200); }
  };

  /* 📞 BELL: dây chùng vs dây căng – điện thoại lon; sóng rung chạy dọc dây căng, dây chùng không truyền. */
  LABS.bell = function (L) {
    const { x } = L.stage({ title: "Test the can phone" });
    let ph = 0, tight = 0, rx = 540, talk = null, heard = 0, sag = 1;
    const LX = 110, Y0 = 190;
    function stringY(px, t) { const u = (px - LX) / (rx - LX); return Y0 + sag * 70 * Math.sin(Math.PI * u) * (1 - tight) ; }
    L.loop((t, dt) => {
      grad(x, "#cfeaf7", "#eaf6fb"); x.fillStyle = "#7fb069"; x.fillRect(0, 290, W, 70); x.fillStyle = "rgba(255,255,255,.7)"; x.beginPath(); x.ellipse(120, 60, 50, 18, 0, 0, 7); x.ellipse(480, 80, 60, 20, 0, 0, 7); x.fill();
      sag = 1 - tight; const can = (X, c, face) => { x.fillStyle = c; L.rr(x, X - 28, 160, 56, 70, 8); x.fill(); x.fillStyle = "rgba(255,255,255,.35)"; x.fillRect(X - 22, 166, 8, 58); x.strokeStyle = "#555"; x.lineWidth = 2; x.strokeRect(X - 28, 160, 56, 70); T(x, face, X, 250, 26); };
      rx = 540 - (ph >= 2 ? 0 : 0); x.strokeStyle = "#7a5a2a"; x.lineWidth = 3; x.beginPath(); for (let px = LX; px <= rx; px += 6) { let y = stringY(px, t); if (talk !== null) { const dist = (px - LX); const front = talk * 260; const amp = tight > 0.9 ? 12 : 12 * Math.exp(-dist / 40); const env = Math.exp(-Math.pow((dist - front) / 60, 2)); y += Math.sin(dist * 0.35 - t * 40) * amp * (tight > 0.9 ? 1 : env * Math.exp(-dist / 30)) * (tight > 0.9 ? env : 1); } px === LX ? x.moveTo(px, y) : x.lineTo(px, y); } x.stroke();
      can(LX, "#ced4da", "🗣️"); can(rx, "#ced4da", heard > 0.5 ? "😲" : "👂");
      if (talk !== null) { talk += dt * 1.1; for (let i = 0; i < 3; i++) { x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 3; x.beginPath(); x.arc(LX - 6, 195, 14 + ((t * 40 + i * 14) % 40), -0.9, 0.9); x.stroke(); } if (talk > 1.2) { if (tight > 0.9) heard = Math.min(1, heard + dt * 2); if (talk > 2.0) talk = null; } }
      if (heard > 0.5 && talk === null) { T(x, "“Hello!” 🔊", rx - 10, 130, 20, "#1864ab"); for (let i = 0; i < 3; i++) { x.strokeStyle = "rgba(0,0,0,.4)"; x.lineWidth = 3; x.beginPath(); x.arc(rx + 10, 195, 18 + i * 10, -0.8, 0.8); x.stroke(); } }
      if (ph === 2) { T(x, "← drag the right can →", 450, 120, 14, "#1864ab"); }
    });
    L.step(1, 4, "Two cans, one string. The string is loose. Will it work?", "Hai lon, một sợi dây chùng. Có nghe được không?"); L.word("string", "🧵", "dây"); L.word("loose", "〰️", "chùng"); L.word("tight", "📏", "căng");
    L.predict("Talk into the can. Can your friend hear with a loose string?", "Nói vào lon. Dây chùng thì bạn nghe được không?", [["No, I can't hear.", true, "Let's test it!"], ["Yes, I can hear.", false, "Let's test it!"]], () => {
      L.step(2, 4, "Tap Talk. Watch the string.", "Bấm Talk. Quan sát sợi dây."); L.btns([["🗣️ Talk", (b) => { talk = 0; b.disabled = true; setTimeout(() => { L.fb("The string does not shake far. Silence… 🙉"); L.btns([]); setTimeout(pull, 1200); }, 2600); }, "ok"]]); });
    function pull() { ph = 2; L.step(3, 4, "Pull the string tight. Drag the right can.", "Kéo căng dây: kéo lon bên phải."); L.word("vibration", "📳", "rung động");
      let sx = 0; scrub(L, (X, Y, d, dx) => { if (dx > 0 || tight < 1) tight = Math.max(tight, Math.min(1, tight + Math.max(0, dx) * 0.006)); if (tight >= 0.99 && ph === 2) { tight = 1; ph = 3; L.fb("✅ Tight!"); setTimeout(() => { L.step(4, 4, "Talk again. Watch the string shake.", "Nói lần nữa. Xem sợi dây rung."); L.btns([["🗣️ Talk", (b) => { talk = 0; b.disabled = true; setTimeout(() => { L.btns([]); L.fb("The shake travels along the string. I can hear! 🙂"); setTimeout(() => L.choose("What carries the sound?", "Cái gì mang âm thanh đi?", [["A vibration along the string.", true, "Yes! Sound is a vibration."], ["Magic.", false, "No 🙂 A shake travels along the string."], ["The cans fly.", false, "No 🙂"]], L.finish), 1500); }, 2800); }, "ok"]]); }, 900); } }); }
  };

  /* 📷 NIÉPCE (1826): hộp tối có lỗ nhỏ → ảnh ngược; lỗ to → mờ; tấm kim loại + nắng 8 giờ → bức ảnh đầu tiên. */
  LABS.niepce = function (L) {
    const { x } = L.stage({ title: "The dark box" });
    let ph = 0, hole = 40, plate = { x: 110, y: 310, r: 36 }, placed = false, hrs = 0, adv = false;
    const tree = (X, Y, s, flip) => { x.save(); x.translate(X, Y); if (flip) x.scale(-1, -1); x.fillStyle = "#6d4c41"; x.fillRect(-6 * s, 0, 12 * s, 40 * s); x.fillStyle = "#2f9e44"; x.beginPath(); x.arc(0, -14 * s, 24 * s, 0, 7); x.arc(-16 * s, 0, 17 * s, 0, 7); x.arc(16 * s, 0, 17 * s, 0, 7); x.fill(); x.fillStyle = "#c92a2a"; circ(x, -8 * s, -8 * s, 3 * s, "#e03131"); x.restore(); };
    L.loop((t, dt) => {
      grad(x, "#9fd6f2", "#dff2fa", 0, 260); x.fillStyle = "#7fb069"; x.fillRect(0, 250, W, 110); L.emoji(x, "☀️", 60, 60, 44); tree(110, 180, 1.5, false);
      x.fillStyle = "#2a2a2a"; x.fillRect(250, 80, 360, 230); x.fillStyle = "#16181b"; x.fillRect(262, 92, 336, 206); x.fillStyle = "#3a3a3a"; const hh = Math.max(3, hole); x.fillStyle = "#9fd6f2"; x.fillRect(246, 190 - hh / 2, 8, hh); x.fillStyle = "#2a2a2a"; x.fillRect(246, 80, 8, 110 - hh / 2); x.fillRect(246, 190 + hh / 2, 8, 120 - hh / 2);
      const sharp = hole < 12, cx0 = 535, img = (blur) => { x.save(); x.beginPath(); x.rect(500, 100, 90, 190); x.clip(); x.globalAlpha = blur ? 0.18 : 0.95; if (blur) { for (let k = 0; k < 7; k++) tree(cx0 + Math.cos(k) * hole * 0.35, 190 + Math.sin(k) * hole * 0.35, 0.7, true); } else tree(cx0, 190, 0.7, true); x.restore(); };
      x.strokeStyle = "rgba(255,240,150,.4)"; x.lineWidth = 1.5; [[110, 140], [110, 175], [110, 215]].forEach(([a, b], i) => { x.beginPath(); x.moveTo(a + 30, b); x.lineTo(250, 190 + (hole > 12 ? (i - 1) * hole * 0.35 : 0)); const wx = 500, wy = 190 - (b - 175) * 1.2; x.lineTo(wx, wy); x.stroke(); });
      x.fillStyle = "#e9ecef"; x.fillRect(496, 96, 6, 198); if (ph <= 2) img(!sharp); if (ph === 1) { T(x, "hole", 232, 190 - hh / 2 - 12, 13, "#1864ab", "right"); T(x, sharp ? "🎯 sharp" : "🌫️ blurry", 540, 316, 16, "#fff"); }
      if (ph === 2 && !placed) { x.fillStyle = "#adb5bd"; L.rr(x, plate.x - 30, plate.y - 22, 60, 44, 6); x.fill(); T(x, "plate", plate.x, plate.y, 12, "#343a40"); x.setLineDash([6, 5]); x.strokeStyle = "#ffd43b"; x.strokeRect(500, 100, 90, 190); x.setLineDash([]); }
      if (ph >= 3) { const a = Math.min(1, hrs / 8); x.fillStyle = "#c9c3b0"; x.fillRect(500, 100, 90, 190); x.save(); x.beginPath(); x.rect(500, 100, 90, 190); x.clip(); x.globalAlpha = 0.9 * a; x.filter = "grayscale(1) contrast(1.2)"; tree(cx0, 190, 0.7, true); x.filter = "none"; x.restore(); const ang = hrs / 8 * 6.28; circ(x, 560, 50, 26, "#fff"); x.strokeStyle = "#212529"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 50); x.lineTo(560 + Math.sin(ang) * 20, 50 - Math.cos(ang) * 20); x.stroke(); T(x, Math.round(hrs) + " h", 560, 90, 14, "#fff"); if (hrs >= 8) sparkle(x, t, 545, 195, 5); L.fb(hrs >= 8 ? "" : ""); }
      if (adv && hrs < 8) { hrs = Math.min(8, hrs + dt * 3); if (hrs >= 8) { adv = false; ph = 4; setTimeout(done, 900); } }
    });
    L.step(1, 4, "Light goes through a tiny hole in the box. Guess the picture!", "Ánh sáng đi qua lỗ nhỏ vào hộp. Đoán hình ảnh nhé!"); L.word("light", "💡", "ánh sáng"); L.word("tiny hole", "🕳️", "lỗ nhỏ");
    L.predict("How will the tree look inside the box?", "Cái cây trong hộp trông thế nào?", [["Upside down.", true, "Look at the back wall!"], ["The same.", false, "Look at the back wall 🙂"]], () => { ph = 1; L.step(2, 4, "Make the hole tiny to get a sharp picture. Drag.", "Làm lỗ thật nhỏ để ảnh rõ nét. Kéo ngón tay."); L.word("upside down", "🙃", "lộn ngược"); L.word("sharp", "🎯", "rõ nét");
      scrub(L, (X, Y, d, dx, dy) => { hole = Math.max(3, Math.min(50, hole + dy * 0.5)); if (hole < 12 && ph === 1) { ph = 2; L.fb("✅ Sharp and upside down!"); setTimeout(plateStep, 1500); } }); L.btns([["⬆️ Bigger hole", () => { hole = Math.min(50, hole + 14); }, "alt"], ["⬇️ Smaller hole", () => { hole = Math.max(3, hole - 14); }, "ok"]]); });
    function plateStep() { L.btns([]); L.step(3, 4, "Drag the metal plate to the back of the box.", "Kéo tấm kim loại vào đáy hộp."); L.word("plate", "🔲", "tấm kim loại");
      drag(L, () => [plate], (p) => { if (Math.abs(p.x - 545) < 60 && Math.abs(p.y - 195) < 80) { placed = true; p.hidden = true; ph = 3; wait(); } else { p.x = 110; p.y = 310; L.fb("Put it at the back, in the yellow box 🙂"); } }); }
    function wait() { L.step(4, 4, "Wait for the sun. Tap to wait 8 hours.", "Chờ nắng. Bấm để chờ 8 giờ."); L.word("hours", "🕗", "giờ"); L.btns([["⏩ Wait 8 hours", (b) => { b.disabled = true; adv = true; }, "ok"]]); }
    function done() { L.btns([]); L.fb("📷 The first photograph in the world!"); setTimeout(() => L.choose("Why is the picture upside down?", "Vì sao hình bị lộn ngược?", [["Light goes in a straight line.", true, "Yes! The rays cross at the hole."], ["The tree is upside down.", false, "No 🙂 The light crosses at the hole."], ["The box is magic.", false, "No 🙂"]], L.finish), 1800); }
  };

  /* ☢️ RÖNTGEN (1895): kéo từng vật vào chùm tia: tay (thấy xương), sách, đồng xu, chìa khoá – màn huỳnh quang sáng, vật chặn thì tối. */
  LABS.rontgen = function (L) {
    const { x } = L.stage({ title: "X-ray test" });
    const objs = [{ k: "hand", e: "🖐️", x: 90, y: 300, r: 38, home: [90, 300] }, { k: "book", e: "📖", x: 230, y: 304, r: 38, home: [230, 304] }, { k: "coin", e: "🪙", x: 370, y: 304, r: 34, home: [370, 304] }, { k: "key", e: "🔑", x: 510, y: 304, r: 36, home: [510, 304] }];
    const tried = new Set(); let ph = 0, cur = null;
    const inBeam = o => o.x > 150 && o.x < 400 && o.y > 80 && o.y < 260;
    L.loop((t, dt) => {
      grad(x, "#06080d", "#10141c"); x.fillStyle = "#1a1f2a"; x.fillRect(0, 280, W, 80);
      x.fillStyle = "#3a3f4a"; L.rr(x, 30, 130, 80, 70, 10); x.fill(); x.fillStyle = "#8b93a1"; L.rr(x, 98, 150, 32, 30, 6); x.fill(); circ(x, 70, 165, 14 + 2 * Math.sin(t * 12), "#74f0a7"); T(x, "tube", 70, 112, 12, "#9aa4b2");
      const bg = x.createLinearGradient(130, 0, 450, 0); bg.addColorStop(0, "rgba(116,240,167,.35)"); bg.addColorStop(1, "rgba(116,240,167,.12)"); x.fillStyle = bg; x.beginPath(); x.moveTo(130, 160); x.lineTo(450, 70); x.lineTo(450, 270); x.lineTo(130, 170); x.fill();
      const sg = x.createLinearGradient(0, 0, 0, 1); x.fillStyle = "#0b3a22"; L.rr(x, 450, 50, 170, 240, 10); x.fill(); x.fillStyle = "rgba(70,255,150,.55)"; L.rr(x, 458, 58, 154, 224, 8); x.fill(); T(x, "screen", 535, 300, 12, "#9aa4b2");
      objs.forEach(o => { if (o.drag && inBeam(o)) { const sx = 535 + (o.x - 275) * 0.8, sy = 170 + (o.y - 165) * 0.9; x.save(); x.beginPath(); L.rr(x, 458, 58, 154, 224, 8); x.clip();
        if (o.k === "hand") { x.fillStyle = "rgba(0,60,30,.38)"; x.beginPath(); x.ellipse(sx, sy + 20, 52, 66, 0, 0, 7); x.fill(); for (let k = 0; k < 5; k++) { L.rr(x, sx - 52 + k * 24, sy - 100 + (k === 0 ? 40 : k === 2 ? -12 : 0), 18, 80, 8); x.fill(); } x.fillStyle = "rgba(0,25,12,.95)"; for (let k = 0; k < 5; k++) { const top = sy - 96 + (k === 0 ? 40 : k === 2 ? -12 : 0); for (let j = 0; j < 3; j++) L.rr(x, sx - 47 + k * 24, top + j * 24, 8, 18, 4), x.fill(); } L.rr(x, sx - 20, sy + 4, 40, 70, 8); x.fill(); circ(x, sx + 36, sy + 30, 5, "rgba(0,25,12,.95)"); }
        else if (o.k === "book") { x.fillStyle = "rgba(0,70,35,.35)"; x.fillRect(sx - 44, sy - 30, 88, 60); x.fillStyle = "rgba(0,40,20,.35)"; x.fillRect(sx - 2, sy - 30, 4, 60); }
        else if (o.k === "coin") { circ(x, sx, sy, 30, "rgba(0,18,9,.97)"); x.strokeStyle = "rgba(70,255,150,.5)"; x.lineWidth = 3; x.beginPath(); x.arc(sx, sy, 20, 0, 7); x.stroke(); }
        else { x.fillStyle = "rgba(0,18,9,.97)"; x.beginPath(); x.arc(sx - 26, sy, 16, 0, 7); x.fill(); x.fillRect(sx - 14, sy - 5, 56, 10); x.fillRect(sx + 26, sy, 8, 18); x.fillRect(sx + 14, sy, 8, 14); x.fillStyle = "rgba(70,255,150,.6)"; x.beginPath(); x.arc(sx - 26, sy, 6, 0, 7); x.fill(); } x.restore(); } });
      objs.forEach(o => { if (!o.hidden) { x.globalAlpha = inBeam(o) ? 0.82 : 1; L.emoji(x, o.e, o.x, o.y, o.k === "hand" ? 64 : 54); x.globalAlpha = 1; } if (tried.has(o.k)) T(x, "✅", o.home[0], 262, 16); });
      T(x, "Tried: " + tried.size + "/4", 580, 26, 14, "#9aa4b2");
    });
    L.step(1, 4, "Dark room. An X-ray tube makes a green light on the screen.", "Phòng tối. Ống tia X làm màn hình sáng màu xanh."); L.word("X-ray", "☢️", "tia X"); L.word("screen", "🖥️", "màn hình");
    L.predict("What will an X-ray show inside your hand?", "Tia X sẽ cho thấy gì bên trong bàn tay?", [["The bones.", true, "Let's look!"], ["Nothing at all.", false, "Let's look 🙂"], ["The food you ate.", false, "Let's look 🙂"]], () => { L.step(2, 4, "Drag each thing into the rays. Try all four.", "Kéo từng vật vào chùm tia. Thử cả bốn."); L.word("bone", "🦴", "xương"); L.word("coin", "🪙", "đồng xu"); L.word("key", "🔑", "chìa khoá");
      drag(L, () => objs, (o) => { if (inBeam(o)) { if (!tried.has(o.k)) { tried.add(o.k); L.fb({ hand: "🦴 Bones are dark: the rays stop at the bones!", book: "📖 The book is pale: the rays go through paper.", coin: "🪙 The coin is dark: metal stops the rays.", key: "🔑 The key is dark: metal stops the rays." }[o.k]); L.speak({ hand: "Bones are dark.", book: "The book is pale.", coin: "The coin is dark.", key: "The key is dark." }[o.k]); }
          if (tried.size === 4 && ph === 0) { ph = 1; setTimeout(sum, 2400); } } o.x = o.home[0]; o.y = o.home[1]; }); });
    function sum() { L.step(3, 4, "Thin things go through. Bone and metal stop the rays.", "Vật mỏng thì tia đi xuyên. Xương và kim loại chặn tia."); L.fb("⚠️ Real X-rays are for doctors. Ask an adult."); setTimeout(() => L.step(4, 4, "Look at the hand again. What do you see?", "Nhìn lại bàn tay. Bạn thấy gì?"), 1800);
      setTimeout(() => L.choose("What do X-rays go through?", "Tia X đi xuyên qua cái gì?", [["Skin, but not bones.", true, "Yes! That is why doctors can see bones."], ["Bones, but not skin.", false, "No 🙂 The bones were dark."], ["Metal and bones.", false, "No 🙂 Metal and bones stop the rays."]], L.finish), 3800); }
  };

  /* 🔬 LEEUWENHOEK (~1670, Delft): nung chảy thuỷ tinh → hạt kính tí hon → soi giọt nước giếng (chỉnh nét) → đếm sinh vật bé xíu. */
  LABS.leeuwenhoek = function (L) {
    const { x } = L.stage({ title: "Make a lens and look at water" });
    let ph = 0, heat = 0, holding = false, bead = 0, focus = 0.1, target = 0.65, found = 0, wg = []; const sw = Array.from({ length: 9 }, (_, i) => ({ x: 280 + rn(i) * 140, y: 100 + rn(i + 5) * 160, a: rn(i + 3) * 6.28, got: false, s: 0.4 + rn(i + 8) * 0.6 }));
    L.loop((t, dt) => {
      if (ph === 0 || ph === 1) { grad(x, "#2a1c14", "#4a3020"); x.fillStyle = "#6b4a2a"; x.fillRect(0, 280, W, 80); const fx = 300, fy = 260, fl = 40 + 8 * Math.sin(t * 14); x.fillStyle = "#555"; x.fillRect(fx - 24, 262, 48, 20); const g2 = x.createRadialGradient(fx, fy, 4, fx, fy - 20, fl + 20); g2.addColorStop(0, "#fff7a0"); g2.addColorStop(0.5, "#ff9f1c"); g2.addColorStop(1, "rgba(255,80,0,0)"); x.fillStyle = g2; x.beginPath(); x.ellipse(fx, fy - 20, 22, fl, 0, 0, 7); x.fill();
        const gx = rodX, gy = rodY; x.strokeStyle = heat > 0.5 ? "#ffb347" : "#bfe9f5"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(gx - 160, gy - 8); x.lineTo(gx, gy); x.stroke(); if (heat > 0.5) { circ(x, gx + 3, gy, 7 + bead * 8, "#ffcf7a"); } if (bead >= 1) { circ(x, gx + 3, gy, 15, "rgba(200,240,255,.9)"); circ(x, gx - 2, gy - 4, 4, "#fff"); sparkle(x, t, gx, gy - 20, 4); }
        T(x, "heat " + Math.round(heat * 100) + "%", 90, 30, 14); bar(L, x, 150, 18, 200, 14, heat, "#ff922b"); T(x, "⚠️ Ask an adult for fire!", 480, 28, 13, "#ffd43b");
        if (holding && ph === 0 && Math.abs(rodX - 300) < 70 && Math.abs(rodY - 250) < 60) { heat = Math.min(1, heat + dt * 0.4); if (heat >= 1) { bead = Math.min(1, bead + dt * 0.8); if (bead >= 1 && ph === 0) { ph = 1; setTimeout(look, 1100); } } } else if (!holding) heat = Math.max(0, heat - dt * 0.3); }
      else { grad(x, "#1c2a38", "#2d4258"); x.fillStyle = "#0b1118"; x.beginPath(); x.arc(320, 180, 150, 0, 7); x.fill(); const blur = Math.abs(focus - target) * 36; x.save(); x.beginPath(); x.arc(320, 180, 146, 0, 7); x.clip(); const wgd = x.createRadialGradient(320, 180, 10, 320, 180, 146); wgd.addColorStop(0, "#c9e6d6"); wgd.addColorStop(1, "#7fb69c"); x.fillStyle = wgd; x.fillRect(170, 30, 300, 300);
        if (ph === 2) { x.filter = "blur(" + blur.toFixed(1) + "px)"; } else x.filter = "none"; sw.forEach(s => { if (ph === 2 || true) { s.a += (rn(Math.floor(t * 1.5 + s.s * 9)) - 0.5) * dt * 4; s.x += Math.cos(s.a) * dt * 30 * s.s; s.y += Math.sin(s.a) * dt * 30 * s.s; if (s.x < 190 || s.x > 450) s.a += 3; if (s.y < 50 || s.y > 310) s.a += 3; s.x = Math.max(185, Math.min(455, s.x)); s.y = Math.max(45, Math.min(315, s.y));
          x.save(); x.translate(s.x, s.y); x.rotate(s.a); x.fillStyle = s.got ? "rgba(255,212,59,.95)" : "rgba(70,120,70,.9)"; x.beginPath(); x.ellipse(0, 0, 13 * (0.6 + s.s * 0.5), 6, 0, 0, 7); x.fill(); x.strokeStyle = x.fillStyle; x.lineWidth = 1.5; for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(k * 4, 5); x.lineTo(k * 4 + Math.sin(t * 16 + k) * 3, 10); x.stroke(); } x.restore(); } }); x.filter = "none"; x.restore();
        x.strokeStyle = "#c9a227"; x.lineWidth = 8; x.beginPath(); x.arc(320, 180, 150, 0, 7); x.stroke();
        if (ph === 2) { x.fillStyle = "#2c365f"; L.rr(x, 80, 338, 480, 14, 7); x.fill(); const kx = 80 + focus * 480; x.fillStyle = "#ffd43b"; circ(x, kx, 345, 15, "#ffd43b"); T(x, "focus", kx, 345, 10, "#2a1a00"); }
        if (ph >= 3) { T(x, "🐛 " + found + " / " + sw.length, 580, 24, 16); } }
    });
    let rodX = 230, rodY = 150;
    L.step(1, 4, "Heat the glass in the flame. Hold it there.", "Hơ thanh thuỷ tinh trong ngọn lửa. Giữ yên ở đó."); L.word("glass", "🪟", "thuỷ tinh"); L.word("lens", "🔍", "thấu kính");
    L.pointer({ down(X, Y) { if (ph === 0) { holding = true; rodX = X; rodY = Y; } }, move(X, Y, h) { if (ph === 0 && holding) { rodX = Math.max(160, Math.min(560, X)); rodY = Math.max(80, Math.min(300, Y)); } }, up() { holding = false; } });
    function look() { ph = 2; L.step(2, 4, "Now look at a drop of well water. Turn the focus.", "Giờ soi giọt nước giếng. Chỉnh cho nét."); L.word("focus", "🎯", "chỉnh nét"); L.word("well water", "💧", "nước giếng");
      L.predict("Can you see tiny living things with only your eyes?", "Chỉ bằng mắt thường, bạn thấy sinh vật tí hon không?", [["No, I can't.", true, "Let's use the lens!"], ["Yes, I can.", false, "Let's use the lens 🙂"]], () => { let held = false; L.pointer({ down(X, Y) { held = true; sl(X); }, move(X, Y) { if (held) sl(X); }, up() { held = false; } });
        function sl(X) { focus = Math.max(0, Math.min(1, (X - 80) / 480)); if (Math.abs(focus - target) < 0.04 && ph === 2) { focus = target; ph = 3; L.fb("✅ Sharp! Tiny animals!"); setTimeout(count, 1200); } } }); }
    function count() { L.step(3, 4, "Tap each tiny animal that swims. Count them!", "Chạm từng con vật nhỏ đang bơi. Hãy đếm!"); L.word("tiny", "🔹", "tí hon"); L.word("swim", "🏊", "bơi"); L.word("microscope", "🔬", "kính hiển vi");
      L.pointer({ down(X, Y) { const s = sw.find(o => !o.got && Math.hypot(o.x - X, o.y - Y) < 30); if (s) { s.got = true; found++; L.speak(String(found)); if (found === sw.length) setTimeout(() => { L.step(4, 4, "So many! They are in only one drop.", "Nhiều quá! Chỉ trong một giọt."); setTimeout(() => L.choose("Where are tiny living things?", "Sinh vật tí hon có ở đâu?", [["Everywhere.", true, "Yes! Tiny living things are everywhere."], ["Only in the sea.", false, "No 🙂 There were many in one drop of well water."], ["Nowhere.", false, "No 🙂 We counted them!"]], L.finish), 1500); }, 700); } } }); }
  };

  /* 🥛 PASTEUR (1860s): 2 chai sữa; đun chai A tới ~72 °C (giữ trong vùng, quá nóng thì trào), làm nguội; tua 3 ngày: chai không đun chua, chai đun còn tươi. */
  LABS.pasteur = function (L) {
    const { x } = L.stage({ title: "Make the milk safe" });
    let ph = 0, temp = 20, flame = 0, keep = 0, boil = 0, cool = 0, day = 0, adv = false, aT = 20, ice = false, germs = [];
    const germsB = Array.from({ length: 60 }, (_, i) => ({ x: 468 + rn(i) * 56, y: 120 + rn(i + 3) * 120, show: i }));
    const bottle = (X, label, milk, sour, germN) => { x.fillStyle = "rgba(200,230,245,.5)"; L.rr(x, X - 38, 110, 76, 150, 14); x.fill(); x.fillRect(X - 14, 76, 28, 40); x.strokeStyle = "rgba(255,255,255,.8)"; x.lineWidth = 3; L.rr(x, X - 38, 110, 76, 150, 14); x.stroke(); x.fillStyle = sour ? "#e0d089" : "#fffdf6"; L.rr(x, X - 34, 150, 68, 106, 10); x.fill(); x.fillStyle = "#c92a2a"; x.fillRect(X - 17, 70, 34, 10); T(x, label, X, 285, 18, "#fff");
      for (let i = 0; i < germN; i++) { const g = germsB[i]; x.fillStyle = "rgba(60,140,40,.9)"; x.beginPath(); x.arc(X - 28 + (g.x - 468) * 1.05, 154 + (g.y - 120) * 0.88, 3, 0, 7); x.fill(); } };
    L.loop((t, dt) => {
      grad(x, "#d6e4ee", "#b0c8d8"); x.fillStyle = "#6b7a86"; x.fillRect(0, 300, W, 60);
      if (ph <= 3) { bottle(150, "A", 1, false, 0); bottle(500, "B", 1, false, 0); x.fillStyle = "#e9ecef"; L.rr(x, 220, 295, 180, 14, 7); x.fill();
        if (ph >= 2) { const f = flame; x.fillStyle = "#4a4a4a"; L.rr(x, 90, 266, 120, 18, 6); x.fill(); const g2 = x.createRadialGradient(150, 262, 3, 150, 250 - f * 36, 20 + f * 30); g2.addColorStop(0, "#fff7a0"); g2.addColorStop(0.5, "#ff9f1c"); g2.addColorStop(1, "rgba(255,80,0,0)"); if (f > 0.02) { x.fillStyle = g2; x.beginPath(); x.ellipse(150, 252 - f * 14, 14 + f * 20, 14 + f * 44, 0, 0, 7); x.fill(); }
          if (temp > 85) { for (let i = 0; i < 10; i++) { x.fillStyle = "#fff"; x.beginPath(); x.arc(122 + ((t * 80 + i * 17) % 56), 100 - ((t * 120 + i * 30) % 40), 6 + (i % 3), 0, 7); x.fill(); } T(x, "💥 Too hot!", 150, 54, 16, "#e03131"); } }
        const tx = 320; x.fillStyle = "#fff"; L.rr(x, tx - 14, 50, 28, 210, 14); x.fill(); x.strokeStyle = "#868e96"; x.lineWidth = 2; L.rr(x, tx - 14, 50, 28, 210, 14); x.stroke(); const th = (temp - 0) / 100 * 180; x.fillStyle = temp > 85 ? "#e03131" : temp >= 70 ? "#51cf66" : "#4dabf7"; x.fillRect(tx - 5, 250 - th, 10, th); circ(x, tx, 258, 12, temp > 85 ? "#e03131" : "#339af0"); x.fillStyle = "rgba(81,207,102,.25)"; x.fillRect(tx - 14, 250 - 74 / 100 * 180, 28, 4 / 100 * 180 + 10 * 0 + (74 - 70) / 100 * 180 - 4 / 100 * 180 + (4 / 100 * 180)); x.strokeStyle = "#2f9e44"; x.lineWidth = 2; [70, 74].forEach(v => { x.beginPath(); x.moveTo(tx + 14, 250 - v * 1.8); x.lineTo(tx + 34, 250 - v * 1.8); x.stroke(); }); T(x, Math.round(temp) + "°C", tx, 30, 20); T(x, "72°C", tx + 54, 250 - 72 * 1.8, 12, "#2f9e44");
        if (ph === 2 || ph === 3) bar(L, x, 220, 330, 200, 12, keep, "#51cf66");
        if (ph >= 2 && ph < 4) { const dt2 = dt; if (ph === 2) { temp += (20 + flame * 85 - temp) * dt * 0.9; if (temp > 85) { boil += dt; if (boil > 0.8) { boil = 0; flame = 0; L.fb("Too hot! The milk boils over. Lower the flame 🙂"); } } else boil = 0; if (temp >= 70 && temp <= 76) { keep = Math.min(1, keep + dt * 0.35); if (keep >= 1) { ph = 3; flame = 0; L.fb("✅ 72 °C! The germs die."); setTimeout(coolStep, 900); } } else keep = Math.max(0, keep - dt * 0.15); } if (ph === 3 && ice) { temp += (20 - temp) * dt * 1.6; if (temp < 24) { temp = 22; ph = 4; setTimeout(wait, 700); } } } }
      else { bottle(160, "A heated", 1, false, 3); bottle(480, "B not heated", 1, day > 1.5, Math.min(60, Math.floor(day * 20))); T(x, "Day " + Math.floor(day) + " / 3", 320, 30, 24); x.fillStyle = "#fff"; x.fillRect(280, 60, 80, 8); bar(L, x, 240, 62, 160, 10, day / 3, "#4dabf7"); if (day >= 3) { T(x, "😋 fresh", 160, 320, 20, "#2f9e44"); T(x, "🤢 sour", 480, 320, 20, "#e8590c"); }
        if (adv) { day = Math.min(3, day + dt * 1.1); if (day >= 3) { adv = false; setTimeout(end, 1000); } } }
    });
    L.step(1, 5, "Two bottles of fresh milk. We heat only bottle A.", "Hai chai sữa tươi. Chỉ đun chai A."); L.word("milk", "🥛", "sữa"); L.word("germs", "🦠", "vi trùng"); L.word("fresh", "🌿", "tươi");
    L.predict("After three days, which milk stays fresh?", "Sau ba ngày, chai nào còn tươi?", [["Bottle A (heated).", true, "Let's see after three days!"], ["Bottle B (not heated).", false, "Let's see after three days 🙂"]], () => { ph = 2; L.step(2, 5, "Heat bottle A to 72°C. Drag the flame. Keep it green.", "Đun chai A tới 72°C. Kéo ngọn lửa, giữ ở vùng xanh."); L.word("thermometer", "🌡️", "nhiệt kế"); L.word("heat", "🔥", "nhiệt / đun nóng"); L.fb("⚠️ Ask an adult when you use fire.");
      let held = false; const set = (X, Y) => { flame = Math.max(0, Math.min(1, 1 - (Y - 60) / 220)); };
      L.pointer({ down(X, Y) { held = true; set(X, Y); }, move(X, Y) { if (held) set(X, Y); }, up() { held = false; } }); L.btns([["🔥 Higher", () => { flame = Math.min(1, flame + 0.1); }, "ok"], ["💧 Lower", () => { flame = Math.max(0, flame - 0.1); }, "alt"]]); });
    function coolStep() { L.step(3, 5, "Cool the milk. Put the bottle in ice.", "Làm nguội sữa. Cho chai vào đá."); L.word("cool", "🧊", "làm nguội"); L.btns([["🧊 Cool in ice", (b) => { ice = true; b.disabled = true; }, "ok"]]); }
    function wait() { L.btns([]); L.step(4, 5, "Wait three days. Tap to fast-forward.", "Chờ ba ngày. Bấm để tua nhanh."); L.word("sour", "🤢", "chua"); L.btns([["⏩ Wait 3 days", (b) => { b.disabled = true; adv = true; ph = 4; }, "ok"]]); }
    function end() { L.btns([]); L.step(5, 5, "A is fresh. B is sour. Why?", "A còn tươi. B chua. Vì sao?"); setTimeout(() => L.choose("Why does bottle A stay fresh?", "Vì sao chai A còn tươi?", [["Heat kills germs.", true, "Yes! Heat kills germs, so the milk stays fresh."], ["The bottle is lucky.", false, "No 🙂 Think about the heat."], ["Milk likes fire.", false, "No 🙂 Heat killed the germs."]], L.finish), 1200); }
  };
})();
