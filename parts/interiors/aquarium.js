/* EnglishVerse – nội thất OCEAN AQUARIUM (layout: "aquariumhall", 50 × 64 m, trần 12 m). Mỗi nơi 1 file (xem docs/TEAM.md).
   Phòng tối xanh biển, bể kính lớn phát sáng. Đi từ cửa (nam) vào (toạ độ tương đối tâm phòng: x sang phải, z âm = vào sâu):
     SẢNH (z 22…32): quầy vé, ghế, cá voi xanh treo trần đưa nhẹ.
     TRÁI  "reef"  : bể kính dài sát tường tây (cá đuối, rùa biển, đàn cá nhiệt đới, cá nóc, cá ngựa, thợ lặn cho cá ăn) + hồ san hô thấp ở giữa
                     (hải quỳ + cá hề, sao biển, nhím biển, san hô).
     PHẢI  "shore" : bờ biển cát: hồ thuỷ triều (cua, tôm, sò, tôm hùm, hàu, ngọc trai), rong biển đung đưa, cọ, góc băng cho chim cánh cụt + hải cẩu, hải âu bay.
     GIỮA  "deep"  : ĐƯỜNG HẦM KÍNH dài 20 m xuyên giữa hai bể lớn (cá mập, cá voi, cá heo, cá đuối manta, sứa phát sáng, mực, bạch tuộc, cá mặt trăng…);
                     trên đầu là nước (cá mập lượn qua); hai bên là hành lang với bộ xương cá voi, triển lãm rác nhựa.
     SAU   "touch" : 2 bể chạm (sao biển, nhím), bể sóng chạy (wave, tide), 3 bảng khoa học (gills, fin, ocean, plankton, school, scales).
   THÚ: mỗi con = 1 khối gộp tô màu theo đỉnh (build), đàn cá = InstancedMesh (1 lần vẽ/đàn); bơi theo thời gian thật qua TICKS.
   Vật chuyển động gắn userData.flag = true (không bị gộp khối). Không đặt gì ở chỗ đứng khi vào cửa (0, +27,5). */
const AQUA_HALL = (function () {
  let A = null;   // trạng thái đang chạy
  // ===== BỘ DỰNG THÚ: ghép nhiều hình thành 1 khối tô màu theo đỉnh (1 lần vẽ / con) =====
  const SPH = new THREE.SphereGeometry(1, 12, 8), BOXG = new THREE.BoxGeometry(1, 1, 1), CONE = new THREE.ConeGeometry(1, 1, 8), CYL = new THREE.CylinderGeometry(1, 1, 1, 8), BELL = new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  const _v = new THREE.Vector3(), _s = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _m = new THREE.Matrix4(), _c = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0), PI = Math.PI;
  const E = (c, x, y, z, sx, sy, sz, r) => [SPH, c, [x, y, z], [sx, sy, sz], r];   // elip
  const Bx = (c, x, y, z, sx, sy, sz, r) => [BOXG, c, [x, y, z], [sx, sy, sz], r];
  const Cn = (c, x, y, z, r, h, rot, zs) => [CONE, c, [x, y, z], [r, h, zs || r], rot];   // nón: mũi hướng +y
  const limb = (c, bx, by, bz, dx, dy, dz, r, len) => { const d = new THREE.Vector3(dx, dy, dz).normalize(); return [CONE, c, [bx + d.x * len / 2, by + d.y * len / 2, bz + d.z * len / 2], [r, len, r], new THREE.Quaternion().setFromUnitVectors(UP, d)]; };   // chân / xúc tu: gốc ở (bx,by,bz), mũi theo hướng d
  function build(parts) {
    const P = [], N = [], C = [];
    parts.forEach(([geo, col, p, s, r]) => {
      const gg = geo.index ? geo.toNonIndexed() : geo.clone();
      if (r && r.isQuaternion) _q.copy(r); else _q.setFromEuler(_e.set(...(r || [0, 0, 0])));
      _m.compose(_v.set(...p), _q, _s.set(...(s || [1, 1, 1]))); gg.applyMatrix4(_m);
      const pa = gg.attributes.position.array, na = gg.attributes.normal.array; _c.set(col);
      for (let i = 0; i < pa.length; i++) { P.push(pa[i]); N.push(na[i]); } for (let i = 0; i < pa.length / 3; i++) C.push(_c.r, _c.g, _c.b);
      gg.dispose();
    });
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); geo.computeBoundingSphere(); return geo;
  }
  const MV = new THREE.MeshLambertMaterial({ vertexColors: true });
  const MJ = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });   // sứa phát sáng
  // ===== THÚ (mũi hướng +x, dài ≈ kích thước ghi chú; scale khi đặt) =====
  const G = {}, K = (name, fn) => () => G[name] || (G[name] = fn());
  const fish = K("fish", () => build([E(0xffffff, 0, 0, 0, 0.5, 0.26, 0.15), Cn(0xffffff, -0.62, 0, 0, 0.2, 0.4, [0, 0, PI / 2], 0.05), Cn(0xf4f4f4, 0, 0.25, 0, 0.09, 0.2, [0, 0, 0.5], 0.03), E(0x111111, 0.3, 0.06, 0.11, 0.035, 0.035, 0.035), E(0x111111, 0.3, 0.06, -0.11, 0.035, 0.035, 0.035)]));
  const shark = K("shark", () => build([E(0x78899b, 0, 0, 0, 1.7, 0.42, 0.4), E(0xe6edf2, 0.1, -0.14, 0, 1.5, 0.28, 0.34), Cn(0x78899b, 0.1, 0.55, 0, 0.3, 0.6, [0, 0, 0.45], 0.07), Cn(0x78899b, -1.85, 0.35, 0, 0.22, 0.9, [0, 0, 1.0], 0.06), Cn(0x78899b, -1.75, -0.25, 0, 0.16, 0.55, [0, 0, 2.2], 0.05),
    Cn(0x6a7b8c, 0.35, -0.3, 0.5, 0.14, 0.75, [1.1, 0, 0.5], 0.05), Cn(0x6a7b8c, 0.35, -0.3, -0.5, 0.14, 0.75, [-1.1, 0, 0.5], 0.05), E(0x111111, 1.25, 0.1, 0.3, 0.05, 0.05, 0.05), E(0x111111, 1.25, 0.1, -0.3, 0.05, 0.05, 0.05), Bx(0x35404b, 1.35, -0.12, 0, 0.3, 0.03, 0.4)]));
  const whale = K("whale", () => build([E(0x4b6f9a, 0, 0, 0, 3, 1.05, 1.0), E(0xdfe9f2, 0.4, -0.38, 0, 2.5, 0.7, 0.9), Cn(0x4b6f9a, -3.4, 0.15, 0, 0.55, 1.9, [0, 0, PI / 2], 0.55), Bx(0x3d5f87, -4.4, 0.5, 0.65, 0.8, 0.1, 1.3, [0, -0.5, 0]), Bx(0x3d5f87, -4.4, 0.5, -0.65, 0.8, 0.1, 1.3, [0, 0.5, 0]),
    Bx(0x3d5f87, 0.8, -0.6, 1.0, 1.0, 0.09, 0.4, [0.5, 0, 0.5]), Bx(0x3d5f87, 0.8, -0.6, -1.0, 1.0, 0.09, 0.4, [-0.5, 0, 0.5]), E(0x111111, 2.0, 0.15, 0.85, 0.08, 0.08, 0.08), E(0x111111, 2.0, 0.15, -0.85, 0.08, 0.08, 0.08), Bx(0x2f4c70, 1.4, 0.98, 0, 0.3, 0.04, 0.3)]));
  const dolphin = K("dolphin", () => build([E(0x8a9fb5, 0, 0, 0, 1.1, 0.3, 0.28), E(0xe9eff4, 0.05, -0.14, 0, 0.95, 0.2, 0.25), E(0x8a9fb5, 1.15, -0.05, 0, 0.35, 0.1, 0.1), Cn(0x7a8fa5, -0.1, 0.4, 0, 0.18, 0.4, [0, 0, 0.5], 0.04), Cn(0x8a9fb5, -1.1, 0, 0, 0.2, 0.8, [0, 0, PI / 2], 0.15),
    Bx(0x7a8fa5, -1.55, 0, 0.25, 0.3, 0.05, 0.5, [0, -0.4, 0]), Bx(0x7a8fa5, -1.55, 0, -0.25, 0.3, 0.05, 0.5, [0, 0.4, 0]), Bx(0x7a8fa5, 0.3, -0.25, 0.35, 0.4, 0.05, 0.2, [0.6, 0, 0.4]), Bx(0x7a8fa5, 0.3, -0.25, -0.35, 0.4, 0.05, 0.2, [-0.6, 0, 0.4]), E(0x111111, 0.75, 0.1, 0.22, 0.04, 0.04, 0.04), E(0x111111, 0.75, 0.1, -0.22, 0.04, 0.04, 0.04)]));
  const manta = K("manta", () => build([E(0x2a3948, 0, 0, 0, 0.6, 0.1, 0.5), E(0x2a3948, -0.1, 0, 0.8, 0.8, 0.07, 0.65, [0.2, 0, 0]), E(0x2a3948, -0.1, 0, -0.8, 0.8, 0.07, 0.65, [-0.2, 0, 0]), E(0xeaf0f5, 0, -0.05, 0, 0.55, 0.06, 0.45), E(0x2a3948, 0.75, -0.02, 0.25, 0.25, 0.07, 0.12), E(0x2a3948, 0.75, -0.02, -0.25, 0.25, 0.07, 0.12),
    Cn(0x2a3948, -1.5, 0, 0, 0.04, 1.6, [0, 0, PI / 2], 0.04), E(0xffffff, 0.45, 0.07, 0.2, 0.04, 0.03, 0.04), E(0xffffff, 0.45, 0.07, -0.2, 0.04, 0.03, 0.04)]));
  const ray = K("ray", () => build([E(0xb7956a, 0, 0, 0, 0.62, 0.08, 0.62), E(0xb7956a, 0.05, 0.04, 0, 0.3, 0.07, 0.28), E(0xefe2c8, 0, -0.04, 0, 0.55, 0.05, 0.55), Cn(0x9c7b52, -1.2, 0, 0, 0.03, 1.2, [0, 0, PI / 2], 0.03), E(0x8a6a44, 0.2, 0.1, 0.3, 0.08, 0.02, 0.08), E(0x8a6a44, -0.1, 0.1, -0.25, 0.09, 0.02, 0.09), E(0x8a6a44, -0.25, 0.09, 0.2, 0.07, 0.02, 0.07),
    E(0x111111, 0.35, 0.1, 0.12, 0.03, 0.03, 0.03), E(0x111111, 0.35, 0.1, -0.12, 0.03, 0.03, 0.03)]));
  const turtle = K("turtle", () => build([E(0x6b8f3a, 0, 0.08, 0, 0.5, 0.24, 0.4), E(0x8aae4a, 0, 0.2, 0, 0.3, 0.08, 0.25), E(0xd8cf9a, 0, -0.08, 0, 0.45, 0.1, 0.35), E(0x9bb76a, 0.6, 0, 0, 0.16, 0.12, 0.12), E(0x111111, 0.7, 0.05, 0.08, 0.03, 0.03, 0.03), E(0x111111, 0.7, 0.05, -0.08, 0.03, 0.03, 0.03),
    E(0x9bb76a, 0.25, -0.02, 0.55, 0.32, 0.05, 0.12, [0, 0.6, 0]), E(0x9bb76a, 0.25, -0.02, -0.55, 0.32, 0.05, 0.12, [0, -0.6, 0]), E(0x9bb76a, -0.38, -0.02, 0.3, 0.18, 0.04, 0.1, [0, -0.5, 0]), E(0x9bb76a, -0.38, -0.02, -0.3, 0.18, 0.04, 0.1, [0, 0.5, 0]), Cn(0x9bb76a, -0.55, 0, 0, 0.05, 0.2, [0, 0, PI / 2])]));
  const seahorse = K("seahorse", () => build([E(0xf2b134, 0.03, 0.6, 0, 0.1, 0.09, 0.08), Cn(0xf2b134, 0.22, 0.58, 0, 0.035, 0.14, [0, 0, -PI / 2], 0.035), E(0xf2b134, 0, 0.36, 0, 0.1, 0.2, 0.09), E(0xf8d98a, 0.04, 0.34, 0, 0.08, 0.15, 0.07), E(0xf2b134, -0.03, 0.14, 0, 0.07, 0.1, 0.06),
    E(0xf2b134, -0.08, 0.04, 0, 0.06, 0.06, 0.05), E(0xf2b134, -0.15, 0.0, 0, 0.05, 0.05, 0.04), E(0xf2b134, -0.2, 0.06, 0, 0.04, 0.04, 0.035), Cn(0xe08a1e, -0.1, 0.4, 0, 0.05, 0.14, [0, 0, 0.9], 0.02), E(0x111111, 0.08, 0.63, 0.07, 0.025, 0.025, 0.025), E(0x111111, 0.08, 0.63, -0.07, 0.025, 0.025, 0.025)]));
  const puffer = K("puffer", () => { const p = [E(0xe8c24a, 0, 0, 0, 0.3, 0.28, 0.28), E(0xfff0b0, 0.02, -0.1, 0, 0.26, 0.2, 0.25), Cn(0xe8c24a, -0.38, 0, 0, 0.12, 0.2, [0, 0, PI / 2], 0.03), E(0x111111, 0.2, 0.08, 0.2, 0.04, 0.04, 0.04), E(0x111111, 0.2, 0.08, -0.2, 0.04, 0.04, 0.04), E(0xd9803a, 0.3, -0.03, 0, 0.04, 0.03, 0.05)];
    for (let i = 0; i < 16; i++) { const y = 1 - (i + 0.5) / 8, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.4; p.push(limb(0xd9a830, Math.cos(a) * r * 0.28, y * 0.26, Math.sin(a) * r * 0.28, Math.cos(a) * r, y, Math.sin(a) * r, 0.025, 0.1)); } return build(p); });
  const jelly = (col, col2) => build([[BELL, col, [0, 0, 0], [0.4, 0.3, 0.4]], [SPH, col2, [0, 0.02, 0], [0.18, 0.1, 0.18]], ...[0, 1, 2, 3, 4, 5].map(i => { const a = i * PI / 3; return [CYL, col2, [Math.cos(a) * 0.25, -0.5, Math.sin(a) * 0.25], [0.012, 0.9, 0.012]]; }), ...[0, 1, 2, 3].map(i => { const a = i * PI / 2 + 0.4; return [CYL, col, [Math.cos(a) * 0.09, -0.3, Math.sin(a) * 0.09], [0.035, 0.55, 0.035]]; })]);
  const octopus = K("octopus", () => { const p = [E(0xd9573f, 0, 0.42, 0, 0.32, 0.38, 0.3), E(0xe4755c, 0, 0.78, 0, 0.18, 0.1, 0.18), E(0xffffff, 0.24, 0.48, 0.13, 0.07, 0.07, 0.07), E(0xffffff, 0.24, 0.48, -0.13, 0.07, 0.07, 0.07), E(0x111111, 0.29, 0.48, 0.13, 0.035, 0.035, 0.035), E(0x111111, 0.29, 0.48, -0.13, 0.035, 0.035, 0.035)];
    for (let i = 0; i < 8; i++) { const a = i * PI / 4, c = Math.cos(a), s = Math.sin(a); p.push(limb(0xd9573f, c * 0.22, 0.2, s * 0.22, c, -0.45, s, 0.1, 0.55)); p.push(limb(0xe4755c, c * 0.7, -0.02, s * 0.7, c * 0.8 - s * 0.6 * (i % 2 ? 1 : -1), 0.25, s * 0.8 + c * 0.6 * (i % 2 ? 1 : -1), 0.06, 0.5)); } return build(p); });
  const squid = K("squid", () => { const p = [Cn(0xf0a0a0, -0.45, 0, 0, 0.22, 1.3, [0, 0, PI / 2], 0.2), E(0xf0a0a0, 0.3, 0, 0, 0.25, 0.18, 0.18), Bx(0xe58a8a, -0.95, 0, 0.22, 0.4, 0.03, 0.3, [0.4, 0, 0]), Bx(0xe58a8a, -0.95, 0, -0.22, 0.4, 0.03, 0.3, [-0.4, 0, 0]), E(0x111111, 0.4, 0.08, 0.15, 0.05, 0.05, 0.05), E(0x111111, 0.4, 0.08, -0.15, 0.05, 0.05, 0.05)];
    for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.push(limb(0xf0a0a0, 0.5, Math.sin(a) * 0.1, Math.cos(a) * 0.1, 1, Math.sin(a) * 0.12, Math.cos(a) * 0.2, 0.045, i % 4 === 0 ? 1.1 : 0.75)); } return build(p); });
  const sunfish = K("sunfish", () => build([E(0xaab7c4, 0, 0, 0, 0.55, 0.8, 0.16), E(0xdde5ec, 0.05, -0.1, 0, 0.45, 0.6, 0.15), Cn(0x9aa8b6, -0.25, 0.85, 0, 0.1, 0.7, [0, 0, 0.5], 0.04), Cn(0x9aa8b6, -0.25, -0.85, 0, 0.1, 0.7, [0, 0, PI - 0.5], 0.04), Bx(0x9aa8b6, -0.6, 0, 0, 0.12, 0.6, 0.05), E(0x333333, 0.54, -0.08, 0, 0.05, 0.05, 0.07), E(0x111111, 0.35, 0.12, 0.15, 0.06, 0.06, 0.04), E(0x111111, 0.35, 0.12, -0.15, 0.06, 0.06, 0.04)]));
  const eel = K("eel", () => { const p = []; for (let i = 0; i < 15; i++) { const r = 0.13 - i * 0.005; p.push(E(i % 2 ? 0x7d9c5f : 0x6b8f5a, 1.6 - i * 0.22, Math.sin(i * 0.7) * 0.1, Math.sin(i * 0.6) * 0.3, r, r, r)); } p.push(E(0x111111, 1.72, 0.07, 0.1, 0.03, 0.03, 0.03), E(0x111111, 1.72, 0.07, -0.1, 0.03, 0.03, 0.03), E(0xe8d87a, 1.68, -0.04, 0, 0.1, 0.04, 0.09)); return build(p); });
  const angler = K("angler", () => build([E(0x2b2438, 0, 0, 0, 0.6, 0.5, 0.45), E(0x1b1626, 0.3, -0.2, 0, 0.4, 0.2, 0.38), ...[0, 1, 2, 3, 4].map(i => Cn(0xffffff, 0.45 + i * 0.04, -0.02 - (i % 2) * 0.02, -0.2 + i * 0.1, 0.03, 0.12, [PI, 0, 0], 0.03)), Cn(0x2b2438, -0.9, 0, 0, 0.3, 0.6, [0, 0, PI / 2], 0.05), Cn(0x2b2438, 0.2, 0.5, 0, 0.03, 0.8, [0, 0, -0.9], 0.03), E(0xfff3a0, 0.6, 0.95, 0, 0.11, 0.11, 0.11),
    E(0xffffff, 0.4, 0.15, 0.3, 0.08, 0.08, 0.06), E(0xffffff, 0.4, 0.15, -0.3, 0.08, 0.08, 0.06), E(0x111111, 0.46, 0.15, 0.3, 0.04, 0.04, 0.04), E(0x111111, 0.46, 0.15, -0.3, 0.04, 0.04, 0.04)]));
  const crab = K("crab", () => { const p = [E(0xe8553f, 0, 0.12, 0, 0.3, 0.13, 0.24), E(0x111111, 0.2, 0.3, 0.1, 0.04, 0.04, 0.04), E(0x111111, 0.2, 0.3, -0.1, 0.04, 0.04, 0.04), Bx(0xd9442f, 0.3, 0.15, 0.3, 0.25, 0.05, 0.05), Bx(0xd9442f, 0.3, 0.15, -0.3, 0.25, 0.05, 0.05), E(0xe8553f, 0.5, 0.15, 0.32, 0.13, 0.08, 0.1), E(0xe8553f, 0.5, 0.15, -0.32, 0.13, 0.08, 0.1), Bx(0x111111, 0.62, 0.15, 0.32, 0.08, 0.02, 0.03), Bx(0x111111, 0.62, 0.15, -0.32, 0.08, 0.02, 0.03)];
    [-0.15, 0, 0.15].forEach(x => [1, -1].forEach(s => p.push(limb(0xd9442f, x, 0.12, s * 0.22, x * 0.3, -0.7, s, 0.04, 0.38)))); return build(p); });
  const penguin = K("penguin", () => build([E(0x1d2a38, 0, 0.45, 0, 0.22, 0.42, 0.17), E(0xf4f8fb, 0.07, 0.43, 0, 0.16, 0.34, 0.13), E(0x1d2a38, 0, 0.92, 0, 0.14, 0.14, 0.13), Cn(0xff922b, 0.16, 0.9, 0, 0.04, 0.12, [0, 0, -PI / 2], 0.04), E(0xffffff, 0.1, 0.97, 0.09, 0.03, 0.03, 0.03), E(0xffffff, 0.1, 0.97, -0.09, 0.03, 0.03, 0.03),
    Bx(0x1d2a38, 0, 0.5, 0.2, 0.1, 0.3, 0.04, [0.2, 0, 0.2]), Bx(0x1d2a38, 0, 0.5, -0.2, 0.1, 0.3, 0.04, [-0.2, 0, 0.2]), Bx(0xff922b, 0.08, 0.02, 0.08, 0.16, 0.04, 0.1), Bx(0xff922b, 0.08, 0.02, -0.08, 0.16, 0.04, 0.1)]));
  const seal = K("seal", () => build([E(0x8d99a3, 0, 0.28, 0, 0.75, 0.27, 0.27), E(0xb9c2c9, 0.05, 0.2, 0, 0.6, 0.18, 0.24), E(0x9aa6b0, 0.75, 0.4, 0, 0.22, 0.2, 0.19), E(0x222222, 0.96, 0.42, 0, 0.05, 0.04, 0.05), E(0x111111, 0.88, 0.5, 0.1, 0.03, 0.03, 0.03), E(0x111111, 0.88, 0.5, -0.1, 0.03, 0.03, 0.03),
    Bx(0x7d8993, 0.45, 0.1, 0.27, 0.3, 0.05, 0.12, [0, -0.4, 0.2]), Bx(0x7d8993, 0.45, 0.1, -0.27, 0.3, 0.05, 0.12, [0, 0.4, 0.2]), Bx(0x7d8993, -0.9, 0.15, 0.1, 0.3, 0.04, 0.2, [0, 0.3, 0]), Bx(0x7d8993, -0.9, 0.15, -0.1, 0.3, 0.04, 0.2, [0, -0.3, 0])]));
  const gull = K("gull", () => build([E(0xffffff, 0, 0, 0, 0.3, 0.1, 0.1), E(0xffffff, 0.28, 0.04, 0, 0.08, 0.08, 0.08), Cn(0xffb703, 0.38, 0.03, 0, 0.02, 0.1, [0, 0, -PI / 2], 0.02), Bx(0xf4f4f4, 0, 0.04, 0.4, 0.18, 0.015, 0.6, [0.15, 0, 0]), Bx(0xf4f4f4, 0, 0.04, -0.4, 0.18, 0.015, 0.6, [-0.15, 0, 0]), Bx(0x555555, 0, 0.07, 0.78, 0.14, 0.015, 0.12, [0.15, 0, 0]), Bx(0x555555, 0, 0.07, -0.78, 0.14, 0.015, 0.12, [-0.15, 0, 0]), Bx(0xf4f4f4, -0.32, 0, 0, 0.15, 0.01, 0.1)]));
  const kelp = K("kelp", () => { const p = []; for (let b = 0; b < 5; b++) { const a = b * 1.26, ox = Math.cos(a) * 0.25, oz = Math.sin(a) * 0.25; for (let i = 0; i < 6; i++) p.push(Bx(i % 2 ? 0x2f9e6a : 0x3bb273, ox + Math.sin(i * 0.9 + b) * 0.12, 0.35 + i * 0.5 + b * 0.1, oz, 0.24, 0.55, 0.035, [0, a, Math.sin(i * 0.9 + b) * 0.25])); } return build(p); });
  // ===== kiểu chuyển động =====
  const dummy = new THREE.Object3D(); dummy.rotation.order = "YXZ";
  function critter(parent, geo, mt, sc, x, y, z) { const m = new THREE.Mesh(geo, mt || MV); m.scale.setScalar(sc || 1); m.position.set(x || 0, y || 0, z || 0); m.rotation.order = "YXZ"; m.userData.flag = true; parent.add(m); return m; }
  function furnish(P, g, cx, cz, W, D) {
    const Ht = (P.size || {}).h || 12, HW = W / 2, HD = D / 2, S = P.room.solids, anim = [];
    const R = new THREE.Group(); R.position.set(cx, 0, cz); g.add(R);   // mọi vật dựng theo toạ độ TƯƠNG ĐỐI tâm phòng
    const B = (w, h, d, c, x, y, z) => lb(R, w, h, d, c, x, y, z), C = (rt, rb, h, c, x, y, z, s) => lc(R, rt, rb, h, c, x, y, z, s || 12);
    const sol = (x, z, hw, hd) => S.push({ x: cx + x, z: cz + z, hw, hd });
    const sph = (c, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(SPH, mat(c)); m.position.set(x, y, z); m.scale.set(sx, sy || sx, sz || sx); R.add(m); return m; };
    const cone = (c, x, y, z, r, h, rot) => { const m = new THREE.Mesh(CONE, mat(c)); m.position.set(x, y, z); m.scale.set(r, h, r); if (rot) m.rotation.set(...rot); R.add(m); return m; };
    const flat = (m) => { m.userData.flat = true; return m; };
    const NAVY = 0x0b4a63, STEEL = 0xdcecf2, TEAL = 0x2bb3c0, SAND = 0xe9d7a5, LGT = new THREE.MeshBasicMaterial({ color: 0x6fe3ff });
    const GL = mat(0x9fe6f5, { transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false });
    const pane = (w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), GL); m.position.set(x, y, z); m.rotation.y = ry || 0; flat(m); R.add(m); return m; };
    const lay = (w, d, tex, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map: tex })); m.rotation.x = -PI / 2; m.position.set(x, y, z); flat(m); R.add(m); return m; };
    // ---- SÀN gạch xanh + mảng cát bờ biển / sàn rạn / sàn bể chạm ----
    const ft = skin(4, 4, 28, (x, w, h) => { x.fillStyle = "#1d5d78"; x.fillRect(0, 0, w, h); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? "#216b88" : "#1b5670"; x.fillRect(i * 2 + 0.04, j * 2 + 0.04, 1.92, 1.92); }
      x.strokeStyle = "rgba(111,227,255,.22)"; x.lineWidth = 0.04; for (let k = 0; k < 3; k++) { x.beginPath(); for (let X = 0; X <= 4; X += 0.2) { const Y = 0.7 + k * 1.3 + Math.sin(X * 1.6 + k) * 0.18; X ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); } });
    ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(W / 4, D / 4); g.children[0].material = new THREE.MeshLambertMaterial({ map: ft });
    const sandT = skin(20, 21, 12, (x, w, h) => { x.fillStyle = "#e9d7a5"; x.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { x.fillStyle = i % 3 ? "#dcc78f" : "#f3e6bd"; x.fillRect((i * 7.31) % w, (i * 3.77) % h, 0.07, 0.07); }
      x.fillStyle = "rgba(255,255,255,.85)"; for (let Y = 0; Y < h; Y += 0.2) { x.beginPath(); x.arc(0.4 + Math.sin(Y * 1.3) * 0.25, Y, 0.28, 0, 7); x.fill(); } x.fillRect(0, 0, w, 0.2); });
    lay(20, 21, sandT, 15, 0.012, 11.5);   // bờ biển: cát + bọt sóng phía tây
    const reefT = skin(20, 21, 12, (x, w, h) => { x.fillStyle = "#17707f"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(160,240,230,.25)"; x.lineWidth = 0.06; for (let k = 0; k < 14; k++) { x.beginPath(); for (let X = 0; X <= w; X += 0.3) { const Y = k * 1.6 + Math.sin(X * 0.9 + k * 2) * 0.35; X ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); } });
    lay(20, 21, reefT, -15, 0.012, 11.5);
    const embT = skin(10, 10, 30, (x, w, h) => { x.fillStyle = "#1b6f8f"; x.beginPath(); x.arc(5, 5, 5, 0, 7); x.fill(); x.strokeStyle = "#6fe3ff"; x.lineWidth = 0.12; [4.6, 3.6].forEach(r => { x.beginPath(); x.arc(5, 5, r, 0, 7); x.stroke(); });
      x.fillStyle = "#e8f6fb"; x.beginPath(); x.ellipse(5, 5, 2.3, 0.8, -0.2, 0, 7); x.fill(); x.beginPath(); x.moveTo(2.9, 4.8); x.quadraticCurveTo(2.2, 3.7, 2.5, 3.3); x.quadraticCurveTo(3, 4, 3.6, 4.3); x.fill(); x.fillStyle = "#0b4a63"; x.beginPath(); x.arc(6.9, 4.8, 0.1, 0, 7); x.fill();
      signText(x, "WELCOME", 5, 7.2, 4.4, 0.7, "#ffffff"); });
    const emb = new THREE.Mesh(new THREE.CircleGeometry(5, 40), new THREE.MeshLambertMaterial({ map: embT, transparent: true })); emb.rotation.x = -PI / 2; emb.position.set(0, 0.014, 20); flat(emb); R.add(emb);
    // ---- TRẦN tối + dải đèn xanh + trần nước có ánh sóng ----
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat(0x072a3b)); ceil.rotation.x = PI / 2; ceil.position.set(cx, Ht, cz); flat(ceil); g.add(ceil);
    for (let z = -28; z <= 28; z += 7) flat(lb(R, W - 6, 0.12, 0.5, LGT, 0, Ht - 0.1, z));
    const causT = skin(8, 8, 16, (x, w, h) => { x.fillStyle = "#4fc4e0"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 0.07; for (let k = 0; k < 14; k++) { x.beginPath(); for (let X = 0; X <= w; X += 0.25) { const Y = (k * 0.62 + Math.sin(X * 1.1 + k * 1.7) * 0.4 + Math.sin(X * 2.3 + k) * 0.15 + 8) % 8; X ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); } });
    causT.wrapS = causT.wrapT = THREE.RepeatWrapping; causT.repeat.set(2.5, 3);
    const causM = new THREE.MeshBasicMaterial({ map: causT, transparent: true, opacity: 0.55, depthWrite: false });
    const caus = new THREE.Mesh(new THREE.PlaneGeometry(28, 20), causM); caus.rotation.x = PI / 2; caus.position.set(0, 6.42, -12); caus.userData.flag = true; R.add(caus);   // mặt nước phía trên bể lớn (ánh sóng trôi)
    anim.push((t) => { causT.offset.set(t * 0.03, t * 0.05); });
    // ---- tranh biển (bể nền) ----
    const mural = skin(20, 6.5, 14, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5fd3ee"); gr.addColorStop(0.55, "#1590b8"); gr.addColorStop(1, "#073b63"); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = "rgba(255,255,255,.07)"; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(2 + i * 3.4, 0); x.lineTo(3.2 + i * 3.4, 0); x.lineTo(1 + i * 3.4 - 2, h); x.lineTo(-1 + i * 3.4 - 2, h); x.fill(); }
      x.fillStyle = "rgba(6,50,84,.55)"; x.beginPath(); x.ellipse(15, 2.6, 2.3, 0.6, 0.05, 0, 7); x.fill(); x.beginPath(); x.moveTo(12.9, 2.5); x.lineTo(12, 1.9); x.lineTo(12.2, 2.9); x.fill();   // bóng cá voi xa
      x.fillStyle = "rgba(6,40,70,.5)"; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(i * 2.4, h); x.lineTo(i * 2.4 + 0.5, h - 1.2 - (i % 3) * 0.5); x.lineTo(i * 2.4 + 1.1, h); x.fill(); }
      x.fillStyle = "rgba(255,255,255,.4)"; for (let i = 0; i < 24; i++) { x.beginPath(); x.arc((i * 3.17) % w, (i * 1.9) % h, 0.05 + (i % 3) * 0.03, 0, 7); x.fill(); } });
    const bm = new THREE.MeshBasicMaterial({ map: mural });
    const muralAt = (x, y, z, ry, w) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 6.5), bm); m.position.set(x, y, z); m.rotation.y = ry; flat(m); R.add(m); return m; };
    // ---- BỂ LỚN ĐƯỜNG HẦM (deep): x ±14, z −22…−2, cao 6,5; đường hầm kính ở giữa ----
    muralAt(13.97, 3.25, -12, -PI / 2, 20); muralAt(-13.97, 3.25, -12, PI / 2, 20); muralAt(8.65, 3.25, -21.97, 0, 10.7); muralAt(-8.65, 3.25, -21.97, 0, 10.7); muralAt(0, 5.15, -21.97, 0, 6.6).scale.y = 0.42;
    pane(20, 6.5, 14, 3.25, -12, PI / 2); pane(20, 6.5, -14, 3.25, -12, PI / 2); pane(10.8, 6.5, 8.6, 3.25, -2); pane(10.8, 6.5, -8.6, 3.25, -2); pane(6.4, 2.8, 0, 5.1, -2);
    B(28.6, 0.8, 20.6, 0x083042, 0, 6.9, -12); B(10.8, 0.5, 0.4, STEEL, 8.6, 0.25, -1.9); B(10.8, 0.5, 0.4, STEEL, -8.6, 0.25, -1.9); [[-14, -2], [14, -2], [-14, -22], [14, -22], [-3.3, -2], [3.3, -2]].forEach(([x, z]) => B(0.35, 6.5, 0.35, STEEL, x, 3.25, z));
    const sandM2 = skin(10.7, 20, 12, (x, w, h) => { x.fillStyle = "#cdb98a"; x.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { x.fillStyle = i % 2 ? "#b9a574" : "#dccb9d"; x.fillRect((i * 5.3) % w, (i * 3.1) % h, 0.08, 0.08); } });
    lay(10.7, 20, sandM2, 8.65, 0.3, -12); lay(10.7, 20, sandM2, -8.65, 0.3, -12);
    sol(8.65, -12, 5.4, 10.1); sol(-8.65, -12, 5.4, 10.1);
    // đường hầm kính: nửa ống + vòng sườn + sàn sáng
    const archG = new THREE.CylinderGeometry(3.2, 3.2, 20, 22, 1, true, PI / 2, PI); archG.rotateX(PI / 2);
    const arch = new THREE.Mesh(archG, mat(0x9fe6f5, { transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })); arch.scale.y = 1.15; arch.position.set(0, 0, -12); flat(arch); R.add(arch);
    for (let i = 0; i <= 5; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.09, 6, 22, PI), mat(STEEL)); rib.scale.y = 1.15; rib.position.set(0, 0, -2.3 - i * 3.9); R.add(rib); }
    [-3.15, 3.15].forEach(x => B(0.3, 0.3, 20, NAVY, x, 0.15, -12));
    const runT = skin(6, 20, 12, (x, w, h) => { x.fillStyle = "#103f57"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(111,227,255,.35)"; for (let Y = 0.5; Y < h; Y += 2) { x.fillRect(0.5, Y, 0.12, 0.8); x.fillRect(w - 0.62, Y, 0.12, 0.8); } x.fillStyle = "rgba(111,227,255,.18)"; x.fillRect(w / 2 - 0.05, 0, 0.1, h); });
    lay(6, 20, runT, 0, 0.025, -12);
    const sg1 = textPlate("UNDER THE SEA", 5, 0.7, "#08394f", "#bff0fb"); sg1.position.set(0, 5.1, -1.92); R.add(sg1);
    const sg2 = textPlate("THE DEEP", 4, 0.6, "#08394f", "#bff0fb"); sg2.position.set(0, 4.6, -22.1); sg2.rotation.y = PI; R.add(sg2);
    // trang trí đáy bể lớn: đá, san hô, rong lớn (đung đưa), bong bóng
    [[7, -5, 0.9], [11, -9, 0.7], [5.5, -15, 0.8], [12, -19, 1.1], [-6, -6, 0.8], [-12, -12, 1.0], [-5.5, -19, 0.9], [-10, -4, 0.6]].forEach(([x, z, s], i) => { const r = sph(i % 2 ? 0x6e7c86 : 0x5a6872, x, 0.35 + s * 0.2, z, s, s * 0.7, s * 0.9); r.rotation.y = i; });
    [[9, -7, 0xff6b9d], [6.5, -12, 0xffa94d], [11.5, -14, 0xb197fc], [-8, -8, 0xff8787], [-11, -17, 0xffd43b], [-6.5, -14, 0xf06595]].forEach(([x, z, c]) => { for (let k = 0; k < 5; k++) cone(c, x + Math.cos(k * 1.3) * 0.35, 0.6 + (k % 2) * 0.15, z + Math.sin(k * 1.3) * 0.35, 0.16, 0.9 + (k % 3) * 0.2, [Math.sin(k) * 0.3, 0, Math.cos(k) * 0.3]); sph(c, x, 0.4, z, 0.5, 0.25, 0.5); });
    const kel = [[5, -4], [12.5, -6], [7, -20], [-5.5, -9], [-12.5, -15], [-7, -21]].map(([x, z], i) => { const m = critter(R, kelp(), MV, 1.2 + (i % 3) * 0.25, x, 0.3, z); return m; });
    anim.push((t) => kel.forEach((m, i) => { m.rotation.z = Math.sin(t * 0.9 + i * 1.7) * 0.07; m.rotation.x = Math.cos(t * 0.7 + i) * 0.05; }));
    // thú của bể lớn
    const swim = (m, c, rx, rz, ay, sp, ph, dir, roll) => anim.push((t) => { const a = ph + t * sp * dir, dx = -rx * Math.sin(a) * dir, dz = rz * Math.cos(a) * dir; m.position.set(c[0] + rx * Math.cos(a), c[1] + Math.sin(a * 2 + ph) * ay, c[2] + rz * Math.sin(a)); m.rotation.y = Math.atan2(-dz, dx) + Math.sin(t * 3 + ph * 5) * 0.12; if (roll) m.rotation.x = Math.sin(t * 1.4 + ph) * roll; });
    swim(critter(R, shark(), MV, 0.85, 0, 0, 0), [0, 5.0, -12], 9, 8, 0.15, 0.2, 0, 1);
    swim(critter(R, shark(), MV, 0.7, 0, 0, 0), [0, 5.0, -12], 9.5, 8.5, 0.15, 0.2, 3.4, 1);
    swim(critter(R, shark(), MV, 0.8, 0, 0, 0), [8.6, 2.6, -13], 3.6, 7, 0.4, 0.28, 1.2, -1);
    swim(critter(R, whale(), MV, 0.5, 0, 0, 0), [-8.6, 3.1, -12], 3.4, 7.2, 0.3, 0.11, 0.5, 1);
    swim(critter(R, dolphin(), MV, 0.8, 0, 0, 0), [-8.6, 2.2, -12], 3.0, 6, 0.9, 0.3, 2.4, -1);
    swim(critter(R, dolphin(), MV, 0.7, 0, 0, 0), [-8.6, 2.0, -12], 3.2, 6.5, 0.9, 0.3, 4.1, -1);
    swim(critter(R, manta(), MV, 0.95, 0, 0, 0), [8.6, 4.4, -12], 3.6, 7.5, 0.3, 0.14, 2, 1, 0.12);
    swim(critter(R, manta(), MV, 0.8, 0, 0, 0), [0, 5.3, -12], 8, 7, 0.15, 0.13, 4.6, -1, 0.15);
    swim(critter(R, sunfish(), MV, 0.9, 0, 0, 0), [-8.6, 4.4, -12], 3.2, 6.6, 0.3, 0.09, 1, -1);
    swim(critter(R, sunfish(), MV, 0.7, 0, 0, 0), [8.6, 1.6, -12], 3.4, 7, 0.2, 0.07, 3.3, 1);
    swim(critter(R, squid(), MV, 0.8, 0, 0, 0), [8.6, 3.4, -12], 3.3, 6, 0.8, 0.36, 0.7, -1);
    swim(critter(R, squid(), MV, 0.7, 0, 0, 0), [-8.6, 4.8, -12], 3.4, 6.2, 0.9, 0.34, 2.7, 1);
    const octo = critter(R, octopus(), MV, 0.9, 6.8, 0.38, -4.6); octo.rotation.y = -0.6; anim.push((t) => { octo.position.y = 0.38 + Math.sin(t * 1.2) * 0.06; octo.rotation.y = -0.6 + Math.sin(t * 0.5) * 0.3; octo.scale.y = 0.9 + Math.sin(t * 2.2) * 0.05; });
    const eelM = critter(R, eel(), MV, 0.8, -6.5, 0.6, -4.5); anim.push((t) => { eelM.rotation.y = Math.sin(t * 1.5) * 0.25; eelM.position.x = -6.5 + Math.sin(t * 0.4) * 0.6; });
    const angM = critter(R, angler(), MV, 0.75, -6, 0.9, -21); swim(angM, [-6.5, 1.1, -20], 2.5, 1.2, 0.3, 0.25, 0, 1);
    [[0xd48ad9, 0xf7c6f2, 8.6, 3.8, -8, 1.1], [0x7ae0ff, 0xc9f4ff, -8.6, 3.6, -9, 1.0], [0xff9ecb, 0xffd6e8, -6, 2.2, -16, 0.9], [0x9bffd0, 0xd6ffe9, 10, 3.0, -17, 1.0], [0xd48ad9, 0xf7c6f2, 5.5, 4.6, -18, 0.8], [0x7ae0ff, 0xc9f4ff, -11, 4.2, -5, 0.9]].forEach(([c1, c2, x, y, z, s], i) => {
      const j = critter(R, jelly(c1, c2), MJ, s, x, y, z); anim.push((t) => { const k = Math.sin(t * 2 + i * 1.3); j.position.set(x + Math.sin(t * 0.3 + i) * 0.7, y + Math.sin(t * 0.5 + i * 2) * 0.5 + k * 0.1, z + Math.cos(t * 0.27 + i) * 0.9); j.scale.set(s * (1 - k * 0.07), s * (1 + k * 0.14), s * (1 - k * 0.07)); }); });
    // đàn cá + cột bong bóng
    const school = (n, cen, rx, rz, ay, sp, sc, cols, dir, ph0) => {
      const im = new THREE.InstancedMesh(fish(), MV, n); im.frustumCulled = false; im.userData.flag = true; const ph = [], rr = [], yo = [];
      for (let i = 0; i < n; i++) { ph.push((ph0 || 0) + ((i * 0.618) % 1) * 1.5 + (i % 3) * 0.05); rr.push(0.82 + ((i * 0.37) % 1) * 0.3); yo.push((((i * 0.53) % 1) - 0.5) * 1.6); const cc = cols[i % cols.length]; im.setColorAt(i, new THREE.Color(cc)); }
      R.add(im);
      anim.push((t) => { for (let i = 0; i < n; i++) { const a = ph[i] + t * sp * dir, ra = rr[i], dx = -rx * ra * Math.sin(a) * dir, dz = rz * ra * Math.cos(a) * dir;
        dummy.position.set(cen[0] + rx * ra * Math.cos(a), cen[1] + yo[i] + Math.sin(a * 3 + i) * ay, cen[2] + rz * ra * Math.sin(a)); dummy.rotation.set(0, Math.atan2(-dz, dx) + Math.sin(t * 8 + i * 2) * 0.15, 0); dummy.scale.setScalar(sc * (0.8 + (i % 5) * 0.1)); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); } im.instanceMatrix.needsUpdate = true; });
    };
    school(46, [8.6, 3.2, -12], 3.8, 7.6, 0.25, 0.26, 0.5, [0xdfe8ee, 0xc3d3de, 0xf1f5f8], 1, 0);
    school(30, [-8.6, 2.6, -12], 3.4, 7.2, 0.25, 0.32, 0.45, [0xffd43b, 0xffc107, 0xfff3a0], -1, 1);
    const bubbles = (x, z, h, n) => { const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.1, 6, 4), new THREE.MeshBasicMaterial({ color: 0xe6fbff, transparent: true, opacity: 0.55, depthWrite: false }), n); im.frustumCulled = false; im.userData.flag = true; R.add(im);
      anim.push((t) => { for (let i = 0; i < n; i++) { const f = (t * 0.22 + i / n) % 1; dummy.position.set(x + Math.sin(i * 7 + t * 0.8) * 0.18 * f * 2, 0.4 + f * h, z + Math.cos(i * 5) * 0.15); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(0.5 + ((i * 0.37) % 1) * 0.9 + f * 0.6); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); } im.instanceMatrix.needsUpdate = true; }); };
    bubbles(6.5, -16.5, 6, 18); bubbles(-6.8, -10.5, 6, 18);
    // hành lang hai bên bể lớn: bộ xương cá voi (đông), triển lãm rác nhựa (tây), biển thông tin, cổng tò vò
    const BONE = 0xe9e4d4, SK = 22;
    lc(R, 0.28, 0.2, 14, BONE, SK, 1.1, -13, 8).rotation.x = PI / 2;
    for (let i = 0; i < 9; i++) { const rb = new THREE.Mesh(new THREE.TorusGeometry(1.3 - Math.abs(i - 3.5) * 0.09, 0.07, 5, 14, PI), mat(BONE)); rb.position.set(SK, 1.0, -19 + i * 1.0); rb.rotation.set(0, 0, 0); R.add(rb); }
    sph(BONE, SK, 1.2, -6, 0.9, 0.55, 1.5).rotation.y = 0; B(1.7, 0.18, 0.5, BONE, SK, 0.55, -5.3);
    B(4.5, 0.45, 15, 0x083042, SK, 0.22, -13); sol(SK, -13, 2.3, 7.6);
    const sb = textPlate("BLUE WHALE SKELETON", 4, 0.5, "#08394f", "#bff0fb"); sb.position.set(SK - 0.3, 2.9, -4.2); R.add(sb);
    B(3.2, 0.9, 2, 0x083042, -22.8, 0.45, -13);   // triển lãm rác nhựa (tây): bàn kính + chai, túi, ống hút
    const glassTop = B(3.1, 0.9, 1.9, 0xbfe3f0, -22.8, 1.35, -13); glassTop.material = new THREE.MeshLambertMaterial({ color: 0xbfe3f0, transparent: true, opacity: 0.3, depthWrite: false });
    lc(R, 0.12, 0.12, 0.45, 0x74c0fc, -23.4, 1.1, -13.4, 10); lc(R, 0.12, 0.12, 0.45, 0x51cf66, -22.8, 1.1, -12.7, 10); B(0.55, 0.04, 0.4, 0xf1f3f5, -22.1, 0.95, -13.2).rotation.y = 0.5; B(0.5, 0.04, 0.35, 0xffd43b, -22.3, 0.96, -12.5).rotation.y = -0.4; lc(R, 0.02, 0.02, 0.5, 0xff6b6b, -23.1, 1.15, -12.6, 5).rotation.z = 0.6;
    sol(-22.8, -13, 1.7, 1.1);
    const pl = textPlate("KEEP THE OCEAN CLEAN!", 3.6, 0.5, "#2f9e44", "#ffffff"); pl.position.set(-24.9, 3.0, -13); pl.rotation.y = PI / 2; R.add(pl);
    [[-24.9, -6], [-24.9, -19], [24.9, -4], [24.9, -22]].forEach(([x, z]) => { const q = textPlate(x < 0 ? "Sea animals need clean water" : "Whales are mammals", 3.4, 0.5, "#08394f", "#bff0fb"); q.position.set(x, 3, z); q.rotation.y = x < 0 ? PI / 2 : -PI / 2; R.add(q); });
    // ---- BỂ DÀI SÁT TƯỜNG TÂY (reef): x −24,9…−18,5, z 2…22, cao 5 ----
    muralAt(-24.94, 2.5, 12, PI / 2, 20).scale.y = 0.77;
    pane(20, 5, -18.5, 2.5, 12, PI / 2); pane(6.4, 5, -21.7, 2.5, 2.0, 0); pane(6.4, 5, -21.7, 2.5, 22.0, 0);
    B(6.6, 0.7, 20.6, 0x083042, -21.7, 5.35, 12); B(0.35, 5, 0.35, STEEL, -18.5, 2.5, 2); B(0.35, 5, 0.35, STEEL, -18.5, 2.5, 22); B(0.5, 0.5, 20.4, STEEL, -18.4, 0.25, 12);
    lay(6.3, 20, sandM2, -21.7, 0.3, 12); sol(-21.75, 12, 3.3, 10.2);
    [[-22.5, 5], [-20.5, 9], [-23, 14], [-20, 18.5]].forEach(([x, z], i) => { const r = sph(0x6e7c86, x, 0.55, z, 0.9 + (i % 2) * 0.3, 0.6, 0.9); r.rotation.y = i; });
    [[-21, 4, 0xff6b9d], [-22.5, 7.5, 0xffa94d], [-20.8, 11.5, 0xb197fc], [-22.8, 16, 0xff8787], [-20.7, 20.2, 0xffd43b], [-23, 11, 0xf06595]].forEach(([x, z, c]) => { for (let k = 0; k < 5; k++) cone(c, x + Math.cos(k * 1.3) * 0.35, 0.7 + (k % 2) * 0.2, z + Math.sin(k * 1.3) * 0.35, 0.17, 1.0 + (k % 3) * 0.25, [Math.sin(k) * 0.3, 0, Math.cos(k) * 0.3]); sph(c, x, 0.5, z, 0.55, 0.3, 0.55); });
    // thợ lặn mô hình cho cá ăn
    { const dx = -22.2, dz = 6.6; B(0.5, 0.8, 0.35, 0x1c2b3a, dx, 1.0, dz); B(0.45, 0.2, 0.3, 0xffd43b, dx, 1.5, dz); sph(0xf2c9a0, dx, 1.75, dz, 0.2, 0.2, 0.2); sph(0x9fe6f5, dx + 0.05, 1.77, dz, 0.15, 0.13, 0.17); lc(R, 0.12, 0.12, 0.7, 0xffd43b, dx - 0.35, 1.2, dz, 8); [-0.1, 0.1].forEach(o => { B(0.18, 0.7, 0.2, 0x1c2b3a, dx, 0.5, dz + o); B(0.4, 0.06, 0.2, 0x1c2b3a, dx + 0.1, 0.12, dz + o); }); const arm = B(0.55, 0.15, 0.15, 0x1c2b3a, dx + 0.4, 1.3, dz + 0.1); arm.rotation.z = 0.3; B(0.2, 0.2, 0.2, 0xffd8a8, dx + 0.75, 1.4, dz + 0.1); }
    swim(critter(R, ray(), MV, 1.0, 0, 0, 0), [-21.7, 1.6, 12], 2.2, 7.5, 0.15, 0.17, 0, 1, 0.1);
    swim(critter(R, turtle(), MV, 0.95, 0, 0, 0), [-21.7, 3.2, 12], 2.4, 6.8, 0.2, 0.12, 2.2, -1, 0.05);
    swim(critter(R, puffer(), MV, 0.85, 0, 0, 0), [-21.7, 2.4, 11], 1.8, 3.5, 0.3, 0.25, 1, 1);
    swim(critter(R, fish(), MV, 0.7, 0, 0, 0), [-21.7, 1.1, 14], 2.2, 5, 0.2, 0.3, 0.3, -1);
    school(30, [-21.7, 3.0, 12], 2.4, 8.2, 0.3, 0.3, 0.42, [0xff922b, 0xffd43b, 0x4dabf7, 0xff6b9d, 0x51cf66], 1, 0);
    school(8, [-21.7, 3.8, 12], 2.2, 5.5, 0.2, 0.22, 0.62, [0xffe066, 0x74c0fc], -1, 2);   // cá thần tiên
    [[-22, 9.2, 0.4], [-23, 17, 0.3]].forEach(([x, z, s], i) => { const sh = critter(R, seahorse(), MV, 1.3, x, 1.4, z); anim.push((t) => { sh.position.y = 1.4 + Math.sin(t * 0.8 + i * 2) * 0.12; sh.rotation.y = Math.sin(t * 0.5 + i) * 0.5; }); });
    kel.push(critter(R, kelp(), MV, 1.3, -23.5, 0.3, 10), critter(R, kelp(), MV, 1.1, -22.8, 0.3, 19)); anim.push((t) => { for (let i = 6; i < 8; i++) kel[i].rotation.z = Math.sin(t * 0.9 + i * 1.7) * 0.07; });
    bubbles(-22.5, 6.9, 4.8, 14);
    // ---- HỒ SAN HÔ THẤP (reef) giữa vùng trái: x −14…−6, z 9…17 ----
    const PX = -10, PZ = 13;
    B(8, 0.9, 0.4, NAVY, PX, 0.45, PZ - 3.8); B(8, 0.9, 0.4, NAVY, PX, 0.45, PZ + 3.8); B(0.4, 0.9, 7.2, NAVY, PX - 3.8, 0.45, PZ); B(0.4, 0.9, 7.2, NAVY, PX + 3.8, 0.45, PZ);
    B(8.3, 0.1, 0.6, STEEL, PX, 0.95, PZ - 3.8); B(8.3, 0.1, 0.6, STEEL, PX, 0.95, PZ + 3.8); B(0.6, 0.1, 7.2, STEEL, PX - 3.8, 0.95, PZ); B(0.6, 0.1, 7.2, STEEL, PX + 3.8, 0.95, PZ);
    lay(7.6, 7.6, sandM2, PX, 0.1, PZ); const wat = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 7.6), mat(0x4fd1e8, { transparent: true, opacity: 0.5, depthWrite: false })); wat.rotation.x = -PI / 2; wat.position.set(PX, 0.86, PZ); flat(wat); R.add(wat); sol(PX, PZ, 4.2, 4.2);
    [[-12.2, 11.6, 0xff6b9d], [-8.3, 14.7, 0xffa94d], [-11.3, 15.2, 0xb197fc], [-7.6, 11.4, 0xff8787]].forEach(([x, z, c]) => { for (let k = 0; k < 5; k++) cone(c, x + Math.cos(k * 1.3) * 0.3, 0.45 + (k % 2) * 0.1, z + Math.sin(k * 1.3) * 0.3, 0.14, 0.7 + (k % 3) * 0.2, [Math.sin(k) * 0.3, 0, Math.cos(k) * 0.3]); sph(c, x, 0.3, z, 0.45, 0.2, 0.45); });
    { const ax = -10, az = 12.4; sph(0xb197fc, ax, 0.2, az, 0.45, 0.2, 0.45); for (let k = 0; k < 16; k++) { const a = k * 0.39; cone(k % 2 ? 0xf783ac : 0xff8787, ax + Math.cos(a) * 0.3, 0.45, az + Math.sin(a) * 0.3, 0.06, 0.5, [Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35]); } }   // hải quỳ
    [[-12.5, 14, 0xff922b], [-9, 11, 0xf76707], [-7.2, 14, 0xffa94d], [-11.5, 12.8, 0xff922b]].forEach(([x, z, c]) => { for (let k = 0; k < 5; k++) { const a = k * 1.2566; const b = B(0.45, 0.06, 0.12, c, x + Math.cos(a) * 0.22, 0.14, z + Math.sin(a) * 0.22); b.rotation.y = -a; } sph(c, x, 0.15, z, 0.1, 0.06, 0.1); });   // sao biển
    [[-8.5, 12.2], [-12.4, 13.6], [-9.4, 15.6]].forEach(([x, z]) => { sph(0x5b3a8c, x, 0.28, z, 0.2, 0.18, 0.2); for (let k = 0; k < 12; k++) { const y = 1 - (k + 0.5) / 6, r = Math.sqrt(Math.max(0, 1 - y * y)), a = k * 2.4; if (y > -0.2) cone(0x3a2466, x + Math.cos(a) * r * 0.25, 0.28 + y * 0.2, z + Math.sin(a) * r * 0.25, 0.025, 0.2, [Math.sin(a) * r * 1.3, 0, -Math.cos(a) * r * 1.3]); } });   // nhím biển
    school(3, [-10, 0.55, 12.4], 0.8, 0.8, 0.05, 0.9, 0.34, [0xff922b, 0xff922b, 0xff922b], 1, 0);   // cá hề quanh hải quỳ
    school(10, [-10, 0.6, 13], 2.2, 2.0, 0.08, 0.4, 0.3, [0x4dabf7, 0x74c0fc, 0x339af0], -1, 0);
    // ---- BỜ BIỂN (shore): hồ thuỷ triều, rong, cọ, góc băng ----
    const TX = 14, TZ = 13;
    B(9.6, 0.8, 0.4, 0x6e7c86, TX, 0.4, TZ - 3.2); B(9.6, 0.8, 0.4, 0x6e7c86, TX, 0.4, TZ + 3.2); B(0.4, 0.8, 6, 0x6e7c86, TX - 4.6, 0.4, TZ); B(0.4, 0.8, 6, 0x6e7c86, TX + 4.6, 0.4, TZ);
    B(10, 0.08, 0.7, 0x8a98a2, TX, 0.82, TZ - 3.2); B(10, 0.08, 0.7, 0x8a98a2, TX, 0.82, TZ + 3.2); B(0.7, 0.08, 6.4, 0x8a98a2, TX - 4.6, 0.82, TZ); B(0.7, 0.08, 6.4, 0x8a98a2, TX + 4.6, 0.82, TZ);
    lay(8.8, 6, sandM2, TX, 0.1, TZ); const wat2 = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 6), mat(0x6fdcf0, { transparent: true, opacity: 0.45, depthWrite: false })); wat2.rotation.x = -PI / 2; wat2.position.set(TX, 0.7, TZ); flat(wat2); R.add(wat2); sol(TX, TZ, 5, 3.4);
    [[11, 11.5], [17, 14.6], [13.5, 14.8], [16.5, 11.6]].forEach(([x, z], i) => { sph(0x7d8b94, x, 0.25, z, 0.5 + (i % 2) * 0.2, 0.3, 0.45).rotation.y = i; });
    [[11, 11.3, 0xf76707], [14, 11.6, 0xe8590c], [17.5, 11.4, 0xf08c00]].forEach(([x, z, c]) => { sph(c, x, 0.3, z, 0.1); });
    [[11, 14.6], [14, 14.8], [17, 14.5]].forEach(([x, z], i) => { sph(i % 2 ? 0xf1e3c8 : 0xe9bda8, x, 0.17, z, 0.25, 0.12, 0.2); sph(i % 2 ? 0xe5d3ad : 0xd9a58a, x, 0.2, z, 0.2, 0.08, 0.16); });   // sò, hàu
    const crabs = [[11, 12.4], [15.2, 12.6], [13, 14]].map(([x, z], i) => critter(R, crab(), MV, 0.5, x, 0.2, z));
    anim.push((t) => crabs.forEach((m, i) => { const bx = [11.2, 15.4, 13][i], bz = [12.6, 12.4, 13.9][i]; m.position.set(bx + Math.sin(t * 0.5 + i * 2) * 1.2, 0.22, bz + Math.sin(t * 0.37 + i) * 0.35); m.rotation.y = 0.0 + (Math.cos(t * 0.5 + i * 2) > 0 ? PI / 2 : -PI / 2) * 0 + PI / 2; }));   // cua đi ngang
    school(8, [TX, 0.4, TZ], 3.2, 1.6, 0.05, 0.5, 0.25, [0xffd8a8, 0xffc9a1, 0xffe3c2], 1, 0);   // tôm
    [[7.5, 18.3], [8.8, 19], [10, 18.5]].forEach(([x, z], i) => { const k = critter(R, kelp(), MV, 0.42 + i * 0.06, x, 0.0, z); anim.push((t) => { k.rotation.z = Math.sin(t * 1.1 + i * 2) * 0.12; k.rotation.x = Math.sin(t * 0.8 + i) * 0.09; }); });   // rong biển đung đưa
    // cọ + dù + phao cứu sinh
    [[23.3, 17.3, 0.2], [6.7, 3.6, -0.2]].forEach(([x, z, lean]) => { for (let i = 0; i < 6; i++) { const t0 = new THREE.Mesh(new THREE.CylinderGeometry(0.2 - i * 0.015, 0.23 - i * 0.015, 0.8, 8), mat(0x8a6a44)); t0.position.set(x + lean * i * 0.14, 0.4 + i * 0.75, z); t0.rotation.z = -lean * 0.35; R.add(t0); }
      for (let k = 0; k < 7; k++) { const a = k * 0.9, f = new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 5), mat(k % 2 ? 0x2f9e44 : 0x37b24d)); f.position.set(x + lean * 0.8 + Math.cos(a) * 0.9, 4.5, z + Math.sin(a) * 0.9); f.rotation.set(Math.sin(a) * 1.15, 0, -Math.cos(a) * 1.15); R.add(f); } sol(x, z, 0.4, 0.4); });
    lc(R, 0.05, 0.05, 2.6, 0xf1f3f5, 20.6, 1.3, 21.2, 6); { const um = new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.7, 12), mat(0xff6b6b)); um.position.set(20.6, 2.8, 21.2); R.add(um); const um2 = new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.7, 6, 1, false, 0, 1.05), mat(0xffffff)); um2.position.set(20.6, 2.81, 21.2); R.add(um2); } sol(20.6, 21.2, 0.3, 0.3);
    B(1.4, 0.35, 1.4, 0x74c0fc, 22.6, 0.18, 21.6).rotation.y = 0.4;
    // góc băng cực: chim cánh cụt + hải cẩu
    B(5.4, 0.45, 7.2, 0xdff3fa, 22.15, 0.22, 5.5); B(5.4, 0.9, 0.12, 0x9fe6f5, 22.15, 0.9, 9.1); B(0.12, 0.9, 7.2, 0x9fe6f5, 19.5, 0.9, 5.5); pane(7.2, 1.2, 19.5, 1.05, 5.5, PI / 2); pane(5.4, 1.2, 22.15, 1.05, 9.1, 0);
    [[21, 3.6, 0.9], [23.4, 3.2, 0.7], [22, 2.8, 0.6]].forEach(([x, z, s]) => { const ic = sph(0xcfeaf5, x, 0.5, z, s, s * 0.7, s); ic.rotation.y = x; }); sol(22.15, 5.5, 2.7, 3.6);
    const pools = new THREE.Mesh(new THREE.CircleGeometry(1.5, 20), mat(0x74d4ee, { side: THREE.DoubleSide })); pools.rotation.x = -PI / 2; pools.position.set(21.5, 0.47, 7.7); flat(pools); R.add(pools);
    const pens = [[20.6, 4.5, 0], [22.6, 5.6, 0.8], [21.2, 6.2, -0.4]].map(([x, z, r], i) => { const m = critter(R, penguin(), MV, 0.95, x, 0.45, z); m.rotation.y = r; return m; });
    anim.push((t) => pens.forEach((m, i) => { m.rotation.z = Math.sin(t * 3 + i * 2) * 0.07 * (i === 1 ? 1 : 0.5); m.position.y = 0.45 + Math.abs(Math.sin(t * 3 + i * 2)) * (i === 1 ? 0.04 : 0.015); m.rotation.y = [0, 0.8, -0.4][i] + Math.sin(t * 0.4 + i) * 0.3; }));
    const sealM = critter(R, seal(), MV, 0.9, 23.2, 0.45, 7.6); sealM.rotation.y = PI + 0.4; anim.push((t) => { sealM.rotation.z = Math.sin(t * 0.9) * 0.03; sealM.position.y = 0.45 + Math.sin(t * 0.9) * 0.015; });
    const gulls = [0, 1].map(i => critter(R, gull(), MV, 1.1, 0, 0, 0)); anim.push((t) => gulls.forEach((m, i) => { const a = t * 0.35 + i * PI; m.position.set(15.5 + Math.cos(a) * 6.5, 6.3 + Math.sin(t * 0.9 + i) * 0.25, 9.5 + Math.sin(a) * 6.5); m.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a)); m.rotation.x = 0.25; }));
    // ---- SẢNH: quầy vé, ghế, cá voi xanh treo trần ----
    B(4.2, 1.1, 1.1, NAVY, 16, 0.55, 28.2); B(4.4, 0.1, 1.3, TEAL, 16, 1.15, 28.2); sol(16, 28.2, 2.2, 0.65);
    const tk = textPlate("TICKETS", 2.6, 0.45, "#08394f", "#bff0fb"); tk.position.set(16, 2.4, 28.9); R.add(tk); B(0.1, 1.4, 0.1, STEEL, 16, 1.5, 28.7);
    [[-9, 28.4], [9, 28.4], [-18, 29], [-14, 29]].forEach(([x, z], i) => { B(2.4, 0.12, 0.7, 0x2b8fa8, x, 0.5, z); B(0.1, 0.5, 0.6, STEEL, x - 1.0, 0.25, z); B(0.1, 0.5, 0.6, STEEL, x + 1.0, 0.25, z); B(2.4, 0.5, 0.1, 0x2b8fa8, x, 0.85, z + 0.3); sol(x, z, 1.25, 0.4); });
    [[-23, 24], [-23, 30], [23, 30], [4.5, 22.5]].forEach(([x, z]) => { C(0.38, 0.3, 0.6, NAVY, x, 0.3, z, 12); sph(0x2f9e44, x, 0.95, z, 0.55, 0.5, 0.55); sph(0x37b24d, x + 0.15, 1.35, z, 0.35); sol(x, z, 0.4, 0.4); });
    const hang = new THREE.Group(); hang.position.set(0, Ht, 17); R.add(hang);
    const hw = critter(hang, whale(), MV, 1.2, 0, -3.4, 0); [[-1.5, 0.5], [1.8, -0.5], [-3.4, 0.2]].forEach(([x, z]) => { const w = new THREE.Mesh(CYL, mat(0x9aa8b6)); w.scale.set(0.03, 2.6, 0.03); w.position.set(x * 1.2, -1.5, z); w.userData.flag = true; hang.add(w); });
    anim.push((t) => { hang.rotation.y = Math.sin(t * 0.18) * 0.35; hang.rotation.z = Math.sin(t * 0.3) * 0.03; hw.rotation.z = Math.sin(t * 0.6) * 0.04; });
    // ---- SAU: bể chạm (2), bể sóng, 3 bảng khoa học ----
    const touch = (x) => { B(10, 0.9, 0.4, TEAL, x, 0.45, -29.3); B(10, 0.9, 0.4, TEAL, x, 0.45, -25.7); B(0.4, 0.9, 3.2, TEAL, x - 4.8, 0.45, -27.5); B(0.4, 0.9, 3.2, TEAL, x + 4.8, 0.45, -27.5); B(10.4, 0.1, 0.7, STEEL, x, 0.95, -29.3); B(10.4, 0.1, 0.7, STEEL, x, 0.95, -25.7);
      lay(9.2, 2.8, sandM2, x, 0.1, -27.5); const w = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 2.8), mat(0x6fdcf0, { transparent: true, opacity: 0.45, depthWrite: false })); w.rotation.x = -PI / 2; w.position.set(x, 0.8, -27.5); flat(w); R.add(w); sol(x, -27.5, 5.2, 1.7);
      for (let i = 0; i < 4; i++) { const a = i * 1.57 + x; const c = [0xff922b, 0xf76707, 0xe64980, 0xffa94d][i]; for (let k = 0; k < 5; k++) { const b = B(0.4, 0.05, 0.11, c, x - 3.6 + i * 2.4 + Math.cos(k * 1.2566) * 0.2, 0.13, -27.5 + (i % 2 ? 0.5 : -0.4) + Math.sin(k * 1.2566) * 0.2); b.rotation.y = -k * 1.2566; } }
      sph(0x5b3a8c, x - 1, 0.25, -27.2, 0.2, 0.18, 0.2); sph(0x5b3a8c, x + 2.2, 0.25, -27.8, 0.2, 0.18, 0.2); sph(0x7d8b94, x + 3.4, 0.3, -27, 0.5, 0.3, 0.4); sph(0x7d8b94, x - 3.6, 0.3, -27.7, 0.45, 0.3, 0.4); };
    touch(-14); touch(14);
    school(10, [-14, 0.45, -27.5], 3.6, 0.9, 0.05, 0.5, 0.3, [0x4dabf7, 0xffd43b, 0xff922b], 1, 0);
    // bể sóng giữa
    B(6.4, 0.9, 1.8, NAVY, 0, 0.45, -26.5); B(5.6, 0.3, 0.1, 0x9fe6f5, 0, 1.0, -25.55); sol(0, -26.5, 3.3, 1.0);
    const wvG = new THREE.PlaneGeometry(5.8, 1.5, 24, 1), wv = new THREE.Mesh(wvG, mat(0x3bc9e0, { transparent: true, opacity: 0.8 })); wv.rotation.x = -PI / 2; wv.position.set(0, 1.0, -26.5); wv.userData.flag = true; R.add(wv);
    anim.push((t) => { const p = wvG.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 1.5 - t * 2.2) * 0.12 + Math.sin(p.getX(i) * 0.7 - t) * 0.08); p.needsUpdate = true; });
    const buoy = new THREE.Mesh(SPH, mat(0xff6b6b)); buoy.scale.setScalar(0.18); buoy.userData.flag = true; R.add(buoy); anim.push((t) => { buoy.position.set(Math.sin(t * 0.5) * 2, 1.1 + Math.sin(-t * 2.2 + 3) * 0.1, -26.5); });
    const wt = textPlate("WAVE · TIDE", 2.4, 0.4, "#08394f", "#bff0fb"); wt.position.set(0, 1.9, -25.6); R.add(wt);
    const bd = (X, title, draw) => { const t = skin(4.6, 3.4, 44, (x, w, h) => { x.fillStyle = "#0a3248"; x.fillRect(0, 0, w, h); x.fillStyle = "#1ca7bf"; x.fillRect(0, 0, w, 0.5); signText(x, title, w / 2, 0.27, 4.2, 0.36, "#ffffff"); draw(x, w, h); x.strokeStyle = "#6fe3ff"; x.lineWidth = 0.06; x.strokeRect(0.04, 0.04, w - 0.08, h - 0.08); });
      face(R, t, 4.6, 3.4, X, 3.1, -31.9); B(5, 0.25, 0.4, NAVY, X, 1.3, -31.7); };
    bd(-8, "FISH BODY", (x, w, h) => { x.fillStyle = "#ffd43b"; x.beginPath(); x.ellipse(2.2, 1.9, 1.5, 0.62, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(3.6, 1.9); x.lineTo(4.4, 1.3); x.lineTo(4.4, 2.5); x.fill(); x.fillStyle = "#ff922b"; x.beginPath(); x.moveTo(1.9, 1.35); x.lineTo(2.5, 0.85); x.lineTo(2.9, 1.4); x.fill(); x.fillStyle = "#111"; x.beginPath(); x.arc(1.1, 1.75, 0.09, 0, 7); x.fill();
      x.strokeStyle = "#e03131"; x.lineWidth = 0.06; x.beginPath(); x.arc(1.55, 2.0, 0.3, -1, 1); x.stroke(); x.fillStyle = "#fff"; x.font = "bold 0.26px system-ui"; x.textAlign = "center"; x.fillText("gills", 0.9, 3.0); x.fillText("fin", 2.4, 0.8); x.fillText("scales", 2.5, 3.1); x.fillText("tail", 4.0, 1.1); x.strokeStyle = "#fff"; x.lineWidth = 0.025; x.beginPath(); x.moveTo(1.1, 2.85); x.lineTo(1.5, 2.2); x.moveTo(2.5, 2.9); x.lineTo(2.4, 2.4); x.stroke(); });
    bd(0, "THE OCEAN", (x, w, h) => { const gr = x.createLinearGradient(0, 0.5, 0, h); gr.addColorStop(0, "#7fe0f5"); gr.addColorStop(0.5, "#1b78a8"); gr.addColorStop(1, "#06223a"); x.fillStyle = gr; x.fillRect(0.2, 0.7, 2.6, h - 0.9); x.fillStyle = "#fff"; x.font = "bold 0.25px system-ui"; x.textAlign = "left"; x.fillText("sunlight", 0.3, 1.2); x.fillText("twilight", 0.3, 2.1); x.fillText("dark", 0.3, 3.0);
      x.textAlign = "center"; x.fillText("ocean", 3.7, 1.2); x.fillStyle = "#b2f2bb"; for (let i = 0; i < 26; i++) { x.beginPath(); x.arc(3.1 + (i * 0.37) % 1.4, 1.7 + (i * 0.21) % 1.0, 0.04 + (i % 3) * 0.015, 0, 7); x.fill(); } x.fillStyle = "#fff"; x.fillText("plankton", 3.7, 3.0); });
    bd(8, "A SCHOOL OF FISH", (x, w, h) => { const f = (X, Y, s, c) => { x.fillStyle = c; x.beginPath(); x.ellipse(X, Y, 0.34 * s, 0.17 * s, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(X - 0.3 * s, Y); x.lineTo(X - 0.55 * s, Y - 0.17 * s); x.lineTo(X - 0.55 * s, Y + 0.17 * s); x.fill(); };
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) f(0.9 + c * 0.7 + (r % 2) * 0.2, 1.1 + r * 0.55, 0.9, ["#74c0fc", "#a5d8ff", "#4dabf7"][(r + c) % 3]); x.fillStyle = "#fff"; x.font = "bold 0.26px system-ui"; x.textAlign = "center"; x.fillText("school", 1.9, 3.2); x.fillStyle = "#ffe066"; for (let i = 0; i < 18; i++) { x.beginPath(); x.ellipse(3.6 + (i % 5) * 0.2, 1.2 + Math.floor(i / 5) * 0.25, 0.1, 0.07, 0, 0, 7); x.fill(); } x.fillStyle = "#fff"; x.fillText("scales", 3.9, 3.2); });
    // cổng cuối bể lớn + đèn viền lối đi
    [-1, 1].forEach(s => { const lk = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 16), LGT); lk.rotation.x = -PI / 2; lk.position.set(s * 2, 0.03, 20); flat(lk); R.add(lk); });
    // cửa sổ tròn trên tường (sảnh + hành lang)
    const phT = skin(2, 2, 40, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7fe0f5"); gr.addColorStop(1, "#0a4a77"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(6,50,84,.6)"; x.beginPath(); x.ellipse(1.1, 1.2, 0.55, 0.2, 0.1, 0, 7); x.fill(); x.beginPath(); x.moveTo(0.6, 1.2); x.lineTo(0.35, 1.0); x.lineTo(0.38, 1.4); x.fill(); x.fillStyle = "rgba(255,255,255,.5)"; for (let i = 0; i < 7; i++) { x.beginPath(); x.arc((i * 0.67) % 2, (i * 0.9) % 2, 0.05, 0, 7); x.fill(); } });
    const phM = new THREE.MeshBasicMaterial({ map: phT });
    [[-24.93, 26, PI / 2], [-24.93, 22, PI / 2], [24.93, 26, -PI / 2], [24.93, 22, -PI / 2], [-24.93, -3, PI / 2], [24.93, -9, -PI / 2], [24.93, -16, -PI / 2], [-24.93, -22, PI / 2]].forEach(([x, z, ry]) => { const d = new THREE.Mesh(new THREE.CircleGeometry(0.8, 20), phM); d.position.set(x, 3.4, z); d.rotation.y = ry; flat(d); R.add(d); const rm = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.1, 6, 20), mat(STEEL)); rm.position.set(x - Math.sign(x) * 0.03, 3.4, z); rm.rotation.y = ry; R.add(rm); });
    // ---- CHỖ BÀY TỪ VỰNG ----
    const sy = 1.9;
    P.anchors = {
      reef: [[-12, 1.4, 11, -12, 7.6], [-8.3, 1.4, 11, -8.3, 7.6], [-10, 1.6, 12.4, -10, 7.6], [-7.2, 1.4, 14.7, -4.7, 14.7], [-11.3, 1.4, 15.2, -11.3, 18.4],
        [-18.6, 1.6, 8, -16.7, 8], [-18.6, 3.0, 11.5, -16.7, 11.5], [-18.6, 2.1, 15.5, -16.7, 15.5], [-18.6, 3.6, 4.2, -16.7, 4.2], [-18.6, 2.4, 19.5, -16.7, 19.5], [-18.6, 1.2, 13.4, -16.7, 13.4]],
      deep: [[0, 4.5, -6, 0, -6], [-3.15, 2.8, -8, -1.3, -8], [3.15, 1.0, -4, 1.3, -4], [-3.15, 3.2, -13, -1.3, -13], [3.15, 2.6, -8, 1.3, -8], [3.15, 2.0, -21.5, 1.3, -21.5], [3.15, 2.6, -13, 1.3, -13],
        [0, 4.5, -15.5, 0, -15.5], [-3.15, 0.9, -4, -1.3, -4], [0, 3.2, -10.5, 0, -10.5], [3.15, 2.0, -18, 1.3, -18], [-3.15, 1.8, -18, -1.3, -18], [-3.15, 1.4, -21.5, -1.3, -21.5]],
      shore: [[11, 1.2, 11.5, 11, 8.8], [14, 1.2, 11.5, 14, 8.8], [17, 1.2, 11.5, 17, 8.8], [9, 1.7, 18.3, 9, 20.8], [20.6, 1.7, 4.5, 17.8, 4.5], [23.2, 1.5, 7.6, 17.8, 7.6], [15.5, 5.0, 14, 15.5, 20.2],
        [11, 1.2, 14.6, 11, 17.2], [14, 1.2, 14.8, 14, 17.2], [17, 1.2, 14.5, 17, 17.2]],
      touch: [[-9.4, 3.0, -31.6, -9.4, -29.4], [-6.6, 3.0, -31.6, -6.6, -29.4], [-1.4, 3.0, -31.6, -1.4, -29.4], [1.4, 3.0, -31.6, 1.4, -29.4], [6.6, 3.0, -31.6, 6.6, -29.4], [9.4, 3.0, -31.6, 9.4, -29.4],
        [-1.6, 1.7, -26.5, -1.6, -24.3], [1.6, 1.7, -26.5, 1.6, -24.3], [-17, 1.4, -27.5, -17, -24.3], [-11, 1.4, -27.5, -11, -24.3], [14, 1.4, -27.5, 14, -24.3]]
    };
    Object.keys(P.anchors).forEach(k => P.anchors[k] = P.anchors[k].map(([x, y, z, sx, sz]) => [cx + x, y, cz + z, cx + sx, cz + sz]));   // chỗ bày dùng toạ độ tuyệt đối
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    A = { P, anim };
  }
  TICKS.push((dt, t) => { if (!A || typeof room === "undefined" || !room || room.P !== A.P) return; for (let i = 0; i < A.anim.length; i++) A.anim[i](t, dt); });
  function wall(len, h) {   // tường xanh biển đậm + tia sáng + chân tường sóng
    const t = skin(8, h, 20, (x, w, hh) => { const gr = x.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, "#0a3a52"); gr.addColorStop(1, "#0d5470"); x.fillStyle = gr; x.fillRect(0, 0, w, hh);
      x.strokeStyle = "rgba(111,227,255,.14)"; x.lineWidth = 0.05; for (let k = 0; k < 8; k++) { x.beginPath(); for (let X = 0; X <= w; X += 0.2) { const Y = 1 + k * 1.3 + Math.sin(X * 0.8 + k) * 0.25; X ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
      x.fillStyle = "#08394f"; x.fillRect(0, hh - 1, w, 1); x.fillStyle = "#4dd0e1"; x.fillRect(0, hh - 1.05, w, 0.06); });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(len / 8, 1); return new THREE.MeshLambertMaterial({ map: t });
  }
  return { furnish, wall };
})();
INTERIORS["aquariumhall"] = { furnish: AQUA_HALL.furnish, wall: AQUA_HALL.wall };
