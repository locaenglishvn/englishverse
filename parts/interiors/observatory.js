/* EnglishVerse – nội thất ĐÀI THIÊN VĂN (layout: "observatoryhall", 28 × 34 m, trần 12 m). Mỗi nơi 1 file (xem docs/TEAM.md).
   Phòng tối kiểu cung thiên văn: tường xanh đêm có chòm sao, trần VÒM SAO (bán cầu nhìn từ trong).
   Đi từ cửa (nam) vào:
     GIỮA (telescope): kính thiên văn lớn trên trụ + lan can tròn, ghế quan sát, sổ ghi chép – Galileo.
     TRÁI (planets): mô hình hệ Mặt Trời trên bàn tròn (hành tinh quay), tủ kính sao chổi / tiểu hành tinh.
     PHẢI (space): bộ đồ du hành trên bục, đá Mặt Trăng trong hộp kính, mô hình tàu đổ bộ – Armstrong.
     CUỐI (photo): bàn đèn soi tấm kính ảnh, ảnh thiên hà treo tường – Hubble; giữa tường: CỔNG MẶT TRĂNG (bản đồ Mặt Trăng – làm sau). */
const OBS_HALL = (function () {
  let A = null;
  const starTex = (w, h, n, bg) => skin(w, h, 20, (x, W, H) => { x.fillStyle = bg; x.fillRect(0, 0, W, H);
    for (let i = 0; i < n; i++) { const s = 0.02 + (i % 5 === 0 ? 0.05 : (i % 3) * 0.015); x.fillStyle = i % 7 ? "#fff8dc" : "#a5d8ff"; x.fillRect((i * 0.6180339 * W * 7) % W, (i * 0.4142 * H * 5 + i * 0.07) % H, s, s); } });
  function wall(len, h) {   // tường xanh đêm + chòm sao vẽ nét + diềm đèn LED xanh
    const t = skin(8, h, 20, (x, W, H) => {
      const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#0b1430"); gr.addColorStop(1, "#1b2a4a"); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 70; i++) { x.fillStyle = "#fff8dc"; const s = 0.03 + (i % 4) * 0.015; x.fillRect((i * 4.944) % W, (i * 3.317) % (H - 2), s, s); }
      x.strokeStyle = "rgba(165,216,255,.55)"; x.lineWidth = 0.03; x.fillStyle = "#ffe066";
      const cons = [[[1, 2], [1.8, 1.6], [2.6, 1.9], [3.3, 1.4], [3.7, 2.2], [3, 2.6]], [[5, 3.4], [5.6, 2.8], [6.5, 3], [6.9, 2.3]]];
      cons.forEach(c => { x.beginPath(); c.forEach(([X, Y], i) => i ? x.lineTo(X, Y) : x.moveTo(X, Y)); x.stroke(); c.forEach(([X, Y]) => { x.beginPath(); x.arc(X, Y, 0.06, 0, 7); x.fill(); }); });
      x.fillStyle = "#24345c"; x.fillRect(0, H - 1.1, W, 1.1); x.fillStyle = "#4dabf7"; x.fillRect(0, H - 1.15, W, 0.05); });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(len / 8, 1); return new THREE.MeshLambertMaterial({ map: t });
  }
  function furnish(P, g, cx, cz, W, D) {
    const Ht = (P.size || {}).h || 12, HW = W / 2, HD = D / 2, S = P.room.solids, NAVY = 0x1b2a4a, STEEL = 0xadb5bd, WHITE = 0xf1f3f5, GOLD = 0xc9a227;
    // ---- SÀN xanh xám + vòng hoàng đạo quanh kính thiên văn ----
    g.children[0].material = mat(0x2b3550);
    const TX = cx, TZ = cz - 2;
    const zr = new THREE.Mesh(new THREE.RingGeometry(3.2, 3.6, 48), mat(GOLD)); zr.rotation.x = -Math.PI / 2; zr.position.set(TX, 0.02, TZ); zr.userData.flat = true; g.add(zr);
    const zr2 = new THREE.Mesh(new THREE.CircleGeometry(3.2, 48), mat(0x223055)); zr2.rotation.x = -Math.PI / 2; zr2.position.set(TX, 0.015, TZ); zr2.userData.flat = true; g.add(zr2);
    // ---- TRẦN: mặt trần sao + VÒM SAO bán cầu (nhìn từ trong) ----
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: starTex(W, D, 260, "#0b1430") })); ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, Ht, cz); ceil.userData.flat = true; g.add(ceil);
    const sky = new THREE.Mesh(new THREE.SphereGeometry(10.5, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: starTex(30, 10, 500, "#0d1838"), side: THREE.BackSide }));
    sky.scale.y = 0.45; sky.position.set(TX, Ht - 4.75, TZ); sky.userData.flat = true; g.add(sky);   // vòm dẹt: mép dưới cao 7 m (trên đầu người)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(10.5, 0.15, 6, 64), mat(0x4dabf7)); rim.rotation.x = Math.PI / 2; rim.position.set(TX, Ht - 4.75, TZ); rim.userData.flat = true; g.add(rim);
    // ---- GIỮA: KÍNH THIÊN VĂN lớn trên trụ ----
    lc(g, 0.9, 1.1, 2.2, NAVY, TX, 1.1, TZ, 20);
    lb(g, 0.25, 1.4, 1.6, STEEL, TX - 0.75, 2.8, TZ); lb(g, 0.25, 1.4, 1.6, STEEL, TX + 0.75, 2.8, TZ); lb(g, 1.75, 0.25, 1.6, STEEL, TX, 2.25, TZ);   // giá chạc
    const tube = new THREE.Group(); tube.position.set(TX, 3.2, TZ); tube.rotation.x = 0.6; g.add(tube);   // ống kính chĩa lên vòm (về phía sau)
    const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 6, 20), mat(WHITE)); tube.add(tb);
    [-2.6, 0.2, 2.7].forEach(y => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.22, 20), mat(NAVY)); b.position.y = y; tube.add(b); });
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.52, 20), new THREE.MeshBasicMaterial({ color: 0x74c0fc })); lens.rotation.x = -Math.PI / 2; lens.position.y = 3.02; tube.add(lens);
    const fs = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.4, 10), mat(NAVY)); fs.position.set(0.75, 1.2, 0); tube.add(fs);   // ống ngắm phụ
    const ep = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.5, 10), mat(0x343a40)); ep.position.set(0, -2.9, 0.45); ep.rotation.x = Math.PI / 2; tube.add(ep);   // thị kính
    // lan can tròn (cột + vòng)
    const rail = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.06, 6, 48), mat(GOLD)); rail.rotation.x = Math.PI / 2; rail.position.set(TX, 1.05, TZ); g.add(rail);
    for (let i = 0; i < 16; i++) { if (i === 4) continue; const a = i / 16 * Math.PI * 2; lc(g, 0.04, 0.04, 1.05, GOLD, TX + Math.cos(a) * 2.6, 0.52, TZ + Math.sin(a) * 2.6, 6); }
    S.push({ x: TX, z: TZ, hw: 2.7, hd: 2.7 });
    // ghế quan sát + bàn sổ ghi chép (phía trước, ngoài lan can)
    const OX = TX + 3.6, OZ = TZ + 2.6;
    lc(g, 0.35, 0.4, 0.5, 0x343a40, OX, 0.25, OZ, 12); lb(g, 0.7, 0.1, 0.7, 0xc92a2a, OX, 0.55, OZ); lb(g, 0.7, 0.8, 0.1, 0xc92a2a, OX, 0.95, OZ + 0.32); S.push({ x: OX, z: OZ, hw: 0.45, hd: 0.45 });
    const NX = TX - 3.8, NZ = TZ + 2.4;
    lb(g, 1.8, 0.08, 0.9, 0x5a3a20, NX, 1, NZ); [[-0.8, -0.35], [0.8, -0.35], [-0.8, 0.35], [0.8, 0.35]].forEach(([dx, dz]) => lb(g, 0.07, 1, 0.07, 0x3a2212, NX + dx, 0.5, NZ + dz)); S.push({ x: NX, z: NZ, hw: 1, hd: 0.55 });
    lb(g, 0.5, 0.04, 0.36, 0xf4ead2, NX - 0.3, 1.06, NZ); lb(g, 0.36, 0.06, 0.26, 0x1864ab, NX + 0.45, 1.07, NZ + 0.1);
    const red = lc(g, 0.05, 0.05, 0.25, 0x343a40, NX + 0.1, 1.08, NZ - 0.25, 8); red.rotation.z = Math.PI / 2;
    const brass = lc(g, 0.06, 0.07, 0.75, GOLD, NX - 0.75, 1.1, NZ + 0.2, 10); brass.rotation.z = Math.PI / 2;   // ống đồng cổ (nhiệm vụ Galileo)
    // ---- TRÁI: MÔ HÌNH HỆ MẶT TRỜI (hành tinh quay) + tủ kính sao chổi ----
    const MX = cx - 8.6, MZ = cz + 3;
    lc(g, 3.4, 3.4, 0.12, NAVY, MX, 0.9, MZ, 40); lc(g, 3.2, 3.2, 0.85, 0x24345c, MX, 0.43, MZ, 40); S.push({ x: MX, z: MZ, hw: 3.45, hd: 3.45 });
    const dyn = new THREE.Group(); g.add(dyn); P.dyn = dyn;
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffc94d })); sun.position.set(MX, 1.8, MZ); dyn.add(sun);
    const planets = [[0.9, 0.09, 0xb0a08a], [1.3, 0.14, 0xe8c27a], [1.75, 0.15, 0x4a90e2], [2.15, 0.11, 0xd9480f], [2.6, 0.3, 0xd9a066], [3.05, 0.25, 0xf2d08a]].map(([r, s, c], i) => {
      const o = new THREE.Mesh(new THREE.SphereGeometry(s, 14, 10), mat(c)); dyn.add(o);
      const orbit = new THREE.Mesh(new THREE.RingGeometry(r - 0.01, r + 0.01, 48), new THREE.MeshBasicMaterial({ color: 0x4dabf7, side: THREE.DoubleSide })); orbit.rotation.x = -Math.PI / 2; orbit.position.set(MX, 1.0, MZ); g.add(orbit);
      if (i === 5) { const rg = new THREE.Mesh(new THREE.RingGeometry(0.33, 0.5, 24), mat(0xe0b862, { side: THREE.DoubleSide })); rg.rotation.x = -Math.PI / 2 + 0.4; o.add(rg); }
      return { o, r, sp: 0.9 / (1 + i * 0.6), a: i * 1.7 }; });
    const CX = cx - HW + 0.8;   // tủ kính sao chổi / tiểu hành tinh / thiên thạch dọc tường trái
    [cz - 6, cz - 2.5].forEach((z, i) => { lb(g, 1.2, 1, 2.6, NAVY, CX, 0.5, z); const gl = lb(g, 1.1, 0.9, 2.5, 0xbfe3f0, CX, 1.45, z); gl.material = new THREE.MeshLambertMaterial({ color: 0xbfe3f0, transparent: true, opacity: 0.35 }); S.push({ x: CX, z, hw: 0.65, hd: 1.35 });
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28 + i * 0.08), mat(i ? 0x6b5e52 : 0x8a7f74)); rock.position.set(CX, 1.3, z - 0.5); g.add(rock); });
    const comet = new THREE.Mesh(new THREE.ConeGeometry(0.25, 2.4, 12), new THREE.MeshBasicMaterial({ color: 0xa5d8ff, transparent: true, opacity: 0.6 })); comet.rotation.z = -1.2; comet.position.set(cx - 8.5, 6.5, cz - 7); comet.userData.flat = true; g.add(comet);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), new THREE.MeshBasicMaterial({ color: 0xe7f5ff })); ch.position.set(cx - 9.6, 6.05, cz - 7); g.add(ch);
    // ---- PHẢI: BỘ ĐỒ DU HÀNH + đá Mặt Trăng + tàu đổ bộ + tên lửa ----
    const SX = cx + 9.5, SZ = cz + 3.5;
    lc(g, 1, 1.1, 0.4, NAVY, SX, 0.2, SZ, 20); S.push({ x: SX, z: SZ, hw: 1.1, hd: 1.1 });
    const suit = new THREE.Group(); suit.position.set(SX, 0.4, SZ); suit.rotation.y = -Math.PI / 2; g.add(suit);
    const SW = 0xf8f9fa;
    lb(suit, 0.75, 0.9, 0.5, SW, 0, 1.55, 0); lb(suit, 0.7, 0.75, 0.4, 0xe9ecef, 0, 1.6, -0.42);   // thân + ba lô ô-xy
    [-0.2, 0.2].forEach(dx => { lb(suit, 0.28, 1.05, 0.32, SW, dx, 0.55, 0); lb(suit, 0.32, 0.18, 0.42, 0x868e96, dx, 0.09, 0.04); });   // chân + ủng
    [-0.5, 0.5].forEach(dx => { const a = lb(suit, 0.22, 0.85, 0.26, SW, dx, 1.45, 0); a.rotation.z = dx > 0 ? -0.15 : 0.15; lb(suit, 0.22, 0.2, 0.24, 0x868e96, dx * 1.12, 0.98, 0); });
    const hel = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), mat(SW)); hel.position.set(0, 2.25, 0); suit.add(hel);
    const vis = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 10, -0.9, 1.8, 0.9, 1.1), mat(0xf2b134)); vis.position.set(0, 2.25, 0.06); suit.add(vis);
    const flag = skin(0.4, 0.25, 80, (x, w, h) => { x.fillStyle = "#1c7ed6"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.font = "bold 0.12px system-ui"; x.textAlign = "center"; x.fillText("EV", w / 2, 0.16); });
    face(suit, flag, 0.4, 0.25, -0.2, 1.75, 0.26);
    const RX = cx + HW - 1.2;   // hộp kính đá Mặt Trăng + mô hình tàu đổ bộ
    const RZ = cz - 3;
    lc(g, 0.45, 0.5, 1.1, NAVY, RX, 0.55, RZ, 12); const rc = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.6, 0.7), new THREE.MeshLambertMaterial({ color: 0xbfe3f0, transparent: true, opacity: 0.35 })); rc.position.set(RX, 1.42, RZ); g.add(rc);
    const mr = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2), mat(0x9a9a9a)); mr.position.set(RX, 1.3, RZ); g.add(mr); S.push({ x: RX, z: RZ, hw: 0.55, hd: 0.55 });
    const LX = cx + 8.2, LZ = cz - 7.5;   // tàu đổ bộ Mặt Trăng (mô hình)
    lb(g, 2.2, 0.5, 2.2, NAVY, LX, 0.25, LZ); S.push({ x: LX, z: LZ, hw: 1.15, hd: 1.15 });
    const lm = new THREE.Group(); lm.position.set(LX, 0.5, LZ); g.add(lm);
    const fo = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.5, 8), mat(0xe0b33a)); fo.position.y = 0.75; lm.add(fo);
    const cab = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42), mat(0xced4da)); cab.position.y = 1.25; lm.add(cab);
    [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2 + Math.PI / 4, l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), mat(0xadb5bd)); l.position.set(Math.cos(a) * 0.65, 0.4, Math.sin(a) * 0.65); l.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); lm.add(l); });
    const KX = cx + HW - 1.4, KZ = cz + 9.5;   // mô hình tên lửa cao
    lc(g, 0.5, 0.5, 5, WHITE, KX, 2.9, KZ, 16); const nose = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.4, 16), mat(0xe03131)); nose.position.set(KX, 6.1, KZ); g.add(nose);
    [0, 1, 2].forEach(i => { const a = i * Math.PI * 2 / 3, f = lb(g, 0.06, 1.2, 0.7, 0xe03131, KX + Math.cos(a) * 0.55, 0.9, KZ + Math.sin(a) * 0.55); f.rotation.y = -a; }); lc(g, 0.7, 0.7, 0.4, NAVY, KX, 0.2, KZ, 16); S.push({ x: KX, z: KZ, hw: 0.8, hd: 0.8 });
    // ---- CUỐI: bàn đèn soi tấm kính ảnh + ảnh thiên hà + CỔNG MẶT TRĂNG ----
    const PX = cx - 7, PZ = cz - HD + 2.4;
    lb(g, 3.6, 0.9, 1.2, 0x343a40, PX, 0.45, PZ); const lbx = lb(g, 3.4, 0.06, 1, 0xffffff, PX, 0.93, PZ); lbx.material = new THREE.MeshBasicMaterial({ color: 0xf1f8ff }); S.push({ x: PX, z: PZ, hw: 1.9, hd: 0.7 });
    const plate = skin(0.5, 0.4, 100, (x, w, h) => { x.fillStyle = "#111"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; for (let i = 0; i < 30; i++) x.fillRect((i * 0.137) % w, (i * 0.093) % h, 0.006 + (i % 3) * 0.004, 0.006); x.fillStyle = "rgba(255,255,255,.5)"; x.beginPath(); x.ellipse(w / 2, h / 2, 0.08, 0.03, 0.5, 0, 7); x.fill(); });
    [-1.2, -0.4, 0.4, 1.2].forEach(dx => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.4), new THREE.MeshLambertMaterial({ map: plate })); m.rotation.x = -Math.PI / 2; m.position.set(PX + dx, 0.97, PZ); g.add(m); });
    const lup = lc(g, 0.12, 0.12, 0.04, 0x1864ab, PX + 1.5, 1, PZ + 0.35, 12);
    const gal = (seed) => skin(2.4, 1.7, 60, (x, w, h) => { x.fillStyle = "#050a1a"; x.fillRect(0, 0, w, h); for (let i = 0; i < 80; i++) { x.fillStyle = i % 5 ? "#ffffff" : "#ffd8a8"; x.fillRect((i * 0.317 * (seed + 3)) % w, (i * 0.211 + seed) % h, 0.015, 0.015); }
      x.save(); x.translate(w / 2, h / 2); x.rotate(seed); for (let r = 0; r < 60; r++) { const a = r * 0.25; x.fillStyle = seed % 2 ? "rgba(165,216,255,.35)" : "rgba(255,200,150,.35)"; x.beginPath(); x.arc(Math.cos(a) * r * 0.012, Math.sin(a) * r * 0.008, 0.05, 0, 7); x.fill(); } x.fillStyle = "#fff6d8"; x.beginPath(); x.arc(0, 0, 0.1, 0, 7); x.fill(); x.restore();
      x.strokeStyle = "#c9a227"; x.lineWidth = 0.06; x.strokeRect(0.03, 0.03, w - 0.06, h - 0.06); });
    [[cx - 10.5, 1], [cx - 7, 2], [cx - 3.5, 3]].forEach(([x, s]) => face(g, gal(s), 2.4, 1.7, x, 3.3, cz - HD + 0.05));
    // CỔNG MẶT TRĂNG (bản đồ Mặt Trăng – làm sau): vòng tròn sáng + mặt Trăng
    const GX = cx + 4.5, GZ = cz - HD + 0.6;
    const moonT = skin(3, 3, 60, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, 0.2, w / 2, h / 2, 1.5); gr.addColorStop(0, "#f1f3f5"); gr.addColorStop(1, "#adb5bd"); x.fillStyle = gr; x.beginPath(); x.arc(w / 2, h / 2, 1.5, 0, 7); x.fill();
      x.fillStyle = "rgba(108,117,125,.5)"; [[1, 1, 0.3], [2, 1.4, 0.22], [1.4, 2.1, 0.35], [2.2, 2.2, 0.15], [0.8, 1.7, 0.12]].forEach(([X, Y, r]) => { x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); }); });
    const moon = new THREE.Mesh(new THREE.CircleGeometry(1.5, 40), new THREE.MeshBasicMaterial({ map: moonT, transparent: true })); moon.position.set(GX, 2.6, GZ + 0.02); g.add(moon);
    const gate = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.18, 8, 48), new THREE.MeshBasicMaterial({ color: 0x74c0fc })); gate.position.set(GX, 2.6, GZ); gate.userData.flag = true; g.add(gate);
    lb(g, 4.2, 0.3, 1.2, NAVY, GX, 0.15, GZ + 0.3); S.push({ x: GX, z: GZ + 0.2, hw: 2.1, hd: 0.7 });
    const gt = textPlate("MOON GATE", 3.4, 0.42, "#1b2a4a", "#ffd43b"); gt.position.set(GX, 4.75, GZ); g.add(gt);
    // nút "🌕 Go to the Moon" trước cổng: ra khỏi nhà rồi sang bản đồ Mặt Trăng (parts/world/rift-moon.js, RIFTS.enter) – không khoá cấp
    P.room.spots = (P.room.spots || []).concat([{ x: GX, z: GZ + 2.2, label: "🌕 Go to the Moon", fn: () => { if (typeof RIFTS === "undefined" || !RIFTS.enter) return; exitRoom(); RIFTS.enter("moon"); } }]);
    // ---- SẢNH (gần cửa): quầy thông tin bên phải ----
    const IX = cx + 6, IZ = cz + HD - 3.5;
    lb(g, 3, 1, 0.8, NAVY, IX, 0.5, IZ); lb(g, 3.2, 0.08, 1, 0x4dabf7, IX, 1.04, IZ); S.push({ x: IX, z: IZ, hw: 1.6, hd: 0.5 });
    const it = textPlate("INFORMATION", 2.6, 0.4, "#4dabf7", "#ffffff"); it.position.set(IX, 1.6, IZ + 0.42); g.add(it);
    // đèn sàn xanh dọc lối đi (dải sáng)
    [-1.6, 1.6].forEach(dx => { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 11), new THREE.MeshBasicMaterial({ color: 0x4dabf7 })); s.rotation.x = -Math.PI / 2; s.position.set(cx + dx, 0.02, cz + HD - 6.5); s.userData.flat = true; g.add(s); });
    g.traverse(o => { if (o.isMesh && o.position.y > 4) o.userData.flat = true; });
    // ---- CHỖ BÀY TỪ VỰNG ----
    P.anchors = {
      telescope: [[TX, 3.4, TZ + 2.4, TX, TZ + 3.6], [TX + 0.9, 4.2, TZ, TX + 2.2, TZ + 3.4], [TX, 2.4, TZ + 1.4, TX - 1.2, TZ + 3.6], [OX, 1.2, OZ, OX + 0.2, OZ + 1.3],
        [NX - 0.3, 1.35, NZ, NX - 0.3, NZ + 1.3], [NX + 0.45, 1.35, NZ + 0.1, NX + 0.5, NZ + 1.3], [NX + 0.1, 1.3, NZ - 0.25, NX - 1.4, NZ + 1.2], [TX, 7.5, TZ - 4, TX - 3.6, TZ - 1.2]],
      planets: [[MX, 2.5, MZ, MX + 3.9, MZ + 0.5], [MX + 1.75, 1.5, MZ, MX + 3.9, MZ - 1], [MX + 3.05, 1.6, MZ, MX + 3.9, MZ + 2], [MX, 1.5, MZ + 2.15, MX + 0.5, MZ + 3.9],
        [CX, 1.6, cz - 6.5, CX + 1.5, cz - 6], [CX, 1.7, cz - 3, CX + 1.5, cz - 2.5], [cx - 9, 6.5, cz - 7, cx - 6.4, cz - 6]],
      space: [[SX, 2.7, SZ, SX - 1.8, SZ], [SX, 1.2, SZ + 0.4, SX - 1.8, SZ + 1.2], [SX, 2.1, SZ - 0.4, SX - 1.8, SZ - 1.2], [RX, 1.7, RZ, RX - 1.4, RZ],
        [LX, 1.9, LZ, LX - 1.8, LZ + 0.3], [LX, 1, LZ + 0.9, LX - 0.6, LZ + 1.9], [KX, 3.5, KZ, KX - 1.6, KZ]],
      photo: [[PX - 0.8, 1.3, PZ, PX - 0.8, PZ + 1.3], [PX + 0.4, 1.3, PZ, PX + 0.4, PZ + 1.3], [PX + 1.5, 1.25, PZ + 0.35, PX + 2.2, PZ + 1.3], [cx - 3.5, 3.3, cz - HD + 0.4, cx - 3.5, cz - HD + 2.4],
        [GX, 2.6, GZ + 0.6, GX - 0.8, GZ + 2.2], [GX + 1.9, 2.6, GZ + 0.4, GX + 1.6, GZ + 2.2]]
    };
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    A = { P, planets, MX, MZ, tube, gate }; STATIONS.observatory = { x: cx + 5.6, z: cz - 1.5 };   // trạm thí nghiệm nhiệm vụ (Galileo, Hubble, Armstrong)
  }
  TICKS.push((dt, t) => {
    if (!A || typeof room === "undefined" || !room || room.P !== A.P) return;
    A.planets.forEach(p => { p.a += dt * p.sp * 0.5; p.o.position.set(A.MX + Math.cos(p.a) * p.r, 1.15, A.MZ + Math.sin(p.a) * p.r); });
    A.gate.material.color.setHSL(0.57, 0.8, 0.6 + Math.sin(t * 2) * 0.12);
  });
  return { furnish, wall };
})();
INTERIORS["observatoryhall"] = { furnish: OBS_HALL.furnish, wall: OBS_HALL.wall };
