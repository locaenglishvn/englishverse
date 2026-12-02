/* EnglishVerse – ngoại thất "Gift Shop" (CITY id "giftshop", ô 10 × 10 m, mặt tiền +z, giữa toà nhà ở (0, 0)).
   Nhà phố tím – hồng cao 6 m: mặt tiền 1 ảnh (tường tím nhạt chấm trắng, dải ruy băng hồng dọc hai bên cửa, biển hồng "GIFT SHOP" có đuôi ruy băng,
   2 cửa sổ bày quà có nơ + bóng bay + thiệp, cửa giữa có vòng hoa), mái hiên hồng – trắng rua cuốn, trên nóc là HỘP QUÀ KHỔNG LỒ thắt NƠ đỏ vàng.
   Trước tiệm: chồng hộp quà + chậu hoa. Nhẹ máy: 2 ảnh + khối gộp. */
EXTERIORS_EXTRA["giftshop"] = function (g, P) {
  const W = P.w, D = P.d, H = 6, ppm = 44;
  lb(g, W, H, D, 0xe5dbff, 0, H / 2, 0);
  const gifts = (x, X, Y, w, h, seed) => { let s = seed, X0 = X + 0.1; const pal = ["#ff6b6b", "#4dabf7", "#ffd43b", "#69db7c", "#da77f2", "#ff922b", "#f783ac"], rib = ["#ffd43b", "#ffffff", "#e03131", "#7048e8"];
    while (X0 < X + w - 0.5) { s = (s * 16807) % 2147483647; const bw = 0.28 + (s % 4) * 0.07, bh = 0.3 + (s % 3) * 0.08; x.fillStyle = pal[s % 7]; x.fillRect(X0, Y + h - bh, bw, bh);
      x.fillStyle = rib[s % 4]; x.fillRect(X0 + bw / 2 - 0.03, Y + h - bh, 0.06, bh); x.fillRect(X0, Y + h - bh * 0.55, bw, 0.05); x.beginPath(); x.arc(X0 + bw / 2 - 0.05, Y + h - bh - 0.03, 0.05, 0, 7); x.arc(X0 + bw / 2 + 0.05, Y + h - bh - 0.03, 0.05, 0, 7); x.fill(); X0 += bw + 0.1; } };
  const wallDraw = (x, w, h) => { x.fillStyle = "#e5dbff"; x.fillRect(0, 0, w, h); x.fillStyle = "#ffffff"; for (let i = 0; i < w * 5; i++) { x.beginPath(); x.arc((i * 0.61803 * w * 3) % w, (i * 0.3819 * h * 5) % h, 0.05, 0, 7); x.fill(); }
    x.fillStyle = "#7048e8"; x.fillRect(0, 0, w, 0.3); x.fillStyle = "#f783ac"; x.fillRect(0, h - 0.3, w, 0.3); };
  const front = skin(W, H, ppm, (x, w, h) => {
    wallDraw(x, w, h);
    // ruy băng hồng dọc 2 bên cửa
    [w / 2 - 1.6, w / 2 + 1.35].forEach(X => { x.fillStyle = "#f783ac"; x.fillRect(X, 0.3, 0.25, h - 0.6); });
    // biển hồng + đuôi ruy băng
    x.fillStyle = "#e64980"; x.fillRect(0.6, 1.6, w - 1.2, 1.25); x.fillStyle = "#fff0f6"; x.fillRect(0.7, 1.7, w - 1.4, 0.05); x.fillRect(0.7, 2.7, w - 1.4, 0.05);
    x.fillStyle = "#c2255c"; x.beginPath(); x.moveTo(0.3, 1.7); x.lineTo(0.6, 1.7); x.lineTo(0.6, 3.1); x.lineTo(0.45, 2.9); x.lineTo(0.3, 3.1); x.fill(); x.beginPath(); x.moveTo(w - 0.3, 1.7); x.lineTo(w - 0.6, 1.7); x.lineTo(w - 0.6, 3.1); x.lineTo(w - 0.45, 2.9); x.lineTo(w - 0.3, 3.1); x.fill();
    signText(x, "GIFT SHOP", w / 2, 2.12, w - 3.2, 0.7, "#fff0f6"); signText(x, "presents · cards · souvenirs", w / 2, 2.55, w - 3.6, 0.22, "#ffd8e8", "");
    // cửa sổ trên
    [1.2, w - 2.8].forEach((X, i) => { x.fillStyle = "#ffffff"; x.fillRect(X - 0.08, 0.6, 1.76, 0.78); x.fillStyle = "#fff0b8"; x.fillRect(X, 0.68, 1.6, 0.62); gifts(x, X, 0.7, 1.6, 0.6, 4 + i); });
    // 2 tủ kính bày quà (có bóng bay + thiệp)
    const win = (X, w2, seed) => { x.fillStyle = "#ffffff"; x.fillRect(X - 0.12, 3.35, w2 + 0.24, 2.6); x.fillStyle = "#fff0b8"; x.fillRect(X, 3.45, w2, 2.2);
      x.fillStyle = "#c2255c"; [4.3, 5.0].forEach(Y => x.fillRect(X, Y, w2, 0.06)); gifts(x, X, 3.6, w2, 0.7, seed); gifts(x, X, 4.35, w2, 0.7, seed + 5); gifts(x, X, 5.0, w2, 0.65, seed + 9);
      [["#ff6b6b", 0.35], ["#4dabf7", 0.7]].forEach(([c, dx], i) => { x.fillStyle = c; x.beginPath(); x.ellipse(X + w2 - dx - 0.1, 3.8, 0.2, 0.26, 0, 0, 7); x.fill(); x.strokeStyle = "#adb5bd"; x.lineWidth = 0.015; x.beginPath(); x.moveTo(X + w2 - dx - 0.1, 4.06); x.lineTo(X + w2 - dx - 0.1, 4.3); x.stroke(); });
      x.fillStyle = "rgba(255,255,255,0.25)"; x.beginPath(); x.moveTo(X, 3.45); x.lineTo(X + 0.9, 3.45); x.lineTo(X + 0.1, 5.65); x.lineTo(X, 5.65); x.fill(); x.fillStyle = "#c2255c"; x.fillRect(X - 0.12, 5.65, w2 + 0.24, 0.3); };
    win(0.55, 2.7, 3); win(w - 3.25, 2.7, 19);
    // cửa giữa + vòng hoa
    x.fillStyle = "#ffffff"; x.fillRect(w / 2 - 1.05, 3.35, 2.1, 2.65); x.fillStyle = "#e64980"; x.fillRect(w / 2 - 0.9, 3.5, 1.8, 2.5);
    x.fillStyle = "#fff0b8"; x.fillRect(w / 2 - 0.7, 3.7, 1.4, 1.4); x.fillStyle = "#e64980"; x.fillRect(w / 2 - 0.02, 3.7, 0.04, 1.4); x.fillStyle = "#ffd43b"; x.beginPath(); x.arc(w / 2 + 0.62, 5.3, 0.07, 0, 7); x.fill();
    x.strokeStyle = "#51cf66"; x.lineWidth = 0.1; x.beginPath(); x.arc(w / 2, 3.1, 0.3, 0, 7); x.stroke(); x.fillStyle = "#ff6b6b"; [0, 1.3, 2.6, 3.9, 5.2].forEach(a => { x.beginPath(); x.arc(w / 2 + Math.cos(a) * 0.3, 3.1 + Math.sin(a) * 0.3, 0.06, 0, 7); x.fill(); });
  });
  face(g, front, W, H, 0, H / 2, D / 2 + 0.02);
  const side = skin(D, H, ppm, (x, w, h) => { wallDraw(x, w, h); [2.0, w - 3.6].forEach((X, i) => { x.fillStyle = "#ffffff"; x.fillRect(X - 0.1, 1.5, 1.8, 2.3); x.fillStyle = "#fff0b8"; x.fillRect(X, 1.6, 1.6, 2.1); gifts(x, X, 2.8, 1.6, 0.8, 7 + i); x.fillStyle = "#c2255c"; x.fillRect(X, 2.74, 1.6, 0.05); }); });
  face(g, side, D, H, W / 2 + 0.02, H / 2, 0, Math.PI / 2); face(g, side, D, H, -W / 2 - 0.02, H / 2, 0, -Math.PI / 2); face(g, side, D, H, 0, H / 2, -D / 2 - 0.02, Math.PI);
  // mái hiên hồng – trắng
  const awn = skin(W - 1, 0.7, 40, (x, w, h) => { for (let X = 0, i = 0; X < w; X += 0.5, i++) { x.fillStyle = i % 2 ? "#ffffff" : "#f783ac"; x.fillRect(X, 0, 0.5, h - 0.15); x.beginPath(); x.arc(X + 0.25, h - 0.15, 0.25, 0, Math.PI); x.fill(); } });
  const aw = new THREE.Mesh(new THREE.PlaneGeometry(W - 1, 1.5), new THREE.MeshLambertMaterial({ map: awn, transparent: true })); aw.rotation.x = -Math.PI / 2 + 0.3; aw.position.set(0, 3.0, D / 2 + 0.72); g.add(aw);
  // mái + HỘP QUÀ KHỔNG LỒ thắt nơ
  lb(g, W + 0.5, 0.3, D + 0.5, 0x7048e8, 0, H + 0.15, 0); lb(g, W + 0.2, 0.4, 0.3, 0xf783ac, 0, H + 0.5, D / 2 + 0.15);
  const bx = new THREE.Group(); bx.position.set(0, H + 0.3, 0.3); g.add(bx);
  lb(bx, 3.2, 1.7, 3.0, 0xb197fc, 0, 0.85, 0); lb(bx, 3.4, 0.4, 3.2, 0x9775fa, 0, 1.9, 0);
  lb(bx, 0.55, 2.12, 3.25, 0xffd43b, 0, 1.06 + 0.05, 0); lb(bx, 3.45, 0.42, 0.55, 0xffd43b, 0, 1.9, 0); lb(bx, 0.55, 1.72, 3.05, 0xffd43b, 0, 0.86, 0);
  const loop = (s) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.15, 8, 16), mat(0xe03131)); m.position.set(s * 0.55, 2.55, 0); m.rotation.y = 0; m.scale.set(1, 1.1, 1); m.rotation.z = s * 0.5; bx.add(m); };
  loop(-1); loop(1); [-1, 1].forEach(s => { const t = lb(bx, 0.3, 0.9, 0.12, 0xe03131, s * 0.35, 2.0, 1.62); t.rotation.z = s * 0.35; }); { const m = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), mat(0xc92a2a)); m.position.set(0, 2.38, 0); bx.add(m); }
  // trước tiệm: chồng hộp quà + chậu hoa
  const gbox = (x, z, sz, c, y, rib) => { lb(g, sz, sz * 0.7, sz, c, x, y + sz * 0.35, z); lb(g, sz * 0.14, sz * 0.72, sz * 1.02, rib, x, y + sz * 0.35, z); lb(g, sz * 1.02, sz * 0.72, sz * 0.14, rib, x, y + sz * 0.35, z); };
  gbox(-3.5, D / 2 + 0.7, 0.9, 0xff6b6b, 0, 0xffd43b); gbox(-3.5, D / 2 + 0.7, 0.55, 0x4dabf7, 0.63, 0xffffff); gbox(-4.3, D / 2 + 0.5, 0.6, 0xffd43b, 0, 0xe03131); gbox(-2.8, D / 2 + 0.5, 0.6, 0x69db7c, 0, 0xffffff);
  pot(g, 3.7, D / 2 + 0.7, 1.3); pot(g, 4.3, D / 2 + 0.4, 0.9);
  return { solids: [[0, 0, W / 2, D / 2], [-3.5, D / 2 + 0.7, 0.5, 0.5], [-4.2, D / 2 + 0.55, 0.4, 0.4], [-2.9, D / 2 + 0.55, 0.4, 0.4], [3.7, D / 2 + 0.7, 0.4, 0.4], [4.3, D / 2 + 0.4, 0.3, 0.3]], door: [0, D / 2 + 1.2], map: [[0, 0, W, D]] };
};
