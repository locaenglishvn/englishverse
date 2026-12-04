/* EnglishVerse – nội thất "Toy Store" (layout: "toystorehall", CITY id "toystore"), phòng 22 × 28 m, trần 6 m. Dùng khung chung shopKit (shopkit.js).
   CỬA HÀNG ĐỒ CHƠI rực rỡ (sàn ô kẹo hồng – kem): tường sau + tường phải là kệ ô vuông nhiều màu; tường trái: tủ trưng bày đồ chơi nhỏ (shelf);
   BỤC THÚ BÔNG hồng bên phải (plush); BÀN XẾP HÌNH ở giữa (blocks); kệ đồ chơi vận động tường phải gần cửa (active);
   BÀN TÀU HOẢ tròn gần cửa bên trái: đoàn tàu đồ chơi chạy vòng quanh đường ray (TICKS), 4 xe / tàu bay đậu giữa bàn (train); gấu bông lớn cạnh quầy; bóng bay treo trần.
   Mỗi món có mô hình 3D nhỏ đặt đúng chỗ bày (MODELS), emoji ❓ lơ lửng ngay phía trên.
   Chừa trống: lối vào x -1.5..1.5, z 8..14; chỗ NPC (-2.6,5.5) (2.8,-0.5) (6.5,11.5). Toạ độ (dx, dz) từ giữa phòng, cửa ở dz = +14. */
let TY_TRAIN = null;
const TY_COL = [0xff6b6b, 0x4dabf7, 0xffd43b, 0x69db7c, 0xda77f2, 0xff922b, 0xf783ac, 0x3bc9db];
function tyCubbies(w, seed) {   // ảnh kệ ô vuông có đồ chơi (w × 2 m)
  return skin(w, 2, 56, (x, Wd, H) => {
    x.fillStyle = "#6741d9"; x.fillRect(0, 0, Wd, H);
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, pal = ["#ff6b6b", "#4dabf7", "#ffd43b", "#69db7c", "#da77f2", "#ff922b", "#f783ac"];
    for (let r = 0; r < 4; r++) for (let c = 0; c < Math.floor(Wd / 1.0); c++) {
      const X = c * 1.0 + 0.04, Y = r * 0.5 + 0.04; x.fillStyle = ["#fff3bf", "#d0ebff", "#ffe3ec", "#d3f9d8"][(r + c) % 4]; x.fillRect(X, Y, 0.92, 0.42);
      const k = Math.floor(rnd() * 4); x.fillStyle = pal[Math.floor(rnd() * 7)];
      if (k === 0) x.fillRect(X + 0.3, Y + 0.14, 0.3, 0.28); else if (k === 1) { x.beginPath(); x.arc(X + 0.46, Y + 0.28, 0.14, 0, 7); x.fill(); } else if (k === 2) { x.beginPath(); x.moveTo(X + 0.28, Y + 0.42); x.lineTo(X + 0.46, Y + 0.1); x.lineTo(X + 0.64, Y + 0.42); x.fill(); } else { x.beginPath(); x.arc(X + 0.34, Y + 0.3, 0.12, 0, 7); x.arc(X + 0.58, Y + 0.3, 0.12, 0, 7); x.arc(X + 0.46, Y + 0.18, 0.12, 0, 7); x.fill(); }
      x.fillStyle = "rgba(255,255,255,0.5)"; x.fillRect(X + 0.04, Y + 0.04, 0.2, 0.03);
    }
  });
}
function furnishToyStore(P, g, cx, cz, W, D, fur) {
  const K = shopKit(P, g, cx, cz, W, D, { floor: ["#fff3d6", "#ffd9e8"], wall: ["#fff9db", "#ff8fb8"], trim: "#6741d9", counter: 0x9775fa, counterTop: 0xfff3bf, sign: "PAY HERE", signBg: "#6741d9", signFg: "#ffd43b" });
  const { back, B, sol, plate, pic, A } = K;
  const PURP = 0x6741d9, LPUR = 0x9775fa, CREAM = 0xfff3bf, GOLD = 0xffd43b;
  const base = (w, h, d, c, x, y, z) => B(w, h, d, c, x, y + h / 2, z);
  const cyl = (r, h, c, x, y, z, r2) => lc(g, r, r2 === undefined ? r : r2, h, c, x, y + h / 2, z, 12);
  const ball = (r, c, x, y, z, sx, sy, sz, mo) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), mo || mat(c)); m.scale.set(sx || 1, sy || 1, sz || 1); m.position.set(x, y, z); g.add(m); return m; };
  const tor = (r, t, c, x, y, z, rx) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, 16), mat(c)); m.rotation.x = rx || 0; m.position.set(x, y, z); g.add(m); return m; };
  const BUB = mat(0xdff6ff, { transparent: true, opacity: 0.55 });
  // ---------- tường sau: kệ ô vuông cao; tường phải: tủ + kệ ô; tường trái: tủ trưng bày ----------
  const T7 = tyCubbies(7, 13), T6 = [tyCubbies(6, 5), tyCubbies(6, 29)];
  base(21.4, 1.2, 0.7, PURP, cx, 0, cz - 13.65); base(21.4, 2.6, 0.4, PURP, cx, 1.2, cz - 13.75); base(21.8, 0.2, 0.9, GOLD, cx, 3.8, cz - 13.55);
  for (let k = 0; k < 3; k++) face(g, T7, 7, 2, cx - 7 + 7 * k, 2.6, cz - 13.5, 0);
  sol(cx, cz - 13.65, 10.8, 0.4);
  plate("TOY STORE  ·  Play, build, smile!", 10, 0.95, "#ff6b9a", "#fffbe6", cx, 4.75, cz - 13.92, 0);
  const wall = (sx, z0, len, name, ry) => {
    const x = cx + sx * 10.55, zc = cz + z0 + len / 2;
    base(0.9, 1.5, len, LPUR, x, 0, zc); base(1.0, 0.07, len + 0.2, CREAM, x - sx * 0.02, 1.5, zc);
    base(0.45, 2.3, len, PURP, x + sx * 0.25, 1.57, zc); base(0.9, 0.2, len + 0.2, GOLD, x, 3.8, zc);
    for (let k = 0; k < len / 6; k++) face(g, T6[(k + (sx > 0 ? 1 : 0)) % 2], 6, 2, x - sx * 0.01, 2.6, cz + z0 + 3 + 6 * k, ry);
    sol(x, zc, 0.5, len / 2 + 0.05); if (name) plate(name[0], 3.4, 0.5, "#ff6b9a", "#fffbe6", cx + sx * (W / 2 - 0.03), 4.5, cz + name[1], ry);
  };
  wall(-1, -13, 18, ["TOYS & GAMES", -4], Math.PI / 2); wall(1, -13, 24, ["BALLS · HOOPS · FUN", 0], -Math.PI / 2);
  // ---------- BỤC THÚ BÔNG (phải) ----------
  base(4.2, 0.45, 9.6, 0xf783ac, cx + 7.6, 0, cz - 5); base(4.3, 0.05, 9.7, 0xffffff, cx + 7.6, 0.45, cz - 5); sol(cx + 7.6, cz - 5, 2.15, 4.85);
  plate("PLUSH · SOFT TOYS", 3.2, 0.4, "#f06595", "#ffffff", cx + 7.6 - 2.12, 0.22, cz - 5, -Math.PI / 2);
  // ---------- BÀN XẾP HÌNH (giữa trái) ----------
  { const x = cx - 4.6, z = cz + 1.2; base(5.4, 0.8, 1.6, 0x4dabf7, x, 0, z); base(5.5, 0.06, 1.7, 0xfff3bf, x, 0.8, z); sol(x, z, 2.75, 0.85); plate("BUILD & CREATE", 2.6, 0.38, "#1c7ed6", "#ffffff", x, 0.45, z + 0.82, 0); }
  // ---------- BÀN TÀU HOẢ tròn (trái gần cửa) ----------
  const TX = cx - 5.5, TZ = cz + 8.8, TH = 0.6;
  cyl(2.4, 0.08, 0x3bc9db, TX, TH - 0.08, TZ); cyl(0.3, TH - 0.08, 0x1098ad, TX, 0, TZ); cyl(2.3, 0.02, 0x8ce99a, TX, TH, TZ); cyl(2.45, 0.06, 0xffd43b, TX, TH - 0.14, TZ, 2.5);
  sol(TX, TZ, 2.45, 2.45); plate("ALL ABOARD!", 2.2, 0.4, "#1098ad", "#ffffff", TX, 0.3, TZ + 2.48, 0);
  tor(1.8, 0.035, 0x5a3a22, TX, TH + 0.04, TZ, Math.PI / 2); tor(1.8 + 0.18, 0.025, 0x5a3a22, TX, TH + 0.04, TZ, Math.PI / 2);
  for (let i = 0; i < 28; i++) { const a = i * Math.PI * 2 / 28, m = base(0.45, 0.025, 0.07, 0xb08968, TX + Math.cos(a) * 1.9, TH + 0.005, TZ + Math.sin(a) * 1.9); m.rotation.y = -a; }
  // tàu chạy vòng (trong P.dyn, không gộp khối)
  const dyn = new THREE.Group(); g.add(dyn); P.dyn = dyn;
  const cars = []; [[0xe03131, 0.5, true], [0xffd43b, 0.42], [0x4dabf7, 0.42], [0x69db7c, 0.42]].forEach(([c, len, loco], i) => {
    const car = new THREE.Group(); lb(car, len, 0.16, 0.22, c, 0, 0.14, 0); lb(car, len - 0.06, 0.02, 0.26, 0x343a40, 0, 0.05, 0); [-1, 1].forEach(s => [-1, 1].forEach(t => { const w = lc(car, 0.05, 0.05, 0.04, 0x212529, s * len * 0.32, 0.05, t * 0.12, 8); w.rotation.x = Math.PI / 2; }));
    if (loco) { lc(car, 0.07, 0.07, 0.2, 0x212529, 0.12, 0.32, 0, 8); lb(car, 0.2, 0.18, 0.22, 0xc92a2a, -0.14, 0.3, 0); lb(car, 0.22, 0.02, 0.26, 0x212529, -0.14, 0.4, 0); } else lb(car, len - 0.1, 0.12, 0.2, 0xffffff, 0, 0.28, 0);
    dyn.add(car); cars.push(car); });
  TY_TRAIN = { P, cars, x: TX, z: TZ, y: TH + 0.06, r: 1.8 };
  // ---------- gấu bông lớn cạnh quầy + bóng bay treo trần + thảm ----------
  { const x = cx - 5, z = cz - 11.8; ball(0.75, 0xc98f4f, x, 0.8, z, 1, 1.05, 0.95); ball(0.46, 0xf1d3a3, x, 0.75, z + 0.5, 1, 1.1, 0.5); ball(0.5, 0xc98f4f, x, 1.8, z); [-1, 1].forEach(s => { ball(0.18, 0xc98f4f, x + s * 0.4, 2.2, z, 1, 1, 0.6); ball(0.24, 0xc98f4f, x + s * 0.85, 1.0, z + 0.2, 1, 1.5, 1); ball(0.3, 0xc98f4f, x + s * 0.5, 0.2, z + 0.65, 1, 0.8, 1.4); ball(0.05, 0x1b1b1b, x + s * 0.18, 1.9, z + 0.46); }); ball(0.22, 0xf1d3a3, x, 1.7, z + 0.46, 1.1, 0.8, 0.8); ball(0.08, 0x3b2a1a, x, 1.76, z + 0.66); base(0.8, 0.14, 0.1, 0xe03131, x, 1.28, z + 0.42); sol(x, z, 0.9, 0.8); }
  [[-8, -6], [-3, -3], [2.5, -1], [7, -4], [-8, 2], [4, 5], [-1, 8], [8, 9], [-9, 10], [0, 3], [5, -9]].forEach(([dx, dz], i) => { const c = TY_COL[i % 8], y = 4.6 + (i % 3) * 0.4; ball(0.42, c, cx + dx, y, cz + dz, 1, 1.2, 1).userData.flat = true; lc(g, 0.008, 0.008, 6 - y, 0xdee2e6, cx + dx, y + (6 - y) / 2 + 0.3, cz + dz, 3).userData.flat = true; });
  lc(g, 2.2, 2.2, 0.02, 0xffd43b, cx + 1.5, 0.012, cz - 6, 24); lc(g, 1.7, 1.7, 0.025, 0xff8fb8, cx + 1.5, 0.014, cz - 6, 24);
  [[-10, 13], [10, 13]].forEach(([dx, dz]) => { pot(g, cx + dx, cz + dz, 1.2); sol(cx + dx, cz + dz, 0.5, 0.5); });
  // ---------- MÔ HÌNH 3D từng món ----------
  const critter = (x, y, z, o) => {   // thú bông: thân + đầu + tai + mõm (+ chi tiết riêng)
    ball(0.34, o.body, x, y + 0.34, z, 1, 1.05, 0.95); ball(0.26, o.head || o.body, x, y + 0.83, z + 0.03); ball(0.11, o.muzzle || 0xfff3e0, x, y + 0.78, z + 0.24, 1.1, 0.8, 0.8); ball(0.035, 0x1b1b1b, x, y + 0.8, z + 0.34);
    [-1, 1].forEach(s => { ball(0.035, 0x1b1b1b, x + s * 0.1, y + 0.9, z + 0.23); ball(0.1, o.body, x + s * 0.3, y + 0.4, z + 0.12, 0.8, 1.4, 0.8); ball(0.12, o.body, x + s * 0.18, y + 0.07, z + 0.25, 1, 0.8, 1.4); });
    if (o.ears) o.ears(x, y, z); if (o.extra) o.extra(x, y, z); };
  const MODELS = {
    "jigsaw puzzle": (x, y, z) => { base(0.36, 0.03, 0.26, 0xffd43b, x, y, z); [[-0.09, -0.06, 0xff6b6b], [0.09, -0.06, 0x4dabf7], [-0.09, 0.06, 0x69db7c], [0.09, 0.06, 0xda77f2]].forEach(([a, b, c]) => base(0.17, 0.02, 0.11, c, x + a, y + 0.03, z + b)); base(0.09, 0.02, 0.09, 0xff922b, x + 0.28, y, z + 0.1); },
    "yo-yo": (x, y, z) => { cyl(0.1, 0.035, 0xe03131, x, y + 0.08, z); cyl(0.1, 0.035, 0xe03131, x, y + 0.155, z); cyl(0.035, 0.08, 0xffd43b, x, y + 0.08, z); base(0.01, 0.01, 0.3, 0xf8f9fa, x, y + 0.09, z + 0.15); },
    "spinning top": (x, y, z) => { lc(g, 0.13, 0.01, 0.2, 0x4dabf7, x, y + 0.12, z, 12); cyl(0.13, 0.04, 0xffd43b, x, y + 0.22, z); cyl(0.015, 0.1, 0xe03131, x, y + 0.26, z); },
    "marbles": (x, y, z) => { cyl(0.13, 0.06, 0xced4da, x, y, z, 0.1); [[0, 0, 0xe03131], [0.07, 0.04, 0x4dabf7], [-0.07, 0.04, 0x69db7c], [0.03, -0.07, 0xffd43b], [-0.04, -0.06, 0xda77f2]].forEach(([a, b, c]) => ball(0.045, c, x + a, y + 0.09, z + b)); },
    "rubber duck": (x, y, z) => { ball(0.16, 0xffe066, x, y + 0.14, z, 1.2, 0.9, 1); ball(0.1, 0xffe066, x, y + 0.3, z + 0.07); base(0.09, 0.025, 0.07, 0xff922b, x, y + 0.29, z + 0.17); ball(0.018, 0x1b1b1b, x + 0.05, y + 0.33, z + 0.13); ball(0.018, 0x1b1b1b, x - 0.05, y + 0.33, z + 0.13); },
    "music box": (x, y, z) => { base(0.28, 0.14, 0.2, 0x8d5a2b, x, y, z); base(0.3, 0.03, 0.22, 0xc99a63, x, y + 0.14, z); base(0.02, 0.1, 0.02, 0xffd43b, x + 0.15, y + 0.06, z); ball(0.03, 0xf783ac, x, y + 0.2, z); cyl(0.02, 0.07, 0xf783ac, x, y + 0.17, z); },
    "xylophone": (x, y, z) => { base(0.4, 0.03, 0.04, 0x8d5a2b, x, y, z - 0.08); base(0.4, 0.03, 0.04, 0x8d5a2b, x, y, z + 0.08); [0, 1, 2, 3, 4, 5].forEach(i => base(0.05, 0.015, 0.28 - i * 0.03, TY_COL[i], x - 0.17 + i * 0.068, y + 0.03, z)); base(0.03, 0.03, 0.18, 0xdee2e6, x + 0.28, y, z); },
    "stuffed rabbit": (x, y, z) => critter(x, y, z, { body: 0xf1f3f5, muzzle: 0xffc9de, ears: (x, y, z) => [-1, 1].forEach(s => ball(0.09, 0xf1f3f5, x + s * 0.12, y + 1.18, z, 0.8, 3, 0.7)), extra: (x, y, z) => ball(0.09, 0xffffff, x, y + 0.2, z - 0.32) }),
    "stuffed cat": (x, y, z) => critter(x, y, z, { body: 0xffa94d, ears: (x, y, z) => [-1, 1].forEach(s => { const c = lc(g, 0.0, 0.1, 0.18, 0xffa94d, x + s * 0.16, y + 1.1, z, 6); c.rotation.z = -s * 0.2; }), extra: (x, y, z) => { cyl(0.04, 0.5, 0xffa94d, x + 0.3, y + 0.1, z - 0.2); [-1, 0, 1].forEach(i => base(0.2, 0.012, 0.012, 0x5f3b1b, x + i * 0.04, y + 0.85, z + 0.3 + (i ? 0 : 0))); } }),
    "stuffed elephant": (x, y, z) => critter(x, y, z, { body: 0xadb5bd, muzzle: 0xadb5bd, ears: (x, y, z) => [-1, 1].forEach(s => ball(0.2, 0xced4da, x + s * 0.28, y + 0.85, z, 0.4, 1.2, 1)), extra: (x, y, z) => { cyl(0.07, 0.4, 0xadb5bd, x, y + 0.45, z + 0.3); cyl(0.06, 0.12, 0xadb5bd, x, y + 0.45, z + 0.42); } }),
    "stuffed giraffe": (x, y, z) => { ball(0.3, 0xffd43b, x, y + 0.32, z, 1, 1, 1.3); cyl(0.1, 0.55, 0xffd43b, x, y + 0.5, z + 0.18, 0.12); ball(0.14, 0xffd43b, x, y + 1.1, z + 0.22, 1, 0.9, 1.3); ball(0.05, 0xc2761d, x - 0.06, y + 1.2, z + 0.15); [-1, 1].forEach(s => { cyl(0.012, 0.12, 0xc2761d, x + s * 0.06, y + 1.2, z + 0.22); ball(0.025, 0xc2761d, x + s * 0.06, y + 1.33, z + 0.22); ball(0.03, 0x1b1b1b, x + s * 0.08, y + 1.14, z + 0.33); }); [[-0.15, -0.2], [0.15, -0.2], [-0.15, 0.2], [0.15, 0.2]].forEach(([a, b]) => cyl(0.06, 0.25, 0xffd43b, x + a, y, z + b)); [[0.12, 0.4], [-0.1, 0.6], [0.05, 0.85]].forEach(([a, b]) => ball(0.04, 0xc2761d, x + a, y + b, z + 0.28, 1, 1, 0.4)); },
    "stuffed panda": (x, y, z) => critter(x, y, z, { body: 0xf8f9fa, ears: (x, y, z) => [-1, 1].forEach(s => { ball(0.09, 0x212529, x + s * 0.2, y + 1.05, z); ball(0.07, 0x212529, x + s * 0.34, y + 0.4, z + 0.12, 0.8, 1.4, 0.8); ball(0.06, 0x212529, x + s * 0.1, y + 0.87, z + 0.22, 1, 1.4, 0.5); }) }),
    "play dough": (x, y, z) => { [[-0.12, 0xff6b6b], [0.04, 0x4dabf7], [0.2, 0xffd43b]].forEach(([a, c], i) => { cyl(0.07, 0.08, c, x + a - 0.04, y, z - 0.06 + i * 0.03); cyl(0.073, 0.02, 0xf8f9fa, x + a - 0.04, y + 0.08, z - 0.06 + i * 0.03); }); ball(0.1, 0x69db7c, x - 0.05, y + 0.04, z + 0.13, 1.4, 0.5, 1); },
    "dominoes": (x, y, z) => { for (let i = 0; i < 6; i++) { const m = base(0.05, 0.22, 0.12, 0x212529, x - 0.16 + i * 0.065, y, z); m.rotation.z = i < 4 ? 0 : -0.35 * (i - 3); base(0.052, 0.015, 0.03, 0xffffff, x - 0.16 + i * 0.065, y + 0.12, z).rotation.z = m.rotation.z; } },
    "toy castle": (x, y, z) => { base(0.3, 0.26, 0.2, 0xff922b, x, y, z); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { cyl(0.05, 0.34, 0xffd43b, x + a * 0.17, y, z + b * 0.12); lc(g, 0, 0.065, 0.1, 0xe03131, x + a * 0.17, y + 0.39, z + b * 0.12, 8); }); base(0.1, 0.12, 0.02, 0x5a3a22, x, y, z + 0.11); [-1, 0, 1].forEach(i => base(0.05, 0.04, 0.04, 0xff922b, x + i * 0.1, y + 0.28, z)); },
    "dollhouse": (x, y, z) => { base(0.42, 0.28, 0.3, 0xffc9de, x, y, z); const r = (s) => { const m = base(0.3, 0.025, 0.34, 0xe64980, x + s * 0.1, y + 0.33, z); m.rotation.z = -s * 0.7; }; r(-1); r(1); base(0.09, 0.14, 0.02, 0x8d5a2b, x, y, z + 0.16); [-1, 1].forEach(s => base(0.09, 0.09, 0.02, 0xa5d8ff, x + s * 0.14, y + 0.12, z + 0.16)); },
    "magic cube": (x, y, z) => { base(0.24, 0.24, 0.24, 0x212529, x, y, z); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { base(0.07, 0.01, 0.07, TY_COL[(i * 3 + j) % 6], x - 0.075 + i * 0.075, y + 0.24, z - 0.075 + j * 0.075); base(0.07, 0.07, 0.01, TY_COL[(i + j * 2 + 1) % 6], x - 0.075 + i * 0.075, y + 0.025 + j * 0.075, z + 0.12); } },
    "hula hoop": (x, y, z) => { tor(0.24, 0.022, 0xff6b9a, x, y + 0.26, z); tor(0.24, 0.016, 0xffd43b, x, y + 0.26, z + 0.03); },
    "bouncy ball": (x, y, z) => { ball(0.15, 0xff6b6b, x, y + 0.15, z); tor(0.15, 0.012, 0xffffff, x, y + 0.15, z); tor(0.15, 0.012, 0x4dabf7, x, y + 0.15, z, Math.PI / 2); },
    "frisbee": (x, y, z) => { cyl(0.2, 0.025, 0x4dabf7, x, y + 0.05, z, 0.16); cyl(0.12, 0.03, 0xffffff, x, y + 0.075, z); },
    "bubble wand": (x, y, z) => { cyl(0.018, 0.3, 0xe64980, x, y, z); tor(0.075, 0.012, 0xe64980, x, y + 0.36, z); ball(0.05, 0, x + 0.12, y + 0.4, z, 1, 1, 1, BUB); ball(0.07, 0, x - 0.12, y + 0.34, z + 0.05, 1, 1, 1, BUB); },
    "water gun": (x, y, z) => { base(0.3, 0.1, 0.06, 0x4dabf7, x, y + 0.1, z); base(0.12, 0.14, 0.06, 0x4dabf7, x - 0.08, y, z); cyl(0.05, 0.14, 0xffd43b, x + 0.02, y + 0.2, z); base(0.1, 0.05, 0.04, 0xff6b6b, x + 0.18, y + 0.1, z); },
    "toy bus": (x, y, z) => { base(0.6, 0.22, 0.24, 0xffd43b, x, y + 0.04, z); base(0.5, 0.07, 0.25, 0x343a40, x, y + 0.16, z); base(0.6, 0.03, 0.24, 0xe03131, x, y + 0.26, z); [-0.2, 0.2].forEach(a => { [-1, 1].forEach(s => { const w = lc(g, 0.05, 0.05, 0.03, 0x212529, x + a, y + 0.05, z + s * 0.12, 10); w.rotation.x = Math.PI / 2; }); }); },
    "toy helicopter": (x, y, z) => { ball(0.15, 0xe03131, x, y + 0.2, z, 1.4, 1, 1); base(0.28, 0.04, 0.04, 0xe03131, x - 0.3, y + 0.22, z); base(0.04, 0.12, 0.03, 0xe03131, x - 0.43, y + 0.26, z); cyl(0.015, 0.1, 0x343a40, x, y + 0.33, z); base(0.5, 0.012, 0.04, 0x343a40, x, y + 0.43, z); base(0.04, 0.012, 0.5, 0x343a40, x, y + 0.43, z); [-1, 1].forEach(s => { base(0.3, 0.015, 0.015, 0x343a40, x, y + 0.04, z + s * 0.09); base(0.015, 0.1, 0.015, 0x343a40, x + 0.08, y + 0.04, z + s * 0.09); }); ball(0.07, 0xa5d8ff, x + 0.1, y + 0.22, z, 1, 0.9, 1.2); },
    "toy fire truck": (x, y, z) => { base(0.55, 0.2, 0.24, 0xe03131, x, y + 0.04, z); base(0.18, 0.16, 0.22, 0xe03131, x + 0.28, y + 0.04, z); base(0.08, 0.08, 0.2, 0xa5d8ff, x + 0.33, y + 0.19, z); base(0.4, 0.02, 0.06, 0xced4da, x - 0.05, y + 0.27, z); base(0.4, 0.02, 0.06, 0xced4da, x - 0.05, y + 0.31, z).rotation.z = 0; [-0.2, 0.2].forEach(a => [-1, 1].forEach(s => { const w = lc(g, 0.05, 0.05, 0.03, 0x212529, x + a, y + 0.05, z + s * 0.12, 10); w.rotation.x = Math.PI / 2; })); base(0.04, 0.05, 0.04, 0xffd43b, x + 0.28, y + 0.24, z); },
    "toy rocket": (x, y, z) => { cyl(0.1, 0.4, 0xf8f9fa, x, y + 0.1, z); lc(g, 0, 0.1, 0.2, 0xe03131, x, y + 0.6, z, 12); ball(0.04, 0x4dabf7, x, y + 0.42, z + 0.09); [0, 1.57, 3.14, 4.71].forEach(a => { const f = base(0.04, 0.16, 0.12, 0xe03131, x + Math.cos(a) * 0.12, y + 0.1, z + Math.sin(a) * 0.12); f.rotation.y = -a; }); cyl(0.12, 0.03, 0x495057, x, y + 0.07, z); }
  };
  // ---------- CHỖ BÀY từ vựng + mô hình ----------
  const at = (dx, y, dz, sx, sz) => A(dx, y, dz, sx, sz), Z = (a, step, n) => Array.from({ length: n }, (_, i) => a + i * step);
  const tcar = (k) => { const a = k * Math.PI / 2 + Math.PI / 4; return [Math.cos(a) * 0.75, Math.sin(a) * 0.75, a]; };
  P.anchors = {
    shelf: Z(-11.5, 2.4, 7).map(z => at(-10.35, 1.9, z, -8.5, z)),
    plush: Z(-8.9, 1.9, 5).map(z => at(7.6, 1.43, z, 4.8, z)),
    blocks: Z(-6.6, 1.0, 5).map(x => at(x, 1.16, 1.2, x, 3.0)),
    active: Z(2, 2, 5).map(z => at(10.35, 1.9, z, 8.5, z)),
    train: [0, 1, 2, 3].map(k => { const [a, b] = tcar(k); return at(-5.5 + a, 1.3, 8.8 + b, -5.5 + a * 3.9, 8.8 + b * 3.9); })
  };
  const OFF = { plush: 0.93, train: 0.68 }, used = {};
  (VOCAB[P.id] || []).forEach(v => { const k = used[v.at] = (used[v.at] || 0), S = (P.anchors[v.at] || [])[k]; used[v.at]++; if (S && MODELS[v.w]) MODELS[v.w](S[0], S[1] - (OFF[v.at] || 0.33), S[2]); });
  g.traverse(o => { if (o.isMesh && o.position.y > 4.5 && o.parent === g) o.userData.flat = true; });
  P.vgroup = new THREE.Group(); g.add(P.vgroup);
}
INTERIORS["toystorehall"] = { furnish: furnishToyStore };
TICKS.push((dt, t) => {   // tàu hoả đồ chơi chạy vòng quanh bàn
  if (!TY_TRAIN || typeof room === "undefined" || !room || room.P !== TY_TRAIN.P) return;
  const T = TY_TRAIN; T.cars.forEach((c, i) => { const a = t * 0.55 - i * 0.3; c.position.set(T.x + Math.cos(a) * T.r, T.y, T.z + Math.sin(a) * T.r); c.rotation.y = -(a + Math.PI / 2); });
});
