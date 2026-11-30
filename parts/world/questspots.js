/* EnglishVerse – ĐIỂM NHIỆM VỤ NGOÀI TRỜI (01/12): nơi nhỏ trong thiết kế nhiệm vụ danh nhân (docs/bible/quests.js) chưa có nhà riêng.
   - MỎ CŨ ở Sunset Canyon (E): cửa hầm gỗ, đường ray, 2 xe goòng: QUẶNG (Marie Curie) và THAN (George Stephenson). Người thợ mỏ: Rocco.
   - TRẠI BÒ SỮA ở Maple Highlands (NE): chuồng gỗ, bò, can sữa, rơm + GIẾNG LÀNG (nước ao – Leeuwenhoek). Bác nông dân: Grandpa Hai (sữa – Pasteur).
   - NHẠC CÔNG QUẢNG TRƯỜNG cạnh đài phun nước: giá nhạc (bản nhạc – Ada Lovelace). Nhạc công: Lena.
   Toạ độ chỗ nhặt dùng trong quests.js (QSPOTS bên dưới). NPC ở lessons.js. Dựng 1 lần trước bakeWorld (gọi từ index.html). */
const QSPOTS = {
  mine: { x: 192, z: -14 },        // tâm khu mỏ (Sunset Canyon)
  ore: { x: 188.4, z: -8.2 },     // chỗ đứng nhặt quặng
  coal: { x: 195.6, z: -8.2 },    // chỗ đứng nhặt than
  farm: { x: 184, z: -170 },      // tâm trại bò (Maple Highlands)
  well: { x: 177.2, z: -163.2 },  // chỗ đứng cạnh giếng
  music: { x: -5.2, z: 20.2 }     // giá nhạc cạnh đài phun nước
};
function buildQuestSpots() {
  const add = (m) => { scene.add(m); return m; };
  const B = (w, h, d, c, x, y, z, ry) => { const m = box(w, h, d, c, x, y, z); if (ry) m.rotation.y = ry; return m; };
  const C = (rt, rb, h, c, x, y, z, seg) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 12), mat(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return add(m); };
  const rock = (r, c, x, y, z, sy) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r), mat(c)); m.position.set(x, y, z); m.scale.y = sy || 1; m.rotation.set(x * 0.3, z * 0.7, 0); m.castShadow = m.receiveShadow = true; return add(m); };
  // ---- MỎ CŨ (Sunset Canyon): đồi đá đỏ + cửa hầm khung gỗ quay về phía nam (đường mòn), ray + 2 xe goòng ----
  { const { x: X, z: Z } = QSPOTS.mine, RED = 0xb5653a, WOOD = 0x6b4426;
    [[0, 4.6, 4.2, 0.75], [-4.2, 5.2, 3.2, 0.6], [4.4, 5.4, 3.4, 0.62], [0, 7.5, 3.6, 0.5]].forEach(([dx, dz, r, sy], i) => rock(r, i % 2 ? RED : 0xa35a33, X + dx, r * sy * 0.6, Z - dz + 2.1, sy));
    solid(X, Z - 3.4, 7.5, 3.6);
    const hole = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3), new THREE.MeshBasicMaterial({ color: 0x120a05 })); hole.position.set(X, 1.5, Z + 1.95); add(hole);
    B(0.35, 3.4, 0.35, WOOD, X - 1.5, 1.7, Z + 2); B(0.35, 3.4, 0.35, WOOD, X + 1.5, 1.7, Z + 2); B(3.6, 0.4, 0.45, WOOD, X, 3.4, Z + 2);
    const sign = textPlate("OLD MINE", 2.4, 0.55, "#6b4426", "#ffe8a3"); sign.position.set(X, 4, Z + 2.25); add(sign);
    for (let k = 0; k < 8; k++) B(1.6, 0.08, 0.22, 0x5a3a20, X, 0.04, Z + 2.2 + k * 0.8);   // tà vẹt
    [-0.55, 0.55].forEach(dx => B(0.08, 0.1, 6.6, 0x868e96, X + dx, 0.12, Z + 5));   // ray
    const cart = (cx, cz, load, glow) => { B(1.5, 0.8, 1.1, 0x5c5f66, cx, 0.75, cz); [-0.5, 0.5].forEach(dx => [-0.45, 0.45].forEach(dz => { const w = C(0.2, 0.2, 0.1, 0x343a40, cx + dx, 0.3, cz + dz, 10); w.rotation.x = Math.PI / 2; }));
      for (let i = 0; i < 6; i++) { const r = rock(0.22 + (i % 3) * 0.05, load, cx - 0.45 + (i % 3) * 0.45, 1.2 + (i > 2 ? 0.12 : 0), cz - 0.25 + (i > 2 ? 0.4 : 0)); if (glow) r.material = new THREE.MeshLambertMaterial({ color: load, emissive: glow, emissiveIntensity: 0.6 }); }
      solid(cx, cz, 0.8, 0.6); };
    cart(X - 3.6, Z + 4, 0x7a8b6f, 0x2b8a3e);   // quặng (có chút ánh xanh – pitchblende, Marie Curie)
    cart(X + 3.6, Z + 4, 0x222222);             // than (George Stephenson)
    const lamp = C(0.12, 0.16, 0.35, 0x343a40, X + 1.5, 3.75, Z + 2.3, 8); const fl = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd98a })); fl.position.set(X + 1.5, 3.55, Z + 2.3); add(fl);
    [[-5.8, 2.6], [5.8, 2.4]].forEach(([dx, dz]) => { B(0.9, 0.6, 0.9, 0x8b5a2b, X + dx, 0.3, Z + dz); solid(X + dx, Z + dz, 0.5, 0.5); });   // thùng gỗ
    const pk = B(0.06, 1.1, 0.06, WOOD, X - 5.8, 0.95, Z + 3.4); pk.rotation.z = 0.5; B(0.5, 0.08, 0.08, 0x868e96, X - 5.55, 1.45, Z + 3.4);   // cuốc chim
  }
  // ---- TRẠI BÒ SỮA + GIẾNG LÀNG (Maple Highlands) ----
  { const { x: X, z: Z } = QSPOTS.farm, RED = 0xa63d2a, WOOD = 0x8d5a2b;
    B(7, 3.4, 5, RED, X + 3, 1.7, Z - 2); const roof = gableRoof(scene, 7.6, 5.6, 2, 0x5a3a20, X + 3, 3.4, Z - 2); roof.castShadow = true;
    const bd = skin(7, 3.4, 20, (x, w, h) => { x.fillStyle = "#a63d2a"; x.fillRect(0, 0, w, h); x.fillStyle = "#f8f0e3"; x.fillRect(w / 2 - 1.2, h - 2.6, 2.4, 2.6); x.fillStyle = "#7a2a1c"; x.fillRect(w / 2 - 1.05, h - 2.45, 2.1, 2.45); x.strokeStyle = "#f8f0e3"; x.lineWidth = 0.12; x.beginPath(); x.moveTo(w / 2 - 1.05, h - 2.45); x.lineTo(w / 2 + 1.05, h); x.moveTo(w / 2 + 1.05, h - 2.45); x.lineTo(w / 2 - 1.05, h); x.stroke();
      x.fillStyle = "#f8f0e3"; x.fillRect(0.5, 0.6, 1.4, 1); x.fillRect(w - 1.9, 0.6, 1.4, 1); });
    const bf = new THREE.Mesh(new THREE.PlaneGeometry(7, 3.4), new THREE.MeshLambertMaterial({ map: bd })); bf.position.set(X + 3, 1.7, Z + 0.52); add(bf);
    solid(X + 3, Z - 2, 3.6, 2.6);
    const fence = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 1.6), a = Math.atan2(x1 - x0, z1 - z0);
      for (let i = 0; i <= n; i++) B(0.12, 1, 0.12, WOOD, x0 + (x1 - x0) * i / n, 0.5, z0 + (z1 - z0) * i / n);
      [0.4, 0.8].forEach(y => B(0.06, 0.1, L, WOOD, (x0 + x1) / 2, y, (z0 + z1) / 2, a)); solid((x0 + x1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0) / 2 + 0.1, Math.abs(z1 - z0) / 2 + 0.1); };
    fence(X - 1, Z + 1.5, X - 1, Z + 7); fence(X - 1, Z + 7, X + 7, Z + 7); fence(X + 7, Z + 1.5, X + 7, Z + 7);
    const cow = (cx, cz, ry) => { const g = new THREE.Group(); g.position.set(cx, 0, cz); g.rotation.y = ry; scene.add(g);
      lb(g, 0.9, 0.8, 1.7, 0xf8f9fa, 0, 1.05, 0); lb(g, 0.6, 0.55, 0.6, 0xf8f9fa, 0, 1.35, 1.05); lb(g, 0.5, 0.3, 0.2, 0xf4a6a6, 0, 1.2, 1.38);
      [[0.25, 0.3], [-0.2, -0.4], [0.1, -0.7]].forEach(([dx, dz]) => lb(g, 0.46, 0.4, 0.5, 0x212529, dx * 1.6, 1.12, dz));
      [[-0.3, 0.6], [0.3, 0.6], [-0.3, -0.6], [0.3, -0.6]].forEach(([dx, dz]) => lb(g, 0.18, 0.7, 0.18, 0xf8f9fa, dx, 0.35, dz)); solid(cx, cz, 0.7, 0.9); };
    cow(X + 1.5, Z + 4.5, 0.6); cow(X + 4.8, Z + 4, -0.9);
    [[X + 8.2, Z + 0.5], [X + 8.9, Z + 1.6]].forEach(([x, z]) => { C(0.4, 0.4, 1.1, 0xe0b862, x, 0.55, z, 14).rotation.z = Math.PI / 2; solid(x, z, 0.6, 0.45); });   // bó rơm
    [[X - 0.2, Z + 0.3], [X + 0.4, Z + 0.1]].forEach(([x, z]) => { C(0.22, 0.25, 0.6, 0xced4da, x, 0.3, z, 12); C(0.12, 0.12, 0.12, 0xced4da, x, 0.66, z, 10); });   // can sữa
    solid(X + 0.1, Z + 0.2, 0.5, 0.35);
    const W = { x: QSPOTS.well.x - 2.3, z: QSPOTS.well.z + 0.3 };   // giếng đá có mái + gàu
    C(1, 1.1, 0.9, 0x9c958a, W.x, 0.45, W.z, 16); const wt = new THREE.Mesh(new THREE.CircleGeometry(0.82, 16), mat(0x2b4a5a)); wt.rotation.x = -Math.PI / 2; wt.position.set(W.x, 0.7, W.z); add(wt);
    [-0.85, 0.85].forEach(dx => B(0.12, 2, 0.12, WOOD, W.x + dx, 1.4, W.z)); gableRoof(scene, 2.4, 1.6, 0.7, 0x5a3a20, W.x, 2.35, W.z);
    B(1.8, 0.08, 0.08, WOOD, W.x, 1.9, W.z); C(0.16, 0.13, 0.25, 0x8b5a2b, W.x + 0.3, 1.45, W.z, 10); B(0.02, 0.4, 0.02, 0x5a3a20, W.x + 0.3, 1.7, W.z);
    solid(W.x, W.z, 1.1, 1.1);
    const ws = textPlate("Village Well", 1.6, 0.4, "#5a3a20", "#ffe8a3"); ws.position.set(W.x, 2.95, W.z + 0.81); add(ws);
  }
  // ---- NHẠC CÔNG QUẢNG TRƯỜNG: giá nhạc + hộp đàn mở + nốt nhạc ----
  { const { x: X, z: Z } = QSPOTS.music;
    C(0.03, 0.03, 1.1, 0x343a40, X, 0.55, Z, 6); const st = B(0.55, 0.4, 0.03, 0x343a40, X, 1.15, Z + 0.05); st.rotation.x = -0.35;
    const sheet = skin(0.5, 0.36, 160, (x, w, h) => { x.fillStyle = "#fffdf5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#333"; x.lineWidth = 0.004; for (let r = 0; r < 3; r++) for (let l = 0; l < 5; l++) { x.beginPath(); x.moveTo(0.03, 0.05 + r * 0.11 + l * 0.015); x.lineTo(w - 0.03, 0.05 + r * 0.11 + l * 0.015); x.stroke(); }
      x.fillStyle = "#222"; for (let i = 0; i < 18; i++) { x.beginPath(); x.ellipse(0.06 + (i % 6) * 0.07, 0.06 + Math.floor(i / 6) * 0.11 + ((i * 7) % 5) * 0.012, 0.009, 0.006, -0.4, 0, 7); x.fill(); } });
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.36), new THREE.MeshLambertMaterial({ map: sheet })); sm.position.set(X, 1.16, Z + 0.075); sm.rotation.x = -0.35; add(sm);
    B(0.9, 0.12, 0.35, 0x5c1f1f, X - 1.1, 0.06, Z + 0.4); B(0.84, 0.03, 0.3, 0xc92a2a, X - 1.1, 0.13, Z + 0.4);   // hộp đàn mở
    solid(X, Z, 0.3, 0.3); solid(X - 1.1, Z + 0.4, 0.5, 0.25);
    ["🎵", "🎶"].forEach((e, i) => { const s = emojiSprite(e, 0.45); s.position.set(X + 0.9 + i * 0.5, 2.3 + i * 0.3, Z + 0.6); add(s); });
  }
}
