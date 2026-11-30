/* EnglishVerse – ngoại thất ĐÀI THIÊN VĂN (City Observatory, 01/12). Mỗi nơi 1 file (xem docs/TEAM.md).
   Ô đất cũ "Space Center" ở Tech Valley (CITY id "observatory"). Nhiệm vụ danh nhân chương 4: Galileo, Hubble, Armstrong.
   Thân nhà trắng 2 tầng 16 × 12 m, sảnh kính, biển "CITY OBSERVATORY"; trên mái: tháp tròn + MÁI VÒM BẠC có khe mở,
   ống kính thiên văn ló ra ngoài, vòm xoay chậm (userData.flag: không gộp khối). Sân trước: tượng Sao Thổ, đồng hồ mặt trời. */
EXTERIORS_EXTRA["observatory"] = function (g, P) {
  const W = 16, D = 12, H = 5.4, WHITE = 0xf1f3f5, NAVY = 0x1b2a4a, SILVER = 0xdfe6ee, ppm = 24;
  lb(g, W, H, D, WHITE, 0, H / 2, 0);
  const stars = (x, X, Y, w, h, n) => { x.fillStyle = "#16233f"; x.fillRect(X, Y, w, h); x.fillStyle = "#fff6c8"; for (let i = 0; i < n; i++) { const s = 0.03 + (i % 3) * 0.02; x.fillRect(X + (i * 0.618 * w) % w, Y + (i * 0.377 * h + i * 0.13) % h, s, s); } };
  const facade = skin(W, H, ppm, (x, w, h) => {
    x.fillStyle = "#f1f3f5"; x.fillRect(0, 0, w, h); x.fillStyle = "#dee2e6"; for (let X = 0; X < w; X += 2) x.fillRect(X, 0, 0.04, h);   // tấm ốp
    x.fillStyle = "#1b2a4a"; x.fillRect(0, 0, w, 0.35); x.fillStyle = "#4dabf7"; x.fillRect(0, 0.35, w, 0.08);   // diềm mái
    for (const X of [0.8, 3.6, w - 5.6, w - 2.8]) { stars(x, X, 0.9, 1.8, 1.4, 9); stars(x, X, 3, 1.8, 1.6, 9); x.strokeStyle = "#adb5bd"; x.lineWidth = 0.06; x.strokeRect(X, 0.9, 1.8, 1.4); x.strokeRect(X, 3, 1.8, 1.6); }
    // sảnh kính giữa
    x.fillStyle = "#a5d8ff"; x.fillRect(w / 2 - 2.6, 1.6, 5.2, h - 1.6); x.fillStyle = "#74c0fc"; for (let X = w / 2 - 2.6; X < w / 2 + 2.6; X += 1.3) x.fillRect(X, 1.6, 0.06, h - 1.6); x.fillRect(w / 2 - 2.6, 3.2, 5.2, 0.06);
    x.fillStyle = "#1b2a4a"; x.fillRect(w / 2 - 1, h - 2.5, 2, 2.5); x.fillStyle = "#4dabf7"; x.fillRect(w / 2 - 0.04, h - 2.5, 0.08, 2.5);   // cửa đôi
    // biển tên + biểu tượng hành tinh
    x.fillStyle = "#1b2a4a"; x.fillRect(w / 2 - 4, 0.55, 8, 0.85); signText(x, "CITY OBSERVATORY", w / 2 + 0.3, 0.98, 6.6, 0.6, "#ffffff");
    x.fillStyle = "#ffd43b"; x.beginPath(); x.arc(w / 2 - 3.5, 0.98, 0.25, 0, 7); x.fill(); x.strokeStyle = "#ffd43b"; x.lineWidth = 0.05; x.beginPath(); x.ellipse(w / 2 - 3.5, 0.98, 0.42, 0.12, -0.3, 0, 7); x.stroke();
  });
  face(g, facade, W, H, 0, H / 2, D / 2 + 0.02);
  const side = skin(D, H, 16, (x, w, h) => { x.fillStyle = "#f1f3f5"; x.fillRect(0, 0, w, h); x.fillStyle = "#1b2a4a"; x.fillRect(0, 0, w, 0.35); for (let X = 1; X < w - 1.5; X += 2.6) { stars(x, X, 1, 1.6, 1.3, 7); stars(x, X, 3, 1.6, 1.5, 7); } });
  face(g, side, D, H, W / 2 + 0.02, H / 2, 0, Math.PI / 2); face(g, side, D, H, -W / 2 - 0.02, H / 2, 0, -Math.PI / 2); face(g, side, D, H, 0, H / 2, -D / 2 - 0.02, Math.PI).scale.x = W / D;
  // mái phẳng + lan can
  lb(g, W + 0.4, 0.3, D + 0.4, NAVY, 0, H + 0.15, 0);
  [[0, D / 2], [0, -D / 2]].forEach(([x, z]) => lb(g, W, 0.08, 0.08, 0xadb5bd, x, H + 1.1, z)); [[W / 2, 0], [-W / 2, 0]].forEach(([x, z]) => lb(g, 0.08, 0.08, D, 0xadb5bd, x, H + 1.1, z));
  for (let X = -W / 2; X <= W / 2; X += 1.6) { lb(g, 0.06, 0.8, 0.06, 0xadb5bd, X, H + 0.7, D / 2); lb(g, 0.06, 0.8, 0.06, 0xadb5bd, X, H + 0.7, -D / 2); }
  // tháp tròn + mái vòm bạc xoay (khe mở + ống kính ló ra)
  const TZ = -1.2, R = 4.2, TH = 2.6;
  lc(g, R, R, TH, 0xe9ecef, 0, H + 0.3 + TH / 2, TZ, 32); lc(g, R + 0.15, R + 0.15, 0.25, NAVY, 0, H + 0.3 + TH, TZ, 32);
  const dome = new THREE.Group(); dome.position.set(0, H + 0.45 + TH, TZ); g.add(dome);
  const slit = 0.55;
  const shell = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 14, Math.PI / 2 + slit / 2, Math.PI * 2 - slit, 0, Math.PI / 2), mat(SILVER, { side: THREE.DoubleSide })); dome.add(shell);
  const inner = new THREE.Mesh(new THREE.SphereGeometry(R - 0.15, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x1a1f2b, { side: THREE.BackSide })); dome.add(inner);
  for (let i = 1; i < 4; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(R + 0.02, 0.05, 4, 40, Math.PI), mat(0xc5ccd6)); rib.rotation.y = i * Math.PI / 4 + Math.PI / 2; dome.add(rib); }
  const tube = new THREE.Group(); tube.position.set(0, 1, 0); tube.rotation.x = -0.75; dome.add(tube);   // ống kính chĩa qua khe (khe hướng +z)
  const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 5.2, 16), mat(0xf8f9fa)); tb.rotation.x = Math.PI / 2; tb.position.z = 2; tube.add(tb);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 16), mat(NAVY)); rim.rotation.x = Math.PI / 2; rim.position.z = 4.5; tube.add(rim);
  dome.traverse(o => o.userData.flag = true);
  // ăng-ten chảo nhỏ trên mái
  lc(g, 0.08, 0.08, 1.4, 0x868e96, W / 2 - 1.4, H + 1, D / 2 - 1.4, 8);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.75, 16, 8, 0, Math.PI * 2, 0, 0.9), mat(0xffffff, { side: THREE.DoubleSide })); dish.position.set(W / 2 - 1.4, H + 1.9, D / 2 - 1.4); dish.rotation.x = 2.3; g.add(dish);
  // mái sảnh + bậc thềm
  lb(g, 6.4, 0.25, 2.2, NAVY, 0, 3.15, D / 2 + 1.1); [-2.9, 2.9].forEach(dx => lc(g, 0.1, 0.1, 3, 0xadb5bd, dx, 1.5, D / 2 + 2, 8));
  lb(g, 6.6, 0.15, 2.4, 0xced4da, 0, 0.075, D / 2 + 1.2);
  // sân trước: tượng Sao Thổ + đồng hồ mặt trời
  const SX = -5.4, SZ = D / 2 + 3;
  lc(g, 0.7, 0.9, 1.2, 0xced4da, SX, 0.6, SZ, 16);
  const sat = new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 14), mat(0xf2c879)); sat.position.set(SX, 2.05, SZ); g.add(sat);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1, 1.5, 32), mat(0xe0b862, { side: THREE.DoubleSide })); ring.position.set(SX, 2.05, SZ); ring.rotation.x = -Math.PI / 2 + 0.45; g.add(ring);
  const DX = 5.4, DZ = D / 2 + 3;
  lc(g, 0.55, 0.65, 0.9, 0xced4da, DX, 0.45, DZ, 16); lc(g, 0.6, 0.6, 0.05, 0xc9a227, DX, 0.93, DZ, 24);
  const gn = lb(g, 0.04, 0.5, 0.5, 0x495057, DX, 1.12, DZ); gn.rotation.x = 0.6;
  const tag = textPlate("Galileo · Hubble · Armstrong", 3.2, 0.42, "#1b2a4a", "#ffd43b"); tag.position.set(0, 3.6, D / 2 + 2.21); g.add(tag);
  OBS_FX.dome = dome; OBS_FX.P = P;
  return { solids: [[0, 0, W / 2, D / 2], [SX, SZ, 1, 1], [DX, DZ, 0.7, 0.7], [-2.9, D / 2 + 2, 0.15, 0.15], [2.9, D / 2 + 2, 0.15, 0.15]],
    door: [0, D / 2 + 2.9], map: [[0, 0, W, D]] };
};
const OBS_FX = { dome: null, P: null };
TICKS.push((dt, t) => { const P = OBS_FX.P; if (!OBS_FX.dome || room || Math.hypot(player.position.x - P.x, player.position.z - P.z) > 90) return; OBS_FX.dome.rotation.y = Math.sin(t * 0.08) * 0.9; });
