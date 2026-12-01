/* EnglishVerse – ngoại thất OCEAN AQUARIUM (thuỷ cung, 01/12). Mỗi nơi 1 file (xem docs/TEAM.md).
   Ô đất cũ "Fish Pond" (CITY id "aquarium"). Toà nhà hiện đại cong như sóng: thân 18 × 14 m cao 5,6 m màu xanh biển,
   MÁI SÓNG lượn (khối đùn theo đường sin) + mái kính xanh lơ phía trên, mặt tiền: sảnh kính lớn giữa, tranh cá voi trắng-xanh bên trái,
   đàn cá bên phải, biển "OCEAN AQUARIUM"; mái hiên sóng trước cửa. Sân trước: TƯỢNG CÁ VOI nhảy lên khỏi con sóng (phun nước – hoạt cảnh),
   2 cột đèn bong bóng. Mặt tiền quay +z. Vật chuyển động (tia nước) gắn userData.flag để không bị gộp khối. */
const AQUA_EXT = { spout: [], P: null };
EXTERIORS_EXTRA["aquarium"] = function (g, P) {
  const W = 18, D = 14, H = 5.6, FZ = D / 2, BLUE = 0x1c8fa8, DEEP = 0x0b4a63, TEAL = 0x2bb3c0, WHITE = 0xf1f8fb, ppm = 22;
  lb(g, W, H, D, BLUE, 0, H / 2, 0);
  lb(g, W + 0.3, 0.45, D + 0.3, 0xdcecf2, 0, 0.22, 0);   // chân tường sáng
  // ---- mặt tiền: gradient biển + sóng + sảnh kính + tranh cá voi / đàn cá + biển tên ----
  const facade = skin(W, H, ppm, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#22a9c4"); gr.addColorStop(1, "#0c6e8a"); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.strokeStyle = "rgba(255,255,255,.22)"; x.lineWidth = 0.07;
    for (let k = 0; k < 6; k++) { x.beginPath(); for (let X = 0; X <= w; X += 0.25) { const Y = 1.2 + k * 0.78 + Math.sin(X * 0.7 + k) * 0.22; X ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
    // tranh cá voi (trái)
    x.fillStyle = "#e8f6fb"; x.beginPath(); x.ellipse(2.9, 3.5, 2.1, 0.85, -0.18, 0, 7); x.fill();
    x.beginPath(); x.moveTo(0.85, 3.05); x.quadraticCurveTo(0.3, 2.2, 0.55, 1.7); x.quadraticCurveTo(0.9, 2.4, 1.5, 2.75); x.quadraticCurveTo(1.7, 2.5, 2.1, 2.45); x.closePath(); x.fill();   // đuôi
    x.fillStyle = "#12839d"; x.beginPath(); x.ellipse(3.1, 3.85, 1.6, 0.42, -0.18, 0, Math.PI); x.fill();   // bụng sẫm
    x.fillStyle = "#0b4a63"; x.beginPath(); x.arc(4.35, 3.3, 0.1, 0, 7); x.fill();
    x.fillStyle = "rgba(255,255,255,.8)"; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(2.4 + i * 0.35, 1.9 - (i % 2) * 0.25, 0.1 + (i % 3) * 0.04, 0, 7); x.fill(); }   // tia nước
    // đàn cá (phải)
    const fish = (X, Y, s, c) => { x.fillStyle = c; x.beginPath(); x.ellipse(X, Y, 0.34 * s, 0.17 * s, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(X - 0.3 * s, Y); x.lineTo(X - 0.55 * s, Y - 0.17 * s); x.lineTo(X - 0.55 * s, Y + 0.17 * s); x.fill(); x.fillStyle = "#0b4a63"; x.beginPath(); x.arc(X + 0.17 * s, Y - 0.04 * s, 0.035 * s, 0, 7); x.fill(); };
    [[14.2, 2.4, 1.2, "#ffd43b"], [15.4, 3.1, 1, "#ff922b"], [16.6, 2.5, 1.1, "#ffd43b"], [14.8, 3.9, 0.9, "#ffffff"], [16.1, 4.0, 1.1, "#ff922b"], [13.6, 3.2, 0.8, "#e8f6fb"]].forEach(a => fish(...a));
    // sảnh kính giữa
    const gx = w / 2 - 3.4, gw = 6.8; x.fillStyle = "#0b4a63"; x.fillRect(gx - 0.15, 1.3, gw + 0.3, h - 1.3);
    const g2 = x.createLinearGradient(0, 1.4, 0, h); g2.addColorStop(0, "#d9f6ff"); g2.addColorStop(1, "#7fd6ec"); x.fillStyle = g2; x.fillRect(gx, 1.4, gw, h - 1.4);
    x.fillStyle = "#0b4a63"; for (let i = 1; i < 4; i++) x.fillRect(gx + i * gw / 4 - 0.04, 1.4, 0.08, h - 1.4); x.fillRect(gx, 3.1, gw, 0.07);
    x.fillStyle = "rgba(255,255,255,.35)"; x.beginPath(); x.moveTo(gx + 0.4, 1.4); x.lineTo(gx + 1.6, 1.4); x.lineTo(gx + 0.5, h); x.lineTo(gx - 0.3 + 0.4, h); x.fill();   // ánh phản chiếu
    x.fillStyle = "#0b4a63"; x.fillRect(w / 2 - 1.4, h - 2.6, 2.8, 2.6); x.fillStyle = "#bff0fb"; x.fillRect(w / 2 - 1.3, h - 2.5, 1.24, 2.5); x.fillRect(w / 2 + 0.06, h - 2.5, 1.24, 2.5);   // cửa kính đôi
    // biển tên
    x.fillStyle = "#08394f"; x.fillRect(w / 2 - 4.6, 0.3, 9.2, 0.85); x.fillStyle = "#4dd0e1"; x.fillRect(w / 2 - 4.6, 1.15, 9.2, 0.07);
    signText(x, "OCEAN AQUARIUM", w / 2, 0.73, 8.2, 0.62, "#ffffff");
  });
  face(g, facade, W, H, 0, H / 2, FZ + 0.02);
  // viền sóng ngang trên các mặt bên (dải trắng nhạt, dùng chung chất liệu)
  [0.9, 1.9, 2.9].forEach((y, i) => { lb(g, 0.06, 0.12, D, 0x5cc7da, W / 2 + 0.03, y + 0.8, 0); lb(g, 0.06, 0.12, D, 0x5cc7da, -W / 2 - 0.03, y + 0.8, 0); lb(g, W, 0.12, 0.06, 0x5cc7da, 0, y + 0.8, -FZ - 0.03); });
  // ---- MÁI SÓNG: khối đùn theo đường sin + mái kính xanh lơ ----
  const wave = (w, amp, k, ph, base) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); for (let X = -w / 2; X <= w / 2 + 0.01; X += 0.5) s.lineTo(X, base + amp * (1 + Math.sin(X * k + ph)) / 2); s.lineTo(w / 2, 0); s.lineTo(-w / 2, 0); return s; };
  const roofG = new THREE.ExtrudeGeometry(wave(W + 0.8, 1.5, 0.62, 0.4, 0.3), { depth: D + 0.8, bevelEnabled: false }); roofG.translate(0, 0, -(D + 0.8) / 2);
  const roof = new THREE.Mesh(roofG, mat(TEAL)); roof.position.y = H; g.add(roof);
  const glassG = new THREE.ExtrudeGeometry(wave(W - 3, 1.3, 0.62, 0.4 + 1.2, 0.2), { depth: D - 3, bevelEnabled: false }); glassG.translate(0, 0, -(D - 3) / 2);
  const glass = new THREE.Mesh(glassG, mat(0x9fe8f7, { transparent: true, opacity: 0.62 })); glass.position.set(0, H + 1.7, 0); g.add(glass);
  for (let i = -3; i <= 3; i++) lb(g, 0.1, 0.07, D - 3, 0xf1f8fb, i * 2.2, H + 2.2 + 0.7 * Math.sin(i * 2.2 * 0.62 + 1.6), 0).material = mat(0xf1f8fb);   // nẹp mái kính
  // ---- mái hiên sóng trước cửa + 2 cột ----
  const canG = new THREE.ExtrudeGeometry(wave(8.4, 0.5, 1.3, 0, 0.18), { depth: 3.4, bevelEnabled: false }); canG.translate(0, 0, -1.7);
  const can = new THREE.Mesh(canG, mat(DEEP)); can.position.set(0, 3.3, FZ + 1.7); g.add(can);
  [-3.8, 3.8].forEach(dx => lc(g, 0.13, 0.13, 3.3, WHITE, dx, 1.65, FZ + 3.1, 10));
  lb(g, 7.6, 0.14, 3.2, 0xcfe3ea, 0, 0.07, FZ + 1.7);   // bậc thềm
  // ---- sân trước: TƯỢNG CÁ VOI nhảy khỏi con sóng ----
  const SX = -6.3, SZ = FZ + 3.6;
  lc(g, 1.9, 2.2, 0.5, 0xcfe3ea, SX, 0.25, SZ, 24);
  const sea = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.8, 0.9, 20), mat(0x1c8fa8)); sea.position.set(SX, 0.95, SZ); g.add(sea);
  for (let i = 0; i < 9; i++) { const a = i * 0.7, b = new THREE.Mesh(new THREE.SphereGeometry(0.42 + (i % 3) * 0.1, 10, 8), mat(0xe8f6fb)); b.position.set(SX + Math.cos(a) * 1.5, 1.4 + (i % 2) * 0.15, SZ + Math.sin(a) * 1.5); g.add(b); }   // bọt sóng
  lc(g, 0.28, 0.35, 1.8, 0x1c6c88, SX, 1.8, SZ, 10);   // trụ giấu trong thân cá
  const whale = new THREE.Group(); whale.position.set(SX, 3.1, SZ); whale.rotation.set(0, 0.5, 0.55); g.add(whale);   // đầu ngẩng lên
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat(0x1c6c88)); body.scale.set(2.2, 0.85, 0.85); whale.add(body);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), mat(0xe8f6fb)); bell.scale.set(1.9, 0.5, 0.8); bell.position.set(0.15, -0.38, 0); whale.add(bell);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.8, 10), mat(0x1c6c88)); tail.rotation.z = Math.PI / 2; tail.position.set(-2.7, 0.15, 0); whale.add(tail);
  [-1, 1].forEach(s => { const f = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.1, 0.95), mat(0x1c6c88)); f.position.set(-3.65, 0.4, s * 0.55); f.rotation.set(0, s * 0.45, 0.2); whale.add(f);   // đuôi ngang
    const fl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.35), mat(0x1c6c88)); fl.position.set(0.7, -0.5, s * 0.8); fl.rotation.set(s * 0.5, 0, 0.35); whale.add(fl);   // vây ngực
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), mat(0x0b2a38)); eye.position.set(1.55, 0.1, s * 0.68); whale.add(eye); });
  // tia nước phun từ lỗ thở (hoạt cảnh)
  AQUA_EXT.spout = [];
  for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), new THREE.MeshBasicMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.75 })); s.userData.flag = true; s.userData.ph = i / 7; s.position.set(SX, 4.6, SZ); g.add(s); AQUA_EXT.spout.push(s); }
  AQUA_EXT.base = { x: SX, y: 4.5, z: SZ };
  // ---- 2 cột đèn bong bóng + chậu cây hai bên lối ----
  [[-8.3, FZ + 2.4], [8.3, FZ + 2.4]].forEach(([x, z]) => { lc(g, 0.08, 0.1, 2.6, 0xdcecf2, x, 1.3, z, 8); [[0, 2.8, 0.34], [0.2, 3.2, 0.22], [-0.15, 3.5, 0.16]].forEach(([dx, y, r]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ color: 0xbff0fb })); b.position.set(x + dx, y, z); g.add(b); }); });
  [[-3.4, FZ + 0.7], [3.4, FZ + 0.7]].forEach(([x, z]) => { lc(g, 0.38, 0.3, 0.6, 0x0b4a63, x, 0.3, z, 12); const p = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), mat(0x2f9e44)); p.position.set(x, 0.95, z); g.add(p); });
  const tag = textPlate("Sea animals · Coral reef · Glass tunnel", 6.2, 0.4, "#08394f", "#bff0fb"); tag.position.set(0, 3.55, FZ + 3.42); tag.rotation.x = 0.15; g.add(tag);
  AQUA_EXT.P = P;
  return { solids: [[0, 0, W / 2, D / 2], [SX, SZ, 1.9, 1.9], [-3.8, FZ + 3.1, 0.15, 0.15], [3.8, FZ + 3.1, 0.15, 0.15], [-3.4, FZ + 0.7, 0.4, 0.4], [3.4, FZ + 0.7, 0.4, 0.4]],
    door: [0, FZ + 2.9], map: [[0, 0, W, D]] };
};
TICKS.push((dt, t) => {   // tia nước của tượng cá voi (chỉ khi ở ngoài trời, gần thuỷ cung)
  const P = AQUA_EXT.P, S = AQUA_EXT.spout; if (!P || !P.ext || !S.length || room || Math.hypot(player.position.x - P.x, player.position.z - P.z) > 70) return;
  S.forEach(s => { const f = (t * 0.45 + s.userData.ph) % 1, b = AQUA_EXT.base; s.position.set(b.x + Math.sin(s.userData.ph * 40) * 0.12 * f, b.y + Math.sin(f * Math.PI) * 1.5 + f * 0.2, b.z + Math.cos(s.userData.ph * 40) * 0.12 * f); const k = 0.5 + Math.sin(f * Math.PI) * 0.8; s.scale.setScalar(k); });
});
