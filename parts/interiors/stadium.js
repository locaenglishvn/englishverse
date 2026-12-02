/* EnglishVerse – nội thất VERSE MEGA STADIUM (layout "stadiumhall", CITY id "stadium", 100 × 96 × 24 m, 02/12 đợt 5). Mỗi nơi 1 file (xem docs/TEAM.md).
   Siêu sân vận động trong nhà: học từ vựng THỂ THAO (VOCAB.stadium, 70 món). Toạ độ tương đối tâm phòng (rx đông +, rz nam +); cửa ở rz +48, chỗ vào rz ≈ +43,5; lối chính rx 0 đi thẳng lên bắc.
     field  (bắc, rz -46…-8): SÂN BÓNG ĐÁ cỏ có vạch + 2 khung thành + ĐƯỜNG CHẠY 6 làn bao quanh (vạch đích, vạch xuất phát), cờ góc, rào vượt, bàn đạp xuất phát, gậy tiếp sức, cổng đích.
     stands (hai bên bắc): 2 KHÁN ĐÀI 8 bậc nhiều màu có khán giả, BẢNG ĐIỂM điện tử (nhấp nháy, đồng hồ chạy) + 2 màn hình lớn trên tường bắc, 4 cột đèn pha, hầm cầu thủ, buồng bình luận, ghế dự bị, loa, pom-pom.
     pool   (tây, rx -49…-12, rz 0…22): HỒ BƠI 5 làn có phao ngăn làn, nước chuyển động, 2 bục nhảy cầu, ghế cứu hộ, phao tròn, bàn trưng kính bơi / mũ bơi / ván / chân vịt / đồ bơi.
     court  (đông, rx 12…48, rz -3…24): SÂN TRONG NHÀ sàn gỗ: bóng rổ (2 rổ), bóng chuyền, cầu lông, bóng bàn, võ đài quyền anh + bao cát, thảm judo.
     gear   (lối chính rx ±9,5, rz 22…45): "GEAR WALK" 13 bục trưng bày dụng cụ / giải thưởng / trọng tài / thủ môn; giữa sảnh (0, 8) là đài cúp vàng có vòng xoay.
     gym    (tây-nam, rz 25…47): thể dục dụng cụ + phòng tập (tạ, máy chạy, xe đạp, xà, bập bênh nhảy, tường leo).
     athletics (đông-nam, rz 26…47): nhảy cao, phóng lao, ném đĩa, đẩy tạ, cát nhảy xa, bắn cung, trạm cứu thương.
   Hiệu năng: toàn bộ khối tĩnh gộp bằng bake() thành 2 khối màu đỉnh (đèn sáng riêng); vật chuyển động (bảng điểm, nước, cờ, vòng xoay) gắn userData.flag trong P.dyn + TICKS.
   Không logo / tên thương hiệu / CLB thật; cờ chỉ là cờ màu thể thao. */
const STADIUM_HALL = (function () {
  const RED = 0xe03131, BLU = 0x1c7ed6, DBL = 0x1864ab, YEL = 0xfab005, GRN = 0x2f9e44, LGR = 0x69db7c, ORG = 0xf76707, WHT = 0xf8f9fa, GR = 0x868e96, LG = 0xced4da, DG = 0x495057, DK = 0x212529, SKIN = 0xf1c9a0, PUR = 0x7048e8, PNK = 0xf06595, TEAL = 0x12b886, GOLD = 0xf2b705, WOOD = 0xc8914f, NAVY = 0x1b2a4a, SAND = 0xe8d08a;
  const mm = c => typeof c === "number" ? mat(c) : c;
  const GB = new THREE.BoxGeometry(1, 1, 1), gCyl = {}, gSph = {};
  const cylG = (rt, s) => gCyl[rt + "|" + s] || (gCyl[rt + "|" + s] = new THREE.CylinderGeometry(rt, 1, 1, s));
  const sphG = s => gSph[s] || (gSph[s] = new THREE.SphereGeometry(1, s, Math.max(3, s - 3)));
  const HEMI = new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  const hash = i => ((Math.imul(i + 7, 2654435761) >>> 0) % 1000) / 1000;
  // ================= BỘ KHỐI (tương tự xưởng): b hộp · y/x/z trụ đứng / theo x / theo z · s cầu · o vòng · tube thanh xiên · g nhóm con · gb/gs khối tự sáng =================
  function K(t) {
    const put = (geo, c, x, y, z, sx, sy, sz, glow) => { const m = new THREE.Mesh(geo, mm(c)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); if (glow) m.userData.glow = true; t.add(m); return m; };
    const k = {
      t, put,
      b: (w, h, d, c, x, y, z) => put(GB, c, x, y, z, w, h, d),
      gb: (w, h, d, c, x, y, z) => put(GB, c, x, y, z, w, h, d, true),
      y: (r, h, c, x, y, z, s, rt) => put(cylG(rt == null ? 1 : rt, s || 10), c, x, y, z, r, h, r),
      x: (r, h, c, x, y, z, s, rt) => { const m = k.y(r, h, c, x, y, z, s, rt); m.rotation.z = Math.PI / 2; return m; },
      z: (r, h, c, x, y, z, s, rt) => { const m = k.y(r, h, c, x, y, z, s, rt); m.rotation.x = Math.PI / 2; return m; },
      s: (rx, ry, rz, c, x, y, z, seg) => put(sphG(seg || 8), c, x, y, z, rx, ry, rz),
      h: (rx, ry, rz, c, x, y, z) => put(HEMI, c, x, y, z, rx, ry, rz),
      gs: (rx, ry, rz, c, x, y, z, seg) => put(sphG(seg || 6), c, x, y, z, rx, ry, rz, true),
      o: (R, tube, c, x, y, z, seg, arc) => { const m = new THREE.Mesh(new THREE.TorusGeometry(R, tube, 5, seg || 16, arc || Math.PI * 2), mm(c)); m.position.set(x, y, z); t.add(m); return m; },
      tube: (x1, y1, x2, y2, c, r, z) => { const d = Math.hypot(x2 - x1, y2 - y1), m = k.b(d, r * 2, r * 2, c, (x1 + x2) / 2, (y1 + y2) / 2, z || 0); m.rotation.z = Math.atan2(y2 - y1, x2 - x1); return m; },
      g: (px, py, pz, ry) => { const g = new THREE.Group(); g.position.set(px, py, pz); g.rotation.y = ry || 0; t.add(g); const s = K(g); s.grp = g; return s; }
    };
    return k;
  }
  function bake(root, glow) {   // gộp mọi khối trong root (cùng loại sáng / không sáng) thành 1 khối có màu đỉnh → 1 lần vẽ
    root.updateMatrixWorld(true);
    const pos = [], nor = [], col = [], idx = []; let off = 0; const c = new THREE.Color(), v = new THREE.Vector3(), nm = new THREE.Matrix3();
    root.traverse(o => { if (!o.isMesh || !!o.userData.glow !== glow) return; const gm = o.geometry, Pa = gm.attributes.position, N = gm.attributes.normal, I = gm.index; c.set(o.material.color); nm.getNormalMatrix(o.matrixWorld);
      for (let i = 0; i < Pa.count; i++) { v.fromBufferAttribute(Pa, i).applyMatrix4(o.matrixWorld); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z); col.push(c.r, c.g, c.b); }
      if (I) for (let i = 0; i < I.count; i++) idx.push(I.getX(i) + off); else for (let i = 0; i < Pa.count; i++) idx.push(i + off); off += Pa.count; });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
    const m = new THREE.Mesh(g, glow ? new THREE.MeshBasicMaterial({ vertexColors: true }) : new THREE.MeshLambertMaterial({ vertexColors: true })); m.userData.flat = true; return m;
  }
  const tile = t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  // ================= TƯỜNG (ảnh vẽ: chân đệm xanh, tấm trắng, dải LED màu + biểu tượng thể thao, cửa sổ trời, cổng lớn ở tường nam) =================
  const SPORT_ICONS = ["⚽", "🏀", "🏐", "🏸", "🏊", "🏃", "🥊", "🏋️", "🤸", "🎯", "🏓", "🥋"];
  function wall(len, h, o) {
    const south = o.z > 0, north = o.z < 0 && Math.abs(o.x) < 1, tex = skin(len, h, 9, (x, w, hh) => {
      x.fillStyle = "#eef2f6"; x.fillRect(0, 0, w, hh); for (let X = 0; X < w; X += 4) { x.fillStyle = "#dde3ea"; x.fillRect(X, 0, 0.12, hh); }
      const bands = ["#1c7ed6", "#12b886", "#fab005", "#f76707", "#e03131", "#7048e8"];   // dải LED lam màu
      for (let X = 0; X < w; X += 0.6) { x.fillStyle = bands[Math.floor(X / 0.6) % bands.length]; x.fillRect(X, 15, 0.5, 3.2); x.fillStyle = "rgba(255,255,255,.35)"; x.fillRect(X, 15, 0.12, 3.2); }
      for (let X = 6, i = 0; X < w - 3; X += 8, i++) { x.fillStyle = "#fff"; x.beginPath(); x.arc(X, 16.6, 1.4, 0, 7); x.fill(); x.font = "2px system-ui, 'Apple Color Emoji', 'Segoe UI Emoji'"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#000"; x.fillText(SPORT_ICONS[(i + (len > 98 ? 0 : 3)) % SPORT_ICONS.length], X, 16.7); }
      x.fillStyle = "#1f2f4d"; x.fillRect(0, 0, w, 3.2); x.fillStyle = "#fab005"; x.fillRect(0, 3.2, w, 0.25);   // chân tường đệm + vạch vàng
      for (let X = 2.5; X < w - 4; X += 10) { const gr = x.createLinearGradient(0, 9, 0, 13.4); gr.addColorStop(0, "#d6efff"); gr.addColorStop(1, "#8ecbf0"); x.fillStyle = "#3a4256"; x.fillRect(X - 0.15, 8.85, 6.3, 4.7); x.fillStyle = gr; x.fillRect(X, 9, 6, 4.4); x.fillStyle = "#3a4256"; x.fillRect(X + 2, 9, 0.12, 4.4); x.fillRect(X + 4, 9, 0.12, 4.4); }
      x.fillStyle = "#2c3447"; x.fillRect(0, 20.2, w, 3.8); for (let X = 1; X < w; X += 2.4) { x.fillStyle = "#ffe8a3"; x.fillRect(X, 21.6, 0.9, 0.35); }
      if (south) { const c0 = w / 2; x.fillStyle = "#fab005"; x.fillRect(c0 - 4.6, hh - 7.6, 9.2, 7.6); const gg = x.createLinearGradient(0, hh - 7.2, 0, hh); gg.addColorStop(0, "#f2fbff"); gg.addColorStop(1, "#8fc8e8"); x.fillStyle = gg; x.fillRect(c0 - 4.3, hh - 7.3, 4.2, 7.3); x.fillRect(c0 + 0.1, hh - 7.3, 4.2, 7.3); x.fillStyle = "#3a4256"; x.fillRect(c0 - 0.1, hh - 7.3, 0.2, 7.3);
        x.fillStyle = "#2b8a3e"; x.fillRect(c0 - 1.6, hh - 9.1, 3.2, 1.0); signText(x, "EXIT", c0, hh - 8.6, 3, 0.7, "#fff");
        x.fillStyle = "#1f2f4d"; x.fillRect(c0 - 11, 5, 22, 3); signText(x, "VERSE MEGA STADIUM", c0, 6.5, 20, 1.9, "#ffd43b"); }
      if (north) { x.fillStyle = "#1f2f4d"; x.fillRect(w / 2 - 9, 4.2, 18, 3.4); signText(x, "HOME OF SPORTS", w / 2, 5.9, 16, 2.2, "#ffd43b"); }
    });
    return new THREE.MeshLambertMaterial({ map: tex });
  }
  let V = null;
  function furnish(P, g, cx, cz, W, D) {
    const S = P.room.solids, HW = W / 2, HD = D / 2, Ht = (P.size || {}).h || 24;
    const R = new THREE.Group(); R.position.set(cx, 0, cz); g.add(R);
    const dyn = new THREE.Group(); dyn.position.set(cx, 0, cz); g.add(dyn); P.dyn = dyn;
    const ST = new THREE.Group(), k = K(ST), reg = {};   // ST = nơi dựng khối tĩnh (sẽ gộp)
    V = { P, flags: [], spin: [], cx, cz };
    const sol = (x, z, hw, hd) => S.push({ x: cx + x, z: cz + z, hw, hd });
    const anc = (zone, w, x, y, z, sx, sz) => { (reg[zone] = reg[zone] || {})[w] = [cx + x, y, cz + z, cx + sx, cz + sz]; };
    const flat = (w, d, c, x, z, y, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mm(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y || 0.02, z); m.scale.set(w, d, 1); m.userData.flat = true; (parent || R).add(m); return m; };
    const at = (x, z, ry, fn) => { const s = k.g(x, 0, z, ry); fn(s); return s; };
    const inTex = (m, t) => { m.material = new THREE.MeshLambertMaterial({ map: t }); return m; };
    // ---- SÀN sảnh (g.children[0] là sàn mặc định) + 4 tường + trần ----
    const fl = tile(skin(4, 4, 24, (x, w, h) => { x.fillStyle = "#c9d4e0"; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { x.fillStyle = i % 2 ? "#c0ccd9" : "#d2dce7"; x.fillRect((i * 0.618 * w * 7) % w, (i * 0.382 * h * 11) % h, 0.12, 0.08); } x.strokeStyle = "#a9b7c7"; x.lineWidth = 0.05; x.strokeRect(0, 0, w, h); }));
    fl.repeat.set(W / 4, D / 4); g.children[0].material = new THREE.MeshLambertMaterial({ map: fl });
    [[0, -HD, 0, W], [0, HD, Math.PI, W], [-HW, 0, Math.PI / 2, D], [HW, 0, -Math.PI / 2, D]].forEach(([x, z, ry, len]) => { const wm = new THREE.Mesh(new THREE.PlaneGeometry(len, Ht), wall(len, Ht, { x, z })); wm.position.set(cx + x, Ht / 2, cz + z); wm.rotation.y = ry; wm.userData.flat = true; g.add(wm); });
    { const ct = tile(skin(8, 8, 8, (x, w, h) => { x.fillStyle = "#f4f7fb"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9e2ee"; x.fillRect(0, 0, w, 0.25); x.fillRect(0, 0, 0.25, h); const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#cfe6fb"); x.fillStyle = gr; x.fillRect(1, 1, 6, 6); x.strokeStyle = "#5c677d"; x.lineWidth = 0.1; x.strokeRect(1, 1, 6, 6); x.beginPath(); x.moveTo(4, 1); x.lineTo(4, 7); x.moveTo(1, 4); x.lineTo(7, 4); x.stroke(); }));
      ct.repeat.set(W / 8, D / 8); const ce = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: ct })); ce.rotation.x = Math.PI / 2; ce.position.set(cx, Ht, cz); ce.userData.flat = true; g.add(ce); }
    // ---- DẦM MÁI thép + đèn pha treo ----
    for (let z = -HD + 8; z <= HD - 8; z += 16) { k.b(W - 1, 0.5, 0.5, DG, 0, Ht - 0.9, z); k.b(W - 1, 0.35, 0.35, DG, 0, Ht - 2.6, z); for (let x = -HW + 3; x < HW - 3; x += 6) { k.tube(x, Ht - 2.6, x + 3, Ht - 0.9, LG, 0.12, z); k.tube(x + 3, Ht - 0.9, x + 6, Ht - 2.6, LG, 0.12, z); } }
    for (let x = -HW + 1; x <= HW - 1; x += 12.5) k.b(0.35, 0.35, D - 1, DG, x, Ht - 0.8, 0);
    for (let z = -HD + 8; z <= HD - 8; z += 16) for (let x = -40; x <= 40; x += 16) { k.b(0.1, 1.6, 0.1, DG, x, Ht - 3.5, z); k.gb(2.2, 0.25, 0.8, 0xfff6d5, x, Ht - 4.4, z); k.b(2.5, 0.12, 1.0, DG, x, Ht - 4.2, z); }
    // ---- SÂN BÓNG ĐÁ + ĐƯỜNG CHẠY (1 ảnh vẽ lớn) ----
    const BX = 31, BZ = 46, LCZ = -27, HALF = 12, RIN = 11.5, LWID = 1.22, ROUT = RIN + 6 * LWID;
    const laneZ = i => LCZ + RIN + LWID * (i - 0.5), laneN = i => LCZ - RIN - LWID * (i - 0.5);   // làn i (1 trong cùng) – thẳng nam / thẳng bắc
    { const bowl = skin(62, 38, 14, (x, w, h) => {
        const C = (X, Z) => [X + BX, Z + BZ], sp = (r) => { x.beginPath(); x.moveTo(BX - HALF, BZ + LCZ - r); x.lineTo(BX + HALF, BZ + LCZ - r); x.arc(BX + HALF, BZ + LCZ, r, -Math.PI / 2, Math.PI / 2); x.lineTo(BX - HALF, BZ + LCZ + r); x.arc(BX - HALF, BZ + LCZ, r, Math.PI / 2, Math.PI * 1.5); x.closePath(); };
        x.fillStyle = "#b9c6d4"; x.fillRect(0, 0, w, h);
        sp(ROUT + 0.5); x.fillStyle = "#e9eef4"; x.fill(); sp(ROUT); x.fillStyle = "#c9573b"; x.fill();
        for (let i = 1; i < 6; i++) { sp(RIN + LWID * i); x.strokeStyle = "#fff"; x.lineWidth = 0.07; x.stroke(); }
        sp(RIN); x.fillStyle = "#2f9e44"; x.fill(); x.save(); sp(RIN); x.clip(); for (let X = -30; X < 30; X += 3) { x.fillStyle = Math.round(X / 3) % 2 ? "#2b9141" : "#34a84b"; x.fillRect(BX + X, 0, 3, h); }
        x.strokeStyle = "#fff"; x.lineWidth = 0.12; const px = BX, pz = BZ + LCZ; x.strokeRect(px - 18, pz - 10, 36, 20); x.beginPath(); x.moveTo(px, pz - 10); x.lineTo(px, pz + 10); x.stroke(); x.beginPath(); x.arc(px, pz, 3.2, 0, 7); x.stroke();
        [-1, 1].forEach(s => { x.strokeRect(s < 0 ? px - 18 : px + 12, pz - 6, 6, 12); x.strokeRect(s < 0 ? px - 18 : px + 16, pz - 3, 2, 6); x.fillStyle = "#fff"; x.beginPath(); x.arc(px + s * 12, pz, 0.18, 0, 7); x.fill(); x.beginPath(); x.arc(px + s * 12, pz, 3.2, s < 0 ? -0.9 : Math.PI - 0.9, s < 0 ? 0.9 : Math.PI + 0.9); x.stroke(); });
        x.fillStyle = "#fff"; x.beginPath(); x.arc(px, pz, 0.2, 0, 7); x.fill(); x.restore();
        const fx = BX + 12, fz = BZ + LCZ + RIN;   // vạch đích (ca-rô) trên đường thẳng nam
        for (let r = 0; r < 12; r++) for (let c2 = 0; c2 < 2; c2++) { x.fillStyle = (r + c2) % 2 ? "#212529" : "#fff"; x.fillRect(fx - 0.3 + c2 * 0.3, fz + r * (6 * LWID / 12), 0.3, 6 * LWID / 12); }
        x.fillStyle = "#fff"; x.fillRect(BX - 10 - 0.05, BZ + LCZ + RIN, 0.1, 6 * LWID);   // vạch xuất phát
        for (let i = 1; i <= 6; i++) { x.fillStyle = "rgba(255,255,255,.85)"; x.font = "bold 0.8px system-ui"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(i), BX - 8.6, BZ + laneZ(i)); }
      }); flat(62, 38, 0xffffff, 0, LCZ, 0.025).material = new THREE.MeshLambertMaterial({ map: bowl }); }
    // khung thành (2 đầu sân)
    const goal = (kk) => { const gw = 3.2, gh = 2.5, dp = 1.7; [-1, 1].forEach(s => { kk.b(0.14, gh, 0.14, WHT, 0, gh / 2, s * gw); kk.b(0.1, gh, 0.1, LG, dp, gh / 2, s * gw); kk.b(dp, 0.08, 0.08, LG, dp / 2, gh, s * gw); kk.b(dp, 0.08, 0.08, LG, dp / 2, 0.04, s * gw); }); kk.b(0.14, 0.14, gw * 2 + 0.14, WHT, 0, gh, 0); kk.b(0.1, 0.1, gw * 2, LG, dp, gh, 0);
      for (let i = -3; i <= 3; i++) { kk.b(0.03, gh, 0.03, 0xe9ecef, dp, gh / 2, i * gw / 3.5); kk.b(dp, 0.03, 0.03, 0xe9ecef, dp / 2, gh, i * gw / 3.5); } for (let j = 1; j < 5; j++) kk.b(0.03, 0.03, gw * 2, 0xe9ecef, dp, j * gh / 5, 0); };
    at(18.0, LCZ, 0, kk => goal(kk)); at(-18.0, LCZ, Math.PI, kk => goal(kk)); sol(18.9, LCZ, 0.9, 3.4); sol(-18.9, LCZ, 0.9, 3.4);
    anc("field", "pitch", 0, 1.9, LCZ, 0, LCZ + 2.6); anc("field", "goal", 18.6, 3.2, LCZ, 15.6, LCZ);
    at(12, LCZ, 0, kk => { kk.b(0.5, 0.06, 0.5, 0xd9e2ee, 0, 0.03, 0); kk.s(0.5, 0.5, 0.5, WHT, 0, 0.55, 0, 12); for (let i = 0; i < 9; i++) { const a = i * 2.4, b = Math.acos(1 - (i + 0.5) * 2 / 9); kk.s(0.14, 0.14, 0.14, DK, 0.5 * Math.sin(b) * Math.cos(a), 0.55 + 0.5 * Math.cos(b), 0.5 * Math.sin(b) * Math.sin(a), 5); } }); anc("field", "football", 12, 1.9, LCZ, 12, LCZ + 2.6);
    at(18, LCZ + 10, 0, kk => { kk.y(0.03, 1.8, 0xf1f3f5, 0, 0.9, 0, 6); const m = kk.b(0.7, 0.45, 0.02, RED, 0.35, 1.55, 0); kk.b(0.7, 0.2, 0.02, YEL, 0.35, 1.55, 0.001); kk.y(0.14, 0.05, DG, 0, 0.025, 0, 8); }); anc("field", "corner flag", 18, 2.5, LCZ + 10, 15.7, LCZ + 9.0);
    anc("field", "track", -28.4, 1.9, LCZ, -25.6, LCZ);
    // cổng đích + vạch + biển
    at(12, 0, 0, kk => { [-1, 1].forEach(s => { kk.b(0.3, 4.6, 0.3, DG, 0, 2.3, (LCZ + RIN + 3 * LWID) + s * 5.0 - 0.0); }); kk.b(0.35, 0.5, 11.2, YEL, 0, 4.4, LCZ + RIN + 3 * LWID); });
    { const fp = textPlate("FINISH", 6.2, 0.75, "#212529", "#ffffff"); fp.rotation.y = Math.PI / 2; fp.position.set(12.2, 4.4, LCZ + RIN + 3 * LWID); R.add(fp); const fp2 = fp.clone(); fp2.rotation.y = -Math.PI / 2; fp2.position.x = 11.8; R.add(fp2); }
    sol(12, LCZ + RIN + 3 * LWID - 5, 0.2, 0.2); sol(12, LCZ + RIN + 3 * LWID + 5, 0.2, 0.2); anc("field", "finish line", 12, 2.2, laneZ(3), 9.5, laneZ(3));
    at(-10, laneZ(3), Math.PI / 2, kk => { [-0.32, 0.32].forEach(s => { kk.b(0.45, 0.06, 0.5, DG, 0, 0.05, s); const p = kk.b(0.08, 0.3, 0.4, RED, 0.12, 0.2, s); p.rotation.z = -0.5; const q = kk.b(0.08, 0.26, 0.4, RED, -0.12, 0.18, s); q.rotation.z = -0.5; }); kk.b(0.5, 0.04, 0.08, YEL, 0, 0.1, 0); }); anc("field", "starting block", -10, 1.2, laneZ(3), -10, laneZ(5) + 0.35);
    at(-3.5, laneZ(5), 0, kk => { kk.y(0.3, 0.1, WHT, 0, 0.05, 0, 12); kk.y(0.04, 0.9, GOLD, 0, 0.6, 0, 8); const b = kk.x(0.05, 0.8, GOLD, 0, 0.35, 0, 8); b.rotation.z = 0.0; kk.y(0.045, 0.2, RED, 0, 0.7, 0, 8); kk.y(0.045, 0.1, BLU, 0, 0.35, 0, 8); }); anc("field", "baton", -3.5, 1.5, laneZ(5), -3.5, laneZ(6) + 2.3);
    at(-2.5, laneN(3), 0, kk => { for (let i = -1; i <= 1; i++) { const h = kk.g(i * 3.6, 0, 0, Math.PI / 2); h.b(0.06, 0.9, 0.06, DK, 0, 0.45, -0.5); h.b(0.06, 0.9, 0.06, DK, 0, 0.45, 0.5); h.b(0.06, 0.06, 1.0, WHT, 0, 0.88, 0); h.b(0.07, 0.14, 0.5, DK, 0, 0.82, -0.25); h.b(0.07, 0.14, 0.5, DK, 0, 0.82, 0.25); h.b(0.5, 0.05, 0.1, DG, 0, 0.02, -0.5); h.b(0.5, 0.05, 0.1, DG, 0, 0.02, 0.5); } }); anc("field", "hurdle", -2.5, 1.7, laneN(3), -2.5, laneN(3) + 3.0);
    // ---- KHÁN ĐÀI HAI BÊN (8 bậc, ghế màu, khán giả) ----
    const SEATC = [BLU, WHT, YEL, RED, TEAL];
    [-1, 1].forEach(s => {
      for (let t = 0; t < 8; t++) { const x0 = s * (36.6 + t * 1.5), hgt = 0.7 * (t + 1); k.b(1.5, hgt, 35, 0xaab4c0, x0, hgt / 2, -27); k.b(0.06, 0.1, 35, 0xffffff, x0 - s * 0.72, hgt + 0.05, -27);
        for (let i = 0; i < 28; i++) { const zc = -27 - 17.2 + i * 1.23, ci = (i + t * 2) % SEATC.length; k.b(0.5, 0.35, 1.0, SEATC[ci], x0 - s * 0.2, hgt + 0.18, zc); k.b(0.12, 0.45, 1.0, SEATC[ci], x0 + s * 0.55, hgt + 0.6, zc);
          if (hash(i * 13 + t * 5 + (s > 0 ? 3 : 0)) > 0.4) { const hc = [0xf1c9a0, 0xd9a066, 0x8d5a2b, 0xf4d6b8][(i + t) % 4], sh = [RED, BLU, YEL, WHT, GRN, ORG, PUR][Math.floor(hash(i * 7 + t) * 7)]; k.b(0.34, 0.5, 0.4, sh, x0 - s * 0.1, hgt + 0.75, zc); k.s(0.17, 0.17, 0.17, hc, x0 - s * 0.1, hgt + 1.15, zc, 5); } } }
      k.b(0.15, 1.1, 35, LG, s * 35.8, 1.25, -27); for (let z = -43; z <= -11; z += 4) k.b(0.12, 1.1, 0.12, LG, s * 35.8, 0.55, z); sol(s * 42.3, -27, 6.6, 17.8);
      k.b(2.0, 1.3, 35, 0x1f2f4d, s * 49, 4, -27);   // ốp sau
    });
    anc("stands", "grandstand", -36.4, 3.2, -27, -32.3, -22);
    // bảng điểm điện tử + 2 màn hình lớn (tường bắc)
    { k.b(17, 7.4, 0.5, DK, 0, 13.6, -47.4); k.b(17.4, 0.4, 0.6, YEL, 0, 17.5, -47.35); k.b(17.4, 0.4, 0.6, YEL, 0, 9.7, -47.35); [-7.5, 7.5].forEach(x => k.b(0.4, 6, 0.4, GR, x, 7, -47.5)); k.gb(15.6, 0.15, 0.1, 0xfab005, 0, 9.96, -47.1);
      const c = document.createElement("canvas"); c.width = 640; c.height = 256; V.sbCv = c; V.sbTex = new THREE.CanvasTexture(c); V.sbSec = -1;
      const sb = new THREE.Mesh(new THREE.PlaneGeometry(16, 6.4), new THREE.MeshBasicMaterial({ map: V.sbTex })); sb.position.set(0, 13.6, -47.1); sb.userData.flag = true; dyn.add(sb);
      const screen = (x, ttl, c1, c2) => { k.b(10.6, 6.0, 0.4, DK, x, 13.4, -47.5); const t = skin(10, 5.4, 40, (cx2, w, h) => { const gr = cx2.createLinearGradient(0, 0, w, h); gr.addColorStop(0, c1); gr.addColorStop(1, c2); cx2.fillStyle = gr; cx2.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { cx2.fillStyle = "rgba(255,255,255," + (0.08 + (i % 3) * 0.05) + ")"; cx2.fillRect(i * 0.8 - 0.5, 0, 0.35, h); } signText(cx2, ttl, w / 2, h / 2 - 0.4, w * 0.8, 1.5, "#fff"); signText(cx2, "▶ LIVE", w / 2, h - 0.9, 4, 0.8, "#ffd43b"); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(10, 5.4), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, 13.4, -47.28); m.userData.flat = true; R.add(m); };
      screen(24, "GO TEAM!", "#1864ab", "#1c7ed6"); screen(-24, "WELCOME", "#c92a2a", "#f76707"); anc("stands", "scoreboard", 0, 7.4, -46.6, 0, -44.2); anc("stands", "big screen", 24, 7.2, -46.8, 24, -44.2); }
    // cột đèn pha (4 góc bowl)
    [[-34.8, -46], [34.8, -46], [-34.8, -8.5], [34.8, -8.5]].forEach(([x, z], i) => { k.b(0.5, 13, 0.5, 0x8f9bae, x, 6.5, z); k.b(0.9, 0.3, 0.9, DG, x, 0.15, z); k.b(4.2, 2.6, 0.35, DG, x, 13.6, z); for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) k.gb(0.8, 0.6, 0.12, 0xfffbe6, x - 1.5 + a * 1.0, 12.8 + b * 0.8, z + 0.22); sol(x, z, 0.4, 0.4); });
    anc("stands", "floodlight", -34.8, 4.4, -46, -32.5, -44.2);
    // hầm cầu thủ (tường bắc, trái)
    at(-22, -47.4, 0, kk => { kk.b(5.6, 4.4, 0.3, DG, 0, 2.2, 0.1); kk.b(4.2, 3.4, 0.5, 0x0f1218, 0, 1.7, 0.15); kk.gb(3.6, 0.1, 0.05, 0xffe08a, 0, 3.2, 0.42); kk.b(5.6, 0.5, 0.4, YEL, 0, 4.2, 0.2); for (let i = -1; i <= 1; i++) kk.b(0.05, 3.4, 0.05, 0x343a40, i * 1.0, 1.7, 0.42); });
    { const tp = textPlate("PLAYERS", 4, 0.6, "#212529", "#ffd43b"); tp.position.set(cx * 0 - 22, 4.9, -47.2); R.add(tp); }
    anc("stands", "tunnel", -22, 2.8, -46.8, -22, -44.2);
    // buồng bình luận (kính, trên 4 chân)
    at(40, -6.6, 0, kk => { [-2.2, 2.2].forEach(a => [-1.1, 1.1].forEach(b => kk.b(0.3, 3.2, 0.3, GR, a, 1.6, b))); kk.b(5.4, 0.3, 3.2, DG, 0, 3.3, 0); kk.b(5.2, 2.0, 3.0, 0x5c7cfa, 0, 4.45, 0); kk.b(5.3, 0.9, 3.05, 0xa5d8ff, 0, 4.7, 0); kk.b(5.6, 0.25, 3.4, DK, 0, 5.55, 0); kk.b(4.4, 0.15, 0.8, WHT, 0, 4.1, 1.2); kk.y(0.05, 0.3, DK, -1, 4.35, 1.2, 6); kk.y(0.05, 0.3, DK, 1, 4.35, 1.2, 6); kk.b(0.4, 0.3, 0.3, DK, 0, 4.35, 1.2); [-1, 0, 1].forEach(a => kk.b(0.4, 0.5, 0.4, YEL, a * 1.4, 3.75, 0.7)); [-1.0, 1.0].forEach(a => { kk.b(1.8, 0.05, 0.05, GR, a * 1.4, 3.35, 1.5 - 0.0); }); kk.b(1.4, 1.8, 0.06, 0xdee2e6, 0, 1.0, 1.55).rotation.y = 0; kk.b(0.9, 0.12, 1.4, 0xadb5bd, 0, 0.3, 2.2); });
    sol(40, -6.6, 2.8, 1.8); anc("stands", "commentary box", 40, 5.9, -6.6, 40, -3.2);
    // ghế dự bị (có mái)
    at(-20, -5.8, 0, kk => { kk.b(6.0, 0.15, 1.8, 0x1c7ed6, 0, 2.3, -0.1); kk.b(6.0, 2.3, 0.1, 0x1864ab, 0, 1.15, -0.9); [-2.9, 2.9].forEach(a => kk.b(0.1, 2.3, 1.6, 0x1864ab, a, 1.15, -0.1)); kk.b(5.4, 0.12, 0.7, WHT, 0, 0.5, -0.45); kk.b(5.4, 0.55, 0.12, LG, 0, 0.95, -0.8); for (let i = 0; i < 6; i++) { kk.b(0.5, 0.06, 0.55, [RED, YEL, BLU][i % 3], -2.2 + i * 0.88, 0.58, -0.4); } kk.b(0.1, 0.9, 0.1, DG, -2.6, 0.4, 0.3); kk.b(0.1, 0.9, 0.1, DG, 2.6, 0.4, 0.3); });
    sol(-20, -5.8, 3.0, 1.0); anc("stands", "substitute bench", -20, 2.9, -5.8, -20, -3.2);
    // loa + pom-pom (bục trên lối đi trước khán đài)
    const pedB = (kk, c) => { kk.b(1.0, 0.9, 1.0, 0xe9ecef, 0, 0.45, 0); kk.b(1.04, 0.14, 1.04, c || BLU, 0, 0.78, 0); };
    at(-34.2, -18, Math.PI / 2, kk => { pedB(kk); kk.y(0.12, 0.5, DK, 0, 1.35, -0.15, 8); kk.y(0.55, 0.9, RED, 0, 1.6, 0.35, 12, 0.35).rotation.x = Math.PI / 2 + 0.3; kk.b(0.1, 0.1, 0.4, DK, 0, 1.2, -0.1); kk.y(0.58, 0.06, WHT, 0.0, 1.85, 0.7, 12, 1.0).rotation.x = Math.PI / 2 + 0.3; }); sol(-34.2, -18, 0.55, 0.55); anc("stands", "megaphone", -34.2, 2.7, -18, -31.8, -18);
    at(-34.2, -38, Math.PI / 2, kk => { pedB(kk, RED); [-0.35, 0.35].forEach((a, i) => { kk.y(0.04, 0.6, YEL, a, 1.15, 0, 6); for (let j = 0; j < 7; j++) { const an = j * 0.9; kk.s(0.14, 0.4, 0.14, [PNK, YEL, BLU][i + j % 2], a + Math.cos(an) * 0.17, 1.65, Math.sin(an) * 0.17, 5).rotation.z = Math.cos(an) * 0.4; } kk.s(0.32, 0.3, 0.32, i ? BLU : PNK, a, 1.7, 0, 8); }); }); sol(-34.2, -38, 0.55, 0.55); anc("stands", "pom-poms", -34.2, 2.7, -38, -31.8, -38);
    // ---- HỒ BƠI (tây) ----
    const PX0 = -43, PX1 = -15, PZ0 = 3.5, PZ1 = 15.5;
    { const dk = tile(skin(2, 2, 24, (x, w, h) => { x.fillStyle = "#f4efe3"; x.fillRect(0, 0, w, h); x.strokeStyle = "#d9d1bd"; x.lineWidth = 0.06; x.strokeRect(0, 0, w, h); x.fillStyle = "#e6dfcb"; x.fillRect(0, 0, 1, 1); x.fillRect(1, 1, 1, 1); })); dk.repeat.set(18, 12);
      flat(37, 24, 0xffffff, -30.5, 10.5, 0.022).material = new THREE.MeshLambertMaterial({ map: dk });
      const wt = tile(skin(4, 3, 20, (x, w, h) => { x.fillStyle = "#25a8e0"; x.fillRect(0, 0, w, h); x.fillStyle = "#1d94cc"; for (let j = 0; j < 6; j++) x.fillRect(0, j * 0.5, w, 0.25); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 0.05; for (let q = 0; q < 5; q++) { x.beginPath(); for (let i = 0; i <= 16; i++) { const px = i * w / 16, py = (q + 0.5) * h / 5 + Math.sin(i * 1.57 + q * 2) * 0.1; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); } }));
      wt.repeat.set(7, 4); V.water = wt; const wp = flat(PX1 - PX0, PZ1 - PZ0, 0xffffff, (PX0 + PX1) / 2, (PZ0 + PZ1) / 2, 0.1); wp.material = new THREE.MeshLambertMaterial({ map: wt, emissive: 0x0d4a6e });
      k.b(PX1 - PX0 + 1.2, 0.3, 0.6, WHT, (PX0 + PX1) / 2, 0.15, PZ0 - 0.3); k.b(PX1 - PX0 + 1.2, 0.3, 0.6, WHT, (PX0 + PX1) / 2, 0.15, PZ1 + 0.3); k.b(0.6, 0.3, PZ1 - PZ0, WHT, PX0 - 0.3, 0.15, (PZ0 + PZ1) / 2); k.b(0.6, 0.3, PZ1 - PZ0, WHT, PX1 + 0.3, 0.15, (PZ0 + PZ1) / 2);
      for (let r = 1; r < 5; r++) { const z = PZ0 + r * 2.4; for (let x = PX0 + 1; x < PX1; x += 2) k.x(0.07, 1.9, (Math.floor((x - PX0) / 2) % 2) ? RED : WHT, x + 0.5, 0.18, z, 6); k.y(0.1, 0.35, DG, PX0 + 0.1, 0.17, z, 6); k.y(0.1, 0.35, DG, PX1 - 0.1, 0.17, z, 6); }
      sol((PX0 + PX1) / 2, (PZ0 + PZ1) / 2, (PX1 - PX0) / 2 + 0.6, (PZ1 - PZ0) / 2 + 0.6); }
    // bục nhảy cầu (2 ván)
    [5.0, 14.0].forEach((z, i) => at(-46.8, z, Math.PI / 2, kk => { kk.b(1.2, 1.1, 1.0, 0x1864ab, 0.0, 0.55, 0); kk.b(0.8, 0.12, 4.3, i ? 0x74c0fc : 0x4dabf7, 0, 1.2, 2.0); kk.b(0.9, 0.06, 0.5, WHT, 0, 1.28, 0.0); kk.b(0.06, 0.9, 0.06, LG, 0.3, 1.6, -0.3); kk.b(0.06, 0.9, 0.06, LG, -0.3, 1.6, -0.3); kk.b(0.7, 0.06, 0.06, LG, 0, 2.05, -0.3); }));
    sol(-46.0, 5.0, 2.2, 0.7); sol(-46.0, 14.0, 2.2, 0.7); anc("pool", "diving board", -46.0, 2.6, 5.0, -45.0, 2.2);
    anc("pool", "swimming pool", -31.5, 2.2, 14.2, -31.5, 17.2);
    // cột số làn (đông hồ)
    at(-13.4, 9.5, -Math.PI / 2, kk => { kk.y(0.07, 2.4, GR, -0.0, 1.2, 0, 8); kk.b(1.1, 1.1, 0.1, BLU, 0, 2.3, 0.05); kk.b(0.9, 0.9, 0.12, WHT, 0, 2.3, 0.06); kk.b(0.14, 0.7, 0.14, BLU, 0.08, 2.3, 0.1); kk.b(0.3, 0.12, 0.14, BLU, -0.0, 2.1, 0.1); kk.b(0.14, 0.14, 0.14, BLU, -0.1, 2.52, 0.1); kk.b(0.5, 0.06, 0.4, DG, 0, 0.05, 0); }); sol(-13.4, 9.5, 0.3, 0.3); anc("pool", "lane", -13.4, 3.2, 9.5, -10.9, 9.5);
    // ghế cứu hộ
    at(-27.5, 19.0, 0, kk => { [-0.5, 0.5].forEach(a => [-0.4, 0.4].forEach(b => kk.b(0.1, 2.4, 0.1, WHT, a, 1.2, b))); kk.b(1.3, 0.12, 1.0, WHT, 0, 2.2, 0); kk.b(1.3, 0.8, 0.1, RED, 0, 2.7, -0.45); for (let i = 0; i < 4; i++) kk.b(0.9, 0.06, 0.12, WHT, 0, 0.5 + i * 0.5, 0.55); [-0.5, 0.5].forEach(a => kk.b(0.06, 2.0, 0.06, GR, a, 1.1, 0.55)); kk.b(1.9, 0.05, 1.5, RED, 0, 3.55, -0.0); kk.y(0.04, 1.3, GR, 0.6, 2.95, -0.4, 6); kk.b(2.1, 0.12, 1.7, YEL, 0, 3.6, 0); }); sol(-27.5, 19, 0.8, 0.7); anc("pool", "lifeguard chair", -27.5, 4.4, 19, -27.5, 21.9);
    // bàn trưng đồ bơi
    const ped2 = (kk, c) => { kk.b(1.2, 0.8, 1.0, 0xe9ecef, 0, 0.4, 0); kk.b(1.24, 0.12, 1.04, c || TEAL, 0, 0.75, 0); };
    at(-45, 19.4, 0, kk => { ped2(kk); kk.o(0.22, 0.05, DK, -0.3, 1.18, 0, 12); kk.o(0.22, 0.05, DK, 0.3, 1.18, 0, 12); kk.s(0.2, 0.2, 0.06, 0x74c0fc, -0.3, 1.18, 0.02, 8); kk.s(0.2, 0.2, 0.06, 0x74c0fc, 0.3, 1.18, 0.02, 8); kk.b(0.5, 0.05, 0.05, DK, 0, 1.18, 0); kk.b(0.05, 0.05, 0.7, DK, -0.5, 1.18, -0.4); kk.b(0.05, 0.05, 0.7, DK, 0.5, 1.18, -0.4); }); sol(-45, 19.4, 0.65, 0.55); anc("pool", "goggles", -45, 2.2, 19.4, -45, 22.0);
    at(-41, 19.4, 0, kk => { ped2(kk, PNK); kk.h(0.4, 0.35, 0.4, PNK, 0, 0.85, 0); kk.h(0.4, 0.35, 0.4, YEL, 0, 0.85, 0.0).scale.set(0.41, 0.2, 0.41); kk.b(0.06, 0.28, 0.5, WHT, 0, 1.0, 0.0); }); sol(-41, 19.4, 0.65, 0.55); anc("pool", "swim cap", -41, 2.2, 19.4, -41, 22.0);
    at(-37, 19.4, 0, kk => { ped2(kk, ORG); kk.b(0.55, 0.14, 1.1, 0x74c0fc, 0, 1.0, 0.0); kk.b(0.35, 0.15, 0.7, YEL, 0, 1.12, 0.0); kk.b(0.55, 0.05, 0.14, BLU, 0, 1.1, 0.3); kk.b(0.55, 0.05, 0.14, BLU, 0, 1.1, -0.3); }); sol(-37, 19.4, 0.65, 0.55); anc("pool", "kickboard", -37, 2.2, 19.4, -37, 22.0);
    at(-33, 19.4, 0, kk => { ped2(kk, BLU); [-0.3, 0.3].forEach(a => { kk.b(0.3, 0.1, 0.9, 0x20c997, a, 0.95, 0.05); kk.b(0.5, 0.08, 0.7, 0x12b886, a, 0.93, 0.5); kk.b(0.3, 0.15, 0.35, DK, a, 1.02, -0.3); }); }); sol(-33, 19.4, 0.65, 0.55); anc("pool", "flippers", -33, 2.2, 19.4, -33, 22.0);
    at(-23, 19.4, 0, kk => { ped2(kk, RED); kk.b(0.6, 0.75, 0.25, PNK, 0, 1.2, 0); kk.b(0.22, 0.25, 0.26, PNK, -0.2, 0.7 + 0.5, 0); kk.b(0.22, 0.25, 0.26, PNK, 0.2, 0.7 + 0.5, 0); kk.b(0.45, 0.2, 0.26, 0xff8787, 0, 0.9, 0); kk.b(0.12, 0.3, 0.12, PNK, -0.25, 1.45, 0); kk.b(0.12, 0.3, 0.12, PNK, 0.25, 1.45, 0); kk.b(0.5, 0.06, 0.28, WHT, 0, 1.3, 0); }); sol(-23, 19.4, 0.65, 0.55); anc("pool", "swimsuit", -23, 2.4, 19.4, -23, 22.0);
    at(-19, 19.4, 0, kk => { kk.b(0.18, 2.2, 0.18, GR, -0.0, 1.1, -0.3); kk.b(0.8, 0.12, 0.8, DG, 0, 0.06, -0.3); kk.o(0.55, 0.2, RED, 0, 1.6, 0.0, 18); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; kk.b(0.18, 0.4, 0.22, WHT, Math.cos(a) * 0.55, 1.6 + Math.sin(a) * 0.55, 0.0).rotation.z = a; } kk.b(0.1, 0.1, 0.3, GR, 0, 1.6, -0.15); }); sol(-19, 19.4, 0.5, 0.4); anc("pool", "life ring", -19, 2.9, 19.4, -19, 22.0);
    // ---- SÂN TRONG NHÀ (đông) ----
    { const cp = skin(36, 27, 14, (x, w, h) => {
        x.fillStyle = "#d9a066"; x.fillRect(0, 0, w, h); for (let X = 0; X < w; X += 0.8) { x.fillStyle = Math.round(X / 0.8) % 2 ? "#cf9759" : "#e0aa72"; x.fillRect(X, 0, 0.8, h); }
        const bc = (X0, Z0) => { x.strokeStyle = "#fff"; x.lineWidth = 0.1; x.strokeRect(X0, Z0, 24, 13); x.beginPath(); x.moveTo(X0 + 12, Z0); x.lineTo(X0 + 12, Z0 + 13); x.stroke(); x.beginPath(); x.arc(X0 + 12, Z0 + 6.5, 1.8, 0, 7); x.stroke();
          [0, 1].forEach(s => { const bx = s ? X0 + 24 : X0; x.fillStyle = "#3b7fc4"; x.fillRect(s ? bx - 5.8 : bx, Z0 + 4.05, 5.8, 4.9); x.strokeRect(s ? bx - 5.8 : bx, Z0 + 4.05, 5.8, 4.9); x.beginPath(); x.arc(s ? bx - 1.6 : bx + 1.6, Z0 + 6.5, 6.7, s ? Math.PI * 0.62 : -Math.PI * 0.38, s ? Math.PI * 1.38 : Math.PI * 0.38); x.stroke(); }); };
        bc(1, 2);
        x.fillStyle = "#4da86a"; x.fillRect(1, 18.5, 17, 8); x.strokeStyle = "#fff"; x.lineWidth = 0.1; x.strokeRect(1, 18.5, 17, 8); x.beginPath(); x.moveTo(9.5, 18.5); x.lineTo(9.5, 26.5); x.moveTo(6.5, 18.5); x.lineTo(6.5, 26.5); x.moveTo(12.5, 18.5); x.lineTo(12.5, 26.5); x.stroke();
        x.fillStyle = "#6c9bd2"; x.fillRect(19, 19.8, 11.5, 5.8); x.strokeStyle = "#fff"; x.strokeRect(19, 19.8, 11.5, 5.8); x.beginPath(); x.moveTo(24.75, 19.8); x.lineTo(24.75, 25.6); x.moveTo(19, 22.7); x.lineTo(30.5, 22.7); x.stroke();
        x.fillStyle = "#c9573b"; x.fillRect(33, 14, 3, 4); }); flat(36, 27, 0xffffff, 30, 10.5, 0.024).material = new THREE.MeshLambertMaterial({ map: cp }); }
    const hoop = (kk) => { kk.b(0.3, 3.6, 0.3, DG, 0, 1.8, -1.6); kk.b(0.14, 0.14, 1.5, DG, 0, 3.5, -0.85); kk.b(1.8, 1.1, 0.08, WHT, 0, 3.55, -0.1); kk.b(0.6, 0.45, 0.09, RED, 0, 3.45, -0.05); kk.o(0.26, 0.03, ORG, 0, 3.15, 0.3, 14).rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const a = i * 0.785; kk.b(0.015, 0.4, 0.015, WHT, Math.cos(a) * 0.2, 2.95, 0.3 + Math.sin(a) * 0.2); } kk.b(0.9, 0.5, 0.5, BLU, 0, 0.25, -1.6); };
    at(11.8, 5.5, Math.PI / 2, hoop); at(38.2, 5.5, -Math.PI / 2, hoop); sol(10.2, 5.5, 0.3, 0.4); sol(39.8, 5.5, 0.3, 0.4);
    anc("court", "hoop", 12.4, 3.7, 5.5, 15.2, 5.5); anc("court", "basketball court", 25, 2.0, 5.5, 25, 8.2);
    // bóng chuyền (lưới tại x 10 → thế giới 20,25)
    const netPost = (kk, h, wd, ctrx) => { [-1, 1].forEach(s => kk.b(0.14, h + 0.3, 0.14, DG, 0, (h + 0.3) / 2, s * wd / 2)); kk.b(0.04, 0.08, wd, WHT, 0, h, 0); kk.b(0.04, 0.06, wd, WHT, 0, h - 0.95, 0); for (let i = 0; i <= wd / 0.3; i++) kk.b(0.02, 0.95, 0.02, 0xdee2e6, 0, h - 0.48, -wd / 2 + i * 0.3); for (let j = 1; j < 4; j++) kk.b(0.02, 0.02, wd, 0xdee2e6, 0, h - j * 0.24, 0); };
    at(20.25, 22.5, 0, kk => { netPost(kk, 2.45, 9.0); kk.b(0.5, 0.12, 0.5, RED, 0, 2.6, -4.5); kk.b(0.5, 0.12, 0.5, RED, 0, 2.6, 4.5); kk.s(0.3, 0.3, 0.3, WHT, 0, 0.35, 0, 8); }); sol(20.25, 18.5, 0.15, 0.15); sol(20.25, 26.5, 0.15, 0.15);
    anc("court", "volleyball", 20.25, 3.2, 22.5, 17.6, 22.5);
    // cầu lông (net x 34.75) + vợt + cầu
    at(34.75, 22.7, 0, kk => netPost(kk, 1.55, 6.4)); sol(34.75, 19.5, 0.15, 0.15); sol(34.75, 25.9, 0.15, 0.15);
    at(31.2, 17.0, 0, kk => { ped2(kk, YEL); const rk = kk.g(0, 1.5, 0.0, 0); rk.o(0.28, 0.025, RED, 0, 0.34, 0, 14); rk.s(0.26, 0.32, 0.01, 0xfff3bf, 0, 0.34, 0, 10); rk.y(0.025, 0.55, DG, 0, -0.1, 0, 6); rk.b(0.06, 0.2, 0.06, RED, 0, -0.45, 0); rk.t.rotation.z = 0.3; rk.t.rotation.y = 0.0; kk.b(0.5, 0.05, 0.2, DK, 0, 0.82, 0.0); }); sol(31.2, 17.0, 0.65, 0.55); anc("court", "badminton racket", 31.2, 2.5, 17.0, 31.2, 19.6);
    at(38.4, 17.0, 0, kk => { ped2(kk, YEL); kk.s(0.2, 0.17, 0.2, 0xe9ecef, 0, 1.12, 0, 8); kk.y(0.3, 0.55, WHT, 0, 1.45, 0, 10, 0.28); kk.o(0.3, 0.03, RED, 0, 1.73, 0, 12).rotation.x = Math.PI / 2; kk.o(0.2, 0.02, DG, 0, 1.45, 0, 10).rotation.x = Math.PI / 2; }); sol(38.4, 17.0, 0.65, 0.55); anc("court", "shuttlecock", 38.4, 2.5, 17.0, 38.4, 19.6);
    // bóng bàn (2 bàn)
    [43, 46.2].forEach((x, i) => at(x, 20.6, Math.PI / 2, kk => { kk.b(1.55, 0.08, 2.8, 0x1c7ed6, 0, 0.8, 0); kk.b(0.04, 0.17, 1.55, WHT, 0, 0.92, 0); kk.b(1.55, 0.02, 0.03, WHT, 0, 0.845, 0); kk.b(0.03, 0.02, 2.8, WHT, 0, 0.845, 0); [-0.7, 0.7].forEach(a => [-1.3, 1.3].forEach(b => kk.b(0.07, 0.8, 0.07, DG, a, 0.4, b))); kk.b(0.04, 0.04, 1.6, DG, 0.0, 0.9, 0.0); if (!i) { kk.y(0.09, 0.02, RED, 0.1, 0.87, 0.7, 8); kk.b(0.04, 0.2, 0.04, WOOD, 0.1, 0.8, 0.7); kk.s(0.05, 0.05, 0.05, WHT, -0.3, 0.88, -0.5, 6); } })); sol(43, 20.6, 1.0, 1.8); sol(46.2, 20.6, 1.0, 1.8); anc("court", "table tennis", 43, 2.0, 20.6, 43, 23.6);
    // võ đài quyền anh
    at(44.2, 1.4, 0, kk => { kk.b(5.6, 0.9, 5.6, DK, 0, 0.45, 0); kk.b(5.0, 0.1, 5.0, 0x3b7fc4, 0, 0.95, 0); kk.b(5.7, 0.12, 5.7, RED, 0, 0.88, 0); [-1, 1].forEach(a => [-1, 1].forEach(b => { kk.b(0.14, 1.5, 0.14, DG, a * 2.55, 1.65, b * 2.55); kk.b(0.3, 0.3, 0.3, RED, a * 2.55, 1.0, b * 2.55); })); [1.2, 1.7, 2.2].forEach((hy, i) => { const c = [RED, WHT, BLU][i]; kk.b(5.1, 0.06, 0.06, c, 0, hy, -2.55); kk.b(5.1, 0.06, 0.06, c, 0, hy, 2.55); kk.b(0.06, 0.06, 5.1, c, -2.55, hy, 0); kk.b(0.06, 0.06, 5.1, c, 2.55, hy, 0); }); kk.o(1.0, 0.05, WHT, 0, 0.97, 0, 18).rotation.x = Math.PI / 2; }); sol(44.2, 1.4, 2.9, 2.9); anc("court", "boxing", 44.2, 3.6, 2.6, 44.2, 5.1);
    at(38.8, 8.6, 0, kk => { kk.b(0.2, 3.6, 0.2, DG, -2.0, 1.8, 0); kk.b(0.2, 3.6, 0.2, DG, 2.0, 1.8, 0); kk.b(4.2, 0.2, 0.2, DG, 0, 3.6, 0); [-1.3, 0, 1.3].forEach((a, i) => { kk.b(0.04, 0.6, 0.04, GR, a, 3.25, 0); kk.y(0.3, 1.1, [RED, BLU, YEL][i], a, 2.4, 0, 12); kk.y(0.31, 0.1, DK, a, 1.9, 0, 12); kk.y(0.31, 0.1, DK, a, 2.9, 0, 12); }); kk.b(4.6, 0.1, 0.5, DK, 0, 0.05, 0); }); sol(38.8, 8.6, 2.2, 0.4); anc("court", "punching bag", 38.8, 2.9, 8.6, 38.8, 11.2);
    at(43.0, 8.2, 0, kk => { ped2(kk, RED); [-0.3, 0.3].forEach((a, i) => { kk.s(0.25, 0.22, 0.22, i ? RED : BLU, a, 1.2, 0.0, 8); kk.s(0.14, 0.14, 0.14, i ? RED : BLU, a + (i ? 0.2 : -0.2), 1.3, 0.0, 6); kk.b(0.2, 0.2, 0.2, WHT, a, 1.1, -0.2); }); }); sol(43.0, 8.2, 0.65, 0.55); anc("court", "boxing gloves", 43.0, 2.3, 8.2, 43.0, 10.8);
    at(44.0, 13.2, 0, kk => { kk.b(7.2, 0.1, 4.6, RED, 0, 0.05, 0); kk.b(6.0, 0.14, 3.4, BLU, 0, 0.07, 0); kk.b(0.5, 0.03, 3.4, WHT, 0, 0.15, 0); kk.b(5.6, 0.03, 0.1, WHT, 0, 0.15, 1.6); kk.b(5.6, 0.03, 0.1, WHT, 0, 0.15, -1.6); kk.b(1.6, 0.06, 0.2, DK, -0.7, 0.2, 0.5); kk.b(1.6, 0.06, 0.2, WHT, 0.7, 0.2, -0.5); }); anc("court", "judo", 44.0, 1.7, 13.2, 44.0, 16.4);
    // ---- ATHLETICS (đông-nam) ----
    { const ap = skin(36, 22, 12, (x, w, h) => { x.fillStyle = "#cfd8e3"; x.fillRect(0, 0, w, h); x.fillStyle = "#c9573b"; x.fillRect(2, 15, 24, 5.5); x.strokeStyle = "#fff"; x.lineWidth = 0.08; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(2, 15 + i * 1.375); x.lineTo(26, 15 + i * 1.375); x.stroke(); } x.fillStyle = SAND ? "#e8d08a" : "#e8d08a"; x.fillRect(26.5, 15, 8.5, 5.5);
        x.strokeStyle = "#fff"; x.lineWidth = 0.12; x.beginPath(); x.arc(32, 4, 2.2, 0, 7); x.stroke(); x.fillStyle = "#3b7fc4"; x.fillRect(2, 0.5, 6, 3); }); flat(36, 22, 0xffffff, 30, 36, 0.024).material = new THREE.MeshLambertMaterial({ map: ap }); }
    at(18, 31.5, 0, kk => { kk.b(5.2, 0.9, 3.6, BLU, 0, 0.45, -1.9); kk.b(5.2, 0.12, 3.6, 0x4dabf7, 0, 0.92, -1.9); [-1.4, 1.4].forEach(a => kk.b(0.1, 2.6, 0.1, DG, a, 1.3, 0)); kk.b(2.8, 0.06, 0.06, WHT, 0, 2.0, 0); kk.b(2.8, 0.03, 0.1, RED, 0, 2.0, 0.0); [-1.4, 1.4].forEach(a => kk.b(0.4, 0.08, 0.6, DG, a, 0.04, 0)); }); sol(18, 29.7, 2.6, 1.8); anc("athletics", "high jump", 18, 3.2, 30.8, 18, 34.4);
    at(26, 31.5, 0, kk => { [-0.9, 0.9].forEach(a => { kk.b(0.1, 1.5, 0.1, WOOD, a, 0.75, 0.3); kk.b(0.1, 0.1, 1.0, WOOD, a, 0.05, 0.0); }); kk.b(2.0, 0.1, 0.1, WOOD, 0, 1.2, 0.3); kk.b(2.0, 0.1, 0.1, WOOD, 0, 0.6, 0.3); [-0.7, 0, 0.7].forEach((a, i) => { const jv = kk.b(0.06, 0.06, 3.4, i ? LG : WHT, a, 1.2, 0.25); jv.rotation.x = -0.45; kk.b(0.07, 0.07, 0.5, ORG, a, 1.2 - 0.06, 0.25).rotation.x = -0.45; }); }); sol(26, 31.5, 1.3, 0.8); anc("athletics", "javelin", 26, 3.2, 31.5, 26, 34.4);
    at(32.5, 31.5, 0, kk => { ped2(kk, PUR); kk.y(0.55, 0.1, DG, 0, 1.4, 0.0, 16).rotation.x = Math.PI / 2 - 0.35; kk.y(0.4, 0.12, GR, 0, 1.4, 0.05, 16).rotation.x = Math.PI / 2 - 0.35; kk.y(0.4, 0.08, YEL, 0.5, 0.88, 0.2, 14); }); sol(32.5, 31.5, 0.65, 0.55); anc("athletics", "discus", 32.5, 2.4, 31.5, 32.5, 34.1);
    at(36.5, 31.5, 0, kk => { ped2(kk, DG); [[-0.22, 0, -0.1], [0.22, 0, -0.1], [0, 0, 0.25], [0, 0.34, 0.03]].forEach(([a, b, c]) => kk.s(0.24, 0.24, 0.24, b ? 0x343a40 : 0x495057, a, 1.05 + b, c, 10)); kk.s(0.24, 0.24, 0.24, 0x343a40, 0, 1.4, 0.04, 10); }); sol(36.5, 31.5, 0.65, 0.55); anc("athletics", "shot put", 36.5, 2.3, 31.5, 36.5, 34.1);
    at(44.8, 31.5, 0, kk => { kk.o(2.2, 0.06, WHT, 0, 0.06, 0, 24).rotation.x = Math.PI / 2; for (let i = 0; i < 7; i++) { const a = Math.PI + i * Math.PI / 6 + 0.0; kk.b(0.1, 4.2, 0.1, GR, Math.cos(a) * 2.9, 2.1, Math.sin(a) * 2.9 - 0.4); } kk.b(0.04, 0.04, 4, 0xdee2e6, 0, 4.1, -2.9 - 0.4).rotation.y = 0; for (let j = 1; j < 5; j++) kk.o(2.9, 0.012, 0xdee2e6, 0, j * 0.85, -0.4, 22, Math.PI).rotation.x = Math.PI / 2; });
    sol(44.8, 28.7, 1.6, 0.4);
    at(41, 43.3, 0, kk => { kk.b(8.2, 0.28, 4.8, 0xb08968, 0, 0.14, 0); kk.b(7.6, 0.34, 4.3, SAND, 0, 0.16, 0); kk.b(0.1, 1.0, 0.1, WOOD, -2.0, 0.7, -0.7); kk.b(0.8, 0.08, 0.08, WOOD, -2.0, 1.2, -0.7); kk.b(0.06, 1.1, 0.06, WOOD, -1.6, 0.75, 1.0).rotation.z = 0.2; kk.b(0.7, 0.05, 0.12, GR, -1.4, 0.35, 1.0); kk.b(1.0, 0.04, 0.5, WHT, 3.1, 0.34, 0); });
    anc("athletics", "sandpit", 41, 2.4, 41.8, 41, 39.3);
    [17.5, 21.5, 25.5].forEach(x => at(x, 37.2, 0, kk => { [-0.6, 0.6].forEach(a => { const l = kk.b(0.07, 1.6, 0.07, WOOD, a, 0.8, -0.3); l.rotation.z = a > 0 ? -0.2 : 0.2; }); kk.b(0.07, 1.6, 0.07, WOOD, 0, 0.8, -0.8).rotation.x = -0.25; kk.z(0.82, 0.14, WHT, 0, 1.75, 0.0, 20); kk.z(0.66, 0.15, DK, 0, 1.75, 0.0, 20); kk.z(0.5, 0.16, BLU, 0, 1.75, 0.0, 20); kk.z(0.34, 0.17, RED, 0, 1.75, 0.0, 20); kk.z(0.16, 0.18, GOLD, 0, 1.75, 0.0, 14); })); sol(17.5, 37.2, 0.8, 0.5); sol(21.5, 37.2, 0.8, 0.5); sol(25.5, 37.2, 0.8, 0.5);
    anc("athletics", "archery target", 21.5, 2.9, 37.2, 21.5, 34.6);
    // trạm cứu thương: cáng + bảng chữ thập
    at(44.5, 37.6, 0, kk => { kk.b(0.1, 3.0, 0.1, GR, -1.5, 1.5, -1.0); kk.b(1.3, 1.0, 0.1, WHT, -1.5, 3.1, -1.0); kk.b(0.8, 0.22, 0.12, GRN, -1.5, 3.1, -0.95); kk.b(0.22, 0.8, 0.12, GRN, -1.5, 3.1, -0.95); kk.b(0.12, 0.12, 2.2, DG, -0.45, 0.8, 0.0); kk.b(0.12, 0.12, 2.2, DG, 0.45, 0.8, 0.0); kk.b(0.84, 0.1, 1.8, 0x74c0fc, 0, 0.88, 0.0); kk.b(0.8, 0.08, 0.5, WHT, 0, 0.96, -0.7); [-1, 1].forEach(a => [-1, 1].forEach(b => kk.b(0.08, 0.7, 0.08, GR, a * 0.45, 0.35, b * 0.95))); kk.b(0.08, 0.1, 0.4, ORG, -0.55, 0.9, -1.2); kk.b(0.08, 0.1, 0.4, ORG, 0.55, 0.9, -1.2); kk.b(0.08, 0.1, 0.4, ORG, -0.55, 0.9, 1.2); kk.b(0.08, 0.1, 0.4, ORG, 0.55, 0.9, 1.2); }); sol(44.5, 37.6, 0.8, 1.2); sol(43, 36.6, 0.2, 0.2); anc("athletics", "stretcher", 44.5, 2.2, 37.6, 44.5, 40.8);
    // ---- GYM (tây-nam) ----
    { const gt = skin(37, 22.5, 12, (x, w, h) => { x.fillStyle = "#3b4252"; x.fillRect(0, 0, w, h); for (let X = 0; X < w; X += 1) { x.fillStyle = Math.round(X) % 2 ? "#363d4d" : "#40485a"; x.fillRect(X, 0, 1, h); } x.strokeStyle = "#fab005"; x.lineWidth = 0.1; x.strokeRect(0.5, 0.5, w - 1, h - 1); }); flat(37, 22.5, 0xffffff, -30.5, 36.25, 0.024).material = new THREE.MeshLambertMaterial({ map: gt }); }
    const gzone = [];
    at(-44, 29.8, 0, kk => { kk.b(3.2, 0.4, 3.2, DG, 0, 0.5, 0); kk.b(2.6, 0.06, 2.6, DK, 0, 0.95, 0); kk.b(2.8, 0.05, 2.8, 0x4dabf7, 0, 0.99, 0); for (let i = 0; i < 8; i++) { const a = i * 0.785; kk.b(0.08, 0.5, 0.08, YEL, Math.cos(a) * 1.5, 0.5, Math.sin(a) * 1.5); } for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.39; kk.tube(Math.cos(a) * 1.5, 0.3, Math.cos(a) * 1.5, 0.7, GR, 0.03, Math.sin(a) * 1.5); } }); sol(-44, 29.8, 1.7, 1.7); anc("gym", "trampoline", -44, 2.4, 29.8, -44, 33.3);
    at(-37, 29.8, 0, kk => { kk.b(5.0, 0.2, 0.5, 0xd9a066, 0, 1.2, 0); kk.b(5.0, 0.04, 0.5, 0xc0392b, 0, 1.32, 0); [-2, 2].forEach(a => { kk.b(0.12, 1.2, 0.12, GR, a, 0.6, 0); kk.b(0.8, 0.08, 0.8, DG, a, 0.04, 0); }); kk.b(1.2, 0.1, 1.4, 0x74c0fc, 0, 0.05, 0.0); }); sol(-37, 29.8, 2.6, 0.5); anc("gym", "balance beam", -37, 2.4, 29.8, -37, 33.0);
    at(-30, 29.8, 0, kk => { [-1, 1].forEach(a => { kk.b(0.12, 1.6, 0.12, GR, 0, 0.8, a * 1.1); kk.b(0.8, 0.1, 0.8, DG, 0, 0.05, a * 1.1); }); [-0.5, 0.5].forEach(a => kk.b(0.07, 0.07, 3.2, WOOD, a, 1.55, 0)); [-1, 1].forEach(a => kk.b(1.3, 0.08, 0.1, GR, 0.0, 1.5, a * 1.1)); }); sol(-30, 29.8, 0.8, 1.7); anc("gym", "parallel bars", -30, 2.2, 29.8, -30, 33.0);
    at(-23, 29.8, 0, kk => { [-1.2, 1.2].forEach(a => { kk.b(0.14, 3.2, 0.14, GR, a, 1.6, 0); kk.b(0.9, 0.1, 0.9, DG, a, 0.05, 0); }); kk.x(0.05, 2.6, LG, 0, 3.0, 0, 8); kk.x(0.05, 2.4, LG, 0, 2.2, 0, 8).scale.y = 2.4; [-0.4, 0.4].forEach(a => kk.b(0.05, 0.5, 0.05, DK, a, 2.6, 0)); }); sol(-23, 29.8, 1.4, 0.5); anc("gym", "pull-up bar", -23, 3.7, 29.8, -23, 33.0);
    at(-16.5, 29.8, 0, kk => { [[0, WHT, 0], [-0.8, 0x74c0fc, 0.1], [0.8, PNK, -0.1]].forEach(([a, c, r], i) => { kk.b(0.7, 0.04, 2.2, c, a, 0.03, 0.0).rotation.y = r; }); kk.y(0.14, 0.9, 0x20c997, -0.6, 0.25, -0.5, 10).rotation.z = Math.PI / 2; kk.y(0.14, 0.9, 0xff8787, -0.6, 0.45, -0.5, 10).rotation.z = Math.PI / 2; kk.s(0.35, 0.35, 0.35, 0x9775fa, 0.8, 0.4, 0.4, 10); }); anc("gym", "yoga mat", -16.5, 1.3, 29.8, -16.5, 32.6);
    at(-44, 37, 0, kk => { kk.b(0.9, 0.3, 2.0, DK, 0, 0.4, 0.0); kk.b(0.8, 0.06, 1.8, 0x343a40, 0, 0.62, 0.0); [-0.4, 0.4].forEach(a => kk.b(0.06, 1.5, 0.06, GR, a, 1.2, -0.9)); kk.b(0.9, 0.5, 0.2, DK, 0, 1.9, -1.0); kk.gb(0.5, 0.3, 0.05, 0x69db7c, 0, 1.95, -0.88); [-0.4, 0.4].forEach(a => kk.b(0.06, 0.06, 0.9, DG, a, 1.4, -0.45)); }); sol(-44, 37, 0.6, 1.1); anc("gym", "treadmill", -44, 2.5, 37, -44, 40.2);
    at(-38.5, 37, 0, kk => { kk.b(0.5, 0.1, 1.5, DK, 0, 0.05, 0.0); kk.tube(0, 0.2, 0.0, 0.9, RED, 0.05, 0); kk.y(0.4, 0.14, 0xff8787, 0, 0.95, 0.55, 10).rotation.x = Math.PI / 2; kk.b(0.5, 0.1, 0.4, DK, 0, 1.05, -0.4); kk.tube(0, 0.9, 0, 1.4, DG, 0.04, 0.5); kk.b(0.5, 0.06, 0.06, DG, 0, 1.4, 0.5); kk.b(0.3, 0.2, 0.05, DK, 0, 1.52, 0.5); kk.y(0.3, 0.1, 0xff8787, 0, 0.5, -0.1, 12).rotation.z = Math.PI / 2; kk.b(0.5, 0.6, 0.2, RED, 0, 0.5, -0.6); }); sol(-38.5, 37, 0.5, 0.9); anc("gym", "exercise bike", -38.5, 2.1, 37, -38.5, 40.0);
    at(-33, 37, 0, kk => { kk.b(1.2, 0.5, 1.2, DG, 0, 0.25, 0.0); kk.s(0.5, 0.5, 0.5, ORG, 0, 0.95, 0.0, 12); kk.b(1.0, 0.04, 0.1, DK, 0, 0.95, 0.0); kk.o(0.5, 0.03, DK, 0, 0.95, 0.0, 16); }); sol(-33, 37, 0.65, 0.65); anc("gym", "medicine ball", -33, 2.0, 37, -33, 40.0);
    at(-28, 37, 0, kk => { kk.b(1.6, 0.6, 1.0, DG, 0, 0.3, 0.0); [-0.5, 0, 0.5].forEach((a, i) => { kk.s(0.26, 0.24, 0.26, i ? 0x495057 : DK, a, 0.82, 0.0, 10); kk.o(0.14, 0.04, i ? 0x495057 : DK, a, 1.15, 0.0, 10); kk.b(0.12, 0.05, 0.14, YEL, a, 0.82, 0.25); }); }); sol(-28, 37, 0.85, 0.55); anc("gym", "kettlebell", -28, 2.0, 37, -28, 40.0);
    at(-23, 37, 0, kk => { kk.b(2.0, 0.9, 0.7, DG, 0, 0.45, 0.0); kk.b(2.0, 0.08, 0.7, YEL, 0, 0.92, 0.0); [[-0.7, 0.22, RED], [-0.2, 0.28, BLU], [0.4, 0.34, GRN]].forEach(([a, r, c]) => { kk.x(0.07, 0.5, GR, a, 1.15, 0.0, 6); kk.x(r * 0.5, 0.14, c, a - 0.2, 1.15, 0.0, 10); kk.x(r * 0.5, 0.14, c, a + 0.2, 1.15, 0.0, 10); }); }); sol(-23, 37, 1.1, 0.5); anc("gym", "dumbbell", -23, 2.0, 37, -23, 40.0);
    at(-17.5, 37, 0, kk => { [-1.2, 1.2].forEach(a => { kk.b(0.12, 1.5, 0.12, GR, a, 0.75, 0.0); kk.b(0.12, 0.12, 0.8, GR, a, 1.45, 0.2); kk.b(0.8, 0.08, 0.8, DG, a, 0.04, 0); }); kk.x(0.05, 3.3, LG, 0, 1.55, 0.2, 8); [-1, 1].forEach(a => { kk.x(0.45, 0.14, DK, a * 1.4, 1.55, 0.2, 14); kk.x(0.33, 0.14, RED, a * 1.2, 1.55, 0.2, 14); }); kk.b(0.6, 0.35, 1.6, DG, 0, 0.18, 1.0); }); sol(-17.5, 37.3, 1.5, 0.8); anc("gym", "barbell", -17.5, 2.6, 37.2, -17.5, 40.4);
    // tường leo (sát tường nam)
    at(-30, 47.2, Math.PI, kk => { kk.b(8, 8.4, 0.3, 0xe9ecef, 0, 4.2, 0.0); for (let i = 0; i < 30; i++) { const hx = (hash(i * 3) - 0.5) * 7.4, hy = 0.6 + (i + 0.5) * 0.26; kk.b(0.4, 0.2, 0.2, [RED, YEL, BLU, GRN, ORG, PNK][i % 6], hx, hy, 0.25); } kk.b(8.2, 0.2, 0.5, DG, 0, 8.5, 0.0); kk.b(8, 0.3, 1.4, 0x74c0fc, 0, 0.15, 0.7); }); sol(-30, 46.6, 4.0, 0.9); anc("gym", "climbing wall", -30, 4.0, 46.2, -30, 43.2);
    // ---- GEAR WALK (lối chính) ----
    const gearL = [[22.5, "trophy"], [26.2, "medal"], [29.9, "jersey"], [33.6, "shin guard"], [37.3, "football boots"], [41.0, "red card"], [44.7, "armband"]];
    const gearR = [[22.5, "referee"], [26.2, "goalkeeper"], [29.9, "yellow card"], [33.6, "starting gun"], [37.3, "cone"], [41.0, "podium"]];
    const personM = (kk, shirt, shorts, o) => { o = o || {}; const y0 = o.y0 || 0.78; [-0.14, 0.14].forEach(a => { kk.b(0.2, 0.7, 0.22, o.sock || WHT, a, y0 + 0.35, 0); kk.b(0.22, 0.12, 0.34, DK, a, y0 + 0.06, 0.05); }); kk.b(0.5, 0.3, 0.3, shorts, 0, y0 + 0.82, 0); kk.b(0.52, 0.62, 0.3, shirt, 0, y0 + 1.28, 0);
      [-1, 1].forEach(s => { const arm = kk.b(0.14, 0.58, 0.14, o.sleeve || shirt, s * 0.36, y0 + 1.3, 0.0); arm.rotation.z = (o.up ? s * 2.4 : s * 0.15); const hd = kk.s(0.11, 0.11, 0.11, o.glove || SKIN, s * (o.up ? 0.66 : 0.42), y0 + (o.up ? 1.78 : 0.98), 0.0, 6); }); kk.s(0.19, 0.2, 0.19, SKIN, 0, y0 + 1.8, 0, 8); kk.h(0.2, 0.18, 0.2, o.hair || DK, 0, y0 + 1.82, -0.02); };
    const Gm = {
      trophy: kk => { kk.b(0.6, 0.15, 0.6, DK, 0, 0.85, 0); kk.y(0.08, 0.6, GOLD, 0, 1.2, 0, 8); kk.y(0.28, 0.6, GOLD, 0, 1.75, 0, 12, 1.5); [-1, 1].forEach(s => kk.o(0.18, 0.035, GOLD, s * 0.46, 1.75, 0, 10, Math.PI).rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2); kk.s(0.12, 0.12, 0.12, GOLD, 0, 2.15, 0, 8); },
      medal: kk => { kk.b(0.1, 0.5, 0.03, RED, -0.14, 1.35, 0.0).rotation.z = 0.5; kk.b(0.1, 0.5, 0.03, BLU, 0.14, 1.35, 0.0).rotation.z = -0.5; kk.z(0.33, 0.07, GOLD, 0, 1.0, 0.0, 20); kk.z(0.24, 0.09, 0xffe08a, 0, 1.0, 0.0, 16); kk.s(0.1, 0.1, 0.04, GOLD, 0, 1.0, 0.06, 6); kk.y(0.04, 0.05, GOLD, 0, 1.64, 0, 6); },
      jersey: kk => { kk.b(0.1, 0.1, 0.1, GR, 0, 1.0, 0); kk.b(0.8, 0.7, 0.25, RED, 0, 1.25, 0.0); kk.b(0.3, 0.12, 0.26, WHT, 0, 1.6, 0.0); [-1, 1].forEach(s => { kk.b(0.3, 0.25, 0.25, RED, s * 0.5, 1.5, 0.0).rotation.z = s * 0.6; kk.b(0.32, 0.06, 0.26, WHT, s * 0.56, 1.38, 0).rotation.z = s * 0.6; }); kk.b(0.3, 0.3, 0.03, WHT, 0, 1.25, 0.14); kk.b(0.06, 0.2, 0.04, DK, -0.05, 1.25, 0.16); kk.b(0.12, 0.05, 0.04, DK, 0.05, 1.3, 0.16); kk.b(0.12, 0.05, 0.04, DK, 0.05, 1.18, 0.16); },
      "shin guard": kk => { [-0.3, 0.3].forEach(a => { kk.b(0.38, 0.85, 0.1, 0xf1f3f5, a, 1.3, 0.0).rotation.z = a * 0.25; kk.b(0.3, 0.3, 0.12, BLU, a, 1.45, 0.02); kk.b(0.44, 0.06, 0.14, DK, a, 1.0, 0.02); kk.b(0.44, 0.06, 0.14, DK, a, 1.55, 0.02); }); },
      "football boots": kk => { [-0.34, 0.34].forEach(a => { kk.b(0.36, 0.1, 0.95, DK, a, 0.92, 0.0); kk.b(0.34, 0.3, 0.55, BLU, a, 1.12, 0.1); kk.s(0.17, 0.15, 0.2, BLU, a, 1.1, 0.4, 8); kk.b(0.3, 0.5, 0.3, BLU, a, 1.3, -0.25); kk.b(0.08, 0.05, 0.3, WHT, a, 1.3, 0.1); for (let i = 0; i < 3; i++) { kk.y(0.04, 0.08, 0xe9ecef, a - 0.1, 0.85, -0.3 + i * 0.3, 5); kk.y(0.04, 0.08, 0xe9ecef, a + 0.1, 0.85, -0.3 + i * 0.3, 5); } }); },
      "red card": kk => { kk.b(0.5, 0.07, 0.5, DG, 0, 0.87, 0); kk.b(0.5, 0.75, 0.04, RED, 0, 1.3, 0.0).rotation.x = -0.2; kk.b(0.4, 0.06, 0.05, 0xc92a2a, 0, 1.05, 0.04); },
      "yellow card": kk => { kk.b(0.5, 0.07, 0.5, DG, 0, 0.87, 0); kk.b(0.5, 0.75, 0.04, YEL, 0, 1.3, 0.0).rotation.x = -0.2; kk.b(0.4, 0.06, 0.05, 0xe67700, 0, 1.05, 0.04); },
      armband: kk => { kk.y(0.3, 0.28, DK, 0, 1.0, 0, 14); kk.y(0.31, 0.12, YEL, 0, 1.0, 0, 14); kk.b(0.14, 0.14, 0.04, WHT, 0, 1.0, 0.31); kk.b(0.04, 0.14, 0.04, DK, -0.04, 1.0, 0.33); kk.b(0.1, 0.04, 0.04, DK, 0.0, 1.06, 0.33); kk.b(0.1, 0.04, 0.04, DK, 0.0, 0.94, 0.33); kk.y(0.25, 0.4, 0xf1c9a0, 0, 1.2, 0, 10); kk.b(0.5, 0.05, 0.5, DG, 0, 0.82, 0); },
      referee: kk => { personM(kk, DK, DK, { sock: DK, hair: 0x6d4c41, sleeve: DK }); kk.b(0.08, 0.06, 0.08, YEL, 0.0, 2.2, 0.13).visible = true; kk.b(0.12, 0.1, 0.02, YEL, 0.3, 1.8, 0.16); kk.b(0.52, 0.06, 0.32, YEL, 0, 1.58, 0); kk.y(0.04, 0.06, GR, 0.0, 2.4, 0.1, 6); },
      goalkeeper: kk => { personM(kk, GRN, DK, { up: true, glove: ORG, sock: GRN, hair: 0x6d4c41, sleeve: GRN }); kk.s(0.13, 0.13, 0.13, ORG, -0.66, 2.55, 0, 6); kk.s(0.13, 0.13, 0.13, ORG, 0.66, 2.55, 0, 6); },
      "starting gun": kk => { kk.b(0.5, 0.05, 0.7, DG, 0, 0.84, 0); kk.b(0.14, 0.2, 0.7, DK, 0, 1.2, 0.0); kk.b(0.14, 0.4, 0.14, DK, 0, 0.98, -0.28).rotation.x = 0.3; kk.y(0.07, 0.35, GR, 0, 1.28, 0.55, 8).rotation.x = Math.PI / 2; kk.y(0.08, 0.06, ORG, 0, 1.28, 0.78, 8).rotation.x = Math.PI / 2; kk.gs(0.2, 0.18, 0.2, 0xffd43b, 0, 1.3, 0.95, 6); },
      cone: kk => { [[-0.35, 0, 0], [0.35, -0.2, 0.0], [0, 0.4, 0.0]].forEach(([a, b, c], i) => { kk.b(0.55, 0.05, 0.55, ORG, a, 0.86, b + c); kk.y(0.22, 0.75, ORG, a, 1.3, b + c, 10, 0.12); kk.y(0.18, 0.1, WHT, a, 1.28, b + c, 10, 0.5); }); },
      podium: kk => { kk.b(1.1, 1.0, 1.1, GOLD, 0, 0.5, 0.0); kk.b(1.1, 0.7, 1.1, LG, -1.1, 0.35, 0); kk.b(1.1, 0.5, 1.1, 0xc9803d, 1.1, 0.25, 0); kk.b(1.1, 0.02, 1.12, WHT, 0, 0.85, 0); kk.b(0.4, 0.5, 0.04, DK, 0, 0.55, 0.57); kk.b(0.4, 0.4, 0.04, DK, -1.1, 0.4, 0.57); kk.b(0.4, 0.3, 0.04, DK, 1.1, 0.3, 0.57); kk.b(0.06, 0.4, 0.04, WHT, 0, 0.55, 0.6); kk.b(0.2, 0.06, 0.04, WHT, -1.1, 0.4, 0.6); kk.b(0.2, 0.06, 0.04, WHT, 1.1, 0.3, 0.6); }
    };
    const putGear = (list, x, ry, sx) => list.forEach(([z, w]) => { at(x, z, ry, kk => { if (w !== "podium") { kk.b(1.2, 0.8, 1.0, 0xe9ecef, 0, 0.4, 0); kk.b(1.24, 0.12, 1.04, w === "referee" || w === "goalkeeper" ? BLU : GOLD, 0, 0.75, 0); } Gm[w](kk); }); sol(x, z, w === "podium" ? 0.8 : 0.65, w === "podium" ? 1.9 : 0.65); const yy = w === "referee" || w === "goalkeeper" ? 3.3 : w === "podium" ? 2.3 : 2.4; anc("gear", w, x, yy, z, sx, z); });
    putGear(gearL, -9.6, Math.PI / 2, -6.7); putGear(gearR, 9.6, -Math.PI / 2, 6.7);
    // đài giữa sảnh: cúp vàng khổng lồ + vòng xoay
    at(0, 8, 0, kk => { kk.y(3.2, 0.5, 0xe9ecef, 0, 0.25, 0, 24); kk.y(2.6, 0.5, BLU, 0, 0.75, 0, 24); kk.y(0.4, 2.2, GOLD, 0, 2.1, 0, 12); kk.y(1.3, 2.0, GOLD, 0, 4.0, 0, 18, 1.6); kk.y(1.4, 0.2, 0xffe08a, 0, 5.1, 0, 18); [-1, 1].forEach(s => kk.o(0.8, 0.12, GOLD, s * 2.2, 4.0, 0, 14, Math.PI).rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2); kk.s(0.7, 0.7, 0.7, GOLD, 0, 5.5, 0, 12); }); sol(0, 8, 3.2, 3.2);
    { const ring = new THREE.Group(); ring.position.set(0, 4.6, 8); dyn.add(ring); const kr = K(ring); kr.o(2.6, 0.1, 0xffe08a, 0, 0, 0, 40); const r2 = kr.o(2.9, 0.07, 0x74c0fc, 0, 0, 0, 40); r2.rotation.x = Math.PI / 2; ring.traverse(m => { m.userData.flag = true; }); V.spin.push({ o: ring, v: 0.6, ax: "y" }); const ring2 = new THREE.Group(); ring2.position.set(0, 4.6, 8); dyn.add(ring2); const k2 = K(ring2); const r3 = k2.o(3.3, 0.06, 0xff8787, 0, 0, 0, 40); r3.rotation.x = Math.PI / 3; ring2.traverse(m => { m.userData.flag = true; }); V.spin.push({ o: ring2, v: -0.4, ax: "y" });
      const pl = textPlate("VERSE MEGA STADIUM", 4.4, 0.55, "#1b2a4a", "#ffd43b"); pl.position.set(0, 0.85, 8 + 2.62); pl.rotation.x = -0.25; R.add(pl); }
    // cột cờ thể thao (cờ màu, không quốc kỳ)
    [[-9, 0.5, "#e03131", "#fab005"], [9, 0.5, "#1c7ed6", "#f8f9fa"], [-9, 14.5, "#2f9e44", "#fab005"], [9, 14.5, "#7048e8", "#f8f9fa"]].forEach(([x, z, c1, c2], i) => {
      k.b(0.2, 9, 0.2, LG, x, 4.5, z); k.b(0.6, 0.25, 0.6, DG, x, 0.12, z); k.s(0.18, 0.18, 0.18, GOLD, x, 9.1, z, 6); sol(x, z, 0.3, 0.3);
      const ft = skin(3, 1.8, 24, (cx2, w, h) => { cx2.fillStyle = c1; cx2.fillRect(0, 0, w, h); cx2.fillStyle = c2; for (let j = 0; j < 3; j++) cx2.fillRect(0, j * h / 3 + h / 6, w, h / 6); cx2.fillStyle = "#fff"; cx2.beginPath(); cx2.arc(w / 2, h / 2, 0.45, 0, 7); cx2.fill(); });
      const fm = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.8), new THREE.MeshLambertMaterial({ map: ft, side: THREE.DoubleSide })); fm.position.set(x + 1.6, 8.0, z); fm.userData.flag = true; dyn.add(fm); V.flags.push({ m: fm, ph: i * 1.3, bx: x + 1.6 }); });
    // biển khu vực treo trần
    [["⚽ FOOTBALL & TRACK", 0, -30, 9.5, 0], ["🏊 SWIMMING POOL", -30, 11, 9.5, 0.0], ["🏀 INDOOR COURTS", 30, 6, 9.5, 0.0], ["🏋️ GYM", -30, 26.8, 8.0, 0], ["🎯 FIELD EVENTS", 30, 26.8, 8.0, 0], ["🏅 GEAR WALK", 0, 20.5, 8.0, 0]].forEach(([t, x, z, y]) => {
      const pl = textPlate(t, 8.6, 1.0, "#1b2a4a", "#ffd43b"); pl.position.set(x, y + 4.5, z); R.add(pl); const pl2 = pl.clone(); pl2.rotation.y = Math.PI; pl2.position.z -= 0.08; R.add(pl2); k.b(0.08, 6, 0.08, GR, x - 4, y + 7.5, z); k.b(0.08, 6, 0.08, GR, x + 4, y + 7.5, z); k.b(8.8, 1.2, 0.12, DG, x, y + 4.5, z - 0.04); });
    // ---- anchors: khớp theo TỪ (thứ tự = VOCAB.stadium) ----
    P.anchors = {}; const voc = (typeof VOCAB !== "undefined" && VOCAB[P.id]) || [];
    voc.forEach(v => { const a = (reg[v.at] || {})[v.w]; (P.anchors[v.at] = P.anchors[v.at] || []).push(a || [cx, 1, cz + 20, cx, cz + 20]); if (!a && typeof console !== "undefined") console.warn("stadium: chưa có chỗ bày cho", v.at, v.w); });
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    const lit = bake(ST, false), glow = bake(ST, true); R.add(lit); R.add(glow);
    V.boardDone = false;
  }
  function drawBoard(sec) {
    const c = V.sbCv, x = c.getContext("2d"), blink = (sec % 2) === 0; x.fillStyle = "#0b1020"; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = "#1c7ed6"; x.fillRect(20, 20, 270, 70); x.fillStyle = "#e03131"; x.fillRect(350, 20, 270, 70); x.fillStyle = "#fff"; x.font = "bold 42px system-ui"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("HOME", 155, 56); x.fillText("AWAY", 485, 56);
    x.fillStyle = "#ffd43b"; x.font = "bold 120px monospace"; x.fillText(String(2 + Math.floor(sec / 40) % 3), 155, 160); x.fillText(String(1 + Math.floor(sec / 55) % 3), 485, 160); x.fillStyle = blink ? "#fff" : "#555"; x.fillText(":", 320, 150);
    const m = Math.floor(sec / 60) % 90, s = sec % 60; x.fillStyle = "#40c057"; x.font = "bold 46px monospace"; x.fillText((m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s, 320, 226);
    V.sbTex.needsUpdate = true;
  }
  TICKS.push((dt, t) => {
    if (!V || typeof room === "undefined" || !room || room.P !== V.P) return;
    const sec = Math.floor(t); if (sec !== V.sbSec) { V.sbSec = sec; drawBoard(sec); }
    V.spin.forEach(s => { s.o.rotation[s.ax] += s.v * dt; });
    if (V.water) V.water.offset.set((t * 0.04) % 1, (t * 0.02) % 1);
    V.flags.forEach(f => { f.m.rotation.y = Math.sin(t * 2 + f.ph) * 0.35; f.m.scale.x = 0.9 + Math.sin(t * 3 + f.ph) * 0.08; });
  });
  return { furnish };
})();
INTERIORS["stadiumhall"] = { furnish: STADIUM_HALL.furnish, customWalls: true, bright: true };
