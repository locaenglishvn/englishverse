/* EnglishVerse – ngoại thất CÔNG XƯỞNG CƠ KHÍ (Fix-It Workshop, CITY id "workshop", exterior "mechworks", 01/12 đợt 4). Mỗi nơi 1 file (xem docs/TEAM.md).
   Nhà xưởng công nghiệp kiểu hoạt hình 38 × 26 m cao 9 m: tường thép sơn xanh xám + chân gạch đỏ, MÁI RĂNG CƯA 4 răng (kính sáng), 3 mặt tiền:
   CỬA CUỐN trái (đóng) · CỬA CUỐN phải (mở, thấy cầu nâng + xe bên trong) · SẢNH VÀO giữa có mái hiên vàng + bậc thềm (chỗ vào = door).
   THÁP BIỂN giữa: biển lớn "FIX-IT WORKSHOP" + 3 BÁNH RĂNG ăn khớp quay chậm. 2 ỐNG KHÓI (khói bay). CẨU GIÀN (cổng trục) bên hông phải có xe con chạy + móc.
   Sân trước: xe tải đỗ, 2 xe đạp trên giá, chồng lốp, thùng phuy, nón giao thông, 2 cột đèn. Xe dựng bằng bộ WORKSHOP_HALL (parts/interiors/workshop.js, gọi lúc chạy sau khi mọi file đã nạp).
   Vật chuyển động gắn userData.flag. Mặt tiền quay +z, giữa nhà ở (0, 0). Không logo hãng. */
const WORKSHOP_X = { P: null, gears: [], smoke: [], trolley: null, trolleyZ: 0 };
EXTERIORS_EXTRA["mechworks"] = function (g, P) {
  const W = P.w || 38, D = P.d || 26, H = 9, FZ = D / 2, ppm = 16, BRICK = 0xb5533c, STEEL = 0xc3cfdf, DARK = 0x3a3d44, YEL = 0xfab005;
  const bricks = (x, X0, Y0, w, h) => { let k = 5; for (let r = 0, Y = Y0; Y < Y0 + h; Y += 0.26, r++) for (let X = X0 - (r % 2) * 0.3; X < X0 + w; X += 0.6) { k = (k * 31 + 11) % 97; x.fillStyle = ["#b5533c", "#a64a35", "#c25e44", "#9a4330"][k % 4]; x.fillRect(Math.max(X0, X + 0.02), Y + 0.02, 0.56, 0.22); } };
  const panels = (x, w, h) => { x.fillStyle = "#c3cfdf"; x.fillRect(0, 0, w, h); for (let X = 0; X < w; X += 0.45) { x.fillStyle = Math.round(X / 0.45) % 2 ? "#b8c5d8" : "#cdd8e6"; x.fillRect(X, 0, 0.45, h); } bricks(x, 0, h - 2.4, w, 2.4); x.fillStyle = "#6c757d"; x.fillRect(0, h - 2.5, w, 0.12); x.fillStyle = "#3a3d44"; x.fillRect(0, 0, w, 0.5); x.fillStyle = "#fab005"; x.fillRect(0, 0.5, w, 0.12); };
  const win = (x, X, Y, w, h) => { x.fillStyle = "#3a3d44"; x.fillRect(X - 0.1, Y - 0.1, w + 0.2, h + 0.2); const gr = x.createLinearGradient(0, Y, 0, Y + h); gr.addColorStop(0, "#f6fcff"); gr.addColorStop(1, "#a9d4ee"); x.fillStyle = gr; x.fillRect(X, Y, w, h); x.strokeStyle = "#3a3d44"; x.lineWidth = 0.06; x.beginPath(); for (let i = 1; i < 4; i++) { x.moveTo(X + i * w / 4, Y); x.lineTo(X + i * w / 4, Y + h); } x.moveTo(X, Y + h / 2); x.lineTo(X + w, Y + h / 2); x.stroke(); };
  const facade = skin(W, H, ppm, (x, w, h) => {
    panels(x, w, h); const C = w / 2;
    [0.3, C - 15.6, C - 5.3, C + 5.3, C + 15.6, w - 0.3].forEach(X => { x.fillStyle = "#5c677d"; x.fillRect(X - 0.25, 0.6, 0.5, h - 3.0); });
    // cửa sổ cao phía trên 2 cửa cuốn
    [-11.5, 11.5].forEach(dx => win(x, C + dx - 3.0, 1.0, 6.0, 1.9));
    // CỬA CUỐN TRÁI (đóng): khung vàng, lá cuốn xám, dải kính nhỏ, đầu hộp sọc vàng đen
    const roll = (dx, open) => { const X0 = C + dx - 3.5, dw = 7, dTop = h - 5.2;
      x.fillStyle = "#fab005"; x.fillRect(X0 - 0.25, dTop - 0.75, dw + 0.5, 0.75 + 5.2); x.fillStyle = "#3a3d44"; x.fillRect(X0 - 0.1, dTop - 0.6, dw + 0.2, 0.5); x.fillStyle = "#fab005"; for (let i = 0; i < 14; i++) x.fillRect(X0 + i * 0.5, dTop - 0.58, 0.25, 0.46);
      if (!open) { x.fillStyle = "#8f9bae"; x.fillRect(X0, dTop, dw, 5.2); for (let Y = dTop; Y < h; Y += 0.28) { x.fillStyle = "#6f7b8e"; x.fillRect(X0, Y, dw, 0.05); x.fillStyle = "#a6b1c2"; x.fillRect(X0, Y + 0.06, dw, 0.05); }
        x.fillStyle = "#ffe9a6"; for (let i = 0; i < 4; i++) x.fillRect(X0 + 0.5 + i * 1.7, dTop + 0.6, 1.2, 0.35); x.fillStyle = "#3a3d44"; x.fillRect(X0, h - 0.35, dw, 0.35); x.fillStyle = "#e03131"; x.fillRect(X0 + dw / 2 - 0.4, h - 0.55, 0.8, 0.2); }
      else { const gr = x.createLinearGradient(0, dTop, 0, h); gr.addColorStop(0, "#2a2f38"); gr.addColorStop(0.5, "#4a3d2e"); gr.addColorStop(1, "#ffcf7a"); x.fillStyle = gr; x.fillRect(X0, dTop, dw, 5.2);
        x.fillStyle = "#f3b84a"; x.fillRect(X0 + 0.3, dTop + 1.4, dw - 0.6, 2.4); x.fillStyle = "#6c757d"; x.fillRect(X0 + 1.0, dTop + 0.9, 0.35, 4.3); x.fillRect(X0 + dw - 1.35, dTop + 0.9, 0.35, 4.3);   // cầu nâng
        x.fillStyle = "#e03131"; x.fillRect(X0 + 1.8, h - 2.2, 3.4, 0.7); x.fillStyle = "#c92a2a"; x.fillRect(X0 + 2.5, h - 2.8, 1.9, 0.65); x.fillStyle = "#a5d8ff"; x.fillRect(X0 + 2.6, h - 2.72, 0.7, 0.5); x.fillRect(X0 + 3.5, h - 2.72, 0.7, 0.5); x.fillStyle = "#212529"; x.beginPath(); x.arc(X0 + 2.5, h - 1.5, 0.28, 0, 7); x.arc(X0 + 4.5, h - 1.5, 0.28, 0, 7); x.fill();   // ô tô trên cầu nâng
        x.fillStyle = "#8f9bae"; x.fillRect(X0, dTop, dw, 0.7); for (let Y = dTop; Y < dTop + 0.7; Y += 0.12) { x.fillStyle = "#6f7b8e"; x.fillRect(X0, Y, dw, 0.03); } } };
    roll(-11.5, false); roll(11.5, true);
    // SẢNH VÀO giữa: khung thép tối, 2 cánh kính, biển OPEN
    x.fillStyle = "#3a3d44"; x.fillRect(C - 2.6, h - 4.3, 5.2, 4.3); const gg = x.createLinearGradient(0, h - 4.1, 0, h); gg.addColorStop(0, "#e9f8ff"); gg.addColorStop(1, "#8fc8e8"); [[-2.4, 2.3], [0.1, 2.3]].forEach(([dx, dw]) => { x.fillStyle = gg; x.fillRect(C + dx, h - 4.1, dw, 4.1); x.strokeStyle = "#3a3d44"; x.lineWidth = 0.07; x.strokeRect(C + dx, h - 4.1, dw, 4.1); x.beginPath(); x.moveTo(C + dx + dw / 2, h - 4.1); x.lineTo(C + dx + dw / 2, h); x.stroke(); });
    x.fillStyle = "#c9a227"; x.fillRect(C - 0.35, h - 2.3, 0.1, 0.9); x.fillRect(C + 0.25, h - 2.3, 0.1, 0.9);
    x.fillStyle = "#2b8a3e"; x.fillRect(C - 0.9, h - 4.95, 1.8, 0.5); signText(x, "OPEN", C, h - 4.7, 1.6, 0.36, "#d3f9d8");
  });
  face(g, facade, W, H, 0, H / 2, FZ + 0.02);
  lb(g, W, H, D, 0xc3cfdf, 0, H / 2, 0);
  const side = skin(D, H, 12, (x, w, h) => { panels(x, w, h); for (let X = 1.4; X < w - 2; X += 4.2) win(x, X, 1.6, 2.6, 2.2); x.fillStyle = "#5c677d"; for (let X = 0; X <= w; X += 6.5) x.fillRect(X - 0.2, 0.6, 0.4, h - 3); });
  face(g, side, D, H, W / 2 + 0.02, H / 2, 0, Math.PI / 2); face(g, side, D, H, -W / 2 - 0.02, H / 2, 0, -Math.PI / 2);
  const back = skin(W, H, 10, (x, w, h) => { panels(x, w, h); for (let X = 1.5; X < w - 2; X += 4.2) win(x, X, 1.6, 2.6, 2.2); x.fillStyle = "#212529"; x.fillRect(w / 2 - 1.1, h - 3.4, 2.2, 3.4); x.fillStyle = "#e03131"; x.fillRect(w / 2 - 1.0, h - 3.3, 2.0, 0.2); });
  face(g, back, W, H, 0, H / 2, -FZ - 0.02, Math.PI);
  lb(g, W + 0.6, 0.3, D + 0.6, 0x6c757d, 0, H + 0.05, 0);   // gờ mái
  // ---- MÁI RĂNG CƯA: 4 răng, mặt kính quay +z ----
  const TP = D / 4, TH = 2.4, rg = new THREE.Shape(); rg.moveTo(0, 0); rg.lineTo(TP, TH); rg.lineTo(TP, 0); rg.closePath();
  const toothGeo = new THREE.ExtrudeGeometry(rg, { depth: W - 0.4, bevelEnabled: false }); toothGeo.rotateY(-Math.PI / 2); toothGeo.translate((W - 0.4) / 2, 0, 0);
  const paneT = skin(W, TH, 10, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f2fbff"); gr.addColorStop(1, "#bfe3f5"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.strokeStyle = "#3a3d44"; x.lineWidth = 0.09; for (let X = 0; X <= w; X += 1.9) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); } x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); });
  const paneM = new THREE.MeshBasicMaterial({ map: paneT });
  for (let q = 0; q < 4; q++) { const z0 = -FZ + q * TP, t = new THREE.Mesh(toothGeo, mat(q % 2 ? 0x56606b : 0x4c5560)); t.position.set(0, H + 0.2, z0); g.add(t);
    const pn = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.4, TH), paneM); pn.position.set(0, H + 0.2 + TH / 2, z0 + TP + 0.01); pn.userData.flat = true; g.add(pn); lb(g, W - 0.4, 0.12, 0.12, DARK, 0, H + 0.2 + TH + 0.04, z0 + TP); }
  [[-9, 4], [4, -3], [11, 3]].forEach(([x, z]) => { lc(g, 0.5, 0.5, 0.9, 0x6b7380, x, H + 1.5, z, 10); lb(g, 1.6, 0.5, 1.6, 0x868e96, x + 3.4, H + 1.3, z - 1.6); });   // ống thông gió + máy lạnh trên mái
  // ---- THÁP BIỂN giữa mặt tiền: biển + 3 bánh răng ----
  lb(g, 12, 7.2, 4, 0x3a4252, 0, H + 3.7, FZ - 1.0); lb(g, 12.5, 0.4, 4.5, YEL, 0, H + 7.5, FZ - 1.0); lb(g, 12.2, 0.2, 4.2, 0x5c677d, 0, H + 0.3, FZ - 1.0);
  const plate = textPlate("FIX-IT WORKSHOP", 10.4, 1.7, "#1f2a35", "#ffd43b"); plate.position.set(0, H + 2.4, FZ + 1.06); g.add(plate); lb(g, 10.8, 2.1, 0.1, YEL, 0, H + 2.4, FZ + 1.0); lb(g, 10.8, 0.12, 0.12, 0x868e96, 0, H + 1.2, FZ + 1.06);
  const GEARS = [[-2.0, 1.35, 12, 0x868e96, 1], [-0.1, 0.95, 9, 0xc2862e, -1.4], [1.9, 1.45, 13, 0x495057, 1]]; WORKSHOP_X.gears = [];
  GEARS.forEach(([x, r, n, c, sp]) => { const m = new THREE.Mesh(WORKSHOP_HALL.gearGeo(r, r * 0.8, n, r * 0.16, 0.3), mat(c)); m.position.set(x, H + 5.4, FZ + 1.2); m.userData.flag = true; g.add(m); const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.22, r * 0.22, 0.45, 10), mat(YEL)); hub.rotation.x = Math.PI / 2; hub.position.set(x, H + 5.4, FZ + 1.25); hub.userData.flag = true; g.add(hub); WORKSHOP_X.gears.push({ m, v: 0.35 * sp }); });
  [-4.5, 4.5].forEach(x => { lb(g, 0.2, 5.8, 0.2, 0x868e96, x, H + 4.3, FZ + 0.9); const l = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe08a })); l.position.set(x, H + 1.6, FZ + 1.15); g.add(l); });
  // ---- ỐNG KHÓI (2) + khói ----
  [[-14.5, -6], [-11.5, -6]].forEach(([x, z], i) => { lc(g, 0.7, 0.85, 12 + i * 2, 0x7a3b2c, x, H + 6 + i, z, 12); lc(g, 0.85, 0.85, 0.5, 0x2a2a2a, x, H + 12 + i * 2, z, 12); lc(g, 0.9, 0.9, 0.3, 0xfab005, x, H + 11.6 + i * 2, z, 12); });
  { const sc = document.createElement("canvas"); sc.width = sc.height = 64; const cx0 = sc.getContext("2d"), gr = cx0.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, "rgba(235,235,235,.9)"); gr.addColorStop(1, "rgba(235,235,235,0)"); cx0.fillStyle = gr; cx0.fillRect(0, 0, 64, 64);
    const stex = new THREE.CanvasTexture(sc); WORKSHOP_X.smoke = []; for (let i = 0; i < 4; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: stex, transparent: true, depthWrite: false })); sp.userData = { ph: i / 4, flag: true }; sp.position.set(-14.5, H + 13, -6); g.add(sp); WORKSHOP_X.smoke.push(sp); } }
  // ---- SẢNH VÀO: mái hiên vàng, cột, bậc thềm, đèn ----
  lb(g, 6.4, 0.2, 2.8, YEL, 0, 4.5, FZ + 1.4); lb(g, 6.4, 0.5, 0.2, DARK, 0, 4.3, FZ + 2.8); [-3.0, 3.0].forEach(x => lc(g, 0.12, 0.12, 4.4, 0x868e96, x, 2.2, FZ + 2.7, 8)); [0, 1].forEach(i => lb(g, 5.6 + i * 0.8, 0.14, 0.7 - i * 0.1, 0x868e96, 0, 0.07 * (i + 1), FZ + 0.4 + i * 0.45));
  [[-5, 1.0], [5, 1.0]].forEach(([x]) => { lc(g, 0.07, 0.07, 3.6, DARK, x, 1.8, FZ + 0.4, 8); lb(g, 0.5, 0.2, 0.5, DARK, x, 3.7, FZ + 0.4); const l = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe08a })); l.position.set(x, 3.7, FZ + 0.4); g.add(l); });
  // ---- SÂN: nền bê tông, vạch vàng, xe tải đỗ, xe đạp, chồng lốp, phuy, nón ----
  { const ap = new THREE.Mesh(new THREE.PlaneGeometry(40, 2.4), mat(0xadb5bd)); ap.rotation.x = -Math.PI / 2; ap.position.set(0, 0.03, FZ + 1.2); ap.userData.flat = true; g.add(ap);
    const ln = new THREE.Mesh(new THREE.PlaneGeometry(40, 0.14), mat(YEL)); ln.rotation.x = -Math.PI / 2; ln.position.set(0, 0.04, FZ + 2.35); ln.userData.flat = true; g.add(ln); }
  WORKSHOP_HALL.buildVehicle("truck", g, -12.5, FZ + 2.4, 0);
  [0, 1].forEach(i => { const b = new THREE.Group(); b.position.set(14.2 + i * 1.7, 0, FZ + 1.4); b.rotation.y = Math.PI / 2; g.add(b); WORKSHOP_HALL.VEH.bicycle(WORKSHOP_HALL.K(b)); }); lb(g, 0.1, 0.5, 4.4, 0x495057, 13.4, 0.25, FZ + 1.4);
  { const tg = new THREE.TorusGeometry(0.42, 0.17, 6, 14); tg.rotateX(Math.PI / 2); [[-17.2, FZ + 1.4, 4], [-15.7, FZ + 1.6, 3], [-17.6, FZ + 2.7, 2]].forEach(([x, z, n]) => { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(tg, mat(0x2b2d31)); m.position.set(x, 0.17 + i * 0.34, z); g.add(m); } }); }
  [[18.2, FZ + 1.0, 0x1c7ed6], [18.2, FZ + 2.0, 0xe03131], [-19.2, FZ - 3.0, 0x2f9e44]].forEach(([x, z, c]) => { lc(g, 0.4, 0.4, 0.95, c, x, 0.48, z, 12); lc(g, 0.41, 0.41, 0.06, 0x2b2d31, x, 0.95, z, 12); });
  [[-3.6, FZ + 1.0], [3.6, FZ + 1.0], [-7.6, FZ + 1.9]].forEach(([x, z]) => { lc(g, 0.05, 0.3, 0.7, 0xff6b00, x, 0.35, z, 10); lb(g, 0.7, 0.05, 0.7, DARK, x, 0.03, z); });
  // ---- CẨU GIÀN bên hông phải: 2 chân, dầm dọc, xe con + móc chạy dọc ----
  { const gx = W / 2 + 2.6, ht = 7.4; [-7.5, 7.5].forEach(z => { lb(g, 0.45, ht, 0.45, YEL, gx, ht / 2, z); lb(g, 1.2, 0.2, 1.2, DARK, gx, 0.1, z); lb(g, 1.2, 0.2, 0.2, YEL, gx, ht - 1.5, z - 0.0); });
    lb(g, 0.6, 0.55, 17, DARK, gx, ht + 0.1, 0); lb(g, 0.9, 0.12, 17.4, YEL, gx, ht + 0.45, 0);
    const tr = new THREE.Group(); tr.position.set(gx, ht - 0.4, 0); g.add(tr); const parts = [[lb, [1.2, 0.5, 1.4, 0xe03131, 0, 0, 0]], [lb, [0.08, 4.6, 0.08, 0x212529, 0, -2.5, 0]], [lb, [0.5, 0.45, 0.5, 0x495057, 0, -5.0, 0]], [lb, [1.1, 0.8, 1.0, 0xc2862e, 0, -5.9, 0]]];
    parts.forEach(([fn, a]) => { const m = fn(tr, ...a); m.userData.flag = true; }); WORKSHOP_X.trolley = tr;
    [[W / 2 + 0.2, -7.5], [W / 2 + 0.2, 7.5]].forEach(([x, z]) => lb(g, gx - x, 0.2, 0.2, 0x868e96, (x + gx) / 2, ht - 1.5, z)); }
  WORKSHOP_X.P = P;
  const SOL = [[0, 0, W / 2, D / 2], [-12.5, FZ + 2.4, 4.3, 1.2], [14.9, FZ + 1.4, 1.5, 0.6], [-16.8, FZ + 1.7, 1.5, 1.4], [18.2, FZ + 1.5, 0.5, 1.0], [-19.2, FZ - 3.0, 0.45, 0.45], [W / 2 + 2.6, -7.5, 0.4, 0.4], [W / 2 + 2.6, 7.5, 0.4, 0.4], [-5, FZ + 0.4, 0.15, 0.15], [5, FZ + 0.4, 0.15, 0.15]];
  return { solids: SOL, door: [0, FZ + 1.6], map: [[0, 0, W, D]] };
};
(function () {   // bánh răng quay chậm + khói + xe con cẩu (chỉ chạy khi đứng ngoài trời, gần xưởng)
  TICKS.push((dt, t) => {
    const P = WORKSHOP_X.P; if (!P || !P.ext || (typeof room !== "undefined" && room) || typeof player === "undefined" || Math.hypot(player.position.x - P.x, player.position.z - P.z) > 90) return;
    WORKSHOP_X.gears.forEach(o => { o.m.rotation.z += o.v * dt; });
    if (WORKSHOP_X.trolley) WORKSHOP_X.trolley.position.z = Math.sin(t * 0.25) * 7;
    WORKSHOP_X.smoke.forEach(sp => { const u = sp.userData, f = (t * 0.12 + u.ph) % 1; sp.position.set(-14.5 + f * 2.5 + Math.sin(t + u.ph * 9) * 0.2, 22 + f * 4, -6); const s = 1 + f * 3; sp.scale.set(s, s, 1); sp.material.opacity = 0.55 * (1 - f); });
  });
})();
