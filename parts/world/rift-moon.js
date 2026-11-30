/* ===== MẶT TRĂNG NHỎ – THE MOON (bản đồ riêng, 01/12; nhiệm vụ Armstrong) =====
   Khu "noCityGate": KHÔNG có cổng vết rách ngoài thành phố. Lối vào duy nhất = CỔNG MẶT TRĂNG trong Đài Thiên Văn (nút "🌕 Go to the Moon" → RIFTS.enter("moon")).
   Về: đi vào cổng xanh "Back to Earth" ở phía đông nam bản đồ → đứng trước cửa Đài Thiên Văn (D.exit).
   Toạ độ cục bộ: khu 120 × 120 m (lx, lz ∈ −60…60, đi được tới ±56), bắc = −z, tâm ở thế giới (2300, 0). Vào khu: đứng ở (6, 34) nhìn về phía bắc (tàu đổ bộ).
   Bố cục: giữa = bãi đáp (tàu đổ bộ kiểu Eagle, cờ trắng "EV", dấu ủng từ thang tàu ra, xe tự hành, gương phản xạ laser, máy đo địa chấn, HỘP MẪU ĐÁ ở phía tây tàu);
   mặt đất xám có hố va chạm (vẽ trên 1 tấm ảnh + vành nổi), đá rải rác, núi thấp quanh xa, trời đen đầy sao, TRÁI ĐẤT xanh lơ lửng.
   "Trọng lực 1/6" (chỉ hiển thị, không đổi tốc độ / dữ liệu): người chơi nhún lên xuống chậm khi đi (cao ~0,55 m), bụi xám bay chậm quanh chân.
   Không có quái. Nhịp riêng (sao, Trái Đất, nhún, bụi) nằm trong tickers của rifts.js; chỉ chạy khi đang ở khu. */
(function () {
  if (typeof RIFTS === "undefined") return;
  const OX = 2300, OZ = 0, EDGE = 56;
  const C = { dust: 0x8d8d92, rock: 0x7a7a80, rockL: 0xa9a9b0, rim: 0xa5a5ab, gold: 0xc99a2e, goldL: 0xe0b84a, silver: 0xd5d8dc, grey: 0x9aa0a6, dark: 0x30343a, black: 0x15171a, orange: 0xff8a1f };
  const CRATERS = [[-34, -24, 9], [30, -34, 12], [38, 14, 6], [-40, 22, 7], [-8, -42, 5], [12, 30, 4], [-26, 44, 8], [46, -8, 4], [-48, -2, 5], [22, -18, 3.5], [-18, -20, 3], [52, 40, 5], [-50, -40, 6], [0, 50, 3.5]];
  const SOL = { lander: 3.2 };
  let fogN = null, fogW = null, ST = null, EARTH = null, DUST = null;
  const rnd = (() => { let s = 77; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();

  function groundTex() {   // mặt đất: nền xám + chấm + hố va chạm có vành sáng / lòng tối
    const N = 1024, W = 240, c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("2d");
    g.fillStyle = "#74747a"; g.fillRect(0, 0, N, N); let s = 5; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 5200; i++) { const v = 80 + r() * 60 | 0; g.fillStyle = "rgb(" + v + "," + v + "," + (v + 4) + ")"; g.fillRect(r() * N, r() * N, 1 + r() * 3, 1 + r() * 3); }
    const u = v => (v + W / 2) / W * N;
    CRATERS.forEach(([x, z, rad]) => { const cx = u(x), cz = u(z), R = rad / W * N;
      const gr = g.createRadialGradient(cx, cz, R * 0.2, cx, cz, R * 1.25); gr.addColorStop(0, "rgba(70,70,78,.75)"); gr.addColorStop(0.7, "rgba(95,95,104,.55)"); gr.addColorStop(0.86, "rgba(205,205,214,.65)"); gr.addColorStop(1, "rgba(140,140,146,0)");
      g.fillStyle = gr; g.beginPath(); g.arc(cx, cz, R * 1.25, 0, 7); g.fill();
      g.strokeStyle = "rgba(40,40,48,.45)"; g.lineWidth = R * 0.12; g.beginPath(); g.arc(cx + R * 0.06, cz + R * 0.06, R * 0.82, 0.3, 2.4); g.stroke(); });
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return new THREE.MeshLambertMaterial({ map: t, emissive: 0x16161a });
  }
  function bootTex() {   // dấu ủng
    const c = document.createElement("canvas"); c.width = 64; c.height = 128; const g = c.getContext("2d"); g.fillStyle = "rgba(60,60,68,.85)";
    g.beginPath(); g.moveTo(12, 14); g.quadraticCurveTo(32, 0, 52, 14); g.lineTo(50, 52); g.quadraticCurveTo(32, 58, 14, 52); g.closePath(); g.fill();   // mũi
    g.beginPath(); g.moveTo(16, 62); g.lineTo(48, 62); g.lineTo(44, 116); g.quadraticCurveTo(32, 124, 20, 116); g.closePath(); g.fill();   // gót
    g.fillStyle = "rgba(150,150,158,.8)"; for (let y = 10; y < 116; y += 12) g.fillRect(16, y, 32, 3);
    return new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, emissive: 0x2a2a30 });
  }
  function earthTex() {
    const N = 256, c = document.createElement("canvas"); c.width = N; c.height = N / 2; const g = c.getContext("2d");
    g.fillStyle = "#1f6fd6"; g.fillRect(0, 0, N, N / 2); g.fillStyle = "#3f9a4a";
    [[40, 50, 26, 18], [60, 80, 12, 20], [120, 45, 20, 14], [130, 80, 14, 22], [185, 48, 30, 16], [215, 95, 12, 8]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(x, y, a, b, 0.4, 0, 7); g.fill(); });
    g.fillStyle = "#e9d9a6"; g.beginPath(); g.ellipse(128, 60, 10, 6, 0, 0, 7); g.fill(); g.fillStyle = "#f4f8ff"; g.fillRect(0, 0, N, 6); g.fillRect(0, N / 2 - 6, N, 6);
    g.fillStyle = "rgba(255,255,255,.75)"; for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse((i * 53) % N, 12 + (i * 29) % 100, 16 + (i % 3) * 8, 4 + (i % 2) * 2, (i % 4) * 0.4, 0, 7); g.fill(); }
    return new THREE.CanvasTexture(c);
  }
  function blocked(lx, lz) { return Math.abs(lx) > EDGE || Math.abs(lz) > EDGE; }

  RIFTS.define({
    id: "moon", name: "The Moon", vi: "Mặt Trăng · trọng lực 1/6 · lối về: cổng xanh phía đông nam", icon: "🌕", noCityGate: true, ox: OX, oz: OZ, half: 60,
    gate: { x: OX, z: OZ - 5000, back: { x: 0, z: 0, ang: 0 } },   // (không dùng: noCityGate) – chỉ để các hàm chung không lỗi
    arrive: { x: 6, z: 34, ang: 0 },
    portal: { x: 34, z: 40, r: 2.8 },   // cổng "Back to Earth": bước vào vòng này là về
    exit() { const P = CITY.find(c => c.id === "observatory"); return { x: P.doorPos.x, z: P.doorPos.z, ang: ROT[P.door] }; },
    fog: wide => wide ? (fogW || (fogW = new THREE.Fog(0x02030a, 80, 200))) : (fogN || (fogN = new THREE.Fog(0x02030a, 55, 150))),
    blocked,
    build(K, R) {
      // ---- mặt đất + hố va chạm có vành nổi + núi thấp ----
      K.flat(240, 240, 0, 0, 0, 0.02, groundTex());
      CRATERS.forEach(([x, z, r]) => { const m = K.add(new THREE.TorusGeometry(r, 0.18 + r * 0.035, 5, 28), C.rim, x, 0.12, z); m.rotation.x = Math.PI / 2; m.scale.z = 1.4; m.userData.flat = true; });
      for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + rnd() * 0.2, rr = 84 + rnd() * 24, h = 5 + rnd() * 6, w = 14 + rnd() * 12; const m = K.add(new THREE.ConeGeometry(w, h, 6), C.rock, Math.cos(a) * rr, h / 2 - 0.5, Math.sin(a) * rr); m.rotation.y = rnd() * 3; }
      // ---- đá rải rác (nhỏ: trang trí; to: có vật cản) ----
      const free = (x, z, m) => Math.abs(x) < EDGE - 2 && Math.abs(z) < EDGE - 2 && Math.hypot(x, z) > (m || 10) && !(Math.hypot(x - 6, z - 34) < 7) && !(Math.hypot(x - 34, z - 40) < 7);
      for (let n = 0, k = 0; n < 50 && k < 800; k++) { const x = (rnd() - 0.5) * 112, z = (rnd() - 0.5) * 112; if (!free(x, z, 9)) continue; const r = 0.18 + rnd() * rnd() * 0.9; const m = K.add(new THREE.DodecahedronGeometry(r, 0), C.rock, x, r * 0.35, z, rnd() * 6); m.scale.set(1, 0.65, 1.2); n++; }
      [[-24, 8, 1.7], [26, 22, 2.0], [-14, 34, 1.5], [18, -26, 1.8], [-36, -8, 1.6], [40, -22, 1.4], [8, -30, 1.5]].forEach(([x, z, r]) => { const m = K.add(new THREE.DodecahedronGeometry(r, 0), C.rock, x, r * 0.5, z, x); m.scale.set(1, 0.75, 1.15); K.solid(x, z, r * 0.95, r * 0.95); });
      // ---- bóng đổ giả (mềm, dài về phía đông) ----
      const sc = document.createElement("canvas"); sc.width = sc.height = 64; { const g = sc.getContext("2d"), gr = g.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, "rgba(0,0,0,.5)"); gr.addColorStop(0.6, "rgba(0,0,0,.3)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
      const shMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false });
      const blob = (x, z, w, d) => K.flat(w, d, 0, x, z, 0.035, shMat);
      blob(2.2, 0.5, 15, 8); blob(-8.8, 6.3, 5, 2); blob(11, -3, 6, 1.1); blob(15, 8, 2.6, 1.4); blob(15.4, -9, 3, 2);
      // ---- TÀU ĐỔ BỘ (kiểu Eagle: tầng hạ cánh bọc giấy vàng + tầng cất cánh bạc, 4 chân, thang) ----
      K.cyl(2.75, 2.95, 2.0, C.gold, 0, 0.45, 0, 8); K.cyl(2.9, 2.9, 0.18, C.goldL, 0, 0.35, 0, 8); K.cyl(2.5, 2.7, 0.18, C.goldL, 0, 2.38, 0, 8);
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 8; K.box(0.7, 1.7, 0.08, i % 2 ? C.goldL : C.gold, Math.cos(a) * 2.9, 0.55, Math.sin(a) * 2.9, -a + Math.PI / 2).rotation.x = 0.03; }   // tấm giấy bạc nhăn
      K.box(3.5, 2.3, 3.1, C.silver, 0, 2.55, 0); K.box(3.0, 0.5, 2.7, C.grey, 0, 4.85, 0); K.cyl(0.85, 0.95, 0.5, C.silver, 0, 5.3, 0, 8);
      K.box(0.8, 0.9, 0.12, C.black, -0.75, 3.7, 1.58, 0).rotation.z = 0.3; K.box(0.8, 0.9, 0.12, C.black, 0.75, 3.7, 1.58, 0).rotation.z = -0.3;   // 2 cửa sổ tam giác
      [[-1.9, 1.1], [1.9, 1.1], [-1.9, -1.1], [1.9, -1.1]].forEach(([x, z]) => { K.box(0.5, 0.5, 0.5, C.grey, x, 3.0, z); K.cyl(0.07, 0.07, 0.4, C.dark, x * 1.1, 3.35, z * 1.1, 6); });   // cụm động cơ điều hướng
      const dish = K.add(new THREE.ConeGeometry(0.6, 0.35, 12, 1, true), C.silver, -1.0, 5.9, -0.3); dish.rotation.x = Math.PI; dish.material = K.mat(C.silver, { side: THREE.DoubleSide }); K.cyl(0.04, 0.04, 0.8, C.grey, -1.0, 5.2, -0.3, 6);
      K.cyl(0.04, 0.04, 1.4, C.dark, 1.2, 5.3, -0.6, 6);
      [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([sx, sz]) => {   // chân + đĩa chân
        const x0 = sx * 2.5, z0 = sz * 2.5, y0 = 2.0, x1 = sx * 5.0, z1 = sz * 5.0, y1 = 0.35;
        const m = K.add(new THREE.BoxGeometry(0.16, 0.16, Math.hypot(x1 - x0, z1 - z0, y1 - y0) + 0.1), C.grey, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.lookAt(new THREE.Vector3(OX + x1, y1, OZ + z1));
        K.cyl(0.7, 0.8, 0.12, C.goldL, x1, 0.04, z1, 10);
        const m2 = K.add(new THREE.BoxGeometry(0.1, 0.1, 2.6), C.grey, sx * 2.0 + sx * 0.7, 1.5, sz * 2.0 + sz * 0.7); m2.lookAt(new THREE.Vector3(OX + x1, 0.4, OZ + z1)); });   // thanh chống phụ
      K.box(1.5, 0.12, 1.1, C.silver, 0, 2.3, 3.0); const lad = K.add(new THREE.BoxGeometry(0.55, 0.07, 3.0), C.grey, 0, 1.2, 4.2); lad.rotation.x = -0.62; for (let i = 0; i < 7; i++) K.box(0.5, 0.05, 0.08, C.dark, 0, 0.35 + i * 0.33, 5.0 - i * 0.43);
      K.solid(0, 0, SOL.lander, SOL.lander); K.solid(0, 3.2, 0.4, 0.9);
      // ---- CỜ trắng "EV" (không phải cờ quốc gia) ----
      { const fx = 9, fz = -3.5; K.cyl(0.04, 0.05, 3.4, C.silver, fx, 0, fz, 6); K.add(new THREE.SphereGeometry(0.09, 8, 6), C.silver, fx, 3.45, fz); K.box(1.9, 0.05, 0.05, C.silver, fx + 0.95, 3.0, fz); K.cyl(0.3, 0.45, 0.14, C.dust, fx, 0, fz, 8);
        const cv = document.createElement("canvas"); cv.width = 190; cv.height = 120; const x = cv.getContext("2d"); x.fillStyle = "#ffffff"; x.fillRect(0, 0, 190, 120); x.strokeStyle = "#1b3a8a"; x.lineWidth = 8; x.strokeRect(4, 4, 182, 112);
        x.fillStyle = "#1b3a8a"; x.font = "bold 74px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("EV", 95, 58); x.fillStyle = "#15aabf"; x.fillRect(34, 98, 122, 6);
        const fm = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.14), new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(cv), side: THREE.DoubleSide, emissive: 0x333333 })); fm.position.set(OX + fx + 0.95, 2.4, OZ + fz); fm.userData.flat = true; scene.add(fm);   // cờ thẳng đơ: không có gió
        K.solid(fx, fz, 0.25, 0.25); }
      // ---- DẤU ỦNG từ thang tàu → cờ, → xe tự hành, → hộp mẫu ----
      const bm = bootTex(), print = (x, z, ang) => { const m = K.flat(0.3, 0.6, 0, x, z, 0.04, bm); m.rotation.z = ang; };
      const trail = (pts) => { let side = 1; for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.floor(L / 0.9)), a = Math.atan2(x1 - x0, z1 - z0); for (let k = 0; k < n; k++) { const t = k / n; print(x0 + (x1 - x0) * t - Math.cos(a) * 0.22 * side, z0 + (z1 - z0) * t + Math.sin(a) * 0.22 * side, a); side = -side; } } };
      trail([[0.6, 5.6], [2.5, 6.5], [5, 3], [8, -0.8], [9.0, -2.6]]); trail([[-0.6, 5.6], [-3, 7], [-7, 7.6], [-9.5, 7]]); trail([[-0.8, 5.4], [-3.5, 4.2], [-5.4, 2.2], [-6.2, 0.9]]);
      // ---- XE TỰ HÀNH (rover): khung, 4 bánh lưới, 2 ghế, anten dù + camera ----
      { const rx = -10, rz = 5.2; K.box(2.6, 0.18, 1.5, C.silver, rx, 0.65, rz); K.box(1.0, 0.5, 1.0, C.grey, rx + 0.8, 0.8, rz); K.box(0.7, 0.12, 0.6, 0xc92a2a, rx - 0.3, 0.9, rz - 0.4); K.box(0.7, 0.12, 0.6, 0xc92a2a, rx - 0.3, 0.9, rz + 0.4); K.box(0.12, 0.6, 0.6, 0xc92a2a, rx - 0.65, 1.1, rz - 0.4); K.box(0.12, 0.6, 0.6, 0xc92a2a, rx - 0.65, 1.1, rz + 0.4);
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const w = K.add(new THREE.CylinderGeometry(0.42, 0.42, 0.24, 12), C.dark, rx + sx * 1.0, 0.42, rz + sz * 0.95); w.rotation.x = Math.PI / 2; K.box(0.1, 0.1, 0.5, C.grey, rx + sx * 1.0, 0.6, rz + sz * 0.7); });
        K.cyl(0.04, 0.04, 1.4, C.grey, rx + 1.1, 0.7, rz - 0.4, 6); const rd = K.add(new THREE.ConeGeometry(0.5, 0.3, 12, 1, true), C.silver, rx + 1.1, 2.15, rz - 0.4); rd.material = K.mat(C.silver, { side: THREE.DoubleSide }); rd.rotation.x = Math.PI * 0.8;
        K.cyl(0.03, 0.03, 1.0, C.grey, rx + 1.2, 0.7, rz + 0.5, 6); K.box(0.25, 0.18, 0.2, C.dark, rx + 1.2, 1.7, rz + 0.5); K.solid(rx, rz, 1.5, 1.0); }
      // ---- GƯƠNG PHẢN XẠ LASER + MÁY ĐO ĐỊA CHẤN ----
      { const gx = 15, gz = 8; const gt = document.createElement("canvas"); gt.width = gt.height = 64; const g = gt.getContext("2d"); g.fillStyle = "#4a5668"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#9ec5ff"; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) g.fillRect(4 + i * 10, 4 + j * 10, 8, 8);
        const pm = new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(gt), emissive: 0x334055 });
        [-0.35, 0.35].forEach(dx => K.cyl(0.03, 0.03, 0.9, C.grey, gx + dx, 0, gz, 5)); K.box(1.0, 0.04, 0.04, C.dark, gx, 0.85, gz); const panel = K.add(new THREE.BoxGeometry(1.0, 0.7, 0.06), pm, gx, 1.3, gz, 0); panel.rotation.x = -0.5; K.solid(gx, gz, 0.6, 0.4);
        const sx = 15, sz = -9; K.cyl(0.9, 1.0, 0.2, C.dark, sx, 0, sz, 10); K.add(new THREE.SphereGeometry(0.75, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), C.goldL, sx, 0.2, sz); K.cyl(0.04, 0.04, 1.4, C.grey, sx + 1.2, 0, sz + 0.8, 5); K.box(0.9, 0.05, 0.6, 0x1c3d6e, sx + 1.2, 1.5, sz + 0.8).rotation.x = -0.4; K.solid(sx, sz, 1.0, 1.0); }
      // ---- HỘP MẪU ĐÁ cạnh tàu (chỗ nhặt nhiệm vụ: đứng tại cục bộ (-6.2, 0.9)) ----
      { const bx = -7.8, bz = -0.5; K.box(0.95, 0.5, 0.6, C.silver, bx, 0, bz); K.box(0.97, 0.06, 0.62, C.grey, bx, 0.5, bz); K.box(0.12, 0.14, 0.04, C.dark, bx, 0.28, bz + 0.31); K.box(0.9, 0.04, 0.3, C.dark, bx, 0.56, bz - 0.9).rotation.x = 0.0;
        [[-1.0, 0.8, 0.14], [-0.6, 1.1, 0.1], [0.9, 0.6, 0.18], [0.5, -0.9, 0.12], [-1.2, -0.6, 0.09]].forEach(([dx, dz, r]) => { const m = K.add(new THREE.DodecahedronGeometry(r, 0), C.rockL, bx + dx, r * 0.4, bz + dz, dx); m.scale.y = 0.7; });
        [[-0.9, 1.5], [0.9, 1.5]].forEach(([dx, dz]) => { K.cyl(0.02, 0.02, 0.8, C.silver, bx + dx, 0, bz + dz, 5); K.add(new THREE.ConeGeometry(0.12, 0.2, 6), C.orange, bx + dx, 0.88, bz + dz); });
        const sg = document.createElement("canvas"); sg.width = 256; sg.height = 64; const x = sg.getContext("2d"); x.fillStyle = "#15aabf"; x.fillRect(0, 0, 256, 64); x.fillStyle = "#fff"; x.font = "bold 30px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("SAMPLE BOX", 128, 32);
        const sp = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sg) })); sp.position.set(OX + bx, 1.2, OZ + bz - 0.8); sp.userData.flat = true; scene.add(sp); K.cyl(0.03, 0.03, 1.1, C.silver, bx, 0, bz - 0.8, 5); K.solid(bx, bz, 0.55, 0.4); }
      // ---- CỔNG XANH "BACK TO EARTH" (đông nam) ----
      { const gx = 34, gz = 40; K.cyl(2.6, 2.9, 0.3, C.dark, gx, 0, gz, 16); K.cyl(2.3, 2.3, 0.08, 0x15aabf, gx, 0.3, gz, 16);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.22, 8, 36), new THREE.MeshBasicMaterial({ color: 0x74c0fc })); ring.position.set(OX + gx, 2.7, OZ + gz); ring.userData.flag = true; scene.add(ring);
        const disc = new THREE.Mesh(new THREE.CircleGeometry(1.95, 32), new THREE.MeshBasicMaterial({ map: earthTex(), side: THREE.DoubleSide })); disc.position.set(OX + gx, 2.7, OZ + gz); disc.userData.flag = true; scene.add(disc);
        const sg = document.createElement("canvas"); sg.width = 384; sg.height = 80; const x = sg.getContext("2d"); x.fillStyle = "#0b3a5c"; x.fillRect(0, 0, 384, 80); x.strokeStyle = "#74c0fc"; x.lineWidth = 6; x.strokeRect(3, 3, 378, 74); x.fillStyle = "#fff"; x.font = "bold 38px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("🌍 Back to Earth", 192, 42);
        const sp = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.75), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sg), side: THREE.DoubleSide })); sp.position.set(OX + gx, 5.4, OZ + gz); sp.userData.flag = true; scene.add(sp);
        [-1, 1].forEach(s => K.cyl(0.1, 0.1, 5.2, C.silver, gx + s * 2.2, 0.2, gz, 8)); R.tickers = R.tickers || [];
        R.tickers.push((dt, D) => { if (D && D.id === "moon") { ring.rotation.z += dt * 0.4; disc.rotation.z -= dt * 0.15; sp.rotation.y = 0; } }); }
      // ---- bầu trời đen: sao + Trái Đất (đi theo camera, chỉ hiện khi ở khu) + bụi chân ----
      const NS = 650, sp3 = new Float32Array(NS * 3); for (let i = 0; i < NS; i++) { const u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, rr = Math.sqrt(1 - u * u), R0 = 160; sp3[i * 3] = Math.cos(a) * rr * R0; sp3[i * 3 + 1] = Math.abs(u) * R0 + 4; sp3[i * 3 + 2] = Math.sin(a) * rr * R0; }
      const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(sp3, 3));
      const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.1, sizeAttenuation: false, fog: false, depthWrite: false })); stars.frustumCulled = false; stars.visible = false; stars.userData.flag = true; scene.add(stars);
      EARTH = new THREE.Group(); EARTH.visible = false; EARTH.userData.flag = true; const eb = new THREE.Mesh(new THREE.SphereGeometry(20, 28, 18), new THREE.MeshBasicMaterial({ map: earthTex(), fog: false })); eb.userData.flag = true; EARTH.add(eb);
      const atm = new THREE.Mesh(new THREE.SphereGeometry(22, 24, 14), new THREE.MeshBasicMaterial({ color: 0x74c0fc, transparent: true, opacity: 0.2, side: THREE.BackSide, fog: false, depthWrite: false })); atm.userData.flag = true; EARTH.add(atm); scene.add(EARTH);
      const ND = 60, dp = new Float32Array(ND * 3), dv = new Float32Array(ND * 3), dl = new Float32Array(ND).fill(9); const dg = new THREE.BufferGeometry(); dg.setAttribute("position", new THREE.BufferAttribute(dp, 3));
      DUST = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xb9b9c0, size: 0.16, transparent: true, opacity: 0.75, depthWrite: false })); DUST.frustumCulled = false; DUST.visible = false; DUST.userData.flag = true; scene.add(DUST);
      const sv = { on: false, hop: 0, py: 0, lx: 0, lz: 0, acc: 0, di: 0 };
      const dirE = new THREE.Vector3(-0.5, 0.25, -0.83).normalize();
      R.tickers.push((dt, D, p) => {
        const on = !!(D && D.id === "moon" && !(typeof room !== "undefined" && room));
        if (on !== sv.on) {   // đổi cảnh: trời đen + ánh sáng trắng lạnh ⇄ trở lại ban ngày
          sv.on = on; stars.visible = on; EARTH.visible = on; DUST.visible = on;
          if (on) { sky.visible = false; clouds.forEach(c => c.visible = false); scene.background = new THREE.Color(0x02030a); hemi.color.setHex(0xdde6ff); hemi.groundColor.setHex(0x59606e); sun.color.setHex(0xffffff); }
          else { sky.visible = true; clouds.forEach(c => c.visible = true); scene.background = new THREE.Color(0xcfe8ff); hemi.color.setHex(0xdff0ff); hemi.groundColor.setHex(0x9bc47a); sun.color.setHex(0xfff0d6); scene.fog = outdoorFog(); player.position.y = 0; sv.py = 0; }
        }
        if (!on) return;
        stars.position.copy(camera.position); EARTH.position.copy(camera.position).addScaledVector(dirE, 140); eb.rotation.y += dt * 0.05;
        const sp = Math.hypot(p.x - sv.lx, p.z - sv.lz) / Math.max(dt, 0.001); sv.lx = p.x; sv.lz = p.z;
        const mv = sp > 0.8 && sp < 30; sv.hop += mv ? dt * 2.3 : 0; const yT = mv ? 0.55 * Math.abs(Math.sin(sv.hop)) : 0; sv.py += (yT - sv.py) * Math.min(1, dt * 9); player.position.y = sv.py;   // trọng lực 1/6: nhún chậm, cao
        sv.acc += mv ? dt : 0; if (sv.acc > 0.12) { sv.acc = 0; const i = sv.di++ % ND; dp[i * 3] = p.x + (rnd() - 0.5) * 0.6; dp[i * 3 + 1] = 0.08; dp[i * 3 + 2] = p.z + (rnd() - 0.5) * 0.6; dv[i * 3] = (rnd() - 0.5) * 0.9; dv[i * 3 + 1] = 0.7 + rnd() * 0.6; dv[i * 3 + 2] = (rnd() - 0.5) * 0.9; dl[i] = 0; }
        for (let i = 0; i < ND; i++) { if (dl[i] < 3) { dl[i] += dt; dv[i * 3 + 1] -= dt * 0.5; dp[i * 3] += dv[i * 3] * dt; dp[i * 3 + 1] = Math.max(0.04, dp[i * 3 + 1] + dv[i * 3 + 1] * dt); dp[i * 3 + 2] += dv[i * 3 + 2] * dt; if (dp[i * 3 + 1] <= 0.04) dv[i * 3] = dv[i * 3 + 2] = 0; } else dp[i * 3 + 1] = -50; }   // bụi bay chậm, rơi chậm
        dg.attributes.position.needsUpdate = true;
      });
    },
    drawMap(x) {   // bản đồ nhỏ (toạ độ cục bộ đã dịch sẵn)
      x.fillStyle = "#1a1c22"; x.fillRect(-62, -62, 124, 124); x.fillStyle = "#8d8d92"; x.fillRect(-EDGE, -EDGE, EDGE * 2, EDGE * 2);
      x.fillStyle = "#6f6f76"; CRATERS.forEach(([cx, cz, r]) => { x.beginPath(); x.arc(cx, cz, r, 0, 7); x.fill(); });
      x.strokeStyle = "#b3b3ba"; x.lineWidth = 0.8; CRATERS.forEach(([cx, cz, r]) => { x.beginPath(); x.arc(cx, cz, r, 0, 7); x.stroke(); });
      x.fillStyle = "#c99a2e"; x.beginPath(); x.arc(0, 0, 3.4, 0, 7); x.fill(); x.fillStyle = "#e9ecef"; x.fillRect(-1.6, -1.6, 3.2, 3.2);   // tàu đổ bộ
      x.fillStyle = "#fff"; x.fillRect(8.6, -4, 1.6, 1.1); x.fillStyle = "#c92a2a"; x.fillRect(-11.3, 4.5, 2.6, 1.5); x.fillStyle = "#4a5668"; x.fillRect(14.4, 7.6, 1.2, 0.9); x.fillRect(14, -9.6, 2, 1.4);
      x.fillStyle = "#15aabf"; x.fillRect(-8.4, -1, 1.2, 0.9);   // hộp mẫu đá
      x.fillStyle = "#4dabf7"; x.strokeStyle = "#fff"; x.lineWidth = 0.8; x.beginPath(); x.arc(34, 40, 2.8, 0, 7); x.fill(); x.stroke();   // cổng về Trái Đất
    }
  });
})();
