/* EnglishVerse – ngoại thất GRAND ARCHIVE (nhà của The Knowledge Collector, 30/11). Mỗi nơi 1 file (xem docs/TEAM.md).
   Ô đất cũ "Verse Hotel" bên đông quảng trường (CITY id "archive", cửa quay về phía tây nhìn ra quảng trường).
   Kho lưu trữ cổ bằng đá sa thạch: thân 30 × 16 m cao 11 m, cửa sổ vòm nhọn sáng ấm (thấy kệ sách bên trong), mái đá đen dốc,
   THÁP GIỮA cao 19 m: cổng vòm lớn, cửa sổ tròn hoa hồng, mái chóp đồng xanh, trên đỉnh QUẢ CẦU THIÊN VĂN xoay chậm.
   Dấu vết OBLIVIA (tướng xoá tri thức): một mảng mặt tiền bị "tẩy trắng" (vệt trắng vỡ vụn như điểm ảnh), dòng chữ trên diềm mất chữ,
   mảnh giấy trắng bay lơ lửng → người chơi nhìn là hiểu cốt truyện. Bảng "Human knowledge restored" cạnh cửa (theo tiến độ người chơi). */
EXTERIORS_EXTRA["archive"] = function (g, P) {
  const W = 30, D = 16, H = 11, SAND = 0xd8c39a, DARK = 0x3d4f5c, CU = 0x5f9e8f, GOLD = 0xc9a227, ppm = 22;
  const glow = "#ffd98a";
  // ---- THÂN NHÀ ----
  lb(g, W, H, D, SAND, 0, H / 2, 0);
  const stone = (x, w, h) => { x.fillStyle = "#d8c39a"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(120,90,50,.18)"; for (let Y = 0.55; Y < h; Y += 0.55) x.fillRect(0, Y, w, 0.03);
    for (let Y = 0, r = 0; Y < h; Y += 0.55, r++) for (let X = (r % 2) * 0.6; X < w; X += 1.2) x.fillRect(X, Y, 0.03, 0.55); };
  const shelvesIn = (x, X, Y, w, h) => {   // nhìn qua cửa sổ: kệ sách + đèn vàng
    const gr = x.createLinearGradient(0, Y, 0, Y + h); gr.addColorStop(0, "#6b3d1c"); gr.addColorStop(1, "#ffcf7a"); x.fillStyle = gr; x.fillRect(X, Y, w, h);
    const cols = ["#8b2e2e", "#2f5d3a", "#a0782c", "#3b4f7a", "#f4efe2"]; for (let r = 0; r < 4; r++) for (let k = 0, bx = X + 0.1; bx < X + w - 0.15; k++) { const bw = 0.12 + (k * 7 % 4) * 0.03; x.fillStyle = cols[(k * 3 + r) % cols.length]; x.fillRect(bx, Y + h * 0.3 + r * h * 0.17, bw, h * 0.13); bx += bw + 0.03; }
  };
  const gothic = (x, X, Y, w, h, inside) => {   // cửa sổ vòm nhọn
    const pth = () => { x.beginPath(); x.moveTo(X, Y + h); x.lineTo(X, Y + w * 0.6); x.quadraticCurveTo(X, Y, X + w / 2, Y - w * 0.15); x.quadraticCurveTo(X + w, Y, X + w, Y + w * 0.6); x.lineTo(X + w, Y + h); x.closePath(); };
    x.fillStyle = "#b39b6e"; x.save(); x.translate(X + w / 2, Y + h / 2); x.scale(1.14, 1.06); x.translate(-X - w / 2, -Y - h / 2); pth(); x.fill(); x.restore();
    x.save(); pth(); x.clip(); inside ? inside(x, X, Y - w * 0.2, w, h + w * 0.2) : (x.fillStyle = glow, x.fillRect(X, Y - 1, w, h + 1)); x.restore();
    x.strokeStyle = "#5a4630"; x.lineWidth = 0.07; x.beginPath(); x.moveTo(X + w / 2, Y); x.lineTo(X + w / 2, Y + h); x.moveTo(X, Y + h * 0.45); x.lineTo(X + w, Y + h * 0.45); x.stroke();
  };
  const facade = skin(W, H, ppm, (x, w, h) => {
    stone(x, w, h); x.fillStyle = "#a8916a"; x.fillRect(0, h - 1.3, w, 1.3); x.fillStyle = "#8f7a55"; for (let X = 0; X < w; X += 1.1) x.fillRect(X, h - 1.3, 0.05, 1.3);   // chân tường đá thô
    x.fillStyle = "#b39b6e"; x.fillRect(0, 0, w, 0.7); x.fillRect(0, 2.25, w, 0.2);   // diềm mái + diềm chữ
    // diềm chữ bị Oblivia xoá mất vài chữ
    const words = "KNOWLEDGE  ·  SCIENCE  ·  MEMORY  ·  WISDOM"; x.font = "bold 0.62px Georgia, serif"; x.textAlign = "left"; x.textBaseline = "middle";
    let cx0 = (w - x.measureText(words).width) / 2; words.split("").forEach((ch, i) => { const cw = x.measureText(ch).width; if ([5, 13, 17, 29, 39].includes(i)) { x.fillStyle = "#fbfaf6"; x.fillRect(cx0 - 0.03, 1.15, cw + 0.06, 0.75); } else { x.fillStyle = "#5a4630"; x.fillText(ch, cx0, 1.55); } cx0 += cw; });
    for (let X = 1.1; X < w - 1; X += 2.9) { if (Math.abs(X + 1 - w / 2) < 4.6) continue; gothic(x, X, 3.3, 1.9, 5.6, shelvesIn); }
    // mảng bị "tẩy trắng": khối trắng + rìa vỡ như điểm ảnh
    x.fillStyle = "#fbfaf6"; x.beginPath(); x.moveTo(w - 7.2, 2.6); x.lineTo(w - 3.4, 2.4); x.lineTo(w - 2.6, 5.6); x.lineTo(w - 4.1, 8.6); x.lineTo(w - 6.6, 7.9); x.lineTo(w - 7.8, 5.1); x.fill();
    for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 2.4 + (i * 0.73 % 1) * 1.6, s = 0.12 + (i % 4) * 0.06; x.fillStyle = i % 3 ? "#fbfaf6" : "#e9e4d6"; x.fillRect(w - 5.2 + Math.cos(a) * r, 5.4 + Math.sin(a) * r * 1.1, s, s); }
  });
  face(g, facade, W, H, 0, H / 2, D / 2 + 0.02);
  const side = skin(D, H, ppm, (x, w, h) => { stone(x, w, h); x.fillStyle = "#a8916a"; x.fillRect(0, h - 1.3, w, 1.3); x.fillStyle = "#b39b6e"; x.fillRect(0, 0, w, 0.7); for (let X = 1.4; X < w - 1; X += 3.2) gothic(x, X, 3.3, 1.9, 5.6, shelvesIn); });
  face(g, side, D, H, W / 2 + 0.02, H / 2, 0, Math.PI / 2); face(g, side, D, H, -W / 2 - 0.02, H / 2, 0, -Math.PI / 2);
  const back = skin(W, H, 12, (x, w, h) => { stone(x, w, h); x.fillStyle = "#a8916a"; x.fillRect(0, h - 1.3, w, 1.3); for (let X = 1.6; X < w - 1; X += 3.4) gothic(x, X, 3.3, 1.9, 5.6); });
  face(g, back, W, H, 0, H / 2, -D / 2 - 0.02, Math.PI);
  lb(g, W + 0.6, 0.5, D + 0.6, 0xb39b6e, 0, H + 0.1, 0);   // gờ mái
  hipRoof(g, W + 0.4, D + 0.4, 4.6, DARK, 0, H + 0.35, 0);
  [-11, -5.5, 5.5, 11].forEach(x => { lb(g, 1.2, 2.2, 1.6, SAND, x, H + 1.9, D / 2 - 0.6); const t = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.4, 4), mat(DARK)); t.rotation.y = Math.PI / 4; t.position.set(x, H + 3.7, D / 2 - 0.6); g.add(t); });   // cửa sổ mái
  // ---- THÁP GIỮA ----
  const TW = 9, TH = 19, TZ = D / 2 + 0.8;
  lb(g, TW, TH, 3.6, SAND, 0, TH / 2, TZ - 1.8);
  const tower = skin(TW, TH, ppm, (x, w, h) => { stone(x, w, h); x.fillStyle = "#a8916a"; x.fillRect(0, h - 1.3, w, 1.3);
    x.fillStyle = "#b39b6e"; x.fillRect(0, 0, w, 0.5); x.fillRect(0, 7.2, w, 0.3); x.fillRect(0.3, 0, 0.5, h); x.fillRect(w - 0.8, 0, 0.5, h);
    // cửa sổ hoa hồng
    const rx = w / 2, ry = 4.1; x.fillStyle = "#b39b6e"; x.beginPath(); x.arc(rx, ry, 2.5, 0, 7); x.fill(); const gr = x.createRadialGradient(rx, ry, 0.2, rx, ry, 2.2); gr.addColorStop(0, "#fff3c4"); gr.addColorStop(0.6, "#ffc85a"); gr.addColorStop(1, "#c9772b");
    x.fillStyle = gr; x.beginPath(); x.arc(rx, ry, 2.2, 0, 7); x.fill(); x.strokeStyle = "#5a4630"; x.lineWidth = 0.1; for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) { x.beginPath(); x.moveTo(rx, ry); x.lineTo(rx + Math.cos(a) * 2.2, ry + Math.sin(a) * 2.2); x.stroke(); }
    [0.7, 1.45].forEach(r => { x.beginPath(); x.arc(rx, ry, r, 0, 7); x.stroke(); }); x.fillStyle = "#5a4630"; x.font = "bold 0.9px Georgia"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("A", rx, ry + 0.05);
    // cổng vòm nhọn lớn + cánh cửa gỗ
    const pX = w / 2 - 2.1, pY = h - 7.6, pw = 4.2, ph = 7.6; x.fillStyle = "#a8916a"; x.beginPath(); x.moveTo(pX - 0.5, pY + ph); x.lineTo(pX - 0.5, pY + 2); x.quadraticCurveTo(pX - 0.5, pY - 1, w / 2, pY - 1.6); x.quadraticCurveTo(pX + pw + 0.5, pY - 1, pX + pw + 0.5, pY + 2); x.lineTo(pX + pw + 0.5, pY + ph); x.fill();
    x.fillStyle = "#3a2414"; x.beginPath(); x.moveTo(pX, pY + ph); x.lineTo(pX, pY + 2.2); x.quadraticCurveTo(pX, pY - 0.2, w / 2, pY - 0.7); x.quadraticCurveTo(pX + pw, pY - 0.2, pX + pw, pY + 2.2); x.lineTo(pX + pw, pY + ph); x.fill();
    const dg = x.createLinearGradient(0, pY + 2, 0, pY + ph); dg.addColorStop(0, "#5a3a1e"); dg.addColorStop(1, "#ffcf7a"); x.fillStyle = dg; x.fillRect(pX + 1.3, pY + 2.6, pw - 2.6, ph - 2.6);   // cửa mở hé, ánh sáng trong nhà
    x.strokeStyle = "#c9a227"; x.lineWidth = 0.08; [pX + 0.25, pX + pw - 1.25].forEach(X => { for (let Y = pY + 1.4; Y < pY + ph; Y += 1.2) { x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 1, Y); x.stroke(); } });
  });
  face(g, tower, TW, TH, 0, TH / 2, TZ + 0.02);
  const tside = skin(3.6, TH, ppm, (x, w, h) => { stone(x, w, h); x.fillStyle = "#a8916a"; x.fillRect(0, h - 1.3, w, 1.3); gothic(x, 0.9, 3, 1.8, 4); });
  face(g, tside, 3.6, TH, TW / 2 + 0.02, TH / 2, TZ - 1.8, Math.PI / 2); face(g, tside, 3.6, TH, -TW / 2 - 0.02, TH / 2, TZ - 1.8, -Math.PI / 2);
  lb(g, TW + 0.8, 0.6, 4.4, 0xb39b6e, 0, TH + 0.3, TZ - 1.8);
  [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sz]) => { const p = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.2, 4), mat(CU)); p.position.set(sx * (TW / 2 - 0.2), TH + 1.6, TZ - 1.8 + sz * 1.9); p.rotation.y = Math.PI / 4; g.add(p); });   // 4 chóp nhỏ góc tháp
  const spire = new THREE.Mesh(new THREE.ConeGeometry(4.2, 7, 4), mat(CU)); spire.rotation.y = Math.PI / 4; spire.position.set(0, TH + 4.1, TZ - 1.8); spire.scale.z = 0.62; g.add(spire);
  lc(g, 0.08, 0.08, 1.6, GOLD, 0, TH + 8.2, TZ - 1.8, 6);
  // quả cầu thiên văn xoay trên đỉnh (vòng đồng nghiêng 23° như trục Trái Đất)
  const tilt = new THREE.Group(); tilt.position.set(0, TH + 10, TZ - 1.8); tilt.rotation.x = -Math.PI / 2 + 0.4; g.add(tilt);
  const orb = new THREE.Group(); tilt.add(orb); ARCHIVE_FX.orb = orb;
  [[0, 0], [Math.PI / 2, 0], [0.9, 0.5]].forEach(([rx, ry]) => { const r = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.07, 6, 32), mat(GOLD)); r.rotation.set(rx, ry, 0); orb.add(r); });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), new THREE.MeshBasicMaterial({ color: 0x8fd3ff })); orb.add(core);
  orb.traverse(o => o.userData.flag = true);   // không gộp khối (để xoay được), camera bỏ qua
  // ---- BẬC THỀM, TRỤ SÁCH ĐÁ + ĐÈN, BĂNG RÔN, BIỂN TÊN ----
  [0, 1, 2].forEach(i => lb(g, 7 - i * 0.5, 0.2 * (i + 1), 0.8, 0xb39b6e, 0, 0.1 * (i + 1), TZ + 1.6 - i * 0.7));
  const plate = textPlate("GRAND ARCHIVE", 6.2, 1.1, "#2f3d33", "#f0d48a"); plate.position.set(0, 9.2, TZ + 0.06); g.add(plate);
  lb(g, 6.6, 1.4, 0.1, GOLD, 0, 9.2, TZ + 0.0);
  [-1, 1].forEach(s => {   // chồng sách đá khổng lồ + đèn lồng trên đỉnh
    const bx = s * 5.6, bz = TZ + 1.2; [[2.2, 0.7, 1.6, 0x7a4b2a, 0.35, 0], [2, 0.6, 1.5, 0x2f5d3a, 1.0, 0.15], [1.9, 0.55, 1.4, 0x8b2e2e, 1.57, -0.1], [1.7, 0.5, 1.3, 0x3b4f7a, 2.1, 0.12]].forEach(([w, h, d, c, y, r]) => { const b = lb(g, w, h, d, c, bx, y, bz); b.rotation.y = r; lb(g, w - 0.1, h - 0.12, d + 0.02, 0xf4efe2, bx + 0.05, y, bz).rotation.y = r; });
    lc(g, 0.06, 0.06, 1.3, 0x2a2a2a, bx, 3, bz, 6); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffe08a })); lamp.position.set(bx, 3.8, bz); g.add(lamp);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.4, 6), mat(0x2a2a2a)); cap.position.set(bx, 4.15, bz); g.add(cap);
    const ban = ARCHIVE_FX.ban || (ARCHIVE_FX.ban = skin(1.6, 4.4, 40, (x, w, h) => { x.fillStyle = "#2f5d3a"; x.fillRect(0, 0, w, h - 0.5); x.beginPath(); x.moveTo(0, h - 0.5); x.lineTo(w / 2, h); x.lineTo(w, h - 0.5); x.fill(); x.strokeStyle = "#c9a227"; x.lineWidth = 0.07; x.strokeRect(0.1, 0.1, w - 0.2, h - 0.75);
      x.fillStyle = "#f0d48a"; x.beginPath(); x.moveTo(w / 2, 1.6); x.lineTo(w / 2 - 0.5, 1.3); x.lineTo(w / 2 - 0.5, 2.2); x.lineTo(w / 2, 2.5); x.lineTo(w / 2 + 0.5, 2.2); x.lineTo(w / 2 + 0.5, 1.3); x.closePath(); x.fill(); x.strokeStyle = "#2f5d3a"; x.beginPath(); x.moveTo(w / 2, 1.6); x.lineTo(w / 2, 2.5); x.stroke(); }));
    const bm = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 4.4), ARCHIVE_FX.banM || (ARCHIVE_FX.banM = new THREE.MeshLambertMaterial({ map: ban, transparent: true }))); bm.position.set(s * 6.6, 6.6, D / 2 + 0.06); g.add(bm);
  });
  // bảng tiến độ khôi phục tri thức (theo tiến độ người chơi lúc tải game)
  let pct = 0; try { if (typeof SCHOLAR_HALL !== "undefined") { const L = SCHOLAR_HALL.list(), Ld = (save.combat && save.combat.learned) || {}; pct = Math.round(100 * L.filter(o => o.skills.some(id => Ld[id])).length / Math.max(1, L.length)); } } catch (e) {}
  const board = skin(2.6, 1.6, 80, (x, w, h) => { x.fillStyle = "#3a2414"; x.fillRect(0, 0, w, h); x.fillStyle = "#f4ead2"; x.fillRect(0.1, 0.1, w - 0.2, h - 0.2);
    x.fillStyle = "#3a2414"; x.textAlign = "center"; x.font = "bold 0.2px Georgia, serif"; x.fillText("HUMAN KNOWLEDGE", w / 2, 0.42); x.fillText("RESTORED", w / 2, 0.66);
    x.fillStyle = "#d8cfb8"; x.fillRect(0.3, 0.85, w - 0.6, 0.26); x.fillStyle = "#2f9e44"; x.fillRect(0.3, 0.85, (w - 0.6) * pct / 100, 0.26); x.fillStyle = "#3a2414"; x.font = "bold 0.24px system-ui"; x.fillText(pct + "%", w / 2, 1.42); });
  const bd = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.6), new THREE.MeshLambertMaterial({ map: board })); bd.position.set(-8.6, 1.9, D / 2 + 0.75); g.add(bd);
  lb(g, 0.12, 1.2, 0.12, 0x3a2414, -9.6, 0.6, D / 2 + 0.7); lb(g, 0.12, 1.2, 0.12, 0x3a2414, -7.6, 0.6, D / 2 + 0.7);
  // mảnh giấy trắng bị xoá bay lơ lửng quanh mảng tường bị tẩy (hình phẳng: không gộp, camera bỏ qua)
  const pc = document.createElement("canvas"); pc.width = 32; pc.height = 40; { const x = pc.getContext("2d"); x.fillStyle = "#fbfaf6"; x.fillRect(2, 2, 28, 36); x.fillStyle = "#d9d3c2"; for (let i = 0; i < 5; i++) x.fillRect(6, 8 + i * 5, 18 - (i % 2) * 6, 1.5); }
  const ptex = new THREE.CanvasTexture(pc); ARCHIVE_FX.papers = [];
  const pmat = new THREE.SpriteMaterial({ map: ptex, transparent: true });
  for (let i = 0; i < 4; i++) { const sp = new THREE.Sprite(pmat); sp.scale.set(0.42, 0.52, 1); sp.userData = { x: 8.4 + (i % 3) * 1.7, y: 3.4 + (i % 4) * 1.5, z: D / 2 + 0.6 + (i % 2) * 0.9, ph: i * 0.9 }; sp.position.set(sp.userData.x, sp.userData.y, sp.userData.z); g.add(sp); ARCHIVE_FX.papers.push(sp); }
  ARCHIVE_FX.P = P;
  return { solids: [[0, 0, W / 2, D / 2], [0, TZ - 1.8, TW / 2, 2.2], [-5.6, TZ + 1.2, 1.2, 0.9], [5.6, TZ + 1.2, 1.2, 0.9], [-8.6, D / 2 + 0.7, 1.3, 0.2]],
    door: [0, TZ + 3.2], map: [[0, 0, W, D], [0, TZ - 1.8, TW, 3.6]] };
};
const ARCHIVE_FX = { orb: null, papers: [], P: null, ban: null, banM: null,
  tick(dt, t) { const P = this.P; if (!P || room || Math.hypot(player.position.x - P.x, player.position.z - P.z) > 90) return;   // chỉ chạy khi ở gần
    if (this.orb) this.orb.rotation.z += dt * 0.5;
    this.papers.forEach(sp => { const u = sp.userData; sp.position.set(u.x + Math.sin(t * 0.5 + u.ph) * 0.5, u.y + Math.sin(t * 0.8 + u.ph * 2) * 0.35, u.z + Math.cos(t * 0.4 + u.ph) * 0.3); }); if (this.papers[0]) this.papers[0].material.rotation = Math.sin(t) * 0.6; } };
