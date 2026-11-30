/* EnglishVerse – ĐỀN DANH NHÂN (Hall of Scholars) – ngoại thất + khuôn viên. Mỗi nơi 1 file (xem docs/TEAM.md).
   Bản 2 (30/11, chủ dự án chốt): concept "SÂN VẬN ĐỘNG TRỐNG ĐỒNG" – toà nhà tròn hình trống đồng Đông Sơn (vẫn là Đền Danh Nhân).
   Chiếm ô phía nam khu trung tâm (x −44…44, z 66…150). Tâm trống (0, 112), bán kính ~28 m, cao 16 m.
     · MẶT TRỐNG (mái): sao 14 cánh ở giữa, các vành hoa văn: người múa lông chim + nhà sàn, chim Lạc bay, hươu, vòng tròn tiếp tuyến.
       Giữa mái là LỖ MỞ TRÒN (như sân vận động mái mở) – trong lỗ là ngôi sao vàng phát sáng = BIỂU TƯỢNG TRI THỨC,
       từ đó cột sáng vàng chiếu thẳng lên trời (tia gọi hồn danh nhân từ Babel Tower). Nhìn từ trên xuống vẫn là mặt trống đồng.
     · 4 TƯỢNG CÓC trên mép mặt trống (như trống Đông Sơn loại I).
     · THÂN TRỐNG: tang phình (thuyền chiến + chim Lạc), lưng thắt (người múa + hươu), chân choãi (cửa kính sáng ấm);
       32 gân đồng nghiêng ra ngoài ôm thân (như mặt đứng sân vận động), 4 cặp quai trống.
     · CỬA CHÍNH quay về phía bắc (nhìn ra quảng trường): khung đồng, 3 cửa kính, biển HALL OF SCHOLARS.
   Khuôn viên (buildScholarsSite – dựng ngoài nhóm nhà để không thành "vật chắn camera"): sân đá tròn quanh trống, đường đỏ vào cửa,
   2 bàn tròn hoa văn mặt trống lát dưới đất, cờ đỏ sao vàng-sách (biểu tượng riêng, không logo thật), tượng chim Lạc đồng, cây hoa đào,
   lối đá 2 bên dẫn ra cổng hoang dã phía nam. Hình vẽ hoa văn: DONGSON (dùng chung với nội thất parts/interiors/scholars.js). */
const DONGSON = (function () {
  const BR = "#b37a36", RAISE = "#e8bd68", DARK = "#5a3512", HI = "#f6d98e", BAND = "#9a652b";
  // ---- hình vẽ (gốc toạ độ ở giữa hình, "lên trên" = −y, hướng đi = +x; s = chiều dài) ----
  function bird(x, s) {   // chim Lạc bay: mỏ dài, mào lông, cánh xoè, đuôi quạt
    x.save(); x.scale(s, s); x.lineWidth = 0.035; x.fillStyle = RAISE; x.strokeStyle = DARK;
    x.beginPath(); x.ellipse(0, 0, 0.3, 0.08, 0, 0, 7); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(0.27, -0.03); x.lineTo(0.66, 0.01); x.lineTo(0.27, 0.03); x.closePath(); x.fill(); x.stroke();
    x.beginPath(); x.arc(0.24, -0.01, 0.07, 0, 7); x.fill(); x.stroke(); x.fillStyle = DARK; x.beginPath(); x.arc(0.26, -0.02, 0.02, 0, 7); x.fill(); x.fillStyle = RAISE;
    for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(0.2, -0.05); x.quadraticCurveTo(0.08 - k * 0.04, -0.14 - k * 0.03, -0.02 - k * 0.07, -0.13 - k * 0.05); x.stroke(); }
    [-1, 1].forEach(sg => { x.beginPath(); x.moveTo(0.1, sg * 0.04); x.lineTo(-0.2, sg * 0.36); x.lineTo(-0.3, sg * 0.3); x.lineTo(-0.12, sg * 0.05); x.closePath(); x.fill(); x.stroke();
      for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(0.1 - k * 0.06, sg * 0.05); x.lineTo(-0.12 - k * 0.04, sg * (0.12 + k * 0.07)); x.stroke(); } });
    for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(-0.28, 0); x.lineTo(-0.5, k * 0.06); x.stroke(); }
    x.restore();
  }
  function dancer(x, s) {   // người múa đội mũ lông chim
    x.save(); x.scale(s, s); x.lineWidth = 0.05; x.strokeStyle = DARK; x.fillStyle = RAISE;
    x.beginPath(); x.moveTo(0, -0.18); x.lineTo(0, 0.12); x.stroke();
    x.beginPath(); x.arc(0, -0.26, 0.07, 0, 7); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(0.02, -0.3); x.quadraticCurveTo(-0.2, -0.55, -0.42, -0.4); x.lineTo(-0.3, -0.32); x.quadraticCurveTo(-0.15, -0.38, 0, -0.28); x.closePath(); x.fill(); x.stroke();   // mũ lông
    x.beginPath(); x.moveTo(-0.16, -0.25); x.lineTo(0, -0.12); x.lineTo(0.18, -0.26); x.stroke();   // tay giơ
    x.beginPath(); x.moveTo(-0.12, 0.32); x.lineTo(0, 0.12); x.lineTo(0.14, 0.24); x.lineTo(0.1, 0.34); x.stroke();   // chân nhún
    x.beginPath(); x.moveTo(-0.05, 0.02); x.lineTo(-0.22, 0.1); x.lineTo(-0.05, 0.1); x.closePath(); x.fill(); x.stroke();   // váy lông
    x.restore();
  }
  function house(x, s) {   // nhà sàn mái cong hình thuyền
    x.save(); x.scale(s, s); x.lineWidth = 0.04; x.strokeStyle = DARK; x.fillStyle = RAISE;
    x.beginPath(); x.moveTo(-0.45, -0.2); x.quadraticCurveTo(0, -0.05, 0.45, -0.2); x.lineTo(0.3, 0.02); x.lineTo(-0.3, 0.02); x.closePath(); x.fill(); x.stroke();
    x.fillRect(-0.25, 0.02, 0.5, 0.14); x.strokeRect(-0.25, 0.02, 0.5, 0.14); [-0.2, 0, 0.2].forEach(X => { x.beginPath(); x.moveTo(X, 0.16); x.lineTo(X, 0.34); x.stroke(); });
    x.restore();
  }
  function deer(x, s) {   // hươu có sừng
    x.save(); x.scale(s, s); x.lineWidth = 0.04; x.strokeStyle = DARK; x.fillStyle = RAISE;
    x.beginPath(); x.ellipse(0, 0, 0.26, 0.09, 0, 0, 7); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(0.22, -0.04); x.lineTo(0.32, -0.2); x.stroke(); x.beginPath(); x.ellipse(0.35, -0.22, 0.07, 0.04, 0.3, 0, 7); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(0.33, -0.25); x.lineTo(0.28, -0.4); x.moveTo(0.3, -0.33); x.lineTo(0.2, -0.38); x.moveTo(0.36, -0.26); x.lineTo(0.42, -0.4); x.stroke();
    [[-0.18, -0.24], [-0.1, -0.02], [0.12, 0.18], [0.2, 0.26]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, 0.06); x.lineTo(b, 0.3); x.stroke(); });
    x.restore();
  }
  function boat(x, s) {   // thuyền chiến mũi chim, chiến binh đội mũ lông
    x.save(); x.scale(s, s); x.lineWidth = 0.025; x.strokeStyle = DARK; x.fillStyle = RAISE;
    x.beginPath(); x.moveTo(-0.5, -0.12); x.quadraticCurveTo(-0.45, 0.1, 0, 0.12); x.quadraticCurveTo(0.45, 0.1, 0.5, -0.16); x.lineTo(0.56, -0.2); x.lineTo(0.48, -0.08); x.quadraticCurveTo(0.3, 0.03, 0, 0.04); x.quadraticCurveTo(-0.35, 0.03, -0.44, -0.08); x.closePath(); x.fill(); x.stroke();
    for (let k = 0; k < 4; k++) { const X = -0.27 + k * 0.17; x.lineWidth = 0.03; x.beginPath(); x.moveTo(X, 0.03); x.lineTo(X, -0.12); x.stroke(); x.beginPath(); x.arc(X, -0.15, 0.03, 0, 7); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(X, -0.17); x.quadraticCurveTo(X - 0.08, -0.3, X - 0.15, -0.24); x.stroke(); x.beginPath(); x.moveTo(X, -0.1); x.lineTo(X + 0.08, -0.16); x.stroke(); }
    x.restore();
  }
  function circleRow(x, X0, X1, y, r) { x.strokeStyle = DARK; x.lineWidth = r * 0.25; for (let X = X0 + r; X < X1; X += r * 3) { x.beginPath(); x.arc(X, y, r, 0, 7); x.stroke(); x.fillStyle = DARK; x.beginPath(); x.arc(X, y, r * 0.3, 0, 7); x.fill(); x.beginPath(); x.moveTo(X + r * 0.5, y - r); x.lineTo(X + r * 2.5, y + r); x.stroke(); } }
  function zigzag(x, X0, X1, y, h) { x.strokeStyle = DARK; x.lineWidth = h * 0.2; x.beginPath(); for (let X = X0, k = 0; X <= X1; X += h, k++) x.lineTo(X, y + (k % 2 ? h / 2 : -h / 2)); x.stroke(); }
  // ---- MẶT TRỐNG (ảnh tròn): sao 14 cánh ở giữa + các vành hoa văn; dùng cho mái, sàn trong đền, bàn tròn lát sân ----
  let FACE = null;
  function face() {
    if (FACE) return FACE;
    const N = 2048, C = N / 2, R = N / 2 - 4, c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d");
    const ring = (r0, r1, col) => { x.fillStyle = col; x.beginPath(); x.arc(C, C, R * r1, 0, 7); x.arc(C, C, R * r0, 0, 7, true); x.fill(); };
    const line = (r, w) => { x.strokeStyle = DARK; x.lineWidth = w || 5; x.beginPath(); x.arc(C, C, R * r, 0, 7); x.stroke(); x.strokeStyle = HI; x.lineWidth = 2; x.beginPath(); x.arc(C, C, R * r - (w || 5), 0, 7); x.stroke(); };
    const around = (r, n, fn, size, phase) => { for (let i = 0; i < n; i++) { const a = (i + (phase || 0)) / n * Math.PI * 2; x.save(); x.translate(C + Math.cos(a) * R * r, C + Math.sin(a) * R * r); x.rotate(a + Math.PI / 2); fn(x, size); x.restore(); } };
    x.fillStyle = BR; x.fillRect(0, 0, N, N);
    ring(0, 1, BR);
    // sao 14 cánh
    x.fillStyle = HI; x.strokeStyle = DARK; x.lineWidth = 6; x.beginPath();
    for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2 - Math.PI / 2, r = R * (i % 2 ? 0.075 : 0.3); x.lineTo(C + Math.cos(a) * r, C + Math.sin(a) * r); } x.closePath(); x.fill(); x.stroke();
    x.fillStyle = RAISE; for (let i = 0; i < 14; i++) { const a = (i + 0.5) / 14 * Math.PI * 2 - Math.PI / 2; x.beginPath(); x.moveTo(C + Math.cos(a) * R * 0.08, C + Math.sin(a) * R * 0.08); x.lineTo(C + Math.cos(a - 0.12) * R * 0.17, C + Math.sin(a - 0.12) * R * 0.17); x.lineTo(C + Math.cos(a + 0.12) * R * 0.17, C + Math.sin(a + 0.12) * R * 0.17); x.closePath(); x.fill(); x.stroke(); }   // hoạ tiết lông công giữa cánh sao
    line(0.32, 7);
    // vành chấm + vòng tròn tiếp tuyến
    ring(0.32, 0.36, BAND); around(0.34, 60, (x, s) => { x.fillStyle = DARK; x.beginPath(); x.arc(0, 0, s, 0, 7); x.fill(); x.fillStyle = HI; x.beginPath(); x.arc(0, 0, s * 0.45, 0, 7); x.fill(); }, 9); line(0.36);
    // người múa + nhà sàn
    ring(0.36, 0.47, BR); around(0.415, 36, (x, s) => (Math.floor(x.__k = (x.__k || 0) + 1) % 4 === 0 ? house : dancer)(x, s), 95); line(0.47, 7);
    ring(0.47, 0.51, BAND); around(0.49, 90, (x, s) => { x.strokeStyle = DARK; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, s, 0, 7); x.stroke(); x.beginPath(); x.moveTo(-s * 1.8, s); x.lineTo(s * 1.8, -s); x.stroke(); }, 10); line(0.51);
    // chim Lạc bay (vành lớn đặc trưng)
    ring(0.51, 0.66, BR); around(0.585, 18, bird, 190); line(0.66, 7);
    ring(0.66, 0.7, BAND); around(0.68, 110, (x, s) => { x.strokeStyle = DARK; x.lineWidth = 4; x.beginPath(); x.moveTo(-s, s); x.lineTo(0, -s); x.lineTo(s, s); x.stroke(); }, 9); line(0.7);
    // hươu + chim nhỏ
    ring(0.7, 0.8, BR); around(0.75, 24, (x, s) => ((x.__d = (x.__d || 0) + 1) % 2 ? deer : bird)(x, s), 110); line(0.8, 7);
    ring(0.8, 0.84, BAND); around(0.82, 120, (x, s) => { x.fillStyle = DARK; x.beginPath(); x.arc(0, 0, s, 0, 7); x.fill(); }, 6); line(0.84);
    // vành ngoài: chim Lạc lớn + răng cưa mép
    ring(0.84, 0.97, BR); around(0.905, 14, bird, 210, 0.5); line(0.97, 8);
    ring(0.97, 1, BAND); around(0.985, 200, (x, s) => { x.fillStyle = DARK; x.fillRect(-s / 2, -s, s, s * 2); }, 6);
    // vệt sáng / gỉ đồng cho thật
    for (let i = 0; i < 900; i++) { const a = Math.random() * 7, r = Math.random() * R; x.fillStyle = Math.random() < 0.6 ? "rgba(255,230,160,.08)" : "rgba(40,110,90,.07)"; x.beginPath(); x.arc(C + Math.cos(a) * r, C + Math.sin(a) * r, 3 + Math.random() * 14, 0, 7); x.fill(); }
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return FACE = t;
  }
  // ---- dải hoa văn thân trống (1 ô = giữa 2 gân đồng, lặp quanh thân) ----
  function band(kind, w, h) {
    return skin(w, h, 40, (x, W, H) => {
      x.fillStyle = BR; x.fillRect(0, 0, W, H);
      const rule = (y) => { x.fillStyle = DARK; x.fillRect(0, y, W, 0.07); x.fillStyle = HI; x.fillRect(0, y + 0.07, W, 0.03); };
      if (kind === "top") {   // tang trống: viền vòng tròn – thuyền chiến + chim Lạc – răng cưa
        circleRow(x, 0, W, 0.35, 0.16); rule(0.62); x.save(); x.translate(W / 2, H * 0.55); boat(x, W * 0.85); x.restore();
        [0.18, 0.82].forEach(f => { x.save(); x.translate(W * f, H * 0.27); bird(x, 1.4); x.restore(); }); rule(H - 0.75); zigzag(x, 0, W, H - 0.4, 0.3);
      } else if (kind === "mid") {   // lưng trống: chim Lạc lớn ở trên, hàng người múa + hươu ở dưới
        rule(0.1); x.save(); x.translate(W / 2, H * 0.27); bird(x, W * 0.62); x.restore(); rule(H * 0.5);
        x.fillStyle = BAND; x.fillRect(0, H * 0.5 + 0.1, W, H * 0.5 - 0.6);
        for (let i = 0; i < 5; i++) { x.save(); x.translate(W * (0.1 + i * 0.2), H * 0.76); (i === 2 ? deer : dancer)(x, i === 2 ? 1.5 : 1.7); x.restore(); }
        rule(H - 0.4);
      } else {   // chân trống: chân đồng + cửa kính sáng ấm
        x.fillStyle = DARK; x.fillRect(0, 0, W, 0.12); circleRow(x, 0, W, 0.35, 0.12);
        const gr = x.createLinearGradient(0, 0.8, 0, H); gr.addColorStop(0, "#3a2410"); gr.addColorStop(0.5, "#a8642a"); gr.addColorStop(1, "#ffd27a"); const dw = W * 0.34, dx = (W - dw) / 2;
        x.fillStyle = DARK; archPath(x, dx - 0.12, 0.6, dw + 0.24, H - 0.6); x.fill(); x.fillStyle = gr; archPath(x, dx, 0.75, dw, H - 0.75); x.fill();
      }
      for (let i = 0; i < 60; i++) { x.fillStyle = i % 3 ? "rgba(255,230,160,.07)" : "rgba(40,110,90,.06)"; x.beginPath(); x.arc(Math.random() * W, Math.random() * H, 0.05 + Math.random() * 0.25, 0, 7); x.fill(); }
    });
  }
  const bronze = (map, o) => new THREE.MeshLambertMaterial(Object.assign({ map, color: 0xffe6b8, emissive: 0x3a2208, side: THREE.DoubleSide }, o || {}));
  function frog(g, x, y, z, ry, s) {   // tượng cóc đồng trên mặt trống
    const o = new THREE.Group(); o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); g.add(o); const M = mat(0x9a6a30), M2 = mat(0x7a5224);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 10), M); b.scale.set(0.85, 0.55, 1.1); b.position.y = 0.4; o.add(b);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), M); h.scale.set(1, 0.7, 0.9); h.position.set(0, 0.55, 0.62); o.add(h);
    [-1, 1].forEach(s2 => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), M2); e.position.set(s2 * 0.2, 0.75, 0.75); o.add(e);
      const fl = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.5), M2); fl.position.set(s2 * 0.42, 0.1, 0.55); fl.rotation.y = s2 * 0.4; o.add(fl);
      const bl = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), M2); bl.scale.set(0.7, 0.5, 1.2); bl.position.set(s2 * 0.48, 0.18, -0.35); o.add(bl); });
    return o;
  }
  function lacStatue(g, x, z, ry, s) {   // tượng chim Lạc đồng trên bệ (khuôn viên)
    const o = new THREE.Group(); o.position.set(x, 0, z); o.rotation.y = ry; o.scale.setScalar(s); g.add(o); const M = mat(0xa06a30), M2 = mat(0x7a5224);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.05, 1.2, 16), mat(0x8c857a)); ped.position.y = 0.6; o.add(ped);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 10), M); body.scale.set(0.7, 0.75, 1.5); body.position.set(0, 2.4, 0); body.rotation.x = -0.35; o.add(body);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 1.1, 8), M); neck.position.set(0, 3.2, 0.45); neck.rotation.x = 0.5; o.add(neck);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), M); head.position.set(0, 3.7, 0.72); o.add(head);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.9, 6), M2); beak.rotation.x = Math.PI / 2 + 0.2; beak.position.set(0, 3.62, 1.2); o.add(beak);
    for (let k = 0; k < 3; k++) { const cr = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.55, 5), M2); cr.position.set(0, 3.9 + k * 0.05, 0.6 - k * 0.15); cr.rotation.x = -0.9 - k * 0.2; o.add(cr); }
    [-1, 1].forEach(sg => { const w = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.7), M); w.position.set(sg * 0.85, 2.7, -0.1); w.rotation.z = sg * 0.55; w.rotation.y = sg * 0.2; o.add(w);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 6), M2); leg.position.set(sg * 0.15, 1.65, 0); o.add(leg); });
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.9, 6), M); tail.rotation.x = -Math.PI / 2 - 0.4; tail.position.set(0, 2.2, -0.8); o.add(tail);
    return o;
  }
  return { face, band, bronze, frog, lacStatue, bird, dancer, deer, boat, COL: { BR, RAISE, DARK, HI, BAND } };
})();

/* TOÀ NHÀ TRỐNG ĐỒNG – mặt tiền (cửa) quay về +z; tâm trống ở gốc toạ độ */
EXTERIORS_EXTRA["scholarhall"] = function (g, P) {
  const R = 28, TOP = 16, HOLE = 6, SEG = 96;
  const lathe = (pts, tex, rep) => { tex.wrapS = THREE.RepeatWrapping; tex.repeat.set(rep, 1);
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), SEG), DONGSON.bronze(tex)); g.add(m); return m; };
  const PAN = 16, TP = 32;   // 16 cặp gân đồng; 32 ô hoa văn quanh thân
  const cw = r => 2 * Math.PI * r / TP;
  // ---- THÂN TRỐNG (3 đoạn: chân choãi – lưng thắt – tang phình) ----
  lathe([[27.6, 0], [27.4, 0.6], [26.6, 1.6], [25.8, 2.8]], DONGSON.band("foot", cw(26.6), 2.8), TP);
  lathe([[25.8, 2.8], [25.1, 4.6], [24.9, 6.4], [25.2, 8.2], [25.9, 9.4]], DONGSON.band("mid", cw(25.1), 6.6), TP);
  lathe([[25.9, 9.4], [26.9, 11.2], [27.4, 13.2], [27.2, 14.8], [27.9, 15.4], [R + 0.3, 15.8], [R + 0.3, TOP]], DONGSON.band("top", cw(27.2), 6.6), TP);
  // ---- MẶT TRỐNG = MÁI, lỗ mở tròn ở giữa ----
  const top = new THREE.Mesh(new THREE.RingGeometry(HOLE, R + 0.3, SEG, 2), new THREE.MeshLambertMaterial({ map: DONGSON.face(), emissive: 0x1c1206 }));
  top.rotation.x = -Math.PI / 2; top.rotation.z = Math.PI / 2; top.position.y = TOP + 0.02; g.add(top);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(HOLE, HOLE, 2.2, 48, 1, true), mat(0x6a4520, { side: THREE.DoubleSide })); collar.position.y = TOP - 1; g.add(collar);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(HOLE, 0.22, 8, 64), new THREE.MeshBasicMaterial({ color: 0xffd36b })); rim.rotation.x = Math.PI / 2; rim.position.y = TOP + 0.08; g.add(rim);
  // ngôi sao tri thức phát sáng trong lỗ mở
  const star = new THREE.Shape(); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r = i % 2 ? 1.6 : HOLE - 0.4; i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const sm = new THREE.Mesh(new THREE.ShapeGeometry(star), new THREE.MeshBasicMaterial({ color: 0xffe08a, side: THREE.DoubleSide })); sm.rotation.x = -Math.PI / 2; sm.position.y = TOP - 0.6; g.add(sm);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(HOLE, 48), new THREE.MeshBasicMaterial({ color: 0xc98a2e })); disc.rotation.x = -Math.PI / 2; disc.position.y = TOP - 0.7; g.add(disc);
  // ---- 4 tượng cóc trên mép mặt trống (đi ngược chiều kim đồng hồ) ----
  [0.25, 0.75, 1.25, 1.75].forEach(k => { const a = k * Math.PI; DONGSON.frog(g, Math.cos(a) * (R - 2.6), TOP, Math.sin(a) * (R - 2.6), -a, 2.6); });
  // ---- 32 gân đồng nghiêng ôm thân (từng cặp), chừa mặt tiền cho cửa chính ----
  const fins = [], dum = new THREE.Object3D();
  for (let i = 0; i < PAN; i++) [-0.035, 0.035].forEach(d => { const a = (i + 0.5) / PAN * Math.PI * 2 + d; if (Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2))) < 0.2) return; fins.push(a); });
  const finGeo = new THREE.BoxGeometry(0.55, 15.2, 1.1); finGeo.translate(0, 7.6, 0);
  const fm = new THREE.InstancedMesh(finGeo, new THREE.MeshLambertMaterial({ color: 0xd9a24e, emissive: 0x4a2e0c }), fins.length);
  fins.forEach((a, i) => { dum.position.set(Math.cos(a) * 26.4, 0.3, Math.sin(a) * 26.4); dum.rotation.set(0, -a, 0); dum.rotateZ(-0.1); dum.updateMatrix(); fm.setMatrixAt(i, dum.matrix); }); g.add(fm);
  // ---- 4 cặp quai trống (vòng đồng) ----
  [0.25, 0.75, 1.25, 1.75].forEach(k => [-0.05, 0.05].forEach(d => { const a = k * Math.PI + d, q = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.22, 8, 16, Math.PI), mat(0x8a5a26));
    q.position.set(Math.cos(a) * 26.6, 9.6, Math.sin(a) * 26.6); q.rotation.set(0, -a + Math.PI / 2, Math.PI / 2); g.add(q); }));
  // ---- CỬA CHÍNH (bắc): khung đồng, 3 cửa kính sáng, biển tên, bậc thềm ----
  const FZ = 26.2, front = skin(13, 9, 36, (x, w, h) => {
    x.fillStyle = "#9a652b"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9a24e"; x.fillRect(0.25, 0.25, w - 0.5, h - 0.5); x.fillStyle = "#b37a36"; x.fillRect(0.6, 0.6, w - 1.2, 2.2);
    x.save(); x.translate(w / 2, 1.7); DONGSON.bird(x, 3); x.restore(); [2.2, w - 2.2].forEach(X => { x.save(); x.translate(X, 1.7); DONGSON.dancer(x, 1.6); x.restore(); });
    for (let i = 0; i < 3; i++) { const X = 1.2 + i * 3.7; x.fillStyle = "#3a2410"; x.fillRect(X, 3.4, 3.2, h - 3.65); const gr = x.createLinearGradient(0, 3.5, 0, h); gr.addColorStop(0, "#fff8e0"); gr.addColorStop(1, "#ffc25a"); x.fillStyle = gr; x.fillRect(X + 0.15, 3.55, 2.9, h - 3.8); x.fillStyle = "#3a2410"; x.fillRect(X + 1.55, 3.55, 0.1, h - 3.8); } });
  lb(g, 13.4, 9.2, 4.2, 0xc08a40, 0, 4.6, FZ); const ff = face(g, front, 13, 9, 0, 4.6, FZ + 2.12); ff.material.emissive = new THREE.Color(0x3a2208); ff.material.transparent = false;
  lb(g, 14.4, 0.6, 5, 0xd9a24e, 0, 9.4, FZ + 0.3);   // mái hắt
  const sign = textPlate("HALL OF SCHOLARS", 9, 1.2, "#5c1414", "#ffd36b"); sign.position.set(0, 10.6, FZ + 2.6); g.add(sign); lb(g, 9.5, 1.5, 0.12, 0xd4a017, 0, 10.6, FZ + 2.52);
  [0, 1, 2].forEach(i => lb(g, 12 - i * 0.6, 0.18 * (i + 1), 0.8, 0x9c958a, 0, 0.09 * (i + 1), FZ + 2.9 + (2 - i) * 0.75));
  // vật cản: hình tròn chia dải 2 m + khối cửa
  const S = [];
  for (let x = -R + 1; x < R; x += 2) S.push([x, 0, 1, Math.sqrt(R * R - x * x) - 0.3]);
  S.push([0, FZ, 6.7, 2.2]);
  return { solids: S, door: [0, FZ + 5.4], map: [[0, 0, 2 * R, 2 * R]] };
};

/* KHUÔN VIÊN (toạ độ thế giới; tâm trống (0, 112), cửa chính hướng bắc ở z ≈ 82) */
function buildScholarsSite() {
  const g = new THREE.Group(); scene.add(g); g.name = "scholarsSite"; g.userData.bakeWhole = true;   // gộp cả cụm (bakeWorld)
  const CZ = 112, S = (x, z, hw, hd) => solid(x, z, hw, hd);
  const tiled = (draw, rep) => { const t = skin(2, 2, 48, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; return new THREE.MeshLambertMaterial({ map: t }); };
  const stoneM = tiled(x => { x.fillStyle = "#d8cfbc"; x.fillRect(0, 0, 2, 2); x.strokeStyle = "#bcb29c"; x.lineWidth = 0.04; x.strokeRect(0.02, 0.02, 0.96, 1.96); x.strokeRect(1.02, 0.02, 0.96, 0.96); x.strokeRect(1.02, 1.02, 0.96, 0.96); });
  const redM = tiled(x => { x.fillStyle = "#a8322a"; x.fillRect(0, 0, 2, 2); x.fillStyle = "#d4a017"; x.fillRect(0, 0, 0.08, 2); x.fillRect(1.92, 0, 0.08, 2); x.strokeStyle = "#8a2620"; x.lineWidth = 0.04; x.strokeRect(0.2, 0.2, 1.6, 1.6); });
  const flatM = (geo, m, x, z, y, scl) => { const uv = geo.attributes.uv; if (scl) for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * scl[0], uv.getY(i) * scl[1]); const p = new THREE.Mesh(geo, m); p.rotation.x = -Math.PI / 2; p.position.set(x, y || 0.014, z); p.userData.flat = true; g.add(p); return p; };
  // sân đá tròn quanh trống + quảng trường trước cửa + đường đỏ vào cửa
  flatM(new THREE.CircleGeometry(34, 72), stoneM, 0, CZ, 0.013, [34, 34]); ROADS.push({ x: 0, z: CZ, w: 68, d: 68 });
  flatM(new THREE.PlaneGeometry(88, 14), stoneM, 0, 73, 0.012, [44, 7]); ROADS.push({ x: 0, z: 73, w: 88, d: 14 });
  flatM(new THREE.PlaneGeometry(4, 16), redM, 0, 74, 0.02, [2, 8]);
  [-1, 1].forEach(s => { flatM(new THREE.PlaneGeometry(6, 80), stoneM, s * 38, 106, 0.012, [3, 40]); });   // 2 lối đá ngoài → cổng hoang dã nam
  flatM(new THREE.PlaneGeometry(82, 6), stoneM, 0, 147, 0.012, [41, 3]);
  // 2 bàn tròn hoa văn mặt trống lát dưới đất (như ảnh tham khảo), viền vàng sáng
  [[-15, 73, 4.6], [15, 73, 4.6]].forEach(([x, z, r]) => { const d = flatM(new THREE.CircleGeometry(r, 48), new THREE.MeshLambertMaterial({ map: DONGSON.face(), emissive: 0x1c1206 }), x, z, 0.03);
    const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.35, 48), new THREE.MeshBasicMaterial({ color: 0xffd36b })); ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.035, z); g.add(ring); });
  // cờ đỏ dọc đường vào (biểu tượng riêng: sao vàng 14 cánh trên nền đỏ, không dùng logo thật)
  const flag = skin(1.4, 3.4, 48, (x, w, h) => { x.fillStyle = "#b3261e"; x.fillRect(0, 0, w, h - 0.4); x.beginPath(); x.moveTo(0, h - 0.4); x.lineTo(w / 2, h); x.lineTo(w, h - 0.4); x.fill();
    x.strokeStyle = "#d4a017"; x.lineWidth = 0.06; x.strokeRect(0.1, 0.1, w - 0.2, h - 0.6); x.fillStyle = "#ffd36b"; x.beginPath(); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r = i % 2 ? 0.14 : 0.48; x.lineTo(w / 2 + Math.cos(a) * r, 1.1 + Math.sin(a) * r); } x.closePath(); x.fill();
    x.font = "bold 0.2px system-ui"; x.textAlign = "center"; x.fillText("HALL OF", w / 2, 2.05); x.fillText("SCHOLARS", w / 2, 2.32); });
  const flagM = new THREE.MeshLambertMaterial({ map: flag, side: THREE.DoubleSide, transparent: true, alphaTest: 0.5 });
  for (let z = 68.5; z <= 80; z += 5.5) [-1, 1].forEach(s => { const x = s * 4.2; lc(g, 0.06, 0.08, 6.2, 0xd4a017, x, 3.1, z, 8); lb(g, 1.5, 0.08, 0.08, 0xd4a017, x - s * 0.7, 5.9, z);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 3.4), flagM); f.position.set(x - s * 0.7, 4.15, z); f.rotation.y = Math.PI / 2; g.add(f); S(x, z, 0.15, 0.15); });
  // tượng chim Lạc đồng 2 bên cửa + 2 bên quảng trường
  [[-9, 79, 0.25], [9, 79, -0.25], [-27, 72, 0.5], [27, 72, -0.5]].forEach(([x, z, r]) => { DONGSON.lacStatue(g, x, z, Math.PI + r, 1.25); S(x, z, 1.2, 1.2); });
  // cột đèn đồng quanh sân
  for (let k = 0; k < 14; k++) { const a = (k + 0.5) / 14 * Math.PI * 2; if (Math.abs(Math.atan2(Math.sin(a + Math.PI / 2), Math.cos(a + Math.PI / 2))) < 0.35) continue;
    const x = Math.cos(a) * 32, z = CZ + Math.sin(a) * 32; lc(g, 0.09, 0.13, 4.2, 0x7a5224, x, 2.1, z, 8); const l = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe2a0 })); l.position.set(x, 4.45, z); g.add(l); S(x, z, 0.2, 0.2); }
  // cây: hoa đào + cây xanh quanh sân, hàng cây 2 lối đá
  const tr = (k, x, z, sc) => { if (typeof NATURE !== "undefined") { NATURE.place(k, x, z, sc); S(x, z, 0.35, 0.35); } else tree(x, z); };
  for (let k = 0; k < 18; k++) { const a = (k + 0.25) / 18 * Math.PI * 2, x = Math.cos(a) * 37.5, z = CZ + Math.sin(a) * 37.5; if (z < 82 || Math.abs(x) > 41) continue; tr(k % 2 ? "cblossom" : "city", x, z, 1); }
  [[-20, 69], [20, 69], [-36, 70], [36, 70]].forEach(([x, z], i) => tr(i % 2 ? "city" : "cblossom", x, z, 0.95));
  for (let z = 84; z <= 142; z += 9) [-1, 1].forEach(s => tr(z % 2 ? "cblossom" : "city", s * 42.5, z, 0.9));
  // cột sáng vàng từ lỗ mở trên mái (tia gọi hồn từ Babel Tower) + chữ cái bay quanh
  const beamTex = skin(1, 8, 32, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,150,30,0)"); gr.addColorStop(0.5, "rgba(255,160,40,.14)"); gr.addColorStop(1, "rgba(255,175,60,.26)"); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.fillStyle = "rgba(255,230,160,.25)"; for (let i = 0; i < 10; i++) x.fillRect((i * 0.37) % 1, (i * 0.83) % h, 0.05, 1.2); });
  beamTex.wrapS = beamTex.wrapT = THREE.RepeatWrapping;
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 5.4, 70, 28, 1, true), new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, blending: THREE.AdditiveBlending }));
  beam.position.set(0, 16 + 35, CZ); beam.userData.flat = true; scene.add(beam); ySpin.push(beam);
  const fl = [];
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((ch, i) => { if (i % 2) return; const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
    const gr = x.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, "rgba(255,240,170,.9)"); gr.addColorStop(1, "rgba(255,220,120,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    x.fillStyle = "#fff8dc"; x.font = "bold 30px Georgia, serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ch, 32, 34);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.setScalar(1.6);
    sp.userData = { a: i * 0.48, r: 6.5 + (i % 5) * 0.9, y: 18 + (i % 4) * 2.2, sp: 0.15 + (i % 3) * 0.06 }; g.add(sp); fl.push(sp); });
  SCHOLARS_SITE.fireflies = fl; SCHOLARS_SITE.cz = CZ;
  [-1, 1].forEach(s => sign("Bamboo Hills ↓", s * 38, 67.5, 3.2));   // 2 lối đá ngoài sân dẫn ra cổng hoang dã phía nam
}
const SCHOLARS_SITE = { fireflies: [], cz: 112,
  tick(dt, t) { if (typeof SCHOLAR_HALL !== "undefined") SCHOLAR_HALL.tick(dt, t);   if (typeof ARCHIVE_FX !== "undefined") ARCHIVE_FX.tick(dt, t);   if (typeof ARCHIVE_HALL !== "undefined") ARCHIVE_HALL.tick(dt, t);   // trong đền / Grand Archive
    if (room || !this.fireflies.length || Math.hypot(player.position.x, player.position.z - this.cz) > 110) return;   // chữ cái bay quanh cột sáng: chỉ chạy khi ở gần
    this.fireflies.forEach(sp => { const u = sp.userData, a = u.a + t * u.sp; sp.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 1.3 + u.a) * 0.8, this.cz + Math.sin(a) * u.r); sp.material.opacity = 0.55 + Math.sin(t * 2 + u.a * 3) * 0.35; }); } };
