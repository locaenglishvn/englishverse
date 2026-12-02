/* EnglishVerse – ngoại thất "Bookshop" (CITY id "bookshop", ô 9 × 10 m, mặt tiền +z, giữa toà nhà ở (0, 0)).
   Nhà phố gỗ xanh lá, cao 6,4 m: mặt tiền là 1 ảnh (ván gỗ xanh, 2 tủ kính bày sách hai bên cửa, biển tối "BOOKSHOP", cửa giữa), mái hiên sọc xanh – trắng,
   trên nóc là BIỂN HÌNH QUYỂN SÁCH MỞ (2 trang cong chữ BOOK / SHOP trên bìa xanh), xe đẩy sách + chậu cây trước tiệm. Nhẹ máy: 3 ảnh + vài khối. */
EXTERIORS_EXTRA["bookshop"] = function (g, P) {
  const W = P.w, D = P.d, H = 6.4, ppm = 44, GREEN = 0x2f6b3a, CREAM = 0xf6ead0, WOODC = 0x7f5539;
  lb(g, W, H, D, CREAM, 0, H / 2, 0);
  const spines = (x, X, Y, w, h, seed) => { let s = seed, X0 = X + 0.06; const pal = ["#e03131", "#1c7ed6", "#f08c00", "#7048e8", "#e64980", "#ffd43b", "#0c8599", "#f1f3f5"];
    while (X0 < X + w - 0.18) { s = (s * 16807) % 2147483647; const bw = 0.1 + (s % 7) / 40, bh = h * (0.5 + (s % 5) / 12); x.fillStyle = pal[s % 8]; x.fillRect(X0, Y + h - bh, bw, bh); X0 += bw + 0.01; } };
  const front = skin(W, H, ppm, (x, w, h) => {
    x.fillStyle = "#2f6b3a"; x.fillRect(0, 0, w, h);                                           // ván gỗ xanh
    x.fillStyle = "#25562f"; for (let X = 0.3; X < w; X += 0.45) x.fillRect(X, 0, 0.04, h);
    x.fillStyle = "#f6ead0"; x.fillRect(0, 0, w, 0.35); x.fillRect(0, h - 0.3, w, 0.3);   // đai kem trên + chân
    // biển tối
    x.fillStyle = "#17361d"; x.fillRect(0.5, 1.9, w - 1, 1.15); x.strokeStyle = "#e5c07b"; x.lineWidth = 0.06; x.strokeRect(0.6, 2.0, w - 1.2, 0.95);
    signText(x, "BOOKSHOP", w / 2, 2.38, w - 3, 0.62, "#f6ead0"); signText(x, "books · pens · paper · stories", w / 2, 2.78, w - 3.2, 0.24, "#e5c07b", "");
    // 2 cửa sổ trên có đèn
    [1.2, w - 2.8].forEach((X, i) => { x.fillStyle = "#f6ead0"; x.fillRect(X - 0.08, 0.6, 1.76, 1.08); x.fillStyle = "#ffe8a3"; x.fillRect(X, 0.68, 1.6, 0.92); x.fillStyle = "#7f5539"; x.fillRect(X + 0.78, 0.68, 0.04, 0.92); spines(x, X, 0.9, 1.6, 0.7, 11 + i); });
    // 2 tủ kính bày sách
    const win = (X, w2, seed) => { x.fillStyle = "#f6ead0"; x.fillRect(X - 0.12, 3.35, w2 + 0.24, 2.85); x.fillStyle = "#ffe8b0"; x.fillRect(X, 3.45, w2, 2.45);
      x.fillStyle = "#7f5539"; [4.2, 5.0, 5.8].forEach(Y => x.fillRect(X, Y, w2, 0.07)); spines(x, X, 3.5, w2, 0.7, seed); spines(x, X, 4.3, w2, 0.7, seed + 5); spines(x, X, 5.1, w2, 0.7, seed + 9);
      x.fillStyle = "rgba(255,255,255,0.2)"; x.beginPath(); x.moveTo(X, 3.45); x.lineTo(X + 0.9, 3.45); x.lineTo(X + 0.1, 5.9); x.lineTo(X, 5.9); x.fill(); x.fillStyle = "#7f5539"; x.fillRect(X - 0.12, 5.9, w2 + 0.24, 0.3); };
    win(0.55, 2.55, 3); win(w - 3.1, 2.55, 17);
    // cửa giữa
    x.fillStyle = "#f6ead0"; x.fillRect(w / 2 - 1.05, 3.35, 2.1, 2.95); x.fillStyle = "#5a3a22"; x.fillRect(w / 2 - 0.9, 3.5, 1.8, 2.8);
    x.fillStyle = "#ffe8b0"; x.fillRect(w / 2 - 0.7, 3.7, 1.4, 1.5); x.fillStyle = "#5a3a22"; x.fillRect(w / 2 - 0.02, 3.7, 0.04, 1.5); x.fillStyle = "#e5c07b"; x.beginPath(); x.arc(w / 2 + 0.6, 5.5, 0.07, 0, 7); x.fill();
    signText(x, "OPEN", w / 2, 4.1, 0.9, 0.3, "#c92a2a");
  });
  face(g, front, W, H, 0, H / 2, D / 2 + 0.02);
  const side = skin(D, H, ppm, (x, w, h) => { x.fillStyle = "#2f6b3a"; x.fillRect(0, 0, w, h); x.fillStyle = "#25562f"; for (let X = 0.3; X < w; X += 0.45) x.fillRect(X, 0, 0.04, h);
    x.fillStyle = "#f6ead0"; x.fillRect(0, 0, w, 0.35); x.fillRect(0, h - 0.3, w, 0.3);
    [1.8, w - 3.4].forEach((X, i) => { x.fillStyle = "#f6ead0"; x.fillRect(X - 0.1, 1.5, 1.8, 2.5); x.fillStyle = "#ffe8b0"; x.fillRect(X, 1.6, 1.6, 2.3); x.fillStyle = "#7f5539"; x.fillRect(X + 0.78, 1.6, 0.04, 2.3); x.fillRect(X, 2.7, 1.6, 0.04); }); });
  face(g, side, D, H, W / 2 + 0.02, H / 2, 0, Math.PI / 2); face(g, side, D, H, -W / 2 - 0.02, H / 2, 0, -Math.PI / 2); face(g, side, D, H, 0, H / 2, -D / 2 - 0.02, Math.PI);
  // mái: gờ gỗ + tấm xanh
  lb(g, W + 0.5, 0.3, D + 0.5, WOODC, 0, H + 0.15, 0); lb(g, W + 0.2, 0.5, 0.3, GREEN, 0, H + 0.55, D / 2 + 0.15);
  // mái hiên sọc xanh – trắng trước cửa
  const awn = skin(W - 1, 0.7, 40, (x, w, h) => { for (let X = 0, i = 0; X < w; X += 0.5, i++) { x.fillStyle = i % 2 ? "#ffffff" : "#2f9e44"; x.fillRect(X, 0, 0.5, h); } x.fillStyle = "#17361d"; x.fillRect(0, h - 0.06, w, 0.06); });
  const aw = new THREE.Mesh(new THREE.PlaneGeometry(W - 1, 1.5), new THREE.MeshLambertMaterial({ map: awn })); aw.rotation.x = -Math.PI / 2 + 0.3; aw.position.set(0, 3.05, D / 2 + 0.72); g.add(aw);
  // BIỂN QUYỂN SÁCH MỞ trên nóc: bìa xanh + 2 trang cong chữ BOOK / SHOP
  const bk = new THREE.Group(); bk.position.set(0, H + 0.7, D / 2 - 0.5); g.add(bk);
  lb(bk, 4.6, 0.25, 0.9, 0x1d4a28, 0, 0.12, 0);
  [-1, 1].forEach(s => { const pg = new THREE.Group(); pg.position.set(s * 0.05, 0.25, 0); pg.rotation.z = -s * 0.22; bk.add(pg);
    lb(pg, 2.25, 1.9, 0.14, 0x1d4a28, s * 1.15, 0.95, -0.06); lb(pg, 2.1, 1.75, 0.1, 0xfff4d6, s * 1.15, 0.95, 0.02);
    const t = textPlate(s < 0 ? "BOOK" : "SHOP", 1.9, 1.0, "#fff4d6", "#2f6b3a"); t.position.set(s * 1.15, 1.2, 0.08); pg.add(t);
    for (let i = 0; i < 3; i++) lb(pg, 1.5, 0.05, 0.02, 0xc9b98a, s * 1.15, 0.45 - i * 0.14 + 0.1, 0.075); });
  // xe đẩy sách bên trái cửa + chậu cây + chồng sách
  const cart = [-3.2, D / 2 + 0.9]; lb(g, 1.5, 0.12, 0.8, WOODC, cart[0], 0.8, cart[1]); lb(g, 0.08, 0.8, 0.7, 0x5a3a22, cart[0] - 0.65, 0.4, cart[1]); lb(g, 0.08, 0.8, 0.7, 0x5a3a22, cart[0] + 0.65, 0.4, cart[1]);
  [0xe03131, 0x1c7ed6, 0xf08c00, 0x7048e8, 0xffd43b].forEach((c, i) => { lb(g, 0.26, 0.5, 0.36, c, cart[0] - 0.55 + i * 0.27, 1.11, cart[1] - 0.1).rotation.z = (i - 2) * 0.12; });
  lb(g, 1.5, 0.3, 0.1, 0x2f9e44, cart[0], 1.5, cart[1] + 0.4);
  pot(g, 3.2, D / 2 + 0.8, 1.3); pot(g, -4.1, D / 2 + 0.5, 0.9);
  const sp = textPlate("SALE · BOOKS 10 COINS", 1.3, 0.24, "#2f9e44", "#ffffff"); sp.position.set(cart[0], 1.5, cart[1] + 0.46); g.add(sp);
  return { solids: [[0, 0, W / 2, D / 2], [cart[0], cart[1], 0.8, 0.45], [3.2, D / 2 + 0.8, 0.4, 0.4], [-4.1, D / 2 + 0.5, 0.3, 0.3]], door: [0, D / 2 + 1.2], map: [[0, 0, W, D]] };
};
