/* EnglishVerse – nội thất HEART & MIND CENTER (layout: "mindhall", 66 × 66 m, cao 14 m, sảnh sáng, 01/12 đợt 4). Mỗi nơi 1 file (xem docs/TEAM.md).
   Học từ vựng CẢM XÚC & TÍNH CÁCH (55 món, VOCAB.mindcenter) + cách bình tĩnh + kết bạn tử tế. Toạ độ rx / rz tính từ giữa phòng; cửa (lối ra) ở rz +33, chỗ vào ở rz +28,5.
   Tường vẽ tranh (dải cầu vồng, mặt cười mờ) qua wall(); đi từ cửa vào:
     SẢNH (rz 12…30): thảm 7 màu dẫn vào MOOD METER dưới sàn (4 màu: vàng / đỏ / xanh lá / xanh dương), quầy đón Ms. Hope, kệ sách "Feelings Library" dọc tường nam, tủ gương biểu cảm tường đông.
     GIỮA: tượng TRÁI TIM + BÓNG ĐÈN Ý TƯỞNG (rz +7, xoay, hoa giấy bay lên), BÁNH XE CẢM XÚC (rz −4, xoay chậm).
     emotions   (tây-bắc, rx −31…−9, rz −30…−5): 20 mặt cảm xúc 3D (đĩa nổi trên bệ, 5 cột × 4 hàng): happy … disappointed (tính từ).
     personality(đông-bắc, rx 9…32, rz −30…−7): 18 huy hiệu tính cách trên bệ (6 cột × 3 hàng); hàng cuối là 3 CẶP ĐỐI LẬP: hard-working / lazy, generous / selfish, kind / rude.
     calm       (giữa-bắc, vòng cung quanh (0, −23)): 9 công cụ bình tĩnh quanh thảm có QUẢ CẦU THỞ phồng – xẹp (4 s hít vào, 4 s thở ra), 2 ghế lười.
     friends    (tây-nam, rx −31…−11, rz 3…22): 8 hành động tử tế: share, say sorry, thank you, listen, take turns, smile, compliment, forgive.
   MỖI MÓN = cột biển + đĩa màu + ❓ trước mô hình; anchors tự khớp theo TỪ (reg[khu][từ]); chỗ đứng cách mô hình ~2,8 m.
   Mặt cảm xúc: 1 ảnh ghép (MIND_GFX.faceAtlas, vẽ ở parts/exteriors/mindcenter.js) dán lên 20 đĩa → gộp khối 1 lần vẽ. Vật chuyển động (P.dyn, flag = true): tim + đèn, bánh xe, quả cầu thở, hoa giấy (InstancedMesh). */
const MIND_HALL = (function () {
  let A = null; const DUM = new THREE.Object3D();
  const PI = Math.PI, GF = MIND_GFX;
  const PERS = [   // [từ, emoji, màu nền huy hiệu] – thứ tự = thứ tự đặt (hàng 1, 2, 3; hàng 3 là 3 cặp đối lập)
    ["friendly", "👋", "#ffe066"], ["brave", "🦁", "#ffa94d"], ["honest", "⚖️", "#74c0fc"], ["funny", "😂", "#ffd43b"], ["polite", "🎩", "#b197fc"], ["patient", "⏳", "#8ce99a"],
    ["helpful", "🤲", "#63e6be"], ["creative", "🎨", "#ff9ecb"], ["careful", "🔎", "#91a7ff"], ["curious", "🐱", "#ffc078"], ["cheerful", "🌞", "#ffe066"], ["clever", "🧠", "#faa2c1"],
    ["hard-working", "🐝", "#ffd43b"], ["lazy", "🦥", "#ced4da"], ["generous", "🎁", "#ff8787"], ["selfish", "🙅", "#ced4da"], ["kind", "🤗", "#ffc9de"], ["rude", "🙄", "#ced4da"]];
  const EMO_COL = k => parseInt(GF.FACES[k].c.slice(1), 16);
  function wall(len, h) {   // tường: hồng nhạt, dải cầu vồng thấp, mặt cười mờ khổng lồ, hàng trái tim
    const t = skin(16, h, 14, (x, w, hh) => {
      const gr = x.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, "#fff7fb"); gr.addColorStop(0.7, "#ffeaf4"); gr.addColorStop(1, "#ffe3f1"); x.fillStyle = gr; x.fillRect(0, 0, w, hh);
      x.globalAlpha = 0.5; [[3.2, 5.0, 1.6, "happy"], [8.0, 8.4, 1.3, "calm"], [12.6, 4.6, 1.5, "surprised"]].forEach(([X, Y, r, k]) => GF.drawFace(x, X, Y, r, k)); x.globalAlpha = 1;
      x.fillStyle = "rgba(230,73,128,.35)"; for (let i = 0; i < 8; i++) GF.heart(x, 1 + i * 2, 1.4, 0.35);
      ["#ff8787", "#ffa94d", "#ffe066", "#8ce99a", "#74c0fc", "#91a7ff", "#d0a0f0"].forEach((c, i) => { x.fillStyle = c; x.fillRect(0, hh - 3.0 + i * 0.28, w, 0.29); });
      x.fillStyle = "#f3ecf7"; x.fillRect(0, hh - 1.04, w, 1.04); x.fillStyle = "#d9c7e8"; x.fillRect(0, hh - 1.08, w, 0.06); });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(len / 16, 1); return new THREE.MeshLambertMaterial({ map: t, emissive: 0x3a2a38 });
  }
  function furnish(P, g, cx, cz, W, D) {
    const S = P.room.solids, HW = W / 2, HD = D / 2, H = (P.size || {}).h || 14, DW = 0x7f5539, WOOD = 0xb08968;
    const R = new THREE.Group(); R.position.set(cx, 0, cz); g.add(R);
    const gSph = {}, gCyl = {}, gCone = {}, gBox = new THREE.BoxGeometry(1, 1, 1), gPl = new THREE.PlaneGeometry(1, 1), gCirc = new THREE.CircleGeometry(1, 40);
    const sphG = s => gSph[s] || (gSph[s] = new THREE.SphereGeometry(1, s, Math.max(4, s - 2)));
    const cylG = (a, b, s) => { const k = a + "|" + b + "|" + s; return gCyl[k] || (gCyl[k] = new THREE.CylinderGeometry(a, b, 1, s)); };
    const coneG = s => gCone[s] || (gCone[s] = new THREE.ConeGeometry(1, 1, s));
    const put = (geo, c, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(geo, typeof c === "number" ? mat(c) : c); m.position.set(x, y, z); m.scale.set(sx, sy, sz); R.add(m); return m; };
    const B = (w, h, d, c, x, y, z) => put(gBox, c, x, y, z, w, h, d);
    const Cy = (rt, rb, h, c, x, y, z, seg) => put(cylG(rt, rb, seg || 12), c, x, y, z, 1, h, 1);
    const Sp = (r, c, x, y, z, sy, seg, sx, sz) => put(sphG(seg || 10), c, x, y, z, r * (sx || 1), r * (sy || 1), r * (sz || sx || 1));
    const Co = (r, h, c, x, y, z, seg) => put(coneG(seg || 8), c, x, y, z, r, h, r);
    const tilt = (m, rx, ry, rz) => { m.rotation.set(rx || 0, ry || 0, rz || 0); return m; };
    const sol = (x, z, hw, hd) => S.push({ x: cx + x, z: cz + z, hw, hd });
    const flatM = (geo, m, x, z, y, sx, sz) => { const o = new THREE.Mesh(geo, m); o.rotation.x = -PI / 2; o.position.set(x, y, z); o.scale.set(sx || 1, sz || 1, 1); o.userData.flat = true; R.add(o); return o; };
    const rect = (c, x, z, w, d, y) => flatM(gPl, mat(c), x, z, y || 0.02, w, d), disc = (c, x, z, r, y) => flatM(gCirc, mat(c), x, z, y || 0.03, r, r);
    const plate = (text, w, h, bg, fg, x, y, z, ry) => { const p = textPlate(text, w, h, bg, fg); p.position.set(x, y, z); p.rotation.y = ry || 0; R.add(p); return p; };
    const dyn = new THREE.Group(); R.add(dyn); P.dyn = dyn;
    const RH = [0xff8787, 0xffa94d, 0xffe066, 0x8ce99a, 0x74c0fc, 0x91a7ff, 0xd0a0f0];
    const ZC = { emotions: 0xe64980, personality: 0x37b24d, calm: 0x15aabf, friends: 0xf59f00 };

    // ---------- chất liệu / ảnh ghép ----------
    const faceTex = GF.atlas(5, 4, 20, 128, (x, i, c) => GF.drawFace(x, c / 2, c / 2, c * 0.47, GF.EMO_KEYS[i]));
    const faceM = new THREE.MeshBasicMaterial({ map: faceTex });
    const medalTex = GF.atlas(6, 3, 18, 128, (x, i, c) => { x.fillStyle = PERS[i][2]; x.beginPath(); x.arc(c / 2, c / 2, c * 0.47, 0, 7); x.fill(); x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = c * 0.05; x.beginPath(); x.arc(c / 2, c / 2, c * 0.4, 0, 7); x.stroke();
      x.font = c * 0.5 + "px system-ui, 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji'"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(PERS[i][1], c / 2, c / 2 + c * 0.04); });
    const medalM = new THREE.MeshBasicMaterial({ map: medalTex });
    const boardM = tex => new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });

    // ---------- NỀN: thảm cầu vồng + mood meter + tấm sàn các khu ----------
    rect(0xffe3ec, -20.4, -17.6, 24, 26); rect(0xe3f7e3, 20.6, -18.2, 23.6, 22.6); rect(0xfff3bf, -21.2, 12.8, 22.4, 18.6);
    disc(0xd3f9d8, 0, -23, 9.4, 0.025); disc(0x96f2d7, 0, -23, 2.7, 0.035); disc(0xc5f6fa, 0, -23, 2.2, 0.04);
    RH.forEach((c, i) => rect(c, -1.5 + i * 0.5 + 0.25, 21, 0.5, 16, 0.03));
    { const mt = skin(10, 10, 40, (x, w, h) => { const q = [["#ffe066", "HAPPY · EXCITED", "😊", 0, 0], ["#ff8787", "ANGRY · WORRIED", "😠", 1, 0], ["#8ce99a", "CALM · RELAXED", "😌", 0, 1], ["#74c0fc", "SAD · TIRED", "😢", 1, 1]];
        q.forEach(([c, t, e, qx, qy]) => { x.fillStyle = c; x.fillRect(qx * w / 2, qy * h / 2, w / 2, h / 2); x.fillStyle = "rgba(60,40,20,.85)"; x.textAlign = "center"; x.textBaseline = "middle"; const X = qx * w / 2 + w / 4 + (qx ? -0.25 : 0.25); x.font = "0.75px system-ui, 'Noto Color Emoji', sans-serif"; x.fillText(e, X, qy ? 7.9 : 2.1); x.font = "bold 0.3px system-ui, sans-serif"; x.fillText(t, X, qy ? 6.75 : 3.25); });
        x.strokeStyle = "#fff"; x.lineWidth = 0.12; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); });
      const m = flatM(new THREE.CircleGeometry(5.2, 40), new THREE.MeshBasicMaterial({ map: mt }), 0, 19, 0.045); const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + (uv.getX(i) - 0.5) * 1.0, 0.5 + (uv.getY(i) - 0.5) * 1.0);
      plate("MOOD METER · How do you feel today?", 8, 0.7, "#862e9c", "#fff0f6", 0, 0.05, 25.0, 0).rotation.x = -PI / 2; }
    { const rg = flatM(new THREE.RingGeometry(5.2, 5.5, 40), mat(0xffffff), 0, 19, 0.05); }

    // ---------- bunting treo trần (1 khối, màu đỉnh) ----------
    { const pos = [], col = [], c = new THREE.Color(), RC = [0xff8787, 0xffa94d, 0xffe066, 0x8ce99a, 0x74c0fc, 0x91a7ff, 0xd0a0f0];
      [[-30, 30, 11.2, 0.8], [-30, 30, 12.3, -0.5], [-31, 31, 11.4, 1.0]].forEach(([x0, x1, y0, sag], si) => { const z = [-12, 12, 0][si], n = 36;
        for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, X = x0 + (x1 - x0) * u, Y = y0 - Math.sin(u * PI) * 1.4 * (si === 2 ? -0.1 : 1) - 0, w = 0.5; c.setHex(RC[(i + si * 2) % 7]); const tri = [[X - w, Y, z], [X + w, Y, z], [X, Y - 1.0, z]]; tri.forEach(p => { pos.push(p[0], p[1], p[2]); col.push(c.r, c.g, c.b); }); } });
      const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      const bm = new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); bm.userData.flat = true; R.add(bm); }

    // ---------- phụ kiện chung ----------
    const reg = {};
    const mark = (zone, w, mx, mz, sx, sz) => { B(0.08, 1.5, 0.08, 0xffffff, mx, 0.75, mz); const d1 = Cy(0.46, 0.46, 0.05, 0xffffff, mx, 1.8, mz, 14); d1.rotation.x = PI / 2; const d2 = Cy(0.38, 0.38, 0.09, ZC[zone], mx, 1.8, mz, 14); d2.rotation.x = PI / 2; (reg[zone] = reg[zone] || {})[w] = [cx + mx, 1.85, cz + mz + 0.1, cx + sx, cz + sz]; };
    const plot = (zone, w, x, z, my, sd) => mark(zone, w, x, z + (my || 1.5), x, z + (sd || 2.8));
    const gantry = (text, col, x, z, span) => { [-1, 1].forEach(s => { B(0.3, 4.4, 0.3, 0xffffff, x + s * span / 2, 2.2, z); Sp(0.3, col, x + s * span / 2, 4.5, z, 1, 8); sol(x + s * span / 2, z, 0.25, 0.25); }); B(span, 0.18, 0.18, 0xffffff, x, 4.3, z); plate(text, span - 0.8, 0.95, "#" + ("000000" + col.toString(16)).slice(-6), "#ffffff", x, 3.7, z + 0.12, 0); };
    const plant = (x, z, s) => { Cy(0.5 * s, 0.38 * s, 0.8 * s, 0xc2410c, x, 0.4 * s, z, 10); Cy(0.52 * s, 0.52 * s, 0.05, 0x5c3a21, x, 0.8 * s, z, 10); for (let i = 0; i < 5; i++) Sp(0.55 * s, i % 2 ? 0x2f9e44 : 0x37b24d, x + Math.cos(i * 1.26) * 0.35 * s, 1.4 * s + (i % 2) * 0.4 * s, z + Math.sin(i * 1.26) * 0.35 * s, 1.15, 7); sol(x, z, 0.5 * s, 0.5 * s); };
    const bench = (x, z, w, ry) => { const q = new THREE.Group(); q.position.set(x, 0, z); q.rotation.y = ry || 0; R.add(q); const add = (gm, c, px, py, pz, sx, sy, sz) => { const m = new THREE.Mesh(gm, mat(c)); m.position.set(px, py, pz); m.scale.set(sx, sy, sz); q.add(m); }; add(gBox, WOOD, 0, 0.5, 0, w, 0.1, 0.6); add(gBox, WOOD, 0, 0.85, -0.25, w, 0.5, 0.08); [-1, 1].forEach(s => add(gBox, DW, s * (w / 2 - 0.12), 0.25, 0, 0.1, 0.5, 0.5)); const sw = Math.abs(Math.sin(ry || 0)) > 0.7; sol(x, z, sw ? 0.4 : w / 2, sw ? w / 2 : 0.4); };

    // ---------- SẢNH: quầy đón, cây, ghế, kệ sách, tủ gương ----------
    B(3.2, 1.1, 1.0, 0xfff0f6, -12, 0.55, 24.2); B(3.4, 0.12, 1.2, 0xe599f7, -12, 1.15, 24.2); B(3.2, 0.3, 1.02, 0xe64980, -12, 0.2, 24.2); sol(-12, 24.2, 1.7, 0.6);
    plate("WELCOME · Ask me!", 2.6, 0.5, "#e64980", "#ffffff", -12, 1.6, 24.8, 0);
    [[-29, 29], [29, 29], [-31, 1], [31, 1], [-31, -31], [31, -31], [-9.5, -31], [9.5, -31], [-31, 24], [-8, 14]].forEach(([x, z], i) => plant(x, z, i % 3 ? 1.3 : 1.7));
    bench(-24, 25.6, 3, 0); bench(24, 25.6, 3, 0); bench(-4.6, 11.5, 2.4, PI); bench(4.6, 11.5, 2.4, PI);
    { const shT = skin(4, 3, 44, (x, w, h) => { x.fillStyle = "#f1d9b8"; x.fillRect(0, 0, w, h); const bc = ["#ff8787", "#ffa94d", "#ffe066", "#8ce99a", "#74c0fc", "#91a7ff", "#e599f7", "#ff9ecb"];
        for (let r = 0; r < 3; r++) { x.fillStyle = "#b08968"; x.fillRect(0, r * 1.0 + 0.9, w, 0.1); let px = 0.12; for (let i = 0; i < 16; i++) { const bw = 0.14 + ((i * 7 + r * 3) % 4) * 0.04, bh = 0.55 + ((i * 5 + r) % 4) * 0.08; x.fillStyle = bc[(i * 3 + r * 5) % 8]; x.fillRect(px, r * 1.0 + 0.9 - bh, bw, bh); px += bw + 0.03; if (px > w - 0.3) break; } }
        x.fillStyle = "#7f5539"; x.fillRect(0, 0, 0.1, h); x.fillRect(w - 0.1, 0, 0.1, h); x.fillRect(0, h - 0.1, w, 0.1); }), shM = new THREE.MeshBasicMaterial({ map: shT });
      [-26.8, -22.6, -18.4, -14.2, -10, 10, 14.2, 18.4, 22.6, 26.8].forEach(x => { B(4, 3.2, 0.7, WOOD, x, 1.6, HD - 0.5); const p = put(gPl, shM, x, 1.6, HD - 0.87, 3.9, 3.0, 1); p.rotation.y = PI; p.userData.flat = true; sol(x, HD - 0.5, 2.0, 0.45); });
      plate("FEELINGS LIBRARY 📚", 6, 0.8, "#862e9c", "#fff0f6", 18.4, 4.6, HD - 0.88, PI); plate("STORY CORNER 📖", 6, 0.8, "#e64980", "#fff0f6", -18.4, 4.6, HD - 0.88, PI); }
    { const mirT = skin(3.2, 4.4, 50, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#eaf6ff"); gr.addColorStop(0.5, "#cfe9fb"); gr.addColorStop(1, "#e6f4ff"); x.fillStyle = gr; archPath(x, 0.15, 0.15, w - 0.3, h - 0.15); x.fill(); x.fillStyle = "rgba(255,255,255,.55)"; x.save(); x.rotate(0.5); x.fillRect(1.6, -1, 0.35, 8); x.fillRect(2.3, -1, 0.15, 8); x.restore();
        x.strokeStyle = "#e64980"; x.lineWidth = 0.12; archPath(x, 0.1, 0.1, w - 0.2, h - 0.1); x.stroke(); x.fillStyle = "#862e9c"; x.textAlign = "center"; x.font = "bold 0.32px system-ui, sans-serif"; x.fillText("MAKE A", w / 2, h - 1.45); x.fillText("FACE!", w / 2, h - 1.1); }), mM = new THREE.MeshBasicMaterial({ map: mirT, transparent: true });
      [6, 13, 20].forEach((z, i) => { B(0.3, 4.9, 3.7, 0xe599f7, HW - 0.2, 2.45, z); const p = put(gPl, mM, HW - 0.38, 2.5, z, 3.2, 4.4, 1); p.rotation.y = -PI / 2; p.userData.flat = true; sol(HW - 0.6, z, 0.4, 1.9); });
      plate("EXPRESSION MIRRORS 🪞", 6, 0.8, "#862e9c", "#fff0f6", HW - 0.4, 6.0, 13, -PI / 2); }
    // bàn đọc sách tròn + ghế đẩu
    Cy(1.4, 1.4, 0.12, 0xfff0f6, 21, 0.75, 14, 20); Cy(0.2, 0.3, 0.75, WOOD, 21, 0.38, 14, 8); sol(21, 14, 1.5, 1.5); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + 0.5, sx = 21 + Math.cos(a) * 2.2, sz = 14 + Math.sin(a) * 2.2; Cy(0.35, 0.3, 0.5, [0xff8787, 0x74c0fc, 0xffe066, 0x8ce99a][i], sx, 0.25, sz, 10); sol(sx, sz, 0.4, 0.4); }
    disc(0xffd8a8, 21, 14, 3.6, 0.03); [[29, 9.5, 0x74c0fc], [29.5, 16.5, 0xff9ecb], [27, 21.5, 0xffe066]].forEach(([x, z, c]) => { Sp(0.8, c, x, 0.4, z, 0.55, 10, 1, 1); sol(x, z, 0.8, 0.8); }); plant(14, 11, 1.4); plant(30.5, 26, 1.5);
    Sp(0.12, 0xff6b9d, 20.6, 0.92, 13.6, 0.5, 6, 1.6, 1); Sp(0.12, 0x4dabf7, 21.4, 0.92, 14.3, 0.5, 6, 1.4, 1);

    // ---------- TRÁI TIM + BÓNG ĐÈN giữa phòng ----------
    { const hx = 0, hz = 7; [7, 6, 5, 4, 3, 2, 1].forEach((k, i) => disc(RH[i], hx, hz, 2.2 + k * 0.42, 0.034 + i * 0.002));
      Cy(2.2, 2.4, 0.5, 0xfff0f6, hx, 0.25, hz, 28); Cy(1.7, 1.9, 0.4, 0xe599f7, hx, 0.7, hz, 28); Cy(0.45, 0.6, 1.2, 0xfff0f6, hx, 1.5, hz, 14); Cy(0.8, 0.5, 0.3, 0xe64980, hx, 2.2, hz, 14); sol(hx, hz, 2.3, 2.3);
      plate("HEART & MIND", 3.4, 0.55, "#e64980", "#ffffff", hx, 0.45, hz + 2.45, 0).rotation.x = -0.15;
      const hg = new THREE.Group(); hg.position.set(hx, 4.7, hz); dyn.add(hg); hg.userData.flag = true;
      const h1 = new THREE.Mesh(GF.heartGeo(3.6, 1.0, 0.3), new THREE.MeshBasicMaterial({ color: 0xff4d7d })); h1.userData.flag = true; hg.add(h1);
      const h2 = new THREE.Mesh(GF.heartGeo(2.6, 0.2, 0), new THREE.MeshBasicMaterial({ color: 0xffb3cb })); h2.position.set(0.1, 0.15, 0.78); h2.userData.flag = true; hg.add(h2);
      const bg = new THREE.Group(); bg.position.set(hx, 8.7, hz); dyn.add(bg); bg.userData.flag = true;
      const bu = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe066 })); bu.scale.y = 1.1; bu.userData.flag = true; bg.add(bu);
      const hl = new THREE.Mesh(new THREE.CircleGeometry(2.0, 24), new THREE.MeshBasicMaterial({ color: 0xfff3a0, transparent: true, opacity: 0.28, depthWrite: false })); hl.userData.flag = true; hl.position.z = -0.1; bg.add(hl);
      [0, 1, 2].forEach(i => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.42 - i * 0.08, 0.42 - i * 0.08, 0.16, 10), mat(i === 1 ? 0x868e96 : 0xced4da)); r.position.y = -1.15 - i * 0.2; r.userData.flag = true; bg.add(r); });
      for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, ray = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.45, 0.04), new THREE.MeshBasicMaterial({ color: 0xffd43b })); ray.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.6, 0); ray.rotation.z = a - PI / 2; ray.userData.flag = true; bg.add(ray); }
      const neck = Cy(0.05, 0.05, 1.9, 0xfff3a0, hx, 6.3, hz, 6); neck.userData.flag = true; dyn.add(neck); R.remove(neck);
      const conf = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.16, 0.02), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), 60); conf.frustumCulled = false; conf.userData.flag = true; dyn.add(conf);
      const cc = new THREE.Color(); for (let i = 0; i < 60; i++) conf.setColorAt(i, cc.setHex([0xff8787, 0xffa94d, 0xffe066, 0x8ce99a, 0x74c0fc, 0xb197fc, 0xff9ecb][i % 7]));
      A = { P, cx, cz, hg, bg, hl, conf, hx, hz, orb: null, wheel: null, ring: null };
    }

    // ---------- BÁNH XE CẢM XÚC (xoay chậm) ----------
    { const wx = 0, wz = -4, WL = [["happy", "😊", "#ffd43b"], ["excited", "🤩", "#ff9ecb"], ["angry", "😠", "#ff6b6b"], ["scared", "😨", "#b197fc"], ["sad", "😢", "#74c0fc"], ["tired", "😴", "#748ffc"], ["calm", "😌", "#8ce99a"], ["proud", "🏅", "#ffa94d"]];
      Cy(1.5, 1.7, 0.5, 0xfff0f6, wx, 0.25, wz, 24); Cy(0.4, 0.5, 3.7, 0xe599f7, wx, 2.35, wz - 0.7, 12); sol(wx, wz, 1.7, 1.7);
      const wt = skin(6, 6, 80, (x, w, h) => { const c = w / 2, r = c - 0.12; WL.forEach(([k, e, col], i) => { const th = -PI / 2 + i * PI / 4; x.fillStyle = col; x.beginPath(); x.moveTo(c, c); x.arc(c, c, r, th - PI / 8, th + PI / 8); x.closePath(); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = 0.07; x.stroke();
          x.save(); x.translate(c, c); x.rotate(th); x.fillStyle = "#3b2a1a"; x.font = "bold 0.4px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(k.toUpperCase(), r * 0.56, 0); x.font = "0.7px system-ui, 'Apple Color Emoji', 'Noto Color Emoji'"; x.fillText(e, r * 0.86, 0.04); x.restore(); });
        x.fillStyle = "#fff"; x.beginPath(); x.arc(c, c, 0.5, 0, 7); x.fill(); x.fillStyle = "#e64980"; GF.heart(x, c, c, 0.34); x.strokeStyle = "#862e9c"; x.lineWidth = 0.14; x.beginPath(); x.arc(c, c, r + 0.04, 0, 7); x.stroke(); });
      const wg = new THREE.Group(); wg.position.set(wx, 4.7, wz); dyn.add(wg); wg.userData.flag = true;
      const wm = new THREE.Mesh(new THREE.CircleGeometry(2.9, 48), new THREE.MeshBasicMaterial({ map: wt, side: THREE.DoubleSide })); wm.userData.flag = true; wg.add(wm);
      const ptr = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.7, 4), mat(0xe03131)); ptr.rotation.x = PI; ptr.position.set(wx, 7.95, wz + 0.1); R.add(ptr);
      plate("SPIN THE WHEEL · Name your feeling!", 4.4, 0.55, "#862e9c", "#ffffff", wx, 0.95, wz + 1.75, 0).rotation.x = -0.15; A.wheel = wg; }

    // ---------- EMOTIONS: 20 mặt cảm xúc 3D ----------
    const EX = [-29, -24.5, -20, -15.5, -11], EZ = [-27, -21, -15, -9];
    GF.EMO_KEYS.forEach((k, i) => { const x = EX[i % 5], z = EZ[Math.floor(i / 5)], c = EMO_COL(k);
      disc(c, x, z, 1.5, 0.045); Cy(0.55, 0.7, 0.9, c, x, 0.45, z, 14); Cy(0.12, 0.12, 0.6, 0xffffff, x, 1.15, z, 8); sol(x, z, 0.8, 0.8);
      const pk = Cy(0.88, 0.88, 0.42, c, x, 2.05, z, 20); pk.rotation.x = PI / 2; const rim = Cy(0.95, 0.95, 0.1, 0xffffff, x, 2.05, z - 0.18, 20); rim.rotation.x = PI / 2;
      const fc = new THREE.Mesh(GF.circleGeo(0.8, i, 5, 4, 28), faceM); fc.position.set(x, 2.05, z + 0.225); R.add(fc); fc.userData.flat = true;
      plot("emotions", k, x, z); });
    plate("EMOTION ROOM · Name your feelings", 14, 1.6, "#c2255c", "#fff0f6", -HW + 0.1, 8.2, -17.6, PI / 2); gantry("EMOTION ROOM", 0xc2255c, -20, -3.6, 9);

    // ---------- PERSONALITY: 18 huy hiệu tính cách ----------
    const PX = [11.5, 15.3, 19.1, 22.9, 26.7, 30.5], PZ = [-26, -19, -12];
    PERS.forEach((p, i) => { const x = PX[i % 6], z = PZ[Math.floor(i / 6)], neg = p[2] === "#ced4da", col = neg ? 0x868e96 : 0x37b24d;
      disc(neg ? 0xdee2e6 : 0xb2f2bb, x, z, 1.5, 0.045); Cy(0.7, 0.8, 0.7, col, x, 0.35, z, 14); Cy(0.3, 0.3, 1.1, 0xf5c542, x, 1.25, z, 10); sol(x, z, 0.8, 0.8);
      const gold = Cy(0.82, 0.82, 0.16, 0xf5c542, x, 2.35, z, 20); gold.rotation.x = PI / 2; const md = new THREE.Mesh(GF.circleGeo(0.72, i, 6, 3, 28), medalM); md.position.set(x, 2.35, z + 0.09); R.add(md); md.userData.flat = true; Sp(0.14, 0xff6b9d, x, 3.3, z, 1, 6);
      plot("personality", p[0], x, z); });
    plate("PERSONALITY GARDEN · What are you like?", 14, 1.6, "#2b8a3e", "#f4fff0", HW - 0.1, 8.2, -18.2, -PI / 2); gantry("PERSONALITY GARDEN", 0x2b8a3e, 20.6, -3.6, 9);
    plate("OPPOSITES ↔ Which one is kind?", 8, 0.7, "#868e96", "#ffffff", 20.6, 0.05, -8.1, 0).rotation.x = -PI / 2;

    // ---------- CALM CORNER: 9 công cụ bình tĩnh quanh thảm thở ----------
    { const CC = [0, -23], N = 9, calm = [
        ["deep breath", (x, z) => { Cy(0.5, 0.6, 0.8, 0x15aabf, x, 0.4, z, 12); [-1, 1].forEach(s => Sp(0.4, 0xffa8a8, x + s * 0.34, 1.6, z, 1.5, 9, 0.9, 0.7)); Cy(0.07, 0.07, 0.7, 0xe9ecef, x, 2.1, z, 6); [-1, 1].forEach(s => tilt(Cy(0.04, 0.04, 0.4, 0xe9ecef, x + s * 0.15, 1.95, z, 5), 0, 0, -s * 0.6)); }],
        ["hug", (x, z) => { B(0.9, 0.5, 0.8, 0xc2410c, x, 0.25, z); Sp(0.5, 0xc08552, x, 1.0, z, 1.05, 9); Sp(0.38, 0xc08552, x, 1.75, z + 0.05, 1, 9); [-1, 1].forEach(s => { Sp(0.14, 0xc08552, x + s * 0.3, 2.05, z, 1, 6); Sp(0.07, 0x3b2a1a, x + s * 0.14, 1.82, z + 0.33, 1, 5); Sp(0.12, 0xc08552, x + s * 0.28, 1.0 + 0.0, z + 0.62, 1, 6, 1, 1.6); tilt(Cy(0.12, 0.12, 0.75, 0xc08552, x + s * 0.7, 1.0, z + 0.2, 8), 0, 0, -s * 0.5); }); Sp(0.17, 0xe8c9a0, x, 1.65, z + 0.36, 0.8, 7); Sp(0.06, 0x3b2a1a, x, 1.7, z + 0.5, 1, 5); }],
        ["journal", (x, z) => { B(1.2, 0.08, 0.8, WOOD, x, 0.75, z); [-1, 1].forEach(s => { B(0.08, 0.75, 0.7, DW, x + s * 0.55, 0.37, z); }); tilt(B(0.52, 0.05, 0.7, 0xffffff, x - 0.27, 0.86, z), 0, 0, 0.04); tilt(B(0.52, 0.05, 0.7, 0xffffff, x + 0.27, 0.86, z), 0, 0, -0.04); B(1.1, 0.04, 0.78, 0xe64980, x, 0.81, z); for (let i = 0; i < 4; i++) { B(0.4, 0.015, 0.02, 0x74c0fc, x - 0.27, 0.9, z - 0.25 + i * 0.15); B(0.4, 0.015, 0.02, 0x74c0fc, x + 0.27, 0.9, z - 0.25 + i * 0.15); } tilt(Cy(0.03, 0.03, 0.55, 0xffd43b, x + 0.55, 0.95, z + 0.25, 6), 0, 0, 1.2); sol(x, z, 0.65, 0.45); }],
        ["stress ball", (x, z) => { Cy(0.5, 0.6, 0.9, 0x15aabf, x, 0.45, z, 12); Sp(0.5, 0xff6b6b, x, 1.45, z, 0.85, 12); for (let i = 0; i < 6; i++) { const a = i * 1.05; Sp(0.1, 0xff8787, x + Math.cos(a) * 0.42, 1.45 + (i % 2) * 0.12, z + Math.sin(a) * 0.42, 1, 6); } Sp(0.22, 0xffa8a8, x - 0.15, 1.75, z + 0.2, 0.5, 6); }],
        ["music", (x, z) => { Cy(0.5, 0.6, 0.9, 0x15aabf, x, 0.45, z, 12); const hb = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.07, 6, 16, PI), mat(0x343a40)); hb.position.set(x, 1.35, z); R.add(hb); [-1, 1].forEach(s => { Cy(0.23, 0.23, 0.2, 0xff6b6b, x + s * 0.5, 1.35, z, 12).rotation.z = PI / 2; Cy(0.15, 0.15, 0.22, 0x495057, x + s * 0.5, 1.35, z, 10).rotation.z = PI / 2; });
          [[0.7, 2.1, 0.2], [-0.6, 2.4, -0.1]].forEach(([dx, y, dz]) => { Sp(0.1, 0x862e9c, x + dx, y, z + dz, 0.8, 6); Cy(0.02, 0.02, 0.45, 0x862e9c, x + dx + 0.09, y + 0.2, z + dz, 4); }); }],
        ["feelings chart", (x, z) => { const t = skin(1.8, 1.4, 70, (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = "#862e9c"; c.fillRect(0, 0, w, 0.3); c.fillStyle = "#fff"; c.textAlign = "center"; c.font = "bold 0.2px system-ui, sans-serif"; c.fillText("FEELINGS CHART", w / 2, 0.22); ["happy", "sad", "angry", "scared", "calm", "proud"].forEach((k, i) => { const X = 0.4 + (i % 3) * 0.5, Y = 0.7 + Math.floor(i / 3) * 0.55; GF.drawFace(c, X, Y, 0.21, k); c.fillStyle = "#3b2a1a"; c.font = "bold 0.1px system-ui, sans-serif"; c.fillText(k, X, Y + 0.32); }); });
          B(0.07, 2.2, 0.07, DW, x - 0.8, 1.1, z - 0.1); B(0.07, 2.2, 0.07, DW, x + 0.8, 1.1, z - 0.1); B(1.9, 1.5, 0.08, DW, x, 1.55, z - 0.1); const p = put(gPl, boardM(t), x, 1.55, z - 0.05, 1.8, 1.4, 1); p.userData.flag = false; sol(x, z, 1.0, 0.3); }],
        ["mood meter", (x, z) => { const t = skin(1.6, 1.6, 70, (c, w, h) => { [["#ffe066", 0, 0], ["#ff8787", 1, 0], ["#8ce99a", 0, 1], ["#74c0fc", 1, 1]].forEach(([col, a, b]) => { c.fillStyle = col; c.fillRect(a * 0.8, b * 0.8, 0.8, 0.8); }); c.fillStyle = "#fff"; c.fillRect(0.76, 0, 0.08, h); c.fillRect(0, 0.76, w, 0.08); c.font = "0.5px system-ui, 'Noto Color Emoji'"; c.textAlign = "center"; c.textBaseline = "middle"; [["😊", 0.4, 0.4], ["😠", 1.2, 0.4], ["😌", 0.4, 1.2], ["😢", 1.2, 1.2]].forEach(([e, X, Y]) => c.fillText(e, X, Y)); });
          B(0.07, 2.2, 0.07, DW, x - 0.8, 1.1, z - 0.1); B(0.07, 2.2, 0.07, DW, x + 0.8, 1.1, z - 0.1); B(1.8, 1.8, 0.08, DW, x, 1.6, z - 0.1); put(gPl, boardM(t), x, 1.6, z - 0.05, 1.6, 1.6, 1); sol(x, z, 1.0, 0.3); }],
        ["stretch", (x, z) => { B(1.2, 0.05, 2.0, 0xb197fc, x, 0.03, z); Cy(0.14, 0.12, 0.9, 0xff6b9d, x, 0.85, z, 8); Sp(0.18, 0xf1c9a5, x, 1.5, z, 1, 8); [-1, 1].forEach(s => { tilt(Cy(0.05, 0.05, 0.8, 0xf1c9a5, x + s * 0.28, 1.5, z, 5), 0, 0, -s * 0.5); Cy(0.06, 0.06, 0.7, 0x4dabf7, x + s * 0.1, 0.35, z, 5); }); Sp(0.14, 0xffe066, x + 0.8, 0.12, z + 0.7, 0.4, 6); sol(x, z, 0.4, 0.4); }],
        ["count to ten", (x, z) => { let n = 0; [4, 3, 2, 1].forEach((cnt, r) => { for (let i = 0; i < cnt; i++) B(0.34, 0.34, 0.34, RH[(n++) % 7], x + (i - (cnt - 1) / 2) * 0.36, 0.17 + r * 0.35, z); }); sol(x, z, 0.8, 0.3); const pl = plate("1 2 3 4 5 6 7 8 9 10", 1.8, 0.4, "#15aabf", "#ffffff", x, 1.9, z, 0); pl.userData.flat = false; }]];
      calm.forEach(([w, fn], i) => { const t = (14 + i * (152 / (N - 1))) * PI / 180, ca = Math.cos(t), sn = Math.sin(t), px = 7.5 * ca, pz = CC[1] - 6.2 * sn;
        fn(px, pz); if (!["journal", "feelings chart", "mood meter", "count to ten"].includes(w)) sol(px, pz, 0.6, 0.6);
        mark("calm", w, px * 0.78, CC[1] + (pz - CC[1]) * 0.78, px * 0.5, CC[1] + (pz - CC[1]) * 0.5); });
      [[-3.4, -19.6, 0xff9ecb], [3.4, -19.6, 0x74c0fc]].forEach(([x, z, c]) => { Sp(0.8, c, x, 0.4, z, 0.55, 10, 1, 1); sol(x, z, 0.8, 0.8); });
      const ob = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 14), new THREE.MeshBasicMaterial({ color: 0x99e9f2, transparent: true, opacity: 0.7 })); ob.position.set(0, 1.8, -23); ob.userData.flag = true; dyn.add(ob);
      const orr = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.04, 6, 36), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })); orr.rotation.x = PI / 2; orr.position.set(0, 1.8, -23); orr.userData.flag = true; dyn.add(orr);
      A.orb = ob; A.ring = orr; plate("BREATHE IN … BREATHE OUT", 5.2, 0.6, "#0c8599", "#e3fafc", 0, 0.045, -21.4, 0).rotation.x = -PI / 2;
      plate("CALM CORNER · Find your calm", 14, 1.6, "#0c8599", "#e3fafc", 0, 8.2, -HD + 0.1, 0); gantry("CALM CORNER", 0x0c8599, 0, -14.4, 11); }

    // ---------- FRIENDS PLAZA: 8 hành động tử tế ----------
    const FX = [-28, -23.5, -19, -14.5], FZ = [8, 15.5];
    const FR = [
      ["share", (x, z) => { Cy(0.9, 0.9, 0.12, 0xfff0f6, x, 0.8, z, 20); Cy(0.2, 0.3, 0.8, WOOD, x, 0.4, z, 8); [-1, 1].forEach(s => { const hc = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.25, 14, 1, false, s > 0 ? 0 : PI, PI), mat(0xffc9de)); hc.position.set(x + s * 0.06, 1.0, z); hc.rotation.y = PI / 2; hc.position.x += s * 0.25; hc.userData.flat = false; R.add(hc); Cy(0.3, 0.3, 0.03, 0xffffff, x + s * 0.5, 0.88, z, 12); Sp(0.12, 0xe03131, x + s * 0.28, 1.2, z, 0.6, 6); }); sol(x, z, 0.95, 0.95); }],
      ["say sorry", (x, z) => { Cy(0.5, 0.6, 0.8, 0xf59f00, x, 0.4, z, 12); Cy(0.2, 0.28, 0.55, 0x4dabf7, x, 1.07, z, 10); [[-0.1, 0], [0.1, 0.05], [0, -0.1], [0.2, -0.05], [-0.2, 0.08]].forEach(([dx, dz], i) => { tilt(Cy(0.015, 0.015, 0.7, 0x2f9e44, x + dx * 1.3, 1.6, z + dz, 4), dz * 1.5, 0, -dx * 2); Sp(0.13, [0xff6b9d, 0xffd43b, 0xff922b, 0xb197fc, 0xffffff][i], x + dx * 2.2, 1.98, z + dz * 1.5, 0.8, 6); });
          tilt(B(0.65, 0.5, 0.03, 0xffffff, x + 0.75, 1.15, z + 0.2), 0, -0.4, 0); const h = new THREE.Mesh(GF.heartGeo(0.3, 0.03, 0), new THREE.MeshBasicMaterial({ color: 0xe03131 })); h.position.set(x + 0.76, 1.15, z + 0.24); h.rotation.y = -0.4; R.add(h); sol(x, z, 0.6, 0.6); }],
      ["thank you", (x, z) => { Cy(0.55, 0.65, 0.7, 0xf59f00, x, 0.35, z, 12); B(0.9, 0.7, 0.9, 0xff6b6b, x, 1.05, z); B(0.96, 0.18, 0.96, 0xfa5252, x, 1.45, z); B(0.18, 0.72, 0.92, 0xffd43b, x, 1.05, z); B(0.92, 0.72, 0.18, 0xffd43b, x, 1.05, z); [-1, 1].forEach(s => tilt(Sp(0.2, 0xffd43b, x + s * 0.2, 1.65, z, 0.6, 7, 1.2, 0.6), 0, 0, s * 0.5)); Sp(0.1, 0xfab005, x, 1.62, z, 1, 6); sol(x, z, 0.7, 0.7); }],
      ["listen", (x, z) => { Cy(0.5, 0.6, 0.8, 0xf59f00, x, 0.4, z, 12); Cy(0.1, 0.1, 0.6, 0xffffff, x, 1.1, z, 6); Sp(0.62, 0xf1c9a5, x, 1.95, z, 1.0, 12, 0.6, 0.35); const ri = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 6, 14), mat(0xdca37b)); ri.position.set(x - 0.02, 1.95, z + 0.2); ri.scale.set(0.8, 1.3, 1); R.add(ri);
          [0.5, 0.8, 1.1].forEach((r, i) => { const a = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 5, 14, 1.2), mat([0x4dabf7, 0x74c0fc, 0xa5d8ff][i])); a.position.set(x + 0.5, 1.95, z + 0.1); a.rotation.z = -0.6; a.rotation.y = 0.5; R.add(a); }); sol(x, z, 0.7, 0.7); }],
      ["take turns", (x, z) => { Co(0.45, 0.6, 0xf59f00, x, 0.3, z, 3); B(3.0, 0.12, 0.5, WOOD, x, 0.7, z).rotation.z = 0.16; [-1, 1].forEach((s, i) => { const bx = x + s * 1.35, by = 0.7 + s * 0.21; Sp(0.3, i ? 0x4dabf7 : 0xff6b6b, bx, by + 0.75, z, 1.1, 8); Sp(0.2, 0xf1c9a5, bx, by + 1.25, z, 1, 7); }); sol(x, z, 1.5, 0.5); }],
      ["smile", (x, z) => { Cy(0.5, 0.6, 0.8, 0xf59f00, x, 0.4, z, 12); Cy(0.1, 0.1, 0.6, 0xffffff, x, 1.1, z, 6); const pk = Cy(0.82, 0.82, 0.3, 0xffd43b, x, 1.95, z, 20); pk.rotation.x = PI / 2; const fc = new THREE.Mesh(GF.circleGeo(0.78, 0, 5, 4, 28), faceM); fc.position.set(x, 1.95, z + 0.16); R.add(fc); fc.userData.flat = true; for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; tilt(B(0.08, 0.3, 0.04, 0xffe066, x + Math.cos(a) * 1.05, 1.95 + Math.sin(a) * 1.05, z), 0, 0, a - PI / 2); } sol(x, z, 0.8, 0.8); }],
      ["compliment", (x, z) => { Cy(0.5, 0.6, 0.8, 0xf59f00, x, 0.4, z, 12); Cy(0.1, 0.1, 0.5, 0xffffff, x, 1.05, z, 6); Sp(0.9, 0xffffff, x, 1.95, z, 0.62, 14, 1, 0.3); Co(0.18, 0.4, 0xffffff, x - 0.4, 1.4, z, 3).rotation.z = PI + 0.4; const st = new THREE.Mesh((() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, r = i % 2 ? 0.17 : 0.4; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false }); })(), new THREE.MeshBasicMaterial({ color: 0xffd43b })); st.position.set(x, 1.95, z + 0.2); R.add(st); sol(x, z, 0.9, 0.5); }],
      ["forgive", (x, z) => { Cy(0.5, 0.6, 0.8, 0xf59f00, x, 0.4, z, 12); [-1, 1].forEach(s => { tilt(B(0.9, 0.22, 0.26, s < 0 ? 0xf1c9a5 : 0xdca37b, x + s * 0.45, 1.2, z), 0, 0, s * 0.15); B(0.3, 0.2, 0.3, s < 0 ? 0x4dabf7 : 0xff6b6b, x + s * 0.95, 1.2 - s * 0.0, z); }); Sp(0.2, 0xe9c9a8, x, 1.28, z, 0.9, 7, 1.2); const h = new THREE.Mesh(GF.heartGeo(0.8, 0.2, 0.04), new THREE.MeshBasicMaterial({ color: 0xff4d7d })); h.position.set(x, 2.1, z); R.add(h); h.userData.flat = false; sol(x, z, 1.1, 0.5); }]];
    FR.forEach(([w, fn], i) => { const x = FX[i % 4], z = FZ[Math.floor(i / 4)]; disc(0xffe8a3, x, z, 1.5, 0.045); fn(x, z); plot("friends", w, x, z); });
    plate("FRIENDS PLAZA · Be kind", 12, 1.6, "#d9480f", "#fff9db", -HW + 0.1, 8.2, 12.8, PI / 2); gantry("FRIENDS PLAZA", 0xd9480f, -21.2, 3.4, 9);

    // ---------- bảng chỉ đường gần cửa + dây trên cao ----------
    { const map = skin(4.2, 2.6, 60, (x, w, h) => { x.fillStyle = "#7f5539"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff6fb"; x.fillRect(0.1, 0.1, w - 0.2, h - 0.2); x.fillStyle = "#862e9c"; x.font = "bold 0.3px system-ui, sans-serif"; x.textAlign = "center"; x.fillText("💗 HEART & MIND MAP", w / 2, 0.5);
        x.font = "bold 0.21px system-ui, sans-serif"; x.textAlign = "left"; [["😊 Emotion Room", "← north-west"], ["🌟 Personality Garden", "→ north-east"], ["🌬️ Calm Corner", "↑ far north"], ["🤝 Friends Plaza", "← west"], ["📚 Library & Mirrors", "→ here, east"]].forEach(([a, b], i) => { x.fillStyle = "#3b2a1a"; x.fillText(a, 0.25, 1.0 + i * 0.32); x.fillStyle = "#868e96"; x.font = "0.16px system-ui, sans-serif"; x.fillText(b, 2.7, 1.0 + i * 0.32); x.font = "bold 0.21px system-ui, sans-serif"; }); });
      B(0.14, 2.6, 0.14, DW, 6.6, 1.3, 27.2); B(0.14, 2.6, 0.14, DW, 11.2, 1.3, 27.2); const mp = put(gPl, new THREE.MeshBasicMaterial({ map }), 8.9, 1.9, 27.12, 4.2, 2.6, 1); mp.rotation.y = PI; sol(8.9, 27.2, 2.4, 0.2); }

    // ---------- CHỖ BÀY TỪ VỰNG: khớp thứ tự VOCAB.mindcenter theo từng khu ----------
    P.anchors = {};
    (VOCAB[P.id] || []).forEach(v => { const a = (reg[v.at] || {})[v.w]; (P.anchors[v.at] = P.anchors[v.at] || []).push(a || [cx, 1, cz + 20, cx, cz + 20]); if (!a && typeof console !== "undefined") console.warn("mindcenter: chưa có chỗ bày cho", v.w); });
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    g.traverse(o => { if (o.isMesh && o.parent !== dyn && o.parent.parent !== dyn && o.position.y > 3.6 && !(o.userData && o.userData.flag)) o.userData.flat = true; });
    A.reg = reg;
  }
  TICKS.push((dt, t) => {
    if (!A || typeof room === "undefined" || !room || room.P !== A.P) return;
    A.hg.rotation.y = Math.sin(t * 0.7) * 0.5; A.hg.position.y = 4.7 + Math.sin(t * 1.3) * 0.12; const b = 1 + Math.max(0, Math.sin(t * 3.2)) * 0.06; A.hg.scale.setScalar(b);
    A.bg.position.y = 8.7 + Math.sin(t * 1.3 + 1) * 0.1; A.hl.material.opacity = 0.2 + (Math.sin(t * 2.4) * 0.5 + 0.5) * 0.18;
    A.wheel.rotation.z -= dt * 0.28;
    const ph = (Math.sin(t * PI / 4 - PI / 2) * 0.5 + 0.5), s = 0.75 + ph * 0.85; A.orb.scale.setScalar(s); A.ring.scale.setScalar(0.7 + ph * 0.55); A.orb.material.opacity = 0.55 + ph * 0.25;
    for (let i = 0; i < 60; i++) { const k = (t * 0.07 + i * 0.0167 + (i * 0.618 % 1)) % 1, a = i * 2.4 + t * 0.3, r = 2.4 + (i % 5) * 0.55; DUM.position.set(A.hx + Math.cos(a) * r, 0.3 + k * 9.5, A.hz + Math.sin(a) * r); DUM.rotation.set(t + i, t * 0.7 + i, 0); DUM.updateMatrix(); A.conf.setMatrixAt(i, DUM.matrix); }
    A.conf.instanceMatrix.needsUpdate = true;
  });
  return { furnish, wall };
})();
INTERIORS["mindhall"] = { furnish: MIND_HALL.furnish, wall: MIND_HALL.wall, bright: true };
