/* EnglishVerse – nội thất SCIENCE LAB (layout: "labhall", 30 × 40 m, trần 8 m, 30/11). Mỗi nơi 1 file (xem docs/TEAM.md).
   Phòng thí nghiệm sáng, sàn gạch trắng, tường ốp xanh ngọc, trần có đèn panel. Đi từ cửa (nam, z+) vào, toạ độ rx/rz tính từ giữa phòng:
     AN TOÀN (gần cửa): giá áo blouse + kính + tạp dề (tường trái), nước rửa tay, vòi rửa mắt, bình cứu hoả, tủ cấp cứu, chăn chữa cháy, vòi sen khẩn cấp, bộ xử lý tràn đổ (tường phải).
     HOÁ (trái): 2 tủ hút khí, bảng tuần hoàn lớn, bàn đảo có kệ trên (giá ống nghiệm, bình tam giác, đèn Bunsen, phễu, can nước cất).
     LÝ (phải): bàn đảo (nam châm móng ngựa, ống tia X cổ kiểu Röntgen, âm thoa, pin, thấu kính, con lắc), bàn ánh sáng (đèn + lăng kính + dải 7 màu),
       BÀN ĐUN SỮA có nhiệt kế lớn (chỗ nhặt nhiệm vụ Pasteur: đứng tại rx 11, rz -6.5).
     SINH (cuối phòng): bàn kính hiển vi dài có kệ, tủ ấm, tủ an toàn sinh học, kệ lọ mẫu, BÀN ĐĨA PETRI BỪA BỘN (chỗ nhặt nhiệm vụ Fleming: đứng tại rx 3.8, rz -14), bàn nuôi cấy thứ hai.
   Mọi vật là khối tĩnh (gộp khối khi tải) → ít lần vẽ. Chất liệu dùng chung qua mat(). */
const LAB_HALL = (function () {
  function furnish(P, g, cx, cz, W, D) {
    const H = (P.size || {}).h || 8, HW = W / 2, HD = D / 2, S = P.room.solids;
    const WH = 0xf1f3f5, TEAL = 0x0b7285, CY = 0x15aabf, STEEL = 0xced4da, DARK = 0x343a40, WOODC = 0xc9a27e, GREY = 0x868e96, TOP = 0x3a444c;
    const GL = mat(0xbfe9f5, { transparent: true, opacity: 0.5 });
    const LIQ = [0xff6b6b, 0x51cf66, 0x339af0, 0xfcc419, 0xcc5de8, 0xff922b];
    const B = (w, h, d, c, x, y, z) => lb(g, w, h, d, c, cx + x, y, cz + z);   // hộp, toạ độ tính từ giữa phòng
    const C = (rt, rb, h, c, x, y, z, seg) => lc(g, rt, rb, h, c, cx + x, y, cz + z, seg);
    const sol = (x, z, hw, hd) => S.push({ x: cx + x, z: cz + z, hw, hd });
    const wall = (tex, w, h, x, y, z, ry) => face(g, tex, w, h, cx + x, y, cz + z, ry);   // ảnh dán tường
    // ---- SÀN gạch trắng + vạch lối đi, TRẦN panel đèn ----
    const fl = skin(2, 2, 40, x => { x.fillStyle = "#eef1f3"; x.fillRect(0, 0, 2, 2); x.fillStyle = "#cfd6db"; x.fillRect(0, 0, 2, 0.04); x.fillRect(0, 0, 0.04, 2); x.fillRect(0, 1, 2, 0.02); x.fillRect(1, 0, 0.02, 2); x.fillStyle = "#e3e8ec"; x.fillRect(0.04, 0.04, 0.96, 0.96); x.fillRect(1.02, 1.02, 0.96, 0.96); });
    fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(W / 2, D / 2); g.children[0].material = new THREE.MeshLambertMaterial({ map: fl, emissive: 0x4a5258 });   // sàn sáng hơn (tự phát sáng nhẹ)
    const path = new THREE.Mesh(new THREE.PlaneGeometry(0.16, D - 4), mat(0x15aabf)); path.rotation.x = -Math.PI / 2; path.position.set(cx - 2.6, 0.012, cz); path.userData.flat = true; g.add(path);
    const path2 = path.clone(); path2.position.x = cx + 2.6; g.add(path2);
    const ct = skin(4, 4, 24, x => { x.fillStyle = "#f4f6f7"; x.fillRect(0, 0, 4, 4); x.fillStyle = "#dfe4e8"; x.fillRect(0, 0, 4, 0.05); x.fillRect(0, 0, 0.05, 4); x.fillStyle = "#fffbe6"; x.fillRect(0.6, 1.2, 2.8, 1.6); x.strokeStyle = "#c9d1d6"; x.lineWidth = 0.05; x.strokeRect(0.6, 1.2, 2.8, 1.6); });
    ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.repeat.set(W / 4, D / 4);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: ct, side: THREE.DoubleSide })); ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, H, cz); ceil.userData.flat = true; g.add(ceil);
    // ---- TƯỜNG: ốp xanh ngọc phía dưới, cửa sổ lớn, tường sau/trước ----
    const wallMat = (len, kind) => { const t = skin(4, H, 24, (x, w, h) => {
      x.fillStyle = "#f8f9fa"; x.fillRect(0, 0, w, h);
      x.fillStyle = "#0b7285"; x.fillRect(0, h - 1.15, w, 1.15); x.fillStyle = "#15aabf"; x.fillRect(0, h - 1.2, w, 0.07); x.fillStyle = "rgba(255,255,255,.13)"; for (let X = 0; X < w; X += 0.5) x.fillRect(X, h - 1.15, 0.03, 1.15);
      x.fillStyle = "#dee2e6"; x.fillRect(0, 0, w, 0.12);
      if (kind !== "front") { const gr = x.createLinearGradient(0, 1.6, 0, 4.8); gr.addColorStop(0, "#9fdcf7"); gr.addColorStop(1, "#e3f6ff"); x.fillStyle = "#0b7285"; x.fillRect(0.55, 1.5, 2.9, 3.4); x.fillStyle = gr; x.fillRect(0.7, 1.65, 2.6, 3.1);
        x.fillStyle = "#74c69d"; x.fillRect(0.7, 4.2, 2.6, 0.55); x.fillStyle = "#40916c"; x.beginPath(); x.arc(1.5, 4.25, 0.55, Math.PI, 0); x.arc(2.5, 4.3, 0.45, Math.PI, 0); x.fill(); x.fillStyle = "#0b7285"; x.fillRect(1.97, 1.5, 0.06, 3.4); x.fillRect(0.55, 3.1, 2.9, 0.06); }
      else { x.fillStyle = "#e9ecef"; x.fillRect(0, h - 1.15, w, 0); } });
      t.wrapS = THREE.RepeatWrapping; t.repeat.set(len / 4, 1); return new THREE.MeshLambertMaterial({ map: t, emissive: 0x3a4046 }); };
    [[0, -HD, 0, W, "back"], [-HW, 0, Math.PI / 2, D, "side"], [HW, 0, -Math.PI / 2, D, "side"]].forEach(([x, z, ry, len, k]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(len, H), wallMat(len, k)); m.position.set(cx + x, H / 2, cz + z); m.rotation.y = ry; m.userData.flat = true; g.add(m); });
    // tường trước: cửa kính trượt ở giữa (khớp cửa ra, cửa rộng 3,2 m)
    const frontT = skin(W, H, 24, (x, w, h) => { x.fillStyle = "#f8f9fa"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b7285"; x.fillRect(0, h - 1.15, w, 1.15); x.fillStyle = "#15aabf"; x.fillRect(0, h - 1.2, w, 0.07); x.fillStyle = "#dee2e6"; x.fillRect(0, 0, w, 0.12);
      const dx = w / 2 - 1.8, dy = h - 3.3; x.fillStyle = "#0b7285"; x.fillRect(dx - 0.2, dy - 0.2, 4.0, 3.5); const gr = x.createLinearGradient(0, dy, 0, dy + 3.3); gr.addColorStop(0, "#ddf4ff"); gr.addColorStop(1, "#fffbe6"); x.fillStyle = gr; x.fillRect(dx, dy, 3.6, 3.3);
      x.fillStyle = "rgba(143,216,234,.5)"; x.fillRect(dx, dy, 1.7, 3.3); x.fillRect(dx + 1.9, dy, 1.7, 3.3); x.fillStyle = "#0b7285"; x.fillRect(dx + 1.7, dy, 0.2, 3.3); x.fillStyle = "#ffd43b"; x.fillRect(dx, dy + 2.9, 3.6, 0.08);
      [3.2, 6.4, w - 6.4 - 2.9, w - 3.2 - 2.9].forEach(X => { x.fillStyle = "#0b7285"; x.fillRect(X - 0.1, 1.9, 3.1, 2.9); x.fillStyle = "#cdeff7"; x.fillRect(X, 2.0, 2.9, 2.7); });
      x.fillStyle = "#e03131"; x.fillRect(w / 2 + 3.2, h - 3.0, 0.9, 0.5); x.fillStyle = "#fff"; x.font = "bold 0.3px system-ui"; x.textAlign = "center"; x.fillText("EXIT", w / 2 + 3.65, h - 2.62); });
    const fw = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshLambertMaterial({ map: frontT, emissive: 0x3a4046 })); fw.position.set(cx, H / 2, cz + HD); fw.rotation.y = Math.PI; fw.userData.flat = true; g.add(fw);
    // ---- BÀN THÍ NGHIỆM: dọc theo trục z (alongZ) hoặc x ----
    function bench(x, z, len, dep, alongZ, shelf) {
      const w = alongZ ? dep : len, d = alongZ ? len : dep;
      B(w - 0.1, 0.84, d - 0.1, WH, x, 0.45, z); B(w, 0.07, d, TOP, x, 0.88, z); B(w - 0.2, 0.1, d - 0.2, TEAL, x, 0.05, z);
      sol(x, z, w / 2 + 0.05, d / 2 + 0.05);
      if (shelf) { [-1, 1].forEach(s => { const px = alongZ ? x : x + s * (len / 2 - 0.2), pz = alongZ ? z + s * (len / 2 - 0.2) : z; B(0.06, 1.3, 0.06, STEEL, px, 1.55, pz); });
        B(alongZ ? 0.34 : len - 0.3, 0.05, alongZ ? len - 0.3 : 0.34, STEEL, x, 2.15, z);
        for (let i = 0; i < Math.floor((len - 1) / 0.35); i++) { const o = -len / 2 + 0.8 + i * 0.35; C(0.07, 0.07, 0.24, i % 3 === 0 ? GL : LIQ[i % 6], alongZ ? x : x + o, 2.3, alongZ ? z + o : z, 8); C(0.03, 0.03, 0.06, DARK, alongZ ? x : x + o, 2.45, alongZ ? z + o : z, 6); } }
    }
    // ---- ĐỒ NHỎ ----
    const flask = (x, y, z, c, s) => { s = s || 1; C(0.03 * s, 0.11 * s, 0.2 * s, GL, x, y + 0.1 * s, z, 12); C(0.05 * s, 0.095 * s, 0.08 * s, c, x, y + 0.045 * s, z, 12); C(0.03 * s, 0.03 * s, 0.1 * s, GL, x, y + 0.25 * s, z, 8); };
    const beaker = (x, y, z, c) => { C(0.07, 0.07, 0.15, GL, x, y + 0.075, z, 10); C(0.06, 0.06, 0.08, c, x, y + 0.04, z, 10); };
    const tubes = (x, y, z, n) => { B(0.7, 0.04, 0.14, WOODC, x, y + 0.14, z); B(0.7, 0.03, 0.14, WOODC, x, y + 0.03, z); [-0.32, 0.32].forEach(dx => B(0.03, 0.14, 0.12, WOODC, x + dx, y + 0.08, z));
      for (let i = 0; i < n; i++) { const tx = x - 0.28 + i * (0.56 / (n - 1)); C(0.022, 0.022, 0.19, GL, tx, y + 0.11, z, 8); C(0.016, 0.016, 0.08 + (i % 3) * 0.03, LIQ[i % 6], tx, y + 0.06, z, 8); } };
    const petri = (x, y, z, c, dots) => { C(0.09, 0.09, 0.022, GL, x, y + 0.011, z, 14); C(0.082, 0.082, 0.012, c, x, y + 0.012, z, 14); for (let i = 0; i < (dots || 0); i++) { const a = i * 2.3, r = 0.02 + (i % 3) * 0.02; C(0.009, 0.009, 0.006, 0x5c3a1e, x + Math.cos(a) * r, y + 0.021, z + Math.sin(a) * r, 5); } };
    const micro = (x, y, z, ry) => { const m = new THREE.Group(); m.position.set(cx + x, y, cz + z); m.rotation.y = ry || 0; g.add(m);
      lb(m, 0.2, 0.035, 0.26, DARK, 0, 0.018, 0); lb(m, 0.05, 0.38, 0.06, DARK, 0, 0.2, -0.1); lb(m, 0.16, 0.02, 0.14, STEEL, 0, 0.14, 0.02);
      const t = lc(m, 0.03, 0.03, 0.28, STEEL, 0, 0.36, -0.02, 10); t.rotation.x = -0.35; lc(m, 0.022, 0.022, 0.09, DARK, 0, 0.52, -0.1, 8).rotation.x = -0.35; lc(m, 0.015, 0.02, 0.08, STEEL, 0, 0.19, 0.04, 8); };
    const bunsen = (x, y, z) => { C(0.07, 0.09, 0.03, DARK, x, y + 0.015, z, 12); C(0.018, 0.018, 0.2, STEEL, x, y + 0.13, z, 8); C(0.02, 0.02, 0.05, DARK, x, y + 0.07, z, 8);
      const f = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.14, 8), new THREE.MeshBasicMaterial({ color: 0x4dabf7 })); f.position.set(cx + x, y + 0.3, cz + z); g.add(f); const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.08, 8), new THREE.MeshBasicMaterial({ color: 0xffd43b })); f2.position.set(cx + x, y + 0.28, cz + z); g.add(f2); };
    const bottle = (x, y, z, c, h) => { C(0.045, 0.05, h || 0.2, GL, x, y + (h || 0.2) / 2, z, 8); C(0.04, 0.045, (h || 0.2) * 0.55, c, x, y + (h || 0.2) * 0.28, z, 8); C(0.02, 0.02, 0.04, DARK, x, y + (h || 0.2) + 0.02, z, 6); };
    // ================= KHU AN TOÀN (gần cửa) =================
    // giá áo blouse + kính + tạp dề dọc tường trái
    B(0.06, 2.6, 6.6, WOODC, -14.9, 1.5, 15.3); B(0.5, 0.06, 6.6, WOODC, -14.65, 2.85, 15.3); B(0.12, 0.05, 6.4, STEEL, -14.55, 2.0, 15.3);
    [0, 1, 2, 3, 4].forEach(i => { const z = 12.6 + i * 1.3; B(0.12, 1.0, 0.5, WH, -14.5, 1.45, z); B(0.1, 0.5, 0.12, WH, -14.5, 1.65, z - 0.3); B(0.1, 0.5, 0.12, WH, -14.5, 1.65, z + 0.3); B(0.08, 0.14, 0.2, 0xff8787 - (i % 2) * 0x101000, -14.45, 1.95, z); });   // áo blouse (5 cái)
    for (let i = 0; i < 4; i++) { const z = 12.9 + i * 1.6; C(0.09, 0.09, 0.03, DARK, -14.45, 2.5, z, 10); C(0.09, 0.09, 0.03, DARK, -14.45, 2.5, z + 0.4, 10); B(0.06, 0.08, 0.5, 0x339af0, -14.45, 2.5, z + 0.2); }   // kính bảo hộ treo
    B(0.4, 0.05, 6.4, STEEL, -14.6, 0.7, 15.3); for (let i = 0; i < 4; i++) { const z = 12.9 + i * 1.6; B(0.3, 0.2, 0.3, 0x74c0fc, -14.6, 0.83, z); B(0.3, 0.01, 0.1, 0xffffff, -14.6, 0.94, z); }   // hộp khẩu trang / găng
    sol(-14.5, 15.3, 0.5, 3.3);
    // nước rửa tay cạnh cửa (tường trước)
    B(0.16, 0.34, 0.1, WH, -5.5, 1.35, 19.93); B(0.1, 0.12, 0.08, 0x15aabf, -5.5, 1.1, 19.88);
    // vòi rửa mắt (tường phải)
    B(0.5, 0.9, 0.12, 0x2f9e44, 14.92, 1.5, 18); B(0.5, 0.1, 0.55, STEEL, 14.65, 1.0, 18); B(0.4, 0.07, 0.4, STEEL, 14.7, 0.92, 18); [-0.12, 0.12].forEach(dz => C(0.03, 0.03, 0.1, 0x37b24d, 14.5, 1.1, 18 + dz, 8));
    wall(skin(1.0, 0.7, 60, (x, w, h) => { x.fillStyle = "#2f9e44"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.font = "bold 0.16px system-ui"; x.textAlign = "center"; x.fillText("EYE WASH", w / 2, 0.2); x.beginPath(); x.arc(0.5, 0.45, 0.15, 0, 7); x.fill(); x.fillStyle = "#2f9e44"; x.beginPath(); x.arc(0.5, 0.45, 0.07, 0, 7); x.fill(); }), 1.0, 0.7, 14.85, 2.5, 18, -Math.PI / 2);
    sol(14.6, 18, 0.5, 0.7);
    // bình cứu hoả + biển, tủ cấp cứu (tường phải)
    C(0.1, 0.1, 0.55, 0xe03131, 14.72, 1.2, 15.4, 12); C(0.04, 0.05, 0.1, DARK, 14.72, 1.52, 15.4, 8); B(0.12, 0.04, 0.18, DARK, 14.64, 1.55, 15.4);
    wall(skin(0.6, 0.6, 60, (x, w, h) => { x.fillStyle = "#e03131"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.fillRect(0.12, 0.2, 0.36, 0.2); x.fillStyle = "#e03131"; x.fillRect(0.18, 0.25, 0.24, 0.1); }), 0.6, 0.6, 14.9, 2.3, 15.4, -Math.PI / 2);
    B(0.22, 0.8, 0.8, WH, 14.85, 1.5, 13.6);
    wall(skin(0.8, 0.8, 60, (x, w, h) => { x.fillStyle = "#f8f9fa"; x.fillRect(0, 0, w, h); x.fillStyle = "#2f9e44"; x.fillRect(0.3, 0.12, 0.2, 0.56); x.fillRect(0.12, 0.3, 0.56, 0.2); x.strokeStyle = "#adb5bd"; x.lineWidth = 0.02; x.strokeRect(0.02, 0.02, 0.76, 0.76); }), 0.8, 0.8, 14.73, 1.5, 13.6, -Math.PI / 2);
    // chăn chữa cháy (hộp đỏ), vòi sen khẩn cấp, bộ xử lý tràn đổ
    B(0.2, 0.34, 0.4, 0xe03131, 14.88, 1.5, 11.8); B(0.2, 0.05, 0.42, 0xfff3bf, 14.88, 1.7, 11.8); sol(14.8, 11.8, 0.2, 0.3);
    C(0.05, 0.05, H - 3.6, STEEL, 13.4, (H + 3.6) / 2, 9, 8); C(0.34, 0.2, 0.14, STEEL, 13.4, 3.55, 9, 14); B(0.02, 0.9, 0.02, STEEL, 13.0, 2.9, 9); B(0.3, 0.03, 0.03, STEEL, 13.0, 2.4, 9);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.75, 24), mat(0xffd43b, { side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.set(cx + 13.4, 0.015, cz + 9); ring.userData.flat = true; g.add(ring);
    sol(13.4, 9, 0.2, 0.2);
    C(0.22, 0.2, 0.42, 0xffd43b, 14.0, 0.22, 6.8, 14); C(0.23, 0.23, 0.05, DARK, 14.0, 0.45, 6.8, 14); B(0.1, 0.14, 0.02, 0xe03131, 13.8, 0.3, 6.58); sol(14.0, 6.8, 0.3, 0.3);
    // biển báo nguy hiểm sinh học + tên khu
    wall(skin(1.2, 1.2, 50, (x, w, h) => { x.fillStyle = "#ffd43b"; x.beginPath(); x.moveTo(0.6, 0.05); x.lineTo(1.15, 1.1); x.lineTo(0.05, 1.1); x.closePath(); x.fill(); x.strokeStyle = "#343a40"; x.lineWidth = 0.06; x.stroke(); x.fillStyle = "#343a40"; x.fillRect(0.56, 0.4, 0.08, 0.4); x.beginPath(); x.arc(0.6, 0.92, 0.05, 0, 7); x.fill(); }), 1.2, 1.2, -9, 4.5, 19.9, Math.PI);
    const sg = textPlate("SAFETY FIRST", 3.4, 0.55, "#0b7285", "#ffffff"); sg.position.set(cx + 14.88, 4.2, cz + 15.5); sg.rotation.y = -Math.PI / 2; g.add(sg);
    const sg2 = textPlate("SAFETY", 2.2, 0.5, "#2f9e44", "#ffffff"); sg2.position.set(cx - 14.88, 3.4, cz + 15.3); sg2.rotation.y = Math.PI / 2; g.add(sg2);
    // ================= KHU HOÁ (trái) =================
    [-0.4, 2.2].forEach(z => {   // 2 tủ hút khí
      B(1.1, 0.84, 2.4, WH, -14.4, 0.45, z); B(1.12, 0.07, 2.42, TOP, -14.4, 0.88, z); B(1.1, 0.5, 2.4, WH, -14.4, 2.85, z); B(0.05, 1.62, 2.4, 0x495057, -14.88, 1.72, z);
      [-1, 1].forEach(s => B(1.1, 1.62, 0.07, WH, -14.4, 1.72, z + s * 1.17)); B(0.04, 1.05, 2.3, GL, -13.9, 1.85, z); B(0.06, 0.14, 2.38, STEEL, -13.88, 1.28, z);
      C(0.3, 0.3, H - 3.1, STEEL, -14.55, (H + 3.1) / 2, z, 12); B(0.03, 0.2, 0.5, 0x51cf66, -13.88, 2.7, z); sol(-14.4, z, 0.58, 1.22);
      flask(-14.5, 0.92, z - 0.4, LIQ[0]); beaker(-14.5, 0.92, z + 0.4, LIQ[2]); });
    // bảng tuần hoàn lớn + bàn dọc tường
    const pt = skin(6.4, 3.6, 70, (x, w, h) => { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b7285"; x.fillRect(0, 0, w, 0.5); x.fillStyle = "#fff"; x.font = "bold 0.32px system-ui"; x.textAlign = "center"; x.fillText("PERIODIC TABLE OF THE ELEMENTS", w / 2, 0.36);
      const cols = ["#ffa94d", "#ffd43b", "#b2f2bb", "#74c0fc", "#d0bfff", "#ffc9c9", "#e9ecef"], cw = (w - 0.4) / 18, chh = 0.3, SYM = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Fe Cu Zn Ag Au Hg Pb Sn Ni Co Ti Cr".split(" ");
      for (let r = 0; r < 7; r++) for (let c = 0; c < 18; c++) { if (r === 0 && c > 0 && c < 17) continue; if (r < 3 && c > 1 && c < 12) continue; const k = (c * 3 + r * 5) % cols.length, X = 0.2 + c * cw, Y = 0.65 + r * (chh + 0.04);
        x.fillStyle = r === 0 ? cols[c ? 1 : 0] : c === 0 ? cols[0] : c === 1 ? cols[1] : c > 11 ? cols[2 + (c % 3)] : cols[k]; x.fillRect(X, Y, cw - 0.03, chh);
        x.fillStyle = "#212529"; x.font = "bold 0.14px system-ui"; x.fillText(SYM[(r * 18 + c) % SYM.length], X + cw / 2, Y + 0.2); }
      for (let r = 0; r < 2; r++) for (let c = 0; c < 14; c++) { x.fillStyle = cols[5 - r]; x.fillRect(0.2 + (c + 2.5) * cw, 3.0 + r * 0.32 - 0.1, cw - 0.03, chh - 0.04); } });
    wall(pt, 6.4, 3.6, -14.93, 4.2, -6.8, Math.PI / 2); B(0.1, 0.1, 6.6, DARK, -14.9, 2.35, -6.8);
    B(0.7, 0.84, 4.8, WH, -14.55, 0.45, -6.8); B(0.74, 0.07, 4.84, TOP, -14.55, 0.88, -6.8); sol(-14.55, -6.8, 0.4, 2.45);
    bottle(-14.5, 0.92, -8.2, LIQ[1]); bottle(-14.5, 0.92, -7.8, LIQ[3]); beaker(-14.5, 0.92, -6.4, LIQ[4]); flask(-14.5, 0.92, -5.7, LIQ[5], 0.9); tubes(-14.5, 0.92, -5.0, 5);
    // bàn đảo hoá có kệ trên (x = -8.5, z -1 … 6)
    bench(-8.5, 2.5, 7.2, 1.6, true, true);
    tubes(-8.5, 0.92, -0.2, 6); flask(-8.5, 0.92, 1.3, LIQ[0]); flask(-8.2, 0.92, 1.0, LIQ[2], 0.8); bunsen(-8.5, 0.92, 2.6);
    C(0.1, 0.02, 0.1, GL, -8.5, 1.0, 3.9, 12); C(0.015, 0.015, 0.1, GL, -8.5, 0.93, 3.9, 6); beaker(-8.5, 0.92, 4.1, LIQ[1]);
    C(0.18, 0.18, 0.5, 0x91d5ff, -8.5, 1.17, 5.3, 12); C(0.08, 0.14, 0.12, 0x91d5ff, -8.5, 1.48, 5.3, 12); C(0.06, 0.06, 0.06, 0x1971c2, -8.5, 1.57, 5.3, 8);   // can nước cất
    wall(skin(0.5, 0.3, 80, (x, w, h) => { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.fillStyle = "#1971c2"; x.font = "bold 0.1px system-ui"; x.textAlign = "center"; x.fillText("DISTILLED", w / 2, 0.13); x.fillText("WATER", w / 2, 0.25); }), 0.3, 0.2, -8.5, 1.15, 5.48, 0);
    // bàn chuẩn bị 2 (cạnh cửa trái) với chậu rửa + hộp găng
    B(0.7, 0.84, 3.6, WH, -14.55, 0.45, 6.4); B(0.74, 0.07, 3.64, TOP, -14.55, 0.88, 6.4); B(0.4, 0.06, 0.8, STEEL, -14.5, 0.9, 6.4); C(0.03, 0.03, 0.4, STEEL, -14.8, 1.1, 6.4, 8); B(0.3, 0.03, 0.03, STEEL, -14.65, 1.3, 6.4); sol(-14.55, 6.4, 0.4, 1.85);
    [0, 1, 2].forEach(i => B(0.22, 0.12, 0.14, [0x74c0fc, 0xe599f7, 0xffd43b][i], -14.5, 0.99, 7.3 + i * 0.3));
    const cs = textPlate("CHEMISTRY", 3.4, 0.6, "#0b7285", "#ffffff"); cs.position.set(cx - 14.88, 6.6, cz + 1); cs.rotation.y = Math.PI / 2; g.add(cs);
    // ================= KHU LÝ (phải) =================
    bench(8.5, 0.5, 7.6, 1.6, true, false);
    // nam châm móng ngựa + mạt sắt
    { const m = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 8, 16, Math.PI), mat(0xe03131)); m.rotation.z = 0; m.position.set(cx + 8.5, 1.1, cz - 2.6); m.rotation.y = Math.PI / 2; g.add(m); [-0.11, 0.11].forEach(d => B(0.07, 0.05, 0.07, STEEL, 8.5, 0.96, -2.6 + d)); const s = [0, 1, 2, 3, 4, 5].map(i => B(0.012, 0.012, 0.012, 0x212529, 8.4 + (i % 3) * 0.05, 0.93, -2.4 + (i % 2) * 0.05)); }
    // ống tia X cổ (kiểu Röntgen): bóng thuỷ tinh + hai điện cực + đế gỗ + cuộn dây
    B(0.5, 0.08, 0.3, WOODC, 8.5, 0.96, -1.3); { const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), GL); bulb.position.set(cx + 8.5, 1.22, cz - 1.3); g.add(bulb); }
    C(0.015, 0.015, 0.28, STEEL, 8.35, 1.22, -1.3, 6).rotation.z = Math.PI / 2; C(0.015, 0.015, 0.28, STEEL, 8.65, 1.22, -1.3, 6).rotation.z = Math.PI / 2; B(0.04, 0.12, 0.04, 0xc2b280, 8.5, 1.22, -1.3);
    C(0.05, 0.05, 0.12, 0xb87333, 8.5, 1.04, -1.0, 10); const xg = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0x74f0a7 })); xg.position.set(cx + 8.5, 1.22, cz - 1.3); g.add(xg);
    // âm thoa, pin, thấu kính, con lắc
    B(0.03, 0.2, 0.018, STEEL, 8.5, 1.1, -0.15); B(0.018, 0.2, 0.018, STEEL, 8.55, 1.13, 0.0); B(0.018, 0.2, 0.018, STEEL, 8.55, 1.13, -0.3); B(0.016, 0.1, 0.016, STEEL, 8.5, 1.0, -0.15); B(0.18, 0.04, 0.12, WOODC, 8.5, 0.96, -0.15);
    [-0.14, 0, 0.14].forEach((d, i) => { C(0.035, 0.035, 0.14, i === 1 ? 0xf59f00 : 0x343a40, 8.5, 1.0, 0.85 + d + 0.14, 10); C(0.012, 0.012, 0.02, STEEL, 8.5, 1.09, 0.99 + d, 6); });
    B(0.3, 0.03, 0.2, DARK, 8.5, 0.94, 2.0); { const ln = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), GL); ln.scale.set(1, 1, 0.3); ln.position.set(cx + 8.5, 1.18, cz + 2.0); ln.rotation.y = Math.PI / 2; g.add(ln); B(0.01, 0.2, 0.24, STEEL, 8.5, 1.12, 2.0).visible = true; B(0.04, 0.22, 0.04, DARK, 8.5, 1.05, 2.0); }
    [-1, 1].forEach(s => B(0.04, 0.55, 0.04, STEEL, 8.5, 1.18, 3.1 + s * 0.2)); B(0.04, 0.04, 0.44, STEEL, 8.5, 1.46, 3.1); B(0.5, 0.04, 0.4, DARK, 8.5, 0.94, 3.1);
    B(0.01, 0.3, 0.01, GREY, 8.5, 1.3, 3.1); { const ball = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mat(0xc2c7cc)); ball.position.set(cx + 8.5, 1.1, cz + 3.1); g.add(ball); }
    // bàn ánh sáng: đèn + tia trắng + lăng kính + dải 7 màu
    B(1.2, 0.84, 3.2, WH, 14.1, 0.45, 3.4); B(1.24, 0.07, 3.24, TOP, 14.1, 0.88, 3.4); sol(14.1, 3.4, 0.65, 1.65);
    B(0.2, 0.16, 0.14, DARK, 14.1, 1.0, 4.6); B(0.06, 0.06, 0.04, 0xfff3bf, 14.1, 1.0, 4.52); B(0.012, 0.012, 0.8, 0xffffff, 14.1, 1.0, 4.1).material = new THREE.MeshBasicMaterial({ color: 0xffffff });
    { const pr = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.26, 3), GL); pr.position.set(cx + 14.1, 1.05, cz + 3.55); pr.rotation.y = Math.PI / 6; g.add(pr);
      ["#ff6b6b", "#ff922b", "#ffd43b", "#51cf66", "#339af0", "#5c7cfa", "#cc5de8"].forEach((c, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.9), new THREE.MeshBasicMaterial({ color: parseInt(c.slice(1), 16) })); const a = (i - 3) * 0.045; b.position.set(cx + 14.1 + Math.sin(a) * 0.45, 1.0, cz + 3.1 - Math.cos(a) * 0.45); b.rotation.y = a; g.add(b); }); }
    wall(skin(4.2, 2.2, 50, (x, w, h) => { x.fillStyle = "#101828"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.font = "bold 0.3px system-ui"; x.textAlign = "center"; x.fillText("LIGHT & COLOUR", w / 2, 0.45); x.fillStyle = "#fff"; x.fillRect(0.4, 1.1, 1.3, 0.05);
      ["#ff6b6b", "#ff922b", "#ffd43b", "#51cf66", "#339af0", "#5c7cfa", "#cc5de8"].forEach((c, i) => { x.strokeStyle = c; x.lineWidth = 0.07; x.beginPath(); x.moveTo(1.9, 1.15); x.lineTo(3.7, 0.7 + i * 0.22); x.stroke(); }); x.fillStyle = "#8ecae6"; x.beginPath(); x.moveTo(1.9, 0.8); x.lineTo(2.2, 1.45); x.lineTo(1.6, 1.45); x.fill(); }), 4.2, 2.2, 14.93, 4.3, 3.4, -Math.PI / 2);
    // bàn đun sữa (nhiệm vụ Pasteur): bếp điện, nồi sữa, nhiệt kế lớn có thang đo
    B(2.6, 0.84, 1.2, WH, 13.2, 0.45, -6.5); B(2.64, 0.07, 1.24, TOP, 13.2, 0.88, -6.5); sol(13.2, -6.5, 1.35, 0.65);
    B(0.55, 0.08, 0.55, 0x495057, 12.5, 0.96, -6.5); C(0.2, 0.2, 0.02, 0xe03131, 12.5, 1.01, -6.5, 14); C(0.16, 0.16, 0.18, STEEL, 12.5, 1.1, -6.5, 14); C(0.15, 0.15, 0.02, 0xfffaf0, 12.5, 1.18, -6.5, 14); B(0.18, 0.03, 0.03, DARK, 12.28, 1.15, -6.5);
    B(0.3, 0.04, 0.3, DARK, 13.5, 0.94, -6.5); C(0.1, 0.1, 0.01, 0xfffaf0, 13.5, 0.97, -6.5, 12);   // bát sữa nguội
    { B(0.16, 0.06, 0.2, DARK, 13.8, 0.94, -6.5); C(0.014, 0.014, 0.12, STEEL, 13.8, 1.0, -6.5, 6);
      C(0.06, 0.06, 0.07, 0xe03131, 14.3, 1.0, -6.5, 12); C(0.03, 0.03, 1.1, GL, 14.3, 1.55, -6.5, 10); C(0.016, 0.016, 0.6, 0xe03131, 14.3, 1.3, -6.5, 8); B(0.2, 0.08, 0.2, DARK, 14.3, 0.96, -6.5);   // nhiệt kế to: bầu đỏ + ống thuỷ tinh + cột đỏ
      wall(skin(0.5, 1.2, 80, (x, w, h) => { x.fillStyle = "#fffbe6"; x.fillRect(0, 0, w, h); x.fillStyle = "#212529"; x.font = "bold 0.08px system-ui"; x.textAlign = "left"; for (let i = 0; i <= 10; i++) { x.fillRect(0.06, 1.05 - i * 0.09, i % 5 ? 0.1 : 0.18, 0.01); if (i % 5 === 0) x.fillText(i * 10 + "°", 0.3, 1.08 - i * 0.09); } }), 0.5, 1.2, 14.3, 1.56, -6.6, 0); }
    const ps = textPlate("PHYSICS", 3.0, 0.6, "#0b7285", "#ffffff"); ps.position.set(cx + 14.88, 6.4, cz + 0.5); ps.rotation.y = -Math.PI / 2; g.add(ps);
    // ================= KHU SINH (cuối phòng) =================
    bench(-8, -15, 8.2, 1.4, false, true);
    [[-11.2, "slide"], [-9.4, "pip"], [-7.0, "swab"]].forEach(([x, k]) => { if (k === "slide") { B(0.3, 0.05, 0.16, WOODC, x, 0.96, -15); [0, 1, 2, 3, 4].forEach(i => B(0.01, 0.03, 0.12, 0xbfe9f5, x - 0.12 + i * 0.06, 1.0, -15)); }
      if (k === "pip") { [0, 1, 2].forEach(i => { C(0.008, 0.012, 0.25, 0xf1f3f5, x - 0.15 + i * 0.15, 1.07, -15, 6); C(0.02, 0.02, 0.06, [0xfab005, 0x339af0, 0xfa5252][i], x - 0.15 + i * 0.15, 1.22, -15, 8); }); B(0.5, 0.04, 0.2, WOODC, x, 0.94, -15); }
      if (k === "swab") { C(0.07, 0.07, 0.2, GL, x, 1.02, -15, 10); [0, 1, 2, 3].forEach(i => { C(0.006, 0.006, 0.28, 0xf1f3f5, x - 0.03 + i * 0.02, 1.15, -15, 4); const t = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 5), mat(0xffffff)); t.position.set(cx + x - 0.03 + i * 0.02, 1.3, cz - 15); g.add(t); }); } });
    micro(-8.2, 0.92, -15.1, 0); micro(-5.6, 0.92, -14.9, 0.2); petri(-5.0, 0.92, -15.4, 0xffe066, 5); petri(-4.6, 0.92, -15.2, 0xff8787, 3);
    // tủ ấm (x2), tủ an toàn sinh học, kệ lọ mẫu (tường sau)
    [-12.6, -11.3].forEach((x, i) => { B(1.0, 1.9, 0.85, WH, x, 0.95, -19.5); B(0.8, 1.2, 0.04, 0x91d5ff, x, 1.1, -19.07).material = GL; B(0.78, 1.18, 0.02, 0xb8e0ea, x, 1.1, -19.06); B(0.2, 0.08, 0.02, 0x2f9e44, x, 1.8, -19.07); B(0.04, 0.6, 0.04, STEEL, x + 0.4, 1.1, -19.06); sol(x, -19.5, 0.55, 0.45); });
    B(2.0, 0.84, 0.95, WH, -8.3, 0.43, -19.4); B(2.0, 1.9, 0.9, 0xdee2e6, -8.3, 1.9, -19.4); { const gl = B(1.7, 1.0, 0.04, 0x91d5ff, -8.3, 1.55, -18.9); gl.material = GL; gl.rotation.x = 0.15; } B(1.8, 0.06, 0.06, STEEL, -8.3, 1.02, -18.9); B(1.5, 0.12, 0.05, 0x4dabf7, -8.3, 2.7, -18.95); sol(-8.3, -19.4, 1.05, 0.5);
    B(2.4, 0.06, 0.4, STEEL, -4.2, 1.2, -19.75); B(2.4, 0.06, 0.4, STEEL, -4.2, 1.75, -19.75); B(2.4, 0.06, 0.4, STEEL, -4.2, 2.3, -19.75); [-1.15, 1.15].forEach(dx => B(0.05, 1.2, 0.4, STEEL, -4.2 + dx, 1.75, -19.75));
    [1.2, 1.75, 2.3].forEach((y, r) => [-0.9, -0.3, 0.3, 0.9].forEach((dx, i) => { C(0.1, 0.1, 0.22, GL, -4.2 + dx, y + 0.14, -19.75, 10); C(0.075, 0.075, 0.12, LIQ[(i + r * 2) % 6], -4.2 + dx, y + 0.09, -19.75, 10); C(0.08, 0.08, 0.03, DARK, -4.2 + dx, y + 0.27, -19.75, 10); }));
    const bs = textPlate("BIOLOGY", 3.2, 0.6, "#0b7285", "#ffffff"); bs.position.set(cx - 8, 6.0, cz - HD + 0.05); g.add(bs);
    // bàn đĩa petri bừa bộn (chỗ nhặt nhiệm vụ Fleming: đứng tại rx 3.8, rz -14)
    B(2.8, 0.84, 1.3, WOODC, 3.8, 0.45, -16.2); B(2.84, 0.07, 1.34, DARK, 3.8, 0.88, -16.2); sol(3.8, -16.2, 1.45, 0.7);
    [[2.8, -16.5, 0xffe066, 6, 0], [3.2, -16.0, 0xff8787, 2, 0.5], [3.5, -16.6, 0x8ce99a, 8, 0], [4.1, -16.1, 0xffe066, 3, 0], [4.6, -16.5, 0xa5d8ff, 0, 0], [3.0, -15.8, 0xe599f7, 4, 0]].forEach(([x, z, c, d, t]) => petri(x, 0.92, z, c, d));
    petri(3.5, 0.95, -16.6, 0x8ce99a, 5); petri(3.8, 0.97, -16.3, 0xffe066, 0); C(0.095, 0.095, 0.014, GL, 4.3, 0.93, -15.7, 14).rotation.x = 0.35;   // đĩa chồng, nắp nghiêng
    B(0.25, 0.01, 0.2, 0xfff3bf, 4.8, 0.93, -16.0).rotation.y = 0.4; B(0.2, 0.01, 0.3, 0xffffff, 2.4, 0.93, -16.3).rotation.y = -0.3; C(0.008, 0.008, 0.14, 0x1971c2, 2.7, 0.94, -15.9, 4).rotation.z = Math.PI / 2;   // giấy ghi chú, bút
    [0, 1, 2, 3].forEach(i => C(0.004, 0.004, 0.2, 0xf1f3f5, 3.0 + i * 0.1, 0.99, -16.2, 4).rotation.z = 0.5 + i * 0.3);   // tăm bông
    C(0.05, 0.05, 0.12, 0xff8787, 4.6, 0.98, -16.7, 8); [0, 1, 2].forEach(i => { C(0.008, 0.008, 0.01, 0x74c0fc, 2.6 + i * 0.5, 0.93, -15.55, 5); });   // chai thuốc nhuộm, vết đổ
    // bàn nuôi cấy thứ hai (decor) + máy ly tâm + kính hiển vi
    bench(11, -16.3, 6.4, 1.4, false, true);
    petri(9.6, 0.92, -16.3, 0xffe066, 3); petri(9.9, 0.92, -16.1, 0xff8787, 0); micro(11.2, 0.92, -16.2, -0.3); micro(12.6, 0.92, -16.0, 0.2);
    C(0.22, 0.24, 0.16, STEEL, 9.2, 1.0, -16.5, 16); C(0.2, 0.2, 0.02, 0xa5d8ff, 9.2, 1.09, -16.5, 16); wall(skin(5.2, 3.2, 50, (x, w, h) => { x.fillStyle = "#fffbe6"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b7285"; x.fillRect(0, 0, w, 0.45); x.fillStyle = "#fff"; x.font = "bold 0.3px system-ui"; x.textAlign = "center"; x.fillText("THE CELL", w / 2, 0.33);
      x.fillStyle = "#ffe3a3"; x.beginPath(); x.ellipse(2.6, 1.9, 2.1, 1.1, 0, 0, 7); x.fill(); x.strokeStyle = "#e67700"; x.lineWidth = 0.06; x.stroke(); x.fillStyle = "#b197fc"; x.beginPath(); x.arc(2.3, 1.8, 0.45, 0, 7); x.fill(); x.fillStyle = "#6741d9"; x.beginPath(); x.arc(2.3, 1.8, 0.16, 0, 7); x.fill();
      x.fillStyle = "#69db7c"; [[1.3, 1.5], [3.5, 2.3], [3.2, 1.3]].forEach(([a, b]) => { x.beginPath(); x.ellipse(a, b, 0.3, 0.15, 0.5, 0, 7); x.fill(); }); x.fillStyle = "#212529"; x.font = "0.16px system-ui"; x.fillText("nucleus", 2.3, 2.55); }), 5.2, 3.2, 11, 4.4, -19.93, 0);
    // ---- đèn: 2 hàng dài trên trần (dải sáng mỏng, không hơn 1 lần vẽ) ----
    const lampM = new THREE.MeshBasicMaterial({ color: 0xfffbe6 });
    for (let z = -16; z <= 16; z += 8) [-7, 7].forEach(x => { const l = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 0.5), lampM); l.position.set(cx + x, H - 0.05, cz + z); l.userData.flat = true; g.add(l); });
    // ---- CHỖ BÀY TỪ VỰNG (toạ độ tuyệt đối; thứ tự khớp VOCAB.lab) ----
    const A = (x, y, z, sx, sz) => [cx + x, y, cz + z, cx + sx, cz + sz];
    P.anchors = {
      biology: [A(-11.2, 1.1, -15, -11.2, -13.1), A(-9.4, 1.2, -15, -9.4, -13.1), A(-12.6, 2.1, -19.2, -12.6, -17.4), A(-8.3, 2.0, -19.0, -8.3, -17.4), A(-4.2, 2.1, -19.7, -4.2, -17.4), A(2.9, 1.1, -16.2, 2.9, -14.0), A(-7.0, 1.3, -15, -7.0, -13.1)],
      chemistry: [A(-13.9, 2.3, -0.4, -11.8, 0.9), A(-14.85, 3.3, -6.8, -12.4, -6.8), A(-8.5, 1.2, -0.2, -6.5, -0.2), A(-8.5, 1.3, 1.3, -6.5, 1.3), A(-8.5, 1.35, 2.6, -6.5, 2.6), A(-8.5, 1.15, 3.9, -6.5, 3.9), A(-8.5, 1.65, 5.3, -6.5, 5.3)],
      physics: [A(8.5, 1.3, -2.6, 6.4, -2.6), A(8.5, 1.5, -1.3, 6.4, -1.3), A(8.5, 1.3, -0.15, 6.4, -0.15), A(8.5, 1.2, 1.0, 6.4, 1.0), A(8.5, 1.35, 2.0, 6.4, 2.0), A(8.5, 1.6, 3.1, 6.4, 3.1), A(12.5, 1.35, -6.5, 11.0, -6.5)],
      safety: [A(-14.4, 2.2, 17.6, -12.5, 17.6), A(-14.4, 2.7, 14.5, -12.5, 14.5), A(-5.5, 1.6, 19.9, -5.5, 18.3), A(14.7, 1.5, 18, 12.8, 18), A(14.8, 1.8, 11.8, 12.8, 11.8), A(13.4, 3.1, 9, 11.6, 9), A(14.0, 0.8, 6.8, 12.2, 6.8)]
    };
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    STATIONS.lab = { x: cx - 6, z: cz - 6 };   // trạm thí nghiệm nhiệm vụ danh nhân (Science Lab)
    g.traverse(o => { if (o.isMesh && o.position.y > 3.2) o.userData.flat = true; });
  }
  return { furnish };
})();
INTERIORS["labhall"] = { furnish: LAB_HALL.furnish, customWalls: true };
