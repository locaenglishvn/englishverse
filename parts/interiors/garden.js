/* EnglishVerse – nội thất SCIENCE GARDEN (layout: "gardenhall", 32 × 40 m, trần kính cao 9 m, 01/12). Mỗi nơi 1 file (xem docs/TEAM.md).
   NHÀ KÍNH sáng, tường kính vẽ cảnh đồng quê bên ngoài, trần kính thấy trời (bright: true). Toạ độ rx/rz tính từ giữa phòng, cửa ở rz +20:
     TOOLS (trước-trái): bàn làm vườn dài có kệ chậu, đồ nghề (xẻng nhỏ, găng, kéo tỉa, túi hạt, nhãn cắm, kính lúp lá).
     POND (trước-phải): hồ nhỏ viền đá, lá súng, hoa súng, ếch đá, cá koi + chuồn chuồn (chuyển động nhẹ qua TICKS).
     PEAS (sau-trái): 2 luống đậu Mendel leo giàn – TÍM (rx -12) và TRẮNG (rx -8), bảng đếm "3 purple : 1 white", bàn ươm cây, khay ươm.
       Chỗ nhặt nhiệm vụ Mendel (hạt đậu trắng): đứng tại rx -5.8, rz -13 (cạnh luống trắng). TRẠM THÍ NGHIỆM: STATIONS.garden = rx -10, rz -11 (khe giữa 2 luống).
     HERBS (sau-phải): 5 luống thuốc nam (sả, tía tô, gừng, ngải cứu, rau má), giá phơi thảo dược, bàn cối giã + nồi đất sắc thuốc, tủ thuốc nhiều ngăn.
       Chỗ nhặt nhiệm vụ Lãn Ông (sả + tía tô): đứng tại rx 5.8, rz -14.4 (giữa luống sả và luống tía tô).
   Vật chuyển động (bướm, cá, chuồn chuồn) nằm trong P.dyn, flag = true. Mọi vật khác là khối tĩnh (gộp khối). */
const GARDEN_HALL = (function () {
  let A = null;
  function furnish(P, g, cx, cz, W, D) {
    const H = (P.size || {}).h || 9, HW = W / 2, HD = D / 2, S = P.room.solids;
    const WH = 0xf8f9fa, WOOD = 0xb08968, DWOOD = 0x7f5539, SOIL = 0x5c4033, GREEN = 0x2f9e44, LG = 0x69db7c, STONE = 0x9c968c;
    const B = (w, h, d, c, x, y, z) => lb(g, w, h, d, c, cx + x, y, cz + z);
    const C = (rt, rb, h, c, x, y, z, seg) => lc(g, rt, rb, h, c, cx + x, y, cz + z, seg);
    const Sp = (r, c, x, y, z, sy, seg) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg || 8, 6), mat(c)); m.scale.y = sy || 1; m.position.set(cx + x, y, cz + z); g.add(m); return m; };
    const sol = (x, z, hw, hd) => S.push({ x: cx + x, z: cz + z, hw, hd });
    const wall = (tex, w, h, x, y, z, ry) => face(g, tex, w, h, cx + x, y, cz + z, ry);
    const GL = mat(0xcdeef5, { transparent: true, opacity: 0.45 });
    // ---- SÀN gạch xanh nhạt + lối sỏi giữa nhà ----
    const fl = skin(2, 2, 36, x => { x.fillStyle = "#e4ebe0"; x.fillRect(0, 0, 2, 2); x.fillStyle = "#cdd8c8"; x.fillRect(0, 0, 2, 0.04); x.fillRect(0, 0, 0.04, 2); x.fillRect(0, 1, 2, 0.02); x.fillRect(1, 0, 0.02, 2); });
    fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(W / 2, D / 2); g.children[0].material = new THREE.MeshLambertMaterial({ map: fl, emissive: 0x2f3a33 });
    const gr = skin(4, 4, 24, x => { x.fillStyle = "#d9c8a4"; x.fillRect(0, 0, 4, 4); for (let i = 0; i < 90; i++) { x.fillStyle = i % 2 ? "#c2ae86" : "#ece0c4"; x.fillRect((i * 0.37) % 4, (i * 0.71) % 4, 0.07, 0.05); } });
    gr.wrapS = gr.wrapT = THREE.RepeatWrapping; gr.repeat.set(1, D / 4);
    const path = new THREE.Mesh(new THREE.PlaneGeometry(4, D), new THREE.MeshLambertMaterial({ map: gr })); path.rotation.x = -Math.PI / 2; path.position.set(cx, 0.012, cz); path.userData.flat = true; g.add(path);
    // ---- TƯỜNG KÍNH: cảnh đồng quê bên ngoài + khung trắng; TRẦN KÍNH ----
    const wallMat = (len) => { const t = skin(4, H, 22, (x, w, h) => {
      const sk = x.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, "#8fd3ff"); sk.addColorStop(0.7, "#dff3ff"); sk.addColorStop(1, "#f4fbff"); x.fillStyle = sk; x.fillRect(0, 0, w, h);
      x.fillStyle = "#9ad39a"; x.beginPath(); x.moveTo(0, h - 3); x.quadraticCurveTo(w * 0.3, h - 4.4, w * 0.6, h - 3.2); x.quadraticCurveTo(w * 0.85, h - 2.6, w, h - 3.6); x.lineTo(w, h); x.lineTo(0, h); x.fill();
      x.fillStyle = "#5fb55f"; x.beginPath(); x.moveTo(0, h - 1.8); x.quadraticCurveTo(w * 0.5, h - 3, w, h - 1.6); x.lineTo(w, h); x.lineTo(0, h); x.fill();
      [[0.8, h - 2.4], [2.9, h - 2.1]].forEach(([tx, ty]) => { x.fillStyle = "#6d4c41"; x.fillRect(tx, ty - 0.6, 0.12, 0.8); x.fillStyle = "#2b8a3e"; x.beginPath(); x.arc(tx + 0.06, ty - 0.9, 0.5, 0, 7); x.fill(); });
      x.fillStyle = "rgba(255,255,255,.8)"; x.beginPath(); x.ellipse(2.4, 1.5, 0.9, 0.3, 0, 0, 7); x.ellipse(1.8, 1.6, 0.6, 0.25, 0, 0, 7); x.fill();
      x.strokeStyle = "#ffffff"; x.lineWidth = 0.1; for (let X = 0; X <= w; X += 2) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); } for (let Y = 2.2; Y < h; Y += 2.2) { x.beginPath(); x.moveTo(0, Y); x.lineTo(w, Y); x.stroke(); }
      x.fillStyle = "#e9ecef"; x.fillRect(0, h - 0.9, w, 0.9); x.fillStyle = "#ced4da"; x.fillRect(0, h - 0.95, w, 0.07); });
      t.wrapS = THREE.RepeatWrapping; t.repeat.set(len / 4, 1); return new THREE.MeshLambertMaterial({ map: t, emissive: 0x555e66 }); };
    [[0, -HD, 0, W], [-HW, 0, Math.PI / 2, D], [HW, 0, -Math.PI / 2, D], [0, HD, Math.PI, W]].forEach(([x, z, ry, len]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(len, H), wallMat(len)); m.position.set(cx + x, H / 2, cz + z); m.rotation.y = ry; m.userData.flat = true; g.add(m); });
    // cửa ra: khung cửa kính hai cánh trên tường trước
    wall(skin(4, 3.2, 40, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#e8fbff"; x.fillRect(0.12, 0.12, w - 0.24, h - 0.12); x.fillStyle = "#ffffff"; x.fillRect(w / 2 - 0.05, 0, 0.1, h); x.fillStyle = "#2f9e44"; x.fillRect(w / 2 - 0.3, 1.4, 0.07, 0.4); x.fillRect(w / 2 + 0.23, 1.4, 0.07, 0.4); }), 4, 3.2, 0, 1.6, HD - 0.04, Math.PI);
    const rt = skin(4, 4, 24, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = "#ffffff"; x.lineWidth = 0.12; x.strokeRect(0, 0, w, h); x.beginPath(); x.moveTo(0, 0); x.lineTo(w, h); x.moveTo(w, 0); x.lineTo(0, h); x.stroke(); });
    rt.wrapS = rt.wrapT = THREE.RepeatWrapping; rt.repeat.set(W / 4, D / 4);
    const roof = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: rt, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide })); roof.rotation.x = Math.PI / 2; roof.position.set(cx, H, cz); roof.userData.flat = true; g.add(roof);
    for (let z = -HD + 4; z < HD; z += 8) B(W, 0.14, 0.14, WH, 0, H - 0.1, z);
    // ---- đồ nhỏ ----
    function bench(x, z, len, dep, shelf) {
      B(len - 0.1, 0.8, dep - 0.1, WOOD, x, 0.42, z); B(len, 0.07, dep, DWOOD, x, 0.86, z); sol(x, z, len / 2 + 0.05, dep / 2 + 0.05);
      if (shelf) { [-1, 1].forEach(s => B(0.07, 1.4, 0.07, WOOD, x + s * (len / 2 - 0.2), 1.55, z - dep / 2 + 0.2)); B(len - 0.2, 0.05, 0.3, WOOD, x, 2.2, z - dep / 2 + 0.2);
        for (let i = 0; i < Math.floor((len - 1) / 0.9); i++) { const px = x - len / 2 + 0.8 + i * 0.9; C(0.12, 0.09, 0.18, 0xc2410c, px, 2.34, z - dep / 2 + 0.2, 8); Sp(0.17, i % 2 ? GREEN : LG, px, 2.6, z - dep / 2 + 0.2, 0.9); } }
    }
    function bed(x, z, w, d, hh) { B(w, hh || 0.45, d, WOOD, x, (hh || 0.45) / 2, z); B(w - 0.2, 0.05, d - 0.2, SOIL, x, (hh || 0.45) + 0.0, z); sol(x, z, w / 2 + 0.05, d / 2 + 0.05); }
    // ================= PEAS (sau-trái): 2 luống đậu leo giàn =================
    [[-12, 0xae3ec9, false], [-8, 0xffffff, true]].forEach(([x, c, white]) => {
      bed(x, -12.8, 1.6, 11.6);
      [-5.5, -2.75, 0, 2.75, 5.5].forEach(dz => B(0.08, 2.3, 0.08, WOOD, x, 1.4, -12.8 + dz)); B(0.05, 0.05, 11.6, WOOD, x, 2.5, -12.8); B(0.04, 0.04, 11.6, WOOD, x, 1.5, -12.8);
      for (let i = 0; i < 22; i++) { const z = -18.2 + i * 0.5; Sp(0.22, i % 2 ? GREEN : LG, x + (i % 2 ? 0.1 : -0.1), 0.9 + (i * 7 % 5) * 0.32, z, 1.3);
        if (i % 2 === 0) { Sp(0.13, c, x + (i % 4 ? 0.28 : -0.28), 1.0 + (i * 3 % 5) * 0.3, z + 0.1, 0.8); if (white) B(0.05, 0.05, 0.3, 0x82c91e, x + 0.22, 0.95 + (i % 3) * 0.3, z - 0.2); } }
    });
    // bảng đếm 3 purple : 1 white
    B(0.08, 2.0, 0.08, WOOD, -11.4, 1.0, -19.4); B(0.08, 2.0, 0.08, WOOD, -8.6, 1.0, -19.4);
    wall(skin(3.2, 1.9, 60, (x, w, h) => { x.fillStyle = "#5c4033"; x.fillRect(0, 0, w, h); x.fillStyle = "#2b6e44"; x.fillRect(0.1, 0.1, w - 0.2, h - 0.2); x.fillStyle = "#fff"; x.font = "bold 0.26px system-ui"; x.textAlign = "center"; x.fillText("3 purple : 1 white", w / 2, 0.5);
      for (let i = 0; i < 4; i++) { x.fillStyle = i < 3 ? "#ae3ec9" : "#ffffff"; x.beginPath(); x.arc(0.65 + i * 0.62, 1.1, 0.22, 0, 7); x.fill(); } x.fillStyle = "#ffe066"; x.font = "bold 0.2px system-ui"; x.fillText("Mendel's peas", w / 2, 1.65); }), 3.2, 1.9, -10, 2.1, -19.32, 0);
    sol(-10, -19.4, 1.6, 0.15);
    bench(-4.5, -18, 3.8, 1.2, false);
    [-5.5, -4.5, -3.5].forEach((x, i) => { if (i === 0) { for (let k = 0; k < 6; k++) Sp(0.05, 0x82c91e, x - 0.2 + (k % 3) * 0.2, 0.93, -18.1 + Math.floor(k / 3) * 0.2, 1); }   // hạt đậu
      if (i === 1) { B(0.8, 0.05, 0.5, 0x495057, x, 0.92, -18); for (let k = 0; k < 6; k++) { B(0.2, 0.1, 0.16, SOIL, x - 0.28 + (k % 3) * 0.28, 0.99, -18.1 + Math.floor(k / 3) * 0.2); Sp(0.06, LG, x - 0.28 + (k % 3) * 0.28, 1.1, -18.1 + Math.floor(k / 3) * 0.2, 1.4); } }
      if (i === 2) { B(0.9, 0.05, 0.55, 0x2b8a3e, x, 0.92, -18); for (let k = 0; k < 8; k++) { B(0.17, 0.1, 0.17, SOIL, x - 0.34 + (k % 4) * 0.23, 0.99, -18.12 + Math.floor(k / 4) * 0.25); Sp(0.05, GREEN, x - 0.34 + (k % 4) * 0.23, 1.07, -18.12 + Math.floor(k / 4) * 0.25, 1.2); } } });
    // chậu ươm + bình tưới (decor) cạnh bàn
    [[-7, -16.2], [-14.8, -18.5], [-14.8, -16.8]].forEach(([x, z], i) => { C(0.2, 0.15, 0.3, 0xc2410c, x, 0.15, z, 10); Sp(0.24, i ? LG : GREEN, x, 0.5, z, 0.9); });
    C(0.14, 0.12, 0.25, 0x1971c2, -2.7, 0.95, -18.3, 10); B(0.3, 0.03, 0.03, 0x1971c2, -2.5, 1.0, -18.3);
    // ================= HERBS (sau-phải): 5 luống thuốc nam =================
    const herbs = [["LEMONGRASS", -15.6], ["PERILLA", -13.2], ["GINGER", -10.8], ["MUGWORT", -8.4]];
    [-15.6, -13.2, -10.8, -8.4, -18.0].forEach(z => bed(10, z, 6, 1.4, 0.4));
    for (let i = 0; i < 16; i++) { const b = B(0.05, 1.0, 0.05, 0x8ce99a, 7.4 + (i % 8) * 0.7, 0.95, -15.6 + (i < 8 ? -0.3 : 0.3)); b.rotation.z = (i % 3 - 1) * 0.22; b.rotation.x = (i % 2 - 0.5) * 0.3; }   // sả
    for (let i = 0; i < 10; i++) Sp(0.28, i % 2 ? 0x7048e8 : 0x51cf66, 7.4 + i * 0.58, 0.68, -13.2 + (i % 2 - 0.5) * 0.4, 0.45);   // tía tô
    for (let i = 0; i < 8; i++) { const b = B(0.07, 0.8, 0.22, 0x74b816, 7.5 + i * 0.7, 0.9, -10.8 + (i % 2 - 0.5) * 0.4); b.rotation.z = (i % 3 - 1) * 0.15; } for (let i = 0; i < 4; i++) B(0.25, 0.1, 0.12, 0xe6c07b, 7.8 + i * 1.4, 0.48, -10.55);   // gừng
    for (let i = 0; i < 9; i++) Sp(0.3, 0x9bb59c, 7.4 + i * 0.65, 0.7, -8.4 + (i % 2 - 0.5) * 0.3, 0.9);   // ngải cứu
    for (let i = 0; i < 12; i++) { const d = C(0.16, 0.16, 0.03, 0x40c057, 7.4 + (i % 6) * 0.9, 0.45, -18.0 + (i < 6 ? -0.25 : 0.25), 10); }   // rau má
    herbs.concat([["PENNYWORT", -18.0]]).forEach(([nm, z]) => { const p = textPlate(nm, 1.2, 0.3, "#2b8a3e", "#ffffff"); p.position.set(cx + 6.85, 0.95, cz + z); p.rotation.y = -Math.PI / 2; g.add(p); B(0.04, 0.6, 0.04, WOOD, 6.9, 0.65, z + 0.0); });
    // giá phơi thảo dược
    [-1.6, 1.6].forEach(dx => B(0.08, 2.2, 0.08, WOOD, 9 + dx, 1.1, -5.5)); B(3.4, 0.06, 0.06, WOOD, 9, 2.1, -5.5); B(3.4, 0.06, 0.06, WOOD, 9, 1.6, -5.5); sol(9, -5.5, 1.8, 0.25);
    for (let i = 0; i < 8; i++) { B(0.1, 0.5, 0.08, i % 2 ? 0x8d6e63 : 0x82a35d, 7.6 + i * 0.4, 1.8, -5.5); B(0.2, 0.3, 0.1, i % 3 ? 0xa3b18a : 0x9c6644, 7.8 + i * 0.4, 1.3, -5.5); }
    // bàn cối giã + nồi đất sắc thuốc (tường phải)
    bench(14.9, -3, 4.0, 1.2, false);
    C(0.16, 0.1, 0.16, STONE, 14.9, 1.0, -4.0, 12); C(0.03, 0.04, 0.3, 0x7d8a8d, 14.8, 1.2, -4.0, 8).rotation.z = 0.5;   // cối + chày
    C(0.22, 0.2, 0.3, 0xb5651d, 14.9, 1.1, -2.0, 12); C(0.23, 0.23, 0.04, 0x8d4a12, 14.9, 1.28, -2.0, 12); B(0.06, 0.1, 0.35, 0x8d4a12, 14.6, 1.1, -2.0); B(0.3, 0.1, 0.3, 0x495057, 14.9, 0.94, -2.0);   // nồi đất trên bếp
    // tủ thuốc nhiều ngăn (tường phải)
    B(0.75, 2.3, 2.4, DWOOD, 15.5, 1.15, 1.6); sol(15.4, 1.6, 0.45, 1.25);
    wall(skin(2.4, 2.3, 40, (x, w, h) => { x.fillStyle = "#7f5539"; x.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) { x.fillStyle = "#a47148"; x.fillRect(0.08 + c * 0.46, 0.08 + r * 0.28, 0.4, 0.23); x.fillStyle = "#f1e3c8"; x.fillRect(0.2 + c * 0.46, 0.14 + r * 0.28, 0.16, 0.08); x.fillStyle = "#d4a373"; x.fillRect(0.26 + c * 0.46, 0.2 + r * 0.28, 0.05, 0.04); } }), 2.4, 2.3, 15.12, 1.15, 1.6, -Math.PI / 2);
    // ================= TOOLS (trước-trái) =================
    bench(-10, 15.5, 8.4, 1.4, true);
    C(0.025, 0.025, 0.16, 0x868e96, -13.2, 1.0, 15.5, 6); B(0.08, 0.02, 0.14, 0x868e96, -13.2, 0.93, 15.62);   // xẻng nhỏ
    B(0.2, 0.06, 0.12, 0x20c997, -11.9, 0.94, 15.5); B(0.2, 0.06, 0.12, 0x20c997, -11.8, 0.99, 15.55);   // găng
    B(0.04, 0.03, 0.22, 0xe03131, -10.7, 0.94, 15.5); B(0.04, 0.03, 0.22, 0xe03131, -10.7, 0.96, 15.5).rotation.y = 0.5;   // kéo tỉa
    B(0.2, 0.28, 0.04, 0xffd43b, -9.4, 1.05, 15.5); B(0.14, 0.12, 0.045, 0x2f9e44, -9.4, 1.08, 15.5);   // túi hạt
    B(0.04, 0.3, 0.015, 0xf1e3c8, -8.1, 1.05, 15.5); B(0.1, 0.07, 0.016, 0xffffff, -8.1, 1.15, 15.52);   // nhãn cắm
    C(0.07, 0.07, 0.015, 0x74c0fc, -6.9, 0.97, 15.5, 12); B(0.02, 0.02, 0.14, 0x343a40, -6.9, 0.97, 15.62);   // kính lúp lá
    B(0.1, 0.15, 0.1, 0x2f9e44, -6.9, 0.95, 15.4);
    [0, 1, 2].forEach(i => { B(0.05, 1.2, 0.05, WOOD, -14.8, 0.6, 12 + i * 0.01); });   // (cọc dựa tường)
    // bảng dụng cụ treo tường trái
    wall(skin(3, 1.8, 40, (x, w, h) => { x.fillStyle = "#a47148"; x.fillRect(0, 0, w, h); x.fillStyle = "#7f5539"; x.fillRect(0.05, 0.05, w - 0.1, h - 0.1); x.fillStyle = "#a47148"; x.fillRect(0.12, 0.12, w - 0.24, h - 0.24);
      x.strokeStyle = "#343a40"; x.lineWidth = 0.07; [0.6, 1.2, 1.8, 2.4].forEach((X, i) => { x.beginPath(); x.moveTo(X, 0.4); x.lineTo(X, 1.4); x.stroke(); x.fillStyle = ["#868e96", "#e03131", "#2f9e44", "#1971c2"][i]; x.fillRect(X - 0.15, 1.3, 0.3, 0.3); }); }), 3, 1.8, -15.9, 2.4, 12, Math.PI / 2);
    // ================= POND (trước-phải) =================
    const PX = 10.5, PZ = 12, PR = 3.5;
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, b = B(0.7, 0.35, 0.55, i % 2 ? 0x9c968c : 0x8a847a, PX + Math.cos(a) * PR, 0.18, PZ + Math.sin(a) * PR); b.rotation.y = -a; }
    const wt = new THREE.Mesh(new THREE.CircleGeometry(PR - 0.15, 28), mat(0x4dabf7, { transparent: true, opacity: 0.85 })); wt.rotation.x = -Math.PI / 2; wt.position.set(cx + PX, 0.2, cz + PZ); wt.userData.flat = true; g.add(wt);
    const wt2 = new THREE.Mesh(new THREE.CircleGeometry(PR + 0.35, 28), mat(0x6b8f71)); wt2.rotation.x = -Math.PI / 2; wt2.position.set(cx + PX, 0.012, cz + PZ); wt2.userData.flat = true; g.add(wt2);
    [[0, 0], [1.6, -1.0], [-1.5, 1.2], [1.2, 1.7], [-1.8, -1.4], [0.4, -2.0], [2.2, 0.6]].forEach(([dx, dz], i) => { C(0.38 + (i % 3) * 0.06, 0.38 + (i % 3) * 0.06, 0.03, 0x2f9e44, PX + dx, 0.23, PZ + dz, 14); });
    [[0, 0, 0xff8fab], [1.6, -1.0, 0xffffff], [-1.5, 1.2, 0xff8fab]].forEach(([dx, dz, c]) => { for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, p = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 5), mat(c)); p.position.set(cx + PX + dx + Math.cos(a) * 0.13, 0.4, cz + PZ + dz + Math.sin(a) * 0.13); p.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); g.add(p); } Sp(0.07, 0xffd43b, PX + dx, 0.32, PZ + dz, 1); });
    // ếch đá trên đá rìa hồ (phía tây) + vài cây lau
    B(0.9, 0.5, 0.8, 0x868e96, PX - PR - 0.2, 0.25, PZ); Sp(0.26, 0x6c757d, PX - PR - 0.2, 0.7, PZ, 0.75); Sp(0.14, 0x6c757d, PX - PR - 0.05, 0.85, PZ - 0.1, 1); Sp(0.14, 0x6c757d, PX - PR - 0.05, 0.85, PZ + 0.1, 1); Sp(0.05, 0x212529, PX - PR + 0.02, 0.92, PZ - 0.1, 1); Sp(0.05, 0x212529, PX - PR + 0.02, 0.92, PZ + 0.1, 1);
    [[PX + 2.8, PZ - 2.6], [PX + 3.2, PZ - 2.2], [PX - 2.8, PZ - 2.8]].forEach(([x, z], i) => { for (let k = 0; k < 4; k++) { const b = C(0.02, 0.02, 1.3 + k * 0.1, 0x74b816, x + k * 0.1, 0.8, z + (k % 2) * 0.1, 5); b.rotation.z = (k - 1.5) * 0.08; } C(0.05, 0.05, 0.25, 0x7f5539, x + 0.15, 1.5, z, 6); });
    sol(PX, PZ, PR + 0.3, 1.2); sol(PX, PZ, 2.7, 2.4); sol(PX, PZ, 1.2, PR + 0.3);
    const pt = textPlate("POND", 2.0, 0.5, "#1971c2", "#ffffff"); pt.position.set(cx + 15.9, 4.0, cz + 12); pt.rotation.y = -Math.PI / 2; g.add(pt);
    const hs = textPlate("HERBAL GARDEN", 3.6, 0.6, "#2b8a3e", "#ffffff"); hs.position.set(cx + 10, 6.0, cz - HD + 0.06); g.add(hs);
    const ps = textPlate("PEA GARDEN", 3.0, 0.6, "#7048e8", "#ffffff"); ps.position.set(cx - 10, 6.0, cz - HD + 0.06); g.add(ps);
    const ts = textPlate("GARDEN TOOLS", 3.2, 0.55, "#e8590c", "#ffffff"); ts.position.set(cx - 15.9, 5.0, cz + 15.5); ts.rotation.y = Math.PI / 2; g.add(ts);
    // cây to trong chậu dọc tường (trang trí)
    [[-14.7, 1.5], [-14.7, 6.5], [15.0, 7.5], [-14.7, -3]].forEach(([x, z], i) => { C(0.45, 0.35, 0.7, 0xc2410c, x, 0.35, z, 12); C(0.07, 0.07, 1.8, 0x6d4c41, x, 1.55, z, 6); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2, lf = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.5, 5), mat(k % 2 ? GREEN : LG)); lf.position.set(cx + x + Math.cos(a) * 0.5, 2.6, cz + z + Math.sin(a) * 0.5); lf.rotation.set(Math.sin(a) * 1.0, 0, -Math.cos(a) * 1.0); g.add(lf); } sol(x, z, 0.5, 0.5); });
    // ---- vật chuyển động (bướm, cá koi, chuồn chuồn) trong P.dyn ----
    const dyn = new THREE.Group(); g.add(dyn); P.dyn = dyn;
    const bf = [], wingM = [0xff922b, 0xfcc419, 0xcc5de8, 0x74c0fc, 0xff8fab].map(c => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
    for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.14), wingM[i]); m.userData = { flag: true, ph: i * 1.7, cx: [-9, -10, 8, 9, -4][i], cz: [-12, -6, -12, -4, 3][i], r: 2 + i * 0.4, y: 1.5 + (i % 3) * 0.5 }; dyn.add(m); bf.push(m); }
    const koi = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.16), mat(i ? 0xff922b : 0xf8f9fa)); m.userData = { flag: true, ph: i * 3, r: 1.8 + i * 0.8 }; m.position.y = 0.26; dyn.add(m); return m; });
    const dfly = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.04, 0.05), new THREE.MeshBasicMaterial({ color: 0x15aabf })); dfly.userData = { flag: true }; dyn.add(dfly);
    // ---- CHỖ BÀY TỪ VỰNG (toạ độ tuyệt đối; thứ tự khớp VOCAB.garden) ----
    const An = (x, y, z, sx, sz) => [cx + x, y, cz + z, cx + sx, cz + sz];
    P.anchors = {
      peas: [An(-8, 1.6, -10, -5.8, -10), An(-5.5, 1.1, -18, -5.5, -16.4), An(-12, 2.4, -10, -14.4, -10), An(-4.5, 1.3, -18, -4.5, -16.4), An(-12, 1.9, -15, -14.4, -15), An(-3.5, 1.3, -18, -3.5, -16.4), An(-10, 2.4, -19.3, -10, -17.4)],
      herbs: [An(8.0, 1.5, -15.6, 5.8, -15.6), An(8.0, 1.2, -13.2, 5.8, -13.2), An(8.0, 1.4, -10.8, 5.8, -10.8), An(8.0, 1.2, -8.4, 5.8, -8.4), An(8.0, 0.9, -18.0, 5.8, -18.0), An(14.9, 1.35, -4.0, 12.8, -4.0), An(14.9, 1.6, -2.0, 12.8, -2.0), An(15.1, 2.6, 1.6, 13.0, 1.6)],
      tools: [An(-13.2, 1.3, 15.5, -13.2, 13.6), An(-11.85, 1.2, 15.5, -11.85, 13.6), An(-10.7, 1.2, 15.5, -10.7, 13.6), An(-9.4, 1.4, 15.5, -9.4, 13.6), An(-8.1, 1.5, 15.5, -8.1, 13.6), An(-6.9, 1.3, 15.5, -6.9, 13.6)],
      pond: [An(PX, 0.8, PZ, PX, PZ - PR - 1.0), An(PX + 1.6, 0.6, PZ - 1.0, PX + PR + 1.2, PZ - 1.0), An(PX - PR - 0.2, 1.3, PZ, PX - PR - 1.5, PZ), An(PX - 1.0, 1.7, PZ + 1.6, PX - 1.0, PZ + PR + 1.6), An(PX + 1.5, 0.6, PZ + 1.7, PX + 1.5, PZ + PR + 1.6)]
    };
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    STATIONS.garden = { x: cx - 10, z: cz - 11 };   // trạm thí nghiệm nhiệm vụ (Mendel): khe giữa 2 luống đậu
    g.traverse(o => { if (o.isMesh && o.position.y > 3.5 && !(o.userData && o.userData.flag)) o.userData.flat = true; });
    A = { P, cx, cz, bf, koi, dfly, PX, PZ };
  }
  TICKS.push((dt, t) => {
    if (!A || typeof room === "undefined" || !room || room.P !== A.P) return;
    A.bf.forEach(m => { const u = m.userData, a = t * 0.5 + u.ph; m.position.set(A.cx + u.cx + Math.cos(a) * u.r, u.y + Math.sin(t * 2 + u.ph) * 0.2, A.cz + u.cz + Math.sin(a * 1.3) * u.r); m.rotation.y = -a; m.scale.x = 0.6 + Math.abs(Math.sin(t * 9 + u.ph)) * 0.6; });
    A.koi.forEach(m => { const u = m.userData, a = t * 0.5 * (u.r > 2 ? -1 : 1) + u.ph; m.position.set(A.cx + A.PX + Math.cos(a) * u.r, 0.26, A.cz + A.PZ + Math.sin(a) * u.r); m.rotation.y = -a + (u.r > 2 ? Math.PI : 0); });
    A.dfly.position.set(A.cx + A.PX + Math.sin(t * 0.7) * 2 + 0.5, 1.0 + Math.sin(t * 3) * 0.1, A.cz + A.PZ + Math.cos(t * 0.9) * 1.8); A.dfly.rotation.y = t * 0.7;
  });
  return { furnish };
})();
INTERIORS["gardenhall"] = { furnish: GARDEN_HALL.furnish, customWalls: true, bright: true };
