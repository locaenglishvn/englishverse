/* EnglishVerse – ngoại thất WORLD FOOD EXPO (trung tâm triển lãm ẩm thực thế giới, 01/12 đợt 4). Mỗi nơi 1 file (xem docs/TEAM.md).
   Toà nhà 21 × 28 m cao 8 m màu kem; MÁI = NẮP CHUÔNG BẠC (cloche) khổng lồ úp trên chiếc ĐĨA trắng viền vàng, núm cầm vàng, 12 gân vàng.
   Mặt tiền: sảnh kính vòm giữa (đèn chùm), cửa kính đôi, biển "WORLD FOOD EXPO" có hàng bóng đèn, 2 cánh có cờ các nước (vẽ đúng: Nhật, Ý, Pháp, Việt Nam, Thái Lan, Ấn Độ, Trung Quốc, Mỹ).
   Hai bên cửa: NĨA và THÌA bạc khổng lồ dựng đứng. Sân trước: mái hiên sọc cam trắng, XE BÁN ĐỒ ĂN nhỏ (bên trái), bàn ô dù (bên phải), chậu cây, đèn.
   FOOD_GFX.flag(...) dùng chung với nội thất parts/interiors/foodexpo.js (vẽ quốc kỳ bằng canvas). Mặt tiền quay +z. Không có vật chuyển động. */
const FOOD_GFX = {
  star(x, cx, cy, r, rot) {   // ngôi sao 5 cánh đặc (tô màu hiện tại)
    x.beginPath(); for (let i = 0; i < 10; i++) { const a = (rot || -Math.PI / 2) + i * Math.PI / 5, rr = i % 2 ? r * 0.382 : r; i ? x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : x.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fill();
  },
  flag(x, code, X, Y, w, h) {   // quốc kỳ phẳng trong khung w × h (đơn vị mét của skin). Chỉ vẽ các nước chắc chắn đúng.
    x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.translate(X, Y);
    const R = (c, a, b, ww, hh) => { x.fillStyle = c; x.fillRect(a, b, ww, hh); };
    if (code === "JP") { R("#ffffff", 0, 0, w, h); x.fillStyle = "#bc002d"; x.beginPath(); x.arc(w / 2, h / 2, h * 0.3, 0, 7); x.fill(); }
    else if (code === "IT") { R("#009246", 0, 0, w / 3, h); R("#ffffff", w / 3, 0, w / 3, h); R("#ce2b37", w * 2 / 3, 0, w / 3, h); }
    else if (code === "FR") { R("#0055a4", 0, 0, w / 3, h); R("#ffffff", w / 3, 0, w / 3, h); R("#ef4135", w * 2 / 3, 0, w / 3, h); }
    else if (code === "VN") { R("#da251d", 0, 0, w, h); x.fillStyle = "#ffff00"; FOOD_GFX.star(x, w / 2, h / 2 + h * 0.03, h * 0.3); }
    else if (code === "TH") { const u = h / 6; R("#a51931", 0, 0, w, h); R("#f4f5f8", 0, u, w, u * 4); R("#2d2a4a", 0, u * 2, w, u * 2); }
    else if (code === "IN") { R("#ff9933", 0, 0, w, h / 3); R("#ffffff", 0, h / 3, w, h / 3); R("#138808", 0, h * 2 / 3, w, h / 3); x.strokeStyle = "#000080"; x.lineWidth = h * 0.012; x.beginPath(); x.arc(w / 2, h / 2, h * 0.14, 0, 7); x.stroke(); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; x.beginPath(); x.moveTo(w / 2, h / 2); x.lineTo(w / 2 + Math.cos(a) * h * 0.14, h / 2 + Math.sin(a) * h * 0.14); x.stroke(); } }
    else if (code === "CN") { R("#de2910", 0, 0, w, h); x.fillStyle = "#ffde00"; FOOD_GFX.star(x, w * 0.17, h * 0.25, h * 0.17); [[0.34, 0.1, 0.35], [0.4, 0.2, 0.15], [0.4, 0.33, 0.1], [0.34, 0.43, 0.05]].forEach(([a, b, c]) => FOOD_GFX.star(x, w * a, h * b + h * 0.07, h * 0.055, Math.atan2(h * 0.25 - (h * b + h * 0.07), w * 0.17 - w * a) + Math.PI)); }
    else if (code === "TR") { R("#e30a17", 0, 0, w, h); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(w * 0.38, h / 2, h * 0.25, 0, 7); x.fill(); x.fillStyle = "#e30a17"; x.beginPath(); x.arc(w * 0.44, h / 2, h * 0.2, 0, 7); x.fill(); x.fillStyle = "#ffffff"; FOOD_GFX.star(x, w * 0.56, h / 2, h * 0.12, 0); }
    else if (code === "US") { const u = h / 13; for (let i = 0; i < 13; i++) R(i % 2 ? "#ffffff" : "#b22234", 0, i * u, w, u + 0.001); R("#3c3b6e", 0, 0, w * 0.4, u * 7); x.fillStyle = "#ffffff"; for (let r = 0; r < 9; r++) for (let c = 0; c < (r % 2 ? 5 : 6); c++) { x.beginPath(); x.arc(w * 0.4 * ((r % 2 ? 2 : 1) + c * 2) / 12.4 + 0.0, u * 7 * (r + 1) / 10, h * 0.018, 0, 7); x.fill(); } }
    else R("#dddddd", 0, 0, w, h);
    x.restore(); x.strokeStyle = "rgba(0,0,0,.25)"; x.lineWidth = Math.max(h * 0.02, 0.01); x.strokeRect(X, Y, w, h);
  }
};
EXTERIORS_EXTRA["foodexpo"] = function (g, P) {
  const W = P.w, D = P.d, H = 8, FZ = D / 2, CREAM = 0xfff4e6, ORANGE = 0xe8590c, GOLD = 0xe0b13a, SILV = new THREE.MeshLambertMaterial({ color: 0xdfe5ea, emissive: 0x2e3238 });
  lb(g, W, H, D, CREAM, 0, H / 2, 0);
  lb(g, W + 0.3, 0.7, D + 0.3, 0xb08968, 0, 0.35, 0);   // chân tường gỗ
  [W / 2 + 0.04, -W / 2 - 0.04].forEach(x => [2.4, 4.6, 6.6].forEach(y => lb(g, 0.06, 0.18, D, 0xf0dcc0, x, y, 0))); [2.4, 4.6, 6.6].forEach(y => lb(g, W, 0.18, 0.06, 0xf0dcc0, 0, y, -FZ - 0.04));
  // ---- mặt tiền: sảnh kính vòm, cửa, biển có bóng đèn, 2 cánh có cờ ----
  const facade = skin(W, H, 24, (x, w, h) => {
    x.fillStyle = "#fff1de"; x.fillRect(0, 0, w, h); x.fillStyle = "#f3dcbc"; for (let X = 0.5; X < w; X += 1.4) x.fillRect(X, 1.4, 0.05, h);
    x.fillStyle = "#b08968"; x.fillRect(0, h - 0.7, w, 0.7); x.fillStyle = "#e8590c"; x.fillRect(0, 0, w, 0.3);
    // sảnh kính vòm giữa
    const gx = 5.2, gw = 10.6, gy = 1.9; x.fillStyle = "#8a5a33"; archPath(x, gx - 0.25, gy - 0.25, gw + 0.5, h - gy + 0.25 - 0.7); x.fill();
    const gr = x.createLinearGradient(0, gy, 0, h); gr.addColorStop(0, "#fff3c4"); gr.addColorStop(0.5, "#ffe9a8"); gr.addColorStop(1, "#ffd48a"); x.fillStyle = gr; archPath(x, gx, gy, gw, h - gy - 0.7); x.fill();
    x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.ellipse(w / 2, gy + 1.2, 1.1, 0.5, 0, 0, 7); x.fill();   // đèn chùm (bóng sáng)
    x.strokeStyle = "#f2b134"; x.lineWidth = 0.05; x.beginPath(); x.moveTo(w / 2, gy + 0.2); x.lineTo(w / 2, gy + 0.9); x.stroke(); [-0.7, 0, 0.7].forEach(o => { x.fillStyle = "#ffb703"; x.beginPath(); x.arc(w / 2 + o, gy + 1.5, 0.16, 0, 7); x.fill(); });
    x.fillStyle = "rgba(200,120,40,.35)"; [[7.0, 4.6], [8.4, 4.9], [12.6, 4.6], [14.0, 4.9]].forEach(([X, Y]) => { x.beginPath(); x.ellipse(X, Y + 0.7, 0.45, 0.35, 0, 0, 7); x.fill(); x.fillRect(X - 0.3, Y + 1.0, 0.6, 1.2); });   // bóng người / bàn trong sảnh
    x.strokeStyle = "#8a5a33"; x.lineWidth = 0.09; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(gx + i * gw / 5, gy + 1.2); x.lineTo(gx + i * gw / 5, h - 0.7); x.stroke(); } x.beginPath(); x.moveTo(gx, 4.4); x.lineTo(gx + gw, 4.4); x.stroke();
    x.fillStyle = "#6b4423"; x.fillRect(w / 2 - 1.75, h - 3.55, 3.5, 2.85); x.fillStyle = "#d7f3ff"; x.fillRect(w / 2 - 1.62, h - 3.42, 1.55, 2.72); x.fillRect(w / 2 + 0.07, h - 3.42, 1.55, 2.72); x.fillStyle = "#e0b13a"; x.fillRect(w / 2 - 0.35, h - 2.2, 0.12, 0.6); x.fillRect(w / 2 + 0.23, h - 2.2, 0.12, 0.6);
    // biển tên có bóng đèn
    const sx = 3.4, sw = w - 6.8; x.fillStyle = "#7a1f0c"; x.fillRect(sx, 0.45, sw, 1.15); x.fillStyle = "#e0b13a"; x.fillRect(sx, 0.45, sw, 0.06); x.fillRect(sx, 1.54, sw, 0.06);
    x.fillStyle = "#fff3b0"; for (let i = 0; i <= 28; i++) { x.beginPath(); x.arc(sx + 0.15 + i * (sw - 0.3) / 28, 0.35, 0.05, 0, 7); x.fill(); x.beginPath(); x.arc(sx + 0.15 + i * (sw - 0.3) / 28, 1.7, 0.05, 0, 7); x.fill(); }
    signText(x, "WORLD FOOD EXPO", w / 2, 1.03, sw - 0.8, 0.82, "#ffe9a8");
    // 2 cánh: cờ các nước (2 × 2 mỗi bên) + chữ
    const wing = (X0, codes) => { x.fillStyle = "#fff8ec"; x.fillRect(X0, 1.9, 4.4, 5.3); x.strokeStyle = "#b08968"; x.lineWidth = 0.08; x.strokeRect(X0, 1.9, 4.4, 5.3); codes.forEach((c, i) => FOOD_GFX.flag(x, c, X0 + 0.45 + (i % 2) * 1.95, 2.3 + Math.floor(i / 2) * 1.55, 1.5, 1.0)); signText(x, "TASTE", X0 + 2.2, 5.75, 3.8, 0.6, "#c2410c"); signText(x, "THE WORLD", X0 + 2.2, 6.4, 3.8, 0.5, "#c2410c"); };
    wing(0.4, ["JP", "IT", "FR", "VN"]); wing(w - 4.8, ["TH", "IN", "CN", "US"]);
  });
  face(g, facade, W, H, 0, H / 2, FZ + 0.03);
  // ---- MÁI = NẮP CHUÔNG BẠC (cloche) úp trên chiếc đĩa trắng ----
  const rx = W / 2 - 0.4, rz = D / 2 - 0.4, DH = 5.6;
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.4, 40), mat(0xf8f9fa)); plate.scale.set(W / 2 + 0.8, 1, D / 2 + 0.8); plate.position.y = H + 0.2; g.add(plate);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.12, 40), mat(GOLD)); rim.scale.set(W / 2 + 0.95, 1, D / 2 + 0.95); rim.position.y = H + 0.06; g.add(rim);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2), SILV); dome.scale.set(rx, DH, rz); dome.position.y = H + 0.4; g.add(dome);
  for (let k = 0; k < 6; k++) { const th = k * Math.PI / 6, r = 1 / Math.sqrt(Math.cos(th) * Math.cos(th) / (rx * rx) + Math.sin(th) * Math.sin(th) / (rz * rz)); const rib = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 5, 28, Math.PI), mat(GOLD)); rib.scale.set(r * 1.006, DH * 1.006, 1); rib.rotation.y = -th; rib.position.y = H + 0.4; rib.userData.flat = true; g.add(rib); }
  lc(g, 0.35, 0.5, 0.6, GOLD, 0, H + 0.4 + DH + 0.15, 0, 12); const knob = new THREE.Mesh(new THREE.SphereGeometry(0.85, 14, 10), mat(GOLD)); knob.position.set(0, H + 0.4 + DH + 0.95, 0); g.add(knob);
  // ---- mái hiên sọc cam trắng trước cửa ----
  for (let i = 0; i < 8; i++) { const s = lb(g, 1, 0.12, 3.2, i % 2 ? 0xf8f9fa : ORANGE, -3.5 + i, 3.55 - 0.3, FZ + 1.6); s.rotation.x = 0.17; }
  [-3.9, 3.9].forEach(x => lc(g, 0.13, 0.13, 3.3, GOLD, x, 1.65, FZ + 3.0, 8)); lb(g, 8.2, 0.14, 0.14, GOLD, 0, 3.15, FZ + 3.08);
  lb(g, 9, 0.12, 5.5, 0xe9d8b6, 0, 0.06, FZ + 2.75);   // thảm sân trước
  // ---- NĨA và THÌA bạc khổng lồ ----
  const FK = 8.6, FKZ = FZ + 1.4;
  { const f = new THREE.Group(); f.position.set(-FK, 0, FKZ); f.rotation.z = 0.06; g.add(f);   // nĩa (4 răng)
    const add = (w, h, d, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), SILV); m.position.set(x, y, 0); f.add(m); };
    add(0.5, 4.8, 0.3, 0, 2.4); add(1.7, 0.5, 0.3, 0, 5.0); add(2.4, 1.0, 0.3, 0, 5.6); [-1, -0.33, 0.33, 1].forEach(o => add(0.34, 2.2, 0.3, o * 0.98, 7.2)); lb(f, 0.9, 0.4, 0.9, GOLD, 0, 0.2, 0); }
  { const s = new THREE.Group(); s.position.set(FK, 0, FKZ); s.rotation.z = -0.06; g.add(s);   // thìa
    const sh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 5.2, 0.3), SILV); sh.position.y = 2.6; s.add(sh); const hd = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), SILV); hd.scale.set(1.2, 1.7, 0.35); hd.position.y = 6.9; s.add(hd); lb(s, 0.9, 0.4, 0.9, GOLD, 0, 0.2, 0); }
  // ---- XE BÁN ĐỒ ĂN (trái) ----
  { const tx = -6.4, tz = FZ + 4.4, T = new THREE.Group(); T.position.set(tx, 0, tz); g.add(T);
    lb(T, 4.4, 1.9, 2.1, 0xff922b, 0, 1.45, 0); lb(T, 1.3, 1.3, 2.0, 0xff922b, -2.8, 1.1, 0); lb(T, 0.7, 0.55, 1.8, 0x74c0fc, -3.1, 1.5, 0); lb(T, 4.4, 0.12, 2.2, 0xf8f9fa, 0, 2.45, 0);
    lb(T, 2.8, 0.8, 0.06, 0x2b2b2b, 0.2, 1.7, 1.06); lb(T, 2.6, 0.08, 0.5, 0xf8f9fa, 0.2, 1.3, 1.25); for (let i = 0; i < 6; i++) { const a = lb(T, 0.5, 0.08, 0.9, i % 2 ? 0xf8f9fa : 0xc92a2a, -1.0 + i * 0.5 + 0.25, 2.2, 1.5); a.rotation.x = 0.35; }
    [[-2.2, 1.0], [-2.2, -1.0], [1.5, 1.0], [1.5, -1.0]].forEach(([x, z]) => { const w = lc(T, 0.45, 0.45, 0.3, 0x212529, x, 0.45, z, 12); w.rotation.x = Math.PI / 2; });
    const e = emojiSprite("🌮", 0.9); e.position.set(tx + 0.2, 3.3, tz + 1.1); g.add(e); }
  // ---- bàn ô dù (phải) ----
  [[6.2, FZ + 3.0, 0xe03131], [9.0, FZ + 5.6, 0xfab005]].forEach(([x, z, c]) => { lc(g, 0.07, 0.07, 2.5, 0x868e96, x, 1.25, z, 6); const u = new THREE.Mesh(new THREE.ConeGeometry(1.7, 0.7, 10), mat(c)); u.position.set(x, 2.7, z); g.add(u);
    lc(g, 0.7, 0.7, 0.08, 0xf8f9fa, x, 0.72, z, 14); lc(g, 0.1, 0.1, 0.72, 0x868e96, x, 0.36, z, 6); [[-1.1, 0], [1.1, 0]].forEach(([dx]) => { lc(g, 0.22, 0.22, 0.45, 0x6b4423, x + dx, 0.22, z, 8); }); });
  // ---- chậu cây + đèn ----
  [[-9.6, FZ + 0.9], [9.6, FZ + 0.9], [-3.2, FZ + 0.7], [3.2, FZ + 0.7]].forEach(([x, z]) => { lc(g, 0.55, 0.42, 0.7, 0xc2653a, x, 0.35, z, 10); const b = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 8), mat(0x2f9e44)); b.position.set(x, 1.15, z); g.add(b); });
  [-11.6, 11.6].forEach(x => { lc(g, 0.07, 0.09, 3.2, 0x343a40, x, 1.6, FZ + 5.4, 8); const l = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), mat(0xffe066)); l.position.set(x, 3.3, FZ + 5.4); g.add(l); });
  return { solids: [[0, 0, W / 2, D / 2], [-FK, FKZ, 0.9, 0.5], [FK, FKZ, 0.9, 0.5], [-6.4, FZ + 4.4, 2.5, 1.2], [6.2, FZ + 3.0, 0.8, 0.8], [9.0, FZ + 5.6, 0.8, 0.8], [-3.9, FZ + 3.0, 0.2, 0.2], [3.9, FZ + 3.0, 0.2, 0.2], [-9.6, FZ + 0.9, 0.6, 0.6], [9.6, FZ + 0.9, 0.6, 0.6], [-11.6, FZ + 5.4, 0.2, 0.2], [11.6, FZ + 5.4, 0.2, 0.2]],
    door: [0, FZ + 1.5], map: [[0, 0, W, D]] };
};
