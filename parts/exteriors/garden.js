/* EnglishVerse – ngoại thất SCIENCE GARDEN (CITY id "garden", ô đất cũ Botanical Garden, 01/12). Mỗi nơi 1 file (xem docs/TEAM.md).
   Khu vườn 20 × 18 m có hàng rào gỗ thấp, CỔNG VÒM dây leo + biển "SCIENCE GARDEN" (lối vào mở, đi thẳng vào sân), lối sỏi dẫn tới
   NHÀ KÍNH lớn khung trắng mái kính 2 mái (cửa kính 2 cánh = cửa của nơi, người chơi đứng trong sân trước cửa).
   Trong sân: luống đậu leo giàn hoa tím + trắng, luống rau, giếng nhỏ, xe cút kít, bù nhìn, 2 cây ăn quả. Mặt tiền quay +z. */
EXTERIORS_EXTRA["sciencegarden"] = function (g, P) {
  const W = 20, D = 18, GW = 12, GD = 9, GZ = -1, WALL = 3, RIDGE = 5.2, FZ = GZ + GD / 2;   // nhà kính: 12 × 9, tâm z = -1, mặt trước z = 3.5
  const WHITE = 0xf8f9fa, WOOD = 0xb08968, DWOOD = 0x7f5539, SOIL = 0x5c4033, GREEN = 0x2f9e44, LGREEN = 0x69db7c;
  const flat = (w, d, c, x, z, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y || 0.03, z); m.userData.flat = true; g.add(m); return m; };
  const leaves = (x, z, w, d, n, h) => { for (let i = 0; i < n; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.2 + (i % 3) * 0.04, 8, 6), mat(i % 2 ? GREEN : LGREEN)); s.scale.y = h || 0.8; s.position.set(x - w / 2 + 0.25 + (i % Math.max(1, Math.round(w / 0.5))) * 0.5, 0.55 + (i % 3) * 0.05, z - d / 2 + 0.3 + Math.floor(i / Math.max(1, Math.round(w / 0.5))) * 0.6); g.add(s); } };
  // ---- lối sỏi + cỏ sân ----
  flat(2.6, 5.6, 0xd9c8a4, 0, 6.2); flat(1.2, 3.4, 0xd9c8a4, 0, 2.2); [[-0.9, 4.3], [0.9, 7.9], [-0.7, 8.4]].forEach(([x, z]) => flat(0.5, 0.35, 0xb9a47c, x, z, 0.035));
  // ---- hàng rào gỗ thấp ----
  const post = (x, z) => { lb(g, 0.16, 1.1, 0.16, DWOOD, x, 0.55, z); lb(g, 0.22, 0.06, 0.22, WOOD, x, 1.13, z); };
  const fence = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1.5)), ang = Math.atan2(x1 - x0, z1 - z0);
    for (let i = 0; i <= n; i++) post(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n);
    [0.4, 0.8].forEach(y => { const r = lb(g, 0.07, 0.09, L, WOOD, (x0 + x1) / 2, y, (z0 + z1) / 2); r.rotation.y = ang; }); };
  fence(-W / 2, D / 2, -1.8, D / 2); fence(1.8, D / 2, W / 2, D / 2); fence(-W / 2, D / 2, -W / 2, -D / 2); fence(W / 2, D / 2, W / 2, -D / 2); fence(-W / 2, -D / 2, W / 2, -D / 2);
  // ---- cổng vòm dây leo + biển ----
  [-1.8, 1.8].forEach(x => { lb(g, 0.24, 3.1, 0.24, DWOOD, x, 1.55, D / 2); lb(g, 0.34, 0.12, 0.34, WOOD, x, 3.15, D / 2); });
  { const arc = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.1, 6, 24, Math.PI), mat(DWOOD)); arc.position.set(0, 3.1, D / 2); g.add(arc);
    for (let i = 0; i <= 22; i++) { const a = Math.PI * i / 22, v = new THREE.Mesh(new THREE.SphereGeometry(0.15 + (i % 3) * 0.03, 7, 5), mat(i % 2 ? GREEN : LGREEN)); v.position.set(Math.cos(a) * 1.8, 3.1 + Math.sin(a) * 1.8, D / 2 + (i % 2) * 0.08); g.add(v);
      if (i % 3 === 0) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), mat(i % 6 ? 0xb197fc : 0xffffff)); f.position.set(Math.cos(a) * 1.8, 3.1 + Math.sin(a) * 1.8 + 0.08, D / 2 + 0.17); g.add(f); } } }
  [-1.8, 1.8].forEach(x => { for (let y = 0.5; y < 3; y += 0.6) { const v = new THREE.Mesh(new THREE.SphereGeometry(0.14, 7, 5), mat(GREEN)); v.position.set(x + (y % 1.2 ? 0.1 : -0.1), y, D / 2 + 0.14); g.add(v); } });
  const plate = textPlate("SCIENCE GARDEN", 2.7, 0.5, "#2b8a3e", "#ffffff"); plate.position.set(0, 3.95, D / 2 + 0.14); g.add(plate); lb(g, 2.8, 0.6, 0.06, 0xf8f9fa, 0, 3.95, D / 2 + 0.1);
  // ---- NHÀ KÍNH ----
  lb(g, GW, WALL, GD, 0xcfeee8, 0, WALL / 2, GZ);
  const mull = (x, w, h, n, cols) => { x.strokeStyle = "#ffffff"; x.lineWidth = 0.09; for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(w * i / n, 0); x.lineTo(w * i / n, h); x.stroke(); } };
  const plants = (x, X, Y, w, h) => { x.fillStyle = "#e3f6f0"; x.fillRect(X, Y, w, h); for (let i = 0; i < w / 0.35; i++) { const px = X + 0.2 + i * 0.35, ph = 0.5 + (i * 7 % 5) * 0.2; x.fillStyle = i % 2 ? "#2f9e44" : "#51cf66"; x.beginPath(); x.ellipse(px, Y + h - ph / 2, 0.22, ph / 2, 0, 0, 7); x.fill(); if (i % 3 === 0) { x.fillStyle = i % 6 ? "#9c36b5" : "#ffffff"; x.beginPath(); x.arc(px, Y + h - ph, 0.09, 0, 7); x.fill(); } } };
  const front = skin(GW, RIDGE, 30, (x, w, h) => {
    x.fillStyle = "#bfe6dd"; x.beginPath(); x.moveTo(0, 2.2); x.lineTo(w / 2, 0); x.lineTo(w, 2.2); x.closePath(); x.fill();   // đầu hồi
    x.strokeStyle = "#fff"; x.lineWidth = 0.1; x.beginPath(); x.moveTo(0, 2.2); x.lineTo(w / 2, 0); x.lineTo(w, 2.2); x.stroke(); x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, 2.2); x.stroke();
    x.fillStyle = "#cdeee6"; x.fillRect(0, 2.2, w, 3.0); plants(x, 0.1, 2.35, w - 0.2, 2.65); mull(x, w, h, 8);
    x.fillStyle = "#ffffff"; x.fillRect(0, 2.2, w, 0.14); x.fillRect(0, h - 0.4, w, 0.4);
    const dx = w / 2 - 1.4, dy = h - 2.75; x.fillStyle = "#ffffff"; x.fillRect(dx - 0.12, dy - 0.12, 2.96, 2.5); x.fillStyle = "#eafaf6"; x.fillRect(dx, dy, 2.72, 2.4); x.fillStyle = "rgba(120,200,190,.35)"; x.fillRect(dx, dy, 1.28, 2.4); x.fillRect(dx + 1.44, dy, 1.28, 2.4);
    x.fillStyle = "#ffffff"; x.fillRect(dx + 1.32, dy, 0.08, 2.4); x.fillStyle = "#2f9e44"; x.fillRect(dx + 1.1, dy + 1.1, 0.07, 0.4); x.fillRect(dx + 1.55, dy + 1.1, 0.07, 0.4); });
  face(g, front, GW, RIDGE, 0, RIDGE / 2, FZ + 0.03);
  const back = skin(GW, RIDGE, 20, (x, w, h) => { x.fillStyle = "#bfe6dd"; x.beginPath(); x.moveTo(0, 2.2); x.lineTo(w / 2, 0); x.lineTo(w, 2.2); x.closePath(); x.fill(); x.fillStyle = "#cdeee6"; x.fillRect(0, 2.2, w, 3.0); mull(x, w, h, 8); x.fillStyle = "#fff"; x.fillRect(0, h - 0.4, w, 0.4); x.fillRect(0, 2.2, w, 0.14); });
  face(g, back, GW, RIDGE, 0, RIDGE / 2, GZ - GD / 2 - 0.03, Math.PI);
  const side = skin(GD, WALL, 26, (x, w, h) => { x.fillStyle = "#cdeee6"; x.fillRect(0, 0, w, h); plants(x, 0.1, 0.2, w - 0.2, h - 0.5); mull(x, w, h, 6); x.fillStyle = "#fff"; x.fillRect(0, 0, w, 0.12); x.fillRect(0, h - 0.4, w, 0.4); });
  face(g, side, GD, WALL, GW / 2 + 0.03, WALL / 2, GZ, Math.PI / 2); face(g, side, GD, WALL, -GW / 2 - 0.03, WALL / 2, GZ, -Math.PI / 2);
  const slope = Math.hypot(GW / 2, RIDGE - WALL), ang = Math.atan2(RIDGE - WALL, GW / 2);
  const roofT = skin(slope, GD + 0.8, 20, (x, w, h) => { x.fillStyle = "#b8e6f0"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,.35)"; x.beginPath(); x.moveTo(0, h); x.lineTo(w * 0.4, 0); x.lineTo(w * 0.55, 0); x.lineTo(w * 0.15, h); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = 0.08; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(w * i / 4, 0); x.lineTo(w * i / 4, h); x.stroke(); } for (let j = 0; j <= 8; j++) { x.beginPath(); x.moveTo(0, h * j / 8); x.lineTo(w, h * j / 8); x.stroke(); } });
  [-1, 1].forEach(s => { const geo = new THREE.PlaneGeometry(slope, GD + 0.8); geo.rotateX(-Math.PI / 2); const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: roofT, side: THREE.DoubleSide })); m.position.set(s * GW / 4, (WALL + RIDGE) / 2 + 0.03, GZ); m.rotation.z = -s * ang; m.userData.flat = true; g.add(m);
    lb(g, 0.14, 0.14, GD + 0.8, WHITE, s * GW / 2, WALL, GZ); });
  lb(g, 0.22, 0.2, GD + 0.9, WHITE, 0, RIDGE + 0.05, GZ);
  [-1, 1].forEach(s => lb(g, 0.16, WALL, 0.16, WHITE, s * GW / 2, WALL / 2, FZ)); lb(g, GW + 0.3, 0.2, GD + 0.3, 0xdee2e6, 0, 0.1, GZ);   // cột góc + bệ nền
  [0, 1].forEach(i => lb(g, 3.6 - i * 0.4, 0.1 * (i + 1), 0.8, 0xced4da, 0, 0.05 * (i + 1), FZ + 0.5 + (1 - i) * 0.4));   // bậc cửa
  // ---- LUỐNG ĐẬU leo giàn hoa tím / trắng (sân trái), luống rau (sân trái trước), luống bí (sân phải) ----
  const bed = (x, z, w, d) => { lb(g, w, 0.4, d, WOOD, x, 0.2, z); lb(g, w - 0.2, 0.06, d - 0.2, SOIL, x, 0.42, z); };
  [[-8, -5.4, 0xb197fc], [-8, -1.4, 0xffffff]].forEach(([x, z, c]) => { bed(x, z, 1.6, 3.4);
    [-1.5, 0, 1.5].forEach(dz => lb(g, 0.06, 2.0, 0.06, WOOD, x, 1.2, z + dz)); lb(g, 0.05, 0.05, 3.2, WOOD, x, 2.2, z);
    for (let i = 0; i < 10; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.2, 7, 5), mat(i % 2 ? GREEN : LGREEN)); l.scale.y = 1.5; l.position.set(x + (i % 2 ? 0.12 : -0.12), 0.9 + (i % 5) * 0.3, z - 1.4 + i * 0.31); g.add(l);
      if (i % 2 === 0) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), mat(c)); f.position.set(x + 0.2, 1.1 + (i % 5) * 0.28, z - 1.4 + i * 0.31); g.add(f); } } });
  bed(-8, 3.2, 1.8, 3.6); leaves(-8, 3.2, 1.8, 3.6, 12, 0.7);
  bed(8, -4.2, 1.8, 4.2); for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.33, 10, 8), mat(0xfd7e14)); p.scale.y = 0.75; p.position.set(8 + (i % 2 ? 0.3 : -0.3), 0.7, -5.6 + i * 0.9); g.add(p); const l = new THREE.Mesh(new THREE.SphereGeometry(0.28, 7, 5), mat(GREEN)); l.scale.y = 0.4; l.position.set(8 + (i % 2 ? -0.3 : 0.3), 0.55, -5.4 + i * 0.9); g.add(l); }
  // ---- giếng nhỏ, xe cút kít, bù nhìn, 2 cây ăn quả ----
  { const wx = 8, wz = 5.2; lc(g, 0.9, 0.95, 0.8, 0x9c968c, wx, 0.4, wz, 14); lc(g, 0.72, 0.72, 0.04, 0x2b6cb0, wx, 0.78, wz, 14);
    [-1, 1].forEach(s => lb(g, 0.1, 1.6, 0.1, DWOOD, wx + s * 0.85, 1.4, wz)); lb(g, 0.06, 0.06, 1.8, DWOOD, wx, 2.1, wz);
    const rf = lb(g, 2.0, 0.08, 1.2, 0xc2410c, wx - 0.0, 2.35, wz - 0.4); rf.rotation.x = 0.5; const rf2 = lb(g, 2.0, 0.08, 1.2, 0xc2410c, wx, 2.35, wz + 0.4); rf2.rotation.x = -0.5; lc(g, 0.18, 0.15, 0.25, DWOOD, wx, 1.5, wz, 8); }
  { const bx = -8, bz = 7.2; lb(g, 0.8, 0.3, 1.1, 0x1971c2, bx, 0.55, bz); lc(g, 0.22, 0.22, 0.08, 0x212529, bx, 0.22, bz + 0.65, 12).rotation.z = Math.PI / 2; [-0.3, 0.3].forEach(s => { const h = lb(g, 0.05, 0.05, 0.9, DWOOD, bx + s, 0.6, bz - 0.9); h.rotation.x = 0.25; }); for (let i = 0; i < 3; i++) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mat(i ? 0xff6b6b : 0xfd7e14)); o.position.set(bx - 0.2 + i * 0.2, 0.8, bz + 0.1 - i * 0.1); g.add(o); } }
  { const sx = 8.2, sz = -8.0; lb(g, 0.08, 2.0, 0.08, DWOOD, sx, 1.0, sz); lb(g, 1.6, 0.07, 0.07, DWOOD, sx, 1.5, sz); lb(g, 0.55, 0.7, 0.2, 0xc92a2a, sx, 1.3, sz); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat(0xf2d49b)); hd.position.set(sx, 1.95, sz); g.add(hd); const hat = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.4, 10), mat(0x8d6e63)); hat.position.set(sx, 2.3, sz); g.add(hat); lb(g, 0.7, 0.04, 0.7, 0x8d6e63, sx, 2.12, sz);
    [-0.7, 0.7].forEach(s => lb(g, 0.1, 0.4, 0.05, 0xf2d49b, sx + s, 1.3, sz)); }
  [[-7.2, -7.6], [6.6, 1.2]].forEach(([x, z]) => { lc(g, 0.14, 0.2, 1.8, 0x6d4c41, x, 0.9, z, 8); const c = new THREE.Mesh(new THREE.SphereGeometry(1.2, 10, 8), mat(0x37b24d)); c.position.set(x, 2.5, z); g.add(c); [[0.6, 2.2, 0.8], [-0.7, 2.7, 0.4], [0.2, 3.1, -0.6]].forEach(([dx, y, dz]) => { const a = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 5), mat(0xff6b6b)); a.position.set(x + dx, y, z + dz); g.add(a); }); });
  return { solids: [[-5.9, D / 2, 4.1, 0.15], [5.9, D / 2, 4.1, 0.15], [-W / 2, 0, 0.15, D / 2], [W / 2, 0, 0.15, D / 2], [0, -D / 2, W / 2, 0.15], [0, GZ, GW / 2 + 0.2, GD / 2 + 0.2],
      [-8, -3.4, 0.9, 3.5], [8, -4.2, 1.0, 2.2], [8, 5.2, 1.0, 0.9], [-8, 3.2, 1.0, 1.9], [-7.2, -7.6, 0.3, 0.3], [6.6, 1.2, 0.3, 0.3], [-8, 7.2, 0.5, 0.7], [8.2, -8, 0.2, 0.2]],
    door: [0, FZ + 2.1], map: [[0, 0, W, D]] };
};
