/* EnglishVerse – ngoại thất XƯỞNG PHÁT MINH (Invention Workshop). Mỗi nơi 1 file (xem docs/TEAM.md).
   Ô đất cũ "Tech Park" phía tây bắc (CITY id "invent", cửa quay nam = +z). Xưởng gạch đỏ cuối thế kỷ 19 (gợi khu xưởng thí nghiệm thời Edison):
   thân 20 × 16 m cao 7 m, cửa sổ khung sắt vòm sáng ấm, CỬA GỖ HAI CÁNH lớn có bản lề sắt, MÁI RĂNG CƯA 4 răng (mặt kính sáng quay ra phố),
   ống khói gạch cao 16 m (khói bay), tường chắn giữa có 2 BÁNH RĂNG lớn ăn khớp quay chậm, biển INVENTION WORKSHOP,
   mái hiên sắt + dây BÓNG ĐÈN SỢI ĐỐT treo dưới hiên, sân: cuộn dây đồng, thùng gỗ, thùng phuy, xe đẩy, 2 cột đèn.
   Bánh răng dựng bằng ExtrudeGeometry (INVENT_GEAR.geo – nội thất parts/interiors/invent.js dùng chung). */
const INVENT_GEAR = {
  geo(rOut, rIn, n, hole, depth) {   // bánh răng có lỗ trục + 5 lỗ nhẹ; đã căn giữa theo trục z
    const sh = new THREE.Shape(), st = Math.PI * 2 / n, pt = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
    for (let i = 0; i < n; i++) [[rIn, 0], [rOut, 0.15], [rOut, 0.45], [rIn, 0.6]].forEach(([r, f], k) => { const p = pt(r, (i + f) * st); (i === 0 && k === 0) ? sh.moveTo(p[0], p[1]) : sh.lineTo(p[0], p[1]); });
    const h = new THREE.Path(); h.absarc(0, 0, hole, 0, Math.PI * 2, true); sh.holes.push(h);
    for (let i = 0; i < 5; i++) { const c = pt((rIn + hole) / 2, i / 5 * Math.PI * 2), q = new THREE.Path(); q.absarc(c[0], c[1], (rIn - hole) * 0.24, 0, Math.PI * 2, true); sh.holes.push(q); }
    const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 6 }); geo.translate(0, 0, -depth / 2); return geo;
  },
  list: [], smoke: [], P: null
};
EXTERIORS_EXTRA["inventshop"] = function (g, P) {
  const W = 20, D = 16, H = 7, BR = 0x9a4a37, STONE = 0x8a7f70, IRON = 0x3a3d44, ppm = 20, glow = "#ffd98a", FZ = D / 2;
  // ---- ảnh gạch dùng chung ----
  const bricks = (x, w, h) => { x.fillStyle = "#9a4a37"; x.fillRect(0, 0, w, h); let k = 5;
    for (let r = 0, Y = 0; Y < h; Y += 0.3, r++) for (let X = -(r % 2) * 0.3; X < w; X += 0.6) { k = (k * 31 + 11) % 97; x.fillStyle = ["#a24f3b", "#93432f", "#a85a42", "#8c4030"][k % 4]; x.fillRect(X + 0.02, Y + 0.02, 0.56, 0.26); }
    x.fillStyle = "rgba(60,30,20,.22)"; for (let Y = 0.3; Y < h; Y += 0.3) x.fillRect(0, Y, w, 0.02); };
  const win = (x, X, Y, w, h) => {   // cửa sổ khung sắt, đỉnh vòm, kính vàng ấm (thấy máy móc bên trong)
    const path = (ox, oy, ww, hh) => { x.beginPath(); x.moveTo(ox, oy + hh); x.lineTo(ox, oy + ww / 2); x.arc(ox + ww / 2, oy + ww / 2, ww / 2, Math.PI, 0); x.lineTo(ox + ww, oy + hh); x.closePath(); };
    x.fillStyle = "#b8a77f"; path(X - 0.18, Y - 0.18, w + 0.36, h + 0.18); x.fill(); x.fillStyle = "#2b2b2f"; path(X - 0.06, Y - 0.06, w + 0.12, h + 0.06); x.fill();
    const gr = x.createLinearGradient(0, Y, 0, Y + h); gr.addColorStop(0, "#fff3c4"); gr.addColorStop(1, "#ffb84a"); x.fillStyle = gr; path(X, Y, w, h); x.fill();
    x.fillStyle = "rgba(60,30,10,.55)"; x.fillRect(X + 0.15, Y + h - 1.0, 0.5, 1.0); x.beginPath(); x.arc(X + w * 0.65, Y + h - 0.7, 0.45, 0, 7); x.fill();   // bóng máy móc phía trong
    x.strokeStyle = "#2b2b2f"; x.lineWidth = 0.07; x.beginPath(); x.moveTo(X + w / 2, Y); x.lineTo(X + w / 2, Y + h); for (let j = 1; j < 5; j++) { x.moveTo(X, Y + w / 2 + j * (h - w / 2) / 4.2); x.lineTo(X + w, Y + w / 2 + j * (h - w / 2) / 4.2); } x.stroke(); };
  const facade = skin(W, H, ppm, (x, w, h) => {
    bricks(x, w, h); x.fillStyle = "#6d6256"; x.fillRect(0, h - 0.9, w, 0.9); x.fillStyle = "#8a7f70"; x.fillRect(0, h - 0.95, w, 0.1);   // chân tường đá
    x.fillStyle = "#b8a77f"; x.fillRect(0, 0, w, 0.35); x.fillRect(0, 5.55, w, 0.14);   // diềm mái + gờ đá
    x.fillStyle = "#7d3a2b"; [-9.7, -6.5, -2.9, 2.9, 6.5, 9.7].forEach(X => x.fillRect(w / 2 + X - 0.22, 0.35, 0.44, h - 1.25));   // trụ bả
    [-8.1, -4.9, 4.9, 8.1].forEach(X => win(x, w / 2 + X - 0.8, 1.2, 1.6, 3.9));
    // cửa gỗ hai cánh lớn (vòm thấp), hé sáng ở giữa
    const dx = w / 2 - 2.3, dTop = h - 4.7, dw = 4.6; x.fillStyle = "#b8a77f"; x.fillRect(dx - 0.35, dTop - 0.45, dw + 0.7, 0.45 + 0.1); x.fillRect(dx - 0.35, dTop - 0.1, 0.35, h - dTop); x.fillRect(dx + dw, dTop - 0.1, 0.35, h - dTop);
    x.fillStyle = "#2a1a10"; x.fillRect(dx, dTop, dw, h - dTop); x.fillStyle = "#ffcf7a"; x.fillRect(w / 2 - 0.1, dTop + 0.2, 0.2, h - dTop - 0.2);
    [[dx, 1], [w / 2 + 0.06, 1]].forEach(([X0]) => { const lw = dw / 2 - 0.1; x.fillStyle = "#6a4a2a"; x.fillRect(X0 + 0.04, dTop + 0.05, lw, h - dTop - 0.05); x.strokeStyle = "#4a3320"; x.lineWidth = 0.04; for (let X = X0 + 0.4; X < X0 + lw; X += 0.4) { x.beginPath(); x.moveTo(X, dTop + 0.05); x.lineTo(X, h); x.stroke(); }
      x.fillStyle = "#2b2b2f"; [0.8, 2.0, 3.2].forEach(Y => x.fillRect(X0 + 0.04, dTop + Y, lw, 0.14)); x.fillStyle = "#c9a227"; x.beginPath(); x.arc(X0 === dx ? X0 + lw - 0.2 : X0 + 0.28, dTop + 2.3, 0.1, 0, 7); x.fill(); });
  });
  face(g, facade, W, H, 0, H / 2, FZ + 0.02);
  lb(g, W, H, D, BR, 0, H / 2, 0);
  const side = skin(D, H, ppm, (x, w, h) => { bricks(x, w, h); x.fillStyle = "#6d6256"; x.fillRect(0, h - 0.9, w, 0.9); x.fillStyle = "#b8a77f"; x.fillRect(0, 0, w, 0.35); x.fillStyle = "#7d3a2b"; for (let X = 0; X <= w; X += 4) x.fillRect(X - 0.2, 0.35, 0.4, h - 1.25); for (let X = 1.2; X < w - 1; X += 4) win(x, X, 1.2, 1.6, 3.9); });
  face(g, side, D, H, W / 2 + 0.02, H / 2, 0, Math.PI / 2); face(g, side, D, H, -W / 2 - 0.02, H / 2, 0, -Math.PI / 2);
  const back = skin(W, H, 14, (x, w, h) => { bricks(x, w, h); x.fillStyle = "#6d6256"; x.fillRect(0, h - 0.9, w, 0.9); for (let X = 1.5; X < w - 1; X += 4) win(x, X, 1.2, 1.6, 3.9); });
  face(g, back, W, H, 0, H / 2, -FZ - 0.02, Math.PI);
  lb(g, W + 0.5, 0.35, D + 0.5, 0x7a6a5a, 0, H - 0.05, 0);   // gờ mái
  // ---- MÁI RĂNG CƯA: 4 răng, mặt kính đứng quay +z ----
  const TP = D / 4, TH = 2.2, rg = new THREE.Shape(); rg.moveTo(0, 0); rg.lineTo(TP, TH); rg.lineTo(TP, 0); rg.closePath();
  const toothGeo = new THREE.ExtrudeGeometry(rg, { depth: W, bevelEnabled: false }); toothGeo.rotateY(-Math.PI / 2); toothGeo.translate(W / 2, 0, 0);   // hình (z, y) kéo dài theo trục x
  const paneT = skin(W, TH, 16, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fff7d8"); gr.addColorStop(1, "#ffd98a"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.strokeStyle = "#2b2b2f"; x.lineWidth = 0.09; for (let X = 0; X <= w; X += 1.67) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); } x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); x.strokeRect(0.05, 0.05, w - 0.1, h - 0.1); });
  const paneM = new THREE.MeshBasicMaterial({ map: paneT });
  for (let k = 0; k < 4; k++) { const z0 = -FZ + k * TP, t = new THREE.Mesh(toothGeo, mat(k % 2 ? 0x56606b : 0x4c5560)); t.position.set(0, H, z0); g.add(t);
    const pn = new THREE.Mesh(new THREE.PlaneGeometry(W, TH), paneM); pn.position.set(0, H + TH / 2, z0 + TP + 0.01); pn.userData.flat = true; g.add(pn); lb(g, W, 0.12, 0.12, IRON, 0, H + TH + 0.04, z0 + TP); }
  [[-3, 1], [4.5, -2], [8, 3]].forEach(([x, z]) => { lc(g, 0.3, 0.3, 0.8, 0x6b7380, x, H + 1.4, z, 10); const cp = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.35, 10), mat(0x2b2f36)); cp.position.set(x, H + 2.0, z); g.add(cp); });   // ống thông gió
  // ---- ỐNG KHÓI gạch (góc sau trái) ----
  lb(g, 2.2, 1.0, 2.2, 0x7a3b2c, -6.5, H + 0.5, -4); lb(g, 1.5, 9.5, 1.5, 0x8c4030, -6.5, H + 5, -4); lb(g, 1.7, 0.3, 1.7, 0x6d6256, -6.5, H + 8.2, -4); lb(g, 1.9, 0.5, 1.9, 0x2a2a2a, -6.5, H + 9.8, -4); lb(g, 1.6, 0.25, 1.6, 0xb8a77f, -6.5, H + 9.55, -4);
  const sc = document.createElement("canvas"); sc.width = sc.height = 64; { const x = sc.getContext("2d"), gr = x.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, "rgba(235,235,235,.9)"); gr.addColorStop(1, "rgba(235,235,235,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); }
  const stex = new THREE.CanvasTexture(sc); INVENT_GEAR.smoke = [];
  for (let i = 0; i < 6; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: stex, transparent: true, depthWrite: false })); sp.userData = { ph: i / 6 }; sp.position.set(-6.5, H + 10.5, -4); g.add(sp); INVENT_GEAR.smoke.push(sp); }
  // ---- TƯỜNG CHẮN GIỮA + 2 BÁNH RĂNG + BIỂN ----
  lb(g, 7.4, 3.8, 0.8, 0x9a4a37, 0, H + 1.9, FZ - 0.2); lb(g, 7.9, 0.3, 1.1, 0xb8a77f, 0, H + 3.95, FZ - 0.2); lb(g, 7.6, 0.2, 0.9, 0x8a7f70, 0, H + 3.75, FZ - 0.2);
  const pT = skin(7.4, 3.8, ppm, (x, w, h) => { bricks(x, w, h); x.fillStyle = "#7d3a2b"; x.fillRect(0.1, 0, 0.35, h); x.fillRect(w - 0.45, 0, 0.35, h); }); face(g, pT, 7.4, 3.8, 0, H + 1.9, FZ + 0.22);
  const gear = (r, n, c, x, y, rot) => { const m = new THREE.Mesh(INVENT_GEAR.geo(r, r * 0.8, n, r * 0.16, 0.3), mat(c)); m.position.set(x, y, FZ + 0.45); m.rotation.z = rot; m.userData.flag = true; g.add(m); const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.2, r * 0.2, 0.42, 12), mat(0xc9a227)); hub.rotation.x = Math.PI / 2; hub.position.set(x, y, FZ + 0.5); hub.userData.flag = true; g.add(hub); INVENT_GEAR.list.push({ m, hub }); return m; };
  INVENT_GEAR.list = []; INVENT_GEAR.g1 = gear(1.45, 14, 0x4a4f57, -0.9, H + 1.95, 0); INVENT_GEAR.g2 = gear(0.88, 9, 0x8a5a2a, 1.45, H + 1.0, 0.3);
  const plate = textPlate("INVENTION WORKSHOP", 7, 0.9, "#1f2a24", "#f0d48a"); plate.position.set(0, 6.1, FZ + 0.06); g.add(plate); lb(g, 7.3, 1.15, 0.08, 0xc9a227, 0, 6.1, FZ + 0.01);
  // ---- MÁI HIÊN SẮT + BÓNG ĐÈN SỢI ĐỐT ----
  lb(g, 8.2, 0.14, 1.9, IRON, 0, 4.95, FZ + 0.95).rotation.x = 0.1; lb(g, 8.4, 0.18, 0.2, 0x555a63, 0, 4.82, FZ + 1.9);
  [-3.8, 3.8].forEach(x => { lc(g, 0.07, 0.07, 4.7, IRON, x, 2.35, FZ + 1.85, 8); const br = lb(g, 0.08, 1.0, 0.08, IRON, x * 0.97, 4.45, FZ + 1.3); br.rotation.x = 0.9; });
  { const n = 13, dum = new THREE.Object3D(), bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff0b8 }), n), caps = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 6), mat(0x222222), n), cords = [];
    for (let i = 0; i < n; i++) { const t = i / (n - 1), x = -3.7 + t * 7.4, y = 4.18 - 0.35 * (1 - Math.pow(2 * t - 1, 2)), z = FZ + 1.55 - (i % 2) * 0.5; dum.position.set(x, y, z); dum.updateMatrix(); bulbs.setMatrixAt(i, dum.matrix); dum.position.set(x, y + 0.14, z); dum.updateMatrix(); caps.setMatrixAt(i, dum.matrix); cords.push(x, y + 0.2, z, x, 4.84, z); }
    g.add(bulbs, caps); const cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.Float32BufferAttribute(cords, 3)); g.add(new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: 0x222222 }))); }
  [0, 1].forEach(i => lb(g, 5.4 + i * 0.5, 0.14, 0.7 - i * 0.1, 0x8a7f70, 0, 0.07 * (i + 1), FZ + 0.35 + i * 0.4));   // 2 bậc thềm
  // ---- SÂN: nền sỏi, cuộn dây đồng, thùng gỗ, phuy, xe đẩy, cột đèn ----
  { const gr = new THREE.Mesh(new THREE.PlaneGeometry(22, 1.6), mat(0x9a8f7c)); gr.rotation.x = -Math.PI / 2; gr.position.set(0, 0.015, FZ + 0.8); gr.userData.flat = true; g.add(gr); }
  const reel = (x, z, s, ry) => { const r = new THREE.Group(); r.position.set(x, 0.7 * s, z); r.rotation.y = ry; g.add(r); [-0.36, 0.36].forEach(dz => { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.7 * s, 0.7 * s, 0.07, 16), mat(0x7a5a3a)); f.rotation.x = Math.PI / 2; f.position.z = dz * s; r.add(f); });
    const cr = new THREE.Mesh(new THREE.CylinderGeometry(0.55 * s, 0.55 * s, 0.66 * s, 16), mat(0xc7782e)); cr.rotation.x = Math.PI / 2; r.add(cr); const co = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * s, 0.25 * s, 0.7 * s, 10), mat(0x5a3f28)); co.rotation.x = Math.PI / 2; r.add(co); };
  reel(11.9, 1.8, 1, 0.4); reel(12.1, -1.4, 0.8, -0.5);
  [[-11.7, 3.6], [-11.9, 4.9]].forEach(([x, z], i) => { const b = lb(g, 1.0, 1.0, 1.0, 0x9a6a3a, x, 0.5, z); b.rotation.y = i * 0.2; lb(g, 1.02, 0.08, 1.02, 0x5a3f28, x, 0.96, z).rotation.y = i * 0.2; });
  lb(g, 0.85, 0.85, 0.85, 0x8a5a2a, -11.8, 1.4, 4.2).rotation.y = 0.5;
  [[-11.6, 1.6], [-12.1, 0.7]].forEach(([x, z]) => { lc(g, 0.38, 0.38, 0.9, 0x3d5a73, x, 0.45, z, 12); lc(g, 0.4, 0.4, 0.06, 0x2b2b2f, x, 0.7, z, 12); lc(g, 0.4, 0.4, 0.06, 0x2b2b2f, x, 0.2, z, 12); });
  { const cx0 = -12.0, cz0 = -2.6; lb(g, 1.6, 0.1, 0.9, 0x7a5a3a, cx0, 0.55, cz0); [-1, 1].forEach(s => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 12), mat(0x2b2b2f)); w.rotation.x = Math.PI / 2; w.position.set(cx0, 0.28, cz0 + s * 0.5); g.add(w); }); lb(g, 0.06, 0.06, 1.1, 0x5a3f28, cx0 - 1.2, 0.8, cz0).rotation.z = 0.5; lb(g, 1.3, 0.4, 0.8, 0x4a4f57, cx0, 0.8, cz0); }   // xe đẩy chở máy
  [-9.4, 9.4].forEach(x => { lc(g, 0.06, 0.08, 3.2, IRON, x, 1.6, FZ + 1.0, 8); lb(g, 0.4, 0.4, 0.4, IRON, x, 3.4, FZ + 1.0); const l = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe08a })); l.position.set(x, 3.4, FZ + 1.0); g.add(l); const cap = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.3, 6), mat(0x2a2a2a)); cap.position.set(x, 3.78, FZ + 1.0); g.add(cap); });
  INVENT_GEAR.P = P;
  return { solids: [[0, 0, W / 2, D / 2], [-3.8, FZ + 1.85, 0.15, 0.15], [3.8, FZ + 1.85, 0.15, 0.15], [11.9, 1.8, 0.8, 0.5], [12.1, -1.4, 0.7, 0.45], [-11.8, 4.2, 1.2, 1.4], [-11.8, 1.1, 0.7, 1.0], [-12.0, -2.6, 0.9, 0.6], [-9.4, FZ + 1.0, 0.2, 0.2], [9.4, FZ + 1.0, 0.2, 0.2]],
    door: [0, FZ + 2.6], map: [[0, 0, W, D]] };
};
(function () {   // bánh răng quay chậm + khói ống khói (chỉ chạy khi đứng ngoài trời, gần xưởng)
  let last = 0;
  function tick(now) {
    requestAnimationFrame(tick); const t = now / 1000, dt = Math.min(0.1, t - last); last = t; const P = INVENT_GEAR.P;
    if (!P || !P.ext || typeof room === "undefined" || room || typeof player === "undefined" || Math.hypot(player.position.x - P.x, player.position.z - P.z) > 90) return;
    const L = INVENT_GEAR.list; if (L.length === 2) { L[0].m.rotation.z += dt * 0.25; L[1].m.rotation.z -= dt * 0.25 * 1.45 / 0.88 * 0.6; }
    INVENT_GEAR.smoke.forEach(sp => { const u = sp.userData, f = (t * 0.12 + u.ph) % 1; sp.position.set(-6.5 + f * 2.5 + Math.sin(t + u.ph * 9) * 0.2, 17.5 + f * 4, -4); const s = 1 + f * 3; sp.scale.set(s, s, 1); sp.material.opacity = 0.55 * (1 - f); });
  }
  requestAnimationFrame(tick);
})();
