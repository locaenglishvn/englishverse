/* EnglishVerse – ngoại thất HEART & MIND CENTER (trung tâm Tính cách & Cảm xúc, 01/12 đợt 4). Mỗi nơi 1 file (xem docs/TEAM.md).
   Ô đất CITY id "mindcenter" (21 × 28 m), mặt tiền quay +z. Toà nhà mềm, ấm, vui mắt: khối hộp 21 × 8,6 × 25 m phủ 7 DẢI MÀU CẦU VỒNG, MÁI HÌNH MÁNG CONG (nửa trụ nằm ngang),
   6 cửa sổ tròn có KHUÔN MẶT cảm xúc vẽ tay ở mặt tiền (+ 4 cửa sổ mỗi bên hông), biển "HEART & MIND CENTER" (phụ đề "Personality & Emotions"), cửa vòm giữa dưới MÁI HIÊN 7 MÀU.
   Trên mái: TRÁI TIM lớn phát sáng + BÓNG ĐÈN Ý TƯỞNG (đập nhịp / chớp nhẹ). Sân trước: tượng HAI BÀN TAY ÔM TRÁI TIM, ghế, bồn hoa, hai cột hiên.
   MIND_GFX = bộ vẽ chung: drawFace (khuôn mặt cảm xúc, dùng cả ở mặt tiền lẫn nội thất parts/interiors/mindcenter.js), heartGeo, faceAtlas, medalAtlas.
   Vật chuyển động gắn userData.flag = true (không bị gộp khối). */
const MIND_GFX = (function () {
  const FACES = {   // c = màu mặt; eye / brow / mouth = kiểu; x = chi tiết thêm
    happy: { c: "#ffd43b", eye: "arc", mouth: "smile" },
    sad: { c: "#74c0fc", eye: "dot", brow: "sad", mouth: "frown", x: ["tear"] },
    angry: { c: "#ff6b6b", eye: "dot", brow: "angry", mouth: "grit" },
    scared: { c: "#d0bfff", eye: "wide", brow: "sad", mouth: "wavy", x: ["sweat"] },
    surprised: { c: "#ffa94d", eye: "wide", brow: "up", mouth: "o" },
    excited: { c: "#ff9ecb", eye: "star", mouth: "bigsmile" },
    bored: { c: "#ced4da", eye: "half", mouth: "flat" },
    tired: { c: "#c5b3ff", eye: "closed", mouth: "yawn", x: ["zzz"] },
    worried: { c: "#f3d28b", eye: "dot", brow: "sad", mouth: "wavy", x: ["sweat"] },
    nervous: { c: "#63e6be", eye: "side", brow: "sad", mouth: "wavy", x: ["sweat"] },
    proud: { c: "#fcc419", eye: "arc", mouth: "bigsmile", x: ["star"] },
    shy: { c: "#ffc9de", eye: "down", mouth: "tiny", x: ["blush"] },
    lonely: { c: "#91a7ff", eye: "down", brow: "sad", mouth: "frown", x: ["cloud"] },
    calm: { c: "#8ce99a", eye: "closed", mouth: "tiny" },
    confused: { c: "#d8f5a2", eye: "dot2", brow: "one", mouth: "wavy", x: ["question"] },
    embarrassed: { c: "#ffa8a8", eye: "side", mouth: "wavy", x: ["blush", "sweat"] },
    jealous: { c: "#a9e34b", eye: "side", brow: "angry", mouth: "flat" },
    grateful: { c: "#ffd8a8", eye: "arc", mouth: "smile", x: ["blush", "heart"] },
    upset: { c: "#e8a0bf", eye: "dot", brow: "sad", mouth: "frown", x: ["tear"] },
    disappointed: { c: "#d9c7a8", eye: "down", brow: "sad", mouth: "frown" }
  };
  const EMO_KEYS = ["happy", "sad", "angry", "scared", "surprised", "excited", "bored", "tired", "worried", "nervous", "proud", "shy", "lonely", "calm", "confused", "embarrassed", "jealous", "grateful", "upset", "disappointed"];
  function star(x, cx, cy, r) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; i ? x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : x.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fill(); }
  function heart(x, cx, cy, r) { x.beginPath(); for (let i = 0; i <= 24; i++) { const t = i / 24 * Math.PI * 2, px = 16 * Math.pow(Math.sin(t), 3), py = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? x.lineTo(cx + px / 17 * r, cy + py / 17 * r) : x.moveTo(cx + px / 17 * r, cy + py / 17 * r); } x.closePath(); x.fill(); }
  function drawFace(x, cx, cy, R, k) {   // vẽ khuôn mặt cảm xúc (tâm cx, cy, bán kính R – đơn vị tuỳ ctx)
    const f = FACES[k]; x.save(); x.translate(cx, cy); x.lineCap = "round"; x.lineJoin = "round";
    x.fillStyle = f.c; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill();
    const g = x.createRadialGradient(-R * 0.3, -R * 0.4, R * 0.1, 0, 0, R); g.addColorStop(0, "rgba(255,255,255,.35)"); g.addColorStop(1, "rgba(0,0,0,.08)"); x.fillStyle = g; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill();
    const ink = "#3b2a1a", ex = R * 0.36, ey = -R * 0.12; x.strokeStyle = ink; x.fillStyle = ink; x.lineWidth = R * 0.08;
    const dot = (X, Y, r) => { x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); }, line = (a, b, c, d) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); };
    const eyeWide = (px) => { x.fillStyle = "#fff"; x.beginPath(); x.arc(px, ey, R * 0.17, 0, 7); x.fill(); x.lineWidth = R * 0.04; x.stroke(); x.lineWidth = R * 0.08; x.fillStyle = ink; return px; };
    [-1, 1].forEach(s => {
      const px = s * ex;
      if (f.eye === "dot") dot(px, ey, R * 0.1);
      else if (f.eye === "arc") { x.beginPath(); x.arc(px, ey + R * 0.08, R * 0.14, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); }
      else if (f.eye === "closed") { x.beginPath(); x.arc(px, ey - R * 0.04, R * 0.14, Math.PI * 0.1, Math.PI * 0.9); x.stroke(); }
      else if (f.eye === "wide") { eyeWide(px); dot(px, ey, R * 0.07); }
      else if (f.eye === "side") { eyeWide(px); dot(px + R * 0.08, ey, R * 0.07); }
      else if (f.eye === "half") { line(px - R * 0.14, ey, px + R * 0.14, ey); dot(px, ey + R * 0.06, R * 0.07); }
      else if (f.eye === "down") dot(px, ey + R * 0.1, R * 0.085);
      else if (f.eye === "star") { x.fillStyle = "#ffd43b"; star(x, px, ey, R * 0.2); x.fillStyle = ink; }
      else if (f.eye === "dot2") dot(px, ey, s < 0 ? R * 0.12 : R * 0.07);
    });
    const brow = (ax, ay, bx, by) => { x.lineWidth = R * 0.07; line(ax, ay, bx, by); x.lineWidth = R * 0.08; };
    if (f.brow === "angry") { brow(-ex - R * 0.16, ey - R * 0.27, -ex + R * 0.16, ey - R * 0.12); brow(ex - R * 0.16, ey - R * 0.12, ex + R * 0.16, ey - R * 0.27); }
    else if (f.brow === "sad") { brow(-ex - R * 0.16, ey - R * 0.12, -ex + R * 0.16, ey - R * 0.27); brow(ex - R * 0.16, ey - R * 0.27, ex + R * 0.16, ey - R * 0.12); }
    else if (f.brow === "up") { brow(-ex - R * 0.14, ey - R * 0.3, -ex + R * 0.14, ey - R * 0.3); brow(ex - R * 0.14, ey - R * 0.3, ex + R * 0.14, ey - R * 0.3); }
    else if (f.brow === "one") { brow(-ex - R * 0.14, ey - R * 0.2, -ex + R * 0.14, ey - R * 0.2); brow(ex - R * 0.14, ey - R * 0.34, ex + R * 0.14, ey - R * 0.28); }
    const my = R * 0.36;
    if (f.mouth === "smile") { x.beginPath(); x.arc(0, my - R * 0.22, R * 0.3, Math.PI * 0.15, Math.PI * 0.85); x.stroke(); }
    else if (f.mouth === "tiny") { x.beginPath(); x.arc(0, my - R * 0.1, R * 0.14, Math.PI * 0.15, Math.PI * 0.85); x.stroke(); }
    else if (f.mouth === "bigsmile") { x.beginPath(); x.arc(0, my - R * 0.18, R * 0.36, 0, Math.PI); x.closePath(); x.fill(); x.fillStyle = "#ff6b81"; x.beginPath(); x.ellipse(0, my + R * 0.1, R * 0.16, R * 0.09, 0, 0, 7); x.fill(); x.fillStyle = ink; }
    else if (f.mouth === "frown") { x.beginPath(); x.arc(0, my + R * 0.24, R * 0.24, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); }
    else if (f.mouth === "o") { x.beginPath(); x.ellipse(0, my, R * 0.12, R * 0.17, 0, 0, 7); x.fill(); }
    else if (f.mouth === "yawn") { x.beginPath(); x.ellipse(0, my, R * 0.17, R * 0.2, 0, 0, 7); x.fill(); }
    else if (f.mouth === "flat") line(-R * 0.2, my + R * 0.04, R * 0.2, my + R * 0.04);
    else if (f.mouth === "wavy") { x.beginPath(); for (let i = 0; i <= 12; i++) { const px = -R * 0.26 + i / 12 * R * 0.52, py = my + R * 0.03 + Math.sin(i / 12 * Math.PI * 4) * R * 0.05; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
    else if (f.mouth === "grit") { x.fillStyle = "#fff"; x.beginPath(); x.rect(-R * 0.26, my - R * 0.08, R * 0.52, R * 0.2); x.fill(); x.lineWidth = R * 0.05; x.stroke(); line(-R * 0.09, my - R * 0.08, -R * 0.09, my + R * 0.12); line(R * 0.09, my - R * 0.08, R * 0.09, my + R * 0.12); x.lineWidth = R * 0.08; x.fillStyle = ink; }
    (f.x || []).forEach(e => {
      if (e === "tear") { x.fillStyle = "#4dabf7"; x.beginPath(); x.ellipse(-ex - R * 0.02, ey + R * 0.3, R * 0.07, R * 0.12, 0, 0, 7); x.fill(); }
      else if (e === "sweat") { x.fillStyle = "#a5d8ff"; x.beginPath(); x.ellipse(ex + R * 0.5, ey - R * 0.3, R * 0.07, R * 0.12, 0.3, 0, 7); x.fill(); }
      else if (e === "blush") { x.fillStyle = "rgba(255,90,120,.45)"; [-1, 1].forEach(s => { x.beginPath(); x.ellipse(s * R * 0.6, R * 0.16, R * 0.16, R * 0.09, 0, 0, 7); x.fill(); }); }
      else if (e === "zzz") { x.fillStyle = "#5f3dc4"; x.font = "bold " + R * 0.32 + "px system-ui, sans-serif"; x.textAlign = "center"; x.fillText("z", R * 0.62, -R * 0.52); x.font = "bold " + R * 0.22 + "px system-ui, sans-serif"; x.fillText("z", R * 0.8, -R * 0.74); }
      else if (e === "question") { x.fillStyle = "#e8590c"; x.font = "bold " + R * 0.5 + "px system-ui, sans-serif"; x.textAlign = "center"; x.fillText("?", R * 0.62, -R * 0.44); }
      else if (e === "star") { x.fillStyle = "#f08c00"; star(x, R * 0.62, -R * 0.55, R * 0.22); }
      else if (e === "heart") { x.fillStyle = "#e64980"; heart(x, R * 0.62, -R * 0.5, R * 0.22); }
      else if (e === "cloud") { x.fillStyle = "rgba(90,100,130,.8)"; [[-0.1, 0], [0.12, -0.04], [0.3, 0.02]].forEach(([a, b]) => { x.beginPath(); x.arc(R * (0.28 + a), -R * 0.62 + R * b, R * 0.12, 0, 7); x.fill(); }); }
    });
    x.strokeStyle = "rgba(60,40,20,.55)"; x.lineWidth = R * 0.05; x.beginPath(); x.arc(0, 0, R * 0.97, 0, 7); x.stroke(); x.restore();
  }
  function atlas(cols, rows, n, cell, fn) {   // ảnh ghép nhiều ô: ô i ở cột i % cols, hàng i / cols (từ trên xuống)
    const c = document.createElement("canvas"); c.width = cols * cell; c.height = rows * cell; const x = c.getContext("2d");
    for (let i = 0; i < n; i++) { x.save(); x.translate((i % cols) * cell, Math.floor(i / cols) * cell); fn(x, i, cell); x.restore(); }
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  function circleGeo(r, i, cols, rows, seg) {   // đĩa tròn có UV trỏ vào ô i của ảnh ghép
    const g = new THREE.CircleGeometry(r, seg || 28), uv = g.attributes.uv, cu = i % cols, cv = rows - 1 - Math.floor(i / cols);
    for (let k = 0; k < uv.count; k++) uv.setXY(k, (cu + uv.getX(k)) / cols, (cv + uv.getY(k)) / rows); return g;
  }
  function heartGeo(size, depth, bevel) {   // trái tim đùn khối, rộng ≈ size, tâm ở gốc
    const s = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2, px = 16 * Math.pow(Math.sin(t), 3), py = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); i ? s.lineTo(px / 32 * size, (py + 1.5) / 32 * size) : s.moveTo(px / 32 * size, (py + 1.5) / 32 * size); }
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: !!bevel, bevelThickness: bevel || 0, bevelSize: bevel || 0, bevelSegments: 2 }); g.translate(0, 0, -depth / 2); return g;
  }
  return { FACES, EMO_KEYS, drawFace, atlas, circleGeo, heartGeo, star, heart, P: null, pulse: [] };
})();

EXTERIORS_EXTRA["mindcenter"] = function (g, P) {
  const W = 21, D = 28, H = 8.6, BD = 25, FZ = 11.5, BZ = FZ - BD / 2, RC = ["#ff8787", "#ffa94d", "#ffe066", "#8ce99a", "#74c0fc", "#91a7ff", "#d0a0f0"], RH = [0xff8787, 0xffa94d, 0xffe066, 0x8ce99a, 0x74c0fc, 0x91a7ff, 0xd0a0f0];
  const GF = MIND_GFX, ppm = 22;
  lb(g, W + 0.5, 0.5, BD + 0.5, 0xf3ecf7, 0, 0.25, BZ);   // chân đế kem
  lb(g, W, H, BD, 0xfff0f6, 0, H / 2, BZ);   // khối nhà
  const bands = (x, w, h) => { const bh = h / 7; RC.forEach((c, i) => { x.fillStyle = c; x.fillRect(0, i * bh, w, bh + 0.02); x.fillStyle = "rgba(255,255,255,.28)"; x.fillRect(0, i * bh, w, 0.06); });
    for (let i = 0; i < 18; i++) { x.fillStyle = "rgba(255,255,255,.55)"; const X = (i * 5.7) % w, Y = 0.5 + (i * 2.9) % (h - 1); x.beginPath(); x.arc(X, Y, 0.07 + (i % 3) * 0.03, 0, 7); x.fill(); } };
  const win = (x, X, Y, r, k) => { x.fillStyle = "#ffffff"; x.beginPath(); x.arc(X, Y, r + 0.2, 0, 7); x.fill(); x.fillStyle = "rgba(0,0,0,.12)"; x.beginPath(); x.arc(X, Y + 0.05, r + 0.2, 0.2, Math.PI - 0.2); x.fill(); GF.drawFace(x, X, Y, r, k); };
  // ---- mặt tiền ----
  const facade = skin(W, H, ppm, (x, w, h) => {
    bands(x, w, h);
    x.fillStyle = "#ffffff"; const sx = w / 2 - 5.6, sy = 1.15, sw = 11.2, sh = 2.4; x.beginPath(); x.roundRect ? x.roundRect(sx, sy, sw, sh, 0.5) : x.rect(sx, sy, sw, sh); x.fill();
    x.strokeStyle = "#c2255c"; x.lineWidth = 0.1; x.beginPath(); x.roundRect ? x.roundRect(sx + 0.12, sy + 0.12, sw - 0.24, sh - 0.24, 0.4) : x.rect(sx + 0.12, sy + 0.12, sw - 0.24, sh - 0.24); x.stroke();
    signText(x, "HEART & MIND CENTER", w / 2, sy + 1.0, sw - 3.0, 0.98, "#862e9c"); signText(x, "Personality & Emotions", w / 2, sy + 1.82, sw - 2.4, 0.5, "#e64980", "bold ");
    x.fillStyle = "#e64980"; GF.heart(x, sx + 0.8, sy + 1.2, 0.4); GF.heart(x, sx + sw - 0.8, sy + 1.2, 0.4);
    [[-8.2, 2.3, 1.25, "angry"], [8.2, 2.3, 1.25, "excited"], [-5.8, 5.6, 1.0, "scared"], [5.8, 5.6, 1.0, "happy"], [-8.8, 5.6, 1.0, "sad"], [8.8, 5.6, 1.0, "surprised"]].forEach(([dx, y, r, k]) => win(x, w / 2 + dx, y, r, k));
    // cửa vòm giữa
    const dw = 3.6, dx0 = w / 2 - dw / 2, dy = 4.5; x.fillStyle = "#ffffff"; archPath(x, dx0 - 0.25, dy - 0.25, dw + 0.5, h - dy + 0.25); x.fill();
    const gl = x.createLinearGradient(0, dy, 0, h); gl.addColorStop(0, "#e7f5ff"); gl.addColorStop(1, "#ffe3ef"); x.fillStyle = gl; archPath(x, dx0, dy, dw, h - dy); x.fill();
    x.strokeStyle = "#e64980"; x.lineWidth = 0.08; x.beginPath(); x.moveTo(w / 2, dy + 0.2); x.lineTo(w / 2, h); x.stroke(); x.fillStyle = "#e64980"; GF.heart(x, w / 2, dy + 1.3, 0.55); x.fillStyle = "#fcc419"; x.beginPath(); x.arc(w / 2 - 0.35, h - 1.4, 0.1, 0, 7); x.arc(w / 2 + 0.35, h - 1.4, 0.1, 0, 7); x.fill();
  });
  face(g, facade, W, H, 0, H / 2, FZ + 0.02);
  // ---- hông & lưng ----
  const sideT = skin(BD, H, 16, (x, w, h) => { bands(x, w, h); [[3.5, "nervous"], [9.0, "shy"], [15.5, "proud"], [21.5, "calm"]].forEach(([X, k]) => win(x, X, 4.0, 1.1, k)); });
  const sideT2 = skin(BD, H, 16, (x, w, h) => { bands(x, w, h); [[3.5, "tired"], [9.0, "lonely"], [15.5, "confused"], [21.5, "jealous"]].forEach(([X, k]) => win(x, X, 4.0, 1.1, k)); });
  face(g, sideT, BD, H, -W / 2 - 0.02, H / 2, BZ, -Math.PI / 2); face(g, sideT2, BD, H, W / 2 + 0.02, H / 2, BZ, Math.PI / 2);
  face(g, skin(W, H, 12, (x, w, h) => { bands(x, w, h); x.fillStyle = "#fff"; x.beginPath(); x.arc(w / 2, 4, 2.2, 0, 7); x.fill(); x.fillStyle = "#e64980"; GF.heart(x, w / 2, 4, 1.6); }), W, H, 0, H / 2, BZ - BD / 2 - 0.02, Math.PI);
  // ---- mái máng cong + gờ ----
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, BD + 0.6, 30, 1, false, Math.PI / 2, Math.PI), mat(0xb197fc)); roof.rotation.x = Math.PI / 2; roof.scale.set(W / 2 + 0.2, 1, 0.42 * W / 2); roof.position.set(0, H, BZ); roof.userData.flat = true; g.add(roof);
  lb(g, W + 0.5, 0.35, BD + 0.5, 0xe599f7, 0, H + 0.1, BZ).userData.flat = true;
  // ---- trái tim phát sáng + bóng đèn trên mái ----
  const topY = H + 0.42 * (W / 2 + 0.2);
  const heartM = new THREE.MeshBasicMaterial({ color: 0xff4d7d }), heartM2 = new THREE.MeshBasicMaterial({ color: 0xffa8c5 });
  const hg = new THREE.Group(); hg.position.set(-2.9, topY + 2.2, FZ - 4.5); g.add(hg); hg.userData.flag = true;
  const h1 = new THREE.Mesh(GF.heartGeo(5.0, 0.9, 0.25), heartM); h1.userData.flag = true; hg.add(h1);
  const h2 = new THREE.Mesh(GF.heartGeo(3.6, 0.3, 0), heartM2); h2.position.set(0.15, 0.2, 0.62); h2.userData.flag = true; hg.add(h2);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(3.6, 28), new THREE.MeshBasicMaterial({ color: 0xff8fb0, transparent: true, opacity: 0.22, depthWrite: false })); halo.position.set(0, 0, -0.6); halo.userData.flag = true; hg.add(halo);
  lb(g, 0.5, 2.6, 0.5, 0xe9ecef, -2.9, topY + 0.4, FZ - 4.5).userData.flat = true;
  const bg = new THREE.Group(); bg.position.set(3.7, topY + 2.9, FZ - 4.5); g.add(bg); bg.userData.flag = true;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(1.25, 18, 14), new THREE.MeshBasicMaterial({ color: 0xffe066 })); bulb.scale.set(1, 1.1, 1); bulb.userData.flag = true; bg.add(bulb);
  const bhalo = new THREE.Mesh(new THREE.CircleGeometry(2.6, 24), new THREE.MeshBasicMaterial({ color: 0xfff3a0, transparent: true, opacity: 0.25, depthWrite: false })); bhalo.position.z = -0.4; bhalo.userData.flag = true; bg.add(bhalo);
  [0.0, 0.3, 0.6].forEach(y => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.62 - y * 0.18, 0.62 - y * 0.18, 0.2, 10), mat(y === 0.3 ? 0x868e96 : 0xced4da)); r.position.y = -1.35 - y * 0.95 + 0.0; r.userData.flag = true; bg.add(r); });
  for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.3 + Math.PI / 2 - 0.2, ray = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.7, 0.05), new THREE.MeshBasicMaterial({ color: 0xffd43b })); ray.position.set(Math.cos(a) * 2.0, Math.sin(a) * 2.1 + 0.2, 0); ray.rotation.z = a - Math.PI / 2; ray.userData.flag = true; bg.add(ray); }
  lb(g, 0.5, 1.8, 0.5, 0xe9ecef, 3.7, topY + 0.2, FZ - 4.5).userData.flat = true;
  // ---- hiên 7 màu + 2 cột + bậc thềm ----
  const AZ = FZ + 1.5; RH.forEach((c, i) => lb(g, 1.0, 0.22, 3.0, c, -3.5 + i * 1.0 + 0.5 - 0.0, 4.55, AZ));
  [-3.3, 3.3].forEach(x => { lc(g, 0.22, 0.26, 4.4, 0xfff0f6, x, 2.2, FZ + 2.6, 12); lc(g, 0.34, 0.34, 0.2, 0xe599f7, x, 0.1, FZ + 2.6, 12); lc(g, 0.34, 0.34, 0.2, 0xe599f7, x, 4.4, FZ + 2.6, 12); });
  lb(g, 7.6, 0.14, 4.2, 0xe9e1ef, 0, 0.07, FZ + 2.0);
  [-2.6, 0, 2.6].forEach(x => { const lt = new THREE.Mesh(GF.heartGeo(0.5, 0.1, 0), new THREE.MeshBasicMaterial({ color: 0xff6b9d })); lt.position.set(x, 4.2, FZ + 3.0); lt.userData.flat = true; g.add(lt); });
  // ---- sân trước: bồn hoa, ghế, TƯỢNG HAI BÀN TAY ÔM TRÁI TIM ----
  [-5.4, 5.4].forEach((x, k) => { lc(g, 0.85, 0.7, 0.7, 0xf3ecf7, x, 0.35, FZ + 1.7, 14); lc(g, 0.75, 0.75, 0.1, 0x6b4a2f, x, 0.7, FZ + 1.7, 14);
    for (let i = 0; i < 9; i++) { const a = i * 2.4, rr = 0.15 + (i % 3) * 0.2, s = new THREE.Mesh(new THREE.SphereGeometry(0.2 + (i % 2) * 0.05, 7, 5), mat([0xff6b9d, 0xffd43b, 0xff922b, 0xb197fc, 0xffffff][(i + k) % 5])); s.position.set(x + Math.cos(a) * rr * 2, 0.95 + (i % 3) * 0.12, FZ + 1.7 + Math.sin(a) * rr * 2); g.add(s); }
    const bs = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), mat(0x37b24d)); bs.scale.y = 0.7; bs.position.set(x, 0.85, FZ + 1.7); g.add(bs); });
  [-8.4].forEach(x => { lb(g, 2.4, 0.12, 0.7, 0xb08968, x, 0.55, FZ + 2.4); lb(g, 2.4, 0.6, 0.1, 0xb08968, x, 0.95, FZ + 2.7); [-1, 1].forEach(s => lb(g, 0.12, 0.55, 0.6, 0x7f5539, x + s * 1.0, 0.28, FZ + 2.4)); });
  const SX = 7.6, SZ = FZ + 2.2;   // tượng
  lc(g, 1.15, 1.3, 0.7, 0xf3ecf7, SX, 0.35, SZ, 20); lc(g, 0.95, 0.95, 0.1, 0xe599f7, SX, 0.75, SZ, 20);
  const hand = (s) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf1e4d8)); m.scale.set(0.8, 0.2, 0.46); m.position.set(SX + s * 0.38, 1.05, SZ); m.rotation.z = -s * 0.5; g.add(m);
    for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(1, 7, 5), mat(0xf1e4d8)); f.scale.set(0.2, 0.12, 0.09); f.position.set(SX + s * (0.95 + i * 0.03) , 1.34 + i * 0.0, SZ - 0.27 + i * 0.18); f.rotation.z = -s * 0.9; g.add(f); } };
  hand(-1); hand(1);
  const sh = new THREE.Mesh(GF.heartGeo(1.5, 0.45, 0.1), new THREE.MeshBasicMaterial({ color: 0xff4d7d })); sh.position.set(SX, 2.0, SZ); sh.userData.flag = true; g.add(sh);
  const tag = textPlate("Be kind to your heart", 3.4, 0.4, "#862e9c", "#fff0f6"); tag.position.set(SX, 0.5, SZ + 1.3); tag.rotation.x = -0.2; g.add(tag);
  MIND_GFX.P = P; MIND_GFX.pulse = { hg, bg, sh, halo, bhalo };
  return { solids: [[0, BZ, W / 2, BD / 2], [-3.3, FZ + 2.6, 0.3, 0.3], [3.3, FZ + 2.6, 0.3, 0.3], [-5.4, FZ + 1.7, 0.9, 0.9], [5.4, FZ + 1.7, 0.9, 0.9], [-8.4, FZ + 2.4, 1.3, 0.45], [SX, SZ, 1.2, 1.2]],
    door: [0, D / 2 + 1.5], map: [[0, BZ, W, BD]] };
};
TICKS.push((dt, t) => {   // trái tim đập nhịp, bóng đèn chớp nhẹ (chỉ khi ở ngoài trời, gần toà nhà)
  const P = MIND_GFX.P, S = MIND_GFX.pulse; if (!P || !P.ext || !S.hg || room || Math.hypot(player.position.x - P.x, player.position.z - P.z) > 80) return;
  const b = 1 + Math.max(0, Math.sin(t * 3.2)) * 0.07 + Math.max(0, Math.sin(t * 3.2 - 0.9)) * 0.03;
  S.hg.scale.setScalar(b); S.hg.rotation.y = Math.sin(t * 0.5) * 0.25; S.sh.scale.setScalar(1 + Math.max(0, Math.sin(t * 3.2)) * 0.08); S.sh.rotation.y += dt * 0.8;
  S.halo.material.opacity = 0.18 + Math.max(0, Math.sin(t * 3.2)) * 0.12; S.bhalo.material.opacity = 0.2 + (Math.sin(t * 2.1) * 0.5 + 0.5) * 0.15; S.bg.rotation.z = Math.sin(t * 0.9) * 0.06;
});
