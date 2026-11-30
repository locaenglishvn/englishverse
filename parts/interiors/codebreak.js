/* EnglishVerse – nội thất PHÒNG MÁY CODEBREAK (layout: "codebreakhall", 26 × 30 m, trần 6 m). Mỗi nơi 1 file (xem docs/TEAM.md).
   TẦNG TRÊN Grand Archive: lên bằng cầu thang xoắn trong Archive (nút "⬆️ Codebreak Room", mở từ Lv.64 – minLv trong places.js), ra cửa = xuống lại Archive
   (CITY id "codebreak", inside: "archive" – xem buildHouse / exitRoom trong index.html). Nhiệm vụ chương 4: Ada, Hedy, Turing, Baran, Al-Khwarizmi.
   Lịch sử máy tính, gỗ tối + đèn xanh. Đi từ cửa (nam) vào:
     TRÁI TRƯỚC (cards): khung dệt có chuỗi thẻ đục lỗ, máy tính bánh răng (cột bánh răng + tay quay), bàn đục thẻ – Ada Lovelace.
     PHẢI TRƯỚC (codes): tường máy giải mã (trống màu quay), máy mật mã trên bàn, đàn piano tự chơi + cuộn giấy – Turing, Hedy Lamarr.
     TRÁI SAU (network): bản đồ mạng lưới phát sáng (nút + đường nối), tủ máy chủ đèn nhấp nháy, cuộn cáp – Paul Baran.
     PHẢI SAU (math): bảng đen phương trình + chữ số 0–9, bàn đá có thước trắc tinh (astrolabe), sách đại số – Al-Khwarizmi. */
const CODEBREAK_HALL = (function () {
  let A = null;
  function wall(len, h) {   // ốp gỗ tối dưới, tường xanh rêu trên, diềm đèn xanh lá
    const t = skin(4, h, 24, (x, W, H) => { x.fillStyle = "#24332c"; x.fillRect(0, 0, W, H); x.fillStyle = "#3a2618"; x.fillRect(0, H - 1.6, W, 1.6);
      x.fillStyle = "#4a3222"; for (let X = 0.1; X < W; X += 1) x.fillRect(X, H - 1.5, 0.85, 1.35); x.fillStyle = "#51cf66"; x.fillRect(0, H - 1.7, W, 0.05);
      x.fillStyle = "rgba(81,207,102,.12)"; for (let i = 0; i < 18; i++) { x.font = "0.28px monospace"; x.fillText(i % 2 ? "1011" : "0110", (i * 0.73) % W, 0.5 + (i * 0.61) % (H - 2.4)); } });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(len / 4, 1); return new THREE.MeshLambertMaterial({ map: t });
  }
  function furnish(P, g, cx, cz, W, D) {
    const Ht = (P.size || {}).h || 6, HW = W / 2, HD = D / 2, S = P.room.solids, WOOD = 0x5a3a20, DW = 0x3a2212, BRASS = 0xc9a227, STEEL = 0x868e96, GREEN = 0x51cf66;
    g.children[0].material = mat(0x4a3628);   // sàn gỗ tối
    const run = new THREE.Mesh(new THREE.PlaneGeometry(3, D - 2), mat(0x2f4a3a)); run.rotation.x = -Math.PI / 2; run.position.set(cx, 0.015, cz); run.userData.flat = true; g.add(run);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat(0x1f1a14, { side: THREE.DoubleSide })); ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, Ht, cz); ceil.userData.flat = true; g.add(ceil);
    const dum = new THREE.Object3D(), lamps = []; for (let z = -11; z <= 11; z += 5.5) for (const x of [-6, 6]) lamps.push([cx + x, cz + z]);
    const lm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.7, 0.3, 14), new THREE.MeshBasicMaterial({ color: 0xc3fae8 }), lamps.length); lamps.forEach(([x, z], i) => { dum.position.set(x, Ht - 0.4, z); dum.updateMatrix(); lm.setMatrixAt(i, dum.matrix); }); g.add(lm);
    const dyn = new THREE.Group(); g.add(dyn); P.dyn = dyn;
    // ---- TRÁI TRƯỚC: KHUNG DỆT + thẻ đục lỗ, MÁY BÁNH RĂNG, bàn đục thẻ ----
    const JX = cx - 8.5, JZ = cz + 6;
    [-1.3, 1.3].forEach(dx => lb(g, 0.25, 3.2, 1.6, WOOD, JX + dx, 1.6, JZ)); lb(g, 2.9, 0.25, 1.6, WOOD, JX, 3.1, JZ); lb(g, 2.6, 0.2, 1.2, DW, JX, 1, JZ + 0.1);
    const cardT = skin(2.2, 1.6, 60, (x, w, h) => { for (let r = 0; r < 8; r++) { x.fillStyle = r % 2 ? "#f4e4b8" : "#ead39a"; x.fillRect(0, r * 0.2, w, 0.19); x.fillStyle = "#2b1d12"; for (let c = 0; c < 18; c++) if ((r * 7 + c * 3) % 5 < 2) x.fillRect(0.06 + c * 0.12, r * 0.2 + 0.06, 0.05, 0.07); } });
    const chain = face(g, cardT, 2.2, 1.6, JX, 3.95, JZ + 0.3); chain.rotation.x = -0.25;
    const cloth = skin(2.2, 0.8, 60, (x, w, h) => { for (let X = 0; X < w; X += 0.1) for (let Y = 0; Y < h; Y += 0.1) { x.fillStyle = (Math.floor(X * 10) + Math.floor(Y * 10)) % 3 ? "#7048e8" : "#ffd43b"; x.fillRect(X, Y, 0.1, 0.1); } });
    face(g, cloth, 2.2, 0.8, JX, 1.5, JZ + 0.82);
    S.push({ x: JX, z: JZ, hw: 1.5, hd: 0.9 });
    const GX = cx - 9.5, GZ = cz - 1;   // máy bánh răng: khung đồng + 3 cột bánh răng + tay quay
    lb(g, 2.4, 0.2, 1.2, DW, GX, 0.1, GZ); lb(g, 2.4, 0.15, 1.2, BRASS, GX, 2.4, GZ);
    const gearGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.08, 12), gears = new THREE.InstancedMesh(gearGeo, mat(BRASS), 21); let gi = 0;
    [-0.8, 0, 0.8].forEach(dx => { lc(g, 0.04, 0.04, 2.3, STEEL, GX + dx, 1.25, GZ, 6); for (let k = 0; k < 7; k++) { dum.position.set(GX + dx, 0.35 + k * 0.3, GZ); dum.rotation.set(0, k * 0.4, 0); dum.updateMatrix(); gears.setMatrixAt(gi++, dum.matrix); } });
    dum.rotation.set(0, 0, 0); g.add(gears);
    const crank = new THREE.Group(); crank.position.set(GX + 1.3, 1.4, GZ); dyn.add(crank); const ca = lb(crank, 0.06, 0.5, 0.06, STEEL, 0, 0.25, 0); lc(crank, 0.05, 0.05, 0.25, 0xc92a2a, 0, 0.5, 0.12, 8).rotation.x = Math.PI / 2; crank.traverse(o => o.userData.flag = true);
    S.push({ x: GX, z: GZ, hw: 1.4, hd: 0.7 });
    const KX = cx - 8.5, KZ = cz + 11;   // bàn đục thẻ
    lb(g, 2.4, 0.1, 1, WOOD, KX, 0.95, KZ); [[-1.1, -0.4], [1.1, -0.4], [-1.1, 0.4], [1.1, 0.4]].forEach(([dx, dz]) => lb(g, 0.08, 0.95, 0.08, DW, KX + dx, 0.47, KZ + dz));
    lb(g, 0.8, 0.35, 0.6, 0x495057, KX - 0.5, 1.17, KZ); [0.3, 0.55, 0.8].forEach((dx, i) => lb(g, 0.4, 0.02 + i * 0.02, 0.25, 0xead39a, KX + dx, 1.01 + i * 0.012, KZ - 0.1));
    S.push({ x: KX, z: KZ, hw: 1.3, hd: 0.6 });
    // ---- PHẢI TRƯỚC: TƯỜNG MÁY GIẢI MÃ (trống quay), MÁY MẬT MÃ, ĐÀN PIANO tự chơi ----
    const BX = cx + HW - 0.9, BZ = cz + 3;
    lb(g, 1.6, 2.6, 5, 0x2b2b2b, BX, 1.3, BZ); S.push({ x: BX, z: BZ, hw: 0.85, hd: 2.55 });
    const drumCols = [0xe03131, 0x1c7ed6, 0x2f9e44, 0xf08c00, 0x7048e8], drums = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 12), mat(drumCols[(r + c) % 5])); d.rotation.z = Math.PI / 2; d.position.set(BX - 0.86, 0.6 + r * 0.75, BZ - 2 + c * 0.8); d.userData.flag = true; dyn.add(d); drums.push(d); }
    const EX = cx + 7.5, EZ = cz + 8;   // bàn máy mật mã
    lb(g, 2.2, 0.1, 1.1, WOOD, EX, 0.95, EZ); [-1, 1].forEach(dx => lb(g, 0.15, 0.95, 1, DW, EX + dx, 0.47, EZ)); S.push({ x: EX, z: EZ, hw: 1.2, hd: 0.65 });
    lb(g, 0.9, 0.3, 0.7, 0x3a2a1a, EX - 0.3, 1.15, EZ); lb(g, 0.8, 0.02, 0.32, 0x222222, EX - 0.3, 1.31, EZ + 0.12);
    const lampT = skin(0.8, 0.28, 120, (x, w, h) => { x.fillStyle = "#222"; x.fillRect(0, 0, w, h); x.font = "bold 0.06px monospace"; x.textAlign = "center"; for (let i = 0; i < 9; i++) { x.fillStyle = i === 4 ? "#ffd43b" : "#555"; x.beginPath(); x.arc(0.06 + i * 0.085, 0.1, 0.03, 0, 7); x.fill(); x.fillStyle = "#111"; x.fillText("QWERTZUIO"[i], 0.06 + i * 0.085, 0.115); } });
    const lpm = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.28), new THREE.MeshBasicMaterial({ map: lampT })); lpm.rotation.x = -Math.PI / 2; lpm.position.set(EX - 0.3, 1.31, EZ - 0.15); g.add(lpm);
    [-0.15, 0, 0.15].forEach(dz => { const rot = lc(g, 0.07, 0.07, 0.04, BRASS, EX - 0.3 + dz * 2, 1.34, EZ - 0.3, 10); rot.rotation.x = Math.PI / 2; });
    lb(g, 0.4, 0.02, 0.5, 0xf4ead2, EX + 0.6, 1.01, EZ);
    const NX = cx + 9.5, NZ = cz + 12;   // đàn piano tự chơi + cuộn giấy đục lỗ
    lb(g, 2.4, 1.3, 0.8, 0x2b1a10, NX, 0.65, NZ); lb(g, 2.4, 0.08, 0.35, 0xf8f9fa, NX, 0.9, NZ - 0.55); for (let k = 0; k < 14; k++) lb(g, 0.06, 0.06, 0.22, 0x111111, NX - 1.05 + k * 0.16, 0.95, NZ - 0.6);
    lb(g, 2.4, 0.9, 0.5, 0x2b1a10, NX, 1.75, NZ + 0.1);
    const rollT = skin(0.8, 0.5, 120, (x, w, h) => { x.fillStyle = "#f4ead2"; x.fillRect(0, 0, w, h); x.fillStyle = "#2b1d12"; for (let i = 0; i < 40; i++) x.fillRect((i * 0.137) % w, (i * 0.071) % h, 0.025, 0.06); });
    face(g, rollT, 0.8, 0.5, NX, 1.75, NZ - 0.16).rotation.y = Math.PI; S.push({ x: NX, z: NZ - 0.1, hw: 1.25, hd: 0.7 });
    // ---- TRÁI SAU: BẢN ĐỒ MẠNG LƯỚI + TỦ MÁY CHỦ + cuộn cáp ----
    const mapT = skin(6, 3, 50, (x, w, h) => { x.fillStyle = "#0b1a14"; x.fillRect(0, 0, w, h); x.strokeStyle = "#51cf66"; x.lineWidth = 0.03;
      const pts = []; for (let i = 0; i < 18; i++) pts.push([0.4 + (i * 1.618 * 1.9) % (w - 0.8), 0.4 + (i * 0.618 * 2.3) % (h - 0.8)]);
      pts.forEach((p, i) => pts.forEach((q, j) => { if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.6) { x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); } }));
      pts.forEach((p, i) => { x.fillStyle = i % 5 ? "#8ce99a" : "#ffd43b"; x.beginPath(); x.arc(p[0], p[1], 0.08, 0, 7); x.fill(); });
      x.fillStyle = "#8ce99a"; x.font = "bold 0.22px monospace"; x.fillText("DISTRIBUTED NETWORK", 0.3, h - 0.15); x.strokeStyle = "#c9a227"; x.lineWidth = 0.06; x.strokeRect(0.03, 0.03, w - 0.06, h - 0.06); });
    const nmap = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ map: mapT })); nmap.position.set(cx - 7, 2.6, cz - HD + 0.06); g.add(nmap);
    const racks = [];
    [-9.5, -6.5].forEach((dz, i) => { const x = cx - HW + 0.8, z = cz + dz; lb(g, 1.2, 2.4, 1.6, 0x212529, x, 1.2, z); S.push({ x, z, hw: 0.65, hd: 0.85 });
      for (let r = 0; r < 6; r++) { const L = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.08), new THREE.MeshBasicMaterial({ color: GREEN })); L.position.set(x + 0.61, 0.5 + r * 0.32, z); L.rotation.y = Math.PI / 2; L.userData.flag = true; dyn.add(L); racks.push(L); } });
    const CBX = cx - 4.6, CBZ = cz - 11.5;   // cuộn cáp + bàn bộ định tuyến
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.14, 8, 20), mat(0x1c7ed6)); coil.rotation.x = Math.PI / 2; coil.position.set(CBX, 0.15, CBZ); g.add(coil); S.push({ x: CBX, z: CBZ, hw: 0.6, hd: 0.6 });
    const TBX = cx - 6.8, TBZ = cz - 11.8; lb(g, 2, 0.1, 0.9, WOOD, TBX - 0.4, 0.9, TBZ - 0.4); [-1.3, 0.5].forEach(dx => lb(g, 0.1, 0.9, 0.8, DW, TBX + dx, 0.45, TBZ - 0.4)); S.push({ x: TBX - 0.4, z: TBZ - 0.4, hw: 1.05, hd: 0.5 });
    lb(g, 0.6, 0.12, 0.35, 0x343a40, TBX - 0.7, 1.01, TBZ - 0.4); [-0.85, -0.55].forEach(dx => lc(g, 0.015, 0.015, 0.3, 0x343a40, TBX + dx, 1.2, TBZ - 0.5, 4));
    // ---- PHẢI SAU: BẢNG ĐEN (phương trình, chữ số 0–9) + bàn thước trắc tinh + sách đại số ----
    const bbT = skin(6, 2.4, 60, (x, w, h) => { x.fillStyle = "#5a3a20"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3a2c"; x.fillRect(0.12, 0.12, w - 0.24, h - 0.24); x.fillStyle = "#f8f9fa"; x.textAlign = "left";
      x.font = "0.34px Georgia, serif"; x.fillText("x + 3 = 7", 0.4, 0.65); x.fillText("x = 7 − 3 = 4", 0.4, 1.15); x.font = "0.3px Georgia, serif"; x.fillText("0 1 2 3 4 5 6 7 8 9", 0.4, 1.75);
      x.fillText("IV + VI = X  →  4 + 6 = 10", 3.0, 0.65); x.fillText("al-jabr", 3.0, 1.15); x.font = "0.2px system-ui"; x.fillText("algorithm = steps in order", 3.0, 1.75); });
    face(g, bbT, 6, 2.4, cx + 6.5, 2.4, cz - HD + 0.06);
    const AX = cx + 6.5, AZ = cz - 11;   // bàn đá + thước trắc tinh
    lb(g, 2.6, 0.12, 1.2, 0xced4da, AX, 0.9, AZ); lb(g, 2.2, 0.85, 0.9, 0xadb5bd, AX, 0.43, AZ); S.push({ x: AX, z: AZ, hw: 1.35, hd: 0.65 });
    const astro = new THREE.Group(); astro.position.set(AX - 0.6, 1.3, AZ); g.add(astro);
    const ar = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.04, 6, 24), mat(BRASS)); astro.add(ar); const ad = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), mat(0xe0b862, { side: THREE.DoubleSide })); astro.add(ad);
    const ab = lb(astro, 0.6, 0.03, 0.02, 0x5a3a20, 0, 0, 0.02); ab.rotation.z = 0.5; lc(g, 0.03, 0.05, 0.2, BRASS, AX - 0.6, 1.0, AZ, 6);
    lb(g, 0.5, 0.12, 0.38, 0x8b2e2e, AX + 0.5, 1.02, AZ); lb(g, 0.48, 0.02, 0.36, 0xf4ead2, AX + 0.5, 1.09, AZ);
    const QX = cx + 10.5, QZ = cz - 7;   // giá phấn + kệ sách nhỏ
    lb(g, 1.4, 2, 0.5, WOOD, QX, 1, cz - HD + 0.3); S.push({ x: QX, z: cz - HD + 0.3, hw: 0.75, hd: 0.3 });
    [[0x8b2e2e, -0.4], [0x2f5d3a, -0.15], [0x3b4f7a, 0.1], [0xa0782c, 0.35]].forEach(([c, dx]) => lb(g, 0.18, 0.4, 0.3, c, QX + dx, 1.3, cz - HD + 0.35));
    // biển các khu
    [["PUNCH CARDS", cx - 8.5, cz + 6, Math.PI / 2], ["CODE MACHINES", cx + HW - 0.05, cz + 3, -Math.PI / 2]].forEach(([t, x, z, ry]) => { const p = textPlate(t, 2.6, 0.4, "#1f3a2c", "#8ce99a"); p.position.set(t === "PUNCH CARDS" ? cx - HW + 0.06 : x, 4.2, z); p.rotation.y = ry; g.add(p); });
    const dn = textPlate("⬇️ STAIRS TO GRAND ARCHIVE", 4, 0.45, "#3a2618", "#f0d48a"); dn.position.set(cx, 3.2, cz + HD - 0.06); dn.rotation.y = Math.PI; g.add(dn);
    g.traverse(o => { if (o.isMesh && o.position.y > 4) o.userData.flat = true; });
    // ---- CHỖ BÀY TỪ VỰNG ----
    P.anchors = {
      cards: [[JX, 3.95, JZ + 0.5, JX, JZ + 1.6], [JX + 1.1, 2.2, JZ + 0.6, JX + 1.4, JZ + 1.6], [GX + 0.8, 1.5, GZ + 0.4, GX + 0.8, GZ + 1.4], [GX + 1.3, 1.9, GZ + 0.2, GX + 1.9, GZ + 0.9],
        [KX - 0.5, 1.6, KZ - 0.2, KX - 0.5, KZ - 1.3], [KX + 0.55, 1.3, KZ - 0.2, KX + 0.55, KZ - 1.3]],
      codes: [[EX - 0.3, 1.7, EZ - 0.2, EX - 0.3, EZ - 1.4], [EX - 0.3, 1.5, EZ - 0.45, EX + 0.6, EZ - 1.4], [EX + 0.6, 1.3, EZ, EX + 1.6, EZ - 0.8], [BX - 0.9, 2.4, BZ, BX - 2.1, BZ + 0.6],
        [NX, 2.4, NZ - 0.3, NX - 0.4, NZ - 1.5], [NX + 0.9, 1.3, NZ - 0.6, NX + 0.9, NZ - 1.5]],
      network: [[cx - 7, 3.2, cz - HD + 0.4, cx - 7, cz - HD + 2.4], [cx - HW + 1.5, 2, cz - 9.5, cx - HW + 2.4, cz - 9.5], [CBX, 0.6, CBZ, CBX + 1.2, CBZ + 0.4], [TBX - 0.7, 1.35, TBZ - 0.4, TBX - 0.7, TBZ + 0.6],
        [cx - HW + 1.5, 1.4, cz - 6.5, cx - HW + 2.4, cz - 6.5], [cx - 9.5, 2.6, cz - HD + 0.4, cx - 9.5, cz - HD + 2.4]],
      math: [[cx + 5, 2.9, cz - HD + 0.4, cx + 5, cz - HD + 2.4], [cx + 8, 2.4, cz - HD + 0.4, cx + 8.4, cz - HD + 2.4], [AX - 0.6, 1.8, AZ, AX - 0.6, AZ + 1.2], [AX + 0.5, 1.4, AZ, AX + 0.5, AZ + 1.2],
        [QX, 2.2, cz - HD + 0.5, QX - 0.4, cz - HD + 1.6], [cx + 6.5, 1.6, cz - HD + 0.4, cx + 6.5, cz - HD + 2.4]]
    };
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    A = { P, drums, racks, crank }; STATIONS.codebreak = { x: cx, z: cz - 5 };   // trạm thí nghiệm nhiệm vụ (Ada, Hedy, Turing, Baran, Al-Khwarizmi)
  }
  TICKS.push((dt, t) => {
    if (!A || typeof room === "undefined" || !room || room.P !== A.P) return;
    A.drums.forEach((d, i) => d.rotation.x += dt * (0.6 + (i % 4) * 0.35));
    A.racks.forEach((L, i) => L.visible = Math.sin(t * (2 + i % 3) + i * 1.7) > -0.3);
    A.crank.rotation.x += dt * 1.2;
  });
  return { furnish, wall };
})();
INTERIORS["codebreakhall"] = { furnish: CODEBREAK_HALL.furnish, wall: CODEBREAK_HALL.wall };
