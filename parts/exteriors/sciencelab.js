/* EnglishVerse – ngoại thất SCIENCE LAB (CITY id "lab", 30/11). Mỗi nơi 1 file (xem docs/TEAM.md).
   Toà nhà nghiên cứu hiện đại 20 × 14 m cao 7 m: tấm ốp trắng + kính xanh ngọc, dải cửa sổ lớn (thấy bàn thí nghiệm sáng đèn, bình màu, kính hiển vi),
   sảnh kính nhô ra phía trước có CỬA KÍNH TRƯỢT (hé mở) dưới mái che xanh ngọc, biển "SCIENCE LAB" + biểu tượng nguyên tử,
   mái phẳng: ống thông gió, ống khói hút khí độc, chảo vệ tinh nhỏ, dàn pin mặt trời, máy lạnh, cột nguyên tử 3 vòng. Mặt tiền quay +z. */
EXTERIORS_EXTRA["sciencelab"] = function (g, P) {
  const W = 20, D = 14, H = 7, BW = 8, BD = 2.6, BH = 5.2, ppm = 24;
  const TEAL = 0x0b7285, CY = 0x15aabf, WHITE = 0xf1f3f5, GREY = 0xced4da, DARK = 0x495057;
  const atom = (x, cx, cy, r, col, lw) => {   // biểu tượng nguyên tử: nhân + 3 quỹ đạo elip + electron
    x.strokeStyle = col; x.lineWidth = lw || r * 0.1; x.fillStyle = col;
    for (let k = 0; k < 3; k++) { x.save(); x.translate(cx, cy); x.rotate(k * Math.PI / 3); x.beginPath(); x.ellipse(0, 0, r, r * 0.38, 0, 0, 7); x.stroke(); x.beginPath(); x.arc(r * 0.92, 0, r * 0.1, 0, 7); x.fill(); x.restore(); }
    x.beginPath(); x.arc(cx, cy, r * 0.17, 0, 7); x.fill();
  };
  const room = (x, X, Y, w, h) => {   // cảnh trong phòng nhìn qua kính: tường sáng, đèn dải, bàn thí nghiệm, bình màu, kính hiển vi
    const gr = x.createLinearGradient(0, Y, 0, Y + h); gr.addColorStop(0, "#f4fcff"); gr.addColorStop(1, "#c5ecf5"); x.fillStyle = gr; x.fillRect(X, Y, w, h);
    x.fillStyle = "#fffbe6"; x.fillRect(X + 0.2, Y + 0.12, w - 0.4, 0.1);   // đèn trần
    x.fillStyle = "#e9ecef"; x.fillRect(X, Y + h * 0.3, w, 0.08); [0.5, 1.9, 3.3].forEach(o => { if (o < w - 0.5) { ["#ff6b6b", "#51cf66", "#339af0"].forEach((c, i) => { x.fillStyle = c; x.fillRect(X + o + i * 0.16, Y + h * 0.3 - 0.26, 0.1, 0.26); }); } });   // kệ có chai
    x.fillStyle = "#343a40"; x.fillRect(X, Y + h * 0.66, w, 0.14); x.fillStyle = "#f8f9fa"; x.fillRect(X, Y + h * 0.66 + 0.14, w, h * 0.34);   // bàn thí nghiệm
    const fl = (fx, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(fx, Y + h * 0.66 - 0.5); x.lineTo(fx - 0.2, Y + h * 0.66); x.lineTo(fx + 0.2, Y + h * 0.66); x.fill(); x.fillStyle = "#adb5bd"; x.fillRect(fx - 0.04, Y + h * 0.66 - 0.66, 0.08, 0.2); };
    fl(X + 0.9, "#ff8787"); fl(X + 1.4, "#69db7c"); fl(X + w - 1.2, "#74c0fc"); fl(X + w - 0.7, "#ffd43b");
    x.fillStyle = "#495057"; x.fillRect(X + w / 2 - 0.25, Y + h * 0.66 - 0.5, 0.5, 0.5); x.fillRect(X + w / 2 - 0.08, Y + h * 0.66 - 0.75, 0.16, 0.3);   // kính hiển vi
  };
  const glassWin = (x, X, Y, w, h, cols) => {   // khung kính xanh ngọc có thanh dọc
    x.fillStyle = "#0b7285"; x.fillRect(X - 0.12, Y - 0.12, w + 0.24, h + 0.24); room(x, X, Y, w, h);
    x.strokeStyle = "#0b7285"; x.lineWidth = 0.1; for (let i = 1; i < cols; i++) { x.beginPath(); x.moveTo(X + w * i / cols, Y); x.lineTo(X + w * i / cols, Y + h); x.stroke(); }
    x.fillStyle = "rgba(255,255,255,.28)"; x.beginPath(); x.moveTo(X + w * 0.15, Y + h); x.lineTo(X + w * 0.45, Y); x.lineTo(X + w * 0.6, Y); x.lineTo(X + w * 0.3, Y + h); x.fill();   // vệt phản chiếu
  };
  const panels = (x, w, h) => { x.fillStyle = "#f1f3f5"; x.fillRect(0, 0, w, h); x.fillStyle = "#dee2e6"; for (let X = 2.5; X < w; X += 2.5) x.fillRect(X, 0, 0.04, h); for (let Y = 1.75; Y < h; Y += 1.75) x.fillRect(0, Y, w, 0.04);
    x.fillStyle = "#0b7285"; x.fillRect(0, h - 0.85, w, 0.85); x.fillStyle = "#15aabf"; x.fillRect(0, h - 0.95, w, 0.1); x.fillStyle = "#0b7285"; x.fillRect(0, 0, w, 0.55); x.fillStyle = "#15aabf"; x.fillRect(0, 0.55, w, 0.08); };
  // ---- THÂN NHÀ ----
  lb(g, W, H, D, WHITE, 0, H / 2, 0);
  const facade = skin(W, H, ppm, (x, w, h) => { panels(x, w, h);
    x.fillStyle = "#0b7285"; x.fillRect(0, 0.9, w, 0.5); for (let X = 0.4; X < w - 0.5; X += 1.3) { x.fillStyle = "#e3fafc"; x.fillRect(X, 0.98, 1.0, 0.34); }   // dải kính cao (clerestory)
    glassWin(x, 0.9, 1.85, 5.2, 3.2, 4); glassWin(x, w - 6.1, 1.85, 5.2, 3.2, 4);
    atom(x, 2.4, 6.3, 0.4, "#ffffff", 0.05); atom(x, w - 2.4, 6.3, 0.4, "#ffffff", 0.05); });
  face(g, facade, W, H, 0, H / 2, D / 2 + 0.02);
  const side = skin(D, H, ppm, (x, w, h) => { panels(x, w, h); x.fillStyle = "#0b7285"; x.fillRect(0, 0.9, w, 0.5); for (let X = 0.4; X < w - 0.5; X += 1.3) { x.fillStyle = "#e3fafc"; x.fillRect(X, 0.98, 1.0, 0.34); }
    glassWin(x, 1.2, 1.85, 4.4, 3.2, 3); glassWin(x, w - 5.6, 1.85, 4.4, 3.2, 3); });
  face(g, side, D, H, W / 2 + 0.02, H / 2, 0, Math.PI / 2); face(g, side, D, H, -W / 2 - 0.02, H / 2, 0, -Math.PI / 2);
  const back = skin(W, H, 12, (x, w, h) => { panels(x, w, h); for (let X = 1.5; X < w - 3; X += 5.2) glassWin(x, X, 1.85, 3.6, 3.2, 3); });
  face(g, back, W, H, 0, H / 2, -D / 2 - 0.02, Math.PI);
  lb(g, W + 0.5, 0.35, D + 0.5, TEAL, 0, H + 0.1, 0);   // gờ mái xanh ngọc
  lb(g, W + 0.5, 0.08, D + 0.5, CY, 0, H + 0.3, 0);
  // ---- SẢNH KÍNH + CỬA KÍNH TRƯỢT + MÁI CHE ----
  lb(g, BW, BH, BD, WHITE, 0, BH / 2, D / 2 + BD / 2);
  const bay = skin(BW, BH, 30, (x, w, h) => {
    x.fillStyle = "#0b7285"; x.fillRect(0, 0, w, h); x.fillStyle = "#15aabf"; x.fillRect(0, h - 0.25, w, 0.25);
    const gr = x.createLinearGradient(0, 0.5, 0, h); gr.addColorStop(0, "#d3f2fb"); gr.addColorStop(1, "#8fd8ea"); x.fillStyle = gr; x.fillRect(0.3, 0.5, w - 0.6, h - 0.75);
    room(x, 0.3, 1.3, w - 0.6, h - 1.55 - 0.1);   // thấy phòng sáng bên trong
    x.strokeStyle = "#0b7285"; x.lineWidth = 0.1; [1.9, 3.0, 5.0, 6.1].forEach(X => { x.beginPath(); x.moveTo(X, 0.5); x.lineTo(X, h - 0.25); x.stroke(); });
    x.beginPath(); x.moveTo(0.3, 1.3); x.lineTo(w - 0.3, 1.3); x.stroke();
    const dx = w / 2 - 1.5, dy = h - 3.15;   // cửa trượt 2 cánh, cánh phải mở hé
    x.fillStyle = "#0b7285"; x.fillRect(dx - 0.15, dy - 0.15, 3.3, 3.1); x.fillStyle = "#fffbe6"; x.fillRect(dx, dy, 3.0, 2.9);
    x.fillStyle = "rgba(143,216,234,.55)"; x.fillRect(dx, dy, 1.3, 2.9); x.fillRect(dx + 1.3, dy, 0.1, 2.9); x.fillRect(dx + 2.0, dy, 1.0, 2.9);
    x.fillStyle = "#0b7285"; x.fillRect(dx + 1.25, dy, 0.1, 2.9); x.fillRect(dx + 1.95, dy, 0.1, 2.9); x.fillStyle = "#e9ecef"; x.fillRect(dx + 1.1, dy + 1.2, 0.07, 0.5);
    x.fillStyle = "#ffd43b"; x.fillRect(dx, dy + 2.6, 3.0, 0.07);   // vạch an toàn đáy cửa
    atom(x, w / 2, 0.9, 0.38, "#ffffff", 0.05); });
  face(g, bay, BW, BH, 0, BH / 2, D / 2 + BD + 0.02);
  const bside = skin(BD, BH, 24, (x, w, h) => { x.fillStyle = "#0b7285"; x.fillRect(0, 0, w, h); x.fillStyle = "#cdeff7"; x.fillRect(0.3, 0.5, w - 0.6, h - 0.8); x.strokeStyle = "#0b7285"; x.lineWidth = 0.08; x.beginPath(); x.moveTo(w / 2, 0.5); x.lineTo(w / 2, h - 0.3); x.stroke(); });
  face(g, bside, BD, BH, BW / 2 + 0.02, BH / 2, D / 2 + BD / 2, Math.PI / 2); face(g, bside, BD, BH, -BW / 2 - 0.02, BH / 2, D / 2 + BD / 2, -Math.PI / 2);
  lb(g, BW + 1.4, 0.22, BD + 1.2, TEAL, 0, BH + 0.11, D / 2 + BD / 2 + 0.2);   // mái che
  lb(g, BW + 1.4, 0.06, BD + 1.2, CY, 0, BH + 0.25, D / 2 + BD / 2 + 0.2);
  [-1, 1].forEach(s => lc(g, 0.09, 0.09, BH, GREY, s * (BW / 2 + 0.55), BH / 2, D / 2 + BD + 0.4, 10));   // cột đỡ
  [0, 1, 2].forEach(i => lb(g, BW + 1.2 - i * 0.5, 0.12 * (i + 1), 0.7, 0xadb5bd, 0, 0.06 * (i + 1), D / 2 + BD + 0.4 + (2 - i) * 0.7 - 0.1));   // bậc thềm
  // ---- BIỂN HIỆU ----
  const sign = skin(9.2, 1.3, 40, (x, w, h) => { x.fillStyle = "#0b7285"; x.fillRect(0, 0, w, h); x.fillStyle = "#15aabf"; x.fillRect(0, 0, w, 0.1); x.fillRect(0, h - 0.1, w, 0.1);
    atom(x, 1.0, h / 2, 0.5, "#ffffff", 0.06); x.fillStyle = "#ffffff"; x.font = "bold 0.78px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("SCIENCE LAB", 1.85, h / 2 + 0.04); });
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 1.3), new THREE.MeshBasicMaterial({ map: sign })); sp.position.set(0, 6.0, D / 2 + 0.05); sp.userData.flat = true; g.add(sp);
  // ---- MÁI PHẲNG: ống thông gió, ống khói hút khí, chảo vệ tinh, pin mặt trời, máy lạnh, cột nguyên tử ----
  const RY = H + 0.3;
  [[-6, -3], [-3.5, -3.2], [6.5, -1]].forEach(([x, z], i) => { lc(g, 0.34, 0.34, 1.5 + (i % 2) * 0.6, GREY, x, RY + 0.75 + (i % 2) * 0.3, z, 14); lc(g, 0.46, 0.46, 0.14, DARK, x, RY + 1.55 + (i % 2) * 0.6, z, 14); });   // ống khói hút khí
  lb(g, 5.2, 0.4, 0.45, GREY, -3.3, RY + 0.2, 1.2); lc(g, 0.22, 0.22, 1.1, GREY, -0.7, RY + 0.55, 1.2, 12); const el = lc(g, 0.22, 0.22, 1.2, GREY, -6, RY + 0.55, 1.2, 12); el.position.y = RY + 0.55;   // ống ngang + cút
  [[4, 3.5], [7.2, 3.5]].forEach(([x, z]) => { lb(g, 2.2, 1.0, 1.4, 0xdee2e6, x, RY + 0.5, z); lb(g, 1.7, 0.06, 1.0, DARK, x, RY + 1.03, z); lc(g, 0.45, 0.45, 0.06, DARK, x, RY + 1.06, z, 14); });   // máy lạnh
  for (let i = 0; i < 4; i++) { const p = lb(g, 1.6, 0.06, 1.1, 0x1c3d6e, -8.2 + i * 1.8, RY + 0.55, -4.2); p.rotation.x = -0.45; lb(g, 0.06, 0.55, 0.06, GREY, -8.2 + i * 1.8, RY + 0.28, -4.2 + 0.25); }   // pin mặt trời
  { const dish = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), mat(0xf8f9fa, { side: THREE.DoubleSide })); dish.rotation.x = -2.0; dish.position.set(8.3, RY + 1.3, -3.6); g.add(dish);
    lc(g, 0.07, 0.07, 1.2, GREY, 8.3, RY + 0.6, -3.6, 8); lc(g, 0.03, 0.03, 0.8, DARK, 8.3, RY + 1.65, -3.2, 6).rotation.x = 0.6; }   // chảo vệ tinh
  { const mx = 0, mz = D / 2 - 1.2, my = RY + 3.2;   // cột nguyên tử trên mái, trước mặt tiền
    lc(g, 0.07, 0.07, 3.2, GREY, mx, RY + 1.6, mz, 8);
    [[0, 0], [Math.PI / 3, 0], [-Math.PI / 3, 0]].forEach(([a]) => { const r = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.05, 6, 32), mat(CY)); r.scale.y = 0.38; r.rotation.z = a; r.position.set(mx, my + 0.3, mz); g.add(r); const e = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mat(0xffffff)); e.position.set(mx + Math.cos(a) * 1.15, my + 0.3 + Math.sin(a) * 1.15 * 0.38, mz); g.add(e); });
    const nu = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), mat(0xffd43b)); nu.position.set(mx, my + 0.3, mz); g.add(nu); }
  // ---- CÂY CẢNH, GHẾ, ĐÈN SÁNG DƯỚI ĐẤT ----
  [-1, 1].forEach(s => { const px = s * 6.4, pz = D / 2 + 1.5;
    lb(g, 1.6, 0.6, 1.2, 0xadb5bd, px, 0.3, pz); lb(g, 1.5, 0.08, 1.1, 0x5c4033, px, 0.62, pz);
    [[0, 0, 0.7], [-0.4, 0.2, 0.5], [0.4, -0.15, 0.55]].forEach(([dx, dz, r], i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat(i ? 0x37b24d : 0x2f9e44)); b.position.set(px + dx, 1.05 + r * 0.4, pz + dz); g.add(b); }); });
  [-8.2, 8.2].forEach(x => { lb(g, 1.8, 0.1, 0.5, 0x868e96, x, 0.5, D / 2 + 1.4); lb(g, 1.8, 0.5, 0.06, 0x868e96, x, 0.8, D / 2 + 1.2); [-0.7, 0.7].forEach(dx => lb(g, 0.08, 0.5, 0.4, DARK, x + dx, 0.25, D / 2 + 1.4)); });
  return { solids: [[0, 0, W / 2, D / 2], [0, D / 2 + BD / 2, BW / 2, BD / 2], [-6.4, D / 2 + 1.5, 0.8, 0.6], [6.4, D / 2 + 1.5, 0.8, 0.6]],
    door: [0, D / 2 + BD + 1.7], map: [[0, 0, W, D], [0, D / 2 + BD / 2, BW, BD]] };
};
