/* EnglishVerse – ĐỀN DANH NHÂN (Hall of Scholars) – ngoại thất + khuôn viên (30/11). Mỗi nơi 1 file (xem docs/TEAM.md).
   Chiếm trọn ô phía nam khu trung tâm (x −44…44, z 66…150, chỗ cũ của nhà ga + hồ). Lấy cảm hứng Văn Miếu – Quốc Tử Giám
   (chỉ mượn dáng kiến trúc, không dùng biểu tượng tôn giáo / chính trị):
     sân trước + 4 trụ nghi môn → CỔNG TAM QUAN (biển HALL OF SCHOLARS) → sân 1: đường gạch đỏ, đèn đá, cây hoa đào
     → GÁC KHUÊ VĂN (gác 2 tầng, 4 cửa sổ tròn hình mặt trời, đi xuyên qua được) → HỒ VUÔNG (giếng Thiên Quang, sen, đom đóm chữ cái)
     → 2 bên hồ: 36 BIA TRI THỨC trên lưng rùa đá (4 dãy × 9, mỗi bia ứng với 1 danh nhân; khắc tên khi khôi phục – làm ở hệ thống nhiệm vụ)
     → ĐẠI ĐIỆN (CITY "scholars", ngoại thất "scholarhall", mái 2 tầng cong đầu đao, cột son, hạc đứng trên lưng rùa)
     → cột sáng vàng trên nóc điện = tia gọi hồn từ Babel Tower (nhìn thấy từ xa).
   Lối đi vòng 2 bên tường (x ±38) + lối sau (z 145) dẫn ra cổng hoang dã phía nam (0, 150).
   Phần khuôn viên dựng ngoài (buildScholarsSite, gọi trong index.html sau SPOTS) để không thành "vật chắn camera". */
const VN = (function () {
  const TILE = {};
  function tileMat(c) {   // ngói âm dương: sọc chạy từ diềm mái lên nóc
    if (TILE[c]) return TILE[c];
    const col = "#" + c.toString(16).padStart(6, "0"), t = skin(1, 1, 64, (x) => { x.fillStyle = col; x.fillRect(0, 0, 1, 1); x.fillStyle = "rgba(0,0,0,.22)"; x.fillRect(0, 0, 0.16, 1); x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(0.5, 0, 0.12, 1); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; return TILE[c] = new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide });
  }
  /* MÁI CONG 4 mái: rộng w (x) × sâu d (z), cao h, góc vểnh lên "lift" (đầu đao); nóc dài theo x. Gốc toạ độ = giữa diềm mái. */
  function roof(g, w, d, h, lift, c, x, y, z, ry) {
    const a = w / 2, b = d / 2, r = Math.max(0, a - b), n = 10, P = [], U = [], ey = t => lift * Math.pow(Math.abs(t), 2.6);
    const cl = v => Math.max(-r, Math.min(r, v));
    const tri = (A, B, C, ua, ub, uc) => { P.push(...A, ...B, ...C); U.push(...ua, ...ub, ...uc); };
    [1, -1].forEach(s => { for (let i = 0; i < n; i++) { const t0 = -1 + 2 * i / n, t1 = -1 + 2 * (i + 1) / n;   // mái trước / sau
      const E0 = [t0 * a, ey(t0), s * b], E1 = [t1 * a, ey(t1), s * b], R0 = [cl(t0 * a), h, 0], R1 = [cl(t1 * a), h, 0];
      tri(E0, E1, R1, [E0[0] * 2, 0], [E1[0] * 2, 0], [R1[0] * 2, 1]); tri(E0, R1, R0, [E0[0] * 2, 0], [R1[0] * 2, 1], [R0[0] * 2, 1]); }
      for (let i = 0; i < n; i++) { const t0 = -1 + 2 * i / n, t1 = -1 + 2 * (i + 1) / n;   // mái hồi 2 bên
        const E0 = [s * a, ey(t0), t0 * b], E1 = [s * a, ey(t1), t1 * b], R = [s * r, h, 0];
        tri(E0, E1, R, [E0[2] * 2, 0], [E1[2] * 2, 0], [0, 1]); } });
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, tileMat(c)), o = new THREE.Group(); o.position.set(x, y, z); o.rotation.y = ry || 0; o.add(m); g.add(o);
    // gờ diềm mái (viền sáng) + bờ nóc + đầu đao cong ở 4 góc + 2 đầu nóc
    const RID = 0x4a2a1e;
    if (r > 0) { lb(o, 2 * r + 0.5, 0.34, 0.42, RID, 0, h + 0.12, 0); [-1, 1].forEach(s => curl(o, s * (r + 0.2), h + 0.2, 0, s, 0, 0.9, RID)); }
    else curl(o, 0, h + 0.1, 0, 0, 0, 0.7, RID, true);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => curl(o, sx * a, lift, sz * b, sx, sz, 1.1, RID));
    return o;
  }
  function curl(g, x, y, z, sx, sz, s, c, up) {   // đầu đao / đuôi nóc: mũi cong vểnh lên-ra ngoài
    const m = new THREE.Mesh(new THREE.ConeGeometry(0.16 * s, 1.1 * s, 6), mat(c)), dir = new THREE.Vector3(sx * 0.55, 1, sz * 0.55).normalize();
    if (up) dir.set(0, 1, 0);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); m.position.set(x + dir.x * 0.4 * s, y + dir.y * 0.4 * s, z + dir.z * 0.4 * s); g.add(m);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.2 * s, 8, 6), mat(c)); k.position.set(x, y, z); g.add(k);
  }
  function lantern(g, x, y, z, s) {   // đèn lồng đỏ treo
    s = s || 1; lb(g, 0.04, 0.7 * s, 0.04, 0x3a2a1a, x, y + 0.75 * s, z);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.42 * s, 12, 10), new THREE.MeshBasicMaterial({ color: 0xe8432e })); b.scale.y = 1.15; b.position.set(x, y, z); g.add(b);
    lc(g, 0.22 * s, 0.22 * s, 0.12 * s, 0xd4a017, x, y + 0.48 * s, z, 10); lc(g, 0.2 * s, 0.2 * s, 0.1 * s, 0xd4a017, x, y - 0.48 * s, z, 10);
    lb(g, 0.06 * s, 0.45 * s, 0.06 * s, 0xd4a017, x, y - 0.78 * s, z);
  }
  function stoneLantern(g, x, z) {   // đèn đá ven đường
    lb(g, 0.7, 0.25, 0.7, 0x9c958a, x, 0.12, z); lb(g, 0.28, 0.9, 0.28, 0xb8b2a6, x, 0.7, z); lb(g, 0.62, 0.5, 0.62, 0xb8b2a6, x, 1.4, z);
    lb(g, 0.4, 0.3, 0.64, new THREE.MeshBasicMaterial({ color: 0xffe08a }), x, 1.4, z); lb(g, 0.64, 0.3, 0.4, new THREE.MeshBasicMaterial({ color: 0xffe08a }), x, 1.4, z);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.42, 4), mat(0x8c857a)); cap.rotation.y = Math.PI / 4; cap.position.set(x, 1.86, z); g.add(cap);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), mat(0x8c857a)); k.position.set(x, 2.12, z); g.add(k);
  }
  function craneTurtle(g, x, z, ry) {   // hạc đồng đứng trên lưng rùa (biểu tượng trường học xưa: trường thọ, học rộng)
    const o = new THREE.Group(); o.position.set(x, 0, z); o.rotation.y = ry || 0; g.add(o); const BR = 0x5e4a2c, BR2 = 0x7a6238;
    lb(o, 1.6, 0.4, 1.9, 0x9c958a, 0, 0.2, 0);
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.8, 14, 10), mat(BR)); sh.scale.set(1, 0.42, 1.2); sh.position.y = 0.55; o.add(sh);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat(BR)); hd.scale.set(0.9, 0.8, 1.3); hd.position.set(0, 0.62, 1.05); o.add(hd);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), mat(BR2)); body.scale.set(0.8, 0.85, 1.3); body.position.set(0, 1.9, -0.05); o.add(body);
    [-0.15, 0.15].forEach(dx => lb(o, 0.05, 1.05, 0.05, BR2, dx, 1.2, 0));
    const neck = lc(o, 0.06, 0.09, 1.2, BR2, 0, 2.6, 0.32, 8); neck.rotation.x = 0.35;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat(BR2)); head.position.set(0, 3.2, 0.52); o.add(head);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.45, 6), mat(0xb08a3e)); beak.rotation.x = Math.PI / 2 + 0.25; beak.position.set(0, 3.15, 0.8); o.add(beak);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.6, 6), mat(BR2)); tail.rotation.x = -Math.PI / 2 - 0.5; tail.position.set(0, 1.85, -0.6); o.add(tail);
    return o;
  }
  return { roof, curl, lantern, stoneLantern, craneTurtle, tileMat };
})();

/* ĐẠI ĐIỆN – mặt tiền quay về +z (cửa), rộng 30 m, sâu 14 m, nền đá cao 0,8 m, hiên 8 cột son, mái 2 tầng cong */
EXTERIORS_EXTRA["scholarhall"] = function (g, P) {
  const W = 30, H = 5.4, OCH = 0xd9a441, RED = 0x9b1c1c, STONE = 0xb8b2a6, GOLD = 0xd4a017;
  lb(g, W + 3, 0.8, 17, STONE, 0, 0.4, 0);   // nền đá
  lb(g, W + 3.2, 0.1, 17.2, 0x8c857a, 0, 0.82, 0);
  [0, 1, 2].forEach(i => lb(g, 9 - i * 0.6, 0.27 * (i + 1), 0.7, 0x9c958a, 0, 0.135 * (i + 1), 10.15 - i * 0.65));   // 3 bậc tam cấp
  // thân điện: tường gạch chân đỏ + tường vàng đất, cửa sổ chấn song gỗ
  const wallTex = (len) => skin(len, H, 24, (x, w, h) => {
    x.fillStyle = "#d9a441"; x.fillRect(0, 0, w, h); x.fillStyle = "#c48d34"; for (let Y = 0.4; Y < h; Y += 0.5) x.fillRect(0, Y, w, 0.02);
    x.fillStyle = "#8f3a26"; x.fillRect(0, h - 1, w, 1); x.fillStyle = "#6f2a1a"; for (let X = 0; X < w; X += 0.5) x.fillRect(X, h - 1, 0.03, 1);
    for (let X = 2; X < w - 1.5; X += 4) { x.fillStyle = "#5a2a14"; x.fillRect(X - 0.9, 1.4, 1.8, 2.1); x.fillStyle = "#3a1a0c"; x.fillRect(X - 0.75, 1.55, 1.5, 1.8); x.fillStyle = "#c98a2e"; for (let i = 0; i < 7; i++) x.fillRect(X - 0.7 + i * 0.22, 1.55, 0.06, 1.8); }
  });
  lb(g, W - 1, H, 10, OCH, 0, 0.8 + H / 2, -2);
  face(g, wallTex(10), 10, H, (W - 1) / 2 + 0.02, 0.8 + H / 2, -2, Math.PI / 2); face(g, wallTex(10), 10, H, -(W - 1) / 2 - 0.02, 0.8 + H / 2, -2, -Math.PI / 2);
  face(g, wallTex(W - 1), W - 1, H, 0, 0.8 + H / 2, -7.02, Math.PI);
  // mặt tiền trong hiên: 5 bộ cửa bức bàn sơn son, khung chấn song vàng; cửa giữa mở ra ánh sáng vàng
  const front = skin(W - 1, H, 28, (x, w, h) => {
    x.fillStyle = "#7a1414"; x.fillRect(0, 0, w, h); x.fillStyle = "#5c0f0f"; x.fillRect(0, 0, w, 0.5); x.fillRect(0, h - 0.4, w, 0.4);
    const bay = (cx, bw, open) => {
      x.fillStyle = "#c98a2e"; x.fillRect(cx - bw / 2, 0.7, bw, h - 1.2); x.fillStyle = open ? "#ffd98a" : "#5c0f0f"; x.fillRect(cx - bw / 2 + 0.12, 0.82, bw - 0.24, h - 1.44);
      if (open) { const gr = x.createRadialGradient(cx, h - 1.4, 0.2, cx, h - 1.4, bw); gr.addColorStop(0, "#fff6d0"); gr.addColorStop(1, "rgba(255,190,80,0)"); x.fillStyle = gr; x.fillRect(cx - bw / 2 + 0.12, 0.82, bw - 0.24, h - 1.44); return; }
      for (let i = 1; i < 4; i++) { x.fillStyle = "#c98a2e"; x.fillRect(cx - bw / 2 + i * bw / 4 - 0.03, 0.82, 0.06, h - 1.44); }
      x.strokeStyle = "#e0b04a"; x.lineWidth = 0.035; for (let Y = 1; Y < 2.8; Y += 0.28) { x.beginPath(); x.moveTo(cx - bw / 2 + 0.12, Y); x.lineTo(cx + bw / 2 - 0.12, Y); x.stroke(); }
      for (let i = 0; i < 4; i++) { x.fillStyle = "#4a0c0c"; x.fillRect(cx - bw / 2 + 0.2 + i * bw / 4, 3.1, bw / 4 - 0.25, h - 3.8); }
    };
    bay(w / 2, 4.2, true); [-1, 1].forEach(s => { bay(w / 2 + s * 4.9, 4.2); bay(w / 2 + s * 9.5, 4.2); bay(w / 2 + s * 13.3, 2.6); });
  });
  face(g, front, W - 1, H, 0, 0.8 + H / 2, 3.02);
  // hiên: 8 cột son trên chân đá, xà ngang + diềm chạm vàng
  const colX = [-14.6, -11.2, -7, -2.6, 2.6, 7, 11.2, 14.6];
  colX.forEach(cx => { lc(g, 0.34, 0.36, H, RED, cx, 0.8 + H / 2, 6.6, 12); lb(g, 0.9, 0.3, 0.9, 0x9c958a, cx, 0.95, 6.6); });
  lb(g, W + 0.4, 0.55, 0.55, 0x6f1212, 0, 0.8 + H - 0.1, 6.6);
  const frieze = skin(W, 0.7, 40, (x, w, h) => { x.fillStyle = "#6f1212"; x.fillRect(0, 0, w, h); x.strokeStyle = "#e0b04a"; x.lineWidth = 0.05;
    for (let X = 0.4; X < w; X += 0.8) { x.beginPath(); x.arc(X, h / 2, 0.22, 0, 7); x.stroke(); x.beginPath(); x.moveTo(X + 0.22, h / 2); x.lineTo(X + 0.58, h / 2); x.stroke(); } x.fillStyle = "#d4a017"; x.fillRect(0, 0, w, 0.06); x.fillRect(0, h - 0.06, w, 0.06); });
  face(g, frieze, W, 0.7, 0, 0.8 + H - 0.65, 6.92);
  lb(g, W - 1, 0.12, 3.6, 0x4a1a12, 0, 0.8 + H - 0.2, 4.9);   // trần hiên
  // MÁI 2 TẦNG (chồng diêm): mái dưới phủ cả hiên, tầng trên có biển chữ
  VN.roof(g, W + 5, 19.5, 2.7, 0.95, 0x6e3326, 0, 0.8 + H, 0);
  lb(g, 19, 1.9, 7.4, 0x7a1414, 0, 0.8 + H + 2.4, 0);
  const band = skin(19, 1.9, 30, (x, w, h) => { x.fillStyle = "#7a1414"; x.fillRect(0, 0, w, h); x.fillStyle = "#c98a2e"; for (let X = 0.6; X < w; X += 1.2) { x.fillRect(X, 0.25, 0.8, h - 0.5); x.fillStyle = "#4a0c0c"; x.fillRect(X + 0.1, 0.35, 0.6, h - 0.7); x.fillStyle = "#c98a2e"; } });
  face(g, band, 19, 1.9, 0, 0.8 + H + 2.4, 3.72); face(g, band, 19, 1.9, 0, 0.8 + H + 2.4, -3.72, Math.PI);
  const plq = textPlate("THE GREAT MINDS", 6.4, 1.1, "#5c0f0f", "#ffd36b"); plq.position.set(0, 0.8 + H + 2.45, 3.84); g.add(plq);
  lb(g, 6.8, 1.35, 0.1, GOLD, 0, 0.8 + H + 2.45, 3.76);
  VN.roof(g, 24, 10.5, 2.9, 0.8, 0x6e3326, 0, 0.8 + H + 3.3, 0);
  // biểu tượng trên nóc: cuốn sách mở toả sáng giữa 2 đuôi nóc
  const bookY = 0.8 + H + 3.3 + 3.4;
  lc(g, 0.5, 0.7, 0.5, GOLD, 0, bookY - 0.25, 0, 10);   // đế
  [-1, 1].forEach(s => { const pg = lb(g, 1.6, 0.12, 1.2, new THREE.MeshBasicMaterial({ color: 0xfff3c4 }), s * 0.76, bookY + 0.3, 0); pg.rotation.z = s * 0.38; const cv = lb(g, 1.7, 0.06, 1.3, GOLD, s * 0.78, bookY + 0.22, 0); cv.rotation.z = s * 0.38; });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, "rgba(255,236,170,.95)"); gr.addColorStop(1, "rgba(255,200,90,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.setScalar(4.2); halo.position.set(0, bookY + 0.5, 0); g.add(halo);
  // đèn lồng đỏ dưới hiên + hạc đứng trên lưng rùa 2 bên tam cấp
  [-9.1, -4.8, 4.8, 9.1].forEach(lx => VN.lantern(g, lx, 0.8 + H - 1.2, 6.6, 0.9));
  VN.craneTurtle(g, -6.5, 11.6, 0); VN.craneTurtle(g, 6.5, 11.6, 0);
  return { solids: [[0, 0, 16.6, 8.6], [-6.5, 11.6, 0.9, 1], [6.5, 11.6, 0.9, 1]], door: [0, 11.9], map: [[0, 0, 33, 17]] };
};

/* KHUÔN VIÊN (toạ độ thế giới; trục giữa x = 0, cổng chính ở bắc z = 74, đại điện ở z = 131) */
function buildScholarsSite() {
  const g = new THREE.Group(); scene.add(g); g.name = "scholarsSite"; g.userData.bakeWhole = true;   // gộp cả cụm (bakeWorld)
  const OCH = 0xd9a441, RED = 0x9b1c1c, STONE = 0xb8b2a6, DST = 0x9c958a, ROOFC = 0x6e3326, GOLD = 0xd4a017, WH = 0xf6e3bf;
  const S = (x, z, hw, hd) => solid(x, z, hw, hd);
  // ---- nền: gạch Bát Tràng đỏ (đường, sân) ----
  const brick = (() => { const t = skin(2, 2, 48, (x) => { x.fillStyle = "#b5573e"; x.fillRect(0, 0, 2, 2); x.fillStyle = "#a44c35"; x.fillRect(0, 0, 1, 1); x.fillRect(1, 1, 1, 1); x.strokeStyle = "#8a3d2a"; x.lineWidth = 0.05; x.strokeRect(0, 0, 2, 2); x.strokeRect(0, 0, 1, 1); x.strokeRect(1, 1, 1, 1); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; return new THREE.MeshLambertMaterial({ map: t }); })();
  const pave = (w, d, x, z, m) => { const geo = new THREE.PlaneGeometry(w, d), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 2, uv.getY(i) * d / 2);
    const p = new THREE.Mesh(geo, m || brick); p.rotation.x = -Math.PI / 2; p.position.set(x, 0.014, z); p.userData.flat = true; g.add(p); ROADS.push({ x, z, w, d }); };
  const stoneM = (() => { const t = skin(2, 2, 40, (x) => { x.fillStyle = "#cfc7b6"; x.fillRect(0, 0, 2, 2); x.strokeStyle = "#b3aa97"; x.lineWidth = 0.04; x.strokeRect(0.02, 0.02, 0.96, 1.96); x.strokeRect(1.02, 0.02, 0.96, 0.96); x.strokeRect(1.02, 1.02, 0.96, 0.96); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; return new THREE.MeshLambertMaterial({ map: t }); })();
  pave(88, 7.5, 0, 69.75, stoneM);   // sân đá trước cổng (dọc đường vành đai)
  pave(5, 50, 0, 98);                // trục gạch đỏ: cổng → gác → quanh hồ → sân điện
  pave(36, 8, 0, 118.5);             // sân trước đại điện
  [-1, 1].forEach(s => { pave(3, 18, s * 8.6, 106); pave(9, 3, s * 5.5, 97.5); pave(9, 3, s * 5.5, 115); });   // lối quanh hồ
  [-1, 1].forEach(s => { pave(6, 80, s * 38, 105, stoneM); });   // 2 lối đá ngoài tường → cổng hoang dã
  pave(82, 6, 0, 146, stoneM);       // lối sau
  // ---- 4 trụ nghi môn (tứ trụ) ở sân trước ----
  [-11, -4.7, 4.7, 11].forEach(x => { const h = Math.abs(x) > 6 ? 6.2 : 7.4;
    lb(g, 1.3, 0.5, 1.3, DST, x, 0.25, 70.5); lb(g, 0.85, h, 0.85, WH, x, h / 2 + 0.5, 70.5); lb(g, 1.05, 0.25, 1.05, 0xd8cfb8, x, h - 0.6, 70.5); lb(g, 1.15, 0.6, 1.15, WH, x, h + 0.1, 70.5);
    lb(g, 1.3, 0.12, 1.3, ROOFC, x, h + 0.46, 70.5); const bud = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), mat(0xe8a0a8)); bud.scale.y = 1.4; bud.position.set(x, h + 1.05, 70.5); g.add(bud);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 8), mat(0xe8a0a8)); tip.position.set(x, h + 1.6, 70.5); g.add(tip); S(x, 70.5, 0.65, 0.65); });
  // ---- tường bao: vàng đất, chân đá, mũ ngói ----
  const wall = (x0, z0, x1, z1) => { const along = Math.abs(x1 - x0) > Math.abs(z1 - z0), L = along ? x1 - x0 : z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    lb(g, along ? L : 0.7, 2.5, along ? 0.7 : L, OCH, cx, 1.25, cz); lb(g, along ? L : 0.9, 0.5, along ? 0.9 : L, DST, cx, 0.25, cz);
    lb(g, along ? L + 0.2 : 1.3, 0.28, along ? 1.3 : L + 0.2, ROOFC, cx, 2.62, cz); lb(g, along ? L + 0.2 : 0.3, 0.22, along ? 0.3 : L + 0.2, 0x4a2a1e, cx, 2.86, cz);
    S(cx, cz, along ? L / 2 : 0.5, along ? 0.5 : L / 2); };
  wall(-32, 74, -10.2, 74); wall(10.2, 74, 32, 74); wall(-32, 74, -32, 141); wall(32, 74, 32, 141); wall(-32, 141, 32, 141);
  // ---- CỔNG TAM QUAN: 3 cửa vòm đi qua được, cửa giữa cao có gác + mái 2 tầng ----
  const GZ = 74;
  const arch = (x, wo, ho, wTot, hTot) => {   // khối cổng có lỗ vòm: 2 trụ + lanh tô + tấm vòm có lỗ (ảnh trong suốt)
    const pier = (wTot - wo) / 2;
    [-1, 1].forEach(s => { lb(g, pier, hTot, 3.4, OCH, x + s * (wo / 2 + pier / 2), hTot / 2, GZ); lb(g, pier + 0.1, 0.6, 3.6, DST, x + s * (wo / 2 + pier / 2), 0.3, GZ); S(x + s * (wo / 2 + pier / 2), GZ, pier / 2, 1.7); });
    lb(g, wo, hTot - ho, 3.4, OCH, x, ho + (hTot - ho) / 2, GZ);
    const tex = skin(wo, wo / 2, 64, (c, w, h) => { c.fillStyle = "#d9a441"; c.fillRect(0, 0, w, h); c.globalCompositeOperation = "destination-out"; c.beginPath(); c.arc(w / 2, h, w / 2 - 0.02, Math.PI, 0); c.fill(); c.globalCompositeOperation = "source-over"; c.strokeStyle = "#8f3a26"; c.lineWidth = 0.16; c.beginPath(); c.arc(w / 2, h, w / 2 - 0.1, Math.PI, 0); c.stroke(); });
    [1.71, -1.71].forEach(dz => { const m = new THREE.Mesh(new THREE.PlaneGeometry(wo, wo / 2), new THREE.MeshLambertMaterial({ map: tex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide })); m.position.set(x, ho - wo / 4, GZ + dz); g.add(m); });
    const under = new THREE.Mesh(new THREE.CylinderGeometry(wo / 2, wo / 2, 3.4, 16, 1, true, -Math.PI / 2, Math.PI), mat(0xc48d34, { side: THREE.DoubleSide })); under.rotation.x = -Math.PI / 2; under.position.set(x, ho - wo / 2, GZ); g.add(under);
  };
  arch(0, 3.6, 4.4, 7.6, 6.2); [-1, 1].forEach(s => arch(s * 7.1, 2.4, 3.2, 5.6, 4.2));
  VN.roof(g, 9.4, 5.6, 1.4, 0.6, ROOFC, 0, 6.2, GZ);   // mái tầng dưới cửa giữa
  lb(g, 5.2, 2.2, 3, 0x7a1414, 0, 7.9, GZ); [-2.4, -0.8, 0.8, 2.4].forEach(x => lc(g, 0.14, 0.14, 2.2, RED, x, 7.9, GZ + 1.52, 8));
  VN.roof(g, 8.2, 5.2, 1.9, 0.7, ROOFC, 0, 9, GZ);   // gác trên cửa giữa
  [-1, 1].forEach(s => VN.roof(g, 7.4, 5.2, 1.3, 0.5, ROOFC, s * 7.1, 4.2, GZ));
  const gp = textPlate("HALL OF SCHOLARS", 5.6, 0.95, "#5c0f0f", "#ffd36b"); gp.position.set(0, 5.3, GZ - 1.76); gp.rotation.y = Math.PI; g.add(gp);
  lb(g, 6, 1.15, 0.1, GOLD, 0, 5.3, GZ - 1.72);
  const gp2 = textPlate("HALL OF SCHOLARS", 5.6, 0.95, "#5c0f0f", "#ffd36b"); gp2.position.set(0, 5.3, GZ + 1.76); g.add(gp2);
  [-3.4, 3.4].forEach(x => VN.lantern(g, x, 4.6, GZ - 2, 0.9));
  // ---- SÂN 1: đèn đá dọc đường, cây hoa đào + cây xanh, bồn hoa ----
  for (let z = 78.5; z <= 87; z += 4) [-1, 1].forEach(s => { VN.stoneLantern(g, s * 3.6, z); S(s * 3.6, z, 0.35, 0.35); });
  const tr = (k, x, z, sc) => { if (typeof NATURE !== "undefined") { NATURE.place(k, x, z, sc); S(x, z, 0.35, 0.35); } else tree(x, z); };
  [[-10, 80], [10, 80], [-16, 86], [16, 86], [-24, 79], [24, 79], [-27, 90], [27, 90], [-12, 92], [12, 92]].forEach(([x, z], i) => tr(i % 3 ? "cblossom" : "city", x, z, 0.95 + (i % 2) * 0.15));
  [[-28, 100], [28, 100], [-28, 120], [28, 120], [-28, 134], [28, 134], [-20, 137.5], [20, 137.5]].forEach(([x, z], i) => tr(i % 2 ? "city" : "cblossom", x, z, 1.05));
  for (let z = 70; z <= 140; z += 9) [-1, 1].forEach(s => tr(z % 2 ? "cblossom" : "city", s * 42.5, z, 0.9));   // hàng cây ngoài 2 lối đá
  [-1, 1].forEach(s => { flat(9, 2.2, 0x5fae4e, s * 16, 95.5, 0.02); if (typeof NATURE !== "undefined") for (let x = -3.5; x <= 3.5; x += 1.75) { NATURE.place("cbush", s * 16 + x, 95.5, 0.9); NATURE.place("cflower", s * 16 + x + 0.8, 95.5, 1); } S(s * 16, 95.5, 4.5, 1.1); });
  // ---- GÁC KHUÊ VĂN: 4 trụ gạch trắng, tầng gác gỗ son có 4 cửa sổ tròn hình mặt trời, mái 2 tầng ----
  const KZ = 94;
  [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]].forEach(([dx, dz]) => { lb(g, 1.3, 4, 1.3, WH, dx, 2, KZ + dz); lb(g, 1.5, 0.3, 1.5, DST, dx, 0.15, KZ + dz); S(dx, KZ + dz, 0.65, 0.65); });
  lb(g, 6.6, 0.4, 6.6, 0xd8cfb8, 0, 4.2, KZ);
  VN.roof(g, 8.6, 8.6, 0.9, 0.45, ROOFC, 0, 4.1, KZ);
  const sunWin = skin(4.4, 2.6, 48, (x, w, h) => { x.fillStyle = "#8f1818"; x.fillRect(0, 0, w, h); x.fillStyle = "#c98a2e"; x.fillRect(0, 0, w, 0.12); x.fillRect(0, h - 0.12, w, 0.12);
    x.fillStyle = "#f3e6c4"; x.beginPath(); x.arc(w / 2, h / 2, 0.95, 0, 7); x.fill(); x.strokeStyle = "#8f1818"; x.lineWidth = 0.07;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) { x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * 0.22, h / 2 + Math.sin(a) * 0.22); x.lineTo(w / 2 + Math.cos(a) * 0.95, h / 2 + Math.sin(a) * 0.95); x.stroke(); }
    x.beginPath(); x.arc(w / 2, h / 2, 0.22, 0, 7); x.stroke(); x.strokeStyle = "#d4a017"; x.lineWidth = 0.1; x.beginPath(); x.arc(w / 2, h / 2, 1.0, 0, 7); x.stroke(); });
  lb(g, 4.4, 2.6, 4.4, 0x8f1818, 0, 5.5 + 0.1, KZ);
  [[0, 2.22, 0], [0, -2.22, Math.PI], [2.22, 0, Math.PI / 2], [-2.22, 0, -Math.PI / 2]].forEach(([dx, dz, ry]) => face(g, sunWin, 4.4, 2.6, dx, 5.6, KZ + dz, ry));
  [[0, 3.1, 6.2, 0.1], [0, -3.1, 6.2, 0.1], [3.1, 0, 0.1, 6.2], [-3.1, 0, 0.1, 6.2]].forEach(([dx, dz, w, d]) => lb(g, w, 0.5, d, 0x6f1212, dx, 4.65, KZ + dz));   // lan can gác
  VN.roof(g, 6.8, 6.8, 2.1, 0.55, ROOFC, 0, 6.9, KZ);
  // ---- HỒ VUÔNG (giếng Thiên Quang): bờ đá, nước, lá sen + hoa sen ----
  const PZ = 106, PH = 6.2;
  const water = new THREE.Mesh(new THREE.PlaneGeometry(PH * 2, PH * 2), new THREE.MeshLambertMaterial({ color: 0x3f8fb5, emissive: 0x0a2233 })); water.rotation.x = -Math.PI / 2; water.position.set(0, 0.12, PZ); water.userData.flat = true; g.add(water);
  [[0, -PH - 0.35, PH * 2 + 1.4, 0.7], [0, PH + 0.35, PH * 2 + 1.4, 0.7], [-PH - 0.35, 0, 0.7, PH * 2], [PH + 0.35, 0, 0.7, PH * 2]].forEach(([dx, dz, w, d]) => { lb(g, w, 0.55, d, 0xcfc7b6, dx, 0.27, PZ + dz); S(dx, PZ + dz, w / 2, d / 2); });
  S(0, PZ, PH, PH);
  const dum = new THREE.Object3D(), pads = [], flowers = [];
  for (let i = 0; i < 22; i++) { const a = i * 2.39, r = 1.4 + (i * 0.37 % 1) * 4.2; pads.push([Math.cos(a) * r, Math.sin(a) * r, 0.45 + (i % 3) * 0.15]); if (i % 3 === 0) flowers.push([Math.cos(a) * r + 0.2, Math.sin(a) * r]); }
  const padM = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 12, 0.3, Math.PI * 2 - 0.6), mat(0x3f8f3a, { side: THREE.DoubleSide }), pads.length);
  pads.forEach(([x, z, s], i) => { dum.position.set(x, 0.16, PZ + z); dum.rotation.set(-Math.PI / 2, 0, i); dum.scale.setScalar(s); dum.updateMatrix(); padM.setMatrixAt(i, dum.matrix); }); g.add(padM);
  const flM = new THREE.InstancedMesh(new THREE.ConeGeometry(0.22, 0.42, 7), mat(0xf2a7c3), flowers.length);
  flowers.forEach(([x, z], i) => { dum.position.set(x, 0.38, PZ + z); dum.rotation.set(Math.PI, 0, 0); dum.scale.setScalar(1); dum.updateMatrix(); flM.setMatrixAt(i, dum.matrix); }); g.add(flM);
  // ---- 36 BIA TRI THỨC trên lưng rùa đá, 4 dãy × 9, có mái che (nhà bia) ----
  const stele = skin(1, 1.6, 64, (x, w, h) => { x.fillStyle = "#a39c8f"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8b2a6"; x.fillRect(0.06, 0.06, w - 0.12, h - 0.12);
    x.strokeStyle = "#8c857a"; x.lineWidth = 0.03; x.beginPath(); x.arc(w / 2, 0.28, 0.18, 0, 7); x.stroke(); x.strokeRect(0.14, 0.55, w - 0.28, h - 0.7);
    x.fillStyle = "#958e81"; for (let c = 0; c < 5; c++) for (let r = 0; r < 9; r++) x.fillRect(0.22 + c * 0.12, 0.62 + r * 0.095, 0.07, 0.05); });
  const steleMat = new THREE.MeshLambertMaterial({ map: stele });
  const SL = [], TU = [];
  [-21, -15, 15, 21].forEach(x => { for (let i = 0; i < 9; i++) SL.push([x, 98.5 + i * 2.25, x < 0 ? Math.PI / 2 : -Math.PI / 2]); });
  const slab = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1.6, 0.18), steleMat, SL.length), shell = new THREE.InstancedMesh(new THREE.SphereGeometry(0.62, 10, 8), mat(0x8c857a), SL.length),
    head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 8, 6), mat(0x8c857a), SL.length), cap = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.5, 0.18, 12, 1, false, 0, Math.PI), mat(0x9c958a), SL.length);
  SL.forEach(([x, z, ry], i) => {
    dum.rotation.set(0, ry, 0); dum.scale.set(1, 1, 1); dum.position.set(x, 1.5, z); dum.updateMatrix(); slab.setMatrixAt(i, dum.matrix);
    dum.position.set(x, 0.32, z); dum.scale.set(1.05, 0.5, 1.25); dum.rotation.set(0, ry + Math.PI / 2, 0); dum.updateMatrix(); shell.setMatrixAt(i, dum.matrix);
    dum.scale.set(1, 0.9, 1.3); dum.position.set(x + Math.sin(ry) * 0.85, 0.36, z + Math.cos(ry) * 0.85); dum.updateMatrix(); head.setMatrixAt(i, dum.matrix);
    dum.scale.set(1, 1, 1); dum.position.set(x, 2.3, z); dum.rotation.set(Math.PI / 2, ry, 0); dum.updateMatrix(); cap.setMatrixAt(i, dum.matrix);
    S(x, z, 0.6, 0.55); });
  [slab, shell, head, cap].forEach(m => g.add(m));
  [-21, -15, 15, 21].forEach(x => { [97.2, 117.8].forEach(z => [-1, 1].forEach(s => lc(g, 0.13, 0.13, 3.3, RED, x + s * 1.05, 1.65, z, 8)));
    VN.roof(g, 21.6, 3.4, 0.9, 0.4, ROOFC, x, 3.3, 107.5, Math.PI / 2); });
  // ---- cột sáng vàng trên nóc đại điện (tia gọi hồn từ Babel Tower) + đom đóm chữ cái quanh hồ ----
  const beamTex = skin(1, 8, 32, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,196,64,0)"); gr.addColorStop(0.4, "rgba(255,196,64,.28)"); gr.addColorStop(1, "rgba(255,214,110,.6)"); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.fillStyle = "rgba(255,230,160,.25)"; for (let i = 0; i < 10; i++) x.fillRect((i * 0.37) % 1, (i * 0.83) % h, 0.05, 1.2); });
  beamTex.wrapS = beamTex.wrapT = THREE.RepeatWrapping;
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.9, 60, 20, 1, true), new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  beam.position.set(0, 46, 131); beam.userData.flat = true; scene.add(beam); ySpin.push(beam);
  const fl = [];
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((ch, i) => { if (i % 2) return; const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
    const gr = x.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, "rgba(255,240,170,.9)"); gr.addColorStop(1, "rgba(255,220,120,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    x.fillStyle = "#fff8dc"; x.font = "bold 30px Georgia, serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ch, 32, 34);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.setScalar(0.7);
    sp.userData = { a: i * 0.48, r: 3 + (i % 5) * 0.8, y: 0.9 + (i % 4) * 0.5, sp: 0.15 + (i % 3) * 0.06 }; g.add(sp); fl.push(sp); });
  SCHOLARS_SITE.fireflies = fl; SCHOLARS_SITE.pondZ = PZ;
  [-1, 1].forEach(s => sign("Bamboo Hills ↓", s * 38, 67.5, 3.2));   // 2 lối đá ngoài tường dẫn ra cổng hoang dã phía nam
}
const SCHOLARS_SITE = { fireflies: [], pondZ: 106,
  tick(dt, t) { if (typeof SCHOLAR_HALL !== "undefined") SCHOLAR_HALL.tick(dt, t);   if (typeof ARCHIVE_FX !== "undefined") ARCHIVE_FX.tick(dt, t);   if (typeof ARCHIVE_HALL !== "undefined") ARCHIVE_HALL.tick(dt, t);   // trong đền: sách bay, chữ cái, cập nhật tượng (parts/interiors/scholars.js)
    if (room || !this.fireflies.length || Math.abs(player.position.z - this.pondZ) > 70) return;   // chỉ chạy khi ở gần
    this.fireflies.forEach(sp => { const u = sp.userData, a = u.a + t * u.sp; sp.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 1.3 + u.a) * 0.35, this.pondZ + Math.sin(a) * u.r); sp.material.opacity = 0.55 + Math.sin(t * 2 + u.a * 3) * 0.35; }); } };
