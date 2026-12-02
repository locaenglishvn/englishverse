/* EnglishVerse – nội thất ROBOTICS LAB (layout: "roboticshall", CITY id "robotics", 50 × 50 × 12 m, 02/12 đợt 5). Mỗi nơi 1 file (xem docs/TEAM.md).
   Phòng thí nghiệm robot sáng, hiện đại: học từ vựng ROBOT + BỘ PHẬN + LẬP TRÌNH / AI + LẮP RÁP + SÂN THỬ (55 món, VOCAB.robotics). Toạ độ rx / rz tính từ giữa phòng; cửa (lối ra) ở rz +25, chỗ vào rz +20,5.
   Lối chính rộng rx −3…3 đi thẳng từ cửa lên phía bắc (rz −25), tới MÀN HÌNH KHỐI LỆNH khổng lồ trên tường bắc (có thanh sáng chạy từng dòng lệnh).
     robots (tây-bắc, rx −21…−6, rz −21…−8): 11 bục trưng bày (4 / 4 / 3): robot hình người, chó, drone (bay lơ lửng, cánh quạt quay), xe thám hiểm sao Hoả, robot hút bụi, giao hàng, nhện, cá (trong bể kính), rắn, phục vụ, chim.
     parts  (đông-bắc, rx 6…21, rz −21…−8): 11 bục: mô-tơ servo, cảm biến chuyển động / ánh sáng / chạm, bảng mạch, vi mạch, trạm sạc, dây nguồn, dải đèn, cảm biến giọng nói, camera thông minh.
     coding (tây, rx −22…−14, rz −1…14): 11 bục: laptop chạy code, khối lệnh, vòng lặp, lệnh, con bọ (bug), chuỗi bước, thuật toán (cầu thang), chatbot, loa trợ lý giọng nói, màn hình cảm ứng, sơ đồ khối.
     build  (đông, rx 14…22, rz −1…14): 11 bục: bộ lắp robot, đồng hồ vạn năng, nhíp, súng bắn keo, càng kẹp, dây thun, ròng rọc, đòn bẩy, sơ đồ nối dây, máy in 3D, kìm cắt dây.
     arena  (giữa): SÂN THỬ ROBOT 20 × 15 m (thảm trắng + băng đen): vạch đen hình chữ nhật bo góc, ROBOT DÒ VẠCH chạy vòng quanh (TICKS), cổng kiểm tra, vòng sumo có 2 robot đẩy nhau, dốc, vật cản, vạch đích,
            bục cúp; hàng bục phía nam: tay điều khiển, cần điều khiển, đồng hồ bấm vòng, bảng điểm.
   MỖI MÓN = bục trắng (viền sáng màu khu) + đĩa màu chỗ đứng cách bục 2,6 m; anchors tự khớp theo TỪ (reg[khu][từ]). Vật chuyển động (drone, robot dò vạch, sumo, cánh tay robot, thanh sáng) nằm trong P.dyn, flag = true. */
const ROBO_HALL = (function () {
  const PI = Math.PI;
  const WHT = 0xf8f9fa, LG = 0xdee2e6, CH = 0xced4da, GR = 0x868e96, DG = 0x495057, DK = 0x2b2d31, BLU = 0x1c7ed6, DB = 0x364fc7, CY = 0x15aabf, LED = 0x3bc9db, ORG = 0xf76707, YEL = 0xfab005, RED = 0xe03131, GRN = 0x2f9e44, PRP = 0x7048e8, PNK = 0xf06595, GOLD = 0xffd43b, PCB = 0x1e8a4a, WOOD = 0xc2862e;
  const RAINBOW = [0xff6b6b, 0xffa94d, 0xffe066, 0x8ce99a, 0x74c0fc, 0x91a7ff, 0xd0a0f0];
  const ZC = { robots: 0x4c6ef5, parts: 0xf76707, coding: 0x7048e8, build: 0xf59f00, arena: 0x12b886 };
  const GB = new THREE.BoxGeometry(1, 1, 1), gCyl = {}, gSph = {}, gCone = {};
  const cylG = (rt, s) => gCyl[rt + "|" + s] || (gCyl[rt + "|" + s] = new THREE.CylinderGeometry(rt, 1, 1, s));
  const sphG = s => gSph[s] || (gSph[s] = new THREE.SphereGeometry(1, s, Math.max(4, s - 3)));
  const coneG = s => gCone[s] || (gCone[s] = new THREE.ConeGeometry(1, 1, s));
  const mm = c => typeof c === "number" ? mat(c) : c;
  const glow = c => mat(c, { emissive: c });
  let _gl = null; const glassM = () => _gl || (_gl = mat(0xa5d8ff, { transparent: true, opacity: 0.32 }));
  const FL = o => { o.traverse(m => { m.userData.flag = true; }); return o; };
  // ================= BỘ KHỐI: k.b hộp · k.y / k.x / k.z trụ đứng / nằm theo x / theo z · k.s cầu · k.c nón · k.o vòng xuyến (cung) · k.tube thanh nghiêng · k.g nhóm con =================
  function K(t) {
    const put = (geo, c, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(geo, mm(c)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); t.add(m); return m; };
    const k = {
      t, put,
      b: (w, h, d, c, x, y, z) => put(GB, c, x, y, z, w, h, d),
      y: (r, h, c, x, y, z, s, rt) => put(cylG(rt == null ? 1 : rt, s || 12), c, x, y, z, r, h, r),
      x: (r, h, c, x, y, z, s, rt) => { const m = k.y(r, h, c, x, y, z, s, rt); m.rotation.z = PI / 2; return m; },
      z: (r, h, c, x, y, z, s, rt) => { const m = k.y(r, h, c, x, y, z, s, rt); m.rotation.x = PI / 2; return m; },
      s: (rx, ry, rz, c, x, y, z, seg) => put(sphG(seg || 10), c, x, y, z, rx, ry, rz),
      c: (r, h, c, x, y, z, seg) => put(coneG(seg || 10), c, x, y, z, r, h, r),
      o: (R, tube, c, x, y, z, seg, arc) => { const m = new THREE.Mesh(new THREE.TorusGeometry(R, tube, 6, seg || 18, arc || PI * 2), mm(c)); m.position.set(x, y, z); t.add(m); return m; },
      tube: (x1, y1, x2, y2, c, r, z) => { const d = Math.hypot(x2 - x1, y2 - y1), m = k.b(d, r * 2, r * 2, c, (x1 + x2) / 2, (y1 + y2) / 2, z || 0); m.rotation.z = Math.atan2(y2 - y1, x2 - x1); return m; },
      g: (px, py, pz, ry) => { const g = new THREE.Group(); g.position.set(px, py, pz); g.rotation.y = ry || 0; t.add(g); const s = K(g); s.grp = g; return s; }
    };
    return k;
  }
  const wheelZ = (k, r, w, x, y, z) => { k.z(r, w, DK, x, y, z, 12); k.z(r * 0.5, w + 0.02, CH, x, y, z, 8); };
  const arrowUp = (k, c, x, y, z, s) => { k.b(0.16 * s, 0.4 * s, 0.05, c, x, y - 0.1 * s, z); const h = k.c(0.26 * s, 0.34 * s, c, x, y + 0.27 * s, z, 3); h.scale.z = 0.2; };

  // ================= MÔ HÌNH (gốc y = 0 là mặt bục, nhìn từ +z) =================
  const SC = { "humanoid robot": 0.78, "robot dog": 1.05, "mars rover": 1.05, "robot vacuum": 1.0, "robot spider": 1.05 };
  const MODELS = {
    "humanoid robot": k => {
      [-1, 1].forEach(s => { k.b(0.24, 0.7, 0.28, LG, s * 0.22, 0.55, 0); k.b(0.3, 0.12, 0.46, DG, s * 0.22, 0.14, 0.08); k.s(0.15, 0.15, 0.15, DG, s * 0.22, 0.95, 0, 8);
        k.b(0.2, 0.7, 0.22, WHT, s * 0.66, 1.5, 0); k.s(0.17, 0.17, 0.17, DB, s * 0.66, 1.9, 0, 8); k.s(0.12, 0.12, 0.12, DG, s * 0.66, 1.12, 0, 8); k.b(0.16, 0.16, 0.16, ORG, s * 0.66, 1.0, 0); });
      k.b(0.7, 0.2, 0.4, DG, 0, 1.02, 0); k.b(0.92, 0.9, 0.5, WHT, 0, 1.55, 0); k.b(0.42, 0.3, 0.03, glow(LED), 0, 1.6, 0.27); k.b(0.94, 0.1, 0.52, DB, 0, 1.2, 0);
      k.y(0.1, 0.18, GR, 0, 2.1, 0, 8); k.s(0.32, 0.28, 0.28, WHT, 0, 2.35, 0); k.b(0.42, 0.14, 0.04, glow(LED), 0, 2.37, 0.26); k.y(0.03, 0.3, GR, 0.12, 2.75, 0, 6); k.s(0.06, 0.06, 0.06, glow(ORG), 0.12, 2.93, 0, 6);
    },
    "robot dog": k => {
      k.b(1.0, 0.34, 0.42, WHT, 0, 0.82, 0); k.b(0.96, 0.1, 0.44, ORG, 0, 0.68, 0); k.b(0.4, 0.14, 0.2, DG, -0.1, 1.02, 0); k.s(0.07, 0.07, 0.07, glow(LED), 0.1, 1.02, 0, 6);
      k.tube(0.4, 0.9, 0.58, 1.12, WHT, 0.1, 0); k.b(0.36, 0.3, 0.34, WHT, 0.66, 1.12, 0); k.b(0.18, 0.14, 0.28, DG, 0.88, 1.06, 0); [-1, 1].forEach(s => { k.s(0.045, 0.045, 0.045, glow(LED), 0.78, 1.2, s * 0.17, 6); k.b(0.07, 0.22, 0.1, DG, 0.55, 1.34, s * 0.13).rotation.z = 0.2; });
      k.tube(-0.5, 0.9, -0.76, 1.1, DG, 0.04, 0); k.s(0.05, 0.05, 0.05, glow(RED), -0.78, 1.12, 0, 6);
      [[-0.38, -1], [-0.38, 1], [0.38, -1], [0.38, 1]].forEach(([x, s]) => { k.b(0.1, 0.3, 0.1, DG, x, 0.58, s * 0.19); k.b(0.08, 0.3, 0.08, GR, x + 0.02, 0.28, s * 0.19); k.b(0.14, 0.06, 0.16, DK, x + 0.04, 0.05, s * 0.19); });
    },
    "mars rover": k => {
      k.b(1.0, 0.26, 0.62, 0xe9b949, 0, 0.55, 0); k.b(1.0, 0.04, 0.7, 0x1c3d6e, 0, 0.7, 0); k.b(0.2, 0.2, 0.3, DG, -0.3, 0.8, 0);
      [-1, 1].forEach(s => { [-0.52, 0, 0.52].forEach(x => wheelZ(k, 0.21, 0.14, x, 0.22, s * 0.46)); k.b(1.1, 0.05, 0.05, CH, 0, 0.4, s * 0.4); [-0.52, 0, 0.52].forEach(x => k.b(0.04, 0.22, 0.04, CH, x, 0.3, s * 0.4)); });
      k.y(0.03, 0.7, CH, 0.38, 1.0, 0, 6); k.b(0.3, 0.13, 0.13, DK, 0.38, 1.38, 0); [-1, 1].forEach(s => k.s(0.04, 0.04, 0.04, glow(LED), 0.54, 1.38, s * 0.04, 6));
      k.y(0.22, 0.04, WHT, -0.3, 1.1, -0.1, 14).rotation.x = -0.9; k.y(0.02, 0.4, GR, -0.3, 0.9, -0.1, 6); k.tube(0.5, 0.55, 0.75, 0.38, GR, 0.025, 0.2); k.b(0.1, 0.1, 0.1, ORG, 0.78, 0.36, 0.2);
    },
    "robot vacuum": k => {
      k.y(0.64, 0.07, DG, 0, 0.14, 0, 28); k.y(0.62, 0.17, WHT, 0, 0.26, 0, 28); k.y(0.4, 0.02, CH, 0, 0.36, 0, 24); k.y(0.14, 0.04, glow(LED), 0, 0.38, 0.12, 16); k.y(0.1, 0.1, DK, -0.2, 0.4, -0.15, 12);
      k.o(0.63, 0.03, DK, 0, 0.22, 0, 24, PI).rotation.set(PI / 2, 0, PI); k.b(0.3, 0.05, 0.04, glow(GRN), 0, 0.3, 0.63); [-1, 1].forEach(s => k.s(0.08, 0.04, 0.08, ORG, s * 0.5, 0.1, 0.4, 6));
      for (let i = 0; i < 7; i++) k.s(0.05, 0.03, 0.05, 0x8d6e63, -0.5 + i * 0.12, 0.03, 0.82 + Math.sin(i) * 0.12, 5);
    },
    "delivery robot": k => {
      k.b(1.1, 0.7, 0.8, WHT, 0, 0.62, 0); k.b(1.12, 0.14, 0.82, ORG, 0, 0.5, 0); k.b(0.9, 0.5, 0.65, WOOD, 0, 1.22, 0); k.b(0.92, 0.07, 0.1, 0xe3c98f, 0, 1.22, 0); k.b(0.1, 0.52, 0.67, 0xe3c98f, 0, 1.22, 0);
      [-1, 1].forEach(sx => [-1, 0, 1].forEach(sz => wheelZ(k, 0.17, 0.12, sx * 0.4, 0.2, sz * 0.36 + (sz ? sz * 0.1 : 0))));
      k.b(0.4, 0.18, 0.04, glow(LED), 0, 0.72, 0.42); k.y(0.02, 0.8, GR, -0.42, 1.8, 0, 6); k.b(0.3, 0.2, 0.02, ORG, -0.27, 2.1, 0);
    },
    "robot spider": k => {
      k.s(0.3, 0.2, 0.32, WHT, 0, 0.78, 0, 12); k.s(0.16, 0.14, 0.16, DG, 0, 0.8, 0.32, 8); [-1, 1].forEach(s => k.s(0.04, 0.04, 0.04, glow(LED), s * 0.07, 0.86, 0.45, 6)); k.s(0.1, 0.06, 0.1, glow(ORG), 0, 0.96, -0.1, 6);
      for (let j = 0; j < 4; j++) [-1, 1].forEach(s => { const lg = k.g(0, 0, 0, (s > 0 ? 0 : PI) + (j - 1.5) * 0.5 * (s > 0 ? 1 : -1)); lg.tube(0.2, 0.82, 0.6, 1.08, CH, 0.025, 0); lg.tube(0.6, 1.08, 0.92, 0.04, DG, 0.025, 0); lg.s(0.045, 0.045, 0.045, ORG, 0.6, 1.08, 0, 6); });
    },
    "robot fish": k => {
      k.b(1.6, 0.1, 0.9, DK, 0, 0.05, 0); k.b(1.5, 0.9, 0.8, glassM(), 0, 0.55, 0); k.b(1.42, 0.7, 0.72, mat(0x4dabf7, { transparent: true, opacity: 0.35 }), 0, 0.5, 0);
      k.b(1.6, 0.06, 0.9, DK, 0, 1.02, 0); [-0.5, 0.2].forEach((x, i) => { k.s(0.08, 0.06, 0.08, 0xadb5bd, x, 0.13, 0.2 + i * 0.1, 6); });
      k.s(0.42, 0.22, 0.17, ORG, 0.05, 0.6, 0); k.s(0.2, 0.17, 0.19, WHT, 0.18, 0.62, 0); k.c(0.17, 0.34, ORG, -0.55, 0.6, 0, 4).rotation.z = PI / 2; k.b(0.3, 0.2, 0.04, ORG, -0.5, 0.82, 0).rotation.z = -0.5;
      k.s(0.045, 0.045, 0.045, glow(LED), 0.36, 0.66, 0.14, 6); k.s(0.045, 0.045, 0.045, glow(LED), 0.36, 0.66, -0.14, 6); k.b(0.3, 0.06, 0.04, glow(LED), 0.05, 0.58, 0.18);
    },
    "robot snake": k => {
      k.y(0.85, 0.05, DG, 0, 0.03, 0, 24);
      for (let i = 0; i < 15; i++) { const a = i * 0.46, x = -0.7 + i * 0.1, z = Math.sin(a) * 0.3, r = 0.1 + (i > 12 ? 0 : 0.012 * Math.sin(i)); k.s(r, r, r, i % 2 ? YEL : DK, x, 0.15 + (i === 14 ? 0.1 : 0), z, 8); }
      k.b(0.22, 0.14, 0.2, YEL, 0.81, 0.3, 0.05); [-1, 1].forEach(s => k.s(0.035, 0.035, 0.035, glow(RED), 0.9, 0.34, 0.05 + s * 0.07, 6)); k.b(0.14, 0.02, 0.03, RED, 0.96, 0.24, 0.05);
      k.s(0.05, 0.05, 0.05, glow(LED), -0.7, 0.2, 0, 6);
    },
    "robot waiter": k => {
      k.y(0.38, 0.1, DG, 0, 0.1, 0, 20); wheelZ(k, 0.1, 0.08, -0.25, 0.1, 0.3); wheelZ(k, 0.1, 0.08, 0.25, 0.1, 0.3);
      k.y(0.34, 0.95, WHT, 0, 0.65, 0, 18, 0.55); k.y(0.22, 0.1, DB, 0, 1.0, 0, 16); k.b(0.14, 0.1, 0.04, RED, 0, 1.12, 0.2); k.b(0.18, 0.5, 0.03, DB, 0, 0.7, 0.3);
      k.s(0.23, 0.2, 0.2, WHT, 0, 1.36, 0, 12); k.b(0.3, 0.1, 0.04, glow(LED), 0, 1.38, 0.18); k.y(0.02, 0.2, GR, 0, 1.6, 0, 6); k.s(0.05, 0.05, 0.05, glow(ORG), 0, 1.72, 0, 6);
      k.tube(0.22, 1.1, 0.5, 1.15, WHT, 0.05, 0.1); k.y(0.34, 0.03, CH, 0.55, 1.17, 0.2, 16); k.y(0.08, 0.16, WHT, 0.5, 1.28, 0.2, 10, 1.15); k.y(0.07, 0.07, 0xff922b, 0.5, 1.26, 0.2, 10); k.y(0.13, 0.02, WHT, 0.7, 1.2, 0.3, 12);
    },
    "robot bird": k => {
      k.b(0.9, 0.05, 0.12, 0x8d6e63, 0, 0.55, 0); [-1, 1].forEach(s => k.b(0.08, 0.55, 0.08, 0x8d6e63, s * 0.4, 0.28, 0));
      k.s(0.3, 0.28, 0.24, BLU, 0, 0.98, 0, 12); k.s(0.2, 0.2, 0.2, WHT, 0.08, 0.92, 0.05, 10); k.s(0.17, 0.17, 0.17, BLU, 0.26, 1.28, 0, 10); k.c(0.06, 0.2, ORG, 0.48, 1.26, 0, 6).rotation.z = -PI / 2;
      k.s(0.04, 0.04, 0.04, glow(LED), 0.38, 1.33, 0.12, 6); k.s(0.04, 0.04, 0.04, glow(LED), 0.38, 1.33, -0.12, 6);
      [-1, 1].forEach(s => { const w = k.b(0.5, 0.05, 0.26, DB, -0.05, 1.05, s * 0.28); w.rotation.set(s * 0.5, 0, 0.35); k.b(0.3, 0.03, 0.2, LED, -0.1, 1.05, s * 0.34).rotation.set(s * 0.5, 0, 0.35); });
      k.b(0.5, 0.04, 0.16, DB, -0.5, 0.88, 0).rotation.z = 0.35; k.s(0.04, 0.04, 0.04, glow(RED), 0.1, 1.2, 0.2, 6);
      [-1, 1].forEach(s => k.b(0.03, 0.2, 0.03, ORG, s * 0.08, 0.68, 0));
    },
    "servo motor": k => {
      k.b(0.95, 0.5, 0.46, 0x2b4d8f, 0, 0.55, 0); k.b(1.35, 0.07, 0.46, 0x2b4d8f, 0, 0.36, 0); [-1, 1].forEach(s => k.z(0.05, 0.5, GR, s * 0.62, 0.36, 0, 8)); k.b(0.9, 0.04, 0.42, DK, 0, 0.82, 0);
      k.y(0.17, 0.1, DK, 0.25, 0.9, 0, 14); k.y(0.09, 0.14, CH, 0.25, 0.98, 0, 10); k.b(0.8, 0.04, 0.12, WHT, 0.25, 1.06, 0).rotation.y = 0.3; k.b(0.12, 0.02, 0.12, GR, -0.1, 0.84, 0);
      [[RED, 0.13], [DK, 0], [YEL, -0.13]].forEach(([c, z], i) => { k.b(0.45, 0.04, 0.04, c, -0.7, 0.58, z); k.s(0.04, 0.04, 0.04, c, -0.95, 0.58, z, 5); });
    },
    "motion sensor": k => {
      k.b(0.95, 0.05, 0.75, PCB, 0, 0.15, 0); k.y(0.3, 0.15, WHT, 0, 0.27, 0, 16); k.s(0.3, 0.27, 0.3, 0xf1f3f5, 0, 0.42, 0, 14); [-0.3, 0, 0.3].forEach(x => k.y(0.025, 0.2, CH, x, 0.1, 0.4, 6)); k.s(0.05, 0.05, 0.05, glow(RED), 0.38, 0.2, -0.28, 6);
      [0.55, 0.85, 1.15].forEach((r, i) => { const a = k.o(r, 0.03, glow(LED), 0, 0.4 + i * 0.01, 0.1, 20, 1.5); a.rotation.set(PI / 2, 0, PI / 2 - 0.75 + 0); });
    },
    "light sensor": k => {
      k.b(0.9, 0.05, 0.9, PCB, 0, 0.15, 0); k.y(0.23, 0.05, 0x7a3b1a, 0, 0.21, 0.05, 16); k.y(0.18, 0.02, 0xe8590c, 0, 0.25, 0.05, 16); [-0.1, 0, 0.1].forEach(z => k.b(0.28, 0.01, 0.025, DK, 0, 0.27, 0.05 + z)); [-1, 1].forEach(s => k.y(0.025, 0.2, CH, s * 0.12, 0.08, -0.3, 6));
      k.s(0.26, 0.26, 0.26, glow(GOLD), 0, 1.35, 0, 14); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; const r = k.b(0.07, 0.3, 0.05, glow(GOLD), Math.cos(a) * 0.5, 1.35 + Math.sin(a) * 0.5, 0); r.rotation.z = a - PI / 2; }
      k.c(0.28, 0.9, mat(0xfff3bf, { transparent: true, opacity: 0.28 }), 0, 0.75, 0, 14).rotation.x = PI;
    },
    "touch sensor": k => {
      k.b(0.95, 0.05, 0.95, PCB, 0, 0.15, 0); k.b(0.58, 0.03, 0.58, DK, 0, 0.2, 0); k.b(0.5, 0.02, 0.5, glow(CY), 0, 0.22, 0); k.o(0.28, 0.02, 0xffffff, 0, 0.24, 0, 20).rotation.x = PI / 2;
      const f = k.y(0.075, 0.6, 0xf1c27d, 0.2, 0.62, 0.15, 10); f.rotation.set(-0.5, 0, -0.2); k.s(0.08, 0.08, 0.08, 0xf1c27d, 0.12, 0.34, 0.01, 8); k.s(0.1, 0.1, 0.1, 0xf1c27d, 0.3, 0.95, 0.3, 8);
      [0.38, 0.5].forEach((r, i) => k.o(r, 0.012, mat(0x74f0ff, { emissive: 0x74f0ff, transparent: true, opacity: 0.6 - i * 0.2 }), 0, 0.26, 0, 24).rotation.x = PI / 2);
    },
    "circuit board": k => {
      const b = k.g(0, 0.98, -0.05, 0); b.grp.rotation.x = -1.2;
      b.b(1.6, 0.05, 1.25, PCB, 0, 0, 0); b.b(1.52, 0.01, 1.17, 0x15733b, 0, 0.03, 0);
      [[-0.45, -0.3, 0.34], [0.35, 0.28, 0.28]].forEach(([x, z, s]) => { b.b(s, 0.07, s, DK, x, 0.06, z); for (let i = -2; i <= 2; i++) { b.b(0.025, 0.02, s + 0.1, CH, x + i * s * 0.18, 0.05, z); } });
      for (let i = 0; i < 6; i++) { b.b(0.04, 0.02, 0.5 + (i % 3) * 0.12, GOLD, -0.7 + i * 0.12, 0.04, 0.2); b.b(0.4 + (i % 2) * 0.2, 0.02, 0.04, GOLD, 0.2 + (i % 3) * 0.1, 0.04, -0.5 + i * 0.06); }
      [[0.55, -0.4], [0.62, -0.3], [-0.65, 0.4]].forEach(([x, z], i) => b.y(0.06, 0.1, [0x4263eb, 0x2b2d31, 0xf08c00][i], x, 0.09, z, 8)); [[0.0, 0.05, RED], [0.15, 0.05, GRN], [0.3, 0.05, 0x74c0fc]].forEach(([x, z, c]) => b.b(0.07, 0.05, 0.05, glow(c), x, 0.06, 0.5));
      [[-0.45, -0.7, 0.3], [0.2, 0.4, -0.4]].forEach(([x, z]) => b.b(0.2, 0.1, 0.07, CH, 0.6, 0.07, 0.45)); [[-0.7, -0.5], [0.7, -0.5], [-0.7, 0.5], [0.7, 0.5]].forEach(([x, z]) => b.y(0.05, 0.06, GOLD, x, 0.04, z, 8));
      k.b(0.07, 0.8, 0.07, DG, -0.55, 0.45, -0.3).rotation.x = -0.4; k.b(0.07, 0.8, 0.07, DG, 0.55, 0.45, -0.3).rotation.x = -0.4; k.b(0.1, 0.1, 1.0, DG, 0, 0.1, 0);
    },
    "microchip": k => {
      k.b(1.1, 0.05, 1.1, PCB, 0, 0.1, 0); k.b(0.75, 0.14, 0.75, 0x1a1b1e, 0, 0.22, 0); k.b(0.5, 0.02, 0.5, CH, 0, 0.3, 0); k.s(0.045, 0.02, 0.045, GOLD, -0.3, 0.3, 0.3, 6); k.b(0.22, 0.03, 0.22, 0x495057, 0.05, 0.33, -0.02);
      for (let i = 0; i < 8; i++) { const x = -0.33 + i * 0.095; [-1, 1].forEach(s => { k.b(0.045, 0.03, 0.16, CH, x, 0.17, s * 0.43); k.b(0.16, 0.03, 0.045, CH, s * 0.43, 0.17, x); }); }
      for (let i = 0; i < 4; i++) k.b(0.04, 0.012, 0.3 + i * 0.02, GOLD, -0.45 + i * 0.3, 0.14, 0.7 - 0.1).rotation.y = 0;
    },
    "charging station": k => {
      k.b(1.3, 0.1, 0.95, DG, 0, 0.05, 0.05); k.b(1.2, 1.0, 0.12, WHT, 0, 0.6, -0.4); k.b(0.84, 0.3, 0.03, DK, 0, 0.95, -0.33);
      [0, 1, 2, 3].forEach(i => k.b(0.16, 0.18, 0.03, glow(i < 3 ? GRN : DG), -0.27 + i * 0.18, 0.95, -0.31)); k.b(0.05, 0.1, 0.03, DK, 0.5, 0.95, -0.31);
      k.b(0.9, 0.04, 0.02, glow(GRN), 0, 0.3, -0.33); k.s(0.3, 0.28, 0.3, WHT, 0, 0.42, 0.12, 14); k.b(0.3, 0.1, 0.04, glow(LED), 0, 0.48, 0.38); k.y(0.14, 0.04, DB, 0, 0.7, 0.12, 12);
      [-1, 1].forEach(s => wheelZ(k, 0.1, 0.07, s * 0.28, 0.14, 0.15)); k.tube(0, 0.1, 0.45, 0.1, DK, 0.025, -0.28); k.tube(0.45, 0.1, 0.45, 0.35, DK, 0.025, -0.28);
    },
    "power cable": k => {
      k.b(0.9, 0.7, 0.05, WHT, 0, 0.85, -0.38); [-1, 1].forEach(s => k.b(0.04, 0.2, 0.03, DK, s * 0.12, 0.88, -0.35)); k.b(0.16, 0.16, 0.03, 0x8ce99a, 0, 0.65, -0.35);
      [0, 1, 2, 3].forEach(i => { const c = k.o(0.4 - i * 0.02, 0.05, DK, 0, 0.1 + i * 0.1, 0.1, 22); c.rotation.x = PI / 2; });
      k.b(0.3, 0.36, 0.2, DG, 0.5, 0.6, -0.15); [-1, 1].forEach(s => k.b(0.04, 0.03, 0.2, CH, 0.5 + s * 0.08, 0.6, -0.33)); k.b(0.3, 0.1, 0.22, 0xffd43b, 0.5, 0.42, -0.15);
      k.tube(0.4, 0.15, 0.5, 0.42, DK, 0.045, 0); k.tube(0.4, 0.15, 0.45, 0.1, DK, 0.045, 0.05);
    },
    "light strip": k => {
      k.b(1.5, 0.05, 0.4, DK, 0, 0.03, 0); k.b(0.3, 0.2, 0.2, WHT, 0.55, 0.15, 0); k.tube(-0.7, 0.1, -0.7, 0.4, DK, 0.03, 0); k.tube(0.7, 0.1, 0.7, 0.4, DK, 0.03, 0);
      for (let i = 0; i < 14; i++) { const a = PI * i / 13; k.b(0.1, 0.1, 0.1, glow(RAINBOW[Math.floor(i / 2) % 7]), Math.cos(a) * 0.7, 0.4 + Math.sin(a) * 0.7, 0); }
      k.tube(-0.7, 0.4, -0.7, 0.1, 0xf1f3f5, 0.015, 0.06); k.b(0.7, 0.03, 0.2, glow(0x74c0fc), -0.1, 0.07, 0.3);
    },
    "voice sensor": k => {
      k.b(0.95, 0.05, 0.75, 0x1864ab, 0, 0.12, 0); k.y(0.17, 0.3, CH, -0.1, 0.3, 0, 14); k.s(0.17, 0.15, 0.17, 0x343a40, -0.1, 0.5, 0, 12); k.y(0.18, 0.04, GR, -0.1, 0.42, 0, 14); k.b(0.26, 0.1, 0.1, DK, 0.3, 0.18, 0.2); [-1, 0, 1].forEach(s => k.y(0.02, 0.15, CH, 0.3 + s * 0.08, 0.1, 0.32, 5));
      [0.35, 0.55, 0.75].forEach((r, i) => { const a = k.o(r, 0.03, glow(LED), -0.1, 0.55, 0, 20, 1.4); a.rotation.z = -0.7; a.scale.set(1, 1, 1); a.position.x = -0.1 + 0.1 * i; });
      [1, 2].forEach(i => k.b(0.04, 0.12 + i * 0.1, 0.04, glow(0xffa94d), -0.55 - i * 0.1, 0.5, 0));
    },
    "smart camera": k => {
      k.y(0.3, 0.1, DG, 0, 0.05, 0, 14); k.y(0.07, 0.4, GR, 0, 0.3, 0, 8); k.b(0.55, 0.45, 0.6, WHT, 0, 0.78, -0.05); k.b(0.58, 0.1, 0.62, DB, 0, 0.98, -0.05);
      k.z(0.24, 0.3, DK, 0, 0.78, 0.37, 18); k.o(0.24, 0.035, CH, 0, 0.78, 0.5, 20); k.s(0.17, 0.17, 0.08, 0x1864ab, 0, 0.78, 0.5, 12); k.s(0.07, 0.07, 0.04, glow(0xc5f6fa), -0.05, 0.83, 0.56, 8); k.s(0.04, 0.04, 0.04, glow(RED), 0.2, 0.95, 0.27, 6);
      k.z(0.08, 0.14, DK, -0.22, 0.88, 0.3, 8); k.b(0.3, 0.04, 0.02, glow(LED), 0.0, 0.58, 0.26);
    },
    "program": k => {
      k.b(1.3, 0.06, 0.9, CH, 0, 0.08, 0.1); k.b(1.1, 0.01, 0.5, DK, 0, 0.12, 0.2); for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) k.b(0.1, 0.012, 0.1, 0x868e96, -0.55 + c * 0.14, 0.13, 0.05 + r * 0.14);
      const s = k.g(0, 0.1, -0.3, 0); s.grp.rotation.x = -0.2; s.b(1.3, 0.85, 0.05, DK, 0, 0.45, 0); const p = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.76), CODE_MAT.v); p.position.set(0, 0.46, 0.03); p.userData.flat = true; s.grp.add(p);
    },
    "code block": k => {
      [[PRP, 0, 0.18, 0], [BLU, 0.18, 0.5, 0.0], [ORG, -0.1, 0.82, 0.0]].forEach(([c, dx, y, z], i) => { k.b(1.1, 0.3, 0.5, c, dx, y, z); [-0.28, 0.28].forEach(sx => k.y(0.09, 0.07, c, dx + sx, y + 0.18, 0, 10)); k.b(0.18, 0.06, 0.52, glow(c), dx - 0.55, y, 0); k.b(0.6, 0.05, 0.02, 0xffffff, dx + 0.1, y, 0.26); });
      k.s(0.07, 0.07, 0.07, glow(LED), 0.62, 0.95, 0.2, 6);
    },
    "loop": k => {
      [0, PI].forEach(st => { const R = 0.55, a0 = st + 0.35, arc = PI - 0.7; const m = k.o(R, 0.09, GRN, 0, 0.95, 0, 24, arc); m.rotation.z = a0; const e = a0 + arc; const h = k.c(0.2, 0.34, GRN, Math.cos(e) * R, 0.95 + Math.sin(e) * R, 0, 4); h.rotation.z = e; h.scale.z = 0.5; });
      k.y(0.14, 0.3, glow(LED), 0, 0.95, 0, 12).rotation.x = PI / 2; k.b(0.9, 0.06, 0.5, DG, 0, 0.2, 0); k.y(0.07, 0.6, GR, 0, 0.5, -0.05, 8);
    },
    "command": k => {
      k.b(1.2, 0.98, 0.1, DB, 0, 0.75, 0); k.b(1.1, 0.88, 0.02, 0x2b3a67, 0, 0.75, 0.06); arrowUp(k, glow(0x74f0ff), 0, 0.85, 0.09, 1.3);
      [[-0.35, PI / 2], [0.35, -PI / 2]].forEach(([x, r]) => { const h = k.c(0.15, 0.2, glow(0xffd43b), x, 0.38, 0.09, 3); h.rotation.z = r; h.scale.z = 0.3; }); k.b(0.9, 0.05, 0.5, DG, 0, 0.1, 0.1); k.b(0.08, 0.3, 0.08, GR, 0, 0.22, -0.05);
    },
    "bug": k => {
      k.y(0.75, 0.05, 0x40c057, 0, 0.03, 0, 20); k.s(0.5, 0.36, 0.5, RED, 0, 0.35, 0, 14); k.b(0.025, 0.4, 0.98, DK, 0, 0.42, 0); [[-0.2, 0.2], [0.2, 0.2], [-0.28, -0.1], [0.28, -0.1], [-0.12, -0.3], [0.12, -0.3]].forEach(([x, z]) => k.s(0.09, 0.05, 0.09, DK, x, 0.66 - Math.abs(x) * 0.5, z, 6));
      k.s(0.22, 0.16, 0.2, DK, 0, 0.3, 0.52, 10); [-1, 1].forEach(s => { k.s(0.05, 0.05, 0.05, WHT, s * 0.09, 0.36, 0.66, 6); k.tube(s * 0.05, 0.4, s * 0.25, 0.7, DK, 0.012, 0.6); [-0.2, 0.05, 0.3].forEach((z, i) => k.tube(s * 0.4, 0.2, s * 0.65, 0.04, DK, 0.018, z)); });
    },
    "sequence": k => {
      [0, 1, 2, 3].forEach(i => { const x = -0.75 + i * 0.5; k.b(0.4, 0.4, 0.15, [GRN, BLU, ORG, PRP][i], x, 0.5, 0); for (let d = 0; d <= i; d++) k.s(0.045, 0.045, 0.03, WHT, x - i * 0.045 + d * 0.09, 0.5, 0.09, 6);
        if (i < 3) { const h = k.c(0.07, 0.12, GOLD, x + 0.25, 0.5, 0, 3); h.rotation.z = -PI / 2; h.scale.z = 0.4; } });
      k.b(1.9, 0.08, 0.3, DG, 0, 0.22, 0); [0, 1, 2, 3].forEach(i => k.s(0.06, 0.06, 0.06, glow(i < 2 ? GRN : GR), -0.75 + i * 0.5, 0.3, 0.1, 6));
    },
    "algorithm": k => {
      [0, 1, 2, 3].forEach(i => k.b(0.42, 0.22 + i * 0.22, 0.6, [0x74c0fc, 0x4dabf7, 0x339af0, DB][i], -0.63 + i * 0.42, (0.22 + i * 0.22) / 2, 0));
      k.y(0.02, 0.7, CH, 0.84, 1.15, 0, 6); k.b(0.3, 0.2, 0.02, RED, 0.99, 1.4, 0); k.s(0.12, 0.12, 0.12, GOLD, -0.63, 0.35, 0.05, 8); [0, 1, 2].forEach(i => { const h = k.c(0.06, 0.1, glow(0xffd43b), -0.4 + i * 0.42, 0.55 + i * 0.22, 0.34, 3); h.rotation.z = -PI / 2.6; });
    },
    "chatbot": k => {
      k.b(0.5, 0.2, 0.4, DG, 0, 0.1, 0); k.b(0.8, 0.62, 0.55, WHT, 0, 0.62, 0); k.b(0.64, 0.4, 0.04, 0x0b1a3a, 0, 0.64, 0.29); [-1, 1].forEach(s => { k.b(0.11, 0.11, 0.03, glow(LED), s * 0.15, 0.7, 0.32); k.y(0.1, 0.1, DB, s * 0.45, 0.62, 0, 10).rotation.z = PI / 2; }); k.b(0.3, 0.05, 0.03, glow(LED), 0, 0.54, 0.32);
      k.y(0.02, 0.22, GR, 0, 1.05, 0, 6); k.s(0.05, 0.05, 0.05, glow(ORG), 0, 1.18, 0, 6);
      k.s(0.4, 0.25, 0.07, 0xffffff, 0.6, 1.38, 0.1, 12); k.c(0.07, 0.15, 0xffffff, 0.35, 1.18, 0.1, 3).rotation.z = 0.5; [-1, 0, 1].forEach(i => k.s(0.035, 0.035, 0.03, DG, 0.6 + i * 0.12, 1.38, 0.18, 6));
      k.s(0.32, 0.2, 0.07, LED, -0.6, 1.1, 0.1, 12); k.c(0.06, 0.12, LED, -0.38, 0.95, 0.1, 3).rotation.z = -0.5; [-1, 0, 1].forEach(i => k.s(0.03, 0.03, 0.03, WHT, -0.6 + i * 0.1, 1.1, 0.18, 6));
    },
    "voice assistant": k => {
      k.y(0.12, 0.05, DG, 0, 0.03, 0, 24, 3); k.y(0.36, 0.82, 0x5c677d, 0, 0.45, 0, 24, 0.92); k.y(0.34, 0.05, DK, 0, 0.88, 0, 24); const r = k.o(0.27, 0.035, glow(LED), 0, 0.92, 0, 28); r.rotation.x = PI / 2; [0, 1, 2, 3].forEach(i => k.s(0.035, 0.02, 0.035, glow(WHT), Math.cos(i * 1.57) * 0.1, 0.92, Math.sin(i * 1.57) * 0.1, 5));
      [0.5, 0.72, 0.94].forEach((R, i) => { const a = k.o(R, 0.025, glow(0x74f0ff), 0, 0.5, 0, 22, 1.2); a.rotation.z = -0.6 + 0; a.position.x = 0.0; a.position.y = 0.55; a.scale.set(1, 1, 1); });
      k.y(0.37, 0.02, glow(0x4dabf7), 0, 0.12, 0, 24, 1);
    },
    "touch screen": k => {
      k.b(0.9, 0.06, 0.5, DG, 0, 0.04, -0.1); k.b(0.08, 0.7, 0.08, DG, 0, 0.4, -0.3).rotation.x = -0.25;
      const s = k.g(0, 0.5, -0.1, 0); s.grp.rotation.x = -0.3; s.b(1.1, 0.78, 0.05, DK, 0, 0.35, 0); const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.68), APP_MAT.v); p.position.set(0, 0.35, 0.03); p.userData.flat = true; s.grp.add(p);
      const f = k.y(0.05, 0.4, 0xf1c27d, 0.3, 0.85, 0.55, 8); f.rotation.set(-0.9, 0, -0.15); k.s(0.06, 0.06, 0.06, 0xf1c27d, 0.26, 0.7, 0.4, 6);
    },
    "flowchart": k => {
      k.b(1.6, 0.05, 1.3, WHT, 0, 0.1, 0); k.s(0.26, 0.14, 0.05, GRN, -0.55, 0.45, 0, 12); k.b(0.44, 0.26, 0.06, BLU, 0.0, 0.45, 0); const d = k.b(0.38, 0.38, 0.06, YEL, 0.55, 0.45, 0); d.rotation.z = PI / 4; k.b(0.44, 0.26, 0.06, ORG, 0.55, 1.0, 0); k.s(0.24, 0.14, 0.05, RED, 0.55, -0.0 + 0.05, 0.4, 10);
      [[-0.3, 0.45, 0], [0.26, 0.45, 0]].forEach(([x, y]) => { k.b(0.12, 0.03, 0.03, DK, x, y, 0.05); const h = k.c(0.05, 0.1, DK, x + 0.09, y, 0.05, 3); h.rotation.z = -PI / 2; });
      k.b(0.03, 0.18, 0.03, DK, 0.55, 0.78, 0.05); k.c(0.05, 0.1, DK, 0.55, 0.88, 0.05, 3); k.b(0.08, 0.04, 0.03, DK, 0.55, 0.15, 0.2);
    },
    "robot kit": k => {
      k.b(1.5, 0.28, 1.0, DB, 0, 0.18, 0); k.b(1.38, 0.06, 0.88, 0xe9ecef, 0, 0.3, 0); const lid = k.b(1.5, 0.9, 0.05, DB, 0, 0.78, -0.45); lid.rotation.x = -0.2; k.y(0.2, 0.04, WHT, 0, 0.78, -0.4, 16).rotation.x = PI / 2 - 0.2; k.b(0.1, 0.3, 0.02, WHT, 0, 0.78, -0.36).rotation.x = -0.2;
      [-0.45, -0.2].forEach(x => wheelZ(k, 0.17, 0.1, x, 0.5, 0.32)); k.x(0.07, 0.3, GR, 0.2, 0.42, 0.3, 8); k.b(0.4, 0.04, 0.3, PCB, 0.5, 0.35, 0.3); k.b(0.5, 0.2, 0.34, WHT, 0.0, 0.46, -0.1); k.b(0.18, 0.06, 0.03, glow(LED), 0.0, 0.5, 0.08);
      for (let i = 0; i < 8; i++) k.s(0.025, 0.012, 0.025, GR, -0.6 + i * 0.07, 0.34, -0.28, 5); k.b(0.3, 0.05, 0.1, ORG, 0.52, 0.34, -0.15);
    },
    "multimeter": k => {
      k.b(0.62, 0.95, 0.26, YEL, 0, 0.6, 0); k.b(0.54, 0.87, 0.04, 0x2b2d31, 0, 0.6, 0.12); k.b(0.44, 0.22, 0.03, 0xc0eb75, 0, 0.9, 0.15); [-0.12, 0, 0.12].forEach((x, i) => k.b(0.07, 0.12, 0.02, DK, x, 0.9, 0.17));
      k.y(0.18, 0.06, DG, 0, 0.55, 0.16, 16).rotation.x = PI / 2; k.b(0.04, 0.16, 0.03, WHT, 0, 0.6, 0.2); [-0.18, 0, 0.18].forEach((x, i) => { k.y(0.05, 0.06, [DK, RED, CH][i], x, 0.25, 0.16, 8).rotation.x = PI / 2; k.s(0.03, 0.03, 0.03, glow(GRN), x - 0.1, 0.4 + i * 0.03, 0.16, 5); });
      k.tube(-0.18, 0.25, -0.6, 0.12, DK, 0.025, 0.2); k.c(0.03, 0.25, CH, -0.78, 0.1, 0.2, 6).rotation.z = PI / 2 + 0.5; k.tube(0.18, 0.25, 0.65, 0.12, RED, 0.025, 0.2); k.c(0.03, 0.25, CH, 0.84, 0.1, 0.2, 6).rotation.z = -PI / 2 - 0.5;
    },
    "tweezers": k => {
      k.b(1.1, 0.04, 0.8, WHT, 0, 0.05, 0.1); [-1, 1].forEach(s => { const b = k.b(0.1, 0.07, 1.4, CH, s * 0.2, 0.4, 0); b.rotation.y = -s * 0.1; k.b(0.1, 0.05, 0.18, DG, s * 0.16, 0.4, 0.75).rotation.y = -s * 0.1; });
      k.b(0.14, 0.08, 0.22, DG, 0, 0.4, -0.7); k.b(0.1, 0.06, 0.1, DK, 0, 0.14, 0.72); [-1, 1].forEach(s => k.y(0.015, 0.1, GOLD, s * 0.04, 0.12, 0.8, 5));
      [-1, 1].forEach(s => k.b(0.08, 0.34, 0.1, CH, s * 0.2, 0.22, -0.55));
    },
    "glue gun": k => {
      k.b(0.9, 0.3, 0.3, YEL, 0, 0.85, 0); k.b(0.5, 0.1, 0.32, ORG, -0.1, 0.99, 0); const h = k.b(0.28, 0.55, 0.26, ORG, -0.2, 0.5, 0); h.rotation.z = 0.15; k.b(0.1, 0.22, 0.08, RED, 0.02, 0.62, 0.0);
      k.x(0.06, 0.55, WHT, -0.75, 0.9, 0, 8); k.x(0.1, 0.18, CH, 0.54, 0.85, 0, 10); k.c(0.07, 0.18, CH, 0.7, 0.85, 0, 8).rotation.z = -PI / 2; k.s(0.04, 0.05, 0.04, 0xfff3bf, 0.8, 0.7, 0, 6); k.b(0.6, 0.04, 0.5, DG, 0.1, 0.03, 0.2);
      k.tube(-0.3, 0.3, -0.7, 0.1, DK, 0.025, 0); k.b(0.6, 0.04, 0.5, 0xc2862e, 0.4, 0.08, 0.2); k.s(0.1, 0.05, 0.1, 0xfff3bf, 0.4, 0.13, 0.2, 6);
    },
    "robot claw": k => {
      k.y(0.46, 0.2, DG, 0, 0.1, 0, 20); k.b(0.24, 0.8, 0.24, ORG, 0, 0.6, 0); k.s(0.17, 0.17, 0.17, DG, 0, 1.04, 0, 10); k.b(0.55, 0.2, 0.34, WHT, 0, 1.22, 0); k.b(0.3, 0.06, 0.02, glow(LED), 0, 1.22, 0.18);
      [-1, 1].forEach(s => { k.b(0.1, 0.45, 0.14, GR, s * 0.28, 0.98, 0).rotation.z = s * 0.35; k.b(0.1, 0.4, 0.14, DG, s * 0.2, 0.62, 0).rotation.z = -s * 0.45; k.b(0.06, 0.16, 0.1, ORG, s * 0.1, 0.45, 0); });
      k.s(0.17, 0.17, 0.17, RED, 0, 0.5, 0, 12);
    },
    "rubber band": k => {
      k.b(1.5, 0.1, 0.8, 0xc9a66b, 0, 0.06, 0); [-1, 1].forEach(s => { k.y(0.07, 0.5, CH, s * 0.6, 0.35, 0, 8); k.y(0.1, 0.04, GR, s * 0.6, 0.6, 0, 10); });
      [[RED, 0.2, 0.09], [BLU, 0.36, 0.0], [GOLD, 0.52, -0.09]].forEach(([c, y, z]) => { k.b(1.2, 0.04, 0.05, c, 0, y, z); });
      const r = k.o(0.28, 0.045, RED, 0.0, 0.2, 0.42, 16); r.rotation.x = PI / 2 - 0.3; const r2 = k.o(0.22, 0.04, 0x339af0, 0.1, 0.25, 0.46, 16); r2.rotation.x = PI / 2 - 0.3;
    },
    "pulley": k => {
      [-1, 1].forEach(s => k.b(0.07, 1.6, 0.07, DG, s * 0.55, 0.85, -0.1)); k.b(1.2, 0.08, 0.1, DG, 0, 1.65, -0.1); k.b(1.0, 0.1, 0.5, DG, 0, 0.05, -0.1);
      k.z(0.32, 0.12, CH, 0, 1.3, -0.1, 24); k.o(0.32, 0.03, GR, 0, 1.3, -0.1, 24); k.z(0.06, 0.2, DK, 0, 1.3, -0.1, 8); k.b(0.05, 0.3, 0.05, DG, 0, 1.52, -0.1);
      k.b(0.025, 0.95, 0.025, 0xc2862e, -0.3, 0.82, -0.1); k.b(0.025, 0.95, 0.025, 0xc2862e, 0.32, 0.82, -0.1); k.b(0.4, 0.34, 0.34, DG, -0.3, 0.32, -0.1); k.o(0.06, 0.015, GR, -0.3, 0.55, -0.1, 10); k.o(0.1, 0.025, ORG, 0.32, 0.3, -0.1, 12);
    },
    "lever": k => {
      const tri = new THREE.Shape(); tri.moveTo(-0.3, 0); tri.lineTo(0.3, 0); tri.lineTo(0, 0.45); tri.closePath(); const tg = new THREE.ExtrudeGeometry(tri, { depth: 0.4, bevelEnabled: false }); tg.translate(0, 0, -0.2);
      k.put(tg, GR, 0, 0.05, 0, 1, 1, 1); k.b(1.8, 0.07, 0.3, WOOD, 0, 0.55, 0).rotation.z = 0.25; k.s(0.17, 0.17, 0.17, RED, 0.82, 0.76, 0, 10);
      const h = k.c(0.14, 0.35, glow(ORG), -0.8, 1.05, 0, 4); h.rotation.x = PI; h.scale.z = 0.4; k.b(0.1, 0.25, 0.04, glow(ORG), -0.8, 1.3, 0); k.b(0.3, 0.08, 0.34, DG, 0, 0.04, 0);
    },
    "wiring diagram": k => {
      k.b(1.6, 0.06, 0.4, DG, 0, 0.04, -0.15); const s = k.g(0, 0.1, -0.15, 0); s.grp.rotation.x = -0.25; s.b(1.7, 1.3, 0.06, 0xf1f3f5, 0, 0.7, 0); const p = new THREE.Mesh(new THREE.PlaneGeometry(1.58, 1.18), WIRE_MAT.v); p.position.set(0, 0.7, 0.04); p.userData.flat = true; s.grp.add(p);
    },
    "3D printer": k => {
      k.b(1.2, 0.12, 1.0, DK, 0, 0.06, 0); k.b(0.9, 0.04, 0.72, WHT, 0, 0.17, 0); [-1, 1].forEach(s => k.b(0.07, 1.5, 0.07, CH, s * 0.56, 0.87, -0.4)); k.b(1.2, 0.1, 0.12, DK, 0, 1.65, -0.4); k.b(1.14, 0.08, 0.08, GR, 0, 0.85, -0.4);
      k.b(0.1, 0.08, 0.6, GR, 0.3, 0.85, -0.1); k.b(0.22, 0.2, 0.2, ORG, 0.3, 0.83, 0.2); k.c(0.05, 0.1, CH, 0.3, 0.68, 0.2, 8).rotation.x = PI;
      k.b(0.32, 0.18, 0.32, ORG, 0.3, 0.28, 0.2); k.b(0.24, 0.12, 0.24, 0xff922b, 0.3, 0.4, 0.2); k.o(0.28, 0.1, RED, 0, 1.28, -0.45, 20).rotation.y = 0; k.z(0.12, 0.2, DG, 0, 1.28, -0.45, 10); k.tube(0.1, 1.1, 0.3, 0.86, RED, 0.012, -0.4);
    },
    "wire cutter": k => {
      k.b(1.2, 0.04, 0.9, WHT, 0, 0.04, 0); [-1, 1].forEach(s => { k.b(0.2, 0.75, 0.1, RED, s * 0.2, 0.7, 0).rotation.z = -s * 0.2; k.b(0.12, 0.4, 0.09, CH, s * 0.06, 0.28, 0).rotation.z = s * 0.25; });
      k.z(0.07, 0.14, GR, 0, 0.45, 0, 10); [-1, 1].forEach(s => k.b(0.06, 0.2, 0.1, DK, s * 0.2, 1.05, 0).rotation.z = -s * 0.2);
      [[0.5, RED, 0.2], [0.6, BLU, -0.15], [0.7, YEL, 0.3]].forEach(([x, c, z], i) => { k.b(0.3, 0.04, 0.04, c, x, 0.08, z).rotation.y = 0.3 * i; k.b(0.05, 0.05, 0.05, CH, x + 0.18, 0.08, z); });
    },
    "remote control": k => {
      const c = k.g(0, 0.3, 0.1, 0); c.grp.rotation.x = -0.35; c.b(1.1, 0.16, 0.5, DK, 0, 0, 0); [-1, 1].forEach(s => { c.b(0.2, 0.28, 0.44, 0x343a40, s * 0.52, -0.08, 0.08); c.y(0.07, 0.1, GR, s * 0.28, 0.12, 0.05, 10); c.s(0.08, 0.08, 0.08, s > 0 ? RED : BLU, s * 0.28, 0.2, 0.05, 8); });
      c.b(0.2, 0.04, 0.06, WHT, -0.43, 0.09, -0.13); c.b(0.06, 0.04, 0.2, WHT, -0.43, 0.09, -0.13); [[0.38, -0.12, GRN], [0.5, -0.12, RED], [0.44, -0.04, YEL], [0.44, -0.2, BLU]].forEach(([x, z, cc]) => c.s(0.04, 0.025, 0.04, cc, x, 0.09, z, 6)); c.y(0.02, 0.5, DK, 0.0, 0.3, -0.2, 6).rotation.z = 0.2; c.b(0.3, 0.02, 0.12, glow(GRN), 0, 0.09, 0.0);
    },
    "joystick": k => {
      k.b(0.9, 0.14, 0.9, DK, 0, 0.1, 0); k.y(0.3, 0.1, 0x343a40, 0, 0.2, 0, 14); const st = k.g(0, 0.26, 0, 0); st.grp.rotation.set(0.2, 0, -0.18); st.y(0.05, 0.62, CH, 0, 0.31, 0, 10); st.s(0.15, 0.15, 0.15, RED, 0, 0.7, 0, 12); st.s(0.07, 0.04, 0.07, 0xffa8a8, 0.04, 0.82, 0.04, 6);
      [-1, 1].forEach(s => k.s(0.07, 0.04, 0.07, s > 0 ? GRN : YEL, s * 0.32, 0.18, 0.28, 8)); k.y(0.06, 0.04, RED, 0.35, 0.18, -0.25, 8); k.tube(-0.4, 0.1, -0.7, 0.06, DK, 0.025, 0);
    },
    "lap timer": k => {
      k.b(1.0, 0.62, 0.36, DK, 0, 0.4, 0); k.b(0.84, 0.28, 0.03, 0x0b1020, 0, 0.55, 0.2); const p = textPlate("00:12.5", 0.78, 0.24, "#0b1020", "#69db7c"); p.position.set(0, 0.55, 0.22); k.t.add(p);
      k.y(0.07, 0.04, GRN, -0.22, 0.25, 0.19, 10).rotation.x = PI / 2; k.y(0.07, 0.04, RED, 0.0, 0.25, 0.19, 10).rotation.x = PI / 2; k.y(0.07, 0.04, YEL, 0.22, 0.25, 0.19, 10).rotation.x = PI / 2;
      [-1, 1].forEach(s => { k.b(0.05, 0.8, 0.05, CH, s * 0.62, 0.55, 0.35); k.s(0.05, 0.05, 0.05, glow(s > 0 ? RED : GRN), s * 0.62, 0.98, 0.35, 6); }); k.tube(-0.62, 0.7, 0.62, 0.7, glow(0xff6b6b), 0.01, 0.35);
    },
    "points display": k => {
      [-1, 1].forEach(s => k.b(0.07, 1.0, 0.07, DG, s * 0.55, 0.5, -0.1)); k.b(1.5, 0.08, 0.3, DG, 0, 0.04, -0.1); k.b(1.5, 0.78, 0.1, DK, 0, 1.15, -0.1);
      const p = textPlate("10 : 08", 1.36, 0.6, "#0b1020", "#ffd43b"); p.position.set(0, 1.12, -0.04); k.t.add(p); k.b(1.5, 0.07, 0.11, glow(CY), 0, 1.58, -0.1); k.b(0.3, 0.1, 0.02, glow(GRN), -0.5, 0.82, -0.04); k.b(0.3, 0.1, 0.02, glow(RED), 0.5, 0.82, -0.04);
    },
    "robot cup": k => {
      k.b(0.7, 0.12, 0.7, 0x7f5539, 0, 0.06, 0); k.y(0.3, 0.1, GOLD, 0, 0.17, 0, 16); k.y(0.09, 0.45, GOLD, 0, 0.45, 0, 12); k.y(0.24, 0.55, GOLD, 0, 1.0, 0, 20, 1.55);
      [-1, 1].forEach(s => { const h = k.o(0.17, 0.035, GOLD, s * 0.38, 1.05, 0, 14, PI); h.rotation.z = s > 0 ? -PI / 2 : PI / 2; }); k.s(0.12, 0.12, 0.12, glow(0xfff3bf), 0, 1.4, 0, 8); k.b(0.3, 0.16, 0.02, 0xc9a227, 0, 0.2, 0.31);
    }
  };
  const CODE_MAT = { v: null }, APP_MAT = { v: null }, WIRE_MAT = { v: null };
  // ---------- ảnh vẽ dùng chung ----------
  function drawTextures() {
    const ct = skin(2.4, 1.5, 100, (x, w, h) => {   // màn hình laptop: code Python-like
      x.fillStyle = "#0b1020"; x.fillRect(0, 0, w, h); x.fillStyle = "#1c2541"; x.fillRect(0, 0, w, 0.18);
      const L = [[["def ", "#da77f2"], ["go", "#69db7c"], ["():", "#dee2e6"]], [["  robot", "#74c0fc"], [".forward(", "#dee2e6"], ["2", "#ffa94d"], [")", "#dee2e6"]], [["  for ", "#da77f2"], ["i ", "#dee2e6"], ["in ", "#da77f2"], ["range(", "#69db7c"], ["4", "#ffa94d"], ["):", "#dee2e6"]], [["    robot", "#74c0fc"], [".left()", "#dee2e6"]], [["go", "#69db7c"], ["()", "#dee2e6"]]];
      L.forEach((ln, i) => { let cx = 0.15; x.font = "0.17px monospace"; x.textBaseline = "alphabetic"; ln.forEach(([t, c]) => { x.fillStyle = c; x.fillText(t, cx, 0.44 + i * 0.24); cx += x.measureText(t).width; }); }); x.fillStyle = "#3bc9db"; x.fillRect(0.95, 1.15, 0.1, 0.18); });
    CODE_MAT.v = new THREE.MeshBasicMaterial({ map: ct });
    const at = skin(2, 1.36, 90, (x, w, h) => {   // màn hình cảm ứng: lưới biểu tượng ứng dụng
      const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#364fc7"); gr.addColorStop(1, "#12b886"); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { x.fillStyle = ["#ff6b6b", "#ffa94d", "#ffe066", "#69db7c", "#74c0fc", "#b197fc", "#f783ac", "#63e6be"][(r * 4 + c) % 8]; x.beginPath(); x.roundRect ? x.roundRect(0.18 + c * 0.45, 0.2 + r * 0.38, 0.32, 0.3, 0.07) : x.rect(0.18 + c * 0.45, 0.2 + r * 0.38, 0.32, 0.3); x.fill(); }
      x.fillStyle = "rgba(255,255,255,.5)"; x.fillRect(0.6, 1.25, 0.8, 0.06); });
    APP_MAT.v = new THREE.MeshBasicMaterial({ map: at });
    const wt = skin(3.2, 2.36, 80, (x, w, h) => {   // sơ đồ nối dây (pin – công tắc – đèn)
      x.fillStyle = "#1c3d8f"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(255,255,255,.12)"; x.lineWidth = 0.02; for (let X = 0; X < w; X += 0.2) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); } for (let Y = 0; Y < h; Y += 0.2) { x.beginPath(); x.moveTo(0, Y); x.lineTo(w, Y); x.stroke(); }
      x.lineWidth = 0.09; x.lineCap = "round"; x.strokeStyle = "#ff6b6b"; x.beginPath(); x.moveTo(0.6, 1.2); x.lineTo(0.6, 0.5); x.lineTo(1.4, 0.5); x.stroke(); x.beginPath(); x.moveTo(1.9, 0.5); x.lineTo(2.6, 0.5); x.lineTo(2.6, 1.0); x.stroke();
      x.strokeStyle = "#69c0ff"; x.beginPath(); x.moveTo(0.6, 1.5); x.lineTo(0.6, 1.9); x.lineTo(2.6, 1.9); x.lineTo(2.6, 1.55); x.stroke();
      x.fillStyle = "#fff"; x.fillRect(0.45, 1.2, 0.3, 0.06); x.fillRect(0.52, 1.36, 0.16, 0.06); x.fillStyle = "#ffe066"; x.beginPath(); x.arc(2.6, 1.28, 0.3, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = 0.05; x.beginPath(); x.moveTo(2.45, 1.15); x.lineTo(2.75, 1.41); x.moveTo(2.75, 1.15); x.lineTo(2.45, 1.41); x.stroke();
      x.fillStyle = "#fff"; x.beginPath(); x.arc(1.4, 0.5, 0.07, 0, 7); x.arc(1.9, 0.5, 0.07, 0, 7); x.fill(); x.lineWidth = 0.06; x.beginPath(); x.moveTo(1.4, 0.5); x.lineTo(1.84, 0.28); x.stroke();
      x.fillStyle = "#e9ecef"; x.font = "bold 0.2px system-ui"; x.textAlign = "center"; x.fillText("BATTERY", 0.6, 2.18); x.fillText("SWITCH", 1.65, 0.2); x.fillText("LAMP", 2.6, 0.78); });
    WIRE_MAT.v = new THREE.MeshBasicMaterial({ map: wt });
  }
  // ---------- tường + sàn + trần ----------
  function wall(len, h, o) {
    const south = o.z > 0, tex = skin(len, h, 10, (x, w, hh) => {
      x.fillStyle = "#f1f4f8"; x.fillRect(0, 0, w, hh); x.fillStyle = "#dfe6ee"; for (let X = 2.5; X < w; X += 2.5) x.fillRect(X - 0.02, 0, 0.04, hh);
      x.fillStyle = "#2b3a67"; x.fillRect(0, hh - 1.2, w, 1.2); x.fillStyle = "#3bc9db"; x.fillRect(0, hh - 1.3, w, 0.1); x.fillStyle = "rgba(59,201,219,.25)"; x.fillRect(0, hh - 1.5, w, 0.2);
      x.fillStyle = "#2b3a67"; x.fillRect(0, 0, w, 0.7); x.fillStyle = "#3bc9db"; x.fillRect(0, 0.7, w, 0.08);
      for (let X = 3; X < w - 3; X += 6) { if (south && Math.abs(X + 2.5 - w / 2) < 3.4) continue; const Y = 3.2, ww = 5, wh = 4.2;   // cửa sổ cao, thấy phố xa
        x.fillStyle = "#364fc7"; x.fillRect(X - 0.12, Y - 0.12, ww + 0.24, wh + 0.24); const gr = x.createLinearGradient(0, Y, 0, Y + wh); gr.addColorStop(0, "#a5d8ff"); gr.addColorStop(1, "#e7f5ff"); x.fillStyle = gr; x.fillRect(X, Y, ww, wh);
        x.fillStyle = "#91a7ff"; [[0.3, 1.4, 0.8], [1.2, 2.2, 0.9], [2.3, 1.1, 0.7], [3.1, 2.6, 0.8], [4.0, 1.7, 0.7]].forEach(([bx, bh, bw]) => x.fillRect(X + bx, Y + wh - bh, bw, bh));
        x.strokeStyle = "#364fc7"; x.lineWidth = 0.1; x.beginPath(); x.moveTo(X + ww / 2, Y); x.lineTo(X + ww / 2, Y + wh); x.moveTo(X, Y + wh * 0.5); x.lineTo(X + ww, Y + wh * 0.5); x.stroke(); }
      x.fillStyle = "#3bc9db"; x.fillRect(0, 2.2, w, 0.07); x.fillStyle = "rgba(59,201,219,.2)"; x.fillRect(0, 2.07, w, 0.33);   // dải LED
      if (south) { const dx = w / 2 - 2.2; x.fillStyle = "#364fc7"; x.fillRect(dx - 0.2, hh - 3.5, 4.8, 3.5); x.fillStyle = "#cfe8ff"; x.fillRect(dx, hh - 3.3, 4.4, 3.3); x.fillStyle = "rgba(255,255,255,.55)"; x.fillRect(dx, hh - 3.3, 1.9, 3.3); x.fillRect(dx + 2.5, hh - 3.3, 1.9, 3.3); x.fillStyle = "#364fc7"; x.fillRect(dx + 2.15, hh - 3.3, 0.1, 3.3);
        x.fillStyle = "#2b8a3e"; x.fillRect(w / 2 - 0.9, hh - 4.5, 1.8, 0.7); x.fillStyle = "#fff"; x.font = "bold 0.5px system-ui, sans-serif"; x.textAlign = "center"; x.fillText("EXIT", w / 2, hh - 3.98); }
    });
    return new THREE.MeshLambertMaterial({ map: tex });
  }
  // ---------- đường chạy robot dò vạch (hình chữ nhật bo góc, tâm (0, 4), nửa kích thước 7,2 × 5,2) ----------
  const LOOP = { cx: 0, cz: 4, hx: 7.2, hz: 5.2, r: 1.6 };
  function loopPts() {
    const { cx, cz, hx, hz, r } = LOOP, pts = []; const N = 14;
    const arc = (ox, oz, a0) => { for (let i = 0; i <= N; i++) { const a = a0 + (PI / 2) * i / N; pts.push([ox + Math.cos(a) * r, oz + Math.sin(a) * r]); } };
    arc(cx + hx - r, cz - hz + r, -PI / 2); arc(cx + hx - r, cz + hz - r, 0); arc(cx - hx + r, cz + hz - r, PI / 2); arc(cx - hx + r, cz - hz + r, PI);
    pts.push(pts[0]); const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, cum, len: cum[cum.length - 1] };
  }
  const sampleLoop = (L, d) => { d = ((d % L.len) + L.len) % L.len; let i = 1; while (i < L.cum.length - 1 && L.cum[i] < d) i++; const f = (d - L.cum[i - 1]) / Math.max(1e-6, L.cum[i] - L.cum[i - 1]), a = L.pts[i - 1], b = L.pts[i]; return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, dx: b[0] - a[0], dz: b[1] - a[1] }; };

  let V = null;
  function furnish(P, g, cx, cz, W, D) {
    const S = P.room.solids, HW = W / 2, HD = D / 2, Ht = (P.size || {}).h || 12;
    const R = new THREE.Group(); R.position.set(cx, 0, cz); g.add(R);
    const dyn = new THREE.Group(); dyn.position.set(cx, 0, cz); g.add(dyn); P.dyn = dyn;
    const k = K(R), reg = {};
    const sol = (x, z, hw, hd) => S.push({ x: cx + x, z: cz + z, hw, hd });
    const anc = (zone, w, x, y, z, sx, sz) => { (reg[zone] = reg[zone] || {})[w] = [cx + x, y, cz + z, cx + sx, cz + sz]; };
    const gPl = new THREE.PlaneGeometry(1, 1), gCirc = new THREE.CircleGeometry(1, 28);
    const flatM = (geo, m, x, z, y, sx, sz) => { const o = new THREE.Mesh(geo, m); o.rotation.x = -PI / 2; o.position.set(x, y, z); o.scale.set(sx, sz, 1); o.userData.flat = true; R.add(o); return o; };
    const rect = (c, x, z, w, d, y) => flatM(gPl, mat(c), x, z, y || 0.02, w, d), disc = (c, x, z, r, y) => flatM(gCirc, mat(c), x, z, y || 0.03, r, r);
    V = { P, cx, cz, spin: [], blink: [] };
    drawTextures();
    // ---- SÀN: bê tông sáng + lưới mờ ----
    const flt = skin(5, 5, 20, (x, w, h) => { x.fillStyle = "#e3e8ee"; x.fillRect(0, 0, w, h); x.fillStyle = "#d3dae3"; x.fillRect(0, 0, w, 0.04); x.fillRect(0, 0, 0.04, h); for (let i = 0; i < 40; i++) { x.fillStyle = i % 2 ? "#dde3ea" : "#eaeff4"; x.fillRect((i * 0.618 * w * 7) % w, (i * 0.382 * h * 11) % h, 0.12, 0.07); } });
    flt.wrapS = flt.wrapT = THREE.RepeatWrapping; flt.repeat.set(W / 5, D / 5); g.children[0].material = new THREE.MeshLambertMaterial({ map: flt });
    g.children.forEach(o => { const gm = o.geometry && o.geometry.parameters; if (!gm) return;   // cửa mặc định: dùng cửa vẽ trên tường; thảm cửa đổi màu
      if (o.geometry.type === "PlaneGeometry" && gm.width === 1.8 && gm.height === 2.6) o.visible = false;
      if (o.geometry.type === "BoxGeometry" && gm.width === 2.4 && gm.height === 0.04) o.material = mat(0x364fc7); });
    // ---- trần phẳng + dải đèn + xà ----
    const ceil = skin(W, D, 6, (x, w, h) => { x.fillStyle = "#f4f6fa"; x.fillRect(0, 0, w, h); x.fillStyle = "#dfe5ee"; for (let X = 0; X < w; X += 2.5) x.fillRect(X, 0, 0.05, h); for (let Y = 0; Y < h; Y += 2.5) x.fillRect(0, Y, w, 0.05);
      for (let Z = 5; Z < h; Z += 10) for (let X = 4; X < w - 3; X += 8) { x.fillStyle = "#fff"; x.fillRect(X, Z, 5, 0.5); x.fillStyle = "#c5f6fa"; x.fillRect(X - 0.1, Z - 0.1, 5.2, 0.7); x.fillStyle = "#fff"; x.fillRect(X, Z, 5, 0.5); } });
    { const c = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: ceil })); c.rotation.x = PI / 2; c.position.set(0, Ht, 0); c.userData.flat = true; R.add(c); }
    [-20, -10, 0, 10, 20].forEach(z => { k.b(W, 0.3, 0.3, CH, 0, Ht - 0.4, z); k.b(W, 0.06, 0.1, glow(LED), 0, Ht - 0.58, z); });
    [-12.5, 12.5].forEach(x => k.b(0.3, 0.3, D, CH, x, Ht - 0.7, 0));
    // ---- cột trụ sát tường + tủ rack server SW ----
    [[-HW + 0.6, -HD + 0.6], [HW - 0.6, -HD + 0.6], [-HW + 0.6, HD - 0.6], [HW - 0.6, HD - 0.6]].forEach(([x, z]) => { k.b(1.0, Ht, 1.0, 0xe9ecef, x, Ht / 2, z); k.b(1.04, 1.2, 1.04, DB, x, 0.6, z); k.b(1.04, 0.06, 1.04, glow(LED), x, 1.25, z); });
    for (let i = 0; i < 3; i++) { const x = -23 + i * 1.1, z = 21.5; k.b(0.95, 2.4, 0.8, DK, x, 1.2, z); for (let j = 0; j < 8; j++) { k.b(0.8, 0.08, 0.03, glow(j % 3 === 0 ? GRN : LED), x, 0.4 + j * 0.25, z - 0.42); k.b(0.14, 0.05, 0.03, glow(j % 4 === 0 ? ORG : GRN), x + 0.28, 0.4 + j * 0.25 + 0.1, z - 0.42); } }
    sol(-21.9, 21.5, 1.65, 0.45);
    // ---- thảm khu ----
    rect(0xdbe4ff, -13.5, -14.5, 21.5, 20); rect(0xffe8cc, 13.5, -14.5, 21.5, 20); rect(0xe5dbff, -18, 6.5, 11.5, 21.5); rect(0xfff0bf, 18, 6.5, 11.5, 21.5);
    [-2.2, 2.2].forEach(x => { rect(LED, x, 18.2, 0.12, 12.4, 0.025); rect(LED, x, -14.2, 0.12, 20, 0.025); });   // lối chính (viền xanh ngọc)
    // ---- SÂN THỬ: thảm trắng 20 × 15 + băng đen + vòng sumo + ... ----
    const mt = skin(20, 15, 28, (x, w, h) => {
      x.fillStyle = "#f8f9fa"; x.fillRect(0, 0, w, h); x.strokeStyle = "#e1e6ec"; x.lineWidth = 0.03; for (let X = 1; X < w; X++) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); } for (let Y = 1; Y < h; Y++) { x.beginPath(); x.moveTo(0, Y); x.lineTo(w, Y); x.stroke(); }
      x.fillStyle = "#2b3a67"; x.fillRect(0, 0, w, 0.3); x.fillRect(0, h - 0.3, w, 0.3); x.fillRect(0, 0, 0.3, h); x.fillRect(w - 0.3, 0, 0.3, h);
      const L = LOOP, ox = 10, oz = 4; x.strokeStyle = "#1a1b1e"; x.lineWidth = 0.5; x.lineJoin = "round"; x.beginPath();
      const l = L.cx + ox - L.hx, rr = L.cx + ox + L.hx, t = L.cz + oz - L.hz, b = L.cz + oz + L.hz, r = L.r; x.moveTo(l + r, t); x.lineTo(rr - r, t); x.arcTo(rr, t, rr, t + r, r); x.lineTo(rr, b - r); x.arcTo(rr, b, rr - r, b, r); x.lineTo(l + r, b); x.arcTo(l, b, l, b - r, r); x.lineTo(l, t + r); x.arcTo(l, t, l + r, t, r); x.closePath(); x.stroke();
      x.fillStyle = "#ffd43b"; [[10, t, 0], [rr, 8, PI / 2], [10, b, PI], [l, 8, -PI / 2]].forEach(([X, Y, a]) => { x.save(); x.translate(X, Y); x.rotate(a); x.beginPath(); x.moveTo(-0.3, 0.2); x.lineTo(0, -0.25); x.lineTo(0.3, 0.2); x.lineTo(0, 0.05); x.fill(); x.restore(); });
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? "#212529" : "#ffffff"; x.fillRect(13.25 + j * 0.3, 12.6 + i * 0.3, 0.3, 0.3); }   // vạch đích caro
      x.fillStyle = "#12b886"; x.fillRect(l - 0.3, t + 0.5, 0.6, 0.12); x.fillStyle = "#2b3a67"; x.font = "bold 0.55px system-ui, sans-serif"; x.textAlign = "center"; x.fillText("START ▶", l + 2.4, t - 0.35); x.fillText("TEST TRACK", 10, 14.4); });
    { const m = new THREE.Mesh(new THREE.PlaneGeometry(20, 15), new THREE.MeshLambertMaterial({ map: mt })); m.rotation.x = -PI / 2; m.position.set(0, 0.03, 3.5); m.userData.flat = true; R.add(m); }
    // vòng sumo
    { const sx = -4.2, sz = 4.2; k.y(1.8, 0.14, DK, sx, 0.07, sz, 32); k.o(1.8, 0.07, WHT, sx, 0.15, sz, 32).rotation.x = PI / 2; k.o(1.45, 0.025, RED, sx, 0.15, sz, 28).rotation.x = PI / 2; k.b(0.9, 0.01, 0.1, RED, sx - 0.6, 0.15, sz); k.b(0.9, 0.01, 0.1, RED, sx + 0.6, 0.15, sz); sol(sx, sz, 1.8, 1.8);
      V.sumo = [0, 1].map(i => { const b = new THREE.Group(); b.position.set(sx, 0.15, sz); dyn.add(b); const kb = K(b); kb.b(0.55, 0.2, 0.5, i ? BLU : RED, 0, 0.17, 0); kb.b(0.12, 0.2, 0.52, CH, i ? -0.3 : 0.3, 0.1, 0); kb.s(0.05, 0.05, 0.05, glow(YEL), 0, 0.32, 0, 6); [-1, 1].forEach(s => { kb.z(0.09, 0.06, DK, -0.15, 0.09, s * 0.27, 8); kb.z(0.09, 0.06, DK, 0.15, 0.09, s * 0.27, 8); }); FL(b); if (!i) { } return b; });
      V.sumoC = [sx, sz]; anc("arena", "sumo ring", sx, 1.9, sz, sx, sz + 3.0); }
    // dốc
    { const rx = 5.0, rz = 4.0, sh = new THREE.Shape(); sh.moveTo(-1.3, 0); sh.lineTo(1.3, 0); sh.lineTo(1.3, 0.95); sh.closePath();   // nêm dốc: cao ở phía bắc
      const wg = new THREE.ExtrudeGeometry(sh, { depth: 3.4, bevelEnabled: false }); wg.translate(0, 0, -1.7); wg.rotateY(PI / 2); k.put(wg, YEL, rx, 0.02, rz, 1, 1, 1);
      for (let i = 0; i < 5; i++) { const z = -1.0 + i * 0.5, st = k.b(3.42, 0.02, 0.2, DK, rx, 0.02 + 0.95 * (1.3 - z) / 2.6 + 0.012, rz + z); st.rotation.x = Math.atan(0.95 / 2.6); }
      k.b(3.42, 0.02, 0.5, WHT, rx, 0.97, rz - 1.18).rotation.x = 0; sol(rx, rz, 1.75, 1.35); anc("arena", "ramp", rx, 2.0, rz, rx, rz + 2.9); }
    // vật cản
    { const ox = 8.9, oz = 3.0; [[-0.4, -0.5, RED], [0.35, 0.0, 0xf1f3f5], [-0.3, 0.5, RED]].forEach(([dx, dz, c], i) => { k.b(0.7, 0.55, 0.45, ORG, ox + dx, 0.3, oz + dz); k.b(0.72, 0.1, 0.47, WHT, ox + dx, 0.34, oz + dz); k.b(0.72, 0.1, 0.47, WHT, ox + dx, 0.5, oz + dz); });
      k.c(0.22, 0.6, ORG, ox + 0.1, 0.9, oz + 0.5, 10); k.c(0.2, 0.5, ORG, ox - 0.2, 0.95, oz - 0.1, 10); sol(ox, oz, 0.75, 0.85); anc("arena", "obstacle", ox, 1.7, oz, ox - 0.1, oz + 2.4); }
    // cổng kiểm tra
    { const gx = -7.2, gz = 2.0; [-1, 1].forEach(s => { k.b(0.14, 2.4, 0.14, CH, gx + s * 0.9, 1.2, gz); k.s(0.1, 0.1, 0.1, glow(s > 0 ? RED : GRN), gx + s * 0.9, 2.4, gz, 6); sol(gx + s * 0.9, gz, 0.15, 0.15); }); k.b(1.9, 0.14, 0.14, CH, gx, 2.35, gz); k.b(0.6, 0.35, 0.04, GRN, gx, 2.6, gz); k.y(0.015, 0.5, GR, gx, 2.75, gz, 6);
      const fl = k.b(0.5, 0.3, 0.02, glow(0xff6b6b), gx + 0.3, 2.9, gz); anc("arena", "checkpoint", gx, 3.3, gz, gx - 2.0, gz); }
    // vạch đích + cổng đích
    { const fx = 3.5, fz = 9.2; [-1, 1].forEach(s => { k.b(0.14, 2.5, 0.14, CH, fx, 1.25, fz + s * 1.3); sol(fx, fz + s * 1.3, 0.15, 0.15); }); k.b(0.14, 0.14, 2.74, CH, fx, 2.5, fz); const bn = textPlate("FINISH", 1.7, 0.4, "#212529", "#ffffff"); bn.position.set(fx + 0.1, 2.5, fz); bn.rotation.y = PI / 2; k.t.add(bn); const bn2 = textPlate("FINISH", 1.7, 0.4, "#212529", "#ffffff"); bn2.position.set(fx - 0.1, 2.5, fz); bn2.rotation.y = -PI / 2; k.t.add(bn2);
      anc("arena", "finish gate", fx, 3.0, fz, fx, fz + 2.6); }
    // đường kẻ (anchor) + bục cúp
    anc("arena", "line track", -7.2, 1.5, 8.2, -9.0, 8.0);
    // ---- BỤC TRƯNG BÀY ----
    const spot = (zone, col, x, z) => { disc(col, x, z, 0.52, 0.035); disc(0xffffff, x, z, 0.38, 0.04); };
    const podium = (zone, name, x, z, ry, ay) => {
      const col = ZC[zone], pg = k.g(x, 0, z, ry || 0);
      pg.b(1.7, 0.95, 1.7, WHT, 0, 0.475, 0); pg.b(1.8, 0.06, 1.8, col, 0, 0.98, 0); pg.b(1.5, 0.1, 0.04, glow(col), 0, 0.5, 0.86); pg.b(1.74, 0.1, 1.74, DG, 0, 0.05, 0);
      const inner = pg.g(0, 1.0, 0, 0); const sc = SC[name]; if (sc) inner.grp.scale.setScalar(sc);
      if (name === "drone") { /* dyn */ } else MODELS[name](inner);
      sol(x, z, 0.9, 0.9); spot(zone, col, x, z + 2.6); anc(zone, name, x, ay || 3.0, z, x, z + 2.6);
    };
    const grid = (zone, names, x0, z0, dx, dz, cols) => names.forEach((nm, i) => podium(zone, nm, x0 + (i % cols) * dx, z0 + Math.floor(i / cols) * dz, 0));
    const VOC = (typeof VOCAB !== "undefined" && VOCAB[P.id]) || [], by = z => VOC.filter(v => v.at === z).map(v => v.w);
    // drone: bay lơ lửng trong P.dyn
    const robotsN = by("robots"); const di = robotsN.indexOf("drone");
    grid("robots", robotsN, -21, -21, 5, 6.5, 4); grid("parts", by("parts"), 6, -21, 5, 6.5, 4);
    { const names = by("coding"); names.forEach((nm, i) => podium("coding", nm, -22 + (i % 3) * 4, -1 + Math.floor(i / 3) * 5, 0)); }
    { const names = by("build"); names.forEach((nm, i) => { const row = Math.floor(i / 3), c = i % 3; podium("build", nm, (row === 3 ? 18 : 14) + c * 4, -1 + row * 5, 0); }); }
    { const aN = { "remote control": [-9.5, 14.5], joystick: [-6.5, 14.5], "lap timer": [6.5, 14.5], "points display": [9.5, 14.5], "robot cup": [8.9, -2.6] }; Object.keys(aN).forEach(nm => podium("arena", nm, aN[nm][0], aN[nm][1], 0)); }
    // drone thật (bay): thay cho mô hình đứng yên
    if (di >= 0) { const x = -21 + (di % 4) * 5, z = -21 + Math.floor(di / 4) * 6.5; const dg = new THREE.Group(); dg.position.set(x, 2.2, z); dyn.add(dg); const kd = K(dg); kd.b(0.5, 0.16, 0.5, WHT, 0, 0, 0); kd.s(0.26, 0.12, 0.26, DB, 0, 0.1, 0, 10); kd.s(0.12, 0.12, 0.12, DK, 0, -0.14, 0.12, 8); kd.s(0.05, 0.05, 0.04, glow(LED), 0, -0.14, 0.23, 6);
      [0.8, -0.8].forEach(a => { const arm = kd.b(1.5, 0.07, 0.1, DK, 0, 0, 0); arm.rotation.y = a; }); [[0.55, 0.55], [-0.55, 0.55], [0.55, -0.55], [-0.55, -0.55]].forEach(([dx, dz], i) => { kd.y(0.1, 0.12, DG, dx, 0.04, dz, 10); const rt = new THREE.Group(); rt.position.set(dx, 0.14, dz); dg.add(rt); const kr = K(rt); kr.b(0.6, 0.02, 0.07, i % 2 ? LED : WHT, 0, 0, 0); kr.b(0.07, 0.02, 0.6, i % 2 ? LED : WHT, 0, 0.001, 0); FL(rt); V.spin.push({ o: rt, v: 28 }); });
      [-1, 1].forEach(s => { kd.b(0.05, 0.26, 0.05, DG, s * 0.3, -0.12, 0.2); kd.b(0.05, 0.05, 0.6, DG, s * 0.3, -0.26, 0); }); FL(dg); V.drone = { g: dg, y0: 2.2 }; k.y(0.5, 0.03, glow(LED), x, 1.04, z, 20); }
    // ---- khu: biển treo trần ----
    const banner = (txt, w, x, y, z, ry, col) => { [0, PI].forEach(a => { const p = textPlate(txt, w, w * 0.17, col, "#ffffff"); p.position.set(x + Math.sin(ry + a) * 0.06, y, z + Math.cos(ry + a) * 0.06); p.rotation.y = ry + a; R.add(p); });
      k.b(w + 0.2, w * 0.17 + 0.2, 0.08, DK, x, y, z).rotation.y = ry; [-1, 1].forEach(s => k.b(0.03, Ht - y - 0.3, 0.03, GR, x + s * (w / 2 - 0.2) * Math.cos(ry), (Ht + y) / 2, z - s * (w / 2 - 0.2) * Math.sin(ry))); };
    banner("ROBOT GALLERY  🤖", 7.5, -13.5, 7.4, -17.5, 0, "#4c6ef5"); banner("ROBOT PARTS  🔧", 7.5, 13.5, 7.4, -17.5, 0, "#e8590c"); banner("CODING CORNER  💻", 7.5, -18, 7.4, 6.5, PI / 2, "#7048e8");
    banner("BUILD BENCH  🛠️", 7.5, 18, 7.4, 6.5, PI / 2, "#e67700"); banner("TEST TRACK  🏁", 7.5, 0, 7.4, 13, 0, "#0ca678");
    // ---- MÀN HÌNH KHỐI LỆNH KHỔNG LỒ trên tường bắc + thanh sáng chạy từng dòng ----
    const SCR = { w: 14, h: 6, y: 6.5 };
    const bigT = skin(SCR.w, SCR.h, 36, (x, w, h) => {
      x.fillStyle = "#0b1020"; x.fillRect(0, 0, w, h); x.fillStyle = "#1c2541"; x.fillRect(0, 0, w, 0.7); x.fillStyle = "#74f0ff"; x.font = "bold 0.42px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("BLOCK CODE  –  Tell the robot what to do!", 0.4, 0.37);
      const blk = (Y, c, txt, ind) => { x.fillStyle = c; x.beginPath(); x.roundRect ? x.roundRect(0.5 + ind, Y, 5.6 - ind, 0.78, 0.14) : x.rect(0.5 + ind, Y, 5.6 - ind, 0.78); x.fill(); x.fillStyle = "rgba(255,255,255,.25)"; x.fillRect(0.7 + ind, Y + 0.06, 5.2 - ind, 0.1); x.fillStyle = "#fff"; x.font = "bold 0.4px system-ui, sans-serif"; x.fillText(txt, 0.85 + ind, Y + 0.42); };
      blk(1.1, "#ffa94d", "when ▶ clicked", 0); blk(2.0, "#4c6ef5", "move forward  3  steps", 0); blk(2.9, "#7048e8", "turn left  90°", 0); blk(3.8, "#12b886", "repeat  4  times", 0); blk(4.7, "#4c6ef5", "move forward  1  step", 0.5);
      x.fillStyle = "#12b886"; x.fillRect(0.5, 5.52, 5.6, 0.14);
      x.fillStyle = "#16213e"; x.fillRect(7.0, 1.1, 6.4, 4.5); x.strokeStyle = "#2f3e6b"; x.lineWidth = 0.03; for (let X = 7.0; X <= 13.4; X += 0.8) { x.beginPath(); x.moveTo(X, 1.1); x.lineTo(X, 5.6); x.stroke(); } for (let Y = 1.1; Y <= 5.6; Y += 0.9) { x.beginPath(); x.moveTo(7.0, Y); x.lineTo(13.4, Y); x.stroke(); }
      x.strokeStyle = "#ffd43b"; x.lineWidth = 0.14; x.lineJoin = "round"; x.beginPath(); x.moveTo(7.8, 4.7); x.lineTo(7.8, 2.0); x.lineTo(10.2, 2.0); x.lineTo(10.2, 3.8); x.lineTo(12.6, 3.8); x.stroke();
      x.fillStyle = "#12b886"; x.beginPath(); x.arc(7.8, 4.7, 0.3, 0, 7); x.fill(); x.fillStyle = "#ff6b6b"; x.beginPath(); x.arc(12.6, 3.8, 0.3, 0, 7); x.fill(); x.fillStyle = "#fff"; x.fillRect(7.65, 4.62, 0.3, 0.16); x.fillStyle = "#74f0ff"; x.font = "bold 0.34px system-ui"; x.textAlign = "center"; x.fillText("START", 7.8, 5.3); x.fillText("GOAL", 12.6, 3.3); x.fillText("The robot follows your commands", 10.2, 1.4); });
    { const m = new THREE.Mesh(new THREE.PlaneGeometry(SCR.w, SCR.h), new THREE.MeshBasicMaterial({ map: bigT })); m.position.set(0, SCR.y, -HD + 0.1); m.userData.flat = true; R.add(m);
      k.b(SCR.w + 0.5, SCR.h + 0.5, 0.1, DG, 0, SCR.y, -HD + 0.03).userData.flat = true; k.b(SCR.w + 0.5, 0.1, 0.12, glow(LED), 0, SCR.y - SCR.h / 2 - 0.3, -HD + 0.08).userData.flat = true;
      const bar = new THREE.Mesh(new THREE.PlaneGeometry(5.9, 0.9), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2 })); bar.position.set(-SCR.w / 2 + 0.5 + 2.9, 9.5 - 1.5, -HD + 0.13); FL(bar); dyn.add(bar); V.bar = { m: bar, top: SCR.y + SCR.h / 2 }; }
    // ---- tường: ghế sạc dọc tường nam + robot trưng bày nhỏ, cây xanh ----
    [[-16, 23.4], [-11, 23.4], [11, 23.4], [16, 23.4]].forEach(([x, z], i) => { k.b(2.6, 0.12, 0.7, DG, x, 0.5, z); k.b(2.6, 0.55, 0.1, DG, x, 0.85, z + 0.3); [-1.1, 1.1].forEach(s => k.b(0.1, 0.5, 0.6, DK, x + s, 0.25, z)); k.b(2.3, 0.04, 0.5, glow(LED), x, 0.58, z); sol(x, z, 1.35, 0.38); });
    [[-24, -2], [24, -2], [-24, 17.5], [24, 17.5]].forEach(([x, z]) => { k.b(1.1, 0.7, 1.1, 0xadb5bd, x, 0.35, z); k.b(1.0, 0.08, 1.0, 0x5c4033, x, 0.72, z); [[0, 0, 0.8], [-0.3, 0.2, 0.55], [0.3, -0.15, 0.6]].forEach(([dx, dz, r], i) => k.s(r, r * 1.2, r, i ? 0x37b24d : 0x2f9e44, x + dx, 1.3 + r * 0.4, z + dz, 8)); sol(x, z, 0.6, 0.6); });
    // cánh tay robot trang trí (SE) quay chậm
    { const ax = 22.5, az = 21.5; k.b(2.0, 0.3, 2.0, DK, ax, 0.15, az); k.y(0.7, 0.5, WHT, ax, 0.55, az, 16); sol(ax, az, 1.05, 1.05);
      const sw = new THREE.Group(); sw.position.set(ax, 0.8, az); dyn.add(sw); const ks = K(sw); ks.y(0.5, 0.5, ORG, 0, 0.25, 0, 14); const sh = new THREE.Group(); sh.position.set(0, 0.5, 0); sw.add(sh); const kh = K(sh); kh.z(0.3, 0.7, DG, 0, 0, 0, 12); kh.b(0.4, 2.0, 0.4, WHT, 0, 1.0, 0); kh.b(0.44, 1.8, 0.2, ORG, 0, 1.0, 0.18);
      const el = new THREE.Group(); el.position.set(0, 2.0, 0); sh.add(el); const ke = K(el); ke.z(0.26, 0.6, DG, 0, 0, 0, 12); ke.b(1.8, 0.34, 0.36, WHT, 0.9, 0, 0); ke.b(1.7, 0.2, 0.2, ORG, 0.9, 0, 0.15); ke.b(0.3, 0.3, 0.3, DG, 1.9, 0, 0); [-1, 1].forEach(s => ke.b(0.5, 0.07, 0.07, CH, 2.2, -0.06, s * 0.14)); ke.b(0.4, 0.4, 0.4, glow(LED), 2.45, 0, 0);
      FL(sw); V.arm = { sw, sh, el } }
    // robot dò vạch (chạy vòng quanh băng đen)
    { const rg = new THREE.Group(); dyn.add(rg); const kr = K(rg); kr.b(0.55, 0.14, 0.4, WHT, 0, 0.17, 0); kr.b(0.4, 0.12, 0.3, DB, -0.04, 0.29, 0); kr.s(0.045, 0.045, 0.045, glow(RED), 0.3, 0.2, 0, 6); kr.b(0.08, 0.04, 0.34, glow(LED), 0.24, 0.1, 0); [-1, 1].forEach(s => { kr.z(0.1, 0.06, DK, -0.12, 0.1, s * 0.23, 10); kr.z(0.1, 0.06, DK, 0.15, 0.1, s * 0.23, 10); }); kr.y(0.015, 0.3, GR, -0.18, 0.5, 0, 6); kr.b(0.2, 0.12, 0.02, ORG, -0.08, 0.64, 0); FL(rg); V.runner = rg; V.loop = loopPts(); V.runD = 0; }
    // ---- anchors: khớp theo TỪ (thứ tự = VOCAB.robotics) ----
    P.anchors = {}; VOC.forEach(v => { const a = (reg[v.at] || {})[v.w]; (P.anchors[v.at] = P.anchors[v.at] || []).push(a || [cx, 1, cz + 18, cx, cz + 18]); if (!a && typeof console !== "undefined") console.warn("robotics: chưa có chỗ bày cho", v.at, v.w); });
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    g.traverse(o => { if (o.isMesh && o.position.y > 3.7 && !o.userData.flag && o.parent !== dyn) o.userData.flat = true; });
  }
  // ---- chuyển động (chỉ chạy khi đang ở trong phòng này) ----
  TICKS.push((dt, t) => {
    if (!V || typeof room === "undefined" || !room || room.P !== V.P) return;
    V.spin.forEach(s => { s.o.rotation.y += s.v * dt; });
    if (V.drone) { V.drone.g.position.y = V.drone.y0 + Math.sin(t * 1.6) * 0.12; V.drone.g.rotation.z = Math.sin(t * 1.1) * 0.05; V.drone.g.rotation.y = t * 0.3; }
    if (V.runner) { V.runD += dt * 3.0; const q = sampleLoop(V.loop, V.runD); V.runner.position.set(q.x, 0.03, q.z); V.runner.rotation.y = Math.atan2(-q.dz, q.dx); }
    if (V.sumo) { const [sx, sz] = V.sumoC, o = Math.sin(t * 1.4) * 0.38; V.sumo[0].position.set(sx - 0.34 + o, 0.15, sz + Math.sin(t * 9) * 0.01); V.sumo[0].rotation.y = 0; V.sumo[1].position.set(sx + 0.34 + o, 0.15, sz - Math.sin(t * 9) * 0.01); V.sumo[1].rotation.y = PI; }
    if (V.bar) { const i = Math.floor(t / 0.9) % 6; V.bar.m.position.y = V.bar.top - [1.5, 2.4, 3.3, 4.2, 5.1, 6.1][i]; V.bar.m.scale.x = i === 4 ? 0.9 : 1; V.bar.m.position.x = -7 + 0.5 + 2.9 + (i === 4 ? 0.25 : 0); V.bar.m.visible = i !== 5; }
    if (V.arm) { const r = V.arm; r.sw.rotation.y = Math.sin(t * 0.45) * 1.3 - 2.0; r.sh.rotation.z = -0.35 + Math.sin(t * 0.8) * 0.3; r.el.rotation.z = -0.5 + Math.sin(t * 1.1 + 1) * 0.5; }
  });
  return { furnish, wall };
})();
INTERIORS["roboticshall"] = { furnish: ROBO_HALL.furnish, wall: ROBO_HALL.wall, bright: true };
