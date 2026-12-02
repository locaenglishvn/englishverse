/* EnglishVerse – ngoại thất VERSE MEGA STADIUM (CITY id "stadium", exterior "megastadium", ô 80 × 56 m, 02/12 đợt 5). Mỗi nơi 1 file (xem docs/TEAM.md).
   Sân vận động hiện đại hình bầu dục 72 × 42 m cao 15 m: mặt đứng LAM MÀU (xanh – ngọc – vàng – cam – đỏ – tím) + dải đèn LED, chân bệ bê tông;
   MÁI CÁNH BUỒM trắng nghiêng vào trong (có mắt trời kính ở giữa) + 2 VÒNG CUNG THÉP TRẮNG bắc ngang mái (cao tới 27 m); phía sau khối kỹ thuật.
   SẢNH VÀO kính (nhô ra trước, chỗ vào = door [0, 29.5]) có mái hiên, biển lớn "VERSE MEGA STADIUM" + 2 màn hình LED trên cột; 4 CỘT ĐÈN PHA ở góc (đèn sáng).
   QUẢNG TRƯỜNG trước cửa: nền lát có vạch đường chạy, 2 TƯỢNG vận động viên chạy trên bệ, 4 CỘT CỜ thể thao (cờ màu, không quốc kỳ – bay nhẹ qua TICKS), 2 quầy bán vé, hàng cây.
   Toạ độ trong file: mặt tiền quay +z (tức quay ra đường phía nam của thế giới, nơi Coach Kai đứng), giữa ô ở (0, 0). Chừa trống chỗ NPC Coach Kai (x -7 / 7, z 30,4) và chỗ đứng trước cửa. Không logo / tên CLB thật. */
const STADIUM_X = { P: null, flags: [] };
EXTERIORS_EXTRA["megastadium"] = function (g0, P) {
  const g = new THREE.Group(); g.rotation.y = Math.PI; g0.add(g);   // ô có door "north" (engine xoay π): xoay thêm π để MẶT TIỀN quay ra đường phía nam (world +z); solids / door trả về theo hệ ngoài (đảo dấu x, z)
  const W = P.w || 80, D = P.d || 56, H = 15, RX = 36, RZ = 21, FZ = D / 2, YEL = 0xfab005, DARK = 0x2c3447, NAVY = 0x1b2a4a;
  const ell = (rx, rz, ry, geo, material, y) => { const m = new THREE.Mesh(geo, material); m.scale.set(rx, ry, rz); m.position.y = y; g.add(m); return m; };
  const zEll = x => RZ * Math.sqrt(Math.max(0, 1 - (x / RX) * (x / RX)));
  // ---- bệ + thân bầu dục (mặt đứng lam màu, texture lặp theo chu vi) ----
  const podium = ell(RX + 2.2, RZ + 2.2, 1, new THREE.CylinderGeometry(1, 1, 1, 56), mat(0xc9d1db), 0.5); podium.userData.flat = false;
  const lam = skin(4, H, 16, (x, w, h) => {
    x.fillStyle = "#f1f4f8"; x.fillRect(0, 0, w, h); const cols = ["#1c7ed6", "#12b886", "#fab005", "#f76707", "#e03131", "#7048e8", "#1c7ed6", "#12b886"];
    for (let i = 0; i < 8; i++) { x.fillStyle = cols[i]; x.fillRect(i * 0.5, 2.4, 0.42, 9.2); x.fillStyle = "rgba(255,255,255,.4)"; x.fillRect(i * 0.5, 2.4, 0.1, 9.2); x.fillStyle = "rgba(0,0,0,.18)"; x.fillRect(i * 0.5 + 0.34, 2.4, 0.08, 9.2); }
    x.fillStyle = "#2c3447"; x.fillRect(0, 0, w, 2.4); x.fillStyle = "#fab005"; x.fillRect(0, 2.4, w, 0.2); x.fillStyle = "#2c3447"; x.fillRect(0, 11.6, w, 3.4);
    for (let i = 0; i < 8; i++) { x.fillStyle = "#ffe8a3"; x.fillRect(i * 0.5 + 0.05, 12.7, 0.32, 0.5); } x.fillStyle = "#fff"; x.fillRect(0, 11.55, w, 0.12);
    x.fillStyle = "#cfe8ff"; for (let i = 0; i < 2; i++) x.fillRect(i * 2 + 0.2, 0.5, 1.6, 1.4);
  }); lam.wrapS = lam.wrapT = THREE.RepeatWrapping; lam.repeat.set(46, 1);
  const body = ell(RX, RZ, H, new THREE.CylinderGeometry(1, 1, 1, 72, 1, true), new THREE.MeshLambertMaterial({ map: lam }), H / 2 + 1); body.position.y = 1;  body.position.y = H / 2 + 1;
  // ---- mái cánh buồm trắng nghiêng vào trong + mắt trời ----
  const sail = skin(4, 4, 12, (x, w, h) => { x.fillStyle = "#f8fafc"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c8d3e0"; x.lineWidth = 0.06; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); }); sail.wrapS = sail.wrapT = THREE.RepeatWrapping; sail.repeat.set(36, 2);
  const roofM = new THREE.MeshLambertMaterial({ map: sail, side: THREE.DoubleSide });
  ell(RX + 0.6, RZ + 0.6, 4.2, new THREE.CylinderGeometry(0.64, 1, 1, 72, 1, true), roofM, H + 1 + 2.1);
  { const rim = ell(RX + 1.0, RZ + 1.0, 0.5, new THREE.CylinderGeometry(1, 1, 1, 72, 1, true), mat(0xe9eef5), H + 1 + 0.25); rim.material = rim.material; }
  const eye = ell(RX * 0.64, RZ * 0.64, 1, new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: 0x9ed8ff }), H + 1 + 4.0); eye.rotation.x = -Math.PI / 2; eye.userData.flat = true;
  { const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 72), mat(0xffffff)); ring.rotation.x = Math.PI / 2; ring.scale.set(RX * 0.64, RZ * 0.64, 1); ring.position.y = H + 5.1; g.add(ring); }
  // vòng cung thép trắng (2 cái bắc chéo nhau)
  const arch = (R, tube, sy, ry, y0) => { const m = new THREE.Mesh(new THREE.TorusGeometry(R, tube, 8, 56, Math.PI), mat(0xffffff)); m.scale.set(1, sy, 1); m.rotation.y = ry; m.position.y = y0; g.add(m); return m; };
  arch(RX + 0.5, 0.55, 0.36, 0, H + 1.0); arch(RZ + 0.5, 0.5, 0.52, Math.PI / 2, H + 1.0);
  [[-RX - 0.5, 0], [RX + 0.5, 0], [0, -RZ - 0.5], [0, RZ + 0.5]].forEach(([x, z]) => lb(g, 1.4, 2.4, 1.4, 0x8f9bae, x, H + 1.0, z));
  // khối kỹ thuật sau lưng + ống thông gió trên mái
  lb(g, 22, 5, 5, 0xdde3ea, 0, 2.5, -RZ - 3.8); lb(g, 22.4, 0.3, 5.4, 0x8f9bae, 0, 5.1, -RZ - 3.8); [-7, 0, 7].forEach(x => lc(g, 0.8, 0.8, 1.4, 0x6b7380, x, 5.9, -RZ - 3.8, 10));
  // ---- SẢNH VÀO kính (nhô ra trước) + mái hiên + biển ----
  const glass = skin(16, 9, 14, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#dff3ff"); gr.addColorStop(1, "#8fc8e8"); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.fillStyle = "#2c3447"; for (let i = 0; i <= 8; i++) x.fillRect(i * 2 - 0.08, 0, 0.16, h); x.fillRect(0, 0, w, 0.25); x.fillRect(0, 3.6, w, 0.12); x.fillRect(0, h - 0.3, w, 0.3);
    x.fillStyle = "#1b2a4a"; x.fillRect(w / 2 - 3.6, 3.7, 7.2, h - 3.7); const dg = x.createLinearGradient(0, 3.7, 0, h); dg.addColorStop(0, "#f2fbff"); dg.addColorStop(1, "#bfe3f5"); x.fillStyle = dg; x.fillRect(w / 2 - 3.4, 3.9, 3.3, h - 3.9); x.fillRect(w / 2 + 0.1, 3.9, 3.3, h - 3.9);
    x.fillStyle = "#2b8a3e"; x.fillRect(w / 2 - 1.4, 2.4, 2.8, 0.8); signText(x, "WELCOME", w / 2, 2.8, 2.6, 0.55, "#fff"); });
  const AT = FZ - 1.5;   // mặt trước sảnh z = 26.5
  const atr = lb(g, 16, 9, 7, 0xdfe6ee, 0, 5.5, AT - 3.5 + 0.0); atr.position.y = 5.5;
  face(g, glass, 16, 9, 0, 5.5, AT + 0.03);
  lb(g, 17.2, 0.5, 4.2, 0xffffff, 0, 10.2, AT + 1.4); lb(g, 17.2, 0.3, 0.3, YEL, 0, 9.9, AT + 3.4); [-8, 8].forEach(x => lb(g, 0.4, 6.2, 0.4, 0xdee2e6, x, 3.1 + 1.0, AT + 3.2));
  lb(g, 24, 6, 1.4, NAVY, 0, 13.6, AT - 3.0); lb(g, 24.6, 0.4, 1.6, YEL, 0, 16.7, AT - 3.0); lb(g, 24.6, 0.3, 1.6, YEL, 0, 10.6, AT - 3.0);
  { const plate = textPlate("VERSE MEGA STADIUM", 21.6, 3.2, "#1b2a4a", "#ffd43b"); plate.position.set(0, 14.0, AT - 2.28); g.add(plate); const sub = textPlate("⚽ 🏊 🏀 🏃 🏋️ 🥊 ⚽", 14, 1.4, "#1b2a4a", "#ffffff"); sub.position.set(0, 11.9, AT - 2.28); g.add(sub); }
  // ---- 4 cột đèn pha ở góc ----
  const GLOW = new THREE.MeshBasicMaterial({ color: 0xfffbe6 });
  [[-RX - 2.5, -RZ - 1.5], [RX + 2.5, -RZ - 1.5], [-RX - 2.5, RZ - 3], [RX + 2.5, RZ - 3]].forEach(([x, z]) => { lb(g, 0.7, 24, 0.7, 0x8f9bae, x, 12, z); lb(g, 1.6, 0.5, 1.6, 0x495057, x, 0.25, z);
    lb(g, 5.2, 3.2, 0.5, 0x495057, x, 24.6, z); for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.8, 0.15), GLOW); l.position.set(x - 1.9 + a * 1.27, 23.6 + b * 1.0, z + 0.32); g.add(l); } });
  // ---- QUẢNG TRƯỜNG ----
  { const pv = skin(80, 8, 10, (x, w, h) => { x.fillStyle = "#d8dee6"; x.fillRect(0, 0, w, h); for (let X = 0; X < w; X += 2) { x.fillStyle = Math.round(X / 2) % 2 ? "#cfd6df" : "#dde3ea"; x.fillRect(X, 0, 2, h); } x.fillStyle = "#c9573b"; x.fillRect(0, 0.8, w, 0.9); x.fillRect(0, h - 1.7, w, 0.9); x.fillStyle = "#fff"; x.fillRect(0, 1.7, w, 0.08); x.fillRect(0, h - 1.78, w, 0.08); x.fillRect(0, 0.72, w, 0.08);
      x.fillStyle = "#c9573b"; x.fillRect(w / 2 - 4, 0, 8, h); x.fillStyle = "#fff"; for (let i = 1; i < 4; i++) x.fillRect(w / 2 - 4 + i * 2, 0, 0.06, h); });
    const pm = new THREE.Mesh(new THREE.PlaneGeometry(80, 8), new THREE.MeshLambertMaterial({ map: pv })); pm.rotation.x = -Math.PI / 2; pm.position.set(0, 0.04, FZ - 4 + 0.6); pm.userData.flat = true; g.add(pm); }
  // tượng vận động viên chạy (2 bên)
  const runner = (x, z, ry, col) => { lb(g, 3.0, 1.4, 2.6, 0xe9ecef, x, 0.7, z); lb(g, 3.2, 0.25, 2.8, 0x495057, x, 1.45, z); const t = new THREE.Group(); t.position.set(x, 1.6, z); t.rotation.y = ry; g.add(t);
    const part = (w, h, d, px, py, pz, rx, rz) => { const m = lb(t, w, h, d, col, px, py, pz); m.rotation.x = rx || 0; m.rotation.z = rz || 0; return m; };
    part(0.9, 1.6, 0.6, 0, 3.0, 0, 0.35, 0); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), mat(col)); hd.position.set(0, 4.15, 0.35); t.add(hd);
    part(0.42, 1.8, 0.45, -0.3, 1.6, -0.9, -0.7, 0); part(0.42, 1.7, 0.45, 0.3, 1.5, 0.8, 0.5, 0); part(0.3, 1.3, 0.3, -0.7, 3.3, 0.4, 0.9, 0.3); part(0.3, 1.3, 0.3, 0.8, 3.8, 0.2, 0.2, -0.9);
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.14, 0.7, 10), mat(0xffd43b)); tr.position.set(1.15, 4.7, 0.2); t.add(tr); lb(t, 0.1, 0.5, 0.1, 0xffd43b, 1.15, 4.1, 0.2); };
  runner(-12, 25, 0.0, 0xd9a441); runner(12, 25, 0.0, 0xd9a441);
  // cột cờ thể thao (cờ màu bay nhẹ)
  STADIUM_X.flags = [];
  [[-17, "#e03131", "#fab005"], [-23, "#1c7ed6", "#f8f9fa"], [17, "#2f9e44", "#fab005"], [23, "#7048e8", "#f8f9fa"]].forEach(([x, c1, c2], i) => {
    lc(g, 0.12, 0.14, 12, 0xdee2e6, x, 6, 27.4, 8); lc(g, 0.2, 0.2, 0.4, 0xd9a441, x, 12.2, 27.4, 8); lb(g, 0.8, 0.2, 0.8, 0x495057, x, 0.1, 27.4);
    const ft = skin(3, 1.8, 24, (cx, w, h) => { cx.fillStyle = c1; cx.fillRect(0, 0, w, h); cx.fillStyle = c2; for (let j = 0; j < 3; j++) cx.fillRect(0, j * h / 3 + h / 6, w, h / 6); cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(w / 2, h / 2, 0.45, 0, 7); cx.fill(); });
    const fm = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.8), new THREE.MeshLambertMaterial({ map: ft, side: THREE.DoubleSide })); fm.position.set(x + 1.6, 10.8, 27.4); fm.userData.flag = true; g.add(fm); STADIUM_X.flags.push({ m: fm, ph: i * 1.7 }); });
  // màn hình LED trên cột
  [-29, 29].forEach(x => { lb(g, 0.3, 5, 0.3, 0x495057, x, 2.5, 26); lb(g, 6.4, 3.8, 0.4, DARK, x, 6.6, 26);
    const sc = skin(6, 3.4, 40, (cx, w, h) => { const gr = cx.createLinearGradient(0, 0, w, h); gr.addColorStop(0, x < 0 ? "#1864ab" : "#c92a2a"); gr.addColorStop(1, x < 0 ? "#1c7ed6" : "#f76707"); cx.fillStyle = gr; cx.fillRect(0, 0, w, h); signText(cx, x < 0 ? "MATCH DAY" : "COME & PLAY", w / 2, h / 2 - 0.3, w * 0.86, 0.9, "#fff"); signText(cx, "OPEN EVERY DAY", w / 2, h - 0.6, w * 0.7, 0.4, "#ffd43b"); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.4), new THREE.MeshBasicMaterial({ map: sc })); m.position.set(x, 6.6, 26.22); m.userData.flat = true; g.add(m); });
  // quầy bán vé + hàng cây + ghế
  [-31, 31].forEach(x => { lb(g, 3.2, 2.6, 2.4, 0xf1f3f5, x, 1.3, 22.5); lb(g, 3.8, 0.2, 3.2, x < 0 ? 0x1c7ed6 : 0xe03131, x, 2.8, 22.8); lb(g, 2.0, 1.0, 0.1, 0x74c0fc, x, 1.6, 23.72); lb(g, 3.2, 0.12, 0.8, 0x868e96, x, 1.1, 23.9); });
  [[-34, 26.5], [-27, 26.8], [-12.5, 21.8], [12.5, 21.8], [27, 26.8], [34, 26.5], [-35.5, 12], [35.5, 12]].forEach(([x, z], i) => { lc(g, 0.22, 0.28, 2.6, 0x7a5230, x, 1.3, z, 8); const c = new THREE.Mesh(new THREE.SphereGeometry(1.7 + (i % 3) * 0.2, 9, 7), mat(i % 2 ? 0x37b24d : 0x2f9e44)); c.position.set(x, 3.9, z); g.add(c); lb(g, 1.1, 0.3, 1.1, 0x868e96, x, 0.15, z); });
  [[-6, 23.0], [6, 23.0]].forEach(([x, z]) => { lb(g, 2.0, 0.12, 0.6, 0x1c7ed6, x, 0.5, z); lb(g, 0.1, 0.5, 0.5, 0x495057, x - 0.8, 0.25, z); lb(g, 0.1, 0.5, 0.5, 0x495057, x + 0.8, 0.25, z); lb(g, 2.0, 0.5, 0.1, 0x1c7ed6, x, 0.85, z - 0.25); });
  STADIUM_X.P = P;
  // ---- chắn đúng khối: bầu dục chia thành các dải, sảnh, khối kỹ thuật, bệ tượng, cột, quầy ----
  const SOL = []; for (let x0 = -RX; x0 < RX - 0.1; x0 += 6) { const xm = x0 + 3, hd = Math.min(zEll(Math.abs(xm) + 3 > RX ? RX - 0.3 : Math.abs(xm) + 3), RZ) + 0.2; SOL.push([xm, 0, 3.0, Math.max(hd, 1.5)]); }
  SOL.push([0, AT - 3.5, 8, 3.5], [0, -RZ - 3.8, 11, 2.6], [-12, 25, 1.6, 1.4], [12, 25, 1.6, 1.4], [-31, 22.5, 1.7, 1.3], [31, 22.5, 1.7, 1.3], [-29, 26, 0.3, 0.3], [29, 26, 0.3, 0.3]);
  [[-RX - 2.5, -RZ - 1.5], [RX + 2.5, -RZ - 1.5], [-RX - 2.5, RZ - 3], [RX + 2.5, RZ - 3]].forEach(([x, z]) => SOL.push([x, z, 0.4, 0.4]));
  [-17, -23, 17, 23].forEach(x => SOL.push([x, 27.4, 0.2, 0.2]));
  return { solids: SOL.map(o => [-o[0], -o[1], o[2], o[3]]), door: [0, -(FZ + 1.5)], map: [[0, 0, W, D]] };
};
(function () {   // cờ bay nhẹ (chỉ chạy khi đứng ngoài trời, gần sân vận động)
  TICKS.push((dt, t) => {
    const P = STADIUM_X.P; if (!P || !P.ext || (typeof room !== "undefined" && room) || typeof player === "undefined" || Math.hypot(player.position.x - P.x, player.position.z - P.z) > 90) return;
    STADIUM_X.flags.forEach(f => { f.m.rotation.y = Math.sin(t * 2 + f.ph) * 0.3; f.m.scale.x = 0.92 + Math.sin(t * 3 + f.ph) * 0.07; });
  });
})();
