/* EnglishVerse – ngoại thất CITY ZOO PARK (CITY id "bigzoo", cạnh SPOT zoo, 01/12). Mỗi nơi 1 file (xem docs/TEAM.md).
   CỔNG SỞ THÚ: 2 trụ gạch kem mái chóp cam (tháp bán vé), BIỂN LỚN "CITY ZOO" nền vàng cam có thú vẽ, qua khung cổng thấy thấp thoáng thảo nguyên
   (tranh vẽ: hươu cao cổ, cây cọ, hồ nước). Hai bên là tường thấp có TRANH THÚ (sư tử, voi, khỉ, chim cánh cụt), 2 TƯỢNG THÚ trên bệ đá
   (voi + sư tử), quầy bán vé sọc đỏ trắng, bóng bay, chậu hoa. Lối đá lát hoa văn. Cổng rộng 16 m, sâu 6 m; mặt tiền quay +z; chỗ đứng vào cửa trước cổng. */
EXTERIORS_EXTRA["zoogate"] = function (g, P) {
  const W = 16, D = 6, PX = 4.3, PH = 5.2, CREAM = 0xf0e0b0, STONE = 0xcfc8b8, WOOD = 0xb08968, DWOOD = 0x7f5539;
  const flat = (w, d, c, x, z, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), typeof c === "number" ? mat(c) : c); m.rotation.x = -Math.PI / 2; m.position.set(x, y || 0.03, z); m.userData.flat = true; g.add(m); return m; };
  const ball = (r, c, x, y, z, sy, sx, sz) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 9, 7), mat(c)); m.scale.set(sx || 1, sy || 1, sz || sx || 1); m.position.set(x, y, z); g.add(m); return m; };
  const em = (e, x, y, z, s) => { const sp = emojiSprite(e, s); sp.position.set(x, y, z); g.add(sp); };
  // ---- lối đá lát + thảm vào ----
  { const t = skin(2, 2, 28, (x, w, h) => { x.fillStyle = "#e6d8b4"; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? "#dccb9f" : "#efe3c4"; x.fillRect(i * 0.5 + 0.02, j * 0.5 + 0.02, 0.46, 0.46); } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.5, 1.5); flat(5, 3, new THREE.MeshLambertMaterial({ map: t }), 0, 1.9); flat(9, 1.2, STONE, 0, 3.0, 0.032);
    [[-3, 0xe03131], [-1, 0xfab005], [1, 0x40c057], [3, 0x1c7ed6]].forEach(([x, c]) => flat(1.4, 0.4, c, x, 3.0, 0.036)); }
  // ---- 2 trụ cổng (tháp vé): thân gạch kem, vành đỏ cam, mái chóp ----
  [-PX, PX].forEach(x => { lb(g, 1.9, PH, 1.9, CREAM, x, PH / 2, 0); lb(g, 2.2, 0.35, 2.2, 0xd9c48c, x, 0.17, 0); lb(g, 2.2, 0.3, 2.2, 0xe8590c, x, PH - 0.5, 0); lb(g, 2.1, 0.18, 2.1, 0xfab005, x, PH - 0.9, 0);
    const c = new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.9, 4), mat(0xe8590c)); c.rotation.y = Math.PI / 4; c.position.set(x, PH + 0.95, 0); g.add(c); ball(0.2, 0xfab005, x, PH + 2.0, 0); });
  // ---- biển lớn CITY ZOO trên 2 trụ ----
  const BW = 2 * PX - 0.2, sign = skin(BW, 2.6, 60, (x, w, h) => {
    x.fillStyle = "#7f3d12"; x.fillRect(0, 0, w, h); const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#ffd43b"); gr.addColorStop(1, "#ff922b"); x.fillStyle = gr; x.fillRect(0.12, 0.12, w - 0.24, h - 0.24);
    x.fillStyle = "#c92a2a"; x.font = "bold 1.35px Georgia, serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineWidth = 0.09; x.strokeStyle = "#fff8dc"; x.strokeText("CITY ZOO", w / 2, h * 0.56); x.fillText("CITY ZOO", w / 2, h * 0.56);
    x.font = "0.8px system-ui, 'Apple Color Emoji'"; ["🦁", "🐘", "🦒"].forEach((e, i) => x.fillText(e, 0.7 + i * 0.75, 0.55)); ["🐧", "🦓", "🐒"].forEach((e, i) => x.fillText(e, w - 0.7 - i * 0.75, 0.55)); });
  face(g, sign, BW, 2.6, 0, PH + 0.1, 0.1, 0); face(g, sign, BW, 2.6, 0, PH + 0.1, -0.1, Math.PI);
  lb(g, BW + 0.2, 0.2, 0.3, 0x7f3d12, 0, PH - 1.3, 0); lb(g, BW + 0.2, 0.2, 0.3, 0x7f3d12, 0, PH + 1.5, 0);
  // ---- tranh vườn thấp thoáng sau cổng (hình chữ nhật dưới biển) ----
  const glimpse = skin(BW, PH - 1.3, 40, (x, w, h) => {
    const sk = x.createLinearGradient(0, 0, 0, h * 0.6); sk.addColorStop(0, "#8fd3ff"); sk.addColorStop(1, "#ffeebf"); x.fillStyle = sk; x.fillRect(0, 0, w, h);
    x.fillStyle = "#d9b45a"; x.beginPath(); x.moveTo(0, h * 0.55); x.quadraticCurveTo(w * 0.3, h * 0.45, w * 0.6, h * 0.55); x.quadraticCurveTo(w * 0.85, h * 0.6, w, h * 0.5); x.lineTo(w, h); x.lineTo(0, h); x.fill();
    x.fillStyle = "#e8d08a"; x.fillRect(0, h * 0.66, w, h * 0.4); x.fillStyle = "#f4ead0"; x.beginPath(); x.moveTo(w * 0.4, h); x.lineTo(w * 0.46, h * 0.66); x.lineTo(w * 0.54, h * 0.66); x.lineTo(w * 0.6, h); x.fill();
    x.fillStyle = "#6d4c41"; x.fillRect(w * 0.18, h * 0.3, 0.12, h * 0.4); x.fillStyle = "#2f9e44"; x.beginPath(); x.ellipse(w * 0.18 + 0.06, h * 0.3, 1.0, 0.35, 0, 0, 7); x.fill();   // cây keo
    x.fillStyle = "#fcc419"; x.fillRect(w * 0.72, h * 0.42, 0.18, h * 0.3); x.fillRect(w * 0.64, h * 0.55, 0.45, 0.18); x.font = "1.1px system-ui, 'Apple Color Emoji'"; x.textAlign = "center"; x.fillText("🦒", w * 0.78, h * 0.58); x.fillText("🐘", w * 0.28, h * 0.78); });
  face(g, glimpse, BW, PH - 1.3, 0, (PH - 1.3) / 2, -1.0, 0);
  // ---- 2 cánh tường thấp có tranh thú + chậu hoa ----
  [-1, 1].forEach((s, k) => { const cx = s * 6.6;
    lb(g, 2.8, 2.2, 1.0, CREAM, cx, 1.1, -0.2); lb(g, 3.0, 0.2, 1.2, 0xe8590c, cx, 2.3, -0.2);
    face(g, skin(2.4, 1.8, 50, (x, w, h) => { x.fillStyle = k ? "#c5f6fa" : "#fff3bf"; x.fillRect(0, 0, w, h); x.strokeStyle = "#7f3d12"; x.lineWidth = 0.06; x.strokeRect(0.05, 0.05, w - 0.1, h - 0.1);
      x.font = "1.3px system-ui, 'Apple Color Emoji'"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(k ? "🐧" : "🦁", w * 0.5, h * 0.5); }), 2.4, 1.8, cx, 1.15, 0.33, 0);
    // bệ đá + tượng thú
    lb(g, 1.8, 0.5, 1.4, STONE, s * 4.4, 0.25, 3.2); lb(g, 1.5, 0.18, 1.1, 0xb4ab9a, s * 4.4, 0.55, 3.2);
    const px = s * 4.4, pz = 3.2, M = k ? 0xc9a23d : 0x9aa0a6;   // k = 1 (phải): sư tử vàng · k = 0 (trái): voi xám
    if (k) { ball(0.5, M, px, 1.1, pz, 0.85, 1, 1.4); ball(0.34, M, px, 1.45, pz + 0.7, 1); ball(0.5, 0x9a6a1a, px, 1.45, pz + 0.62, 1, 1.1, 0.6); [-1, 1].forEach(t => { lb(g, 0.14, 0.5, 0.14, M, px + t * 0.25, 0.8, pz + 0.45); lb(g, 0.14, 0.5, 0.14, M, px + t * 0.25, 0.8, pz - 0.4); }); lb(g, 0.1, 0.1, 0.7, M, px, 1.2, pz - 0.85); ball(0.12, 0x9a6a1a, px, 1.2, pz - 1.2); }
    else { ball(0.6, M, px, 1.15, pz, 0.85, 1, 1.4); ball(0.4, M, px, 1.5, pz + 0.75, 1); [-1, 1].forEach(t => { ball(0.4, 0xb4bcc4, px + t * 0.45, 1.55, pz + 0.55, 1, 0.2, 1); lb(g, 0.2, 0.6, 0.2, M, px + t * 0.3, 0.85, pz + 0.45); lb(g, 0.2, 0.6, 0.2, M, px + t * 0.3, 0.85, pz - 0.45); }); const tr = lb(g, 0.16, 0.9, 0.16, M, px, 1.1, pz + 1.15); tr.rotation.x = -0.35; }
    // chậu hoa 2 bên bệ
    [s * 2.5, s * 6.4].forEach((x, i) => { lb(g, 1.5, 0.4, 0.7, WOOD, x, 0.2, 3.9 - i * 0.3); for (let j = 0; j < 5; j++) { ball(0.16, [0xff6b6b, 0xffd43b, 0xf783ac, 0xff922b, 0xb197fc][(j + i) % 5], x - 0.55 + j * 0.28, 0.58, 3.9 - i * 0.3); ball(0.16, 0x37b24d, x - 0.55 + j * 0.28, 0.45, 3.9 - i * 0.3, 0.7); } });
  });
  // ---- quầy bán vé sọc đỏ trắng (bên trái, trước tường) + bóng bay ----
  lb(g, 2.2, 1.0, 0.9, 0xf8f9fa, -6.5, 0.5, 2.2); for (let i = 0; i < 5; i++) lb(g, 0.3, 0.55, 0.06, i % 2 ? 0xf8f9fa : 0xe03131, -7.3 + i * 0.4, 1.35, 2.65);
  lb(g, 2.4, 0.1, 1.1, 0xc92a2a, -6.5, 1.65, 2.3); em("🎟️", -6.5, 1.0, 2.75, 0.8);
  [[5.9, 2.6, 0xe03131], [6.3, 2.9, 0xfab005], [6.7, 2.55, 0x1c7ed6], [6.1, 3.2, 0x40c057], [6.6, 3.35, 0xf06595]].forEach(([x, y, c]) => { ball(0.28, c, x, y + 0.6, 2.2, 1.2); lb(g, 0.02, y, 0.02, 0xdee2e6, x, (y) / 2, 2.2); });
  lb(g, 0.1, 0.9, 0.1, DWOOD, 6.4, 0.45, 2.2);
  em("🐘", -2.2, 2.2, 3.6, 0.9); em("🦁", 2.2, 2.2, 3.6, 0.9);
  // ---- 01/12 đợt 4: bỏ City Zoo cũ → CẢ Ô ĐẤT phía sau cổng thành công viên thú rào cây (enclosure.js); nhìn từ ngoài / từ trên trời ----
  const ENC = typeof ENCLOSE !== "undefined" ? ENCLOSE.build(g, { x0: -13, x1: 24, z0: -41, z1: -0.2, gap: [-8.1, 8.1] }) : [];
  if (ENC.length) { const K = ENCLOSE.kit(g);
    K.flat(36.6, 39.4, 0x9bd47a, 5.5, -20.7, 0.02);   // cỏ
    K.flat(20, 17, 0xe3c98a, -2, -31, 0.026);   // thảo nguyên (savanna)
    K.flat(10, 10, 0xe7f5ff, 17.5, -8.5, 0.027);   // khu băng (polar)
    K.flat(2.4, 18, 0xd8cdb4, 0, -10.5, 0.03); K.flat(34, 2.2, 0xd8cdb4, 5.5, -20.5, 0.031); K.flat(2.2, 18, 0xd8cdb4, 11, -30.5, 0.032);   // lối đi
    K.disc(5, 0x4dabf7, 18, -31); K.disc(5.6, 0xc2b280, 18, -31, 0.024);   // hồ hà mã
    [[-9, -36, 1.1], [-3, -38.5, 0.9], [5, -36, 1.2], [-10, -25, 0.9], [6, -26.5, 1]].forEach(([x, z, s]) => K.acacia(x, z, s));   // cây keo
    [[-8, -12, 2.2], [-5.5, -10, 1.5], [-10, -9, 1.2], [14, -36, 1.3], [22, -24, 1.2], [-2, -28, 0.8]].forEach(([x, z, s]) => K.rock(x, z, s));   // đá (đá sư tử)
    [[22, -38, 1], [13, -26, 0.9], [22, -14, 0.9]].forEach(([x, z, s]) => bigTree(g, x, z, s));   // cọ quanh hồ
    for (let i = 0; i < 5; i++) { const m = lb(g, 1.6, 0.9, 1.4, 0xf1f8ff, 14 + (i % 3) * 3, 0.45, -5 - Math.floor(i / 3) * 4); m.rotation.y = i; }   // tảng băng
    K.fence(-12, -22, 9.5, -22); K.fence(9.5, -22, 9.5, -39.5); K.fence(12.3, -3.5, 12.3, -13.5, 0xadb5bd); K.fence(12.3, -13.5, 22.5, -13.5, 0xadb5bd);   // rào chuồng
    // tháp ngắm thú bằng gỗ
    { const TX = -9, TZ = -18.5; [-1, 1].forEach(a => [-1, 1].forEach(b => lb(g, 0.25, 5, 0.25, 0x7f5539, TX + a, 2.5, TZ + b))); lb(g, 2.8, 0.2, 2.8, 0xb08968, TX, 5, TZ); const rf = new THREE.Mesh(new THREE.ConeGeometry(2.3, 1.6, 4), mat(0xe8590c)); rf.rotation.y = Math.PI / 4; rf.position.set(TX, 6.6, TZ); g.add(rf); }
    [["🦒", -6, 4.2, -31, 4], ["🐘", 2, 2.6, -34, 3.6], ["🦓", -1, 1.8, -24.5, 2.6], ["🦁", -8, 4.2, -12, 2.8], ["🦛", 18, 1.4, -31, 2.8], ["🐧", 17, 1.3, -8, 2.2], ["🐒", 21, 5, -37, 2], ["🦩", 13.5, 1.6, -22.5, 2]].forEach(([e, x, y, z, s]) => K.em(e, x, y, z, s));
  }
  return { solids: [...ENC, [-PX, 0, 1.1, 1.0], [PX, 0, 1.1, 1.0], [-6.6, -0.2, 1.5, 0.6], [6.6, -0.2, 1.5, 0.6], [0, -1.15, 4.2, 0.25], [-4.4, 3.2, 0.9, 0.7], [4.4, 3.2, 0.9, 0.7], [-6.5, 2.2, 1.2, 0.5], [-2.5, 3.9, 0.8, 0.4], [2.5, 3.9, 0.8, 0.4], [-6.4, 3.6, 0.8, 0.4], [6.4, 3.6, 0.8, 0.4]],
    door: [0, 2.6], map: ENC.length ? [[5.5, -20.6, 37, 41.2]] : [[0, 0, W, D]] };
};
