/* EnglishVerse – nội thất XƯỞNG PHÁT MINH (layout: "inventhall", 32 × 40 m, mái răng cưa cao 10 m). Mỗi nơi 1 file (xem docs/TEAM.md).
   Nơi lắp ráp phát minh của nhiệm vụ danh nhân chương 3 (Edison, Tesla, Carrier, Armstrong…). Đi từ cửa (nam) vào, giữa phòng để trống:
     GIỮA (xa cửa): máy phát điện lớn kiểu cổ, bánh đai quay chậm.
     BẮC-TRÁI  "electric": bàn điện – pin, công tắc, cuộn dây đồng, bóng đèn sợi đốt, máy phát quay tay, cuộn dây Tesla (tia sáng chớp). Tường tây có KỆ PIN (chỗ nhặt nhiệm vụ 1).
     BẮC-PHẢI  "engine": bàn máy – động cơ hơi nước (bánh đà quay), bánh răng, tay quay, cánh quạt gỗ, bánh xe đạp; bàn tàu hoả mô hình chạy vòng; máy bay hai tầng cánh treo trần.
     ĐÔNG     "cooling": giá ống đồng, quạt cột, máy điều hoà cổ, bàn khối băng, đồng hồ áp suất; góc SE = GÓC BÌNH Ô-XY + mũ du hành (chỗ nhặt nhiệm vụ 2).
     TÂY       "tools": bàn thợ (ê-tô, mỏ hàn, kìm, búa, cưa), đe trên gốc cây, bảng dụng cụ treo tường, bảng bản vẽ thiết kế ghim giấy xanh.
   Tường gạch đỏ + cửa sổ khung sắt sáng, xà sắt, 15 đèn treo, mái răng cưa có kính (mặt kính quay về phía cửa). Vật chuyển động gắn userData.flag để không bị gộp khối. */
const INVENT_HALL = (function () {
  let V = null;   // trạng thái đang chạy (các vật quay / chớp)
  // bánh răng: INVENT_GEAR.geo (parts/exteriors/invent.js, nạp trước file này)
  function brickWall(len, h) {   // tường gạch đỏ: chân ván xanh đậm, cột bả, cửa sổ khung sắt cao sáng, dải xà sắt
    const t = skin(len, h, 12, (x, w, hh) => {
      x.fillStyle = "#9a4a37"; x.fillRect(0, 0, w, hh);
      let k = 7; for (let r = 0, Y = 0; Y < hh; Y += 0.3, r++) for (let X = -(r % 2) * 0.3; X < w; X += 0.6) { k = (k * 31 + 11) % 97; x.fillStyle = ["#a24f3b", "#93432f", "#a85a42", "#8c4030"][k % 4]; x.fillRect(X + 0.02, Y + 0.02, 0.56, 0.26); }
      x.fillStyle = "rgba(60,30,20,.25)"; for (let Y = 0.3; Y < hh; Y += 0.3) x.fillRect(0, Y, w, 0.02);
      x.fillStyle = "#2f4a3c"; x.fillRect(0, hh - 1.5, w, 1.5); x.fillStyle = "#b8a77f"; x.fillRect(0, hh - 1.56, w, 0.1);   // chân ván xanh + viền
      x.fillStyle = "#7d3a2b"; for (let X = 0; X <= w; X += 6.4) x.fillRect(X - 0.25, 0, 0.5, hh);   // cột bả
      for (let X = 1.6; X < w - 1; X += 3.2) { const cx0 = X + 0.0; if (Math.abs(((X - 0.0) % 6.4) - 0) < 0.3) continue;
        x.fillStyle = "#2b2b2f"; x.fillRect(cx0 - 0.1, 1.5, 2.0, 3.5); const gr = x.createLinearGradient(0, 1.6, 0, 4.9); gr.addColorStop(0, "#f4fbff"); gr.addColorStop(1, "#bcdcf0"); x.fillStyle = gr; x.fillRect(cx0, 1.6, 1.8, 3.3);
        x.strokeStyle = "#2b2b2f"; x.lineWidth = 0.06; x.beginPath(); x.moveTo(cx0 + 0.9, 1.6); x.lineTo(cx0 + 0.9, 4.9); x.moveTo(cx0, 3.25); x.lineTo(cx0 + 1.8, 3.25); x.stroke(); }
      x.fillStyle = "#3a3d44"; x.fillRect(0, 0.3, w, 0.35); x.fillStyle = "#555a63"; x.fillRect(0, 0.3, w, 0.08);   // dải xà sắt trên
    });
    return new THREE.MeshLambertMaterial({ map: t });
  }
  function furnish(P, g, cx, cz, W, D) {
    const Ht = (P.size || {}).h || 10, S = P.room.solids, HW = W / 2, HD = D / 2;
    const R = new THREE.Group(); R.position.set(cx, 0, cz); g.add(R);   // mọi vật dựng theo toạ độ TƯƠNG ĐỐI tâm phòng
    const B = (w, h, d, c, x, y, z) => lb(R, w, h, d, c, x, y, z), C = (rt, rb, h, c, x, y, z, s) => lc(R, rt, rb, h, c, x, y, z, s || 12);
    const sol = (x, z, hw, hd) => S.push({ x: cx + x, z: cz + z, hw, hd });
    const dyn = o => { o.traverse(m => m.userData.flag = true); return o; };   // vật chuyển động: không gộp khối
    const IRON = 0x3a3d44, WOOD = 0x7a5a3a, WOODD = 0x5a3f28, COPPER = 0xc7782e, BRASS = 0xc9a227, GREEN = 0x2e5d3a, CREAM = 0xe8d9a8;
    const glowM = new THREE.MeshBasicMaterial({ color: 0xffd27a }), glassM = new THREE.MeshBasicMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.55 });
    const gGeo = {};   // bánh răng dùng chung theo cỡ
    const gear = (r, n, depth, col) => { const k = r + "_" + n + "_" + depth; const m = new THREE.Mesh(gGeo[k] || (gGeo[k] = INVENT_GEAR.geo(r, r * 0.8, n, r * 0.18, depth)), mat(col)); return m; };
    // ---- SÀN: ván gỗ cũ + tấm bê tông khu thợ ----
    const fl = skin(2, 2, 40, x => { x.fillStyle = "#6e5a46"; x.fillRect(0, 0, 2, 2); for (let i = 0; i < 8; i++) { x.fillStyle = ["#74604a", "#695540", "#6a5a48", "#78644e"][i % 4]; x.fillRect(i * 0.25, 0, 0.25, 2); x.fillStyle = "#3e3024"; x.fillRect(i * 0.25, 0, 0.02, 2); }
      x.fillStyle = "#3e3024"; for (let i = 0; i < 4; i++) x.fillRect(0.5 + (i * 0.37) % 1.4, (i * 0.9) % 2, 0.25, 0.02); });
    fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(W / 2, D / 2); g.children[0].material = new THREE.MeshLambertMaterial({ map: fl });
    const pad = skin(12, 12, 14, (x, w, h) => { x.fillStyle = "#8d8a84"; x.fillRect(0, 0, w, h); x.strokeStyle = "#6f6c66"; x.lineWidth = 0.05; for (let i = 0; i <= 12; i += 3) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } x.fillStyle = "rgba(40,30,20,.18)"; x.beginPath(); x.ellipse(5, 6, 1.1, 0.7, 0.4, 0, 7); x.fill(); });
    const padM = new THREE.Mesh(new THREE.PlaneGeometry(12, 13), new THREE.MeshLambertMaterial({ map: pad })); padM.rotation.x = -Math.PI / 2; padM.position.set(-9.5, 0.012, 6); padM.userData.flat = true; R.add(padM);   // bê tông khu thợ
    // ---- MÁI RĂNG CƯA: 5 răng, mỗi răng có mặt kính sáng quay về phía cửa (+z) ----
    const Hl = Ht - 1.8, TP = D / 5, ang = Math.atan2(1.8, TP), slopeT = skin(4, 4, 24, x => { x.fillStyle = "#6b5640"; x.fillRect(0, 0, 4, 4); x.fillStyle = "#4a3a2a"; for (let i = 0; i < 16; i++) x.fillRect(i * 0.25, 0, 0.03, 4); });
    slopeT.wrapS = slopeT.wrapT = THREE.RepeatWrapping; slopeT.repeat.set(W / 4, 2);
    const slopeM = new THREE.MeshLambertMaterial({ map: slopeT, side: THREE.DoubleSide }), paneT = skin(W, 1.8, 18, (x, w, h) => { x.fillStyle = "#eef8ff"; x.fillRect(0, 0, w, h); x.strokeStyle = "#3a3d44"; x.lineWidth = 0.08; for (let X = 0; X <= w; X += 2) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); } x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); x.strokeRect(0.04, 0.04, w - 0.08, h - 0.08); });
    const paneM = new THREE.MeshBasicMaterial({ map: paneT, side: THREE.DoubleSide });
    for (let k = 0; k < 5; k++) { const z0 = -HD + k * TP, z1 = z0 + TP;
      const sl = new THREE.Mesh(new THREE.PlaneGeometry(W, Math.hypot(TP, 1.8)), slopeM); sl.position.set(0, (Hl + Ht) / 2, (z0 + z1) / 2); sl.rotation.x = -(Math.PI / 2 - ang); sl.userData.flat = true; R.add(sl);
      if (k) { const pn = new THREE.Mesh(new THREE.PlaneGeometry(W, 1.8), paneM); pn.position.set(0, (Hl + Ht) / 2, z0 + 0.02); pn.userData.flat = true; R.add(pn); } }   // mái dốc dần lên phía bắc; mặt kính ở đầu cao (quay ra phía cửa, thấy từ trong phòng)
    // ---- XÀ SẮT + CỘT + ĐÈN TREO ----
    for (let k = 0; k < 5; k++) { const z = -HD + (k + 0.5) * TP; B(W, 0.3, 0.24, IRON, 0, Hl - 0.55, z); B(W, 0.08, 0.5, IRON, 0, Hl - 0.7, z).userData.flat = true; }
    [-HW + 0.01, HW - 0.01].forEach(x => B(0.5, 0.5, D, 0x555a63, x, Ht - 0.9, 0).userData.flat = true);
    const lampPos = []; [-9, 0, 9].forEach(x => { for (let k = 0; k < 5; k++) lampPos.push([x, -HD + (k + 0.5) * TP]); });
    const dum = new THREE.Object3D(), shadeI = new THREE.InstancedMesh(new THREE.ConeGeometry(0.5, 0.4, 14, 1, true), new THREE.MeshLambertMaterial({ color: 0x2e5d3a, side: THREE.DoubleSide }), lampPos.length), bulbI = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0b8 }), lampPos.length), cordI = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.015, 0.015, 1.2, 4), mat(0x222222), lampPos.length);
    lampPos.forEach(([x, z], i) => { dum.position.set(x, Hl - 1.5, z); dum.updateMatrix(); shadeI.setMatrixAt(i, dum.matrix); dum.position.set(x, Hl - 1.6, z); dum.updateMatrix(); bulbI.setMatrixAt(i, dum.matrix); dum.position.set(x, Hl - 0.85, z); dum.updateMatrix(); cordI.setMatrixAt(i, dum.matrix); });
    [shadeI, bulbI, cordI].forEach(m => { m.position.set(cx, 0, cz); m.userData.flat = true; g.add(m); });
    [[-10.5, -16], [10.5, -16], [-10.5, -2], [10.5, -2], [-10.5, 12], [10.5, 12]].forEach(([x, z]) => { B(0.42, Hl - 0.7, 0.42, IRON, x, (Hl - 0.7) / 2, z); B(0.7, 0.2, 0.7, 0x555a63, x, 0.1, z); B(0.7, 0.2, 0.7, 0x555a63, x, Hl - 0.8, z); sol(x, z, 0.25, 0.25); });   // 6 cột sắt đỡ xà
    // ---- tiện ích dựng nhanh ----
    const bench = (x, z, w, d, along) => {   // bàn thợ: mặt gỗ dày, 4 chân sắt, giá dưới
      const sx = along ? w : d, sz = along ? d : w; B(sx, 0.12, sz, WOOD, x, 0.99, z); B(sx - 0.2, 0.06, sz - 0.2, WOODD, x, 0.38, z);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => B(0.1, 0.93, 0.1, IRON, x + a * (sx / 2 - 0.12), 0.465, z + b * (sz / 2 - 0.12))); B(sx, 0.18, sz, WOODD, x, 0.84, z);
      sol(x, z, sx / 2, sz / 2); };
    const sign = (txt, w, x, y, z, ry) => { const p = textPlate(txt, w, 0.7, "#24372c", "#f0d48a"); p.position.set(x, y, z); p.rotation.y = ry || 0; R.add(p); const f = B(w + 0.2, 0.8, 0.08, BRASS, x, y, z); f.rotation.y = ry || 0; f.translateZ(-0.05); };
    const bulb = (x, y, z, lit) => { C(0.07, 0.09, 0.1, BRASS, x, y + 0.05, z, 8); const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), lit ? glowM : glassM); b.position.set(x, y + 0.2, z); R.add(b); if (!lit) B(0.012, 0.1, 0.012, 0x6b4a2a, x, y + 0.2, z); };
    // ======== 1. ĐIỆN (bắc-trái) ========
    const BX = -8.5, BZ = -15, BY = 1.05;
    bench(BX, BZ, 11, 1.5, true);
    B(11, 3.2, 0.1, 0x3b3f33, BX, 2.9, -19.94);   // bảng sau bàn: sơ đồ mạch
    { const sch = skin(10.6, 3, 40, (x, w, h) => { x.fillStyle = "#1d3a2c"; x.fillRect(0, 0, w, h); x.strokeStyle = "#f4ead2"; x.lineWidth = 0.05; x.strokeRect(0.5, 0.4, w - 1, h - 0.8);
        x.strokeRect(1.3, 0.9, 1.1, 0.7); x.beginPath(); x.moveTo(2.4, 1.25); x.lineTo(3.8, 1.25); x.moveTo(3.8, 0.95); x.lineTo(3.8, 1.55); x.moveTo(4.05, 1.1); x.lineTo(4.05, 1.4); x.moveTo(4.05, 1.25); x.lineTo(5.6, 1.25); x.stroke();
        x.beginPath(); x.arc(6.5, 1.25, 0.45, 0, 7); x.stroke(); x.beginPath(); x.moveTo(6.2, 1.05); x.lineTo(6.8, 1.45); x.moveTo(6.8, 1.05); x.lineTo(6.2, 1.45); x.stroke(); x.moveTo(5.6, 1.25); x.lineTo(6.05, 1.25); x.moveTo(6.95, 1.25); x.lineTo(8.6, 1.25); x.lineTo(8.6, 2.3); x.lineTo(1.9, 2.3); x.lineTo(1.9, 1.6); x.stroke();
        x.fillStyle = "#f0d48a"; x.font = "bold 0.3px Georgia, serif"; x.textAlign = "left"; x.fillText("BATTERY", 1.1, 0.78); x.fillText("LAMP", 6.0, 0.78); x.fillText("SWITCH", 3.3, 0.78); x.fillText("A simple circuit", 6.2, 2.7); });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 3), new THREE.MeshLambertMaterial({ map: sch })); m.position.set(BX, 2.9, -19.86); R.add(m); }
    sign("ELECTRICITY", 4.2, BX, 5.2, -19.88);
    // pin (Edison: 3 hũ pin nối nhau)
    [-1, 0, 1].forEach(i => { C(0.17, 0.17, 0.4, 0x2f6f8f, -12.8 + i * 0.4, BY + 0.26, BZ, 12); C(0.06, 0.06, 0.08, BRASS, -12.8 + i * 0.4, BY + 0.5, BZ, 8); });
    B(1.3, 0.04, 0.05, COPPER, -12.4, BY + 0.55, BZ);
    // công tắc dao
    B(0.8, 0.05, 0.5, WOODD, -11, BY + 0.05, BZ); C(0.04, 0.04, 0.12, BRASS, -11.25, BY + 0.15, BZ, 6); C(0.04, 0.04, 0.12, BRASS, -10.75, BY + 0.15, BZ, 6); B(0.55, 0.03, 0.05, COPPER, -11.0, BY + 0.28, BZ).rotation.z = 0.35; B(0.06, 0.12, 0.06, 0x111111, -10.78, BY + 0.34, BZ);
    // cuộn dây đồng (ống chỉ lớn)
    C(0.28, 0.28, 0.05, WOODD, -9.4, BY + 0.04, BZ, 14); C(0.28, 0.28, 0.05, WOODD, -9.4, BY + 0.34, BZ, 14); C(0.17, 0.17, 0.3, COPPER, -9.4, BY + 0.2, BZ, 14); B(0.04, 0.03, 0.5, COPPER, -9.2, BY + 0.06, BZ + 0.4);
    // bóng đèn sợi đốt (3 cái, 1 cái sáng)
    bulb(-7.9, BY, BZ + 0.3, true); bulb(-7.5, BY, BZ - 0.2, false); bulb(-7.1, BY, BZ + 0.3, false);
    // máy phát quay tay
    V = { spin: [], P }; { const gen = new THREE.Group(); gen.position.set(-5.9, BY, BZ); R.add(gen);
      const bx = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.4), mat(GREEN)); bx.position.y = 0.15; gen.add(bx); const dr = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.34, 12), mat(COPPER)); dr.rotation.z = Math.PI / 2; dr.position.set(0, 0.42, 0); gen.add(dr);
      const wheel = new THREE.Group(); wheel.position.set(0.38, 0.42, 0); gen.add(wheel); const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 14), mat(IRON)); wh.rotation.z = Math.PI / 2; wheel.add(wh);
      const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 6), mat(0x8b2e2e)); hd.rotation.z = Math.PI / 2; hd.position.set(0.1, 0.16, 0); wheel.add(hd); dyn(wheel); V.spin.push({ o: wheel, ax: "x", v: 1.4 }); }
    // cuộn dây Tesla nhỏ + tia sáng vẽ bằng đường
    { const tc = new THREE.Group(); tc.position.set(-4.3, BY, BZ); R.add(tc); const add = (m, y) => { m.position.y = y; tc.add(m); return m; };
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.12, 14), mat(WOODD)), 0.06); add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.7, 12), mat(COPPER)), 0.47);
      for (let i = 0; i < 6; i++) add(new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.012, 5, 14), mat(0x8a4a1c)), 0.2 + i * 0.12).rotation.x = Math.PI / 2;
      add(new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.07, 8, 18), mat(0xd0d4da)), 0.9).rotation.x = Math.PI / 2;
      const rod = add(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.6, 5), mat(IRON)), 0.4); rod.position.x = 0.62;
      const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(5 * 4 * 2 * 3), 3));
      const arcs = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xcfeaff })); arcs.position.set(0, 0, 0); arcs.frustumCulled = false; tc.add(arcs); tc.traverse(o => o.userData.flag = true); V.arcs = arcs; V.arcT = 0; V.arcTop = [0.19, 0.9, 0]; V.arcEnd = [0.62, 0.72, 0]; }
    B(0.6, 0.015, 0.4, 0x6a6e76, -2.3, BY + 0.01, BZ);   // tấm đệm cách điện
    // KỆ PIN trên tường tây (chỗ nhặt nhiệm vụ 1): 3 tầng, hũ pin xếp dãy, biển BATTERIES
    { const SX = -15.45, SZ = -9; B(0.7, 0.12, 5.2, WOODD, SX, 0.06, SZ); B(0.12, 2.5, 5.2, WOODD, SX - 0.3, 1.25, SZ); [0.5, 1.2, 1.9, 2.5].forEach(y => B(0.7, 0.07, 5.2, WOOD, SX, y, SZ)); [-2.55, 2.55].forEach(dz => B(0.7, 2.5, 0.1, WOOD, SX, 1.25, SZ + dz));
      sol(SX, SZ, 0.45, 2.7);
      const cell = new THREE.CylinderGeometry(0.15, 0.15, 0.4, 10), cm = new THREE.MeshLambertMaterial({ color: 0xffffff }), n = 3 * 9, inst = new THREE.InstancedMesh(cell, cm, n), cols = [0x2f6f8f, 0x8b2e2e, 0x2f9e44, 0xc9a227, 0x6b6b6b];
      for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { dum.position.set(SX + 0.05, [0.7, 1.4, 2.1][r] + 0.2, SZ - 2.2 + i * 0.55); dum.updateMatrix(); inst.setMatrixAt(r * 9 + i, dum.matrix); inst.setColorAt(r * 9 + i, new THREE.Color(cols[(i + r * 2) % cols.length])); }
      inst.position.set(cx, 0, cz); g.add(inst);
      const nm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 6), mat(BRASS), n); for (let i = 0; i < n; i++) { const r = Math.floor(i / 9), k = i % 9; dum.position.set(SX + 0.05, [0.7, 1.4, 2.1][r] + 0.45, SZ - 2.2 + k * 0.55); dum.updateMatrix(); nm.setMatrixAt(i, dum.matrix); } nm.position.set(cx, 0, cz); g.add(nm);
      const bp = textPlate("BATTERIES", 3.4, 0.6, "#24372c", "#f0d48a"); bp.position.set(SX + 0.4, 2.95, SZ); bp.rotation.y = Math.PI / 2; R.add(bp);
      [-1, 1].forEach(s => C(0.02, 0.02, 0.6, 0x222222, SX + 0.3, 2.8, SZ + s * 1.4, 4)); }
    // ======== 2. MÁY & DI CHUYỂN (bắc-phải) ========
    const EX = 9.5, EZ = -15;
    bench(EX, EZ, 11, 1.5, true);
    sign("ENGINES & TRANSPORT", 5.4, EX, 5.2, -19.88);
    { const pl = skin(10.6, 3, 40, (x, w, h) => { x.fillStyle = "#e9dcc0"; x.fillRect(0, 0, w, h); x.strokeStyle = "#2b4a7a"; x.lineWidth = 0.05; for (let X = 0.5; X < w; X += 0.5) { x.globalAlpha = 0.12; x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); } x.globalAlpha = 1;
        x.lineWidth = 0.07; x.beginPath(); x.ellipse(2.5, 1.6, 1.4, 0.45, 0, 0, 7); x.moveTo(1.6, 1.0); x.lineTo(3.4, 1.0); x.moveTo(1.6, 2.2); x.lineTo(3.4, 2.2); x.stroke(); x.beginPath(); x.moveTo(5.2, 1.0); x.lineTo(8.6, 1.0); x.moveTo(5.2, 1.7); x.lineTo(8.6, 1.7); x.moveTo(6.9, 0.5); x.lineTo(6.9, 2.4); x.moveTo(5.9, 1.35); x.lineTo(7.9, 1.35); x.stroke();
        x.fillStyle = "#2b4a7a"; x.font = "bold 0.3px Georgia, serif"; x.textAlign = "left"; x.fillText("STEAM ENGINE · No. 4", 1, 0.55); x.fillText("FLYING MACHINE", 5.2, 2.7); });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 3), new THREE.MeshLambertMaterial({ map: pl })); m.position.set(EX, 2.9, -19.86); R.add(m); }
    // động cơ hơi nước: nồi hơi + ống khói + bánh đà quay + thanh truyền
    { const en = new THREE.Group(); en.position.set(5.6, BY, EZ); R.add(en);
      const pieces = [[new THREE.BoxGeometry(1.6, 0.1, 0.7), IRON, 0, 0.05, 0], [new THREE.CylinderGeometry(0.28, 0.28, 1.1, 14), GREEN, -0.2, 0.5, 0, "z"], [new THREE.CylinderGeometry(0.07, 0.09, 0.5, 8), 0x1a1a1a, -0.5, 1.0, 0], [new THREE.BoxGeometry(0.4, 0.3, 0.4), IRON, 0.5, 0.25, -0.1], [new THREE.CylinderGeometry(0.1, 0.1, 0.5, 8), BRASS, 0.55, 0.5, 0.18, "z"]];
      pieces.forEach(([geo, c, x, y, z, rz]) => { const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); if (rz) m.rotation.z = Math.PI / 2; en.add(m); });
      [-0.5, 0.1].forEach(x => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.02, 5, 14), mat(BRASS)); r.position.set(-0.2 + x * 0.6, 0.5, 0); r.rotation.y = Math.PI / 2; en.add(r); });
      const fw = new THREE.Group(); fw.position.set(0.85, 0.5, 0.18); en.add(fw); const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.07, 18), mat(0x555a63)); disc.rotation.x = Math.PI / 2; fw.add(disc);
      for (let i = 0; i < 4; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.09), mat(IRON)); sp.rotation.z = i * Math.PI / 4; fw.add(sp); } const pin = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), mat(BRASS)); pin.position.set(0.28, 0, 0.06); fw.add(pin);
      const rod = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 0.03), mat(0x9aa0a8)); rod.position.set(0.5, 0.5, 0.28); en.add(rod);
      dyn(fw); dyn(rod); V.spin.push({ o: fw, ax: "z", v: -3 }); V.rod = { o: rod, fw }; }
    // bánh răng + tay quay trên bàn
    { const g1 = gear(0.32, 12, 0.08, 0x8f8a80); g1.position.set(7.4, BY + 0.34, EZ + 0.1); g1.rotation.x = -0.15; R.add(g1); const g2 = gear(0.22, 9, 0.08, BRASS); g2.position.set(7.95, BY + 0.24, EZ + 0.05); R.add(g2); dyn(g1); dyn(g2); V.spin.push({ o: g1, ax: "z", v: 0.8 }, { o: g2, ax: "z", v: -1.07 });
      const ch = new THREE.Group(); ch.position.set(8.9, BY + 0.1, EZ); R.add(ch); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6), mat(IRON)); sh.rotation.z = Math.PI / 2; ch.add(sh);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.3, 0.04), mat(IRON)); arm.position.set(0.35, 0.15, 0); ch.add(arm); const kn = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.16, 6), mat(0x8b2e2e)); kn.rotation.x = Math.PI / 2; kn.position.set(0.35, 0.3, 0); ch.add(kn); }
    // cánh quạt gỗ trên giá (quay chậm)
    { C(0.08, 0.12, 0.7, IRON, 10.9, BY + 0.35, EZ, 8); const pr = new THREE.Group(); pr.position.set(10.9, BY + 0.8, EZ + 0.1); R.add(pr);
      const bl = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 0.04), mat(0x9a6a3a)); pr.add(bl); const tip = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 0.045), mat(BRASS)); tip.position.y = 0.08; pr.add(tip); const hb = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 10), mat(IRON)); hb.rotation.x = Math.PI / 2; pr.add(hb);
      pr.rotation.z = 0.5; dyn(pr); V.spin.push({ o: pr, ax: "z", v: 0.7 }); }
    // bánh xe đạp tựa mép bàn
    { const wheel = (x, z, ry, tilt) => { const w = new THREE.Group(); w.position.set(x, 0.42, z); w.rotation.set(0, ry, 0); R.add(w); const t = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 6, 24), mat(0x1a1a1a)); w.add(t); const rm = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.012, 4, 24), mat(0xb0b4bb)); w.add(rm);
        const pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; pts.push(0, 0, 0, Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0); } const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); w.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xcfd3d8 })));
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.08, 8), mat(BRASS)); hub.rotation.x = Math.PI / 2; w.add(hub); return w; };
      wheel(13.6, EZ + 0.1, 0); wheel(14.15, EZ + 0.15, 0.25); B(0.04, 0.1, 0.5, WOODD, 13.9, BY + 0.08, EZ); }
    // bàn tàu hoả mô hình (đường ray hình bầu dục + tàu chạy)
    const TX = 10, TZ = -8.6;
    B(4.4, 0.1, 3.2, WOOD, TX, 0.9, TZ); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => B(0.12, 0.85, 0.12, IRON, TX + a * 2, 0.425, TZ + b * 1.4)); sol(TX, TZ, 2.2, 1.6);
    { const gs = skin(4.3, 3.1, 30, (x, w, h) => { x.fillStyle = "#4f7a3c"; x.fillRect(0, 0, w, h); x.fillStyle = "#6b9a52"; for (let i = 0; i < 80; i++) x.fillRect((i * 1.37) % w, (i * 0.77) % h, 0.12, 0.12); x.strokeStyle = "#7a5a3a"; x.lineWidth = 0.1; x.beginPath(); x.ellipse(w / 2, h / 2, 1.6, 1.0, 0, 0, 7); x.stroke(); x.strokeStyle = "#b8b0a0"; x.lineWidth = 0.03; x.beginPath(); x.ellipse(w / 2, h / 2, 1.66, 1.06, 0, 0, 7); x.ellipse(w / 2, h / 2, 1.54, 0.94, 0, 0, 7); x.stroke(); });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 3.1), new THREE.MeshLambertMaterial({ map: gs })); m.rotation.x = -Math.PI / 2; m.position.set(TX, 0.962, TZ); m.userData.flat = true; R.add(m);
      const tr = new THREE.Group(); tr.position.set(TX, 0.96, TZ); R.add(tr); const loco = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.22, 0.2), mat(0x2b2b2f)); loco.position.set(0, 0.13, 0); tr.add(loco);
      const boil = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.35, 10), mat(0x8b2e2e)); boil.rotation.z = Math.PI / 2; boil.position.set(0.15, 0.3, 0); tr.add(boil); const chm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.15, 6), mat(0x111111)); chm.position.set(0.3, 0.42, 0); tr.add(chm);
      [0.7, 1.3].forEach((d, i) => { const car = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.2), mat(i ? 0x2f6f8f : 0xc9a227)); car.position.set(-d, 0.11, 0); tr.add(car); }); dyn(tr); V.train = { o: tr, cx: TX, cz: TZ, a: 0 }; }
    // máy bay hai tầng cánh treo trần
    { const pl = new THREE.Group(); const PX = 6, PY = 5.6, PZ = -3.5; pl.position.set(PX, PY, PZ); R.add(pl);
      const add = (geo, c, x, y, z, ry) => { const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); if (ry) m.rotation.set(ry[0], ry[1], ry[2]); pl.add(m); return m; };
      add(new THREE.CylinderGeometry(0.17, 0.1, 1.7, 8), 0x9b2c2c, 0, 0, 0, [0, 0, Math.PI / 2]); add(new THREE.BoxGeometry(0.5, 0.04, 2.6), CREAM, 0.1, 0.4, 0); add(new THREE.BoxGeometry(0.5, 0.04, 2.6), CREAM, 0.1, -0.05, 0);
      [[-0.1, 1.1], [-0.1, -1.1], [0.3, 1.1], [0.3, -1.1]].forEach(([x, z]) => add(new THREE.BoxGeometry(0.03, 0.46, 0.03), WOODD, x, 0.18, z)); add(new THREE.BoxGeometry(0.3, 0.03, 0.9), CREAM, -0.8, 0.05, 0); add(new THREE.BoxGeometry(0.28, 0.4, 0.03), 0x9b2c2c, -0.8, 0.22, 0);
      [[0.3, 0.3], [0.3, -0.3]].forEach(([x, z]) => { add(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 10), 0x1a1a1a, x, -0.4, z, [Math.PI / 2, 0, 0]); add(new THREE.BoxGeometry(0.03, 0.4, 0.03), IRON, x, -0.2, z); });
      const pp = new THREE.Group(); pp.position.set(0.9, 0, 0); pl.add(pp); const pb = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.8, 0.07), mat(0x9a6a3a)); pp.add(pb);
      const wl = Hl - 0.7 - PY - 0.45; [[0, -0.9], [0, 0.9], [0.3, -0.9], [0.3, 0.9]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, wl, 3), mat(0x222222)); w.position.set(x, 0.45 + wl / 2, z); pl.add(w); });   // 4 dây treo lên xà sắt
      dyn(pl); V.plane = { o: pl, prop: pp, y: PY }; }
    // ======== 3. LÀM LẠNH & KHÔNG GIAN (đông) ========
    sign("COOLING & SPACE", 4.6, HW - 0.1, 5.2, 4, -Math.PI / 2);
    // giá ống đồng + ống chạy dọc tường
    { const PXx = 15.0, PZc = -1.5; B(0.8, 0.1, 4.2, WOODD, PXx, 0.35, PZc); B(0.8, 0.1, 4.2, WOODD, PXx, 0.95, PZc); [-2, 2].forEach(dz => B(0.1, 1.1, 0.1, IRON, PXx, 0.55, PZc + dz)); sol(PXx, PZc, 0.45, 2.15);
      for (let i = 0; i < 4; i++) { const p = C(0.06, 0.06, 4.0, COPPER, PXx - 0.12 + (i % 2) * 0.24, 0.47 + Math.floor(i / 2) * 0.12, PZc, 8); p.rotation.x = Math.PI / 2; }
      for (let i = 0; i < 3; i++) { const p = C(0.06, 0.06, 3.9, COPPER, PXx - 0.12 + i * 0.12, 1.07, PZc, 8); p.rotation.x = Math.PI / 2; }
      const wp = C(0.07, 0.07, 6, COPPER, HW - 0.2, 2.6, -2, 8); wp.rotation.x = Math.PI / 2; const wp2 = C(0.07, 0.07, 3, COPPER, HW - 0.2, 2.1, 7, 8); wp2.rotation.x = Math.PI / 2;
      [[-5.0, 2.6], [1.0, 2.6]].forEach(([z, y]) => { const el = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mat(COPPER)); el.position.set(HW - 0.2, y, z); R.add(el); }); [[HW - 0.2, 2.35, 1.0]].forEach(([x, y, z]) => C(0.07, 0.07, 0.5, COPPER, x, y, z, 8)); }
    // quạt cột (cánh quay)
    { const fx = 12.6, fz = 0.8; C(0.28, 0.32, 0.1, IRON, fx, 0.05, fz, 12); C(0.04, 0.04, 1.4, IRON, fx, 0.8, fz, 6); sol(fx, fz, 0.35, 0.35); const head = new THREE.Group(); head.position.set(fx, 1.55, fz); R.add(head);
      const hb = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.25, 10), mat(GREEN)); hb.rotation.x = Math.PI / 2; head.add(hb); const cage = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.02, 5, 20), mat(BRASS)); cage.position.z = 0.15; head.add(cage);
      const bl = new THREE.Group(); bl.position.z = 0.14; head.add(bl); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.1, 0.012), mat(0xc9c0a8)); b.position.set(0.2, 0, 0); const h = new THREE.Group(); h.rotation.z = i * Math.PI / 2; h.add(b); bl.add(h); }
      head.rotation.y = -0.8; dyn(head); V.spin.push({ o: bl, ax: "z", v: 12 }); V.sway = head; }
    // máy điều hoà cổ (tủ gỗ + lưới + ống đồng) – tựa tường đông
    { const AX = 15.1, AZ = 4.2; B(1.1, 2.0, 1.9, 0x5a4a3a, AX, 1.0, AZ); B(0.06, 1.7, 1.6, 0x24292f, AX - 0.55, 1.0, AZ); for (let i = 0; i < 9; i++) B(0.05, 0.05, 1.5, 0x8a8f96, AX - 0.6, 0.35 + i * 0.16, AZ); const dial = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), new THREE.MeshBasicMaterial({ color: 0xf4ead2 })); dial.position.set(AX - 0.59, 1.95, AZ - 0.5); dial.rotation.y = -Math.PI / 2; R.add(dial);
      B(0.6, 0.12, 1.5, 0xdfe9f2, AX - 0.15, 2.05, AZ).userData.flat = true; sol(AX, AZ, 0.6, 1.0);   // lớp sương lạnh trên đỉnh
      const co = C(0.05, 0.05, 1.0, COPPER, AX - 0.3, 2.45, AZ + 0.6, 8); co.rotation.x = 0; const tag = textPlate("COOL AIR", 1.0, 0.3, "#1c4f6e", "#f4ead2"); tag.position.set(AX - 0.6, 2.25, AZ + 0.5); tag.rotation.y = -Math.PI / 2; R.add(tag); }
    // bàn khối băng
    { const IXc = 11.6, IZc = 4.8; B(1.8, 0.1, 2.6, WOOD, IXc, 0.9, IZc); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => B(0.1, 0.85, 0.1, IRON, IXc + a * 0.8, 0.425, IZc + b * 1.2)); sol(IXc, IZc, 0.95, 1.35);
      const ice = new THREE.MeshLambertMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.8 }); [[0, 0, 0.9, 0.7, 0.8], [0.1, 0.9, 0.5, 0.45, 0.5], [-0.1, -0.85, 0.55, 0.4, 0.55]].forEach(([x, z, w, h, d]) => { const m = lb(R, w, h, d, ice, IXc + x, 0.95 + h / 2, IZc + z); m.rotation.y = x * 2; });
      B(1.9, 0.05, 2.7, 0x3a6a8a, IXc, 0.82, IZc).userData.flat = true; }
    // tháp ống + đồng hồ áp suất
    { const GX = 15.1, GZ = 8.2; B(0.9, 0.2, 1.3, IRON, GX, 0.1, GZ); [-0.3, 0, 0.3].forEach(dz => C(0.07, 0.07, 2.0, COPPER, GX - 0.1, 1.2, GZ + dz, 8)); sol(GX, GZ, 0.5, 0.7);
      const gt = skin(0.6, 0.6, 120, (x, w) => { x.fillStyle = "#c9a227"; x.beginPath(); x.arc(0.3, 0.3, 0.3, 0, 7); x.fill(); x.fillStyle = "#f6f1e0"; x.beginPath(); x.arc(0.3, 0.3, 0.25, 0, 7); x.fill(); x.strokeStyle = "#222"; x.lineWidth = 0.015; for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.8 + i * Math.PI * 1.4 / 10; x.beginPath(); x.moveTo(0.3 + Math.cos(a) * 0.2, 0.3 + Math.sin(a) * 0.2); x.lineTo(0.3 + Math.cos(a) * 0.24, 0.3 + Math.sin(a) * 0.24); x.stroke(); }
        x.strokeStyle = "#b22"; x.lineWidth = 0.03; x.beginPath(); x.moveTo(0.3, 0.3); x.lineTo(0.3 + Math.cos(Math.PI * 1.9) * 0.2, 0.3 + Math.sin(Math.PI * 1.9) * 0.2); x.stroke(); });
      const gm = new THREE.Mesh(new THREE.CircleGeometry(0.3, 20), new THREE.MeshBasicMaterial({ map: gt })); gm.position.set(GX - 0.24, 1.8, GZ); gm.rotation.y = -Math.PI / 2; R.add(gm); C(0.04, 0.04, 0.2, BRASS, GX - 0.14, 1.8, GZ, 6).rotation.z = Math.PI / 2; }
    // GÓC BÌNH Ô-XY (chỗ nhặt nhiệm vụ 2): giá 3 bình + mũ du hành + áp phích Mặt Trăng
    { const OX = 15.1, OZ = 12.6; B(0.9, 0.12, 4.0, WOODD, OX, 0.06, OZ); B(0.12, 1.3, 4.0, WOODD, OX + 0.4, 0.65, OZ); sol(OX, OZ, 0.5, 2.05);
      [-1.3, 0, 1.3].forEach((dz, i) => { const tank = new THREE.Group(); tank.position.set(OX - 0.1, 0, OZ + dz); R.add(tank); const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.2, 14), mat(i === 1 ? 0xdfe3e8 : 0x2f6f8f)); tb.position.y = 0.75; tank.add(tb); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(i === 1 ? 0xdfe3e8 : 0x2f6f8f)); cap.position.y = 1.35; tank.add(cap);
        const vl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 6), mat(BRASS)); vl.position.y = 1.62; tank.add(vl); const hd = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.04), mat(0x8b2e2e)); hd.position.y = 1.72; tank.add(hd); const bd = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.12, 14), mat(0xf4ead2)); bd.position.y = 0.95; tank.add(bd); });
      const tp = textPlate("OXYGEN", 1.5, 0.5, "#1c4f6e", "#f4ead2"); tp.position.set(OX + 0.32, 2.15, OZ); tp.rotation.y = -Math.PI / 2; R.add(tp);
      const post = skin(2.6, 1.8, 60, (x, w, h) => { x.fillStyle = "#0b1230"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; for (let i = 0; i < 60; i++) x.fillRect((i * 0.97) % w, (i * 0.61) % h, 0.025, 0.025); x.fillStyle = "#c8c4b8"; x.beginPath(); x.arc(1.9, 0.75, 0.42, 0, 7); x.fill(); x.fillStyle = "#a8a498"; [[1.8, 0.7, 0.1], [2.05, 0.9, 0.07], [1.75, 0.95, 0.06]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); });
        x.fillStyle = "#3a7bd5"; x.beginPath(); x.arc(0.7, 1.3, 0.38, 0, 7); x.fill(); x.fillStyle = "#4f9a4a"; x.fillRect(0.55, 1.1, 0.25, 0.15); x.fillStyle = "#f0d48a"; x.font = "bold 0.2px Georgia, serif"; x.textAlign = "center"; x.fillText("TO THE MOON", w / 2, 0.3); });
      const pm = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.8), new THREE.MeshLambertMaterial({ map: post })); pm.position.set(HW - 0.04, 2.6, OZ + 1.2); pm.rotation.y = -Math.PI / 2; R.add(pm);
      const hx = 12.6, hz = 15.4; C(0.3, 0.38, 0.9, IRON, hx, 0.45, hz, 12); sol(hx, hz, 0.45, 0.45); const hel = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 12), mat(0xf2f2f4)); hel.position.set(hx, 1.2, hz); hel.scale.y = 1.05; R.add(hel);
      const vis = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10, -0.9, 1.8, 0.6, 1.4), new THREE.MeshLambertMaterial({ color: 0xc9a227, emissive: 0x3a2c00 })); vis.position.set(hx - 0.2, 1.2, hz); vis.rotation.y = -Math.PI / 2; R.add(vis); C(0.2, 0.2, 0.1, 0x9aa0a8, hx, 0.88, hz, 12); }
    // ======== 4. BÀN THỢ & BẢN VẼ (tây) ========
    sign("TOOLS & DESIGN", 4.0, -HW + 0.1, 5.2, 5, Math.PI / 2);
    bench(-14.8, 4.5, 8, 1.6, false);
    { const pgb = skin(5, 2.2, 40, (x, w, h) => { x.fillStyle = "#8a6a44"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(0,0,0,.18)"; for (let X = 0.2; X < w; X += 0.3) for (let Y = 0.2; Y < h; Y += 0.3) x.fillRect(X, Y, 0.03, 0.03);
        x.fillStyle = "#f4ead2"; x.strokeStyle = "#f4ead2"; x.lineWidth = 0.08; x.beginPath(); x.moveTo(0.6, 0.5); x.lineTo(1.4, 0.5); x.stroke(); x.fillRect(0.8, 0.3, 0.4, 0.45); x.fillRect(0.95, 0.75, 0.1, 0.9);   // búa
        x.beginPath(); x.moveTo(1.9, 0.4); x.lineTo(3.0, 0.4); x.lineTo(3.0, 0.7); x.lineTo(1.9, 0.9); x.closePath(); x.fill(); x.fillRect(3.0, 0.5, 0.35, 0.18);   // cưa
        x.lineWidth = 0.1; x.beginPath(); x.moveTo(3.7, 0.4); x.lineTo(4.1, 1.3); x.moveTo(4.3, 0.4); x.lineTo(3.9, 1.3); x.stroke();   // kìm
        x.beginPath(); x.arc(1.0, 1.7, 0.22, 0, 7); x.stroke(); x.fillRect(0.95, 1.9, 0.12, 0.3); x.beginPath(); x.moveTo(2.4, 1.3); x.lineTo(2.4, 2.1); x.lineWidth = 0.1; x.stroke(); });   // cờ-lê, tua vít
      const pm = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.2), new THREE.MeshLambertMaterial({ map: pgb })); pm.position.set(-HW + 0.04, 2.5, 4.5); pm.rotation.y = Math.PI / 2; R.add(pm); }
    // ê-tô, mỏ hàn, kìm, búa, cưa trên bàn (bàn dọc theo z, mặt trên y ≈ 1.05)
    { const TXb = -14.8; B(0.4, 0.3, 0.3, 0x2e5d3a, TXb, BY + 0.15, 1.2); B(0.12, 0.2, 0.3, 0x2e5d3a, TXb + 0.26, BY + 0.2, 1.2); B(0.12, 0.2, 0.3, IRON, TXb - 0.26, BY + 0.2, 1.2); C(0.02, 0.02, 0.5, IRON, TXb, BY + 0.28, 1.2, 5).rotation.z = Math.PI / 2; B(0.04, 0.04, 0.3, IRON, TXb - 0.5, BY + 0.28, 1.2).rotation.y = 0.2;
      B(0.5, 0.03, 0.26, IRON, TXb, BY + 0.03, 2.9); const si = C(0.015, 0.015, 0.5, 0x555a63, TXb, BY + 0.1, 2.9, 5); si.rotation.x = Math.PI / 2; si.rotation.z = 0.1; const tip = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 5), new THREE.MeshBasicMaterial({ color: 0xff7a3a })); tip.position.set(TXb, BY + 0.1, 3.18); R.add(tip); C(0.035, 0.035, 0.26, WOODD, TXb, BY + 0.1, 2.7, 6).rotation.x = Math.PI / 2;
      [-1, 1].forEach(s => { const pl = B(0.04, 0.03, 0.4, 0xb22222, TXb + s * 0.04, BY + 0.05, 4.3); pl.rotation.y = s * 0.12; }); B(0.1, 0.03, 0.14, IRON, TXb, BY + 0.05, 4.12);
      B(0.5, 0.05, 0.05, WOODD, TXb, BY + 0.05, 5.8).rotation.y = 0.3; B(0.2, 0.12, 0.1, 0x555a63, TXb + 0.12, BY + 0.1, 5.7).rotation.y = 0.3;
      B(0.8, 0.12, 0.03, 0xb8bcc4, TXb, BY + 0.05, 7.1).rotation.y = -0.2; B(0.1, 0.16, 0.04, WOODD, TXb + 0.32, BY + 0.1, 7.0); }
    // đe trên gốc cây
    { const AXn = -9.8, AZn = 4.5; C(0.5, 0.58, 0.65, 0x7a5a3a, AXn, 0.325, AZn, 10); B(1.0, 0.18, 0.4, 0x2b2b2f, AXn, 0.75, AZn); B(0.5, 0.26, 0.3, 0x2b2b2f, AXn, 0.6, AZn); B(0.35, 0.1, 0.22, 0x2b2b2f, AXn - 0.65, 0.78, AZn); sol(AXn, AZn, 0.62, 0.58); }
    // BẢNG BẢN VẼ THIẾT KẾ ghim giấy xanh (tường tây, phía cửa)
    { const BZb = 13; B(0.08, 2.4, 3.6, WOODD, -HW + 0.06, 2.1, BZb);
      const bp = skin(3.2, 2.1, 70, (x, w, h) => { x.fillStyle = "#c9b48a"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f4d8a"; x.fillRect(0.12, 0.1, w - 0.24, h - 0.2); x.strokeStyle = "#e6f1ff"; x.lineWidth = 0.025;
          x.strokeRect(0.25, 0.22, w - 0.5, h - 0.44); x.beginPath(); x.arc(0.95, 0.95, 0.38, 0, 7); x.stroke(); x.strokeRect(0.8, 1.3, 0.3, 0.2); x.beginPath(); x.moveTo(0.85, 1.5); x.lineTo(0.85, 1.65); x.moveTo(1.05, 1.5); x.lineTo(1.05, 1.65); x.stroke();
          x.beginPath(); x.ellipse(2.2, 0.8, 0.5, 0.12, 0, 0, 7); x.moveTo(1.8, 0.65); x.lineTo(2.6, 0.65); x.moveTo(1.8, 0.95); x.lineTo(2.6, 0.95); x.moveTo(2.2, 0.35); x.lineTo(2.2, 1.2); x.stroke(); x.beginPath(); x.arc(2.2, 1.55, 0.22, 0, 7); x.stroke(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; x.beginPath(); x.moveTo(2.2 + Math.cos(a) * 0.22, 1.55 + Math.sin(a) * 0.22); x.lineTo(2.2 + Math.cos(a) * 0.3, 1.55 + Math.sin(a) * 0.3); x.stroke(); }
          x.fillStyle = "#e6f1ff"; x.font = "bold 0.16px Georgia, serif"; x.textAlign = "left"; x.fillText("INVENTION No. 1", 0.35, 1.9); x.setLineDash([0.06, 0.05]); x.beginPath(); x.moveTo(1.5, 0.3); x.lineTo(1.5, 1.8); x.stroke(); });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.1), new THREE.MeshLambertMaterial({ map: bp })); m.position.set(-HW + 0.12, 2.1, BZb); m.rotation.y = Math.PI / 2; R.add(m);
      [[-1.4, 0.9], [1.4, 0.9], [-1.4, -0.9], [1.4, -0.9]].forEach(([dz, dy]) => { const pn = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), mat(0xc0392b)); pn.position.set(-HW + 0.15, 2.1 + dy, BZb + dz); R.add(pn); });  }
    // ======== GIỮA: máy phát điện lớn kiểu "Mary Ann" ========
    { const DX = 0, DZ = -5; B(3.2, 0.3, 1.8, 0x2b2b2f, DX, 0.15, DZ); sol(DX, DZ, 1.9, 1.15);
      [-0.8, 0.8].forEach(x => { C(0.34, 0.34, 1.7, COPPER, DX + x, 1.15, DZ, 14); C(0.38, 0.38, 0.12, IRON, DX + x, 0.4, DZ, 14); C(0.38, 0.38, 0.12, IRON, DX + x, 2.0, DZ, 14); });
      B(2.2, 0.3, 0.7, IRON, DX, 2.2, DZ); C(0.4, 0.4, 0.8, 0x8a4a1c, DX, 0.55, DZ, 14).rotation.x = Math.PI / 2;
      const pu = new THREE.Group(); pu.position.set(DX + 1.9, 1.0, DZ + 0.5); R.add(pu); const pd = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.14, 20), mat(0x555a63)); pd.rotation.x = Math.PI / 2; pu.add(pd);
      for (let i = 0; i < 4; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.06, 0.12), mat(IRON)); sp.rotation.z = i * Math.PI / 4; pu.add(sp); } dyn(pu); V.spin.push({ o: pu, ax: "z", v: 0.9 });
      B(0.08, 0.3, 0.08, BRASS, DX, 2.4, DZ); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), glowM); lamp.position.set(DX, 2.75, DZ); R.add(lamp); }
    // ---- bên cạnh: thùng gỗ, cuộn dây đồng, xe đẩy (trang trí, không chắn lối) ----
    [[-14.6, -18.3], [14.8, -18.4]].forEach(([x, z], i) => { B(1.1, 0.9, 1.1, 0x9a6a3a, x, 0.45, z); B(1.1, 0.07, 1.1, WOODD, x, 0.93, z); sol(x, z, 0.6, 0.6); if (i) B(0.9, 0.7, 0.9, 0x8a5a2a, x, 1.3, z); });
    // ---- CHỖ BÀY TỪ VỰNG ----  [x, y, z, chỗ đứng x, chỗ đứng z] (tuyệt đối)
    const A = (x, y, z, sx, sz) => [cx + x, y, cz + z, cx + sx, cz + sz];
    P.anchors = {
      electric: [A(-12.4, 1.75, BZ, -12.4, BZ + 1.7), A(-11, 1.7, BZ, -11, BZ + 1.7), A(-9.4, 1.75, BZ, -9.4, BZ + 1.7), A(-7.5, 1.85, BZ, -7.5, BZ + 1.7), A(-5.9, 2.0, BZ, -5.9, BZ + 1.7), A(-4.3, 2.35, BZ, -4.3, BZ + 1.7), A(-3.7, 2.35, BZ, -3.7, BZ + 1.7)],
      engine: [A(5.6, 2.25, EZ, 5.6, EZ + 1.7), A(7.5, 1.9, EZ, 7.5, EZ + 1.7), A(8.9, 1.7, EZ, 8.9, EZ + 1.7), A(10.9, 2.35, EZ, 10.9, EZ + 1.7), A(13.8, 1.7, EZ, 13.8, EZ + 1.7), A(TX, 1.8, TZ, TX, TZ + 2.4), A(6, 4.1, -3.5, 6, -1.0)],
      cooling: [A(14.5, 1.5, -1.5, 12.5, -2.8), A(12.6, 2.2, 0.8, 10.8, 0.8), A(14.4, 2.4, 4.2, 13.2, 2.6), A(11.6, 2.0, 4.8, 9.6, 4.8), A(14.8, 2.3, 8.2, 12.7, 8.2), A(14.9, 2.3, 12.6, 12.7, 12.6), A(12.6, 1.95, 15.4, 10.8, 15.4)],
      tools: [A(-14.8, 1.55, 1.2, -12.9, 1.2), A(-14.8, 1.5, 2.9, -12.9, 2.9), A(-14.8, 1.35, 4.2, -12.9, 4.2), A(-14.8, 1.35, 5.8, -12.9, 5.8), A(-14.8, 1.3, 7.1, -12.9, 7.1), A(-9.8, 1.5, 4.5, -8.0, 4.5), A(-15.3, 2.3, 13, -13.6, 13)]
    };
    // thứ tự chỗ bày KHỚP thứ tự món trong VOCAB.invent (places.js) của từng khu
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    STATIONS.invent = { x: cx - 6, z: cz - 2 };   // trạm thí nghiệm nhiệm vụ danh nhân (chương 3)
    g.traverse(o => { if (o.isMesh && o.position.y > 3.5 && !o.userData.flag) o.userData.flat = true; });
    V.R = R; V.bx = [cx, cz];
  }
  // ---- chuyển động (chỉ chạy khi đang đứng trong nhà này) ----
  let last = 0, inside = false;
  function tick(now) {
    requestAnimationFrame(tick); const t = now / 1000, dt = Math.min(0.1, t - last); last = t;
    const on = !!(V && typeof room !== "undefined" && room && room.P === V.P); if (!on) { inside = false; return; } inside = true;
    V.spin.forEach(s => { s.o.rotation[s.ax] += s.v * dt; });
    if (V.rod) { const a = V.rod.fw.rotation.z; V.rod.o.position.x = 0.5 + Math.cos(a) * 0.2; V.rod.o.position.y = 0.5 + Math.sin(a) * 0.04; }
    if (V.train) { const T = V.train; T.a += dt * 0.7; T.o.position.set(T.cx + Math.cos(T.a) * 1.6, 0.96, T.cz + Math.sin(T.a) * 1.0); T.o.rotation.y = -T.a - Math.PI / 2 + Math.PI; }
    if (V.plane) { const p = V.plane; p.o.position.y = p.y + Math.sin(t * 0.8) * 0.06; p.o.rotation.x = Math.sin(t * 0.6) * 0.04; p.prop.rotation.x += dt * 14; }
    if (V.sway) V.sway.rotation.y = -0.4 + Math.sin(t * 0.5) * 0.7;
    if (V.arcs && (V.arcT -= dt) <= 0) {   // tia sáng cuộn dây Tesla: 5 đường gấp khúc, đổi mỗi ~0,06 giây
      V.arcT = 0.06; const pos = V.arcs.geometry.attributes.position, a = V.arcTop, b = V.arcEnd; let k = 0;
      for (let i = 0; i < 5; i++) { const ang = Math.random() * 6.283, rr = 0.25 + Math.random() * 0.55, e = i === 0 ? b : [a[0] + Math.cos(ang) * rr, a[1] + (Math.random() - 0.3) * 0.5, a[2] + Math.sin(ang) * rr]; let px = a[0], py = a[1], pz = a[2];
        for (let s = 1; s <= 4; s++) { const f = s / 4, nx = a[0] + (e[0] - a[0]) * f + (s < 4 ? (Math.random() - 0.5) * 0.12 : 0), ny = a[1] + (e[1] - a[1]) * f + (s < 4 ? (Math.random() - 0.5) * 0.12 : 0), nz = a[2] + (e[2] - a[2]) * f + (s < 4 ? (Math.random() - 0.5) * 0.12 : 0);
          pos.setXYZ(k++, px, py, pz); pos.setXYZ(k++, nx, ny, nz); px = nx; py = ny; pz = nz; } }
      pos.needsUpdate = true; }
  }
  requestAnimationFrame(tick);
  return { furnish, wall: brickWall };
})();
INTERIORS["inventhall"] = { furnish: INVENT_HALL.furnish, wall: INVENT_HALL.wall };
