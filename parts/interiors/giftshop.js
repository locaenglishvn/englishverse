/* EnglishVerse – nội thất "Gift Shop" (layout: "giftshophall", CITY id "giftshop"), phòng 22 × 28 m, trần 6 m. Dùng khung chung shopKit (shopkit.js).
   TIỆM QUÀ & LƯU NIỆM (tường kem – tím, sàn gỗ sáng): quầy GÓI QUÀ ở cuối phòng (người bán Gina gói quà ngay sau quầy), tường sau là kệ hộp quà nhiều màu;
   tường trái: kệ GIẤY GÓI – RUY BĂNG (wrap); tường phải: kệ THIỆP (cards) + góc TIỆC (party); giữa trái: bàn ĐỒ LƯU NIỆM VIỆT NAM (souvenir: sáo trúc, hộp sơn mài, múa rối nước, hạc giấy, gốm);
   giữa phải: tủ kính TRANG SỨC (jewelry); gần cửa trái: bàn QUÀ TẶNG – HOA – NƯỚC HOA (basket); đèn lồng đỏ – vàng treo trần.
   Mỗi món có mô hình 3D nhỏ đặt đúng chỗ bày (MODELS), emoji ❓ lơ lửng ngay phía trên.
   Chừa trống: lối vào x -1.5..1.5, z 8..14; chỗ NPC (-7.2,-3) (7,-3) (7.5,8.5). Toạ độ (dx, dz) từ giữa phòng, cửa ở dz = +14. */
const GF_COL = [0xff6b6b, 0x4dabf7, 0xffd43b, 0x69db7c, 0xda77f2, 0xff922b, 0xf783ac, 0x3bc9db];
function gfGifts(w, seed) {   // ảnh kệ hộp quà có ruy băng (w × 2 m)
  return skin(w, 2, 56, (x, Wd, H) => {
    x.fillStyle = "#7048e8"; x.fillRect(0, 0, Wd, H);
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, pal = ["#ff6b6b", "#4dabf7", "#ffd43b", "#69db7c", "#da77f2", "#ff922b", "#f783ac"], rib = ["#ffd43b", "#ffffff", "#e03131", "#7048e8", "#fff3bf"];
    for (let r = 0; r < 4; r++) {
      x.fillStyle = "#f3d9fa"; x.fillRect(0, r * 0.5 + 0.46, Wd, 0.04); let X = 0.06;
      while (X < Wd - 0.5) { const bw = 0.3 + rnd() * 0.25, bh = 0.24 + rnd() * 0.18, Y = r * 0.5 + 0.46 - bh, rb = rib[Math.floor(rnd() * 5)];
        x.fillStyle = pal[Math.floor(rnd() * 7)]; x.fillRect(X, Y, bw, bh); x.fillStyle = rb; x.fillRect(X + bw / 2 - 0.025, Y, 0.05, bh); x.fillRect(X, Y + bh * 0.4, bw, 0.04);
        x.beginPath(); x.arc(X + bw / 2 - 0.05, Y - 0.025, 0.04, 0, 7); x.arc(X + bw / 2 + 0.05, Y - 0.025, 0.04, 0, 7); x.fill(); X += bw + 0.08 + rnd() * 0.06; }
    }
  });
}
function furnishGiftShop(P, g, cx, cz, W, D, fur) {
  const K = shopKit(P, g, cx, cz, W, D, { floor: ["#f3e4d0", "#ead7bd"], wall: ["#fff0f6", "#9775fa"], trim: "#e64980", counter: 0xe64980, counterTop: 0xfff3bf, sign: "GIFT WRAPPING", signBg: "#7048e8", signFg: "#ffd43b" });
  const { back, B, sol, plate, pic, A } = K;
  const PURP = 0x7048e8, LPUR = 0x9775fa, CREAM = 0xfff3bf, GOLD = 0xf2c14e, PINK = 0xf783ac, RED = 0xe03131;
  const base = (w, h, d, c, x, y, z) => B(w, h, d, c, x, y + h / 2, z);
  const cyl = (r, h, c, x, y, z, r2) => lc(g, r, r2 === undefined ? r : r2, h, c, x, y + h / 2, z, 12);
  const ball = (r, c, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), mat(c)); m.scale.set(sx || 1, sy || 1, sz || 1); m.position.set(x, y, z); g.add(m); return m; };
  const tor = (r, t, c, x, y, z, rx, ry) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, 16), mat(c)); m.rotation.set(rx || 0, ry || 0, 0); m.position.set(x, y, z); g.add(m); return m; };
  const lay = (m, rz, ry) => { m.rotation.z = rz || 0; m.rotation.y = ry || 0; return m; };
  // ---------- tường sau: kệ hộp quà; tường trái / phải: tủ + kệ hộp quà ----------
  const T7 = gfGifts(7, 11), T6 = [gfGifts(6, 3), gfGifts(6, 23)];
  base(21.4, 1.2, 0.7, PURP, cx, 0, cz - 13.65); base(21.4, 2.6, 0.4, PURP, cx, 1.2, cz - 13.75); base(21.8, 0.2, 0.9, GOLD, cx, 3.8, cz - 13.55);
  for (let k = 0; k < 3; k++) face(g, T7, 7, 2, cx - 7 + 7 * k, 2.6, cz - 13.5, 0);
  sol(cx, cz - 13.65, 10.8, 0.4);
  plate("GIFT SHOP  ·  Wrap a smile for someone you love", 11, 0.95, "#e64980", "#fff0f6", cx, 4.75, cz - 13.92, 0);
  [-1, 1].forEach(sx => {
    const x = cx + sx * 10.55, ry = sx < 0 ? Math.PI / 2 : -Math.PI / 2, zc = cz - 4;
    base(0.9, 1.5, 18, LPUR, x, 0, zc); base(1.0, 0.07, 18.2, CREAM, x - sx * 0.02, 1.5, zc); base(0.45, 2.3, 18, PURP, x + sx * 0.25, 1.57, zc); base(0.9, 0.2, 18.2, GOLD, x, 3.8, zc);
    for (let k = 0; k < 3; k++) face(g, T6[(k + (sx > 0 ? 1 : 0)) % 2], 6, 2, x - sx * 0.01, 2.6, cz - 10 + 6 * k, ry);
    sol(x, zc, 0.5, 9.1);
  });
  plate("PAPER · RIBBON · BAGS", 3.6, 0.5, "#e64980", "#fff0f6", cx - W / 2 + 0.03, 4.5, cz - 6, Math.PI / 2);
  plate("CARDS · PARTY", 3.2, 0.5, "#e64980", "#fff0f6", cx + W / 2 - 0.03, 4.5, cz - 5, -Math.PI / 2);
  // ---------- bàn ĐỒ LƯU NIỆM VIỆT NAM (giữa trái) ----------
  { const x = cx - 4.6, z = cz + 1.5; base(5.4, 0.8, 1.6, 0xc92a2a, x, 0, z); base(5.5, 0.06, 1.7, 0xfff3bf, x, 0.8, z); sol(x, z, 2.75, 0.85); plate("VIET NAM SOUVENIRS", 3.2, 0.4, "#c92a2a", "#ffe066", x, 0.45, z + 0.82, 0);
    [-2.6, 2.6].forEach(s => { cyl(0.03, 2.2, 0x9c7a3c, x + s, 0, z - 0.85); ball(0.22, 0xe03131, x + s, 2.2, z - 0.85, 1, 1.2, 1); }); }
  // cờ + đèn lồng treo trần
  [[-8, -6], [-3, -3], [2.5, -1], [7.5, -6], [-8, 3], [3, 6], [0, 9], [8.5, 5], [-3, 12], [5, -9]].forEach(([dx, dz], i) => { const y = 4.5 + (i % 3) * 0.35; ball(0.38, i % 2 ? 0xe03131 : 0xffd43b, cx + dx, y, cz + dz, 1, 0.85, 1).userData.flat = true; cyl(0.1, 0.05, 0x9c7a3c, cx + dx, y + 0.3, cz + dz).userData.flat = true; cyl(0.008, 6 - y - 0.3, 0xdee2e6, cx + dx, y + 0.33, cz + dz).userData.flat = true; });
  // ---------- TỦ KÍNH TRANG SỨC (giữa phải) ----------
  { const x = cx + 4.4, z = cz + 1.5; base(4.4, 0.95, 1.4, 0x7048e8, x, 0, z); base(4.5, 0.05, 1.5, CREAM, x, 0.95, z); const gl = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.55, 1.3), mat(0xd0ebff, { transparent: true, opacity: 0.28 })); gl.position.set(x, 1.27, z); g.add(gl); base(4.5, 0.05, 1.5, 0xffd43b, x, 1.55, z); sol(x, z, 2.25, 0.75); plate("JEWELRY", 1.8, 0.4, "#7048e8", "#ffe066", x, 0.5, z + 0.76, 0); }
  // ---------- bàn QUÀ TẶNG – HOA – NƯỚC HOA (trái gần cửa) ----------
  { const x = cx - 5, z = cz + 9; base(4.2, 0.85, 1.2, 0xf06595, x, 0, z); base(4.3, 0.05, 1.3, 0xffffff, x, 0.85, z); sol(x, z, 2.15, 0.65); plate("GIFTS · FLOWERS", 2.6, 0.38, "#e64980", "#ffffff", x, 0.45, z + 0.62, 0); }
  // bàn gói quà phụ (phải gần cửa): giấy, ruy băng, kéo
  { const x = cx + 7.2, z = cz + 11.5; base(2.6, 0.9, 1.1, 0xc9a063, x, 0, z); base(2.7, 0.05, 1.2, 0xfff3bf, x, 0.9, z); sol(x, z, 1.35, 0.6); plate("WRAP IT HERE", 1.8, 0.34, "#7048e8", "#ffe066", x, 0.45, z + 0.56, 0);
    base(1.2, 0.02, 0.8, PINK, x - 0.4, 0.95, z); base(0.2, 0.02, 0.8, GOLD, x - 0.4, 0.97, z); cyl(0.14, 0.12, RED, x + 0.8, 0.95, z); base(0.3, 0.14, 0.3, 0x4dabf7, x + 0.5, 0.95, z + 0.3); }
  [[-10, 13], [10, 13.2]].forEach(([dx, dz]) => { pot(g, cx + dx, cz + dz, 1.3); sol(cx + dx, cz + dz, 0.5, 0.5); });
  // ---------- MÔ HÌNH 3D từng món ----------
  const giftbox = (x, y, z, s, c, rib) => { base(s, s * 0.7, s, c, x, y, z); base(s * 1.06, s * 0.15, s * 1.06, c, x, y + s * 0.6, z); base(s * 0.14, s * 0.76, s * 1.08, rib, x, y, z); base(s * 1.08, s * 0.76, s * 0.14, rib, x, y, z); tor(s * 0.12, s * 0.035, rib, x - s * 0.12, y + s * 0.82, z, 0, 0); tor(s * 0.12, s * 0.035, rib, x + s * 0.12, y + s * 0.82, z, 0, 0); };
  const MODELS = {
    "wrapping paper": (x, y, z) => { [[-0.1, 0.05, 0xff6b6b], [0.1, 0.05, 0x4dabf7], [0, 0.15, 0xffd43b]].forEach(([a, h, c]) => { lc(g, 0.05, 0.05, 0.42, c, x, y + h, z + a, 10).rotation.z = Math.PI / 2; lc(g, 0.052, 0.052, 0.02, 0xffffff, x + 0.21, y + h, z + a, 10).rotation.z = Math.PI / 2; }); },
    "ribbon": (x, y, z) => { cyl(0.14, 0.02, 0xced4da, x, y, z); cyl(0.14, 0.02, 0xced4da, x, y + 0.1, z); cyl(0.12, 0.08, RED, x, y + 0.02, z); tor(0.1, 0.012, RED, x + 0.2, y + 0.04, z + 0.05, Math.PI / 2); },
    "gift box": (x, y, z) => giftbox(x, y, z, 0.3, 0x4dabf7, GOLD),
    "gift bag": (x, y, z) => { base(0.24, 0.32, 0.12, 0xff8fb8, x, y, z); base(0.25, 0.02, 0.13, 0xffffff, x, y + 0.3, z); tor(0.07, 0.01, 0xffd43b, x, y + 0.34, z + 0.06, 0, 0); base(0.12, 0.12, 0.005, 0xffffff, x, y + 0.14, z + 0.07); ball(0.06, 0xffd8e8, x, y + 0.34, z, 1.4, 0.7, 1); },
    "bow": (x, y, z) => { tor(0.12, 0.04, RED, x - 0.12, y + 0.14, z, 0, 0.0).scale.set(1, 1, 1); tor(0.12, 0.04, RED, x + 0.12, y + 0.14, z, 0, 0); ball(0.06, 0xc92a2a, x, y + 0.14, z); base(0.06, 0.18, 0.02, RED, x - 0.05, y, z).rotation.z = 0.3; base(0.06, 0.18, 0.02, RED, x + 0.05, y, z).rotation.z = -0.3; },
    "tissue paper": (x, y, z) => { [[0xffc9de, 0], [0xd0ebff, 0.4], [0xfff3bf, -0.3], [0xd3f9d8, 0.7]].forEach(([c, r], i) => base(0.34, 0.012, 0.28, c, x, y + i * 0.02, z).rotation.y = r); },
    "gift tag": (x, y, z) => { base(0.12, 0.2, 0.012, 0xffe066, x - 0.04, y + 0.05, z).rotation.z = 0.15; base(0.12, 0.2, 0.012, 0xff6b9a, x + 0.06, y + 0.04, z + 0.03).rotation.z = -0.2; tor(0.05, 0.005, 0xf8f9fa, x - 0.04, y + 0.2, z, 0, 0); },
    "greeting card": (x, y, z) => { [-1, 1].forEach(s => base(0.16, 0.26, 0.012, 0xffc9de, x + s * 0.075, y, z).rotation.y = -s * 0.5); ball(0.05, RED, x, y + 0.14, z + 0.04, 1, 1, 0.5); },
    "gift card": (x, y, z) => { base(0.32, 0.012, 0.2, 0x7048e8, x, y, z); base(0.32, 0.013, 0.04, GOLD, x, y, z); tor(0.04, 0.01, RED, x + 0.1, y + 0.03, z, 0, 0).rotation.x = Math.PI / 2; },
    "thank-you card": (x, y, z) => { [-1, 1].forEach(s => base(0.16, 0.26, 0.012, 0xffffff, x + s * 0.075, y, z).rotation.y = -s * 0.5); ball(0.04, 0xffd43b, x, y + 0.15, z + 0.05); [0, 1, 2, 3, 4].forEach(a => ball(0.03, 0xf783ac, x + Math.cos(a * 1.26) * 0.06, y + 0.15 + Math.sin(a * 1.26) * 0.06, z + 0.05)); },
    "sticker": (x, y, z) => { base(0.28, 0.01, 0.2, 0xffffff, x, y, z); [[-0.08, 0xffd43b], [0.02, 0xff6b6b], [0.1, 0x4dabf7]].forEach(([a, c], i) => { ball(0.035, c, x + a, y + 0.015, z - 0.04, 1, 0.3, 1); ball(0.035, c, x + a * 0.9, y + 0.015, z + 0.05, 1, 0.3, 1); }); },
    "party hat": (x, y, z) => { lc(g, 0, 0.12, 0.3, 0xff6b9a, x, y + 0.15, z, 12); lc(g, 0.06, 0.09, 0.07, 0xffd43b, x, y + 0.14, z, 12); ball(0.035, 0x4dabf7, x, y + 0.31, z); },
    "balloon": (x, y, z) => { ball(0.17, RED, x, y + 0.52, z, 1, 1.2, 1); cyl(0.006, 0.3, 0xdee2e6, x, y + 0.2, z); cyl(0.07, 0.03, 0x495057, x, y, z); },
    "streamer": (x, y, z) => { cyl(0.05, 0.1, 0xffd43b, x, y, z); [0xff6b6b, 0x4dabf7, 0x69db7c, 0xda77f2].forEach((c, i) => { base(0.02, 0.24, 0.005, c, x - 0.12 + i * 0.08, y + 0.1, z + 0.08).rotation.z = 0.3 - i * 0.2; tor(0.04, 0.008, c, x - 0.12 + i * 0.08, y + 0.34, z + 0.08, 0, 0); }); },
    "confetti": (x, y, z) => { lc(g, 0.02, 0.07, 0.25, 0xff6b9a, x, y + 0.13, z, 10); for (let i = 0; i < 10; i++) base(0.03, 0.01, 0.03, GF_COL[i % 8], x + Math.cos(i * 1.7) * 0.14, y + 0.0 + 0.003, z + Math.sin(i * 1.7) * 0.14); for (let i = 0; i < 6; i++) base(0.025, 0.025, 0.005, GF_COL[(i + 2) % 8], x + Math.cos(i * 2.1) * 0.08, y + 0.3 + (i % 3) * 0.05, z + Math.sin(i * 2.1) * 0.06); },
    "bamboo flute": (x, y, z) => { lc(g, 0.022, 0.022, 0.55, 0xe6c35c, x, y + 0.03, z + 0.05, 8).rotation.z = Math.PI / 2; [0, 1, 2, 3, 4, 5].forEach(i => base(0.016, 0.004, 0.016, 0x5a3a22, x - 0.18 + i * 0.065, y + 0.05, z + 0.05)); base(0.04, 0.05, 0.04, 0xc9a063, x - 0.26, y, z + 0.05); },
    "lacquer box": (x, y, z) => { base(0.3, 0.16, 0.22, 0xb02525, x, y, z); base(0.32, 0.05, 0.24, 0x8c1c1c, x, y + 0.16, z); base(0.3, 0.012, 0.02, GOLD, x, y + 0.21, z); base(0.02, 0.012, 0.2, GOLD, x, y + 0.21, z); tor(0.05, 0.008, GOLD, x, y + 0.222, z, Math.PI / 2, 0); },
    "water puppet": (x, y, z) => { cyl(0.12, 0.03, 0x1098ad, x, y, z); cyl(0.012, 0.3, 0x8d5a2b, x + 0.0, y + 0.03, z); cyl(0.06, 0.2, 0xe03131, x, y + 0.14, z + 0.02, 0.09); ball(0.055, 0xf1d3a3, x, y + 0.4, z + 0.02); lc(g, 0.0, 0.08, 0.07, 0xffd43b, x, y + 0.47, z + 0.02, 10); base(0.18, 0.02, 0.02, 0xe03131, x, y + 0.3, z + 0.02); },
    "paper crane": (x, y, z) => { base(0.08, 0.06, 0.2, 0xffffff, x, y + 0.04, z); [-1, 1].forEach(s => base(0.18, 0.008, 0.12, 0xffc9de, x + s * 0.1, y + 0.1, z).rotation.z = s * 0.4); base(0.02, 0.02, 0.1, 0xffffff, x, y + 0.1, z - 0.14).rotation.x = -0.4; base(0.02, 0.02, 0.07, 0xff8787, x, y + 0.13, z + 0.14).rotation.x = 0.3; },
    "pottery bowl": (x, y, z) => { lc(g, 0.17, 0.09, 0.13, 0xc8794a, x, y + 0.065, z, 14); tor(0.17, 0.012, 0xa65f35, x, y + 0.13, z, Math.PI / 2, 0); cyl(0.153, 0.02, 0x1c7ed6, x, y + 0.1, z, 0.14); },
    "bracelet": (x, y, z) => { tor(0.1, 0.018, GOLD, x, y + 0.05, z, Math.PI / 2.5, 0); [0, 1.57, 3.14, 4.71].forEach(a => ball(0.022, [PINK, 0x4dabf7, 0x69db7c, RED][Math.round(a / 1.57) % 4], x + Math.cos(a) * 0.1, y + 0.05 + Math.sin(a) * 0.1 * 0.8, z + Math.sin(a) * 0.1 * 0.6)); },
    "necklace": (x, y, z) => { tor(0.13, 0.007, GOLD, x, y + 0.14, z, 0, 0).scale.set(1, 1.15, 1); ball(0.04, RED, x, y + 0.0 + 0.02, z + 0.01); ball(0.025, PINK, x + 0.0, y + 0.07, z + 0.01); },
    "jewelry box": (x, y, z) => { base(0.3, 0.12, 0.22, 0x7048e8, x, y, z); base(0.3, 0.02, 0.22, 0x5f3dc4, x, y + 0.12, z).rotation.x = 0; const lid = base(0.3, 0.02, 0.22, 0x7048e8, x, y + 0.2, z - 0.1); lid.rotation.x = -1.2; tor(0.03, 0.008, GOLD, x, y + 0.14, z + 0.02, Math.PI / 2, 0); ball(0.02, 0x4dabf7, x, y + 0.16, z + 0.02); },
    "gift basket": (x, y, z) => { lc(g, 0.2, 0.15, 0.17, 0xc9a063, x, y + 0.085, z, 12); [0.04, 0.09, 0.14].forEach(h => tor(0.185 - h * 0.1, 0.008, 0xa87d45, x, y + h, z, Math.PI / 2, 0)); [[-0.08, 0.04], [0.06, 0.07], [0.0, -0.08]].forEach(([a, b], i) => ball(0.07, i === 2 ? 0xffd43b : RED, x + a, y + 0.22, z + b)); base(0.12, 0.14, 0.08, 0x2f9e44, x + 0.08, y + 0.18, z - 0.04); tor(0.2, 0.012, 0xc9a063, x, y + 0.32, z, 0, 0).scale.set(1, 1, 0.5); tor(0.07, 0.02, RED, x, y + 0.2, z + 0.2, 0, 0); },
    "bouquet": (x, y, z) => { lc(g, 0.2, 0.03, 0.3, 0xffd8e8, x, y + 0.15, z, 10); [[0, 0.4, RED], [-0.1, 0.36, PINK], [0.1, 0.36, 0xffd43b], [0, 0.34, 0xf8f9fa], [-0.05, 0.46, 0xda77f2], [0.06, 0.45, PINK]].forEach(([a, h, c], i) => { ball(0.07, c, x + a, y + h + 0.06, z + (i % 3 - 1) * 0.05); cyl(0.006, h - 0.2, 0x2f9e44, x + a * 0.5, y + 0.25, z + (i % 3 - 1) * 0.03); }); ball(0.08, 0x2f9e44, x - 0.15, y + 0.34, z, 1, 0.5, 1); ball(0.08, 0x2f9e44, x + 0.15, y + 0.34, z, 1, 0.5, 1); },
    "perfume": (x, y, z) => { base(0.14, 0.2, 0.1, 0xffc9de, x, y, z); base(0.12, 0.17, 0.08, 0xffe3ee, x, y + 0.015, z); cyl(0.03, 0.05, GOLD, x, y + 0.2, z); ball(0.045, GOLD, x, y + 0.27, z); base(0.09, 0.06, 0.005, 0xffffff, x, y + 0.1, z + 0.052); }
  };
  // ---------- CHỖ BÀY từ vựng + mô hình ----------
  const at = (dx, y, dz, sx, sz) => A(dx, y, dz, sx, sz), Z = (a, step, n) => Array.from({ length: n }, (_, i) => a + i * step);
  P.anchors = {
    wrap: Z(-11.5, 2.4, 7).map(z => at(-10.35, 1.9, z, -8.5, z)),
    cards: Z(-12, 1.9, 4).map(z => at(10.35, 1.9, z, 8.5, z)),
    party: Z(-3.5, 1.9, 4).map(z => at(10.35, 1.9, z, 8.5, z)),
    souvenir: Z(-6.6, 1.0, 5).map(x => at(x, 1.16, 1.5, x, 3.3)),
    jewelry: Z(3.2, 1.2, 3).map(x => at(x, 1.38, 1.5, x, 3.2)),
    basket: Z(-6.2, 1.2, 3).map(x => at(x, 1.18, 9, x, 10.8))
  };
  const OFF = { souvenir: 0.33, jewelry: 0.36, basket: 0.33 }, used = {};
  (VOCAB[P.id] || []).forEach(v => { const k = used[v.at] = (used[v.at] || 0), S = (P.anchors[v.at] || [])[k]; used[v.at]++; if (S && MODELS[v.w]) MODELS[v.w](S[0], S[1] - (OFF[v.at] || 0.33), S[2]); });
  g.traverse(o => { if (o.isMesh && o.position.y > 4.5 && o.parent === g) o.userData.flat = true; });
  P.vgroup = new THREE.Group(); g.add(P.vgroup);
}
INTERIORS["giftshophall"] = { furnish: furnishGiftShop };
