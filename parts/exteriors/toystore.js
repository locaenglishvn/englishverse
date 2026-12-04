/* EnglishVerse – ngoại thất "Toy Store" (CITY id "toystore", ô 9 × 10 m, mặt tiền +z, giữa toà nhà ở (0, 0)).
   Nhà phố màu kẹo cao 6,2 m: mặt tiền 1 ảnh (sọc hồng – kem, 2 tủ kính đầy đồ chơi, biển chữ nhiều màu "TOY STORE", cửa giữa),
   mái hiên sọc kẹo, trên nóc là tháp KHỐI XẾP HÌNH nhiều màu (có núm tròn) + GẤU BÔNG KHỔNG LỒ ngồi bên phải + chùm BÓNG BAY bên trái.
   Trước tiệm: chùm bóng bay buộc vào chậu, ngựa gỗ. Nhẹ máy: 2 ảnh + khối gộp. */
EXTERIORS_EXTRA["toystore"] = function (g, P) {
  const W = P.w, D = P.d, H = 6.2, ppm = 44, PINK = 0xff8fb8;
  lb(g, W, H, D, 0xfff0f6, 0, H / 2, 0);
  const toys = (x, X, Y, w, h, seed) => { let s = seed, X0 = X + 0.12; const pal = ["#ff6b6b", "#4dabf7", "#ffd43b", "#69db7c", "#da77f2", "#ffa94d"];
    while (X0 < X + w - 0.4) { s = (s * 16807) % 2147483647; const k = s % 3, c = pal[s % 6], r = 0.16 + (s % 4) * 0.03; x.fillStyle = c;
      if (k === 0) x.fillRect(X0, Y + h - r * 2, r * 2, r * 2); else if (k === 1) { x.beginPath(); x.arc(X0 + r, Y + h - r, r, 0, 7); x.fill(); } else { x.beginPath(); x.moveTo(X0, Y + h); x.lineTo(X0 + r, Y + h - r * 2); x.lineTo(X0 + r * 2, Y + h); x.fill(); }
      X0 += r * 2 + 0.1; } };
  const front = skin(W, H, ppm, (x, w, h) => {
    for (let X = 0, i = 0; X < w; X += 0.6, i++) { x.fillStyle = i % 2 ? "#ffe3ee" : "#ffc2d9"; x.fillRect(X, 0, 0.6, h); }   // sọc hồng – kem
    x.fillStyle = "#ffd43b"; x.fillRect(0, 0, w, 0.3); x.fillStyle = "#4dabf7"; x.fillRect(0, 0.3, w, 0.15); x.fillStyle = "#69db7c"; x.fillRect(0, h - 0.3, w, 0.3);
    // biển chữ nhiều màu
    x.fillStyle = "#6741d9"; x.fillRect(0.4, 1.55, w - 0.8, 1.3); x.fillStyle = "#ffd43b"; x.fillRect(0.4, 1.55, w - 0.8, 0.08); x.fillRect(0.4, 2.77, w - 0.8, 0.08);
    const L = "TOY STORE", col = ["#ff6b6b", "#ffd43b", "#69db7c", "", "#4dabf7", "#ff922b", "#f783ac", "#69db7c", "#ffd43b"], step = (w - 1.8) / 9;
    x.font = "bold 0.95px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
    for (let i = 0; i < 9; i++) if (L[i] !== " ") { x.fillStyle = "#2b1b5a"; x.fillText(L[i], 0.9 + step * (i + 0.5) + 0.04, 2.25 + 0.05); x.fillStyle = col[i]; x.fillText(L[i], 0.9 + step * (i + 0.5), 2.25); }
    // cửa sổ nhỏ trên
    [1.0, w - 2.6].forEach((X, i) => { x.fillStyle = "#ffffff"; x.fillRect(X - 0.08, 0.6, 1.76, 0.8); x.fillStyle = "#ffe8a3"; x.fillRect(X, 0.68, 1.6, 0.64); toys(x, X, 0.7, 1.6, 0.6, 5 + i); });
    // 2 tủ kính bày đồ chơi
    const win = (X, w2, seed) => { x.fillStyle = "#ffffff"; x.fillRect(X - 0.12, 3.1, w2 + 0.24, 2.85); x.fillStyle = "#fff6c9"; x.fillRect(X, 3.2, w2, 2.45);
      x.fillStyle = "#ff8fb8"; [4.0, 4.8].forEach(Y => x.fillRect(X, Y, w2, 0.07)); toys(x, X, 3.3, w2, 0.7, seed); toys(x, X, 4.1, w2, 0.7, seed + 3); toys(x, X, 4.9, w2, 0.7, seed + 8);
      x.fillStyle = "rgba(255,255,255,0.25)"; x.beginPath(); x.moveTo(X, 3.2); x.lineTo(X + 0.9, 3.2); x.lineTo(X + 0.1, 5.65); x.lineTo(X, 5.65); x.fill(); x.fillStyle = "#6741d9"; x.fillRect(X - 0.12, 5.65, w2 + 0.24, 0.3); };
    win(0.55, 2.55, 3); win(w - 3.1, 2.55, 21);
    // cửa giữa
    x.fillStyle = "#ffffff"; x.fillRect(w / 2 - 1.05, 3.1, 2.1, 2.9); x.fillStyle = "#6741d9"; x.fillRect(w / 2 - 0.9, 3.25, 1.8, 2.75);
    x.fillStyle = "#fff6c9"; x.fillRect(w / 2 - 0.7, 3.45, 1.4, 1.5); x.fillStyle = "#6741d9"; x.fillRect(w / 2 - 0.02, 3.45, 0.04, 1.5); x.fillStyle = "#ffd43b"; x.beginPath(); x.arc(w / 2 + 0.6, 5.3, 0.08, 0, 7); x.fill();
    signText(x, "PLAY!", w / 2, 3.85, 1.0, 0.34, "#ff6b6b");
  });
  face(g, front, W, H, 0, H / 2, D / 2 + 0.02);
  const side = skin(D, H, ppm, (x, w, h) => { for (let X = 0, i = 0; X < w; X += 0.6, i++) { x.fillStyle = i % 2 ? "#ffe3ee" : "#ffc2d9"; x.fillRect(X, 0, 0.6, h); }
    x.fillStyle = "#ffd43b"; x.fillRect(0, 0, w, 0.3); x.fillStyle = "#69db7c"; x.fillRect(0, h - 0.3, w, 0.3);
    [2.0, w - 3.6].forEach((X, i) => { x.fillStyle = "#ffffff"; x.fillRect(X - 0.1, 1.5, 1.8, 2.3); x.fillStyle = "#fff6c9"; x.fillRect(X, 1.6, 1.6, 2.1); toys(x, X, 2.8, 1.6, 0.8, 9 + i); }); });
  face(g, side, D, H, W / 2 + 0.02, H / 2, 0, Math.PI / 2); face(g, side, D, H, -W / 2 - 0.02, H / 2, 0, -Math.PI / 2); face(g, side, D, H, 0, H / 2, -D / 2 - 0.02, Math.PI);
  // mái hiên sọc kẹo
  const awn = skin(W - 1, 0.7, 40, (x, w, h) => { for (let X = 0, i = 0; X < w; X += 0.5, i++) { x.fillStyle = i % 2 ? "#ffffff" : "#ff6b9a"; x.fillRect(X, 0, 0.5, h); } x.fillStyle = "#6741d9"; x.fillRect(0, h - 0.06, w, 0.06); });
  const aw = new THREE.Mesh(new THREE.PlaneGeometry(W - 1, 1.5), new THREE.MeshLambertMaterial({ map: awn })); aw.rotation.x = -Math.PI / 2 + 0.3; aw.position.set(0, 2.95, D / 2 + 0.72); g.add(aw);
  // mái: gờ + KHỐI XẾP HÌNH (tháp bậc thang, có núm tròn)
  lb(g, W + 0.4, 0.3, D + 0.4, 0x6741d9, 0, H + 0.15, 0);
  const brick = (x, y, z, s, c) => { lb(g, s, s * 0.8, s, c, x, y + s * 0.4, z); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) lc(g, s * 0.16, s * 0.16, s * 0.16, c, x - s * 0.22 + i * s * 0.44, y + s * 0.8 + s * 0.08, z - s * 0.22 + j * s * 0.44, 8); };
  const y0 = H + 0.3, C = [0xff6b6b, 0x4dabf7, 0xffd43b, 0x69db7c, 0xda77f2, 0xff922b];
  [-3.0, -1.8, -0.6, 0.6].forEach((x, i) => brick(x, y0, D / 2 - 1, 1.1, C[i % 6])); [-2.4, -1.2, 0].forEach((x, i) => brick(x, y0 + 0.9, D / 2 - 1, 1.1, C[(i + 3) % 6])); [-1.8, -0.6].forEach((x, i) => brick(x, y0 + 1.8, D / 2 - 1, 1.1, C[(i + 1) % 6])); brick(-1.2, y0 + 2.7, D / 2 - 1, 1.1, C[5]);
  // gấu bông khổng lồ ngồi bên phải
  const bear = new THREE.Group(); bear.position.set(2.9, y0, 0.6); bear.scale.setScalar(1.35); g.add(bear);
  const sp = (r, c, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mat(c)); m.position.set(x, y, z); m.scale.set(sx || 1, sy || 1, sz || 1); bear.add(m); return m; };
  const FUR = 0xc98f4f, LIGHT = 0xf1d3a3;
  sp(0.8, FUR, 0, 0.8, 0, 1, 1.05, 0.95); sp(0.5, LIGHT, 0, 0.75, 0.55, 1, 1.1, 0.5); sp(0.58, FUR, 0, 1.95, 0.05); sp(0.2, FUR, -0.42, 2.42, 0, 1, 1, 0.6); sp(0.2, FUR, 0.42, 2.42, 0, 1, 1, 0.6); sp(0.1, LIGHT, -0.42, 2.42, 0.1); sp(0.1, LIGHT, 0.42, 2.42, 0.1);
  sp(0.26, LIGHT, 0, 1.82, 0.5, 1.1, 0.8, 0.8); sp(0.09, 0x3b2a1a, 0, 1.9, 0.72); sp(0.06, 0x1b1b1b, -0.2, 2.05, 0.5); sp(0.06, 0x1b1b1b, 0.2, 2.05, 0.5);
  sp(0.26, FUR, -0.9, 1.0, 0.25, 1, 1.5, 1); sp(0.26, FUR, 0.9, 1.0, 0.25, 1, 1.5, 1); sp(0.32, FUR, -0.5, 0.2, 0.7, 1, 0.8, 1.4); sp(0.32, FUR, 0.5, 0.2, 0.7, 1, 0.8, 1.4);
  lb(bear, 0.9, 0.18, 0.1, 0xe03131, 0, 1.45, 0.45); { const k = lb(bear, 0.2, 0.2, 0.12, 0xe03131, 0, 1.38, 0.55); k.rotation.z = 0.8; }
  // chùm bóng bay trên nóc (trái) – bóng nằm ngoài vùng xếp hình
  [[-4.2, 2.6, 0xff6b6b], [-3.6, 3.4, 0xffd43b], [-4.5, 3.6, 0x4dabf7], [-3.9, 4.4, 0x69db7c], [-3.1, 2.9, 0xda77f2]].forEach(([x, h, c], i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10), mat(c)); b.scale.y = 1.2; b.position.set(x * 0.9, y0 + h + 0.5, D / 2 - 2.5 - i * 0.2); g.add(b); lc(g, 0.012, 0.012, h, 0xdee2e6, x * 0.9, y0 + h / 2, D / 2 - 2.5 - i * 0.2, 3); });
  // trước tiệm: ngựa gỗ + chậu cây buộc bóng
  const hz = D / 2 + 1.0, hx = -3.0; lb(g, 0.9, 0.08, 0.4, 0x8d5a2b, hx, 0.25, hz); [-0.4, 0.4].forEach(s => lb(g, 0.06, 0.4, 0.3, 0x8d5a2b, hx + s, 0.2, hz));
  lb(g, 0.8, 0.45, 0.3, 0xf08c00, hx, 0.65, hz); lb(g, 0.25, 0.5, 0.25, 0xf08c00, hx + 0.45, 1.0, hz); lb(g, 0.4, 0.22, 0.22, 0xf08c00, hx + 0.65, 1.15, hz); lb(g, 0.08, 0.3, 0.2, 0x5a3a22, hx + 0.34, 1.15, hz);
  pot(g, 3.3, D / 2 + 0.8, 1.2); [[3.0, 0xff6b6b], [3.5, 0x4dabf7], [3.3, 0xffd43b]].forEach(([x, c], i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), mat(c)); b.scale.y = 1.2; b.position.set(x, 2.1 + i * 0.15, D / 2 + 0.8); g.add(b); lc(g, 0.01, 0.01, 1.7 + i * 0.15, 0xdee2e6, x, 1.2, D / 2 + 0.8, 3); });
  return { solids: [[0, 0, W / 2, D / 2], [hx, hz, 0.6, 0.35], [3.3, D / 2 + 0.8, 0.4, 0.4]], door: [0, D / 2 + 1.2], map: [[0, 0, W, D]] };
};
