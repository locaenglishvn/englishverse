/* EnglishVerse – ngoại thất EARTH & NATURE CENTER (trung tâm Thiên nhiên – Địa lý – Thời tiết – Môi trường, 01/12). Mỗi nơi 1 file (xem docs/TEAM.md).
   Ô đất cũ "Orchard" (CITY id "nature"). Toà nhà xanh 20 × 16 m cao 5,2 m: tường xanh nhạt có khung gỗ, sảnh kính lớn có hình cây, 4 huy hiệu (mặt trời, mây, giọt nước, cây),
   biển "EARTH & NATURE CENTER"; MÁI CỎ nhô cong như đồi có hoa dại + 2 hàng TẤM PIN MẶT TRỜI nghiêng về phía phố.
   Sân trước: QUẢ ĐỊA CẦU lớn trên giá (xoay chậm), TRẠM KHÍ TƯỢNG (cột gió có chong chóng 3 cánh cốc + cờ gió, hộp trắng có lá chớp, nhiệt kế lớn, ống đo mưa), 2 chậu cây.
   Vật chuyển động gắn userData.flag. NATURE_GFX.globeTex() (ảnh bản đồ thế giới) dùng chung với nội thất parts/interiors/nature.js. Mặt tiền quay +z. */
const NATURE_GFX = {
  globeTex() {   // ảnh bản đồ thế giới dạng chữ nhật (dán lên quả cầu): biển xanh, lục địa xanh lá, băng cực trắng
    return skin(8, 4, 64, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#2a7fd0"); gr.addColorStop(0.5, "#1c6fc4"); gr.addColorStop(1, "#2a7fd0"); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      const blob = (pts, c) => { x.fillStyle = c; x.beginPath(); pts.forEach(([X, Y], i) => i ? x.lineTo(X * w, Y * h) : x.moveTo(X * w, Y * h)); x.closePath(); x.fill(); };
      const G = "#5cb85c", G2 = "#8fcf63", D = "#e3c76d";
      blob([[0.08, 0.2], [0.2, 0.14], [0.3, 0.2], [0.28, 0.34], [0.22, 0.42], [0.16, 0.38], [0.1, 0.3]], G);   // Bắc Mỹ
      blob([[0.24, 0.5], [0.3, 0.48], [0.32, 0.62], [0.28, 0.8], [0.25, 0.78], [0.23, 0.62]], G2);   // Nam Mỹ
      blob([[0.46, 0.22], [0.54, 0.18], [0.56, 0.3], [0.5, 0.34], [0.46, 0.3]], G);   // Châu Âu
      blob([[0.47, 0.36], [0.56, 0.34], [0.6, 0.5], [0.55, 0.72], [0.5, 0.66], [0.47, 0.5]], D);   // Châu Phi
      blob([[0.56, 0.18], [0.7, 0.12], [0.86, 0.2], [0.84, 0.36], [0.74, 0.46], [0.66, 0.4], [0.6, 0.3]], G2);   // Châu Á
      blob([[0.8, 0.6], [0.9, 0.58], [0.92, 0.7], [0.82, 0.72]], D);   // Châu Đại Dương
      x.fillStyle = "#f4fbff"; x.fillRect(0, 0, w, 0.22); x.fillRect(0, h - 0.3, w, 0.3);   // băng hai cực
      x.fillStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse((i * 0.97) % w, 0.5 + (i * 0.31) % 3, 0.5, 0.07, 0, 0, 7); x.fill(); }   // mây
    });
  },
  tex: null, spin: [], P: null
};
EXTERIORS_EXTRA["naturecenter"] = function (g, P) {
  const W = 20, D = 16, H = 5.2, FZ = D / 2, SAGE = 0xcfe6bd, WOOD = 0x8a5a33, LEAF = 0x4f9d3a, ppm = 22;
  lb(g, W, H, D, SAGE, 0, H / 2, 0);
  lb(g, W + 0.3, 0.5, D + 0.3, 0x8d6e4a, 0, 0.25, 0);   // chân tường gỗ
  // ---- mặt tiền: khung gỗ, sảnh kính có cây, huy hiệu, biển tên, dây leo ----
  const facade = skin(W, H, ppm, (x, w, h) => {
    x.fillStyle = "#d3e8c3"; x.fillRect(0, 0, w, h); x.fillStyle = "#c2dcb0"; for (let X = 0; X < w; X += 1.6) x.fillRect(X, 0.5, 0.05, h);   // ván đứng
    x.fillStyle = "#8a5a33"; x.fillRect(0, 0, w, 0.45); x.fillRect(0, h - 0.5, w, 0.5);
    // sảnh kính giữa + cây
    const gx = w / 2 - 3.6, gw = 7.2; x.fillStyle = "#5b3b20"; x.fillRect(gx - 0.2, 1.4, gw + 0.4, h - 1.4); const g2 = x.createLinearGradient(0, 1.5, 0, h); g2.addColorStop(0, "#e6fbff"); g2.addColorStop(1, "#a9e4c6"); x.fillStyle = g2; x.fillRect(gx, 1.5, gw, h - 1.5);
    x.fillStyle = "#6b4423"; x.fillRect(w / 2 - 0.12, 2.6, 0.24, h - 2.6); x.fillStyle = "#3f9b3a"; [[0, 2.4, 1.3], [-0.9, 3.0, 0.9], [0.95, 3.0, 0.95], [0, 3.3, 0.8]].forEach(([dx, y, r]) => { x.beginPath(); x.arc(w / 2 + dx, y, r, 0, 7); x.fill(); });
    x.strokeStyle = "#5b3b20"; x.lineWidth = 0.08; for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(gx + i * gw / 4, 1.5); x.lineTo(gx + i * gw / 4, h); x.stroke(); } x.beginPath(); x.moveTo(gx, 3.2); x.lineTo(gx + gw, 3.2); x.stroke();
    x.fillStyle = "#5b3b20"; x.fillRect(w / 2 - 1.3, h - 2.5, 2.6, 2.5); x.fillStyle = "#c9f0f7"; x.fillRect(w / 2 - 1.2, h - 2.4, 1.1, 2.4); x.fillRect(w / 2 + 0.1, h - 2.4, 1.1, 2.4);
    // 4 huy hiệu: mặt trời, mây, giọt nước, cây
    const med = (cx0, c, draw) => { x.fillStyle = "#8a5a33"; x.beginPath(); x.arc(cx0, 3.2, 0.78, 0, 7); x.fill(); x.fillStyle = c; x.beginPath(); x.arc(cx0, 3.2, 0.68, 0, 7); x.fill(); draw(cx0, 3.2); };
    med(1.6, "#bfe9ff", (X, Y) => { x.fillStyle = "#ffd43b"; x.beginPath(); x.arc(X, Y, 0.28, 0, 7); x.fill(); x.strokeStyle = "#ffd43b"; x.lineWidth = 0.06; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(X + Math.cos(i * 0.785) * 0.38, Y + Math.sin(i * 0.785) * 0.38); x.lineTo(X + Math.cos(i * 0.785) * 0.52, Y + Math.sin(i * 0.785) * 0.52); x.stroke(); } });
    med(3.6, "#cfe8f7", (X, Y) => { x.fillStyle = "#fff"; [[-0.2, 0.05, 0.2], [0.05, -0.1, 0.26], [0.28, 0.06, 0.2]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(X + dx, Y + dy, r, 0, 7); x.fill(); }); x.fillRect(X - 0.3, Y + 0.05, 0.6, 0.2); });
    med(w - 3.6, "#d4f1ff", (X, Y) => { x.fillStyle = "#2a8fe0"; x.beginPath(); x.moveTo(X, Y - 0.42); x.quadraticCurveTo(X + 0.4, Y + 0.05, X, Y + 0.4); x.quadraticCurveTo(X - 0.4, Y + 0.05, X, Y - 0.42); x.fill(); });
    med(w - 1.6, "#d8f3c8", (X, Y) => { x.fillStyle = "#6b4423"; x.fillRect(X - 0.05, Y + 0.05, 0.1, 0.35); x.fillStyle = "#2f9e44"; x.beginPath(); x.arc(X, Y - 0.1, 0.32, 0, 7); x.fill(); });
    // biển tên
    x.fillStyle = "#2b6e34"; x.fillRect(w / 2 - 5.2, 0.6, 10.4, 0.95); x.fillStyle = "#94d36b"; x.fillRect(w / 2 - 5.2, 1.55, 10.4, 0.07); signText(x, "EARTH & NATURE CENTER", w / 2, 1.08, 9.6, 0.62, "#ffffff");
    // dây leo
    x.fillStyle = "#3f9b3a"; for (let i = 0; i < 26; i++) { const X = (i < 13 ? 0.3 + (i % 3) * 0.2 : w - 0.3 - (i % 3) * 0.2), Y = 0.9 + (i % 13) * 0.34; x.beginPath(); x.ellipse(X, Y, 0.22, 0.11, i * 0.9, 0, 7); x.fill(); }
  });
  face(g, facade, W, H, 0, H / 2, FZ + 0.02);
  [W / 2 + 0.03, -W / 2 - 0.03].forEach(x => [1.3, 2.4, 3.5].forEach(y => lb(g, 0.06, 0.14, D, 0xb5d99c, x, y, 0))); [1.3, 2.4, 3.5].forEach(y => lb(g, W, 0.14, 0.06, 0xb5d99c, 0, y, -FZ - 0.03));
  // ---- MÁI CỎ cong như đồi + hoa dại + TẤM PIN MẶT TRỜI ----
  const hill = new THREE.Shape(); hill.moveTo(-W / 2 - 0.5, 0); for (let i = 0; i <= 24; i++) { const X = -W / 2 - 0.5 + i * (W + 1) / 24; hill.lineTo(X, 0.25 + 1.3 * Math.pow(Math.cos((X / (W / 2 + 0.5)) * Math.PI / 2), 1.2)); } hill.lineTo(W / 2 + 0.5, 0); hill.lineTo(-W / 2 - 0.5, 0);
  const hg = new THREE.ExtrudeGeometry(hill, { depth: D + 1, bevelEnabled: false }); hg.translate(0, 0, -(D + 1) / 2);
  const roof = new THREE.Mesh(hg, mat(LEAF)); roof.position.y = H; g.add(roof);
  for (let i = 0; i < 26; i++) { const X = -9 + (i * 5.37) % 18, Z = -6.5 + (i * 3.91) % 13, Y = H + 0.25 + 1.3 * Math.pow(Math.cos((X / (W / 2 + 0.5)) * Math.PI / 2), 1.2); const f = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 4), mat([0xff6b9d, 0xffd43b, 0xffffff, 0xb197fc][i % 4])); f.position.set(X, Y + 0.08, Z); g.add(f); }
  const PANEL = 0x1c3d73, FRAME = 0xcfd8dc;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { const X = -7.5 + c * 3, Z = 0.8 + r * 2.6, Y = H + 0.25 + 1.3 * Math.pow(Math.cos((X / (W / 2 + 0.5)) * Math.PI / 2), 1.2) + 0.5;
    const pn = lb(g, 2.7, 0.08, 1.9, PANEL, X, Y, Z); pn.rotation.x = 0.55; const fr = lb(g, 2.8, 0.05, 2.0, FRAME, X, Y - 0.04, Z); fr.rotation.x = 0.55; lb(g, 0.04, 0.09, 1.9, FRAME, X, Y + 0.01, Z).rotation.x = 0.55; }
  // ---- mái hiên gỗ + cột + chậu cây ----
  lb(g, 8.4, 0.18, 2.6, WOOD, 0, 3.4, FZ + 1.3); [-3.9, 3.9].forEach(dx => lc(g, 0.14, 0.14, 3.4, WOOD, dx, 1.7, FZ + 2.4, 8)); lb(g, 8, 0.4, 2.4, 0x3f8c34, 0, 3.68, FZ + 1.3);   // hiên có cỏ phủ
  lb(g, 7.6, 0.15, 3, 0xcfc7a8, 0, 0.07, FZ + 1.5);
  [[-3.6, FZ + 0.6], [3.6, FZ + 0.6]].forEach(([x, z]) => { lc(g, 0.4, 0.32, 0.6, WOOD, x, 0.3, z, 10); const b = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), mat(0x2f9e44)); b.position.set(x, 1.0, z); g.add(b); });
  // ---- sân trước: QUẢ ĐỊA CẦU (phải) ----
  const GX = 6.3, GZ = FZ + 3.5;
  lc(g, 1.3, 1.6, 0.4, 0xcfc7a8, GX, 0.2, GZ, 20); lc(g, 0.35, 0.5, 1.4, 0x6b6f76, GX, 1.1, GZ, 12);
  const globeG = new THREE.Group(); globeG.position.set(GX, 3.15, GZ); g.add(globeG);
  NATURE_GFX.tex = NATURE_GFX.tex || NATURE_GFX.globeTex();
  const globe = new THREE.Mesh(new THREE.SphereGeometry(1.7, 28, 20), new THREE.MeshLambertMaterial({ map: NATURE_GFX.tex })); globeG.rotation.z = 0.41; globeG.add(globe);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.07, 6, 36), mat(0xc9a227)); ring.position.set(GX, 3.15, GZ); ring.rotation.y = Math.PI / 2; g.add(ring);
  lb(g, 0.1, 1.3, 0.1, 0xc9a227, GX, 1.3, GZ - 1.9); lb(g, 0.1, 1.3, 0.1, 0xc9a227, GX, 1.3, GZ + 1.9);
  globeG.traverse(o => o.userData.flag = true);
  // ---- TRẠM KHÍ TƯỢNG (trái): cột chong chóng, hộp lá chớp, nhiệt kế lớn, ống đo mưa ----
  const SX = -6.3, SZ = FZ + 3.4;
  lc(g, 0.07, 0.09, 4.2, 0xb0b8c0, SX, 2.1, SZ, 8); lc(g, 0.5, 0.6, 0.3, 0xcfc7a8, SX, 0.15, SZ, 12);
  const cups = new THREE.Group(); cups.position.set(SX, 4.15, SZ); g.add(cups);   // chong chóng 3 cánh cốc
  for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3; const arm = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 0.05), mat(0x868e96)); arm.position.set(Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35); arm.rotation.y = -a; cups.add(arm); const cup = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xff6b6b, { side: THREE.DoubleSide })); cup.position.set(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72); cup.rotation.x = Math.PI / 2; cup.rotation.z = a; cups.add(cup); }
  cups.traverse(o => o.userData.flag = true);
  const vane = new THREE.Group(); vane.position.set(SX, 3.7, SZ); g.add(vane); const va = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.05), mat(0x343a40)); vane.add(va); const vh = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 6), mat(0xe03131)); vh.rotation.z = -Math.PI / 2; vh.position.x = 0.55; vane.add(vh); const vt = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.03), mat(0xe03131)); vt.position.x = -0.42; vane.add(vt); vane.traverse(o => o.userData.flag = true);
  lb(g, 0.8, 0.7, 0.6, 0xf8f9fa, SX + 1.7, 1.4, SZ); [0.15, 0.3, 0.45, 0.6].forEach(y => lb(g, 0.84, 0.03, 0.64, 0xced4da, SX + 1.7, 1.12 + y * 0.8, SZ)); [[-0.3, -0.2], [0.3, -0.2], [-0.3, 0.2], [0.3, 0.2]].forEach(([dx, dz]) => lb(g, 0.05, 1.05, 0.05, 0x868e96, SX + 1.7 + dx, 0.52, SZ + dz));
  lb(g, 0.55, 2.2, 0.08, 0xf8f9fa, SX - 1.5, 1.4, SZ + 0.3); lb(g, 0.1, 1.5, 0.04, 0xe9ecef, SX - 1.5, 1.45, SZ + 0.35); lb(g, 0.09, 0.7, 0.045, 0xe03131, SX - 1.5, 1.1, SZ + 0.355); [0.5, 0.8, 1.1, 1.4, 1.7].forEach(y => lb(g, 0.2, 0.025, 0.045, 0x495057, SX - 1.5 + 0.17, y + 0.65, SZ + 0.355));   // nhiệt kế lớn
  lc(g, 0.18, 0.18, 0.5, 0xadb5bd, SX + 0.7, 0.3, SZ + 1.0, 10); lc(g, 0.17, 0.17, 0.2, 0x74c0fc, SX + 0.7, 0.2, SZ + 1.0, 10);
  const tag = textPlate("Weather · Earth · Seasons · Recycling", 6.2, 0.42, "#2b6e34", "#e9f7dd"); tag.position.set(0, 3.9, FZ + 2.55); tag.rotation.x = 0.1; g.add(tag);
  NATURE_GFX.spin = { globe, cups, vane }; NATURE_GFX.P = P;
  return { solids: [[0, 0, W / 2, D / 2], [GX, GZ, 1.4, 1.4], [SX, SZ, 0.4, 0.4], [SX + 1.7, SZ, 0.6, 0.45], [SX - 1.5, SZ + 0.3, 0.4, 0.2], [-3.9, FZ + 2.4, 0.15, 0.15], [3.9, FZ + 2.4, 0.15, 0.15], [-3.6, FZ + 0.6, 0.4, 0.4], [3.6, FZ + 0.6, 0.4, 0.4]],
    door: [0, FZ + 2.9], map: [[0, 0, W, D]] };
};
TICKS.push((dt, t) => {   // địa cầu quay, chong chóng quay, cờ gió đưa (chỉ khi ở ngoài trời, gần trung tâm)
  const P = NATURE_GFX.P, S = NATURE_GFX.spin; if (!P || !P.ext || !S.globe || room || Math.hypot(player.position.x - P.x, player.position.z - P.z) > 70) return;
  S.globe.rotation.y += dt * 0.25; S.cups.rotation.y += dt * 3.2; S.vane.rotation.y = Math.sin(t * 0.4) * 0.9;
});
