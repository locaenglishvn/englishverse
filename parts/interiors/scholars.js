/* EnglishVerse – nội thất ĐỀN DANH NHÂN (layout: "scholarhall", 44 × 60 m, trần 12 m). Mỗi nơi 1 file (xem docs/TEAM.md).
   Đi từ cửa (nam) vào: SẢNH (góc thư pháp bên trái, trống đứng bên phải) → GIAN GIỮA thảm đỏ, 2 hàng cột son, đèn lồng
   → cuối gian: ĐÀI ÁNH SÁNG (tia sáng Babel Tower rọi xuống qua giếng trời, cuốn sách phát sáng bay, chữ cái bay quanh),
   tường sau vẽ CÂY TRI THỨC 4 nhánh = 4 chương.
   2 bên là 4 GIAN CHƯƠNG (trước trái = Chương 1, trước phải = 2, sau trái = 3, sau phải = 4), mỗi gian 1 tượng linh hồn / danh nhân.
   36 danh nhân lấy tự động từ SKILLS (parts/combat/engine.js, src.who) – không nhập tay ở đây.
   Trạng thái tượng (mỗi người chơi thấy riêng):
     · linh hồn xanh mờ, bảng tên "?" = chưa khôi phục (danh nhân đang mất trí nhớ)
     · tượng vàng sáng + bảng tên = đã khôi phục (TẠM: đã học 1 chiêu của danh nhân đó; sau này = xong nhiệm vụ HỒI ỨC)
   Gian chương chưa tới cấp (cổng cấp Lv.10 / 21 / 37 / 53): màn sương tím chắn lối + bảng 🔒. Cập nhật mỗi lần bước vào đền. */
const SCHOLAR_HALL = (function () {
  const CH = [   // 4 chương: tên tiếng Anh trên băng rôn, cấp mở, màu nhánh cây
    { n: 1, en: "Everyday Life", lv: 10, icon: "🏠", col: "#f08c00" },
    { n: 2, en: "Health & Life", lv: 21, icon: "🌿", col: "#2f9e44" },
    { n: 3, en: "Power & Machines", lv: 37, icon: "⚡", col: "#1c7ed6" },
    { n: 4, en: "Space & Digital World", lv: 53, icon: "🚀", col: "#7048e8" }
  ];
  const plain = s => s === "Anh em nhà Wright" ? "The Wright Brothers" : s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
  function list() {   // 36 danh nhân theo cấp: { name, show, lv, ch, skills }
    const by = {};
    if (typeof SKILLS === "undefined") return [];
    Object.keys(SKILLS).forEach(id => { const S = SKILLS[id], w = S.src && S.src.who; if (!w || S.start || S.rift || w === "Vocara" || S.type === "passive") return;
      const o = by[w] || (by[w] = { name: w, show: plain(w), lv: 999, skills: [] }); o.lv = Math.min(o.lv, S.lv); o.skills.push(id); });
    return Object.values(by).sort((a, b) => a.lv - b.lv).map(o => Object.assign(o, { ch: o.lv <= 20 ? 1 : o.lv <= 36 ? 2 : o.lv <= 52 ? 3 : 4 }));
  }
  const restored = o => { try { const L = save.combat && save.combat.learned; return !!L && o.skills.some(id => L[id]); } catch (e) { return false; } };
  let H = null;   // trạng thái phòng đã dựng

  function furnish(P, g, cx, cz, W, D) {
    const Ht = (P.size || {}).h || 12, A = W / 2, B = D / 2, S = P.room.solids, RED = 0x9b1c1c, GOLD = 0xd4a017, WOOD = 0x4a2416;
    const NAVE = 8.2, ZDIV = cz - 3, ZLOB = cz + 21, DAIS = cz - 23;   // mép gian giữa, vách giữa 2 gian chương, mép sảnh, tâm đài ánh sáng
    // ---- SÀN gạch đất nung bóng + thảm đỏ viền vàng ----
    const fl = skin(2, 2, 48, x => { x.fillStyle = "#8a3f2a"; x.fillRect(0, 0, 2, 2); x.fillStyle = "#7a3524"; x.fillRect(0, 0, 1, 1); x.fillRect(1, 1, 1, 1); x.strokeStyle = "#5e2718"; x.lineWidth = 0.04; x.strokeRect(0, 0, 1, 1); x.strokeRect(1, 0, 1, 1); x.strokeRect(0, 1, 1, 1); x.strokeRect(1, 1, 1, 1); });
    fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(W / 2, D / 2); g.children[0].material = new THREE.MeshLambertMaterial({ map: fl });
    const crp = skin(3.2, 4, 32, (x, w, h) => { x.fillStyle = "#8a1a1f"; x.fillRect(0, 0, w, h); x.fillStyle = "#d4a017"; x.fillRect(0.12, 0, 0.1, h); x.fillRect(w - 0.22, 0, 0.1, h); x.strokeStyle = "#a3262b"; x.lineWidth = 0.05; for (let Y = 0.5; Y < h; Y += 1) { x.beginPath(); x.arc(w / 2, Y, 0.35, 0, 7); x.stroke(); } });
    crp.wrapT = THREE.RepeatWrapping; crp.repeat.set(1, 12);
    const carpet = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 48), new THREE.MeshLambertMaterial({ map: crp })); carpet.rotation.x = -Math.PI / 2; carpet.position.set(cx, 0.015, cz + 5.5); carpet.userData.flat = true; g.add(carpet);
    // ---- TƯỜNG: chân gỗ, tường vàng đất, cửa sổ chấn song sáng ấm, dải đỏ trên cao ----
    const sideT = skin(6, Ht, 22, (x, w, h) => { x.fillStyle = "#d9a441"; x.fillRect(0, 0, w, h); x.fillStyle = "#6f1212"; x.fillRect(0, 0, w, 3.2); x.fillStyle = "#d4a017"; x.fillRect(0, 3.2, w, 0.1);
      x.fillStyle = "#4a2416"; x.fillRect(0, h - 1.3, w, 1.3); x.fillStyle = "#3a1a0e"; for (let X = 0.3; X < w; X += 1.5) x.fillRect(X, h - 1.2, 1.2, 1.1);
      const gr = x.createLinearGradient(0, 4.5, 0, 9); gr.addColorStop(0, "#fff1c2"); gr.addColorStop(1, "#f2b75a"); x.fillStyle = "#5c2a12"; x.fillRect(1.6, 4.3, 2.8, 5); x.fillStyle = gr; x.fillRect(1.75, 4.45, 2.5, 4.7);
      x.strokeStyle = "#5c2a12"; x.lineWidth = 0.07; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(1.75 + i * 0.42, 4.45); x.lineTo(1.75 + i * 0.42, 9.15); x.stroke(); } for (let Y = 5.2; Y < 9.1; Y += 0.8) { x.beginPath(); x.moveTo(1.75, Y); x.lineTo(4.25, Y); x.stroke(); }
      x.fillStyle = "#4a2416"; x.fillRect(0, 0, 0.18, h); });
    sideT.wrapS = THREE.RepeatWrapping; sideT.repeat.set(D / 6, 1);
    const wallM = new THREE.MeshLambertMaterial({ map: sideT });
    [[-A, 0, Math.PI / 2, D], [A, 0, -Math.PI / 2, D]].forEach(([x, z, ry, len]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(len, Ht), wallM); m.position.set(cx + x, Ht / 2, cz + z); m.rotation.y = ry; m.userData.flat = true; g.add(m); });
    // tường sau: CÂY TRI THỨC 4 nhánh (4 chương) trên nền đỏ son
    const backT = skin(W, Ht, 20, (x, w, h) => { x.fillStyle = "#d9a441"; x.fillRect(0, 0, w, h); x.fillStyle = "#4a2416"; x.fillRect(0, h - 1.3, w, 1.3); x.fillStyle = "#6f1212"; x.fillRect(0, 0, w, 2.6);
      const cxm = w / 2; x.fillStyle = "#7a1414"; x.fillRect(cxm - 9, 1.6, 18, h - 3.2); x.strokeStyle = "#d4a017"; x.lineWidth = 0.14; x.strokeRect(cxm - 8.7, 1.9, 17.4, h - 3.8);
      x.strokeStyle = "#e7b53c"; x.lineCap = "round"; x.lineWidth = 0.55; x.beginPath(); x.moveTo(cxm, h - 2); x.lineTo(cxm, 5.2); x.stroke();
      CH.forEach((c, i) => { const sx = i % 2 ? 1 : -1, y0 = 8.6 - Math.floor(i / 2) * 2.6; x.lineWidth = 0.32; x.strokeStyle = "#e7b53c"; x.beginPath(); x.moveTo(cxm, y0 + 1); x.quadraticCurveTo(cxm + sx * 2.5, y0, cxm + sx * 5.6, y0 - 1.6); x.stroke();
        x.fillStyle = c.col; for (let k = 0; k < 7; k++) { x.beginPath(); x.arc(cxm + sx * (2.4 + k * 0.55), y0 - 0.4 - k * 0.2 + (k % 2) * 0.45, 0.32, 0, 7); x.fill(); }
        x.fillStyle = "#ffe9a8"; x.font = "bold 0.55px system-ui"; x.textAlign = "center"; x.fillText("CHAPTER " + c.n, cxm + sx * 5.8, y0 - 2.1); });
      const gl = x.createRadialGradient(cxm, 4.2, 0.2, cxm, 4.2, 2.4); gl.addColorStop(0, "#fff6d0"); gl.addColorStop(1, "rgba(255,210,100,0)"); x.fillStyle = gl; x.beginPath(); x.arc(cxm, 4.2, 2.4, 0, 7); x.fill();
      x.fillStyle = "#ffe9a8"; x.font = "bold 0.75px Georgia, serif"; x.textAlign = "center"; x.fillText("THE TREE OF KNOWLEDGE", cxm, h - 2.4); });
    const bw = new THREE.Mesh(new THREE.PlaneGeometry(W, Ht), new THREE.MeshLambertMaterial({ map: backT })); bw.position.set(cx, Ht / 2, cz - B); bw.userData.flat = true; g.add(bw);
    // tường trước: cửa lớn sơn son đinh vàng (mở hé ánh sáng ngoài sân)
    const frontT = skin(W, Ht, 20, (x, w, h) => { x.fillStyle = "#d9a441"; x.fillRect(0, 0, w, h); x.fillStyle = "#6f1212"; x.fillRect(0, 0, w, 3.2); x.fillStyle = "#4a2416"; x.fillRect(0, h - 1.3, w, 1.3);
      const dx = w / 2 - 2.2, dy = h - 5.6; x.fillStyle = "#4a2416"; x.fillRect(dx - 0.3, dy - 0.3, 5, 5.9); x.fillStyle = "#fff0c4"; x.fillRect(dx, dy, 4.4, 5.6);
      [[dx, -0.25], [dx + 3.1, 0.25]].forEach(([X]) => { x.fillStyle = "#8f1818"; x.fillRect(X, dy, 1.3, 5.6); x.fillStyle = "#d4a017"; for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { x.beginPath(); x.arc(X + 0.4 + c * 0.5, dy + 0.5 + r * 0.9, 0.08, 0, 7); x.fill(); } }); });
    const fw = new THREE.Mesh(new THREE.PlaneGeometry(W, Ht), new THREE.MeshLambertMaterial({ map: frontT })); fw.position.set(cx, Ht / 2, cz + B); fw.rotation.y = Math.PI; fw.userData.flat = true; g.add(fw);
    // trần gỗ + xà ngang
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat(0x3a1a0e, { side: THREE.DoubleSide })); ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, Ht, cz); ceil.userData.flat = true; g.add(ceil);
    const dum = new THREE.Object3D(), beams = [];
    for (let z = -B + 4; z < B; z += 6) beams.push([cx, Ht - 0.4, cz + z, W, 0.5, 0.45]);
    [-NAVE + 1.6, NAVE - 1.6].forEach(x => beams.push([cx + x, Ht - 0.9, cz, 0.5, 0.6, D]));
    const bm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat(0x5c2a12), beams.length);
    beams.forEach(([x, y, z, w, h, d], i) => { dum.position.set(x, y, z); dum.scale.set(w, h, d); dum.rotation.set(0, 0, 0); dum.updateMatrix(); bm.setMatrixAt(i, dum.matrix); }); g.add(bm);
    // ---- 2 HÀNG CỘT SON dọc gian giữa (chân đá) ----
    const cols = []; for (let z = 18; z >= -18; z -= 7.2) [-1, 1].forEach(s => cols.push([cx + s * (NAVE - 1.6), cz + z]));
    const cm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.46, Ht, 14), mat(RED), cols.length), cb = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.62, 0.7, 0.5, 14), mat(0x9c958a), cols.length);
    cols.forEach(([x, z], i) => { dum.scale.set(1, 1, 1); dum.position.set(x, Ht / 2, z); dum.updateMatrix(); cm.setMatrixAt(i, dum.matrix); dum.position.set(x, 0.25, z); dum.updateMatrix(); cb.setMatrixAt(i, dum.matrix); S.push({ x, z, hw: 0.55, hd: 0.55 }); });
    g.add(cm); g.add(cb);
    // đèn lồng đỏ treo dọc gian giữa
    const lan = []; for (let z = 15; z >= -15; z -= 7.5) [-1, 1].forEach(s => lan.push([cx + s * 3.3, cz + z]));
    const lm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 12, 10), new THREE.MeshBasicMaterial({ color: 0xff5a3c }), lan.length), lcap = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.16, 10), mat(GOLD), lan.length * 2);
    lan.forEach(([x, z], i) => { dum.position.set(x, 7.2, z); dum.scale.set(1, 1.2, 1); dum.updateMatrix(); lm.setMatrixAt(i, dum.matrix); dum.scale.set(1, 1, 1); [7.85, 6.55].forEach((y, k) => { dum.position.set(x, y, z); dum.updateMatrix(); lcap.setMatrixAt(i * 2 + k, dum.matrix); }); });
    g.add(lm); g.add(lcap); lan.forEach(([x, z]) => lb(g, 0.04, Ht - 8, 0.04, 0x2a1408, x, (Ht + 7.9) / 2, z));
    // ---- VÁCH GIAN CHƯƠNG: lan can gỗ dọc gian giữa (chừa lối vào mỗi gian), vách đầy ngăn sảnh / giữa 2 gian ----
    const railT = skin(2, 1.1, 48, (x, w, h) => { x.fillStyle = "#5c2a12"; x.fillRect(0, 0, w, 0.14); x.fillRect(0, h - 0.12, w, 0.12); for (let X = 0.08; X < w; X += 0.25) x.fillRect(X, 0.14, 0.07, h - 0.26); x.fillStyle = "#d4a017"; x.fillRect(0, 0.14, w, 0.03); });
    railT.wrapS = THREE.RepeatWrapping;
    const railM = new THREE.MeshLambertMaterial({ map: railT, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
    const rail = (x, z0, z1) => { const L = z1 - z0, geo = new THREE.PlaneGeometry(L, 1.1), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * L / 2);   // lặp ảnh lan can mỗi 2 m
      const m = new THREE.Mesh(geo, railM); m.position.set(x, 0.55, (z0 + z1) / 2); m.rotation.y = Math.PI / 2; g.add(m);
      lb(g, 0.16, 0.12, L, 0x5c2a12, x, 1.12, (z0 + z1) / 2); S.push({ x, z: (z0 + z1) / 2, hw: 0.25, hd: L / 2 }); };
    const chZ = [[ZDIV, ZLOB], [cz - B, ZDIV]], OPEN = 1.7;   // gian trước / gian sau (theo z)
    [-1, 1].forEach(s => chZ.forEach(([z0, z1]) => { const mz = (z0 + z1) / 2; rail(cx + s * NAVE, z0 + 0.3, mz - OPEN); rail(cx + s * NAVE, mz + OPEN, z1 - 0.3); }));
    const partT = skin(W / 2 - NAVE, Ht, 20, (x, w, h) => { x.fillStyle = "#d9a441"; x.fillRect(0, 0, w, h); x.fillStyle = "#6f1212"; x.fillRect(0, 0, w, 3.2); x.fillStyle = "#4a2416"; x.fillRect(0, h - 1.3, w, 1.3); x.fillStyle = "#d4a017"; x.fillRect(0, 3.2, w, 0.1); });
    [-1, 1].forEach(s => [ZDIV, ZLOB].forEach(z => { const w = A - NAVE, m = lb(g, w, Ht, 0.4, new THREE.MeshLambertMaterial({ map: partT }), cx + s * (NAVE + w / 2), Ht / 2, z); m.userData.flat = true; S.push({ x: cx + s * (NAVE + w / 2), z, hw: w / 2, hd: 0.3 }); }));
    // ---- 4 GIAN CHƯƠNG: bệ + tượng (InstancedMesh: linh hồn mờ / tượng vàng), bảng tên, băng rôn chương ----
    const all = list(), slots = [];
    const chamber = c => { const s = c.n % 2 ? -1 : 1, [z0, z1] = chZ[c.n <= 2 ? 0 : 1]; return { s, x0: cx + s * NAVE, xc: cx + s * (NAVE + (A - NAVE) / 2), z0, z1, zc: (z0 + z1) / 2 }; };
    CH.forEach(c => { const K = chamber(c), who = all.filter(o => o.ch === c.n), dz = (K.z1 - K.z0 - 3) / 4;
      who.forEach((o, i) => { const col = i % 3, row = Math.floor(i / 3), x = K.xc + (col - 1) * 3.6 * K.s * -1, z = K.z0 + 1.8 + dz * (row + 0.5);
        slots.push({ o, c, x, z, ry: K.s < 0 ? Math.PI / 2 : -Math.PI / 2 }); S.push({ x, z, hw: 0.75, hd: 0.75 }); });
      // băng rôn chương treo ở lối vào gian
      const ban = skin(2.4, 3.6, 64, (x, w, h) => { x.fillStyle = "#8f1818"; x.fillRect(0, 0, w, h - 0.4); x.beginPath(); x.moveTo(0, h - 0.4); x.lineTo(w / 2, h); x.lineTo(w, h - 0.4); x.fill();
        x.strokeStyle = "#d4a017"; x.lineWidth = 0.08; x.strokeRect(0.12, 0.12, w - 0.24, h - 0.7); x.fillStyle = c.col; x.beginPath(); x.arc(w / 2, 1.25, 0.55, 0, 7); x.fill();
        x.fillStyle = "#ffe9a8"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "bold 0.34px system-ui"; x.fillText("CHAPTER " + c.n, w / 2, 0.45);
        x.font = "0.6px 'Apple Color Emoji','Segoe UI Emoji',system-ui"; x.fillText(c.icon, w / 2, 1.28);
        signText(x, c.en, w / 2, 2.2, w - 0.4, 0.3, "#ffe9a8"); x.font = "bold 0.26px system-ui"; x.fillStyle = "#ffd36b"; x.fillText("Lv." + c.lv + "+", w / 2, 2.75); });
      const bn = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.6), new THREE.MeshLambertMaterial({ map: ban, transparent: true, side: THREE.DoubleSide })); bn.position.set(K.x0 - K.s * 0.6, 5.6, K.zc); bn.rotation.y = K.s < 0 ? Math.PI / 2 : -Math.PI / 2; bn.userData.flat = true; g.add(bn);
      lb(g, 0.08, 0.08, 2.8, GOLD, K.x0 - K.s * 0.6, 7.45, K.zc);
      c.K = K; });
    // bệ đá có viền vàng (mọi tượng) + vòng sáng dưới chân
    const pd = new THREE.InstancedMesh(new THREE.BoxGeometry(1.4, 0.9, 1.4), mat(0x8c857a), slots.length), pt = new THREE.InstancedMesh(new THREE.BoxGeometry(1.55, 0.12, 1.55), mat(GOLD), slots.length);
    slots.forEach((q, i) => { dum.rotation.set(0, q.ry, 0); dum.scale.set(1, 1, 1); dum.position.set(q.x, 0.45, q.z); dum.updateMatrix(); pd.setMatrixAt(i, dum.matrix); dum.position.y = 0.96; dum.updateMatrix(); pt.setMatrixAt(i, dum.matrix); });
    g.add(pd); g.add(pt);
    // dáng tượng: áo dài (tiện tròn) + đầu + cuốn sách ôm trước ngực
    const robe = new THREE.LatheGeometry([[0.46, 0], [0.48, 0.12], [0.4, 0.55], [0.32, 0.95], [0.3, 1.12], [0.36, 1.22], [0.3, 1.3], [0.12, 1.38], [0, 1.4]].map(([r, y]) => new THREE.Vector2(r, y)), 14);
    const headG = new THREE.SphereGeometry(0.21, 14, 10), bookG = new THREE.BoxGeometry(0.34, 0.26, 0.08);
    const ghostM = { robe: new THREE.MeshLambertMaterial({ color: 0x9cc4f0, emissive: 0x2a4a7a, transparent: true, opacity: 0.5, depthWrite: false }) };
    const goldM = new THREE.MeshLambertMaterial({ color: 0xe3b04b, emissive: 0x3d2a08 });
    const mk = (geo, m) => { const im = new THREE.InstancedMesh(geo, m, slots.length); im.count = 0; g.add(im); return im; };
    H = { P, slots, CH, cz, cx, ghost: [mk(robe, ghostM.robe), mk(headG, ghostM.robe), mk(bookG, ghostM.robe)], gold: [mk(robe, goldM), mk(headG, goldM), mk(bookG, goldM)], plates: new THREE.Group(), mist: [], lockSolids: [], sig: "" };
    const dyn = new THREE.Group(); g.add(dyn); P.dyn = dyn; dyn.add(H.plates);   // phần đổi theo tiến độ / chuyển động: không gộp khối (bakeWorld bỏ qua P.dyn)
    // màn sương tím chắn lối gian chưa mở
    CH.forEach(c => { const K = c.K, m = new THREE.Mesh(new THREE.PlaneGeometry(OPEN * 2 + 0.6, 3.6), new THREE.MeshBasicMaterial({ color: 0x9b6bff, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }));
      m.position.set(K.x0, 1.8, K.zc); m.rotation.y = Math.PI / 2; m.visible = false; dyn.add(m);
      const lk = textPlate("🔒 Lv." + c.lv, 1.6, 0.5, "#3b1f6e", "#ffe9a8"); lk.position.set(K.x0 - K.s * 0.05, 2.6, K.zc); lk.rotation.y = K.s < 0 ? Math.PI / 2 : -Math.PI / 2; lk.visible = false; dyn.add(lk);
      H.mist.push({ c, m, lk, solid: { x: K.x0, z: K.zc, hw: 0.4, hd: OPEN } }); });
    // ---- ĐÀI ÁNH SÁNG: đài đá tròn 2 bậc, tia sáng từ giếng trời, sách phát sáng bay, chữ cái bay quanh ----
    lc(g, 4.2, 4.4, 0.3, 0x9c958a, cx, 0.15, DAIS, 32); lc(g, 3.2, 3.3, 0.3, 0xb8b2a6, cx, 0.45, DAIS, 32);
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.4, 2.7, 40), new THREE.MeshBasicMaterial({ color: 0xffd36b })); ring.rotation.x = -Math.PI / 2; ring.position.set(cx, 0.62, DAIS); g.add(ring);
    S.push({ x: cx, z: DAIS, hw: 3.3, hd: 3.3 });
    const lt = skin(1, 6, 24, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,226,140,.65)"); gr.addColorStop(1, "rgba(255,210,110,.08)"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,248,220,.3)"; for (let i = 0; i < 7; i++) x.fillRect((i * 0.29) % 1, (i * 1.7) % h, 0.04, 1.4); });
    lt.wrapS = lt.wrapT = THREE.RepeatWrapping;
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.6, Ht, 24, 1, true), new THREE.MeshBasicMaterial({ map: lt, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    beam.position.set(cx, Ht / 2, DAIS); g.add(beam);
    const sky = new THREE.Mesh(new THREE.CircleGeometry(2.4, 24), new THREE.MeshBasicMaterial({ color: 0xfff3c4 })); sky.rotation.x = Math.PI / 2; sky.position.set(cx, Ht - 0.02, DAIS); g.add(sky);
    const book = new THREE.Group(); book.position.set(cx, 2.3, DAIS); dyn.add(book);
    [-1, 1].forEach(s => { const pg = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.85), new THREE.MeshBasicMaterial({ color: 0xfff6d8 })); pg.position.set(s * 0.3, 0.05, 0); pg.rotation.z = s * 0.28; book.add(pg);
      const cv = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 0.9), mat(0x7a1414)); cv.position.set(s * 0.31, 0, 0); cv.rotation.z = s * 0.28; book.add(cv); });
    const glow = (sz, a) => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, "rgba(255,240,180," + a + ")"); gr.addColorStop(1, "rgba(255,200,90,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.setScalar(sz); return sp; };
    const bh = glow(2.6, 0.9); bh.position.set(0, 0.1, 0); book.add(bh);
    const letters = [];
    "ABCDEFGHIJKL".split("").forEach((ch, i) => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); x.fillStyle = "#fff3c4"; x.font = "bold 40px Georgia, serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ch, 32, 34);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.setScalar(0.45); sp.userData = { a: i * 0.52, r: 1.4 + (i % 3) * 0.35, y: 1.2 + (i % 4) * 0.7 }; g.add(sp); letters.push(sp); });
    H.book = book; H.letters = letters; H.beam = beam; H.dais = DAIS;
    // hạc – rùa đồng 2 bên đài + bia đá nhỏ
    if (typeof VN !== "undefined") { VN.craneTurtle(g, cx - 5.4, DAIS + 1.5, 0); VN.craneTurtle(g, cx + 5.4, DAIS + 1.5, 0); }
    S.push({ x: cx - 5.4, z: DAIS + 1.5, hw: 0.9, hd: 1 }, { x: cx + 5.4, z: DAIS + 1.5, hw: 0.9, hd: 1 });
    lb(g, 0.9, 1.5, 0.2, 0xa39c8f, cx - 5.4, 0.95, DAIS - 2.4); lb(g, 1.3, 0.3, 0.7, 0x8c857a, cx - 5.4, 0.15, DAIS - 2.4); S.push({ x: cx - 5.4, z: DAIS - 2.4, hw: 0.7, hd: 0.45 });
    // bát sen + tinh thể sáng 2 bên
    [[cx + 5.4, DAIS - 2.4]].forEach(([x, z]) => { lc(g, 0.6, 0.4, 0.5, 0x5e4a2c, x, 0.25, z, 16); const w2 = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16), mat(0x3f8fb5)); w2.rotation.x = -Math.PI / 2; w2.position.set(x, 0.49, z); g.add(w2);
      const lo = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.35, 7), mat(0xf2a7c3)); lo.rotation.x = Math.PI; lo.position.set(x, 0.7, z); g.add(lo); S.push({ x, z, hw: 0.6, hd: 0.6 }); });
    // ---- SẢNH: góc thư pháp (trái) + trống đứng (phải), bảng chào ----
    const LX = cx - 15, LZ = cz + 25.5;
    lb(g, 3.2, 0.45, 1.6, 0x5c2a12, LX, 0.22, LZ); lb(g, 3.4, 0.08, 1.8, 0x3a1a0e, LX, 0.48, LZ);   // sập gỗ thấp
    lb(g, 1.6, 0.02, 0.9, new THREE.MeshLambertMaterial({ color: 0xf6eedb }), LX + 0.4, 0.53, LZ);   // giấy dó
    lb(g, 0.35, 0.06, 0.22, 0x1a1a1a, LX - 1, 0.55, LZ);   // nghiên mực
    S.push({ x: LX, z: LZ, hw: 1.8, hd: 1 });
    const scroll = skin(1.2, 3.2, 64, (x, w, h) => { x.fillStyle = "#f6eedb"; x.fillRect(0, 0, w, h); x.fillStyle = "#8f1818"; x.fillRect(0, 0, w, 0.25); x.fillRect(0, h - 0.25, w, 0.25);
      x.fillStyle = "#1a1a1a"; x.font = "bold 0.42px Georgia, serif"; x.textAlign = "center"; ["LEARN", "·", "ASK", "·", "SHARE"].forEach((t, i) => x.fillText(t, w / 2, 0.75 + i * 0.5)); });
    [-1.6, 1.6].forEach(dx => { const sc = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 3.2), new THREE.MeshLambertMaterial({ map: scroll })); sc.position.set(LX + dx, 3.4, cz + B - 0.06); sc.rotation.y = Math.PI; g.add(sc); });
    const DX = cx + 15, DZ = cz + 25.5;   // trống đứng trên giá gỗ
    const drum = lc(g, 1.05, 1.05, 1.1, 0x9b1c1c, DX, 2, DZ, 24); drum.rotation.x = Math.PI / 2;
    [-1, 1].forEach(s => { const sk = new THREE.Mesh(new THREE.CircleGeometry(1.02, 24), mat(0xe9d8b4, { side: THREE.DoubleSide })); sk.position.set(DX, 2, DZ + s * 0.56); g.add(sk); lb(g, 0.16, 3.2, 0.16, 0x5c2a12, DX + s * 1.3, 1.6, DZ); });
    lb(g, 2.9, 0.16, 0.16, 0x5c2a12, DX, 3.2, DZ); S.push({ x: DX, z: DZ, hw: 1.5, hd: 0.8 });
    const wel = textPlate("WELCOME TO THE HALL OF SCHOLARS", 7, 0.7, "#5c0f0f", "#ffd36b"); wel.position.set(cx, 8.4, ZLOB + 0.25); wel.rotation.y = Math.PI; g.add(wel);   // (mặt sau vách sảnh không có – biển treo xà ngang)
    lb(g, 2 * NAVE, 0.5, 0.4, 0x5c2a12, cx, 9.1, ZLOB); [-1, 1].forEach(s => lb(g, 0.04, Ht - 9.3, 0.04, 0x2a1408, cx + s * 3, (Ht + 9.3) / 2, ZLOB));
    // mái / trần / vật trên cao không đổ bóng
    g.traverse(o => { if (o.isMesh && o.position.y > 3) o.userData.flat = true; });
    // ---- CHỖ BÀY TỪ VỰNG ----
    P.anchors = {
      hall: [[cx - 3.3, 6.2, cz + 15, cx - 2.2, cz + 13], [cx + 1.2, 0.5, cz + 17, cx + 2.4, cz + 17], [cx - NAVE + 1.6, 2.4, cz + 10.8, cx - 3.4, cz + 11.5], [cx + 3, 9.6, cz + 3.4, cx + 3, cz + 5],
        [cx + 2.6, 0.4, cz + 8, cx + 3.6, cz + 8], [DX - 1.6, 2.4, DZ - 1.2, DX - 1.8, DZ - 2.4], [cx + 2.2, 2.6, cz + B - 0.5, cx + 2.2, cz + B - 2.2]],
      statues: [[cx - NAVE + 0.4, 1.4, cz + 9 - 2.2, cx - 4.5, cz + 6.5], [cx + NAVE - 0.4, 1.4, cz + 9 - 2.2, cx + 4.5, cz + 6.5], [cx - NAVE + 0.6, 4.4, cz + 9, cx - 4.8, cz + 9],
        [cx - NAVE + 0.4, 1.4, cz - 16.5 + 2.2, cx - 4.5, cz - 13.5], [cx - 5.4, 3.4, DAIS + 1.5, cx - 3.4, DAIS + 4.6], [cx + 5.4, 1, DAIS + 2.6, cx + 3.4, DAIS + 4.6], [cx - 5.4, 1.9, DAIS - 2.2, cx - 7, DAIS - 0.2]],
      light: [[cx, 4.6, DAIS + 1.2, cx, DAIS + 4.4], [cx + 0.6, 2.6, DAIS + 1.4, cx + 1.4, DAIS + 4.4], [cx - 1.6, 3.4, DAIS + 1.2, cx - 1.4, DAIS + 4.4], [cx + 2.4, 1.2, DAIS + 2.3, cx + 2.6, DAIS + 4.6], [cx + 5.4, 1.1, DAIS - 2.4, cx + 7, DAIS - 0.4]],
      desk: [[LX - 1, 0.95, LZ - 0.4, LX - 1, LZ - 1.9], [LX - 0.2, 0.95, LZ - 0.4, LX - 0.2, LZ - 1.9], [LX + 0.9, 0.9, LZ - 0.5, LX + 0.9, LZ - 1.9], [LX - 1.6, 4.9, cz + B - 0.4, LX - 1.6, LZ - 1.9], [LX + 1.6, 4.9, cz + B - 0.4, LX + 1.6, LZ - 1.9]]
    };
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    P.room.baseSpots = [];
    refresh();
  }

  function refresh() {   // cập nhật tượng (mờ / vàng), bảng tên, sương chắn gian chưa mở – theo tiến độ của người chơi
    if (!H) return;
    const L = (typeof save !== "undefined" && save.level) || 1, done = H.slots.map(q => restored(q.o)), sig = L + "|" + done.join("");
    if (sig === H.sig) return; H.sig = sig;
    const dum = new THREE.Object3D(); [...H.ghost, ...H.gold].forEach(m => m.count = 0);
    while (H.plates.children.length) H.plates.remove(H.plates.children[0]);
    const spots = [];
    H.slots.forEach((q, i) => { const set = done[i] ? H.gold : H.ghost, k = set[0].count;
      dum.rotation.set(0, q.ry, 0); dum.scale.set(1.25, 1.25, 1.25); dum.position.set(q.x, 1.02, q.z); dum.updateMatrix(); set[0].setMatrixAt(k, dum.matrix);
      dum.position.set(q.x, 1.02 + 1.6 * 1.25 + 0.02, q.z); dum.updateMatrix(); set[1].setMatrixAt(k, dum.matrix);
      dum.position.set(q.x, 1.02 + 1.05 * 1.25, q.z); dum.translateZ(0.42); dum.rotateX(-0.5); dum.updateMatrix(); set[2].setMatrixAt(k, dum.matrix);
      set.forEach(m => { m.count = k + 1; m.instanceMatrix.needsUpdate = true; });
      const pl = textPlate(done[i] ? q.o.show : "? ? ?", 1.3, 0.34, done[i] ? "#5c0f0f" : "#2b2b45", done[i] ? "#ffd36b" : "#b8c8ff");
      pl.position.set(q.x, 0.55, q.z); pl.rotation.y = q.ry; pl.translateZ(0.71); H.plates.add(pl);
      const dx = Math.sin(q.ry) * 1.5, dz = Math.cos(q.ry) * 1.5;
      spots.push({ x: q.x + dx, z: q.z + dz, label: done[i] ? "✨ " + q.o.show : "👻 Who are you?", fn: () => talk(q, done[i]) }); });
    H.mist.forEach(M => { const lock = L < M.c.lv; M.m.visible = M.lk.visible = lock; const S = H.P.room.solids, j = S.indexOf(M.solid); if (lock && j < 0) S.push(M.solid); if (!lock && j >= 0) S.splice(j, 1); });
    H.P.room.baseSpots = spots;
  }
  function talk(q, ok) {   // chạm vào tượng: linh hồn chưa nhớ / danh nhân đã khôi phục
    const S = SKILLS[q.o.skills[0]] || {};
    if (ok) { flash("✨ <b>" + q.o.show + "</b><br><span style='font-size:13px'>" + (S.name ? "🎓 " + S.name : "") + "</span>", 2600); speak("I remember now. Thank you for teaching me!"); }
    else { flash("👻 <b>A lost memory…</b><br><span style='font-size:13px'>“Who am I? I can't remember…”<br>Chapter " + q.c.n + " · Lv." + q.o.lv + "</span>", 2600); speak("Who am I? I can't remember."); }
  }
  let inside = false;
  function tick(dt, t) {
    const on = !!(H && typeof room !== "undefined" && room && room.P === H.P);
    if (on && !inside) { refresh(); if (H.P.anchors && typeof refreshVocab === "function") refreshVocab(H.P); }   // vừa bước vào: cập nhật tượng + chỗ hỏi
    inside = on; if (!on) return;
    H.book.rotation.y += dt * 0.6; H.book.position.y = 2.3 + Math.sin(t * 1.6) * 0.15;
    H.beam.material.map.offset.y -= dt * 0.15;
    H.letters.forEach(sp => { const u = sp.userData, a = u.a + t * 0.35; sp.position.set(H.cx + Math.cos(a) * u.r, u.y + Math.sin(t + u.a) * 0.2, H.dais + Math.sin(a) * u.r); });
  }
  return { furnish, refresh, tick, list };
})();
INTERIORS["scholarhall"] = { furnish: SCHOLAR_HALL.furnish, customWalls: true };
