/* EnglishVerse – ngoại thất GREEN GARDEN (CITY id "greengarden", cạnh Green Farm, 01/12). Mỗi nơi 1 file (xem docs/TEAM.md).
   CỔNG VƯỜN: vòm gỗ lớn (2 trụ + vòng cung) phủ dây leo, hoa, quả; biển gỗ "GREEN GARDEN" đặt trên đỉnh vòm. Qua khung vòm thấy thấp thoáng
   khu vườn bên trong (tranh vẽ: lối đá, cây ăn quả, cối xay gió). Hai bên là tường rào cây xanh có bông hoa + giàn đậu, luống hoa trước cổng,
   2 đèn lồng, sạp quả nhỏ. Lối đá lát từ đường vào. Cổng rộng 16 m, sâu 6 m; mặt tiền quay +z; chỗ đứng vào cửa trước vòm. */
EXTERIORS_EXTRA["gardengate"] = function (g, P) {
  const W = 16, D = 6, R = 3.2, PH = 3.6;   // vòm cao PH + R = 6,8 m ở đỉnh
  const WOOD = 0xb08968, DWOOD = 0x7f5539, GREEN = 0x2f9e44, LG = 0x69db7c, DG = 0x2b8a3e, STONE = 0xc9c2b4;
  const flat = (w, d, c, x, z, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), typeof c === "number" ? mat(c) : c); m.rotation.x = -Math.PI / 2; m.position.set(x, y || 0.03, z); m.userData.flat = true; g.add(m); return m; };
  const ball = (r, c, x, y, z, sy) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 7, 5), mat(c)); if (sy) m.scale.y = sy; m.position.set(x, y, z); g.add(m); return m; };
  // ---- lối đá + thảm cỏ sáng trước cổng ----
  flat(4.4, 3.6, STONE, 0, 1.7); flat(5.6, 1.2, STONE, 0, 3.0, 0.032);
  [[-1.2, 0.8], [1.1, 1.9], [-0.8, 2.6], [1.3, 0.2], [0, 3.1]].forEach(([x, z], i) => flat(0.9, 0.7, i % 2 ? 0xb4ab9a : 0xdcd6c8, x, z, 0.036));
  // ---- hai trụ gỗ + mũ trụ + vòng cung (vòm cổng) ----
  [-R, R].forEach(x => { lb(g, 0.55, PH, 0.55, DWOOD, x, PH / 2, 0); lb(g, 0.85, 0.2, 0.85, WOOD, x, 0.1, 0); lb(g, 0.75, 0.16, 0.75, WOOD, x, PH + 0.08, 0); });
  [[0.1, 0.34], [-0.1, 0.34]].forEach(([dz]) => { const a = new THREE.Mesh(new THREE.TorusGeometry(R, 0.26, 7, 26, Math.PI), mat(DWOOD)); a.position.set(0, PH, dz); g.add(a); });
  // ---- dây leo phủ vòm + trụ, hoa & quả điểm xuyết ----
  for (let i = 0; i <= 30; i++) { const a = Math.PI * i / 30, x = Math.cos(a) * R, y = PH + Math.sin(a) * R;
    ball(0.2 + (i % 3) * 0.05, i % 2 ? GREEN : LG, x, y, 0.32 + (i % 3) * 0.06, 0.85);
    ball(0.18, i % 2 ? DG : GREEN, x + (i % 2 ? 0.1 : -0.1), y - 0.1, -0.3, 0.85);
    if (i % 3 === 1) ball(0.13, [0xff6b6b, 0xffd43b, 0xf783ac, 0xffffff, 0xb197fc][i % 5], x, y + 0.18, 0.56);
    if (i % 5 === 2) ball(0.17, 0xfd7e14, x, y - 0.35, 0.5, 1.1);   // quả cam nhỏ lủng lẳng
  }
  [-R, R].forEach(x => { for (let y = 0.4; y < PH + 0.3; y += 0.46) { ball(0.22, Math.round(y * 5) % 2 ? GREEN : LG, x + (Math.round(y * 3) % 2 ? 0.16 : -0.16), y, 0.36, 0.9); if (Math.round(y * 4) % 3 === 0) ball(0.12, 0xff6b6b, x + 0.2, y + 0.1, 0.52); } });
  // ---- tranh vườn thấp thoáng sau vòm (trong suốt ngoài khung vòm) ----
  const glimpse = skin(R * 2, PH + R, 40, (x, w, h) => {
    x.save(); x.beginPath(); x.moveTo(0, h); x.lineTo(0, R); x.arc(R, R, R, Math.PI, 0); x.lineTo(w, h); x.closePath(); x.clip();
    const sk = x.createLinearGradient(0, 0, 0, h * 0.62); sk.addColorStop(0, "#8fd3ff"); sk.addColorStop(1, "#e8f8ff"); x.fillStyle = sk; x.fillRect(0, 0, w, h);
    x.fillStyle = "#a6dca0"; x.beginPath(); x.moveTo(0, h * 0.56); x.quadraticCurveTo(w * 0.3, h * 0.46, w * 0.55, h * 0.55); x.quadraticCurveTo(w * 0.8, h * 0.6, w, h * 0.5); x.lineTo(w, h); x.lineTo(0, h); x.fill();
    x.fillStyle = "#6fc46a"; x.fillRect(0, h * 0.64, w, h * 0.4);
    x.fillStyle = "#e8d9b0"; x.beginPath(); x.moveTo(w * 0.42, h); x.lineTo(w * 0.47, h * 0.64); x.lineTo(w * 0.53, h * 0.64); x.lineTo(w * 0.58, h); x.fill();   // lối đá dẫn vào
    [[0.15, 0.62, 0.55], [0.3, 0.64, 0.4], [0.78, 0.62, 0.55], [0.9, 0.65, 0.4]].forEach(([tx, ty, s]) => { x.fillStyle = "#6d4c41"; x.fillRect(w * tx - 0.06, h * ty - 0.3 * s, 0.12, 0.5 * s); x.fillStyle = "#2b8a3e"; x.beginPath(); x.arc(w * tx, h * ty - 0.4 * s, 0.7 * s, 0, 7); x.fill();
      x.fillStyle = "#ff6b6b"; x.beginPath(); x.arc(w * tx + 0.2 * s, h * ty - 0.45 * s, 0.07, 0, 7); x.arc(w * tx - 0.22 * s, h * ty - 0.3 * s, 0.07, 0, 7); x.fill(); });
    x.fillStyle = "#f8f9fa"; x.fillRect(w * 0.62, h * 0.4, 0.28, 0.6); x.fillStyle = "#c92a2a"; x.beginPath(); x.moveTo(w * 0.62 - 0.1, h * 0.4); x.lineTo(w * 0.62 + 0.14, h * 0.4 - 0.35); x.lineTo(w * 0.62 + 0.38, h * 0.4); x.fill();   // cối xay gió xa
    x.strokeStyle = "#fff"; x.lineWidth = 0.05; x.beginPath(); x.moveTo(w * 0.62 + 0.14, h * 0.4 + 0.05); x.lineTo(w * 0.62 + 0.8, h * 0.4 - 0.6); x.moveTo(w * 0.62 + 0.14, h * 0.4 + 0.05); x.lineTo(w * 0.62 - 0.5, h * 0.4 - 0.6); x.stroke();
    x.restore(); });
  face(g, glimpse, R * 2, PH + R, 0, (PH + R) / 2, -1.0, 0);
  // ---- biển gỗ GREEN GARDEN trên đỉnh vòm ----
  [-1.3, 1.3].forEach(x => lb(g, 0.3, 0.7, 0.3, DWOOD, x, PH + R + 0.35, 0));
  lb(g, 6.4, 1.3, 0.32, WOOD, 0, PH + R + 1.05, 0); lb(g, 6.6, 0.12, 0.4, DWOOD, 0, PH + R + 1.76, 0); lb(g, 6.6, 0.12, 0.4, DWOOD, 0, PH + R + 0.34, 0);
  const plate = textPlate("GREEN GARDEN", 5.8, 0.95, "#2f9e44", "#fff8dc"); plate.position.set(0, PH + R + 1.05, 0.19); g.add(plate);
  const plate2 = textPlate("GREEN GARDEN", 5.8, 0.95, "#2f9e44", "#fff8dc"); plate2.position.set(0, PH + R + 1.05, -0.19); plate2.rotation.y = Math.PI; g.add(plate2);
  [[-3.1, PH + R + 1.5], [3.1, PH + R + 1.5], [0, PH + R + 1.95]].forEach(([x, y], i) => ball(0.3, i === 2 ? LG : GREEN, x, y, 0.1, 0.8));
  // ---- 2 cánh tường rào cây xanh hai bên (có giàn đậu + hoa) ----
  const hedgeT = skin(4, 2.4, 34, (x, w, h) => { x.fillStyle = "#2f9e44"; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 200; i++) { x.fillStyle = ["#2b8a3e", "#51cf66", "#37b24d", "#69db7c"][i % 4]; x.beginPath(); x.arc((i * 0.61803 * w * 11) % w, (i * 0.3819 * h * 7) % h, 0.07 + (i % 4) * 0.04, 0, 7); x.fill(); }
    for (let i = 0; i < 22; i++) { x.fillStyle = ["#ff6b6b", "#ffd43b", "#f783ac", "#ffffff", "#b197fc"][i % 5]; x.beginPath(); x.arc((i * 0.7 * w * 5) % w, 0.3 + (i * 0.37 * h) % (h - 0.6), 0.09, 0, 7); x.fill(); } });
  const hedgeM = new THREE.MeshLambertMaterial({ map: hedgeT });
  [-1, 1].forEach(s => {
    const cx = s * 5.9; lb(g, 4.4, 2.4, 2.2, hedgeM, cx, 1.2, -0.2);
    for (let i = 0; i < 6; i++) ball(0.7, i % 2 ? GREEN : DG, cx - 1.8 + i * 0.72, 2.55, -0.2 + (i % 2 ? 0.3 : -0.3), 0.7);   // đỉnh tròn bồng bềnh
    lb(g, 4.6, 0.12, 2.4, DWOOD, cx, 0.06, -0.2);
    // giàn gỗ + dây đậu leo ở mặt trước tường
    [-1.6, 0, 1.6].forEach(dx => lb(g, 0.1, 1.9, 0.1, WOOD, cx + dx, 1.05, 1.0));
    lb(g, 3.6, 0.07, 0.07, WOOD, cx, 1.8, 1.0); lb(g, 3.6, 0.07, 0.07, WOOD, cx, 0.8, 1.0);
    for (let i = 0; i < 9; i++) { ball(0.15, i % 2 ? LG : GREEN, cx - 1.6 + i * 0.4, 1.0 + (i * 5 % 4) * 0.25, 1.06, 1.3); if (i % 3 === 0) ball(0.1, 0xb197fc, cx - 1.6 + i * 0.4, 1.3, 1.16); }
    // luống hoa gỗ trước tường
    lb(g, 3.6, 0.45, 0.8, WOOD, cx, 0.22, 2.0); lb(g, 3.4, 0.06, 0.6, 0x5c4033, cx, 0.46, 2.0);
    for (let i = 0; i < 8; i++) { ball(0.2, i % 2 ? GREEN : LG, cx - 1.5 + i * 0.43, 0.66, 2.0, 0.8); ball(0.14, [0xff6b6b, 0xffd43b, 0xf783ac, 0xff922b][i % 4], cx - 1.5 + i * 0.43, 0.9 + (i % 2) * 0.1, 2.0); }
    // đèn lồng trên cột gỗ
    lb(g, 0.14, 2.3, 0.14, DWOOD, s * 8.3, 1.15, 1.6); ball(0.28, 0xffe066, s * 8.3, 2.5, 1.6); lb(g, 0.46, 0.08, 0.46, DWOOD, s * 8.3, 2.82, 1.6);
  });
  // ---- 2 cây to phía sau cổng (nhô lên khỏi tường rào) ----
  [[-6.8, -2.3, 1.15], [6.2, -2.4, 1.0]].forEach(([x, z, s]) => { lc(g, 0.25 * s, 0.35 * s, 3 * s, 0x6d4c41, x, 1.5 * s, z, 8);
    [[0, 3.6, 0, 1.5], [0.9, 3.2, 0.3, 1.1], [-0.8, 3.3, -0.2, 1.1], [0.1, 4.4, 0, 1.0]].forEach(([dx, dy, dz, r], i) => ball(r * s, i % 2 ? GREEN : DG, x + dx * s, dy * s, z + dz * s));
    [[0.7, 3.3], [-0.6, 3.9], [0.2, 4.7]].forEach(([dx, dy], i) => ball(0.16 * s, i % 2 ? 0xff6b6b : 0xffa94d, x + dx * s, dy * s - 0.2, z + 0.9 * s)); });
  // ---- sạp quả nhỏ bên trái (phía trước tường rào, cạnh lối vào) ----
  lb(g, 1.7, 0.7, 0.8, WOOD, -2.8, 0.35, 3.2); lb(g, 1.8, 0.08, 0.9, DWOOD, -2.8, 0.72, 3.2);
  [[-3.2, 0xff6b6b], [-2.8, 0xffa94d], [-2.4, 0xfcc419]].forEach(([x, c]) => { ball(0.2, c, x, 0.95, 3.2); ball(0.2, c, x + 0.05, 0.95, 3.45); });
  const em = (e, x, y, z, s) => { const sp = emojiSprite(e, s); sp.position.set(x, y, z); g.add(sp); };
  em("🍎", -0.6, 1.6, 4.0, 0.9); em("🥕", 0.7, 1.4, 4.0, 0.9); em("🌻", 3.9, 1.7, 2.6, 1.1);
  // ---- 01/12 đợt 4: bỏ Green Farm cũ → CẢ Ô ĐẤT phía sau cổng thành khu vườn rào cây (enclosure.js); nhìn từ ngoài / từ trên trời ----
  const ENC = typeof ENCLOSE !== "undefined" ? ENCLOSE.build(g, { x0: -24, x1: 13, z0: -41, z1: -0.2, gap: [-8.1, 8.1] }) : [];
  if (ENC.length) { const K = ENCLOSE.kit(g);
    K.flat(36.6, 39.4, 0x8ccf6e, -5.5, -20.7, 0.02);   // thảm cỏ trong vườn
    K.flat(2.4, 37, 0xdcd6c8, 0, -20, 0.03); K.flat(36, 2.2, 0xdcd6c8, -5.5, -20, 0.031);   // lối đá chữ thập
    [-21, -16, -11, -6].forEach((x, i) => [-37, -32, -26].forEach((z, j) => K.fruitTree(x, z, 1 + ((i + j) % 2) * 0.15, [0xe03131, 0xfd7e14, 0xfcc419][(i + j) % 3])));   // vườn cây ăn quả
    for (let k = 0; k < 6; k++) { const z = -37.5 + k * 2.6; K.flat(8.4, 1.3, 0x7a5230, 6.8, z, 0.035);   // luống rau
      for (let i = 0; i < 8; i++) { K.ball(0.32, k % 2 ? 0x40c057 : 0x2f9e44, 3.2 + i * 1.03, 0.2, z, 0.7); if ((i + k) % 3 === 0) K.ball(0.14, [0xfd7e14, 0xe03131, 0xfab005][k % 3], 3.2 + i * 1.03, 0.45, z + 0.25); } }
    [-20, -13.5, -7].forEach((x, i) => [-16, -12.5, -9, -5.5].forEach((z, j) => { K.flat(5, 2.2, 0x5c4033, x, z, 0.035);   // luống hoa
      for (let a = 0; a < 6; a++) K.ball(0.26, [0xff6b6b, 0xffd43b, 0xf783ac, 0xffffff, 0xb197fc, 0xff922b][(a + i * 2 + j) % 6], x - 2 + a * 0.8, 0.28, z + ((a % 2) - 0.5) * 0.7); }));
    // nhà kính (khung trắng, kính trong) góc trước phải
    { const GX = 7.5, GZ = -11, gw = 7, gd = 9, gh = 3.2, glass = new THREE.MeshLambertMaterial({ color: 0xd0f0ff, transparent: true, opacity: 0.45 });
      lb(g, gw, gh, gd, glass, GX, gh / 2, GZ); const rf = new THREE.Mesh(new THREE.CylinderGeometry(gw / 2, gw / 2, gd, 3, 1), glass); rf.rotation.set(Math.PI / 2, 0, Math.PI / 2); rf.scale.set(1, 1, 0.45); rf.position.set(GX, gh + 0.4, GZ); g.add(rf);
      [-gw / 2, 0, gw / 2].forEach(dx => [-gd / 2, 0, gd / 2].forEach(dz => lb(g, 0.1, gh, 0.1, 0xffffff, GX + dx, gh / 2, GZ + dz)));
      lb(g, gw, 0.1, 0.1, 0xffffff, GX, gh, GZ - gd / 2); lb(g, gw, 0.1, 0.1, 0xffffff, GX, gh, GZ + gd / 2); lb(g, 0.12, 0.12, gd, 0xffffff, GX, gh + 1.4, GZ);
      for (let i = 0; i < 4; i++) { lb(g, 1.2, 0.6, 7, 0x8d5a2b, GX - 2.4 + i * 1.6, 0.3, GZ); for (let k = 0; k < 5; k++) K.ball(0.3, k % 2 ? 0x51cf66 : 0x2b8a3e, GX - 2.4 + i * 1.6, 0.8, GZ - 2.8 + k * 1.4); } }
    // cối xay gió (góc trước trái) + ao nhỏ
    { const WX = -20; lc(g, 0.9, 1.4, 6, 0xf8f9fa, WX, 3, -3.4, 8); const cap = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.6, 8), mat(0xc92a2a)); cap.position.set(WX, 6.8, -3.4); g.add(cap);
      [0, 1, 2, 3].forEach(i => { const b = lb(g, 0.35, 4.4, 0.06, 0xfff4e6, WX, 5.6, -2.3); b.rotation.z = i * Math.PI / 4 + 0.3; }); lb(g, 0.9, 1.4, 0.08, 0x8d5a2b, WX, 0.7, -2.4); }
    K.disc(2.6, 0x4dabf7, -13.5, -29.5); K.disc(3.0, 0xb4ab9a, -13.5, -29.5, 0.022);
    K.em("🍎", -13.5, 5.2, -32, 2.2); K.em("🥕", 7, 2.6, -31, 1.8); K.em("🌷", -13.5, 2.4, -10.5, 1.8); K.em("🍅", 7.5, 5.6, -11, 1.8);
  }
  return { solids: [...ENC, [-R, 0, 0.4, 0.4], [R, 0, 0.4, 0.4], [-5.9, -0.2, 2.3, 1.1], [5.9, -0.2, 2.3, 1.1], [0, -1.15, R, 0.25], [-2.8, 3.2, 0.9, 0.5], [-8.3, 1.6, 0.2, 0.2], [8.3, 1.6, 0.2, 0.2], [-6.8, -2.3, 0.4, 0.4], [6.2, -2.4, 0.4, 0.4]],
    door: [0, 2.6], map: ENC.length ? [[-5.5, -20.6, 37, 41.2]] : [[0, 0, W, D]] };
};
