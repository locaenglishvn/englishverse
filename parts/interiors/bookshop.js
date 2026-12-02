/* EnglishVerse – nội thất "Bookshop" (layout: "bookshophall", CITY id "bookshop"), phòng 22 × 28 m, trần 6 m. Dùng khung chung shopKit (shopkit.js).
   HIỆU SÁCH ẤM CÚNG: tường sau + 2 tường bên là kệ gỗ cao tới 3,6 m (ảnh gáy sách vẽ sẵn, 1 ảnh / 1 mảng), quầy thu ngân giữa cuối phòng,
   4 bàn "sách bán chạy" ở giữa, góc đọc truyện thiếu nhi bên trái gần cửa (thảm, ghế lười, bàn sách, đèn), bàn tô màu bên phải gần cửa.
   Khu bày từ: shelf (kệ trái: sách), reading (bàn góc đọc), counter (quầy), stationery + art (kệ phải: văn phòng phẩm, đồ vẽ).
   Mỗi món có mô hình 3D nhỏ đặt đúng chỗ bày (xem MODELS), hình emoji ❓ lơ lửng ngay phía trên.
   Chừa trống: lối vào x -1.5..1.5, z 8..14; chỗ NPC (-7.4,-2.5) (7.4,-2.5) (-7,11.6) (6.5,8). Toạ độ (dx, dz) từ giữa phòng, cửa ở dz = +14. */
const BK_PAL = ["#e03131", "#1c7ed6", "#2f9e44", "#f08c00", "#7048e8", "#e64980", "#0c8599", "#f1f3f5", "#ffd43b", "#364fc7", "#d9480f"];
const BK_NUM = BK_PAL.map(c => parseInt(c.slice(1), 16));
function bkSpines(w, seed) {   // ảnh 4 tầng gáy sách (w × 2 m)
  return skin(w, 2, 56, (x, Wd, H) => {
    x.fillStyle = "#5a3a22"; x.fillRect(0, 0, Wd, H);
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let r = 0; r < 4; r++) {
      const y0 = r * 0.5; let X = 0.04;
      while (X < Wd - 0.12) {
        const bw = 0.07 + rnd() * 0.1, bh = 0.3 + rnd() * 0.14; x.fillStyle = BK_PAL[Math.floor(rnd() * BK_PAL.length)]; x.fillRect(X, y0 + 0.46 - bh, bw, bh);
        x.fillStyle = "rgba(255,255,255,0.55)"; x.fillRect(X + 0.012, y0 + 0.46 - bh + 0.04, bw - 0.024, 0.02); x.fillRect(X + 0.012, y0 + 0.46 - 0.1, bw - 0.024, 0.015);
        X += bw + 0.004; if (rnd() < 0.07) X += 0.13;
      }
      x.fillStyle = "#2e1d10"; x.fillRect(0, y0 + 0.46, Wd, 0.04);
    }
  });
}
function furnishBookshop(P, g, cx, cz, W, D, fur) {
  const K = shopKit(P, g, cx, cz, W, D, { floor: ["#c9a47a", "#b8946a"], wall: ["#fff6e5", "#2b6b3a"], trim: "#7f5539", counter: 0x6f4a2d, counterTop: 0xf1d9b5, sign: "PAY HERE", signBg: "#2f9e44", signFg: "#ffffff" });
  const { back, B, sol, plate, pic, A } = K;
  const WOOD = 0x6f4a2d, DARK = 0x4a3220, LIGHT = 0xe0b97d, GOLD = 0xf2c14e;
  const base = (w, h, d, c, x, y, z) => B(w, h, d, c, x, y + h / 2, z);   // khối đặt từ độ cao y
  const cyl = (r, h, c, x, y, z, r2) => lc(g, r, r2 === undefined ? r : r2, h, c, x, y + h / 2, z, 10);
  const ball = (r, c, x, y, z, sy) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), mat(c)); m.scale.y = sy || 1; m.position.set(x, y, z); g.add(m); return m; };
  const ring = (r, t, c, x, y, z) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, 14), mat(c)); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); g.add(m); };
  const fb = (c, x, y, z, w, h, d) => { w = w || 0.3; h = h || 0.07; d = d || 0.4; base(w, h, d, c, x, y, z); base(w - 0.04, h - 0.03, 0.03, 0xfff8e1, x, y + 0.015, z + d / 2); };
  // ---------- KỆ SÁCH CAO: tường sau + tường trái + tường phải ----------
  const T6 = [bkSpines(6, 7), bkSpines(6, 31)], T7 = bkSpines(7, 17);
  base(21.4, 1.5, 0.7, DARK, cx, 0, cz - 13.65); base(21.4, 2.3, 0.4, WOOD, cx, 1.5, cz - 13.75); base(21.8, 0.2, 0.9, DARK, cx, 3.6, cz - 13.55);
  for (let k = 0; k < 3; k++) face(g, T7, 7, 2, cx - 7 + 7 * k, 2.6, cz - 13.5, 0);
  sol(cx, cz - 13.65, 10.8, 0.4);
  plate("BOOKSHOP  ·  A good book is a good friend", 10, 0.95, "#2f9e44", "#fff9db", cx, 4.7, cz - 13.92, 0);
  [-1, 1].forEach(sx => {
    const x = cx + sx * 10.55, ry = sx < 0 ? Math.PI / 2 : -Math.PI / 2;
    base(0.9, 1.5, 18, WOOD, x, 0, cz - 4); base(1.0, 0.07, 18.2, LIGHT, x - sx * 0.02, 1.5, cz - 4);   // tủ dưới + mặt bày hàng
    base(0.45, 2.3, 18, WOOD, x + sx * 0.25, 1.57, cz - 4); base(0.9, 0.2, 18.2, DARK, x, 3.6, cz - 4);
    for (let k = 0; k < 3; k++) face(g, T6[(k + (sx > 0 ? 1 : 0)) % 2], 6, 2, x - sx * 0.01, 2.6, cz - 10 + 6 * k, ry);
    sol(x, cz - 4, 0.5, 9.1);
  });
  plate("STORIES & BOOKS", 3.4, 0.5, "#2b6b3a", "#fff9db", cx - W / 2 + 0.03, 4.3, cz - 4, Math.PI / 2);
  plate("PENS · PAPER · ART", 3.4, 0.5, "#2b6b3a", "#fff9db", cx + W / 2 - 0.03, 4.3, cz - 4, -Math.PI / 2);
  // ---------- 4 BÀN SÁCH BÁN CHẠY ở giữa ----------
  [[-4.8, -4.5, "BESTSELLERS"], [4.8, -4.5, "NEW BOOKS"], [-4.8, 2, "FOR KIDS"], [4.8, 2, "ON SALE"]].forEach(([dx, dz, t], k) => {
    const x = cx + dx, z = cz + dz; base(3.2, 0.8, 1.5, WOOD, x, 0, z); base(3.3, 0.06, 1.6, LIGHT, x, 0.8, z);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const n = 2 + (i + j + k) % 3; for (let b = 0; b < n; b++) base(0.4 - b * 0.02, 0.05, 0.3, BK_NUM[(i * 3 + j * 5 + b + k) % 11], x - 1.2 + i * 0.6, 0.86 + b * 0.05, z - 0.35 + j * 0.7); }
    plate(t, 1.8, 0.32, "#2f9e44", "#ffffff", x, 0.45, z + 0.76, 0); sol(x, z, 1.65, 0.8);
  });
  // ---------- GÓC ĐỌC TRUYỆN thiếu nhi (trái, gần cửa) ----------
  lc(g, 2.9, 2.9, 0.03, 0xc2255c, cx - 7, 0.015, cz + 11.6, 30); lc(g, 2.2, 2.2, 0.035, 0xfff3bf, cx - 7, 0.02, cz + 11.6, 30);
  [[-9.4, 12.2, 0x4dabf7], [-4.8, 12.4, 0xff922b], [-9.3, 10.2, 0x69db7c]].forEach(([dx, dz, c]) => { ball(0.62, c, cx + dx, 0.38, cz + dz, 0.65); sol(cx + dx, cz + dz, 0.6, 0.6); });
  base(4.2, 0.95, 1.1, WOOD, cx - 7, 0, cz + 9); base(4.3, 0.06, 1.2, LIGHT, cx - 7, 0.95, cz + 9); sol(cx - 7, cz + 9, 2.15, 0.6);
  plate("READING CORNER", 2.6, 0.4, "#c2255c", "#ffffff", cx - 7, 0.5, cz + 9.56, 0);
  cyl(0.02, 2.6, 0x495057, cx - 10.2, 0, cz + 7.2); cyl(0.2, 0.05, 0x495057, cx - 10.2, 0, cz + 7.2); lc(g, 0.18, 0.45, 0.5, 0xffe066, cx - 10.2, 2.7, cz + 7.2, 12);
  // bàn tô màu (phải, gần cửa)
  [[7.5, 11.5]].forEach(([dx, dz]) => { const x = cx + dx, z = cz + dz; cyl(0.9, 0.06, 0xffe066, x, 0.55, z); cyl(0.07, 0.55, 0x868e96, x, 0, z); sol(x, z, 0.95, 0.95);
    [[-1.3, 0, 0xf06595], [1.3, 0, 0x4dabf7], [0, -1.3, 0x69db7c], [0, 1.3, 0xffa94d]].forEach(([a, b, c]) => { cyl(0.26, 0.04, c, x + a, 0.3, z + b); cyl(0.04, 0.3, 0x868e96, x + a, 0, z + b); sol(x + a, z + b, 0.28, 0.28); });
    [0xe03131, 0x1c7ed6, 0x2f9e44, 0xf08c00].forEach((c, i) => base(0.03, 0.03, 0.2, c, x - 0.3 + i * 0.2, 0.61, z - 0.1 + (i % 2) * 0.2)); base(0.5, 0.01, 0.35, 0xffffff, x + 0.1, 0.61, z + 0.3); });
  plate("COLOUR & DRAW", 2.2, 0.35, "#f08c00", "#ffffff", cx + W / 2 - 0.03, 2.4, cz + 11.5, -Math.PI / 2);
  [[-10, 13], [10, 13.2], [10.2, 6.5]].forEach(([dx, dz]) => { pot(g, cx + dx, cz + dz, 1.3); sol(cx + dx, cz + dz, 0.5, 0.5); });
  // ---------- MÔ HÌNH 3D từng món (đặt dưới chỗ bày; (x, y, z) = tâm chân mô hình) ----------
  const MODELS = {
    "fairy tale": (x, y, z) => { fb(0xf783ac, x, y, z); base(0.09, 0.01, 0.09, GOLD, x, y + 0.07, z); },
    "comic": (x, y, z) => { fb(0xffd43b, x, y, z, 0.26, 0.03, 0.36); base(0.14, 0.01, 0.1, 0xe03131, x, y + 0.03, z - 0.05); },
    "poetry book": (x, y, z) => { fb(0x2f9e44, x, y, z); base(0.03, 0.01, 0.3, 0xffffff, x + 0.1, y + 0.07, z); },
    "coloring book": (x, y, z) => { fb(0x74c0fc, x, y, z); [0xe03131, 0xffd43b, 0x2f9e44].forEach((c, i) => cyl(0.02, 0.09, c, x - 0.07 + i * 0.07, y + 0.07, z)); },
    "activity book": (x, y, z) => { fb(0xff922b, x, y, z); base(0.02, 0.02, 0.3, 0xffd43b, x + 0.12, y + 0.07, z); },
    "paperback": (x, y, z) => { fb(0x4dabf7, x, y, z, 0.26, 0.03, 0.38); fb(0xff8787, x, y + 0.03, z, 0.26, 0.03, 0.38); },
    "hardcover": (x, y, z) => { fb(0x7f5539, x, y, z, 0.3, 0.11, 0.4); base(0.31, 0.02, 0.41, GOLD, x, y + 0.05, z); },
    "reading lamp": (x, y, z) => { cyl(0.13, 0.03, 0x495057, x, y, z); cyl(0.015, 0.4, 0x495057, x, y, z); lc(g, 0.06, 0.17, 0.17, 0xffd43b, x, y + 0.5, z, 12); },
    "reading glasses": (x, y, z) => { ring(0.065, 0.011, 0x343a40, x - 0.09, y + 0.02, z); ring(0.065, 0.011, 0x343a40, x + 0.09, y + 0.02, z); base(0.06, 0.012, 0.012, 0x343a40, x, y + 0.015, z); base(0.012, 0.012, 0.2, 0x343a40, x - 0.155, y + 0.015, z - 0.1); base(0.012, 0.012, 0.2, 0x343a40, x + 0.155, y + 0.015, z - 0.1); },
    "sticker book": (x, y, z) => { fb(0xf783ac, x, y, z); [0xffd43b, 0x4dabf7, 0x69db7c].forEach((c, i) => base(0.07, 0.005, 0.07, c, x - 0.07 + i * 0.07, y + 0.07, z)); },
    "bestseller": (x, y, z) => { fb(0xe03131, x, y, z, 0.3, 0.1, 0.4); cyl(0.07, 0.012, GOLD, x, y + 0.1, z); },
    "stamp card": (x, y, z) => { base(0.3, 0.01, 0.2, 0xfff3bf, x, y, z); [0, 1, 2].forEach(i => cyl(0.03, 0.012, 0xe03131, x - 0.08 + i * 0.08, y + 0.01, z)); },
    "loyalty card": (x, y, z) => { base(0.3, 0.01, 0.2, 0x7048e8, x, y, z); cyl(0.05, 0.012, GOLD, x, y + 0.01, z); },
    "bookmark holder": (x, y, z) => { base(0.3, 0.04, 0.18, WOOD, x, y, z); [0xe03131, 0x2f9e44, 0x1c7ed6, 0xffd43b].forEach((c, i) => base(0.045, 0.28, 0.01, c, x - 0.105 + i * 0.07, y + 0.04, z)); },
    "highlighter": (x, y, z) => { cyl(0.07, 0.12, 0x868e96, x, y, z); [0xffe066, 0xf783ac, 0x8ce99a].forEach((c, i) => { cyl(0.02, 0.2, c, x - 0.03 + i * 0.03, y + 0.1, z + (i - 1) * 0.02); }); },
    "sticky notes": (x, y, z) => { base(0.15, 0.1, 0.15, 0xffe066, x - 0.04, y, z); base(0.15, 0.08, 0.15, 0xff8787, x + 0.05, y, z + 0.05); },
    "glue stick": (x, y, z) => { cyl(0.04, 0.18, 0xf8f9fa, x, y, z); cyl(0.042, 0.08, 0x1c7ed6, x, y + 0.18, z); },
    "sharpener": (x, y, z) => { base(0.11, 0.05, 0.07, 0xadb5bd, x, y, z); base(0.03, 0.006, 0.05, 0x343a40, x, y + 0.05, z); },
    "notepad": (x, y, z) => { base(0.2, 0.04, 0.28, 0xfff9db, x, y, z); base(0.2, 0.03, 0.02, 0x868e96, x, y + 0.04, z - 0.13); },
    "gel pen": (x, y, z) => { [0x7048e8, 0xe64980, 0x1c7ed6].forEach((c, i) => base(0.02, 0.02, 0.3, c, x - 0.07 + i * 0.07, y, z)); },
    "binder": (x, y, z) => { base(0.28, 0.06, 0.36, 0x1c7ed6, x, y, z); base(0.02, 0.025, 0.2, 0xced4da, x - 0.1, y + 0.06, z); },
    "planner": (x, y, z) => { fb(0xe64980, x, y, z, 0.24, 0.05, 0.34); base(0.02, 0.055, 0.34, GOLD, x + 0.08, y, z); },
    "crayons": (x, y, z) => { base(0.22, 0.06, 0.12, 0xf08c00, x, y, z); [0xe03131, 0x2f9e44, 0x1c7ed6, 0xffd43b].forEach((c, i) => base(0.03, 0.025, 0.2, c, x - 0.075 + i * 0.05, y + 0.06, z)); },
    "watercolors": (x, y, z) => { base(0.3, 0.03, 0.2, 0xf8f9fa, x, y, z); [0xe03131, 0xffd43b, 0x2f9e44, 0x1c7ed6].forEach((c, i) => cyl(0.035, 0.012, c, x - 0.1 + i * 0.068, y + 0.03, z)); },
    "fountain pen": (x, y, z) => { base(0.022, 0.022, 0.3, 0x212529, x, y, z); base(0.012, 0.012, 0.07, GOLD, x, y + 0.005, z - 0.18); },
    "diary": (x, y, z) => { fb(0x9c36b5, x, y, z, 0.26, 0.06, 0.36); base(0.03, 0.04, 0.02, GOLD, x, y + 0.01, z + 0.18); }
  };
  // ---------- CHỖ BÀY từ vựng + đặt mô hình ----------
  const at = (dx, y, dz, sx, sz) => A(dx, y, dz, sx, sz);
  const Z = (a, step, n) => Array.from({ length: n }, (_, i) => a + i * step);
  P.anchors = {
    shelf: Z(-11.5, 2.4, 7).map(z => at(-10.35, 1.9, z, -8.5, z)),
    reading: Z(-8.4, 1.05, 4).map(x => at(x, 1.3, 9, x, 10.6)),
    counter: [-1.6, 0, 1.6].map(x => at(x, 1.45, -10.2, x, -8.5)),
    stationery: Z(-12.2, 1.5, 8).map(z => at(10.35, 1.9, z, 8.5, z)),
    art: Z(-0.2, 1.5, 4).map(z => at(10.35, 1.9, z, 8.5, z))
  };
  const used = {};
  (VOCAB[P.id] || []).forEach(v => { const k = used[v.at] = (used[v.at] || 0), S = (P.anchors[v.at] || [])[k]; used[v.at]++; if (S && MODELS[v.w]) MODELS[v.w](S[0], S[1] - 0.33, S[2]); });
  g.traverse(o => { if (o.isMesh && o.position.y > 4.5) o.userData.flat = true; });
  P.vgroup = new THREE.Group(); g.add(P.vgroup);
}
INTERIORS["bookshophall"] = { furnish: furnishBookshop };
