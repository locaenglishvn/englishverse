/* EnglishVerse – nội thất CÔNG XƯỞNG CƠ KHÍ (layout: "mechhall", CITY id "workshop", 72 × 64 × 16 m, 01/12 đợt 4). Mỗi nơi 1 file (xem docs/TEAM.md).
   Xưởng cơ khí rất lớn học từ vựng PHƯƠNG TIỆN + BỘ PHẬN XE + DỤNG CỤ + MÁY + AN TOÀN (60 món, VOCAB.workshop). Toạ độ tương đối tâm phòng; cửa ở rz +32, chỗ vào rz +27,5, lối chính rx 0 đi thẳng lên phía bắc.
     vehicles (bắc, rz -32…-6): SẢNH PHƯƠNG TIỆN sàn nhựa đường. Hàng sau rz -28: tàu hoả hơi nước, tàu điện, xe buýt, xe tải, xe ủi. Hàng trước rz -17,5: taxi, xe cảnh sát, xe cứu thương, xe van, ô tô, xe máy,
                xe trượt scooter, máy kéo, xe cứu hoả (trang trí). Trên không (rz -9,5): trực thăng quay cánh, khinh khí cầu, máy bay hai tầng cánh (trang trí). Bến tàu đông-bắc (rx 24…35): hồ nước + cầu tàu gỗ,
                thuyền buồm, tàu hàng, tàu ngầm (nhấp nhô).
     tools (tây): tường lỗ treo dụng cụ khổng lồ rx -35, 9 món + bàn thợ (êtô, búa). Góc xe đạp (rx -27, rz 12…19): 5 xe đạp + giá.
     safety (nam-tây, rz 29): 7 bục trưng bày đồ bảo hộ (mũ, mặt nạ hàn, chụp tai, ủng, găng, khẩu trang, biển cảnh báo).
     parts (nam-đông, rx 10…33): 2 hàng × 8 bục trưng bày bộ phận xe (bánh, lốp, động cơ, phanh, vô lăng…).
     machines (đông + tây): băng chuyền chạy + cánh tay robot + cẩu bánh lốp, xe nâng, máy phát điện, kích xe / bơm hơi / bình dầu, CẦU NÂNG xe ở tây (ô tô lên xuống) – Hank đứng cạnh.
   Mái răng cưa kính, xà thép, đèn công nghiệp, CẨU TRỤC chạy trên trần, bánh răng lớn quay trên tường. Vật chuyển động gắn userData.flag (không bị gộp khối) trong P.dyn.
   Bộ dựng xe (WORKSHOP_HALL.VEH / buildVehicle) dùng chung với ngoại thất parts/exteriors/workshop.js (gọi lúc chạy, sau khi mọi file đã nạp). Không logo hãng. */
const WORKSHOP_HALL = (function () {
  const GLASS = 0xa5d8ff, DK = 0x2b2d31, CH = 0xced4da, GR = 0x868e96, DG = 0x495057, RED = 0xe03131, YEL = 0xfab005, WHT = 0xf8f9fa, BLU = 0x1c7ed6, ORG = 0xf08c00, GRN = 0x2f9e44;
  const GB = new THREE.BoxGeometry(1, 1, 1), gCyl = {}, gSph = {}, HEMI = new THREE.SphereGeometry(1, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2);
  const cylG = (rt, s) => gCyl[rt + "|" + s] || (gCyl[rt + "|" + s] = new THREE.CylinderGeometry(rt, 1, 1, s));
  const sphG = s => gSph[s] || (gSph[s] = new THREE.SphereGeometry(1, s, Math.max(4, s - 3)));
  const mm = c => typeof c === "number" ? mat(c) : c;
  const VCOL = new THREE.MeshLambertMaterial({ vertexColors: true });
  const FL = o => { o.traverse(m => { m.userData.flag = true; }); return o; };
  // ================= BỘ KHỐI: k.b hộp · k.y/x/z trụ đứng / nằm theo x / theo z · k.s cầu · k.h bán cầu · k.o vòng xuyến · k.w bánh xe (trục z) · k.g nhóm con =================
  function K(t) {
    const put = (geo, c, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(geo, mm(c)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); t.add(m); return m; };
    const k = {
      t, put,
      b: (w, h, d, c, x, y, z) => put(GB, c, x, y, z, w, h, d),
      y: (r, h, c, x, y, z, s, rt) => put(cylG(rt == null ? 1 : rt, s || 12), c, x, y, z, r, h, r),
      x: (r, h, c, x, y, z, s, rt) => { const m = k.y(r, h, c, x, y, z, s, rt); m.rotation.z = Math.PI / 2; return m; },
      z: (r, h, c, x, y, z, s, rt) => { const m = k.y(r, h, c, x, y, z, s, rt); m.rotation.x = Math.PI / 2; return m; },
      s: (rx, ry, rz, c, x, y, z, seg) => put(sphG(seg || 10), c, x, y, z, rx, ry, rz),
      h: (rx, ry, rz, c, x, y, z) => put(HEMI, c, x, y, z, rx, ry, rz),
      o: (R, tube, c, x, y, z, seg, arc) => { const m = new THREE.Mesh(new THREE.TorusGeometry(R, tube, 6, seg || 16, arc || Math.PI * 2), mm(c)); m.position.set(x, y, z); t.add(m); return m; },
      w: (r, wd, x, y, z) => { k.z(r, wd, 0x2b2d31, x, y, z, 14); k.z(r * 0.55, wd + 0.04, 0xced4da, x, y, z, 10); },
      tube: (x1, y1, x2, y2, c, r, z) => { const d = Math.hypot(x2 - x1, y2 - y1), m = k.b(d, r * 2, r * 2, c, (x1 + x2) / 2, (y1 + y2) / 2, z || 0); m.rotation.z = Math.atan2(y2 - y1, x2 - x1); return m; },
      g: (px, py, pz, ry) => { const g = new THREE.Group(); g.position.set(px, py, pz); g.rotation.y = ry || 0; t.add(g); const s = K(g); s.grp = g; return s; }
    };
    return k;
  }
  function fuseKit(fn) {   // gộp cả mô hình thành 1 khối có màu đỉnh (để cho chuyển động mà chỉ tốn 1 lần vẽ)
    const t = new THREE.Group(); fn(K(t)); t.updateMatrixWorld(true);
    const pos = [], nor = [], col = [], idx = []; let off = 0; const c = new THREE.Color(), v = new THREE.Vector3(), nm = new THREE.Matrix3();
    t.traverse(o => { if (!o.isMesh) return; const gm = o.geometry, P = gm.attributes.position, N = gm.attributes.normal, I = gm.index; c.set(o.material.color); nm.getNormalMatrix(o.matrixWorld);
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z); col.push(c.r, c.g, c.b); }
      if (I) for (let i = 0; i < I.count; i++) idx.push(I.getX(i) + off); else for (let i = 0; i < P.count; i++) idx.push(i + off); off += P.count; });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
    const m = new THREE.Mesh(g, VCOL); m.userData.flag = true; return m;
  }
  function gearGeo(rOut, rIn, n, hole, depth) {   // bánh răng có lỗ trục + 5 lỗ nhẹ (căn giữa theo trục z) – dùng chung với ngoại thất
    const sh = new THREE.Shape(), st = Math.PI * 2 / n, pt = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
    for (let i = 0; i < n; i++) [[rIn, 0], [rOut, 0.15], [rOut, 0.45], [rIn, 0.6]].forEach(([r, f], j) => { const p = pt(r, (i + f) * st); (i === 0 && j === 0) ? sh.moveTo(p[0], p[1]) : sh.lineTo(p[0], p[1]); });
    const h = new THREE.Path(); h.absarc(0, 0, hole, 0, Math.PI * 2, true); sh.holes.push(h);
    for (let i = 0; i < 5; i++) { const c = pt((rIn + hole) / 2, i / 5 * Math.PI * 2), q = new THREE.Path(); q.absarc(c[0], c[1], (rIn - hole) * 0.24, 0, Math.PI * 2, true); sh.holes.push(q); }
    const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 6 }); geo.translate(0, 0, -depth / 2); return geo;
  }
  const hull = (L, B, hgt, bow) => { const sh = new THREE.Shape(); sh.moveTo(-L / 2, -B / 2); sh.lineTo(L * 0.18, -B / 2); sh.lineTo(L / 2, 0); sh.lineTo(L * 0.18, B / 2); sh.lineTo(-L / 2, B / 2); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: hgt, bevelEnabled: false }); g.rotateX(-Math.PI / 2); return g; };

  // ================= XE (hệ toạ độ riêng: dài theo x, mũi xe +x, ngang z, y lên, chân xe y = 0) =================
  function sedan(k, L, Wd, col) {
    const h = Wd / 2;
    k.b(L, 0.55, Wd, col, 0, 0.74, 0); k.b(L * 0.3, 0.1, Wd * 0.96, col, L * 0.33, 1.05, 0); k.b(L * 0.22, 0.1, Wd * 0.96, col, -L * 0.39, 1.05, 0);
    k.b(L * 0.4, 0.5, Wd * 0.9, GLASS, -L * 0.04, 1.34, 0); [-1, 1].forEach(a => [-1, 1].forEach(b => k.b(0.07, 0.5, 0.07, col, -L * 0.04 + a * L * 0.2, 1.34, b * Wd * 0.45)));
    k.b(L * 0.44, 0.07, Wd * 0.92, col, -L * 0.04, 1.62, 0);
    [-1, 1].forEach(s => { k.b(0.05, 0.16, 0.34, 0xfff3bf, L / 2, 0.85, s * Wd * 0.3); k.b(0.05, 0.14, 0.3, RED, -L / 2, 0.85, s * Wd * 0.3); });
    k.b(0.14, 0.2, Wd * 0.96, DG, L / 2, 0.52, 0); k.b(0.14, 0.2, Wd * 0.96, DG, -L / 2, 0.52, 0);
    [-1, 1].forEach(sx => [-1, 1].forEach(sz => k.w(0.38, 0.26, sx * L * 0.3, 0.38, sz * (h - 0.1))));
  }
  function van(k, col, amb) {
    k.b(5.2, 0.55, 2.0, col, 0, 0.78, 0); k.b(3.9, 1.35, 2.0, col, -0.65, 1.7, 0); k.b(0.05, 0.8, 1.7, GLASS, 1.32, 1.75, 0); k.b(1.0, 0.7, 2.02, GLASS, 0.85, 1.8, 0);
    k.b(0.14, 0.2, 2.0, DG, 2.6, 0.55, 0); k.b(0.14, 0.2, 2.0, DG, -2.6, 0.55, 0);
    [-1, 1].forEach(s => { k.b(0.05, 0.18, 0.34, 0xfff3bf, 2.6, 0.95, s * 0.6); k.b(0.05, 0.3, 0.2, RED, -2.6, 1.0, s * 0.85); });
    [-1, 1].forEach(sx => [-1, 1].forEach(sz => k.w(0.42, 0.28, sx * 1.65, 0.42, sz * 0.9))); k.b(0.9, 0.04, 2.02, DG, -1.5, 1.7, 0);
    if (amb) { k.b(3.92, 0.3, 2.04, RED, -0.65, 1.3, 0); k.b(0.28, 0.9, 2.06, RED, -0.9, 2.0, 0); k.b(0.9, 0.28, 2.06, RED, -0.9, 2.0, 0); k.b(0.5, 0.14, 0.45, RED, -0.2, 2.45, -0.3); k.b(0.5, 0.14, 0.45, BLU, -0.2, 2.45, 0.3); k.b(0.05, 0.6, 1.5, GLASS, -2.62, 1.75, 0); }
    else { k.b(3.92, 0.12, 2.04, WHT, -0.65, 1.3, 0); k.b(0.05, 0.6, 1.5, DG, -2.62, 1.75, 0); }
  }
  function bike(k, col) {   // xe đạp: dài 1,8 m
    [-0.62, 0.62].forEach(x => { k.o(0.36, 0.035, 0x2b2d31, x, 0.4, 0, 18); k.o(0.3, 0.012, CH, x, 0.4, 0, 14); k.z(0.05, 0.08, GR, x, 0.4, 0, 8); });
    k.tube(-0.62, 0.4, -0.12, 0.42, col, 0.025); k.tube(-0.12, 0.42, 0.2, 0.92, col, 0.03); k.tube(-0.62, 0.4, 0.2, 0.92, col, 0.025); k.tube(-0.12, 0.42, 0.62, 0.4, col, 0.03); k.tube(0.2, 0.92, 0.5, 0.95, col, 0.03); k.tube(0.5, 0.95, 0.62, 0.4, GR, 0.025);
    k.tube(-0.12, 0.42, -0.2, 1.0, col, 0.025); k.b(0.3, 0.06, 0.1, DK, -0.2, 1.05, 0); k.b(0.06, 0.06, 0.5, DK, 0.5, 0.98, 0); k.b(0.08, 0.1, 0.1, RED, 0.5, 0.98, 0.26);
    k.z(0.12, 0.05, GR, -0.12, 0.42, 0.04, 10); k.b(0.05, 0.28, 0.05, DK, -0.12, 0.3, 0.14); k.b(0.14, 0.04, 0.1, DK, -0.12, 0.17, 0.2);
  }
  function fireEngine(k) {
    k.b(7.4, 0.5, 2.3, DG, 0, 0.8, 0); k.b(2.2, 1.8, 2.3, RED, 2.6, 1.9, 0); k.b(0.05, 0.8, 2.0, GLASS, 3.72, 2.2, 0); k.b(1.1, 0.7, 2.32, GLASS, 3.0, 2.2, 0);
    k.b(4.8, 1.7, 2.3, RED, -1.0, 1.85, 0); k.b(4.82, 0.12, 2.32, WHT, -1.0, 1.7, 0); [-2.8, -1.4, 0, 1.4].forEach(x => { k.b(0.9, 0.9, 2.34, 0xc92a2a, x * 0.9 - 0.4, 1.95, 0); k.b(0.78, 0.04, 2.36, CH, x * 0.9 - 0.4, 2.25, 0); });
    k.b(5.2, 0.12, 0.6, GR, -1.0, 2.82, 0); [0, 1, 2, 3, 4].forEach(i => k.b(0.06, 0.4, 0.5, GR, -3.4 + i * 1.0, 2.85, 0)); k.b(0.5, 0.14, 0.8, RED, 2.6, 2.9, 0); k.b(0.3, 0.14, 0.4, BLU, 2.6, 3.0, 0);
    k.x(0.17, 3.6, YEL, -1.2, 3.05, 0.7, 8); k.b(0.14, 0.2, 2.3, CH, 3.78, 0.6, 0);
    [-1, 1].forEach(s => { k.b(0.05, 0.2, 0.34, 0xfff3bf, 3.72, 1.0, s * 0.8); [2.6, -0.8, -2.3].forEach(x => k.w(0.52, 0.3, x, 0.52, s * 1.0)); });
  }
  const VEH = {
    car: k => { sedan(k, 4.2, 1.8, 0x339af0); k.b(1.6, 0.05, 1.3, DG, -0.15, 1.68, 0); },
    taxi: k => { sedan(k, 4.4, 1.8, YEL); k.b(4.42, 0.1, 1.82, DK, 0, 0.8, 0); k.b(0.7, 0.2, 0.34, WHT, -0.15, 1.78, 0); },
    "police car": k => { sedan(k, 4.4, 1.8, WHT); k.b(3.2, 0.28, 1.84, BLU, 0, 0.74, 0); k.b(0.5, 0.14, 0.45, RED, -0.2, 1.74, -0.25); k.b(0.5, 0.14, 0.45, BLU, -0.2, 1.74, 0.25); },
    van: k => van(k, 0x69db7c, false),
    ambulance: k => van(k, WHT, true),
    bus: k => {
      k.b(11, 2.0, 2.6, WHT, 0, 1.55, 0); k.b(11.02, 0.4, 2.62, RED, 0, 1.0, 0); k.b(9.6, 0.8, 2.64, 0x74c0fc, -0.2, 2.1, 0); for (let i = 0; i < 7; i++) k.b(0.12, 0.82, 2.66, WHT, -4.4 + i * 1.5, 2.1, 0);
      k.b(11, 0.12, 2.6, 0xe9ecef, 0, 2.6, 0); k.b(1.6, 0.25, 1.2, GR, -1, 2.75, 0); k.b(0.05, 0.9, 2.3, 0x74c0fc, 5.51, 1.95, 0); k.b(0.05, 0.25, 1.6, DK, 5.51, 2.58, 0); k.b(1.3, 1.5, 0.05, 0x1864ab, 3.3, 1.3, 1.31); k.b(0.14, 0.25, 2.6, DG, 5.55, 0.6, 0); k.b(0.14, 0.25, 2.6, DG, -5.55, 0.6, 0);
      [-1, 1].forEach(s => { k.b(0.05, 0.2, 0.4, 0xfff3bf, 5.52, 0.85, s * 0.9); k.b(0.05, 0.3, 0.2, RED, -5.52, 1.2, s * 1.1); [3.4, -3.4].forEach(x => k.w(0.55, 0.36, x, 0.55, s * 1.12)); });
    },
    truck: k => {
      k.b(8.4, 0.3, 2.0, DK, 0, 0.78, 0); k.b(2.2, 1.9, 2.2, ORG, 3.0, 1.9, 0); k.b(0.05, 0.8, 1.9, GLASS, 4.11, 2.25, 0); k.b(1.1, 0.8, 2.22, GLASS, 3.4, 2.25, 0); k.b(1.0, 0.45, 2.0, ORG, 2.6, 3.05, 0);
      k.b(5.6, 2.4, 2.2, WHT, -1.5, 2.15, 0); k.b(5.62, 0.4, 2.22, BLU, -1.5, 1.45, 0); k.b(0.05, 2.2, 0.05, DG, -4.32, 2.15, 0.55); k.b(0.05, 2.2, 0.05, DG, -4.32, 2.15, -0.55); k.y(0.1, 1.9, CH, 1.9, 2.8, 1.12, 8);
      k.b(0.14, 0.25, 2.2, DG, 4.15, 0.75, 0); [-1, 1].forEach(s => { k.b(0.05, 0.2, 0.34, 0xfff3bf, 4.12, 1.2, s * 0.8); k.b(0.05, 0.3, 0.2, RED, -4.3, 1.1, s * 0.85); [3.3, -0.6, -2.0].forEach(x => k.w(0.55, 0.36, x, 0.55, s * 1.05)); });
    },
    tractor: k => {
      k.b(2.2, 0.9, 1.0, GRN, 1.1, 1.2, 0); k.b(0.4, 0.6, 0.9, GR, 2.35, 1.1, 0); k.b(1.3, 0.3, 1.5, GRN, -0.7, 1.15, 0); k.y(0.08, 0.9, DK, 1.6, 2.1, 0.3, 8); k.y(0.14, 0.12, DK, 1.6, 2.6, 0.3, 8);
      [-1, 1].forEach(a => [-1, 1].forEach(b => k.b(0.07, 1.4, 0.07, GRN, -0.7 + a * 0.55, 2.0, b * 0.65))); k.b(1.4, 0.07, 1.55, GRN, -0.7, 2.72, 0); k.b(0.9, 0.5, 1.2, GLASS, -0.7, 2.0, 0); k.b(0.5, 0.1, 0.4, DK, -0.8, 1.4, 0);
      [-1, 1].forEach(s => { k.w(0.95, 0.5, -0.9, 0.95, s * 1.05); k.w(0.5, 0.3, 1.8, 0.5, s * 0.8); k.b(0.05, 0.16, 0.2, 0xfff3bf, 2.55, 1.3, s * 0.3); });
    },
    bulldozer: k => {
      k.b(3.2, 1.0, 2.0, YEL, 0, 1.25, 0); k.b(1.6, 0.5, 1.5, YEL, 1.2, 1.9, 0); k.b(1.5, 1.5, 1.7, YEL, -0.6, 2.2, 0); k.b(0.05, 1.0, 1.4, GLASS, 0.17, 2.3, 0); k.b(1.4, 0.9, 1.72, GLASS, -0.6, 2.3, 0); k.b(1.7, 0.1, 1.9, DG, -0.6, 3.0, 0); k.y(0.1, 1.0, DK, 0.9, 2.7, -0.5, 8);
      [-1, 1].forEach(s => { k.b(4.2, 0.9, 0.7, DK, 0, 0.65, s * 1.2); [-1.6, -0.8, 0, 0.8, 1.6].forEach(x => k.z(0.28, 0.72, GR, x, 0.55, s * 1.2, 8)); k.tube(1.5, 1.2, 2.7, 0.8, DG, 0.1, s * 1.1); });
      const bl = k.b(0.35, 1.3, 3.6, ORG, 3.0, 0.95, 0); bl.rotation.z = -0.15; k.b(0.12, 0.2, 3.6, CH, 3.1, 0.3, 0);
    },
    motorbike: k => {
      [-0.85, 0.85].forEach(x => k.w(0.42, 0.16, x, 0.42, 0)); k.tube(0.85, 0.42, 0.62, 1.18, GR, 0.04, 0.14); k.tube(0.85, 0.42, 0.62, 1.18, GR, 0.04, -0.14); k.tube(-0.85, 0.42, 0, 0.55, DG, 0.04, 0.14); k.tube(-0.85, 0.42, 0, 0.55, DG, 0.04, -0.14);
      k.b(0.7, 0.45, 0.35, GR, 0.0, 0.62, 0); k.s(0.42, 0.2, 0.2, RED, 0.2, 1.02, 0); k.b(0.8, 0.12, 0.3, DK, -0.4, 0.98, 0); k.b(0.55, 0.05, 0.28, RED, -0.92, 0.95, 0); k.x(0.07, 0.9, CH, -0.55, 0.42, 0.2, 8); k.b(0.06, 0.06, 0.7, DK, 0.62, 1.22, 0); k.s(0.12, 0.12, 0.12, 0xfff3bf, 0.82, 1.08, 0); k.b(0.08, 0.1, 0.1, RED, -1.15, 0.9, 0);
    },
    scooter: k => {
      k.b(1.1, 0.07, 0.28, 0x20c997, -0.15, 0.2, 0); [-0.65, 0.6].forEach(x => k.w(0.13, 0.06, x, 0.13, 0)); k.tube(0.6, 0.13, 0.45, 1.0, DG, 0.025); k.b(0.05, 0.05, 0.5, DK, 0.45, 1.02, 0); k.b(0.05, 0.05, 0.14, RED, 0.45, 1.02, 0.28); k.b(0.05, 0.05, 0.14, RED, 0.45, 1.02, -0.28); k.b(0.3, 0.03, 0.12, 0x20c997, -0.65, 0.3, 0);
    },
    train: k => {
      k.b(7.6, 0.35, 2.2, DK, 4.3, 0.75, 0); k.x(0.95, 4.4, GRN, 5.3, 1.95, 0, 16); k.x(0.97, 0.5, DK, 7.6, 1.95, 0, 16); [3.8, 5.0, 6.2].forEach(x => k.x(0.98, 0.1, 0xc9a227, x, 1.95, 0, 16));
      k.y(0.2, 0.9, DK, 7.2, 3.2, 0, 10, 1.7); k.s(0.35, 0.3, 0.35, 0xc9a227, 5.7, 2.95, 0); k.s(0.3, 0.26, 0.3, 0xc9a227, 4.5, 2.9, 0);
      k.b(2.2, 2.5, 2.3, RED, 2.3, 2.2, 0); k.b(2.6, 0.15, 2.6, DK, 2.3, 3.5, 0); k.b(0.9, 0.7, 2.32, 0x74c0fc, 2.5, 2.5, 0); k.b(0.05, 0.6, 1.2, 0x74c0fc, 3.4, 2.5, 0);
      k.b(0.6, 0.6, 1.9, DG, 8.0, 0.6, 0); k.s(0.25, 0.25, 0.25, 0xfff3bf, 8.15, 2.2, 0);
      [2.8, 4.4, 6.0].forEach(x => [-1, 1].forEach(s => k.w(0.85, 0.2, x, 0.85, s * 1.15))); [-1, 1].forEach(s => { k.b(3.4, 0.1, 0.06, CH, 4.4, 0.85, s * 1.3); k.w(0.45, 0.2, 7.4, 0.45, s * 1.1); });
      k.b(3.0, 1.1, 2.1, DK, -1.4, 1.45, 0); k.s(1.2, 0.5, 0.9, DG, -1.4, 2.0, 0); [-2.3, -0.5].forEach(x => [-1, 1].forEach(s => k.w(0.5, 0.2, x, 0.5, s * 1.05))); k.b(0.6, 0.1, 0.2, DG, -3.1, 0.9, 0);
      k.b(5.8, 2.4, 2.3, BLU, -6.2, 1.9, 0); k.b(5.2, 0.7, 2.34, GLASS, -6.2, 2.3, 0); for (let i = 0; i < 5; i++) k.b(0.1, 0.72, 2.36, BLU, -8.6 + i * 1.2 + 0.6, 2.3, 0); k.b(5.8, 0.12, 2.4, DG, -6.2, 3.15, 0); k.b(5.82, 0.15, 2.32, YEL, -6.2, 1.35, 0); k.b(5.8, 0.3, 2.0, DK, -6.2, 0.75, 0);
      [-8.0, -4.4].forEach(x => [-1, 1].forEach(s => k.w(0.45, 0.2, x, 0.45, s * 1.05)));
    },
    tram: k => {
      k.b(9, 0.5, 2.3, DG, 0, 0.7, 0); k.b(9, 2.3, 2.4, 0xe8590c, 0, 1.95, 0); k.b(9.02, 0.45, 2.42, 0xfff3bf, 0, 1.55, 0); k.b(8.2, 0.8, 2.44, GLASS, 0, 2.45, 0); for (let i = 0; i < 7; i++) k.b(0.1, 0.82, 2.46, 0xe8590c, -3.6 + i * 1.2, 2.45, 0);
      k.b(9, 0.18, 2.3, WHT, 0, 3.2, 0); k.b(0.05, 0.9, 2.1, GLASS, 4.51, 2.4, 0); k.b(1.2, 1.6, 0.06, 0x1864ab, 1.8, 1.7, 1.21); k.b(1.2, 1.6, 0.06, 0x1864ab, -1.8, 1.7, 1.21);
      k.tube(-1.5, 3.28, -0.5, 4.2, DG, 0.04); k.tube(-0.5, 4.2, -1.6, 4.45, DG, 0.04); k.b(1.4, 0.05, 0.1, DK, -1.6, 4.47, 0); k.tube(-1.5, 3.28, -2.4, 4.2, DG, 0.04);
      [-1, 1].forEach(s => { k.b(0.05, 0.2, 0.34, 0xfff3bf, 4.52, 1.0, s * 0.8); [3.0, -3.0].forEach(x => k.w(0.4, 0.2, x, 0.4, s * 1.1)); });
    },
    helicopter: k => {   // thân + đuôi (cánh quạt gắn riêng ở furnish để quay)
      k.s(1.5, 0.95, 0.95, RED, 0.0, 1.8, 0, 12); k.s(0.7, 0.6, 0.85, GLASS, 1.0, 1.85, 0, 10); k.tube(-1.2, 1.9, -4.6, 2.2, RED, 0.2); k.b(0.15, 1.1, 0.5, RED, -4.5, 2.7, 0).rotation.z = -0.3; k.b(0.9, 0.08, 0.9, DG, -4.2, 2.3, 0);
      [-1, 1].forEach(s => { k.x(0.06, 2.8, DG, 0.2, 0.55, s * 0.85, 8); k.b(0.07, 1.1, 0.07, DG, 0.9, 1.0, s * 0.8); k.b(0.07, 1.1, 0.07, DG, -0.6, 1.0, s * 0.8); }); k.y(0.1, 0.4, DG, 0, 2.9, 0, 8); k.b(0.5, 0.5, 0.1, WHT, -0.3, 1.9, 0.93);
    },
    balloon: k => {   // khinh khí cầu: vỏ sọc màu + giỏ mây + dây
      const tex = skin(4, 2, 40, (x, w, h) => { const cs = ["#e03131", "#fab005", "#f8f9fa", "#1c7ed6", "#2f9e44", "#f8f9fa"]; for (let i = 0; i < 12; i++) { x.fillStyle = cs[i % 6]; x.fillRect(i * w / 12, 0, w / 12 + 0.02, h); } });
      const env = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshLambertMaterial({ map: tex })); env.scale.set(2.3, 2.7, 2.3); env.position.set(0, 3.7, 0); k.t.add(env);
      k.y(0.35, 0.7, 0xc2862e, 0, 1.0, 0, 10, 2.2); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => k.tube(a * 0.5, 0.45, a * 0.3, 0.9, 0xb08968, 0.02, b * 0.5));
      k.b(1.1, 0.8, 1.1, 0xc2862e, 0, 0.0, 0); k.b(1.2, 0.08, 1.2, 0x8a5a2b, 0, 0.42, 0); k.s(0.14, 0.2, 0.14, ORG, 0, 0.75, 0, 8);
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { const m = k.b(0.03, 1.9, 0.03, 0xb08968, a * 0.3, 1.25, b * 0.3); m.rotation.z = -a * 0.0; });
    },
    boat: k => {   // thuyền buồm nhỏ
      k.t.add(new THREE.Mesh(hull(5, 2.1, 0.7), mat(0xf8f9fa))); k.b(4.0, 0.1, 1.8, 0xb08968, -0.3, 0.7, 0); k.b(3.6, 0.1, 2.12, RED, -0.7, 0.5, 0);
      k.y(0.07, 3.6, 0xdee2e6, 0.4, 2.4, 0, 8); const sail = new THREE.Mesh(new THREE.BufferGeometry(), mat(0xf8f9fa, { side: THREE.DoubleSide })); const v = [0.4, 0.8, 0, 0.4, 4.0, 0, 2.4, 0.9, 0, 0.3, 0.9, 0, 0.3, 3.4, 0, -1.8, 0.9, 0]; sail.geometry.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); sail.geometry.computeVertexNormals(); k.t.add(sail);
      k.b(1.1, 0.7, 0.9, 0xe9ecef, -1.4, 1.05, 0); k.b(0.9, 0.3, 0.92, GLASS, -1.4, 1.2, 0); k.b(0.04, 0.3, 0.5, RED, 0.4, 4.0, 0.25);
    },
    ship: k => {   // tàu hàng: thân + nhà lái + ống khói + công-te-nơ
      k.t.add(new THREE.Mesh(hull(11, 3.6, 1.4), mat(0x364fc7))); k.b(11.02, 0.28, 3.62, RED, 0, 0.35, 0); k.b(10.4, 0.1, 3.4, 0xadb5bd, -0.2, 1.42, 0);
      k.b(2.2, 1.9, 3.0, WHT, -3.6, 2.4, 0); k.b(2.0, 0.5, 3.02, GLASS, -3.6, 3.0, 0); k.b(1.8, 0.5, 3.0, WHT, -3.6, 3.6, 0); k.y(0.34, 1.2, RED, -4.2, 4.4, 0, 10); k.y(0.36, 0.2, DK, -4.2, 5.05, 0, 10); k.y(0.05, 1.4, GR, -3.2, 4.6, 0, 6);
      [[-1.2, 0], [-1.2, 1], [0.5, 0], [0.5, 1], [2.2, 0], [2.2, 1]].forEach(([x, r], i) => { [0, 1].forEach(l => k.b(1.5, 0.85, 1.35, [RED, BLU, YEL, GRN, ORG, 0x7048e8][(i + l * 2) % 6], x, 1.9 + l * 0.86, (r ? 1 : -1) * 0.75)); });
      k.y(0.05, 1.6, GR, 4.4, 2.3, 0, 6); k.b(0.3, 0.14, 0.14, YEL, 4.4, 3.1, 0);
    },
    submarine: k => {
      k.s(4.5, 1.25, 1.25, 0x5c7cfa, 0, 0.75, 0, 14); k.b(1.5, 1.0, 0.8, 0x4263eb, 0.4, 2.0, 0); k.b(1.2, 0.3, 0.85, 0xdee2e6, 0.4, 2.6, 0); k.y(0.05, 0.8, GR, 0.9, 3.0, 0, 6); k.b(0.4, 0.05, 0.1, GR, 1.05, 3.35, 0);
      [-1, 1].forEach(s => { k.b(0.9, 0.06, 1.0, 0x4263eb, -3.8, 0.75, s * 0.9); [1.4, 0.5, -0.4, -1.3].forEach(x => k.s(0.2, 0.2, 0.1, 0xfff3bf, x, 0.95, s * 1.2, 8)); });
      k.b(0.9, 1.8, 0.08, 0x4263eb, -3.9, 0.75, 0); [0, 1, 2].forEach(i => { const bl = k.b(0.1, 0.9, 0.2, DG, -4.6, 0.75, 0); bl.rotation.x = i * 2.09; });
    },
    "fire engine": k => fireEngine(k),
    bicycle: k => bike(k, RED),
    biplane: k => {   // máy bay hai tầng cánh (treo trần, trang trí)
      k.x(0.45, 4.6, YEL, 0, 0, 0, 12, 0.5); k.s(0.5, 0.5, 0.5, 0xfd7e14, 2.2, 0, 0); k.b(1.1, 0.06, 7.0, RED, 0.2, 0.7, 0); k.b(1.1, 0.06, 7.0, RED, 0.2, -0.45, 0); [-2.6, 2.6, -1.1, 1.1].forEach(z => { k.b(0.06, 1.2, 0.06, DG, 0.5, 0.12, z); k.b(0.06, 1.2, 0.06, DG, -0.1, 0.12, z); });
      k.b(0.9, 0.06, 2.4, RED, -2.1, 0.1, 0); k.b(0.06, 0.8, 0.5, RED, -2.2, 0.5, 0); k.b(0.6, 0.2, 0.5, GLASS, 0.5, 0.45, 0); [-1, 1].forEach(s => k.w(0.3, 0.12, 1.0, -0.65, s * 0.7));
    }
  };
  const DIM = { car: [4.2, 1.8, 1.9], taxi: [4.4, 1.8, 2.0], "police car": [4.4, 1.8, 1.9], van: [5.2, 2.0, 2.4], ambulance: [5.2, 2.0, 3.0], bus: [11, 2.6, 3.2], truck: [8.4, 2.2, 3.4], tractor: [4.4, 2.2, 3.0], bulldozer: [6.4, 3.6, 3.4], motorbike: [2.1, 0.7, 1.3], scooter: [1.8, 0.6, 1.2], train: [17.5, 2.4, 4.2], tram: [9, 2.4, 4.5], "fire engine": [7.4, 2.3, 3.2] };
  function buildVehicle(name, parent, x, z, ry, sc) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry || 0; if (sc) g.scale.setScalar(sc); parent.add(g); VEH[name](K(g)); return g; }

  // ================= ĐỒ TRƯNG BÀY (bộ phận xe · dụng cụ · máy · bảo hộ): dựng trên bục, nhìn từ +z =================
  const HD = k => { k.y(0.08, 0.7, 0xced4da, 0, 1.35, 0, 8); k.s(0.42, 0.5, 0.42, 0xf3d9b1, 0, 1.95, 0); k.s(0.06, 0.06, 0.06, DK, 0.15, 1.98, 0.38, 6); k.s(0.06, 0.06, 0.06, DK, -0.15, 1.98, 0.38, 6); };   // đầu mannequin
  const PART = {
    wheel: k => { k.z(0.62, 0.42, 0x2b2d31, 0, 1.7, 0, 16); k.z(0.36, 0.46, CH, 0, 1.7, 0, 14); k.z(0.12, 0.5, GR, 0, 1.7, 0, 8); for (let i = 0; i < 5; i++) { const a = i * 1.2566; k.z(0.045, 0.52, DG, Math.cos(a) * 0.22, 1.7 + Math.sin(a) * 0.22, 0, 6); } },
    tire: k => { k.o(0.5, 0.2, 0x2b2d31, 0, 1.72, 0, 20); for (let i = 0; i < 18; i++) { const a = i * 0.349, m = k.b(0.1, 0.14, 0.4, 0x1a1b1e, Math.cos(a) * 0.7, 1.72 + Math.sin(a) * 0.7, 0); m.rotation.z = a; } },
    engine: k => { k.b(1.0, 0.6, 0.62, 0x5c677d, 0, 1.35, 0); k.b(1.04, 0.18, 0.66, RED, 0, 1.74, 0); [-0.36, -0.12, 0.12, 0.36].forEach(x => k.y(0.04, 0.22, 0xf1f3f5, x, 1.95, 0.15, 6)); k.b(0.9, 0.14, 0.2, GR, 0, 2.0, -0.2); k.z(0.2, 0.1, DG, 0.55, 1.3, 0.36, 12); k.x(0.07, 0.6, YEL, 0, 1.2, 0.36, 8); k.y(0.1, 0.15, ORG, -0.2, 1.88, -0.1, 8); k.b(0.5, 0.2, 0.1, DG, -0.5, 1.15, 0.35); },
    brake: k => { k.z(0.58, 0.08, 0xadb5bd, 0, 1.66, 0, 24); k.z(0.28, 0.16, GR, 0, 1.66, 0, 12); for (let i = 0; i < 8; i++) { const a = i * 0.785; k.z(0.05, 0.1, DG, Math.cos(a) * 0.42, 1.66 + Math.sin(a) * 0.42, 0.04, 6); } k.b(0.34, 0.5, 0.26, RED, 0.38, 2.0, 0.02).rotation.z = -0.5; k.b(0.1, 0.1, 0.3, DK, 0.55, 2.25, 0.02); },
    "steering wheel": k => { k.o(0.5, 0.07, DK, 0, 1.8, 0, 22); k.b(1.0, 0.07, 0.07, DK, 0, 1.8, 0); k.b(0.07, 0.5, 0.07, DK, 0, 1.55, 0); k.z(0.14, 0.12, DG, 0, 1.8, 0, 10); k.z(0.08, 0.14, YEL, 0, 1.8, 0, 8); k.y(0.06, 0.7, DG, 0, 1.3, -0.1, 8); },
    "seat belt": k => { k.b(0.12, 1.9, 0.12, GR, -0.55, 1.95, 0); k.b(0.12, 1.7, 0.03, 0x343a40, -0.1, 1.95, 0.04).rotation.z = -0.6; k.b(0.22, 0.14, 0.07, ORG, 0.28, 1.4, 0.06); k.b(0.18, 0.18, 0.06, CH, 0.28, 1.58, 0.05); k.b(0.3, 0.3, 0.14, DG, -0.55, 2.95, 0.04); },
    headlight: k => { k.s(0.55, 0.55, 0.4, GR, 0, 1.7, -0.2, 12); k.s(0.5, 0.5, 0.28, 0xfff3bf, 0, 1.7, 0.05, 12); k.o(0.5, 0.05, CH, 0, 1.7, 0.16, 20); k.s(0.22, 0.22, 0.1, WHT, 0, 1.7, 0.2, 8); k.b(0.6, 0.12, 0.4, DG, 0, 1.15, -0.1); },
    "side mirror": k => { k.b(0.6, 0.08, 0.08, 0x343a40, -0.3, 1.4, -0.1); k.b(0.62, 0.42, 0.12, DK, 0.35, 1.75, 0); k.b(0.54, 0.34, 0.02, 0xc5f6fa, 0.35, 1.75, 0.07); k.b(0.1, 0.3, 0.2, DG, -0.65, 1.4, -0.1); },
    pedal: k => { k.b(0.1, 0.9, 0.1, GR, 0, 1.55, -0.15); k.b(0.55, 0.85, 0.08, 0x343a40, 0, 1.75, 0); for (let i = 0; i < 5; i++) k.b(0.5, 0.05, 0.1, GR, 0, 1.4 + i * 0.17, 0.01); k.b(0.3, 0.3, 0.14, DG, 0, 1.15, -0.15); },
    chain: k => { k.z(0.5, 0.1, 0xadb5bd, -0.45, 1.7, 0, 16); k.z(0.2, 0.1, 0xadb5bd, 0.5, 1.7, 0, 12); const link = (x, y, a) => { const m = k.b(0.1, 0.05, 0.12, DG, x, y, 0); m.rotation.z = a; };
      for (let i = 0; i <= 6; i++) { const f = i / 6; link(-0.45 + f * 0.95, 2.2 - f * 0.3, -0.3); link(-0.45 + f * 0.95, 1.2 + f * 0.3, 0.3); } for (let i = 1; i < 5; i++) { const a = Math.PI / 2 + i * 0.63; link(-0.45 + Math.cos(a) * 0.5, 1.7 + Math.sin(a) * 0.5, a - Math.PI / 2); } for (let i = 1; i < 4; i++) { const a = Math.PI / 2 - i * 0.78; link(0.5 + Math.cos(a) * 0.2, 1.7 + Math.sin(a) * 0.2, a - Math.PI / 2); } },
    "exhaust pipe": k => { k.x(0.1, 1.5, GR, -0.1, 1.4, 0); k.x(0.24, 0.7, 0xadb5bd, -0.2, 1.4, 0, 14); k.x(0.13, 0.2, DG, 0.7, 1.4, 0); k.y(0.1, 0.55, GR, -0.75, 1.7, 0, 8); k.b(0.14, 0.4, 0.1, DG, 0.1, 1.15, 0); k.b(0.14, 0.4, 0.1, DG, -0.5, 1.15, 0); },
    bumper: k => { k.b(1.5, 0.26, 0.2, CH, 0, 1.4, 0); [-1, 1].forEach(s => { k.b(0.3, 0.28, 0.34, DG, s * 0.8, 1.4, -0.08).rotation.y = s * 0.4; k.s(0.09, 0.09, 0.05, 0xfff3bf, s * 0.5, 1.4, 0.12, 8); }); k.b(0.5, 0.1, 0.22, DK, 0, 1.4, 0.02); k.b(1.2, 0.1, 0.1, GR, 0, 1.15, -0.08); },
    handlebar: k => { k.y(0.05, 0.6, GR, 0, 1.4, 0, 8); k.x(0.04, 1.1, DK, 0, 1.75, 0, 8); [-1, 1].forEach(s => { k.x(0.06, 0.26, DK, s * 0.52, 1.75, 0, 8); k.b(0.3, 0.03, 0.04, CH, s * 0.38, 1.82, 0.07); k.b(0.12, 0.14, 0.12, DG, s * 0.25, 1.75, 0); }); k.b(0.2, 0.1, 0.14, DG, 0, 1.72, 0); k.s(0.06, 0.06, 0.06, RED, 0.38, 1.9, 0.04, 6); },
    windshield: k => { k.b(1.4, 0.9, 0.03, GLASS, 0, 1.6, 0); [[0, 1.13, 1.5, 0.08], [0, 2.07, 1.5, 0.08]].forEach(([x, y, w, h]) => k.b(w, h, 0.1, DK, x, y, 0)); [-1, 1].forEach(s => k.b(0.08, 0.98, 0.1, DK, s * 0.72, 1.6, 0)); k.b(0.8, 0.04, 0.05, DK, 0.0, 1.25, 0.06).rotation.z = 0.12; k.b(1.4, 0.12, 0.04, 0x74c0fc, 0, 1.98, 0.03); },
    "license plate": k => { k.b(1.1, 0.44, 0.04, DG, 0, 1.6, 0); const p = textPlate("51F-123.45", 1.0, 0.34, "#f8f9fa", "#1c1c1c"); p.position.set(0, 1.6, 0.03); k.t.add(p); [-0.5, 0.5].forEach(x => k.s(0.03, 0.03, 0.02, CH, x, 1.6, 0.04, 6)); k.b(0.8, 0.3, 0.12, GR, 0, 1.25, -0.08); },
    "fuel tank": k => { k.x(0.4, 1.0, RED, 0, 1.5, 0, 16); [-1, 1].forEach(s => k.s(0.4, 0.4, 0.4, RED, s * 0.5, 1.5, 0, 10)); k.y(0.1, 0.12, DK, 0.1, 1.95, 0, 8); [-0.25, 0.25].forEach(x => k.x(0.42, 0.06, DK, x, 1.5, 0, 14)); k.y(0.06, 0.4, GR, -0.25, 2.0, 0, 8); k.b(0.5, 0.1, 0.5, DG, 0, 1.05, 0); }
  };
  const TOOL = {   // dụng cụ khổng lồ treo tường lỗ (dựng trên mặt phẳng xy, nhìn từ +z; gốc ở giữa)
    wrench: k => { k.b(1.7, 0.2, 0.07, CH, 0, 0, 0); k.b(0.7, 0.22, 0.09, RED, -0.3, 0, 0); k.b(0.5, 0.5, 0.07, CH, 1.0, 0, 0); k.b(0.3, 0.22, 0.09, 0xe3c98f, 1.15, 0, 0); k.y(0.27, 0.07, CH, -0.95, 0, 0, 12).rotation.x = Math.PI / 2; k.z(0.12, 0.09, 0xe3c98f, -0.95, 0, 0, 10); },
    screwdriver: k => { k.x(0.14, 0.7, YEL, -0.55, 0, 0, 10); k.x(0.16, 0.12, DK, -0.18, 0, 0, 10); k.x(0.04, 0.9, CH, 0.38, 0, 0, 8); k.b(0.1, 0.08, 0.02, CH, 0.85, 0, 0); for (let i = 0; i < 4; i++) k.x(0.145, 0.05, DK, -0.8 + i * 0.12, 0, 0, 10); },
    drill: k => { k.b(1.1, 0.45, 0.35, YEL, 0, 0.15, 0); k.x(0.2, 0.4, DK, -0.7, 0.15, 0, 10); k.b(0.28, 0.7, 0.3, DK, -0.1, -0.35, 0).rotation.z = 0.12; k.b(0.5, 0.22, 0.32, DG, -0.1, -0.78, 0); k.x(0.17, 0.35, GR, 0.7, 0.15, 0, 10); k.x(0.04, 0.6, CH, 1.12, 0.15, 0, 6); k.b(0.08, 0.14, 0.1, RED, 0.05, -0.15, 0.17); },
    nail: k => { k.x(0.04, 1.5, GR, 0, 0, 0, 6); k.x(0.17, 0.06, CH, 0.78, 0, 0, 10); k.x(0.04, 0.2, GR, -0.85, 0, 0, 6, 0); },
    screw: k => { k.x(0.12, 1.3, 0xadb5bd, 0, 0, 0, 8); for (let i = 0; i < 9; i++) k.x(0.16, 0.04, GR, -0.55 + i * 0.12, 0, 0, 10); k.x(0.3, 0.1, 0xadb5bd, 0.7, 0, 0, 10); k.b(0.06, 0.4, 0.3, DG, 0.76, 0, 0); k.x(0.12, 0.15, 0xadb5bd, -0.7, 0, 0, 8, 0); },
    bolt: k => { k.x(0.14, 1.2, 0xadb5bd, 0, 0, 0, 8); for (let i = 0; i < 8; i++) k.x(0.17, 0.04, GR, -0.5 + i * 0.12, 0, 0, 10); k.x(0.3, 0.22, GR, 0.7, 0, 0, 6); k.x(0.18, 0.04, CH, 0.82, 0, 0, 6); },
    nut: k => { k.z(0.55, 0.35, 0xadb5bd, 0, 0, 0, 6); k.z(0.27, 0.37, DK, 0, 0, 0, 12); k.z(0.3, 0.2, GR, 0, 0, 0.1, 12); k.z(0.18, 0.4, 0xe3c98f, 0, 0, 0, 10); },
    sandpaper: k => { k.b(1.5, 1.0, 0.03, 0xe6a96b, 0, 0, 0); for (let i = 0; i < 26; i++) k.b(0.05, 0.05, 0.035, i % 2 ? 0x8d5a2b : 0xb7791f, -0.7 + (i * 0.37) % 1.4, -0.45 + (i * 0.23) % 0.9, 0); k.b(1.5, 0.12, 0.04, WHT, 0, 0.44, 0.005); k.b(0.9, 0.9, 0.03, 0xdba66a, 0.1, -0.05, -0.04); },
    "paint roller": k => { k.x(0.28, 1.0, WHT, 0, 0.3, 0, 14); k.x(0.285, 0.45, 0x74c0fc, -0.28, 0.3, 0, 14); k.b(1.15, 0.04, 0.04, DK, 0.0, 0.7, 0); k.b(0.04, 0.4, 0.04, DK, 0.55, 0.5, 0); k.b(0.04, 0.4, 0.04, DK, -0.55, 0.5, 0); k.b(0.05, 0.4, 0.05, DK, 0.0, 0.5, 0); k.y(0.06, 0.8, RED, 0, 0.0, 0, 8); k.y(0.05, 0.6, DK, 0, -0.55, 0, 8); }
  };
  const SAFE = {
    "hard hat": k => { HD(k); k.h(0.5, 0.5, 0.5, YEL, 0, 2.0, 0.02); k.y(0.62, 0.05, YEL, 0, 2.0, 0.08, 20); k.b(0.1, 0.1, 0.95, ORG, 0, 2.5, 0); },
    "welding mask": k => { HD(k); k.s(0.52, 0.58, 0.5, DG, 0, 1.97, 0.02, 12); k.b(0.62, 0.2, 0.1, 0x1b4332, 0, 1.97, 0.46); k.b(0.9, 0.06, 0.6, DK, 0, 2.45, 0); k.b(0.5, 0.12, 0.1, ORG, 0, 1.6, 0.4); },
    "ear muffs": k => { HD(k); k.o(0.52, 0.05, DK, 0, 1.95, 0, 18, Math.PI); [-1, 1].forEach(s => { k.x(0.3, 0.28, ORG, s * 0.6, 1.9, 0, 14); k.x(0.27, 0.06, DK, s * 0.46, 1.9, 0, 14); }); },
    "safety boots": k => { [-0.45, 0.45].forEach(x => { k.b(0.34, 0.7, 0.32, 0xc8914f, x, 1.5, -0.2); k.b(0.34, 0.3, 0.8, 0xc8914f, x, 1.2, 0.05); k.s(0.18, 0.15, 0.2, 0xadb5bd, x, 1.2, 0.5); k.b(0.38, 0.1, 0.95, DK, x, 1.05, 0.1); for (let i = 0; i < 3; i++) k.b(0.3, 0.04, 0.08, WHT, x, 1.5 + i * 0.12, 0.0); k.b(0.38, 0.12, 0.36, DG, x, 1.85, -0.2); }); },
    "work gloves": k => { [-0.45, 0.45].forEach((x, i) => { const s = i ? -1 : 1; k.b(0.55, 0.6, 0.16, ORG, x, 1.65, 0); for (let j = 0; j < 4; j++) k.b(0.1, 0.42 - (j === 3 ? 0.06 : 0), 0.14, ORG, x - 0.21 + j * 0.14, 2.1, 0); k.b(0.1, 0.34, 0.14, ORG, x + s * 0.34, 1.78, 0).rotation.z = -s * 0.7; k.b(0.6, 0.3, 0.2, DG, x, 1.28, 0); k.b(0.4, 0.04, 0.17, 0xfab005, x, 1.5, 0.0); }); },
    "dust mask": k => { HD(k); k.s(0.32, 0.26, 0.2, 0xe7f5ff, 0, 1.8, 0.34, 10); [-1, 1].forEach(s => k.b(0.04, 0.04, 0.75, WHT, s * 0.36, 1.88, 0.02)); k.b(0.22, 0.03, 0.04, CH, 0, 1.98, 0.5); k.y(0.07, 0.07, 0x228be6, 0, 1.76, 0.54, 8).rotation.x = Math.PI / 2; },
    "warning sign": k => { k.y(0.04, 1.2, DG, 0, 1.6, -0.05, 8); k.b(0.9, 0.06, 0.5, DG, 0, 1.0, -0.05); const tri = (s, c, z) => { const sh = new THREE.Shape(); sh.moveTo(-0.6 * s, 0); sh.lineTo(0.6 * s, 0); sh.lineTo(0, 1.05 * s); sh.closePath(); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), mat(c, { side: THREE.DoubleSide })); m.position.set(0, 1.55 - 0.3 * s + (s < 1 ? 0.05 : 0), z); k.t.add(m); };
      tri(1.0, DK, 0.0); tri(0.82, YEL, 0.01); k.b(0.1, 0.35, 0.03, DK, 0, 1.9, 0.03); k.b(0.1, 0.1, 0.03, DK, 0, 1.68, 0.03); }
  };

  // ================= TƯỜNG (thép sơn + gạch chân + cửa sổ cao) =================
  function wall(len, h, o) {
    const south = o.z > 0, tex = skin(len, h, 11, (x, w, hh) => {
      x.fillStyle = "#cfd8e3"; x.fillRect(0, 0, w, hh); for (let X = 0; X < w; X += 0.4) { x.fillStyle = (Math.round(X / 0.4) % 2) ? "#c4cfdc" : "#d9e1ea"; x.fillRect(X, 0, 0.4, hh); }
      for (let X = 0; X <= w; X += 12) { x.fillStyle = "#5c677d"; x.fillRect(X - 0.35, 0, 0.7, hh); x.fillStyle = "#fab005"; x.fillRect(X - 0.35, hh - 1.6, 0.7, 1.2); x.fillStyle = "#212529"; for (let Y = hh - 1.6; Y < hh - 0.4; Y += 0.4) x.fillRect(X - 0.35, Y, 0.7, 0.2); }
      let k = 3; for (let r = 0, Y = hh - 2.6; Y < hh; Y += 0.26, r++) for (let X = -(r % 2) * 0.3; X < w; X += 0.6) { k = (k * 31 + 11) % 97; x.fillStyle = ["#b5533c", "#a64a35", "#c25e44", "#9a4330"][k % 4]; x.fillRect(X + 0.02, Y + 0.02, 0.56, 0.22); }
      x.fillStyle = "#6c757d"; x.fillRect(0, hh - 2.7, w, 0.12);
      x.fillStyle = "#3a3d44"; x.fillRect(0, 0, w, 0.5); x.fillRect(0, 8.2 / 16 * hh - 0.1, w, 0.18);
      for (let X = 3; X < w - 2; X += 4.4) { if (Math.abs(((X + 1.6 + 6) % 12) - 6) < 2.6) continue; x.fillStyle = "#3a3d44"; x.fillRect(X - 0.12, 2.4, 3.44, 4.0); const gr = x.createLinearGradient(0, 2.5, 0, 6.3); gr.addColorStop(0, "#f4fbff"); gr.addColorStop(1, "#b9dcf2"); x.fillStyle = gr; x.fillRect(X, 2.5, 3.2, 3.8); x.strokeStyle = "#3a3d44"; x.lineWidth = 0.08; x.beginPath(); x.moveTo(X + 1.6, 2.5); x.lineTo(X + 1.6, 6.3); x.moveTo(X, 4.4); x.lineTo(X + 3.2, 4.4); x.stroke(); }
      if (south) { const cx0 = w / 2; x.fillStyle = "#fab005"; x.fillRect(cx0 - 3.3, hh - 5.2, 6.6, 5.2); x.fillStyle = "#4a4f57"; x.fillRect(cx0 - 3.0, hh - 4.9, 6.0, 4.9); x.fillStyle = "#3a3d44"; for (let Y = hh - 4.8; Y < hh; Y += 0.35) x.fillRect(cx0 - 3.0, Y, 6.0, 0.05); x.fillStyle = "#212529"; for (let i = 0; i < 8; i++) { x.fillRect(cx0 - 3.3 + i * 0.85, hh - 5.2, 0.42, 0.3); } }
    });
    return new THREE.MeshLambertMaterial({ map: tex });
  }

  let V = null;   // trạng thái đang chạy (vật chuyển động)

  function furnish(P, g, cx, cz, W, D) {
    const S = P.room.solids, HW = W / 2, HDp = D / 2, Ht = (P.size || {}).h || 16;
    const R = new THREE.Group(); R.position.set(cx, 0, cz); g.add(R);
    const dyn = new THREE.Group(); dyn.position.set(cx, 0, cz); g.add(dyn); P.dyn = dyn;
    const k = K(R), kd = K(dyn), reg = {};
    const sol = (x, z, hw, hd) => S.push({ x: cx + x, z: cz + z, hw, hd });
    const anc = (zone, w, x, y, z, sx, sz) => { (reg[zone] = reg[zone] || {})[w] = [cx + x, y, cz + z, cx + sx, cz + sz]; };
    const flatPlane = (w, d, c, x, z, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mm(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y || 0.015, z); m.scale.set(w, d, 1); m.userData.flat = true; R.add(m); return m; };
    const tile = t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
    V = { P, spin: [], cx, cz };
    // ---- SÀN bê tông + sàn nhựa đường khu xe + sàn gỗ cầu tàu + nước ----
    const fl = tile(skin(4, 4, 24, (x, w, h) => { x.fillStyle = "#b4bbc3"; x.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { x.fillStyle = i % 2 ? "#a9b0b8" : "#bfc6ce"; x.fillRect((i * 0.618 * w * 7) % w, (i * 0.382 * h * 11) % h, 0.1 + (i % 3) * 0.06, 0.06); } x.strokeStyle = "#8f979f"; x.lineWidth = 0.04; x.strokeRect(0, 0, w, h); }));
    fl.repeat.set(W / 4, D / 4); g.children[0].material = new THREE.MeshLambertMaterial({ map: fl });
    const asph = tile(skin(4, 4, 16, (x, w, h) => { x.fillStyle = "#4b5059"; x.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { x.fillStyle = i % 2 ? "#41464e" : "#575d67"; x.fillRect((i * 0.618 * w * 7) % w, (i * 0.382 * h * 11) % h, 0.07, 0.05); } }));
    asph.repeat.set(15, 6.5); { const m = flatPlane(60, 26, new THREE.MeshLambertMaterial({ map: asph }), -6, -19, 0.012); }
    const lineY = (w, d, x, z, c) => flatPlane(w, d, c || YEL, x, z, 0.03);
    [-32, -6.2].forEach(z => lineY(60, 0.18, -6, z)); lineY(0.18, 26, -36 + 0.3, -19);   // viền vàng khu xe
    for (let x = -34; x < 22; x += 4) lineY(1.6, 0.14, x, -22.8, WHT);   // vạch trắng giữa 2 hàng xe
    [-4.2, 4.2].forEach(x => { lineY(0.15, 28, x, 17.5); });   // lối chính (viền vàng)
    // ---- NƯỚC bến tàu + cầu tàu ----
    const waterT = tile(skin(4, 4, 24, (x, w, h) => { x.fillStyle = "#3a9bdc"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 0.05; for (let q = 0; q < 6; q++) { x.beginPath(); for (let i = 0; i <= 16; i++) { const px = i * w / 16, py = (q + 0.5) * h / 6 + Math.sin(i * 1.57 + q) * 0.12; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); } }));
    waterT.repeat.set(3, 6); const water = flatPlane(11.4, 24, new THREE.MeshLambertMaterial({ map: waterT, emissive: 0x16466a }), 29.7, -19.7, 0.02); V.water = waterT;
    const plank = tile(skin(2, 2, 20, (x, w, h) => { x.fillStyle = "#b08968"; x.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { x.fillStyle = i % 2 ? "#a47c5b" : "#bb9272"; x.fillRect(0, i * 0.4, w, 0.37); } })); plank.repeat.set(1.5, 10.5);
    flatPlane(3, 21, new THREE.MeshLambertMaterial({ map: plank }), 29.7, -18.5, 0.05); [-1, 1].forEach(s => { k.b(0.12, 0.14, 21, 0x7f5539, 29.7 + s * 1.5, 0.1, -18.5); for (let z = -8.5; z > -29; z -= 3.5) { k.y(0.1, 1.0, 0x7f5539, 29.7 + s * 1.5, 0.5, z, 8); k.b(0.14, 0.1, 0.14, YEL, 29.7 + s * 1.5, 1.05, z); } k.b(0.06, 0.06, 20, 0xdee2e6, 29.7 + s * 1.5, 0.95, -18.5); });
    [-1, 1].forEach(s => { k.b(0.5, 0.35, 23.4, 0xadb5bd, 29.7 + s * 5.9, 0.17, -19.7); }); k.b(11.8, 0.35, 0.5, 0xadb5bd, 29.7, 0.17, -31.4);   // bờ kè
    sol(26.1, -19.7, 2.1, 11.7); sol(33.3, -19.7, 2.1, 11.7);
    // ---- MÁI RĂNG CƯA kính + xà + đèn ----
    const N = 8, TP = D / N, TH = 2.2, Hl = Ht - TH, ang = Math.atan2(TH, TP);
    const slopeT = tile(skin(4, 4, 16, (x, w, h) => { x.fillStyle = "#6b7684"; x.fillRect(0, 0, w, h); x.fillStyle = "#5a6472"; for (let i = 0; i < 16; i++) x.fillRect(i * 0.25, 0, 0.04, h); })); slopeT.repeat.set(W / 4, 2);
    const slopeM = new THREE.MeshLambertMaterial({ map: slopeT, side: THREE.DoubleSide }), paneT = skin(W, TH, 8, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fffdf2"); gr.addColorStop(1, "#dff1ff"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.strokeStyle = "#3a3d44"; x.lineWidth = 0.08; for (let X = 0; X <= w; X += 2.4) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); } x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); });
    const paneM = new THREE.MeshBasicMaterial({ map: paneT, side: THREE.DoubleSide });
    for (let q = 0; q < N; q++) { const z0 = -HDp + q * TP, z1 = z0 + TP, sl = new THREE.Mesh(new THREE.PlaneGeometry(W, Math.hypot(TP, TH)), slopeM); sl.position.set(0, (Hl + Ht) / 2, (z0 + z1) / 2); sl.rotation.x = -(Math.PI / 2 - ang); sl.userData.flat = true; R.add(sl);
      if (q) { const pn = new THREE.Mesh(new THREE.PlaneGeometry(W, TH), paneM); pn.position.set(0, (Hl + Ht) / 2, z0 + 0.02); pn.userData.flat = true; R.add(pn); } }
    for (let q = 0; q <= N; q++) { const z = -HDp + q * TP + 0.4; if (z > HDp) continue; k.b(W, 0.3, 0.26, 0x3a3d44, 0, Hl - 0.6, z).userData.flat = true; if (q % 2 === 0) for (let x = -HW + 6; x < HW; x += 12) { const d1 = k.tube(x - 3, Hl - 0.6, x, Hl - 2.4, 0x3a3d44, 0.07, z); d1.userData.flat = true; const d2 = k.tube(x, Hl - 2.4, x + 3, Hl - 0.6, 0x3a3d44, 0.07, z); d2.userData.flat = true; } }
    [-HW + 0.3, HW - 0.3].forEach(x => k.b(0.6, 0.5, D, 0x555a63, x, Ht - 2.4, 0).userData.flat = true);
    // đèn công nghiệp treo (InstancedMesh)
    { const lp = []; [-26, -13, 0, 13, 26].forEach(x => [-26, -14, -2, 10, 22].forEach(z => lp.push([x, z]))); const dum = new THREE.Object3D(), shade = new THREE.InstancedMesh(new THREE.ConeGeometry(0.9, 0.5, 14, 1, true), new THREE.MeshLambertMaterial({ color: 0x495057, side: THREE.DoubleSide }), lp.length), bulb = new THREE.InstancedMesh(new THREE.SphereGeometry(0.3, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff1b8 }), lp.length), cord = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.03, 3, 5), mat(0x222222), lp.length);
      lp.forEach(([x, z], i) => { dum.position.set(x, Hl - 3.5, z); dum.updateMatrix(); shade.setMatrixAt(i, dum.matrix); dum.position.set(x, Hl - 3.7, z); dum.updateMatrix(); bulb.setMatrixAt(i, dum.matrix); dum.position.set(x, Hl - 2.0, z); dum.updateMatrix(); cord.setMatrixAt(i, dum.matrix); }); [shade, bulb, cord].forEach(m => { m.position.set(cx, 0, cz); m.userData.flat = true; g.add(m); }); }
    // ---- CỘT THÉP (4 cột giữa + trụ sát tường) ----
    const column = (x, z) => { k.b(0.5, Ht - 2.6, 0.5, 0x5c677d, x, (Ht - 2.6) / 2, z); k.b(0.8, 0.2, 0.8, DG, x, 0.1, z); k.b(0.56, 1.2, 0.56, YEL, x, 0.7, z); for (let y = 0.25; y < 1.2; y += 0.4) k.b(0.58, 0.2, 0.58, DK, x, y + 0.1, z); k.b(0.8, 0.25, 0.8, DG, x, Ht - 2.7, z); sol(x, z, 0.3, 0.3); };
    [[-9, -4.5], [9, -4.5], [-9, 20.5], [9, 20.5]].forEach(([x, z]) => column(x, z));
    // ---- CẨU TRỤC chạy trên trần: 2 ray sát tường, dầm cầu chạy theo z, xe con chạy theo x, móc ----
    [-1, 1].forEach(s => k.b(0.5, 0.4, D - 2, 0x3a3d44, s * (HW - 2), Ht - 3.6, 0));
    const bridge = new THREE.Group(); bridge.position.set(0, Ht - 4.1, 0); dyn.add(bridge);
    { const kb = K(bridge); kb.b(W - 4, 0.9, 0.7, YEL, 0, 0, 0); kb.b(W - 4, 0.12, 1.1, DG, 0, -0.5, 0); [-1, 1].forEach(s => { kb.b(1.2, 0.9, 1.6, DG, s * (HW - 2), 0.1, 0); kb.b(0.4, 0.9, 0.7, RED, s * (HW - 2), -0.6, 0); });
      const tr = new THREE.Group(); bridge.add(tr); const kt = K(tr); kt.b(2.0, 0.7, 1.5, RED, 0, -0.7, 0); kt.y(0.06, 5, DK, 0, -3.2, 0, 6); kt.b(0.5, 0.4, 0.5, DG, 0, -5.8, 0); const hk = kt.o(0.25, 0.06, YEL, 0, -6.2, 0, 10, Math.PI * 1.5); hk.rotation.z = Math.PI * 0.75; kt.b(1.3, 0.8, 1.0, 0xc2862e, 0, -7.1, 0); kt.tube(-0.4, -5.9, -0.5, -6.7, DG, 0.02); kt.tube(0.4, -5.9, 0.5, -6.7, DG, 0.02);
      FL(bridge); V.bridge = bridge; V.trolley = tr; }
    // ---- BÁNH RĂNG khổng lồ trên tường bắc (quay) + biển khu ----
    [[-18, -31.2, 3.6, 18, 0x4a4f57, 1], [-12.8, -31.2, 2.2, 11, 0xc2862e, -1.64], [18, -31.2, 3.0, 15, 0xc2862e, -1]].forEach(([x, z, r, n, c, sp], i) => { const gm = new THREE.Mesh(gearGeo(r, r * 0.8, n, r * 0.18, 0.5), mat(c)); gm.position.set(x, 11.6, z); gm.userData.flag = true; dyn.add(gm); V.spin.push({ o: gm, v: 0.18 * sp, ax: "z" }); const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.2, r * 0.2, 0.7, 12), mat(YEL)); hub.rotation.x = Math.PI / 2; hub.position.copy(gm.position); hub.userData.flag = true; dyn.add(hub); });
    const sign = (txt, w, x, y, z, ry) => { const p = textPlate(txt, w, w * 0.16, "#1f2a35", "#ffd43b"); p.position.set(x, y, z); p.rotation.y = ry; R.add(p); const f = k.b(w + 0.3, w * 0.16 + 0.3, 0.1, YEL, x - 0.06 * Math.sin(ry), y, z - 0.06 * Math.cos(ry)); f.rotation.y = ry; };
    sign("VEHICLE HALL  🚌", 9, -2, 9.2, -31.85, 0); sign("HARBOR  ⚓", 6, 29.7, 7.0, -31.85, 0); sign("CAR PARTS  🛞", 8, 21.5, 7.5, 31.85, Math.PI); sign("SAFETY FIRST  ⛑️", 8, -23, 7.5, 31.85, Math.PI); sign("TOOL WALL  🔧", 8, -35.85, 7.5, 13, Math.PI / 2); sign("MACHINES  ⚙️", 7, 35.85, 7.5, 6, -Math.PI / 2);
    // ---- XE: hai hàng ----
    const place = (name, x, z, ry, stand, y) => { const gr = buildVehicle(name, R, x, z, ry || 0); const d = DIM[name]; if (d) sol(x, z, (ry ? d[1] : d[0]) / 2, (ry ? d[0] : d[1]) / 2); if (stand) anc("vehicles", name, x, y || (d ? d[2] + 0.5 : 2.5), z, stand[0], stand[1]); return gr; };
    const vh = (n, x, z, ry) => place(n, x, z, ry, [x, z + 3.2], null);
    vh("train", -25.8, -28.2, 0); vh("tram", -11.8, -28.2, 0); vh("bus", 0, -28.2, 0); vh("truck", 11.5, -28.2, 0); vh("bulldozer", 19.6, -28.2, 0);
    vh("taxi", -31.2, -17.5, 0); vh("police car", -24.6, -17.5, 0); vh("ambulance", -17.4, -17.5, 0); vh("van", -10.2, -17.5, 0); vh("car", -3.6, -17.5, 0); vh("motorbike", 1.8, -17.5, 0);
    { const sc = buildVehicle("scooter", R, 5.6, -17.5, 0, 1.5); sol(5.6, -17.5, 1, 0.5); anc("vehicles", "scooter", 5.6, 2.1, -17.5, 5.6, -14.4); }
    vh("tractor", 10.8, -17.5, 0); place("fire engine", 18.8, -17.5, 0, null);
    // trực thăng + khinh khí cầu + máy bay hai tầng cánh (treo trên trần bằng cáp)
    { const hg = new THREE.Group(); hg.position.set(-12, 6.4, -9.5); R.add(hg); VEH.helicopter(K(hg)); const rot = new THREE.Group(); rot.position.set(0, 3.0, 0); hg.add(rot); const kr = K(rot); kr.b(7.4, 0.06, 0.3, DK, 0, 0, 0); kr.b(0.3, 0.06, 7.4, DK, 0, 0.001, 0); FL(rot); V.spin.push({ o: rot, v: 11, ax: "y" });
      const tr = new THREE.Group(); tr.position.set(-4.4, 2.7, 0.2); hg.add(tr); K(tr).b(0.08, 1.1, 0.06, DK, 0, 0, 0); K(tr).b(1.1, 0.08, 0.06, DK, 0, 0, 0); FL(tr); V.spin.push({ o: tr, v: 18, ax: "z" });
      [[-0.6, -0.5], [0.6, 0.5], [-0.6, 0.5], [0.6, -0.5]].forEach(([a, b]) => k.b(0.04, 4.2, 0.04, DK, -12 + a, 11.4, -9.5 + b)); anc("vehicles", "helicopter", -12, 4.4, -9.5, -12, -9.5); }
    { const bg = buildVehicle("balloon", R, 5, -9.5, 0.4); bg.position.y = 3.9; k.b(0.04, 3.2, 0.04, DK, 5, 11.9, -9.5); anc("vehicles", "hot-air balloon", 5, 3.0, -9.5, 5, -9.5); }
    { const bp = buildVehicle("biplane", R, -26, -6.5, 0.3); bp.position.y = 9.5; [[-1.5, 1], [1.5, 1], [-1.5, -1], [1.5, -1]].forEach(([a, b]) => k.b(0.03, 3.2, 0.03, DK, -26 + a, 11.8, -6.5 + b)); const pr = new THREE.Group(); pr.position.set(-26 + 2.55 * Math.cos(0.3), 9.5, -6.5 - 2.55 * Math.sin(0.3)); pr.rotation.y = 0.3; R.add(pr); K(pr).b(0.06, 1.6, 0.2, DK, 0, 0, 0); FL(pr); V.spin.push({ o: pr, v: 25, ax: "x" }); }
    // tàu thuyền ở bến (gộp 1 khối + nhấp nhô)
    const boatAt = (name, x, z, ry, y0) => { const m = fuseKit(kk => VEH[name](kk)); m.position.set(x, y0, z); m.rotation.y = ry; dyn.add(m); V[name] = { m, y0, ph: x + z }; return m; };
    boatAt("boat", 26.1, -12, Math.PI / 2, 0.1); boatAt("ship", 33.3, -18, -Math.PI / 2, 0.15); boatAt("submarine", 26.1, -24, Math.PI / 2, 0.35);
    anc("vehicles", "boat", 26.1, 4.3, -12, 29.7, -12); anc("vehicles", "ship", 33.3, 5.8, -18, 29.7, -18); anc("vehicles", "submarine", 26.1, 3.7, -24, 29.7, -24);
    // ---- KHU XE ĐẠP (góc tây) ----
    k.b(0.12, 0.7, 9.6, DG, -28.3, 0.35, 15.5); for (let i = 0; i < 5; i++) { const b = new THREE.Group(); b.position.set(-27.2, 0, 11.6 + i * 1.95); R.add(b); bike(K(b), [RED, BLU, YEL, GRN, 0xf783ac][i]); }
    sol(-27.6, 15.5, 1.2, 5.0);
    // ---- CẦU NÂNG xe + Hank ----
    const LX = -17, LZ = 15;
    [-1, 1].forEach(s => { k.b(0.5, 4.2, 0.55, YEL, LX, 2.1, LZ + s * 2.6); k.b(1.0, 0.15, 1.1, DG, LX, 0.08, LZ + s * 2.6); k.b(0.7, 0.3, 0.7, DG, LX, 4.3, LZ + s * 2.6); k.b(0.5, 0.1, 0.5, RED, LX, 4.5, LZ + s * 2.6); });
    k.b(0.4, 0.3, 5.7, DG, LX, 4.4, LZ); lineY(11, 0.15, LX, LZ - 4.9); lineY(11, 0.15, LX, LZ + 4.9); lineY(0.15, 9.9, LX - 5.5, LZ); lineY(0.15, 9.9, LX + 5.5, LZ);
    for (let i = 0; i < 6; i++) { const hz = flatPlane(0.7, 0.7, i % 2 ? DK : YEL, LX - 5.0 + i * 2.0, LZ - 4.5, 0.025); }
    { const lift = new THREE.Group(); lift.position.set(LX, 0, LZ); dyn.add(lift); const kl = K(lift); [-1, 1].forEach(s => { kl.b(0.3, 0.2, 1.7, GR, 0, 0, s * 1.2); kl.b(1.0, 0.15, 0.4, DG, 0, 0, s * 2.15); kl.b(2.0, 0.12, 0.3, GR, 0.0, 0.05, s * 0.4); });
      const car = fuseKit(kk => { sedan(kk, 4.4, 1.8, 0xf783ac); kk.b(4.42, 0.1, 1.82, WHT, 0, 0.8, 0); }); car.position.set(0, 0.2, 0); car.rotation.y = 0; lift.add(car); lift.userData.flag = true; lift.children.forEach(c => c.userData.flag = true); V.lift = lift; }
    sol(LX, LZ, 2.4, 3.2); anc("machines", "car lift", LX, 4.6, LZ, -12.4, LZ);
    // ---- TƯỜNG LỖ DỤNG CỤ (tây) + bàn thợ ----
    const peg = tile(skin(26, 4, 12, (x, w, h) => { x.fillStyle = "#e3c98f"; x.fillRect(0, 0, w, h); x.fillStyle = "#b89a5c"; for (let X = 0.3; X < w; X += 0.45) for (let Y = 0.3; Y < h; Y += 0.45) { x.beginPath(); x.arc(X, Y, 0.045, 0, 7); x.fill(); } x.strokeStyle = "#8a5a2b"; x.lineWidth = 0.12; x.strokeRect(0.06, 0.06, w - 0.12, h - 0.12); }));
    { const pg = new THREE.Mesh(new THREE.PlaneGeometry(26, 4), new THREE.MeshLambertMaterial({ map: peg })); pg.rotation.y = Math.PI / 2; pg.position.set(-35.88, 2.7, 13); pg.userData.flat = true; R.add(pg); }
    k.b(0.3, 0.3, 26.4, 0x7f5539, -35.8, 0.7, 13); k.b(0.3, 0.2, 26.4, 0x7f5539, -35.8, 4.8, 13);
    const tkeys = ["wrench", "screwdriver", "drill", "nail", "screw", "bolt", "nut", "sandpaper", "paint roller"];
    tkeys.forEach((nm, i) => { const z = 3.0 + 2.5 * i, gt = k.g(-35.6, 2.7, z, Math.PI / 2); TOOL[nm](gt); gt.grp.rotation.z = (nm === "nail" || nm === "bolt" || nm === "screw" || nm === "screwdriver") ? 0.55 : 0.0; gt.grp.scale.setScalar(nm === "nut" ? 1.3 : 1.05); anc("tools", nm, -35.0, 4.3, z, -32.4, z); });
    // hai dụng cụ trang trí: búa + kìm
    { const a = k.g(-35.6, 2.6, 1.4, Math.PI / 2); a.b(0.2, 1.6, 0.09, 0xb08968, 0, 0, 0); a.b(0.9, 0.4, 0.15, DG, 0, 0.7, 0); a.grp.rotation.z = 0.3; const b = k.g(-35.6, 2.6, 25.8, Math.PI / 2); b.b(0.12, 1.5, 0.07, RED, -0.14, -0.1, 0).rotation.z = 0.2; b.b(0.12, 1.5, 0.07, RED, 0.14, -0.1, 0).rotation.z = -0.2; b.b(0.5, 0.5, 0.1, CH, 0, 0.8, 0); }
    { const bx = -27.5, bz = 3.4; k.b(3.4, 0.14, 1.3, 0xb08968, bx, 1.0, bz); k.b(3.2, 0.06, 1.1, 0x7f5539, bx, 0.35, bz); [[-1.6, -0.5], [1.6, -0.5], [-1.6, 0.5], [1.6, 0.5]].forEach(([a, b]) => k.b(0.12, 1.0, 0.12, DG, bx + a, 0.5, bz + b)); k.b(1.0, 0.5, 0.04, BLU, bx + 0.8, 0.7, bz + 0.62); k.b(0.3, 0.35, 0.3, DG, bx - 1.3, 1.25, bz - 0.4); k.b(0.06, 0.06, 0.3, YEL, bx - 1.3, 1.3, bz - 0.1); k.b(0.9, 0.12, 0.2, 0x5c677d, bx - 0.4, 1.12, bz + 0.1); k.b(0.14, 0.4, 0.14, 0xb08968, bx + 0.6, 1.27, bz + 0.1).rotation.z = 1.2; k.b(0.4, 0.2, 0.2, DG, bx + 0.9, 1.1, bz); k.y(0.15, 0.3, RED, bx + 1.2, 1.25, bz - 0.1, 10); sol(bx, bz, 1.8, 0.7); anc("tools", "workbench", bx, 2.0, bz, bx, bz + 3.0); }
    // ---- KHU AN TOÀN (nam-tây) ----
    Object.keys(SAFE).forEach((nm, i) => { const x = -33.2 + 3.4 * i, z = 29.2, gt = k.g(x, 0, z, 0); gt.b(1.4, 0.9, 1.2, WHT, 0, 0.45, 0); gt.b(1.5, 0.08, 1.3, [YEL, ORG, YEL, ORG, YEL, ORG, YEL][i], 0, 0.94, 0); const inner = gt.g(0, 0.0, 0, 0); SAFE[nm](inner); sol(x, z, 0.8, 0.7); anc("safety", nm, x, 3.0, z, x, 26.2); });
    // ---- KHU BỘ PHẬN XE (nam-đông): 2 hàng × 8 bục ----
    const pkeys = Object.keys(PART), pcol = [0x1c7ed6, 0xe03131, 0x2f9e44, 0xf08c00];
    pkeys.forEach((nm, i) => { const row = i < 8 ? 0 : 1, c = i % 8, x = 10.5 + 3.2 * c, z = row ? 27.6 : 21.8, gt = k.g(x, 0, z, 0); gt.b(1.7, 1.0, 1.1, WHT, 0, 0.5, 0); gt.b(1.8, 0.08, 1.2, pcol[(c + row) % 4], 0, 1.02, 0); gt.b(1.5, 0.1, 0.04, pcol[(c + row) % 4], 0, 0.7, 0.57); const inner = gt.g(0, 0.06, 0, 0); PART[nm](inner); sol(x, z, 0.9, 0.62); anc("parts", nm, x, 3.1, z, x, z + 2.5); });
    // ---- MÁY (đông) ----
    // băng chuyền
    { const bx = 21, bz = 2.6; k.b(16, 0.22, 1.5, DG, bx, 0.78, bz); [-1, 1].forEach(s => k.b(16, 0.2, 0.1, YEL, bx, 1.0, bz + s * 0.7)); for (let i = 0; i <= 8; i++) { k.b(0.14, 0.7, 1.3, GR, bx - 8 + i * 2, 0.35, bz); } [-8, 8].forEach(x => k.z(0.2, 1.4, 0x343a40, bx + x, 0.95, bz, 12));
      const bt = tile(skin(2, 1.2, 24, (x, w, h) => { x.fillStyle = "#3a3d44"; x.fillRect(0, 0, w, h); x.fillStyle = "#4a4f57"; for (let X = 0; X < w; X += 0.5) x.fillRect(X, 0, 0.25, h); x.fillStyle = "#fab005"; x.fillRect(0, 0, w, 0.08); x.fillRect(0, h - 0.08, w, 0.08); })); bt.repeat.set(8, 1);
      const belt = new THREE.Mesh(new THREE.PlaneGeometry(15.8, 1.2), new THREE.MeshLambertMaterial({ map: bt })); belt.rotation.x = -Math.PI / 2; belt.position.set(bx, 0.93, bz); belt.userData.flag = true; dyn.add(belt); V.belt = bt;
      V.crates = []; for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(GB, mat([0xc2862e, 0x1c7ed6, 0xe03131, 0xfab005, 0x2f9e44, 0xb08968][i])); c.scale.set(0.8, 0.65 + (i % 2) * 0.15, 0.8); c.userData.flag = true; dyn.add(c); V.crates.push({ m: c, x: i * 2.6, bx, bz }); }
      sol(bx, bz, 8.2, 1.0); anc("machines", "conveyor belt", bx, 2.3, bz, 26, 5.6);
      // cánh tay robot
      const rx = 17, rz = 0.5, kb2 = K(R); kb2.y(0.7, 0.4, DG, rx, 0.2, rz, 14); kb2.y(0.55, 0.6, ORG, rx, 0.7, rz, 14); sol(rx, rz, 0.8, 0.8);
      const sw = new THREE.Group(); sw.position.set(rx, 1.0, rz); dyn.add(sw); const ks = K(sw); ks.y(0.42, 0.5, ORG, 0, 0.25, 0, 12); ks.s(0.3, 0.3, 0.3, DG, 0, 0.7, 0.0, 10);
      const sh = new THREE.Group(); sh.position.set(0, 0.7, 0); sw.add(sh); const kh = K(sh); kh.b(0.3, 2.2, 0.35, ORG, 0, 1.1, 0); kh.s(0.28, 0.28, 0.28, DG, 0, 2.2, 0, 10);
      const el = new THREE.Group(); el.position.set(0, 2.2, 0); sh.add(el); const ke = K(el); ke.b(1.9, 0.26, 0.3, ORG, 0.95, 0, 0); ke.s(0.22, 0.22, 0.22, DG, 1.9, 0, 0, 8); ke.b(0.15, 0.5, 0.2, GR, 1.95, -0.3, 0); ke.b(0.5, 0.08, 0.5, DG, 1.95, -0.58, 0); [-1, 1].forEach(s => ke.b(0.07, 0.3, 0.07, CH, 1.95 + s * 0.2, -0.75, 0));
      FL(sw); V.robot = { sw, sh, el }; anc("machines", "robot arm", rx, 4.8, rz, 17, -2.6); }
    // xe nâng
    { const fx = 11, fz = 10.6, fg = new THREE.Group(); fg.position.set(fx, 0, fz); fg.rotation.y = Math.PI; R.add(fg); const kf = K(fg);
      kf.b(1.5, 0.7, 1.3, ORG, -0.5, 0.8, 0); kf.b(0.9, 1.0, 1.3, DG, -1.2, 1.2, 0); kf.b(0.5, 0.12, 0.5, DK, -0.4, 1.25, 0); kf.b(0.1, 0.5, 0.5, DK, -0.65, 1.5, 0); kf.b(0.1, 0.5, 0.1, DK, 0.15, 1.3, 0);
      [[-0.1, -1], [-0.1, 1], [0.45, -1], [0.45, 1]].forEach(([x, s]) => kf.b(0.07, 1.5, 0.07, YEL, x, 1.9, s * 0.58)); kf.b(1.0, 0.08, 1.3, YEL, 0.17, 2.65, 0);
      [-1, 1].forEach(s => { kf.b(0.1, 3.0, 0.1, GR, 0.95, 1.5, s * 0.45); kf.w(0.42, 0.28, 0.4, 0.42, s * 0.78); kf.w(0.3, 0.24, -1.2, 0.3, s * 0.7); }); kf.b(0.1, 0.1, 1.0, GR, 0.95, 2.95, 0);
      const car = new THREE.Group(); car.position.set(1.05, 0.3, 0); fg.add(car); const kc = K(car); [-1, 1].forEach(s => kc.b(1.3, 0.08, 0.18, GR, 0.65, 0, s * 0.4)); kc.b(0.08, 1.0, 1.1, GR, 0, 0.5, 0); kc.b(1.0, 0.14, 1.0, 0x7f5539, 0.6, 0.14, 0); kc.b(0.9, 0.8, 0.9, 0xc2862e, 0.6, 0.64, 0); FL(car); V.fork = car;
      sol(fx - 0.15, fz, 1.9, 0.9); anc("machines", "forklift", fx, 3.9, fz, 15, fz); }
    // pallet + thùng gỗ cạnh xe nâng
    [[6.2, 8.0], [6.2, 12.6]].forEach(([x, z], i) => { k.b(1.2, 0.14, 1.2, 0x7f5539, x, 0.07, z); k.b(1.0, 0.8 + i * 0.4, 1.0, [0xc2862e, 0x1c7ed6][i], x, 0.55 + i * 0.2, z); sol(x, z, 0.7, 0.7); });
    // kích xe, bơm hơi, bình dầu (khu dịch vụ)
    { const mk = (nm, x, fn, sc, plinth) => { const gt = k.g(x, 0, 14.6, 0); gt.b(1.6, 0.06, 1.2, YEL, 0, 0.03, 0); if (plinth) gt.y(0.5, plinth, DG, 0, plinth / 2, 0, 14); const inner = gt.g(0, plinth || 0, 0, 0); inner.grp.scale.setScalar(sc); fn(inner); sol(x, 14.6, 0.8, 0.6); anc("machines", nm, x, plinth ? 3.1 : 2.4, 14.6, x, 17.4); };
      mk("car jack", 18.5, kk => { kk.b(1.1, 0.3, 0.45, RED, 0, 0.35, 0); kk.y(0.17, 0.12, DK, 0.35, 0.58, 0, 10); kk.b(0.8, 0.1, 0.25, 0xc92a2a, 0.1, 0.52, 0).rotation.z = 0.15; kk.b(1.3, 0.07, 0.07, DK, -0.9, 0.75, 0).rotation.z = 0.45; kk.y(0.07, 0.3, CH, 0.35, 0.45, 0, 8); [[-0.4, 0.2], [-0.4, -0.2], [0.4, 0.2], [0.4, -0.2]].forEach(([a, b]) => kk.w(0.1, 0.1, a, 0.1, b)); }, 1.6, 0);
      mk("air pump", 22.5, kk => { kk.b(0.5, 0.06, 0.3, DK, 0, 0.03, 0); kk.y(0.1, 1.0, BLU, 0, 0.55, 0, 12); kk.x(0.04, 0.5, DK, 0, 1.12, 0, 8); kk.y(0.025, 0.3, CH, 0, 1.0, 0, 6); kk.z(0.13, 0.05, WHT, 0.12, 0.85, 0.12, 14); kk.o(0.13, 0.02, CH, 0.12, 0.85, 0.15, 14); kk.b(0.15, 0.04, 0.2, DK, 0.3, 0.07, 0); kk.tube(0.15, 0.7, 0.45, 0.4, DG, 0.015); kk.tube(0.45, 0.4, 0.4, 0.1, DG, 0.015); }, 1.7, 0);
      mk("oil can", 26.5, kk => { kk.y(0.25, 0.4, YEL, 0, 0.45, 0, 16); kk.y(0.255, 0.15, RED, 0, 0.45, 0, 16); kk.y(0.08, 0.25, YEL, 0, 0.78, 0, 12, 0.3); kk.y(0.025, 0.55, CH, 0.28, 0.95, 0, 6).rotation.z = -1.0; kk.o(0.18, 0.03, DG, -0.25, 0.6, 0, 10); kk.y(0.03, 0.06, DK, 0.5, 1.15, 0, 6); }, 2.0, 0.8); }
    // cẩu bánh lốp (cẩu di động)
    { const cg = new THREE.Group(); cg.position.set(32.7, 0, 13.6); cg.rotation.y = -Math.PI / 2; R.add(cg); const kc = K(cg);
      kc.b(7, 0.5, 2.4, DG, 0, 0.85, 0); kc.b(1.9, 1.7, 2.3, YEL, 2.7, 1.9, 0); kc.b(0.9, 0.7, 2.32, GLASS, 3.0, 2.2, 0); kc.b(0.05, 0.7, 2.0, GLASS, 3.65, 2.2, 0); kc.b(3.5, 0.6, 2.3, YEL, -0.5, 1.4, 0); kc.b(1.4, 1.0, 2.2, DG, -2.8, 1.5, 0);
      [-1, 1].forEach(s => { [2.4, 0.6, -2.4].forEach(x => kc.w(0.55, 0.36, x, 0.55, s * 1.1)); kc.b(0.2, 0.2, 1.1, DG, -1.4, 0.8, s * 1.7); kc.b(0.1, 0.9, 0.1, DG, -1.4, 0.4, s * 2.3); kc.b(0.7, 0.08, 0.7, DG, -1.4, 0.04, s * 2.3); });
      kc.s(0.7, 0.4, 0.8, RED, -1.0, 2.1, 0); kc.b(5.0, 0.45, 0.55, RED, 1.35, 4.0, 0).rotation.z = 0.8; kc.b(3.0, 0.3, 0.4, YEL, 3.45, 6.16, 0).rotation.z = 0.8; kc.tube(4.5, 7.2, 4.5, 3.6, DK, 0.025); kc.b(0.5, 0.4, 0.5, DG, 4.5, 3.4, 0); kc.o(0.3, 0.07, YEL, 4.5, 2.95, 0, 10, Math.PI * 1.5);
      sol(32.5, 13.6, 2.2, 3.8); anc("machines", "crane", 31.8, 5.2, 13.6, 28.4, 14.2); }
    // máy phát điện
    { const gx = 33.2, gz = 7.0, gk = k.g(gx, 0, gz, -Math.PI / 2); gk.b(2.2, 1.3, 1.1, ORG, 0, 0.95, 0); gk.b(2.3, 0.2, 1.2, DG, 0, 0.2, 0); gk.b(2.0, 0.08, 0.9, DG, 0, 1.64, 0); gk.z(0.38, 0.05, DK, -0.45, 0.95, 0.56, 14); gk.b(0.7, 0.04, 0.04, GR, -0.45, 0.95, 0.6); gk.b(0.04, 0.7, 0.04, GR, -0.45, 0.95, 0.6); gk.b(0.55, 0.6, 0.06, DG, 0.55, 1.0, 0.56); [-0.12, 0.12].forEach(x => gk.z(0.07, 0.04, WHT, 0.55 + x, 1.15, 0.6, 10)); gk.b(0.12, 0.1, 0.05, RED, 0.55, 0.8, 0.6); gk.y(0.1, 0.5, DK, 0.7, 1.9, -0.2, 8); gk.y(0.14, 0.2, GR, 0.7, 2.2, -0.2, 8); gk.b(0.5, 0.4, 0.05, YEL, 0.0, 0.5, 0.57);
      const bl = textPlate("⚡", 0.45, 0.4, "#fab005", "#212529"); bl.position.set(0, 0.5, 0.6); gk.t.add(bl); sol(gx, gz, 0.8, 1.3); anc("machines", "generator", gx, 2.7, gz, 30.6, gz); }
    // ---- vài đồ trang trí: thùng phuy, chồng lốp, nón giao thông, tủ dụng cụ ----
    [[34.8, 17.6], [34.8, 18.7], [-34.6, 19.0]].forEach(([x, z], i) => { k.y(0.4, 0.95, [BLU, RED, GRN][i], x, 0.48, z, 12); k.y(0.41, 0.06, DK, x, 0.95, z, 12); sol(x, z, 0.45, 0.45); });
    { const tg = new THREE.TorusGeometry(0.4, 0.17, 6, 14); tg.rotateX(Math.PI / 2); [[-8, -2.8], [8, -2.8]].forEach(([x, z]) => { for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(tg, mat(0x2b2d31)); m.position.set(x, 0.17 + i * 0.34, z); R.add(m); } sol(x, z, 0.6, 0.6); }); }
    [[-35.2, 21.5], [-35.2, 24.5]].forEach(([x, z]) => { k.b(1.0, 1.9, 1.8, 0xe03131, x + 0.3, 0.95, z); k.b(0.9, 0.1, 1.7, 0xc92a2a, x + 0.3, 1.9, z); for (let i = 0; i < 3; i++) k.b(0.04, 0.4, 1.5, 0xf1f3f5, x + 0.83, 0.5 + i * 0.55, z); sol(x + 0.3, z, 0.6, 0.95); });
    [[-4.2, -3.1], [4.2, -3.1], [-4.2, 24], [4.2, 24]].forEach(([x, z]) => { k.y(0.32, 0.7, 0xff6b00, x, 0.35, z, 10, 0.35); k.b(0.7, 0.05, 0.7, DK, x, 0.03, z); k.y(0.2, 0.12, WHT, x, 0.4, z, 10); });
    // ---- anchors: khớp theo TỪ (thứ tự = VOCAB.workshop) ----
    P.anchors = {}; const voc = (typeof VOCAB !== "undefined" && VOCAB[P.id]) || [];
    voc.forEach(v => { const a = (reg[v.at] || {})[v.w]; (P.anchors[v.at] = P.anchors[v.at] || []).push(a || [cx, 1, cz + 20, cx, cz + 20]); if (!a && typeof console !== "undefined") console.warn("workshop: chưa có chỗ bày cho", v.at, v.w); });
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    g.traverse(o => { if (o.isMesh && o.position.y > 3.7 && !o.userData.flag) o.userData.flat = true; });
  }
  // ---- chuyển động (chỉ chạy khi đang ở trong xưởng) ----
  TICKS.push((dt, t) => {
    if (!V || typeof room === "undefined" || !room || room.P !== V.P) return;
    V.spin.forEach(s => { s.o.rotation[s.ax] += s.v * dt; });
    if (V.water) V.water.offset.set((t * 0.03) % 1, (t * 0.05) % 1);
    if (V.belt) V.belt.offset.x = -(t * 0.35) % 1;
    V.crates.forEach(c => { const x = ((c.x + t * 0.84) % 15.6) - 7.8; c.m.position.set(c.bx + x, 1.28, c.bz); });
    if (V.bridge) { V.bridge.position.z = 12 + Math.sin(t * 0.12) * 14; V.trolley.position.x = Math.sin(t * 0.17 + 1) * 22; }
    if (V.robot) { const r = V.robot; r.sw.rotation.y = Math.sin(t * 0.5) * 0.8 - 1.57; r.sh.rotation.z = -0.35 + Math.sin(t * 0.9) * 0.35; r.el.rotation.z = -0.6 + Math.sin(t * 1.3 + 1) * 0.5; }
    if (V.lift) V.lift.position.y = 1.2 + Math.sin(t * 0.35) * 1.0;
    if (V.fork) V.fork.position.y = 0.6 + (Math.sin(t * 0.4) * 0.5 + 0.5) * 1.8;
    ["boat", "ship", "submarine"].forEach(n => { const b = V[n]; if (!b) return; b.m.position.y = b.y0 + Math.sin(t * 1.1 + b.ph) * 0.07; b.m.rotation.x = Math.sin(t * 0.8 + b.ph) * 0.02; });
  });
  return { furnish, wall, VEH, DIM, buildVehicle, gearGeo, K, fuseKit };
})();
INTERIORS["mechhall"] = { furnish: WORKSHOP_HALL.furnish, wall: WORKSHOP_HALL.wall };
