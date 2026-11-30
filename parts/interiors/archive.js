/* EnglishVerse – nội thất GRAND ARCHIVE (layout: "archivehall", 32 × 44 m, trần 14 m). Mỗi nơi 1 file (xem docs/TEAM.md).
   Kho lưu trữ cổ của The Knowledge Collector. Đi từ cửa (nam) vào:
     SẢNH: tủ thẻ mục lục (trái), bàn sổ khách (phải) → GIAN KỆ: 2 bên mỗi bên 4 dãy kệ sách cao 4,2 m, thang trượt, xe đẩy sách;
     nhiều cuốn bị Oblivia xoá trắng, vài cuốn đã khôi phục phát sáng vàng; tường bao kệ sách 2 tầng + ban công gỗ.
     CUỐI PHÒNG: bàn làm việc của Collector (cuộn giấy, bút lông ngỗng, lọ mực, con dấu sáp, đồng hồ cát, bản đồ cổ, la bàn),
       phía trên: bảng HUMAN KNOWLEDGE RESTORED (theo tiến độ người chơi) + quả cầu thiên văn lớn treo trần.
     Góc trái: TRẠM THÍ NGHIỆM nhỏ (cân đĩa, quả cân, bình đong, thước dây, đèn dầu, chậu nước có thuyền + voi đồ chơi – nhiệm vụ Lương Thế Vinh).
     Góc phải: CẦU THANG XOẮN lên cửa PHÒNG MÁY CODEBREAK trên ban công (mở từ Lv.64). */
const ARCHIVE_HALL = (function () {
  let A = null;
  function bookTex(w, h, rows, seed, blankPct) {   // ảnh kệ sách: sách màu + sách bị xoá trắng + vài cuốn sáng vàng
    return skin(w, h, 36, (x, W, H) => {
      const cols = ["#8b2e2e", "#2f5d3a", "#a0782c", "#3b4f7a", "#6b3f2a", "#7a2f4f", "#2d6a6a"], rh = H / rows; let k = seed;
      x.fillStyle = "#3a2212"; x.fillRect(0, 0, W, H);
      for (let r = 0; r < rows; r++) for (let bx = 0.06; bx < W - 0.12; k++) { const bw = 0.07 + (k * 7 % 5) * 0.018, bh = rh * (0.68 + (k * 3 % 4) * 0.07), blank = (k * 13 % 100) < blankPct, gold = !blank && k % 23 === 0;
        x.fillStyle = blank ? "#f6f3ea" : gold ? "#ffd36b" : cols[(k * 5 + r) % cols.length]; x.fillRect(bx, (r + 1) * rh - 0.05 - bh, bw, bh);
        if (!blank) { x.fillStyle = "rgba(255,230,160,.5)"; x.fillRect(bx, (r + 1) * rh - 0.05 - bh * 0.8, bw, 0.02); }
        bx += bw + 0.012; }
      x.fillStyle = "#5a3a20"; for (let r = 0; r <= rows; r++) x.fillRect(0, r * rh - 0.04, W, 0.07); x.fillRect(0, 0, 0.08, H); x.fillRect(W - 0.08, 0, 0.08, H); });
  }
  function furnish(P, g, cx, cz, W, D) {
    const Ht = (P.size || {}).h || 14, HW = W / 2, HD = D / 2, S = P.room.solids, WOOD = 0x5a3a20, DW = 0x3a2212, GOLD = 0xc9a227, GAL = 6;
    // ---- SÀN gỗ xương cá + thảm xanh rêu ----
    const fl = skin(2, 2, 48, x => { x.fillStyle = "#6b4a32"; x.fillRect(0, 0, 2, 2); x.strokeStyle = "#4e3422"; x.lineWidth = 0.03; for (let i = -4; i < 6; i++) { x.beginPath(); x.moveTo(i * 0.5, 0); x.lineTo(i * 0.5 + 2, 2); x.stroke(); x.beginPath(); x.moveTo(i * 0.5 + 0.25, 2); x.lineTo(i * 0.5 + 2.25, 0); x.stroke(); } });
    fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(W / 2, D / 2); g.children[0].material = new THREE.MeshLambertMaterial({ map: fl });
    const rug = skin(2.8, 4, 32, (x, w, h) => { x.fillStyle = "#2f5d3a"; x.fillRect(0, 0, w, h); x.fillStyle = "#c9a227"; x.fillRect(0.1, 0, 0.07, h); x.fillRect(w - 0.17, 0, 0.07, h); x.strokeStyle = "#3f7a4e"; x.lineWidth = 0.05; for (let Y = 0.5; Y < h; Y += 1) { x.beginPath(); x.moveTo(w / 2, Y - 0.35); x.lineTo(w / 2 + 0.35, Y); x.lineTo(w / 2, Y + 0.35); x.lineTo(w / 2 - 0.35, Y); x.closePath(); x.stroke(); } });
    rug.wrapT = THREE.RepeatWrapping; rug.repeat.set(1, 8.5);
    const runner = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 34), new THREE.MeshLambertMaterial({ map: rug })); runner.rotation.x = -Math.PI / 2; runner.position.set(cx, 0.015, cz + 4); runner.userData.flat = true; g.add(runner);
    // ---- TƯỜNG: kệ sách 2 tầng (dưới / trên ban công), cột gỗ, cửa sổ vòm cao trên cùng ----
    const wallT = (len) => { const t = skin(4, Ht, 26, (x, w, h) => {
      x.fillStyle = "#e9dcc0"; x.fillRect(0, 0, w, h);
      const shelf = bookTex(3.6, 5.2, 6, 3, 30).image; x.drawImage(shelf, 0.2, h - 5.6, 3.6, 5.2);
      x.fillStyle = "#4a2c18"; x.fillRect(0, h - GAL - 0.35, w, 0.5);   // sàn ban công
      const sh2 = bookTex(3.6, 3.6, 4, 11, 45).image; x.drawImage(sh2, 0.2, h - GAL - 4.1, 3.6, 3.6);
      x.fillStyle = "#c9b48a"; archPath(x, 0.9, 0.8, 2.2, 2.9); x.fill(); const gr = x.createLinearGradient(0, 0.8, 0, 3.7); gr.addColorStop(0, "#dff1ff"); gr.addColorStop(1, "#a9cbe3"); x.fillStyle = gr; archPath(x, 1.05, 0.95, 1.9, 2.75); x.fill();
      x.fillStyle = WOOD_S; x.fillRect(0, 0, 0.22, h); x.fillRect(w - 0.22, 0, 0.22, h); x.fillStyle = "#c9a227"; x.fillRect(0, h - GAL + 0.12, w, 0.05); });
      t.wrapS = THREE.RepeatWrapping; t.repeat.set(len / 4, 1); return new THREE.MeshLambertMaterial({ map: t }); };
    const WOOD_S = "#5a3a20";
    [[0, -HD, 0, W], [-HW, 0, Math.PI / 2, D], [HW, 0, -Math.PI / 2, D]].forEach(([x, z, ry, len]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(len, Ht), wallT(len)); m.position.set(cx + x, Ht / 2, cz + z); m.rotation.y = ry; m.userData.flat = true; g.add(m); });
    const frontT = skin(W, Ht, 14, (x, w, h) => { x.fillStyle = "#e9dcc0"; x.fillRect(0, 0, w, h); x.fillStyle = "#4a2c18"; x.fillRect(0, h - GAL - 0.35, w, 0.5);
      const dX = w / 2 - 2, dY = h - 6; x.fillStyle = "#3a2212"; x.fillRect(dX - 0.3, dY - 0.3, 4.6, 6.3); x.fillStyle = "#fff0c4"; x.fillRect(dX, dY, 4, 6);
      x.fillStyle = "#5a3a20"; x.fillRect(dX, dY, 1.1, 6); x.fillRect(dX + 2.9, dY, 1.1, 6);
      const sh = bookTex(5, 5.2, 6, 17, 30).image; [1, w - 6].forEach(X => x.drawImage(sh, X, h - 5.6, 5, 5.2)); });
    const fw = new THREE.Mesh(new THREE.PlaneGeometry(W, Ht), new THREE.MeshLambertMaterial({ map: frontT })); fw.position.set(cx, Ht / 2, cz + HD); fw.rotation.y = Math.PI; fw.userData.flat = true; g.add(fw);
    // ban công gỗ vòng 3 phía + lan can (trên cao: không đi lên được)
    const railT = skin(2, 1, 40, (x, w, h) => { x.fillStyle = "#4a2c18"; x.fillRect(0, 0, w, 0.12); x.fillRect(0, h - 0.1, w, 0.1); for (let X = 0.05; X < w; X += 0.22) x.fillRect(X, 0.12, 0.06, h - 0.2); });
    railT.wrapS = THREE.RepeatWrapping; const railM = new THREE.MeshLambertMaterial({ map: railT, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
    const gal = (x, z, w, d) => { lb(g, w, 0.35, d, 0x4a2c18, x, GAL, z); const along = w > d, L = along ? w : d, geo = new THREE.PlaneGeometry(L, 1), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * L / 2);
      const r = new THREE.Mesh(geo, railM); r.position.set(along ? x : x + (x < cx ? d / 2 : -d / 2), GAL + 0.65, along ? z + d / 2 : z); r.rotation.y = along ? 0 : Math.PI / 2; g.add(r); };
    gal(cx - HW + 1.1, cz - 1, 2.2, D - 6); gal(cx + HW - 1.1, cz - 1, 2.2, D - 6); gal(cx, cz - HD + 1.1, W - 4.4, 2.2);
    // trần gỗ vòm: dầm + giếng trời kính
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat(0x3a2414, { side: THREE.DoubleSide })); ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, Ht, cz); ceil.userData.flat = true; g.add(ceil);
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(6, D - 10), new THREE.MeshBasicMaterial({ color: 0xd8ecff })); sky.rotation.x = Math.PI / 2; sky.position.set(cx, Ht - 0.03, cz); g.add(sky);
    const dum = new THREE.Object3D(), beams = []; for (let z = -HD + 3; z < HD; z += 4) beams.push([cx, Ht - 0.35, cz + z, W, 0.45, 0.4]);
    const bm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat(0x4a2c18), beams.length); beams.forEach(([x, y, z, w, h, d], i) => { dum.position.set(x, y, z); dum.scale.set(w, h, d); dum.updateMatrix(); bm.setMatrixAt(i, dum.matrix); }); g.add(bm);
    // ---- GIAN KỆ: 2 bên × 4 dãy kệ cao (InstancedMesh khung) + mặt sách (ảnh) ----
    const rows = [12.5, 7.5, 2.5, -2.5], SL = 9.6, SH = 4.2, books = [];
    const shelfTex = [bookTex(SL, SH, 5, 1, 35), bookTex(SL, SH, 5, 29, 55), bookTex(SL, SH, 5, 47, 20)];
    const frame = new THREE.InstancedMesh(new THREE.BoxGeometry(SL + 0.2, SH + 0.3, 1), mat(DW), rows.length * 2);
    let fi = 0;
    [-1, 1].forEach(s => rows.forEach((z, i) => { const x = cx + s * (3.4 + SL / 2), zz = cz + z;
      dum.position.set(x, (SH + 0.3) / 2, zz); dum.scale.set(1, 1, 1); dum.updateMatrix(); frame.setMatrixAt(fi++, dum.matrix);
      const m = shelfTex[(i + (s > 0 ? 1 : 0)) % 3]; [0.51, -0.51].forEach(dz => { const f = face(g, m, SL, SH, x, SH / 2 + 0.1, zz + dz, dz < 0 ? Math.PI : 0); f.material.transparent = false; });
      lb(g, SL + 0.5, 0.18, 1.2, WOOD, x, SH + 0.38, zz);   // nóc kệ
      S.push({ x, z: zz, hw: SL / 2 + 0.1, hd: 0.55 }); }));
    g.add(frame);
    // thang trượt dựa kệ (dãy trái thứ 2) + xe đẩy sách + hộp lưu trữ trên nóc kệ
    const LX = cx - 6.4, LZ = cz + 7.5 + 0.9;
    [-0.35, 0.35].forEach(dx => { const r = lb(g, 0.07, 4.6, 0.07, 0x8a5a2b, LX + dx, 2.3, LZ - 0.25); r.rotation.x = 0.2; });
    for (let y = 0.4; y < 4.4; y += 0.45) { const st = lb(g, 0.75, 0.05, 0.08, 0x8a5a2b, LX, y, LZ - 0.25 + (4.4 - y) * 0.045 - 0.1); }
    lb(g, 0.9, 0.05, 0.05, 0x9c958a, LX, 4.45, LZ - 0.62); S.push({ x: LX, z: LZ, hw: 0.5, hd: 0.35 });
    const CX = cx + 6.2, CZ = cz + 10;   // xe đẩy sách
    lb(g, 1.3, 0.08, 0.6, WOOD, CX, 0.45, CZ); lb(g, 1.3, 0.08, 0.6, WOOD, CX, 1.0, CZ); [-0.6, 0.6].forEach(dx => lb(g, 0.06, 1.1, 0.6, WOOD, CX + dx, 0.6, CZ));
    [[-0.4, 0x8b2e2e], [-0.2, 0xf6f3ea], [0, 0x3b4f7a], [0.25, 0x2f5d3a], [0.45, 0xf6f3ea]].forEach(([dx, c]) => lb(g, 0.15, 0.34, 0.42, c, CX + dx, 1.21, CZ));
    [[-0.4, 0.4], [0.4, 0.4]].forEach(([dx]) => { const w = lc(g, 0.09, 0.09, 0.05, 0x222222, CX + dx, 0.1, CZ + 0.32, 10); w.rotation.x = Math.PI / 2; });
    S.push({ x: CX, z: CZ, hw: 0.75, hd: 0.4 });
    [[-1, 12.5], [-1, 2.5], [1, 7.5], [1, -2.5]].forEach(([s, z]) => { const x = cx + s * (3.4 + SL / 2); [-3, -1.6, 2.4].forEach((dx, i) => lb(g, 0.9, 0.55, 0.7, i % 2 ? 0x9c7a4f : 0xb08d5f, x + dx, SH + 0.75, cz + z)); });
    // ---- SẢNH: tủ thẻ mục lục (trái), bục sổ khách (phải) ----
    const KX = cx - 9, KZ = cz + 19.2;
    lb(g, 4, 2.2, 0.9, WOOD, KX, 1.1, KZ);
    const drawers = skin(4, 2.2, 40, (x, w, h) => { x.fillStyle = "#6b4426"; x.fillRect(0, 0, w, h); for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++) { x.fillStyle = "#83552f"; x.fillRect(0.08 + c * 0.39, 0.1 + r * 0.34, 0.34, 0.28); x.fillStyle = "#f2e6c8"; x.fillRect(0.17 + c * 0.39, 0.15 + r * 0.34, 0.16, 0.07); x.fillStyle = "#c9a227"; x.fillRect(0.22 + c * 0.39, 0.27 + r * 0.34, 0.06, 0.05); } });
    face(g, drawers, 4, 2.2, KX, 1.1, KZ - 0.46, Math.PI); S.push({ x: KX, z: KZ, hw: 2.1, hd: 0.55 });
    const GX = cx + 9, GZ = cz + 18.5; lc(g, 0.12, 0.2, 1.1, WOOD, GX, 0.55, GZ, 8); const gb = lb(g, 0.9, 0.08, 0.6, WOOD, GX, 1.15, GZ); gb.rotation.x = -0.3; lb(g, 0.8, 0.05, 0.5, 0xf6f3ea, GX, 1.2, GZ - 0.02).rotation.x = -0.3; S.push({ x: GX, z: GZ, hw: 0.5, hd: 0.4 });
    // ---- BÀN LÀM VIỆC CỦA COLLECTOR (cuối phòng) + bảng tiến độ + quả cầu thiên văn treo ----
    const DX = cx, DZ = cz - 16.8;
    const rugC = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), mat(0x5c1f1f)); rugC.rotation.x = -Math.PI / 2; rugC.position.set(DX, 0.02, DZ + 0.6); rugC.userData.flat = true; g.add(rugC);
    const rugR = new THREE.Mesh(new THREE.RingGeometry(4.1, 4.35, 40), mat(GOLD)); rugR.rotation.x = -Math.PI / 2; rugR.position.set(DX, 0.025, DZ + 0.6); rugR.userData.flat = true; g.add(rugR);
    lb(g, 3.6, 0.12, 1.5, 0x5a3a20, DX, 0.95, DZ); [-1.6, 1.6].forEach(dx => lb(g, 0.3, 0.9, 1.3, DW, DX + dx, 0.45, DZ)); lb(g, 3.2, 0.7, 0.08, DW, DX, 0.5, DZ + 0.6);
    lb(g, 1.4, 0.02, 0.9, 0xe8d9b0, DX + 0.6, 1.02, DZ - 0.05);   // bản đồ cổ trải bàn
    S.push({ x: DX, z: DZ, hw: 1.9, hd: 0.85 });
    const chair = new THREE.Group(); chair.position.set(DX, 0, DZ - 1.4); g.add(chair); lb(chair, 0.9, 0.12, 0.8, 0x5c1f1f, 0, 0.55, 0); lb(chair, 0.9, 1.4, 0.12, 0x5c1f1f, 0, 1.2, -0.4); S.push({ x: DX, z: DZ - 1.4, hw: 0.5, hd: 0.5 });
    // bảng HUMAN KNOWLEDGE RESTORED (vẽ lại mỗi lần bước vào)
    const bc = document.createElement("canvas"); bc.width = 512; bc.height = 200; const btex = new THREE.CanvasTexture(bc);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 2.8), new THREE.MeshBasicMaterial({ map: btex })); board.position.set(cx, 9.6, cz - HD + 0.08); g.add(board);
    lb(g, 7.6, 3.2, 0.1, GOLD, cx, 9.6, cz - HD + 0.03);
    // quả cầu thiên văn lớn treo giữa (xoay chậm)
    const orb = new THREE.Group(); orb.position.set(cx, 10.4, cz - 3); const dyn = new THREE.Group(); g.add(dyn); P.dyn = dyn; dyn.add(orb);
    [[0, 0], [Math.PI / 2, 0], [Math.PI / 2, Math.PI / 2], [0.9, 0.5], [0.4, 1.2]].forEach(([rx, ry], i) => { const r = new THREE.Mesh(new THREE.TorusGeometry(2.2 - i * 0.08, 0.07, 6, 48), mat(GOLD)); r.rotation.set(rx, ry, 0); orb.add(r); });
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 14), new THREE.MeshLambertMaterial({ color: 0x4a90c2, emissive: 0x123a5a })); orb.add(globe);
    lb(dyn, 0.04, Ht - 12.6, 0.04, 0x2a1a0a, cx, (Ht + 12.6) / 2, cz - 3);
    // đèn treo dọc phòng
    const lamps = []; for (let z = -12; z <= 16; z += 7) lamps.push([cx, z]);
    const lm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.42, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffe2a0 }), lamps.length); lamps.forEach(([x, z], i) => { dum.position.set(x, 7.4, cz + z); dum.scale.set(1, 1, 1); dum.updateMatrix(); lm.setMatrixAt(i, dum.matrix); lb(g, 0.03, Ht - 7.8, 0.03, 0x2a1a0a, x, (Ht + 7.8) / 2, cz + z); }); g.add(lm);
    // ---- TRẠM THÍ NGHIỆM (góc trái cuối): bàn dài, cân đĩa, quả cân, bình đong, thước dây, đèn dầu, chậu nước có thuyền + voi ----
    const TX = cx - 10.5, TZ = cz - 15;
    lb(g, 4.6, 0.1, 1.6, 0x7a5434, TX, 1, TZ); [[-2.1, -0.65], [2.1, -0.65], [-2.1, 0.65], [2.1, 0.65]].forEach(([dx, dz]) => lb(g, 0.1, 1, 0.1, DW, TX + dx, 0.5, TZ + dz)); S.push({ x: TX, z: TZ, hw: 2.4, hd: 0.9 });
    lc(g, 0.04, 0.04, 0.6, GOLD, TX - 1.4, 1.35, TZ, 6); lb(g, 0.9, 0.03, 0.03, GOLD, TX - 1.4, 1.64, TZ); [-0.42, 0.42].forEach(dx => { lc(g, 0.18, 0.14, 0.04, GOLD, TX - 1.4 + dx, 1.32, TZ, 12); });   // cân đĩa
    [0.1, 0.13, 0.16].forEach((r, i) => lc(g, r * 0.7, r * 0.8, r * 1.1, 0x5a5a5a, TX - 0.4 + i * 0.32, 1.05 + r * 0.55, TZ + 0.2, 10));   // quả cân
    const jug = lc(g, 0.16, 0.13, 0.36, 0xbfe3f0, TX + 0.55, 1.23, TZ - 0.2, 12); jug.material = new THREE.MeshLambertMaterial({ color: 0xbfe3f0, transparent: true, opacity: 0.7 });
    lc(g, 0.13, 0.13, 0.06, 0xffd43b, TX + 1.1, 1.08, TZ + 0.3, 14);   // thước dây cuộn
    lc(g, 0.1, 0.14, 0.18, 0x8a5a2b, TX + 1.7, 1.14, TZ - 0.1, 10); const fl2 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd98a })); fl2.position.set(TX + 1.7, 1.38, TZ - 0.1); g.add(fl2);   // đèn dầu
    const tub = lc(g, 0.85, 0.75, 0.55, 0x6b4426, TX, 0.28, TZ + 2.1, 20); S.push({ x: TX, z: TZ + 2.1, hw: 0.9, hd: 0.9 });
    const wtr = new THREE.Mesh(new THREE.CircleGeometry(0.78, 20), mat(0x4a9bc7)); wtr.rotation.x = -Math.PI / 2; wtr.position.set(TX, 0.5, TZ + 2.1); g.add(wtr);
    lb(g, 0.6, 0.12, 0.26, 0x8a5a2b, TX, 0.56, TZ + 2.1); const el = emojiSprite("🐘", 0.32); el.position.set(TX, 0.78, TZ + 2.1); g.add(el);
    const tag = textPlate("EXPERIMENT STATION", 3.2, 0.45, "#2f5d3a", "#f0d48a"); tag.position.set(TX, 2.4, cz - HD + 0.06); g.add(tag);
    // ---- CẦU THANG XOẮN (góc phải cuối) lên cửa Phòng máy Codebreak (khoá) ----
    const SX = cx + 10.5, SZ = cz - 15.5;
    lc(g, 0.18, 0.18, GAL + 0.6, 0x3a3a3a, SX, (GAL + 0.6) / 2, SZ, 10);
    const steps = 16; for (let i = 0; i < steps; i++) { const a = i / steps * Math.PI * 1.7, st = lb(g, 1.5, 0.12, 0.6, 0x6b4a32, SX + Math.cos(a) * 0.85, 0.35 + i * (GAL - 0.3) / steps, SZ + Math.sin(a) * 0.85); st.rotation.y = -a; }
    const hr = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.05, 6, 40, Math.PI * 1.7), mat(GOLD)); hr.rotation.x = Math.PI / 2; hr.position.set(SX, 3.6, SZ); hr.scale.z = 3.2; g.add(hr);   // tay vịn (gợi dáng xoắn)
    S.push({ x: SX, z: SZ, hw: 1.7, hd: 1.7 });
    const door = skin(2.2, 3, 40, (x, w, h) => { x.fillStyle = "#2b2b2b"; x.fillRect(0, 0, w, h); x.fillStyle = "#3a5a7a"; x.fillRect(0.15, 0.15, w - 0.3, h - 0.3); x.strokeStyle = "#7fd1ff"; x.lineWidth = 0.04; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(0.3, 0.5 + i * 0.4); x.lineTo(0.9 + (i % 3) * 0.3, 0.5 + i * 0.4); x.lineTo(1.1 + (i % 3) * 0.3, 0.7 + i * 0.4); x.stroke(); }
      x.fillStyle = "#c9a227"; x.fillRect(w / 2 - 0.25, h / 2, 0.5, 0.45); x.beginPath(); x.arc(w / 2, h / 2, 0.2, Math.PI, 0); x.lineWidth = 0.08; x.strokeStyle = "#c9a227"; x.stroke(); });
    face(g, door, 2.2, 3, SX + 1.2, GAL + 1.7, cz - HD + 0.07);
    const cb = textPlate("CODEBREAK ROOM · Lv." + ((CITY.find(c => c.id === "codebreak") || {}).minLv || 64), 3.4, 0.5, "#1f2b3a", "#7fd1ff"); cb.position.set(SX + 1.2, GAL + 3.6, cz - HD + 0.07); g.add(cb);
    // giấy trắng bị xoá bay lơ lửng
    const pc = document.createElement("canvas"); pc.width = 32; pc.height = 40; { const x = pc.getContext("2d"); x.fillStyle = "#fbfaf6"; x.fillRect(2, 2, 28, 36); }
    const ptex = new THREE.CanvasTexture(pc), papers = [];
    for (let i = 0; i < 10; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ptex, transparent: true, opacity: 0.85 })); sp.scale.set(0.35, 0.44, 1); sp.userData = { x: cx + (i % 2 ? 1 : -1) * (5 + (i % 5) * 1.6), y: 5 + (i % 3) * 0.8, z: cz - 4 + (i * 3.1) % 18, ph: i * 1.3 }; g.add(sp); papers.push(sp); }
    g.traverse(o => { if (o.isMesh && o.position.y > 3.5) o.userData.flat = true; });
    // ---- CHỖ BÀY TỪ VỰNG ----
    P.anchors = {
      stacks: [[LX, 2.6, LZ - 0.2, LX + 1.3, LZ + 0.6], [CX, 1.6, CZ, CX - 1.3, CZ], [cx - 5.8, SH + 1.4, cz + 12.5, cx - 2.2, cz + 10], [KX + 0.8, 1.6, KZ - 0.6, KX + 0.8, KZ - 2],
        [cx + 3.4 + 1.2, 2.6, cz + 2.5 + 0.6, cx + 2.2, cz + 5], [CX + 0.45, 1.75, CZ, CX + 0.45, CZ - 1.2], [cx - 3.4 - 1.5, 1.4, cz - 2.5 + 0.6, cx - 2.2, cz + 0]],
      study: [[DX - 1.3, 1.25, DZ + 0.2, DX - 1.3, DZ + 1.6], [DX - 0.8, 1.25, DZ + 0.3, DX - 0.6, DZ + 1.6], [DX - 0.3, 1.2, DZ + 0.3, DX - 0.2, DZ + 1.6], [DX + 0.2, 1.2, DZ + 0.3, DX + 0.3, DZ + 1.6],
        [DX + 0.7, 1.2, DZ + 0.25, DX + 0.8, DZ + 1.6], [DX + 1.3, 1.3, DZ + 0.2, DX + 1.4, DZ + 1.6], [DX + 0.6, 1.1, DZ - 0.2, DX + 2.4, DZ + 1.2], [DX - 1.5, 1.3, DZ - 0.3, DX - 2.4, DZ + 1.2]],
      lab: [[TX - 1.4, 1.9, TZ, TX - 1.4, TZ - 1.6], [TX - 0.4, 1.5, TZ + 0.2, TX - 0.4, TZ - 1.6], [TX + 0.55, 1.65, TZ - 0.2, TX + 0.6, TZ - 1.6], [TX + 1.1, 1.4, TZ + 0.3, TX + 1.2, TZ - 1.6], [TX + 1.7, 1.75, TZ - 0.1, TX + 1.9, TZ - 1.6]],
      stairs: [[SX - 1.2, 2.4, SZ + 1.2, SX - 2.4, SZ + 2.4], [SX + 1.2, GAL + 1.6, cz - HD + 0.4, SX - 2.4, SZ + 0.6], [SX + 1.5, 3.6, SZ + 0.6, SX - 3.4, SZ + 1.5]]
    };
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    // lên PHÒNG MÁY CODEBREAK (CITY id "codebreak", parts/interiors/codebreak.js): đứng trước chân cầu thang, mở từ Lv.64
    P.room.stairs = { x: SX + 0.6, z: SZ + 2.5 };
    P.room.spots = [{ x: SX + 0.6, z: SZ + 2.5, label: "⬆️ Codebreak Room", fn: () => { const C = CITY.find(c => c.id === "codebreak"); if (!C) return;
      const need = C.minLv || 64; if (playerLevel() < need && !(typeof QUEST !== "undefined" && QUEST.needsPlace && QUEST.needsPlace("codebreak"))) { flash("🔒 Codebreak Room: Lv." + need + " / Cần cấp " + need); speak("The Codebreak Room opens at level " + need + "."); return; }
      goRoom(C); } }];
    A = { P, bc, btex, orb, papers, station: { x: TX + 1.6, z: TZ + 3.8 } }; STATIONS.archive = A.station;   // station: chỗ đứng làm thí nghiệm (nhiệm vụ danh nhân)
    drawBoard();
  }
  function drawBoard() {   // bảng tiến độ: % danh nhân đã khôi phục (TẠM: theo chiêu đã học)
    if (!A) return; let n = 0, all = 36;
    try { if (typeof SCHOLAR_HALL !== "undefined") { const L = SCHOLAR_HALL.list(), Ld = (save.combat && save.combat.learned) || {}; all = L.length || 36; n = L.filter(o => o.skills.some(id => Ld[id])).length; } } catch (e) {}
    const pct = Math.round(100 * n / Math.max(1, all)), x = A.bc.getContext("2d"), w = 512, h = 200;
    x.fillStyle = "#2b1d12"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c9a227"; x.lineWidth = 6; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = "#f0d48a"; x.font = "bold 34px Georgia, serif"; x.textAlign = "center"; x.fillText("HUMAN KNOWLEDGE RESTORED", w / 2, 62);
    x.fillStyle = "#4a3a2a"; x.fillRect(40, 92, w - 80, 36); x.fillStyle = "#3fbf6a"; x.fillRect(40, 92, (w - 80) * pct / 100, 36);
    x.fillStyle = "#fff6dc"; x.font = "bold 30px system-ui"; x.fillText(pct + "%  ·  " + n + " / " + all + " great minds", w / 2, 170); A.btex.needsUpdate = true;
  }
  let inside = false;
  function tick(dt, t) {
    const on = !!(A && typeof room !== "undefined" && room && room.P === A.P); if (on && !inside) drawBoard(); inside = on; if (!on) return;
    A.orb.rotation.y += dt * 0.25; A.orb.children[4].rotation.z += dt * 0.4;
    A.papers.forEach(sp => { const u = sp.userData; sp.position.set(u.x + Math.sin(t * 0.4 + u.ph) * 0.8, u.y + Math.sin(t * 0.7 + u.ph) * 0.5, u.z + Math.cos(t * 0.3 + u.ph) * 0.8); sp.material.rotation = Math.sin(t * 0.8 + u.ph) * 0.7; });
  }
  return { furnish, tick, station: () => A && A.station };
})();
INTERIORS["archivehall"] = { furnish: ARCHIVE_HALL.furnish, customWalls: true };
