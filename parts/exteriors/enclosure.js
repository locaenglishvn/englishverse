/* EnglishVerse – KHU RÀO CÂY (01/12 đợt 4, chủ dự án: "bỏ Green Farm / City Zoo cũ, rào cây lại thành nguyên khu").
   Dùng chung cho cổng Green Garden (greengarden.js) và cổng City Zoo Park (zoo.js): cổng nằm giữa mặt trước, phía sau cổng là CẢ Ô ĐẤT
   được bao bằng tường cây xanh (có đỉnh bồng bềnh, cột cây ở góc). Bên trong trang trí cho nhìn từ ngoài / từ trên trời (bản đồ 🛰️):
   vườn (cây ăn quả, luống rau, luống hoa, nhà kính, cối xay gió, ao) hoặc sở thú (thảo nguyên, cây keo, đá, hồ, tượng thú, chuồng).
   Không đi vào được bằng chân – bước qua cổng là vào khu học bên trong (nội thất). Mọi toạ độ là toạ độ riêng của cổng (mặt tiền +z). */
const ENCLOSE = (function () {
  let hedgeM = null, hedgeTopM = null;
  function mats() {
    if (hedgeM) return;
    const t = skin(4, 2.6, 24, (x, w, h) => { x.fillStyle = "#2f9e44"; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { x.fillStyle = ["#2b8a3e", "#51cf66", "#37b24d", "#69db7c", "#237032"][i % 5]; x.beginPath(); x.arc((i * 0.61803 * w * 13) % w, (i * 0.3819 * h * 7) % h, 0.06 + (i % 4) * 0.04, 0, 7); x.fill(); }
      for (let i = 0; i < 14; i++) { x.fillStyle = ["#ff6b6b", "#ffd43b", "#f783ac", "#ffffff"][i % 4]; x.beginPath(); x.arc((i * 0.7 * w * 5) % w, 0.3 + (i * 0.37 * h) % (h - 0.6), 0.07, 0, 7); x.fill(); } });
    t.wrapS = THREE.RepeatWrapping; hedgeM = new THREE.MeshLambertMaterial({ map: t }); hedgeTopM = mat(0x37a046);
  }
  /* o: { x0, x1, z0, z1 – mép ngoài khu (z1 = mặt trước, nơi có cổng), gap: [a, b] khoảng trống của cổng trên mặt trước, h, t } */
  function build(g, o) {
    mats();
    const H = o.h || 2.6, T = o.t || 1.4, S = [];
    const seg = (ax, az, bx, bz) => {   // 1 đoạn tường cây thẳng (dọc trục x hoặc z)
      const len = Math.hypot(bx - ax, bz - az); if (len < 0.5) return; const alongX = Math.abs(bx - ax) > Math.abs(bz - az), cx = (ax + bx) / 2, cz = (az + bz) / 2;
      const geo = new THREE.BoxGeometry(alongX ? len : T, H, alongX ? T : len), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len / 4);   // lặp ảnh theo chiều dài (dùng chung 1 chất liệu → gộp khối được)
      const m = new THREE.Mesh(geo, hedgeM);
      m.position.set(cx, H / 2, cz); g.add(m);
      for (let d = 0.9; d < len - 0.5; d += 1.8) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.78, 7, 5), hedgeTopM); b.scale.y = 0.62; const k = d / len; b.position.set(ax + (bx - ax) * k, H + 0.12, az + (bz - az) * k); g.add(b); }
      S.push([cx, cz, (alongX ? len : T) / 2, (alongX ? T : len) / 2]);
    };
    const { x0, x1, z0, z1 } = o, [ga, gb] = o.gap;
    seg(x0, z1, ga, z1); seg(gb, z1, x1, z1);   // mặt trước, chừa cổng
    seg(x0, z0, x1, z0); seg(x0, z0, x0, z1); seg(x1, z0, x1, z1);   // mặt sau + 2 bên
    [[x0, z0], [x1, z0], [x0, z1], [x1, z1]].forEach(([x, z]) => {   // cột cây tròn ở 4 góc
      lc(g, 1.1, 1.2, H + 0.8, hedgeTopM, x, (H + 0.8) / 2, z, 10); const b = new THREE.Mesh(new THREE.SphereGeometry(1.25, 9, 7), hedgeTopM); b.position.set(x, H + 1.0, z); g.add(b); });
    return S;
  }
  /* bộ vẽ nhỏ dùng chung khi trang trí bên trong */
  function kit(g) {
    const flat = (w, d, c, x, z, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), typeof c === "number" ? mat(c) : c); m.rotation.x = -Math.PI / 2; m.position.set(x, y || 0.025, z); m.userData.flat = true; g.add(m); return m; };
    const disc = (r, c, x, z, y) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), mat(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y || 0.03, z); m.userData.flat = true; g.add(m); return m; };
    const ball = (r, c, x, y, z, sy, sx) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), mat(c)); m.scale.set(sx || 1, sy || 1, sx || 1); m.position.set(x, y, z); g.add(m); return m; };
    const em = (e, x, y, z, s) => { const sp = emojiSprite(e, s); sp.position.set(x, y, z); g.add(sp); return sp; };
    const fruitTree = (x, z, s, fc) => { lc(g, 0.16 * s, 0.22 * s, 1.6 * s, 0x7a4b25, x, 0.8 * s, z, 6); ball(1.15 * s, 0x2f9e44, x, 2.1 * s, z, 0.85); ball(0.8 * s, 0x40c057, x + 0.45 * s, 2.55 * s, z - 0.2 * s, 0.85);
      [[0.8, 2.0, 0.6], [-0.7, 2.2, 0.5], [0.2, 2.6, -0.9], [-0.3, 1.8, -0.8], [0.6, 2.7, 0.3]].forEach(([dx, dy, dz]) => ball(0.14 * s, fc, x + dx * s, dy * s, z + dz * s)); };
    const acacia = (x, z, s) => { lc(g, 0.15 * s, 0.25 * s, 3 * s, 0x6d4c41, x, 1.5 * s, z, 6); ball(1.9 * s, 0x5c940d, x, 3.2 * s, z, 0.28); ball(1.2 * s, 0x74b816, x + 0.9 * s, 3.4 * s, z + 0.4 * s, 0.3); };
    const rock = (x, z, s, c) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), mat(c || 0x9e9a91)); m.scale.y = 0.6; m.position.set(x, s * 0.4, z); m.rotation.y = x * 1.7; g.add(m); return m; };
    const fence = (ax, az, bx, bz, c) => { const len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / 2)); const ang = Math.atan2(bz - az, bx - ax);
      const r1 = lb(g, len, 0.08, 0.08, c || 0x8d5a2b, (ax + bx) / 2, 0.85, (az + bz) / 2); r1.rotation.y = -ang; const r2 = lb(g, len, 0.08, 0.08, c || 0x8d5a2b, (ax + bx) / 2, 0.45, (az + bz) / 2); r2.rotation.y = -ang;
      for (let i = 0; i <= n; i++) lb(g, 0.12, 1.1, 0.12, c || 0x8d5a2b, ax + (bx - ax) * i / n, 0.55, az + (bz - az) * i / n); };
    return { flat, disc, ball, em, fruitTree, acacia, rock, fence };
  }
  return { build, kit };
})();
