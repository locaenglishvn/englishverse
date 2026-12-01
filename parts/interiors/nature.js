/* EnglishVerse – nội thất EARTH & NATURE CENTER (layout: "naturehall", 50 × 60 m, trần kính 14 m). Mỗi nơi 1 file (xem docs/TEAM.md).
   Sảnh sáng có giếng trời, cây lớn giữa phòng. Đi từ cửa (nam) vào (toạ độ tương đối tâm phòng: x sang phải, z âm = vào sâu):
     TRÁI-TRƯỚC "weather"     : 2 phòng kính mô phỏng (MƯA: mây + mưa rơi + sét chớp; TUYẾT: bông tuyết rơi + người tuyết), cầu vồng trên tường, mây trôi trên trần,
                                  máy tạo gió (quạt + dải ruy-băng), nhiệt kế khổng lồ (cột đỏ lên xuống), bảng dự báo, bình sương mù.
     PHẢI-TRƯỚC "geography"   : QUẢ ĐỊA CẦU lớn xoay, bàn mô hình địa hình (núi, núi lửa phun khói, sông chảy, hồ, thác, đảo, sa mạc, rừng mưa), bản đồ thế giới 7 châu lục trên tường, la bàn dưới sàn.
     TRÁI-SAU "environment"   : 6 thùng phân loại (plastic, paper, glass, metal, compost, tổng hợp) + băng chuyền rác tái chế chạy, pin mặt trời, tua-bin gió quay, bóng đèn LED, đối chiếu sông bẩn / sông sạch,
                                  bàn cây giống, thùng hứng nước mưa.
     PHẢI-SAU "seasons"       : vòng tròn BỐN MÙA (xuân: hoa anh đào · hạ: hoa hướng dương + mặt trời · thu: lá vàng rơi · đông: tuyết rơi + người tuyết), mô hình VÒNG TUẦN HOÀN NƯỚC (hơi nước bay lên, mây, mưa, sông chảy về biển).
   Hoạt cảnh theo thời gian thật (TICKS): đàn hạt (InstancedMesh, mỗi loại 1 lần vẽ) – mưa, tuyết, lá rơi, hơi nước, khói núi lửa, mây; vật quay: địa cầu, quạt, tua-bin; sét chớp, cột nhiệt, băng chuyền.
   Vật chuyển động gắn userData.flag = true (không bị gộp khối). Không đặt gì ở chỗ đứng khi vào cửa (0, +25,5). */
const NATURE_HALL = (function () {
  let A = null;   // trạng thái đang chạy
  const PI = Math.PI, SPH = new THREE.SphereGeometry(1, 12, 8), BOXG = new THREE.BoxGeometry(1, 1, 1), CONE = new THREE.ConeGeometry(1, 1, 8);
  const _v = new THREE.Vector3(), _s = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _m = new THREE.Matrix4(), _c = new THREE.Color();
  const E = (c, x, y, z, sx, sy, sz, r) => [SPH, c, [x, y, z], [sx, sy, sz], r];
  function build(parts) {   // ghép nhiều hình thành 1 khối tô màu theo đỉnh
    const P = [], N = [], C = [];
    parts.forEach(([geo, col, p, s, r]) => { const gg = geo.index ? geo.toNonIndexed() : geo.clone(); _q.setFromEuler(_e.set(...(r || [0, 0, 0]))); _m.compose(_v.set(...p), _q, _s.set(...(s || [1, 1, 1]))); gg.applyMatrix4(_m);
      const pa = gg.attributes.position.array, na = gg.attributes.normal.array; _c.set(col); for (let i = 0; i < pa.length; i++) { P.push(pa[i]); N.push(na[i]); } for (let i = 0; i < pa.length / 3; i++) C.push(_c.r, _c.g, _c.b); gg.dispose(); });
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); geo.computeBoundingSphere(); return geo;
  }
  const MV = new THREE.MeshLambertMaterial({ vertexColors: true });
  const cloudGeo = () => build([E(0xffffff, 0, 0, 0, 1.3, 0.7, 0.9), E(0xffffff, 1.1, -0.1, 0.1, 0.9, 0.55, 0.7), E(0xffffff, -1.1, -0.15, -0.1, 0.9, 0.5, 0.7), E(0xf4f8fb, 0.4, 0.45, 0, 0.8, 0.55, 0.7), E(0xf4f8fb, -0.5, 0.4, 0.1, 0.7, 0.5, 0.6)]);
  const hsh = (i, k) => ((i * (0.7548776662 + k * 0.137) + k * 0.31) % 1 + 1) % 1;
  const dummy = new THREE.Object3D();
  function wall(len, h) {   // tường xanh nhạt + lá lớn + chân tường gỗ
    const t = skin(8, h, 20, (x, w, hh) => { const gr = x.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, "#f7fcf1"); gr.addColorStop(1, "#e3f1d6"); x.fillStyle = gr; x.fillRect(0, 0, w, hh);
      x.fillStyle = "rgba(95,170,75,.16)"; for (let i = 0; i < 7; i++) { const X = i * 1.2 + 0.4, Y = 2 + (i * 1.9) % (hh - 5); x.save(); x.translate(X, Y); x.rotate(0.5 - i * 0.25); x.beginPath(); x.ellipse(0, 0, 1.1, 0.45, 0, 0, 7); x.fill(); x.restore(); }
      x.fillStyle = "#8d6e4a"; x.fillRect(0, hh - 0.9, w, 0.9); x.fillStyle = "#b08d5f"; x.fillRect(0, hh - 0.95, w, 0.07); });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(len / 8, 1); return new THREE.MeshLambertMaterial({ map: t });
  }
  function furnish(P, g, cx, cz, W, D) {
    const Ht = (P.size || {}).h || 14, S = P.room.solids, anim = [];
    const R = new THREE.Group(); R.position.set(cx, 0, cz); g.add(R);   // mọi vật dựng theo toạ độ TƯƠNG ĐỐI tâm phòng
    const B = (w, h, d, c, x, y, z) => lb(R, w, h, d, c, x, y, z), C = (rt, rb, h, c, x, y, z, s) => lc(R, rt, rb, h, c, x, y, z, s || 12);
    const sol = (x, z, hw, hd) => S.push({ x: cx + x, z: cz + z, hw, hd });
    const flat = m => { m.userData.flat = true; return m; }, live = m => { m.userData.flag = true; return m; };
    const sph = (c, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(SPH, mat(c)); m.position.set(x, y, z); m.scale.set(sx, sy || sx, sz || sx); R.add(m); return m; };
    const cone = (c, x, y, z, r, h, rot) => { const m = new THREE.Mesh(CONE, mat(c)); m.position.set(x, y, z); m.scale.set(r, h, r); if (rot) m.rotation.set(...rot); R.add(m); return m; };
    const lay = (w, d, tex, x, y, z, round) => { const m = new THREE.Mesh(round ? new THREE.CircleGeometry(w / 2, 40) : new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map: tex, transparent: !!round })); m.rotation.x = -PI / 2; m.position.set(x, y, z); flat(m); R.add(m); return m; };
    const GL = mat(0xcdeef8, { transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
    const pane = (w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), GL); m.position.set(x, y, z); m.rotation.y = ry || 0; flat(m); R.add(m); return m; };
    const inst = (n, geo, mt, fn) => { const im = new THREE.InstancedMesh(geo, mt, n); im.frustumCulled = false; live(im); R.add(im); anim.push((t) => { for (let i = 0; i < n; i++) { dummy.position.set(0, 0, 0); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); fn(i, t, dummy); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); } im.instanceMatrix.needsUpdate = true; }); return im; };
    const WOOD = 0x8a5a33, WOODL = 0xb08d5f, GREEN = 0x2f9e44, STEEL = 0xcfd8dc, DK = 0x343a40;
    const sign = (txt, w, x, y, z, bg, ry) => { const p = textPlate(txt, w, 0.55, bg || "#2b6e34", "#ffffff"); p.position.set(x, y, z); if (ry) p.rotation.y = ry; R.add(p); return p; };
    const hsign = (txt, w, x, y, z, bg) => { sign(txt, w, x, y, z, bg); [-1, 1].forEach(k => C(0.02, 0.02, Ht - y, 0xadb5bd, x + k * w * 0.42, (Ht + y) / 2, z, 4)); };   // biển treo trần bằng 2 dây
    const whiteBox = BOXG.clone(); whiteBox.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(24 * 3).fill(1), 3));   // hộp trắng có màu đỉnh (để tô theo từng vật)
    // ---- SÀN + mảng sàn theo khu ----
    const ft = skin(4, 4, 28, (x, w, h) => { x.fillStyle = "#f0f6e8"; x.fillRect(0, 0, w, h); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? "#e6f0dc" : "#f6faf0"; x.fillRect(i * 2 + 0.04, j * 2 + 0.04, 1.92, 1.92); } for (let i = 0; i < 90; i++) { x.fillStyle = i % 2 ? "#d3e2c8" : "#ffffff"; x.fillRect((i * 3.7) % w, (i * 5.3) % h, 0.07, 0.05); } });
    ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(W / 4, D / 4); g.children[0].material = new THREE.MeshLambertMaterial({ map: ft });
    const wxT = skin(18, 25, 10, (x, w, h) => { x.fillStyle = "#e2f1fb"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(140,190,230,.45)"; x.lineWidth = 0.06; for (let i = 0; i < 6; i++) { x.beginPath(); for (let X = 0; X <= w; X += 0.3) { const Y = 2 + i * 4 + Math.sin(X * 0.7 + i * 1.7) * 0.5; X ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); } });
    lay(18, 25, wxT, -15, 0.012, 8.5);
    const geoT = skin(18, 25, 10, (x, w, h) => { x.fillStyle = "#fbebc2"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(190,150,70,.3)"; x.lineWidth = 0.05; for (let i = 0; i <= 18; i += 2) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j <= 25; j += 2) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); } });
    lay(18, 25, geoT, 15, 0.012, 8.5);
    const envT = skin(20, 25, 10, (x, w, h) => { x.fillStyle = "#c4eaab"; x.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { x.fillStyle = i % 3 ? "#b4e096" : "#d3f2bd"; x.fillRect((i * 7.7) % w, (i * 3.1) % h, 0.12, 0.08); } x.fillStyle = "#efe2bd"; x.fillRect(0, 7.6, w, 3.2); });
    lay(20, 25, envT, -14, 0.012, -17.5);
    const seaT = skin(13, 13, 30, (x, w, h) => { const q = [["#ffc2d6", 0, 0], ["#ffe066", 1, 0], ["#ffa94d", 1, 1], ["#dff3ff", 0, 1]]; q.forEach(([c, i, j]) => { x.fillStyle = c; x.fillRect(i * w / 2, j * h / 2, w / 2, h / 2); }); x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 0.1; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); });
    const circ = lay(13, 13, seaT, 13, 0.03, -18, true); const rim = new THREE.Mesh(new THREE.TorusGeometry(6.5, 0.14, 6, 40), mat(WOOD)); rim.rotation.x = PI / 2; rim.position.set(13, 0.1, -18); R.add(rim);
    // ---- TRẦN KÍNH: giếng trời + xà gỗ ----
    const skyT = skin(10, 10, 20, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#cfeeff"); gr.addColorStop(1, "#f2fbff"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,.85)"; [[2, 3, 1.3], [6.5, 6, 1.6], [8, 2, 1]].forEach(([X, Y, r]) => { x.beginPath(); x.ellipse(X, Y, r * 1.5, r * 0.6, 0, 0, 7); x.fill(); }); });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: skyT })); ceil.rotation.x = PI / 2; ceil.position.set(cx, Ht, cz); flat(ceil); g.add(ceil);
    for (let z = -28; z <= 28; z += 8) flat(B(W, 0.3, 0.35, WOOD, 0, Ht - 0.15, z)); for (let x = -20; x <= 20; x += 10) flat(B(0.35, 0.3, D, WOOD, x, Ht - 0.4, 0));
    // ---- CÂY LỚN GIỮA PHÒNG ----
    { const TX = 0, TZ = 6; C(2.2, 2.4, 0.4, 0x6b4a2b, TX, 0.2, TZ, 20); C(2.0, 2.0, 0.08, 0x5a3f28, TX, 0.42, TZ, 20);
      C(0.5, 0.8, 5.2, 0x7a5232, TX, 2.9, TZ, 10); [0, 1, 2, 3].forEach(i => { const a = i * 1.57 + 0.4, b = B(0.3, 2.6, 0.3, 0x7a5232, TX + Math.cos(a) * 1.0, 5.6, TZ + Math.sin(a) * 1.0); b.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7); });
      [[0, 8.4, 0, 3.4], [-2.3, 7.4, 1.3, 2.4], [2.4, 7.6, -1, 2.5], [0.6, 7.2, 2.4, 2.2], [-1.2, 8.0, -2.2, 2.3], [2.2, 8.4, 1.6, 2.0]].forEach(([x, y, z, r], i) => sph(i % 2 ? 0x3f9b3a : 0x4fb24a, TX + x, y, TZ + z, r, r * 0.8, r));
      [[1.6, 0.9, 0xff6b9d], [-1.5, 1.1, 0xffd43b], [0.4, -1.8, 0xb197fc], [-0.5, 1.8, 0xffffff]].forEach(([dx, dz, c]) => sph(c, TX + dx * 1.2, 0.55, TZ + dz * 1.2, 0.16));
      sol(TX, TZ, 2.2, 2.2); sign("THE GREAT TREE", 3.2, TX, 3.2, TZ + 2.45, "#2b6e34"); }
    // ---- SẢNH: quầy thông tin, ghế, chậu cây ----
    B(4.6, 1.1, 1.0, WOOD, -14, 0.55, 27.2); B(4.8, 0.1, 1.2, WOODL, -14, 1.15, 27.2); sol(-14, 27.2, 2.4, 0.6); sign("INFORMATION", 2.8, -14, 2.4, 27.9); B(0.1, 1.3, 0.1, STEEL, -14, 1.8, 27.7);
    [[10, 27.4], [18, 27.4]].forEach(([x, z]) => { B(2.6, 0.12, 0.7, WOODL, x, 0.5, z); B(0.1, 0.5, 0.6, WOOD, x - 1.1, 0.25, z); B(0.1, 0.5, 0.6, WOOD, x + 1.1, 0.25, z); B(2.6, 0.5, 0.1, WOODL, x, 0.85, z + 0.3); sol(x, z, 1.35, 0.4); });
    [[-23, 26], [23, 26], [-23, 20], [4.5, 22]].forEach(([x, z]) => { C(0.38, 0.3, 0.6, WOOD, x, 0.3, z, 12); sph(GREEN, x, 0.95, z, 0.55, 0.5, 0.55); sph(0x37b24d, x + 0.15, 1.35, z, 0.35); sol(x, z, 0.4, 0.4); });
    // ================= THỜI TIẾT (weather) =================
    hsign("WEATHER LAB", 3.4, -15, 6.3, 8.5, "#1c7ed6");
    const cabin = (X, Z, name, floorC) => { B(7, 0.14, 7, floorC, X, 0.07, Z); [[-3.5, -3.5], [3.5, -3.5], [-3.5, 3.5], [3.5, 3.5]].forEach(([dx, dz]) => B(0.25, 4.6, 0.25, STEEL, X + dx, 2.3, Z + dz));
      pane(7, 4.6, X + 3.5, 2.3, Z, PI / 2); pane(7, 4.6, X - 3.5, 2.3, Z, PI / 2); pane(7, 4.6, X, 2.3, Z - 3.5, 0); pane(7, 4.6, X, 2.3, Z + 3.5, 0); B(7.4, 0.3, 7.4, 0x3d4f66, X, 4.75, Z); B(7.4, 0.5, 0.2, STEEL, X, 0.25, Z + 3.6); sol(X, Z, 3.7, 3.7); sign(name, 2.6, X, 5.4, Z + 3.7, "#3d4f66"); };
    const RX = -16, RZ = 15, SX = -16, SZ = 2;
    cabin(RX, RZ, "RAIN ROOM", 0x546a85); cabin(SX, SZ, "SNOW ROOM", 0xeaf4fa);
    const dark = skin(2, 2, 16, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5d6b7d"); gr.addColorStop(1, "#aab6c4"); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const rm = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 4.4), new THREE.MeshBasicMaterial({ map: dark })); rm.position.set(RX - 3.4, 2.4, RZ); rm.rotation.y = PI / 2; flat(rm); R.add(rm);   // nền trời mưa phía tây
    const sn = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 4.4), new THREE.MeshBasicMaterial({ color: 0xdcecf7 })); sn.position.set(SX - 3.4, 2.4, SZ); sn.rotation.y = PI / 2; flat(sn); R.add(sn);
    const rcloud = new THREE.Mesh(cloudGeo(), MV); rcloud.scale.setScalar(1.25); rcloud.position.set(RX, 4.0, RZ); live(rcloud); R.add(rcloud);
    for (let i = 0; i < 6; i++) { const a = i * 1.1; const pd = new THREE.Mesh(new THREE.CircleGeometry(0.4 + (i % 3) * 0.15, 14), mat(0x6ea8d8, { transparent: true, opacity: 0.7 })); pd.rotation.x = -PI / 2; pd.position.set(RX + Math.cos(a) * 2.2, 0.16, RZ + Math.sin(a * 1.7) * 2.2); flat(pd); R.add(pd); }
    inst(160, new THREE.BoxGeometry(0.03, 0.34, 0.03), new THREE.MeshBasicMaterial({ color: 0xa5d3ff }), (i, t, d) => { const f = (t * 1.1 + hsh(i, 1)) % 1; d.position.set(RX - 2.6 + hsh(i, 2) * 5.2, 3.8 - f * 3.7, RZ - 2.6 + hsh(i, 3) * 5.2); });
    const bolt = new THREE.Shape(); [[0, 0], [0.5, -0.9], [0.15, -0.9], [0.7, -2.2], [-0.1, -1.2], [0.25, -1.2], [-0.35, -0.1]].forEach(([x, y], i) => i ? bolt.lineTo(x, y) : bolt.moveTo(x, y));
    const boltM = new THREE.Mesh(new THREE.ShapeGeometry(bolt), new THREE.MeshBasicMaterial({ color: 0xfff6a8, side: THREE.DoubleSide })); boltM.position.set(RX + 1, 3.7, RZ + 0.5); boltM.scale.setScalar(1.2); boltM.visible = false; live(boltM); R.add(boltM);
    anim.push((t) => { const k = t % 6.5; boltM.visible = k < 0.12 || (k > 0.28 && k < 0.36); boltM.position.x = RX + 1 + Math.sin(Math.floor(t / 6.5) * 3) * 1.2; });
    inst(110, new THREE.SphereGeometry(0.07, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), (i, t, d) => { const f = (t * 0.16 + hsh(i, 4)) % 1; d.position.set(SX - 2.6 + hsh(i, 5) * 5.2 + Math.sin(t * 0.9 + i) * 0.25, 4.0 - f * 3.9, SZ - 2.6 + hsh(i, 6) * 5.2); d.scale.setScalar(0.7 + hsh(i, 7)); });
    { const sx = SX, sz = SZ + 0.6; sph(0xffffff, sx, 0.55, sz, 0.6); sph(0xffffff, sx, 1.4, sz, 0.45); sph(0xffffff, sx, 2.0, sz, 0.32); cone(0xff922b, sx + 0.3, 2.0, sz, 0.05, 0.4, [0, 0, -PI / 2]); sph(0x222222, sx + 0.12, 2.1, sz + 0.12, 0.04); sph(0x222222, sx + 0.12, 2.1, sz - 0.12, 0.04); C(0.3, 0.3, 0.05, 0x1c2b3a, sx, 2.3, sz, 12); C(0.2, 0.2, 0.3, 0x1c2b3a, sx, 2.45, sz, 12);
      [[SX + 2.3, SZ - 1.8], [SX - 2.3, SZ + 2.1]].forEach(([x, z]) => { cone(0x2d6a4f, x, 1.0, z, 0.7, 2.0); cone(0xffffff, x, 1.85, z, 0.36, 0.5); }); }
    // cầu vồng trên tường tây + nền trời
    const skyW = new THREE.Mesh(new THREE.PlaneGeometry(13, 6.2), new THREE.MeshBasicMaterial({ color: 0xbfe6ff })); skyW.position.set(-24.95, 3.4, 8.5); skyW.rotation.y = PI / 2; flat(skyW); R.add(skyW);
    ["#e03131", "#ff922b", "#ffd43b", "#51cf66", "#339af0", "#4263eb", "#9c36b5"].forEach((c, i) => { const ar = new THREE.Mesh(new THREE.TorusGeometry(5.2 - i * 0.3, 0.16, 6, 36, PI), new THREE.MeshBasicMaterial({ color: new THREE.Color(c) })); ar.position.set(-24.9, 0.2, 8.5); ar.rotation.y = PI / 2; R.add(ar); });
    [[-24.8, 3.2], [-24.8, 13.8]].forEach(([x, z]) => { sph(0xffffff, x, 0.5, z, 0.9, 0.55, 1.0); sph(0xf4f8fb, x, 0.8, z + 0.4, 0.6, 0.4, 0.6); });
    // mây trôi trên trần (1 lần vẽ)
    const clouds = new THREE.InstancedMesh(cloudGeo(), MV, 6); clouds.frustumCulled = false; live(clouds); R.add(clouds);
    anim.push((t) => { for (let i = 0; i < 6; i++) { dummy.position.set(-16 + Math.sin(t * 0.07 + i * 1.3) * 6.5 + (i % 2) * 2, 11.2 + (i % 3) * 0.5, -3 + i * 3.8); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(0.9 + (i % 3) * 0.3); dummy.updateMatrix(); clouds.setMatrixAt(i, dummy.matrix); } clouds.instanceMatrix.needsUpdate = true; });
    // bục mây (cloud)
    C(0.9, 1.1, 1.2, 0xdce6ee, -9, 0.6, 9, 16); { const cl = new THREE.Mesh(cloudGeo(), MV); cl.scale.setScalar(0.7); cl.position.set(-9, 1.75, 9); R.add(cl); } sol(-9, 9, 1.1, 1.1);
    // máy tạo gió: quạt + dải ruy-băng
    { const WX = -8.5, WZ = 4.5; B(1.6, 2.2, 1.2, 0x546a85, WX - 0.4, 1.1, WZ); B(0.2, 2.0, 1.6, 0x3d4f66, WX + 0.55, 1.1, WZ); const fan = new THREE.Group(); fan.position.set(WX + 0.7, 1.3, WZ); live(fan); R.add(fan);
      for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(BOXG, mat(0xf1f3f5)); b.scale.set(0.05, 0.65, 0.3); b.position.y = 0.4; const pv = new THREE.Group(); pv.rotation.x = i * 2.094; pv.add(b); fan.add(pv); } fan.add(new THREE.Mesh(SPH, mat(DK))); fan.children[3].scale.setScalar(0.14);
      const ribs = []; [-0.7, 0, 0.7].forEach((dz, i) => { const rb = new THREE.Mesh(BOXG, mat([0xff6b6b, 0xffd43b, 0x4dabf7][i])); rb.scale.set(1.1, 0.12, 0.03); const pv = new THREE.Group(); pv.position.set(WX + 1.4, 2.6 - i * 0.05, WZ + dz); rb.position.x = 0.55; pv.add(rb); live(pv); R.add(pv); ribs.push(pv); });
      B(0.05, 0.05, 2.0, DK, WX + 1.4, 2.65, WZ); [-0.9, 0.9].forEach(dz => B(0.05, 2.65, 0.05, DK, WX + 1.4, 1.3, WZ + dz)); sol(WX, WZ, 1.2, 1.0);
      anim.push((t) => { fan.rotation.x = t * 9; ribs.forEach((p, i) => { p.rotation.z = -0.15 - Math.abs(Math.sin(t * 2 + i)) * 0.7; p.rotation.y = Math.sin(t * 3 + i * 1.7) * 0.18; }); });
      sign("WIND MACHINE", 2.4, WX - 0.2, 2.65, WZ + 1.3, "#1c7ed6"); }
    // nhiệt kế khổng lồ (cột đỏ lên xuống)
    { const TX = -8.5, TZ = 12; B(1.4, 0.25, 1.4, DK, TX, 0.12, TZ); C(0.2, 0.2, 3.6, 0xf1f8ff, TX, 2.05, TZ, 14).material = mat(0xeaf6ff, { transparent: true, opacity: 0.55 }); sph(0xe03131, TX, 0.5, TZ, 0.34);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1, 10).translate(0, 0.5, 0), mat(0xe03131)); liq.position.set(TX, 0.5, TZ); liq.scale.y = 2; live(liq); R.add(liq); anim.push((t) => { liq.scale.y = 1.9 + Math.sin(t * 0.5) * 1.1; });
      for (let i = 0; i < 8; i++) B(i % 2 ? 0.14 : 0.24, 0.03, 0.05, DK, TX + 0.32, 0.9 + i * 0.4, TZ); sol(TX, TZ, 0.8, 0.8); sign("TEMPERATURE", 2.6, TX, 4.1, TZ + 0.1, "#c92a2a"); }
    // bảng dự báo trên tường + bình sương mù
    { const fb = skin(5, 3, 44, (x, w, h) => { x.fillStyle = "#1b6fa8"; x.fillRect(0, 0, w, h); x.fillStyle = "#0e4a75"; x.fillRect(0, 0, w, 0.6); signText(x, "TODAY'S FORECAST", w / 2, 0.32, 4.5, 0.4, "#ffffff");
        const day = (X, label, ic, tmp) => { x.fillStyle = "rgba(255,255,255,.14)"; x.fillRect(X, 0.8, 1.4, 2); x.fillStyle = "#fff"; x.font = "bold 0.28px system-ui"; x.textAlign = "center"; x.fillText(label, X + 0.7, 1.15); ic(X + 0.7, 1.85); x.fillText(tmp, X + 0.7, 2.7); };
        day(0.3, "AM", (X, Y) => { x.fillStyle = "#ffd43b"; x.beginPath(); x.arc(X, Y, 0.32, 0, 7); x.fill(); }, "28°C"); day(1.8, "NOON", (X, Y) => { x.fillStyle = "#fff"; x.beginPath(); x.arc(X - 0.1, Y, 0.28, 0, 7); x.arc(X + 0.18, Y + 0.05, 0.22, 0, 7); x.fill(); x.fillStyle = "#ffd43b"; x.beginPath(); x.arc(X + 0.25, Y - 0.2, 0.18, 0, 7); x.fill(); }, "31°C"); day(3.3, "PM", (X, Y) => { x.fillStyle = "#cfd8e3"; x.beginPath(); x.arc(X, Y - 0.1, 0.3, 0, 7); x.fill(); x.fillStyle = "#4dabf7"; [-0.2, 0, 0.2].forEach(d => x.fillRect(X + d, Y + 0.22, 0.05, 0.25)); }, "26°C");
        x.strokeStyle = "#fff"; x.lineWidth = 0.05; x.strokeRect(0.03, 0.03, w - 0.06, h - 0.06); });
      face(R, fb, 5, 3, -24.9, 3.0, -6, PI / 2); B(5.2, 0.2, 0.3, WOOD, -24.8, 1.4, -6);
      B(1.0, 1.0, 1.0, WOOD, -22.5, 0.5, -9.6); const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.9, 14), mat(0xe8f3fa, { transparent: true, opacity: 0.4, depthWrite: false })); jar.position.set(-22.5, 1.45, -9.6); R.add(jar);
      const mist = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), mat(0xffffff, { transparent: true, opacity: 0.7 })); mist.position.set(-22.5, 1.4, -9.6); live(mist); R.add(mist); anim.push((t) => { mist.scale.set(1 + Math.sin(t * 0.8) * 0.12, 0.8 + Math.sin(t * 1.1) * 0.1, 1 + Math.cos(t * 0.7) * 0.12); }); sol(-22.5, -9.6, 0.6, 0.6); }
    // ================= ĐỊA LÝ (geography) =================
    hsign("GEOGRAPHY", 3, 15, 6.3, 8.5, "#a9791c");
    { const GX = 15, GZ = 13; C(1.3, 1.5, 0.35, 0x6b4a2b, GX, 0.17, GZ, 20); C(0.35, 0.6, 1.0, 0x6b6f76, GX, 0.85, GZ, 12);
      const gt = new THREE.Group(); gt.position.set(GX, 3.35, GZ); gt.rotation.z = 0.41; live(gt); R.add(gt);
      NATURE_GFX.tex = NATURE_GFX.tex || NATURE_GFX.globeTex(); const gb = new THREE.Mesh(new THREE.SphereGeometry(1.95, 32, 22), new THREE.MeshLambertMaterial({ map: NATURE_GFX.tex })); live(gb); gt.add(gb);
      const gr2 = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.07, 6, 40), mat(0xc9a227)); gr2.position.set(GX, 3.35, GZ); gr2.rotation.y = PI / 2; R.add(gr2); B(0.1, 1.6, 0.1, 0xc9a227, GX, 1.6, GZ - 2.25); B(0.1, 1.6, 0.1, 0xc9a227, GX, 1.6, GZ + 2.25);
      anim.push((t) => { gb.rotation.y = t * 0.3; }); sol(GX, GZ, 1.6, 1.6); hsign("PLANET EARTH", 2.6, GX, 6.1, GZ, "#1c6fc4"); }
    // bàn mô hình địa hình: (x 11…19, z 0,4…5,6)
    { const TX = 15, TZ = 3; B(8.4, 0.9, 0.2, WOOD, TX, 0.45, 0.35); B(8.4, 0.9, 0.2, WOOD, TX, 0.45, 5.65); B(0.2, 0.9, 5.4, WOOD, 10.8, 0.45, TZ); B(0.2, 0.9, 5.4, WOOD, 19.2, 0.45, TZ); B(8.0, 0.14, 5.2, 0x7fb069, TX, 0.95, TZ); sol(TX, TZ, 4.3, 2.8);
      const Y0 = 1.02;
      [[11.2, 4.6, 0.9, 1.5], [12.2, 4.1, 0.8, 1.2], [11.7, 3.6, 0.7, 0.9]].forEach(([x, z, r, h]) => { cone(0x868e96, x, Y0 + h / 2, z, r, h); cone(0xffffff, x, Y0 + h * 0.84, z, r * 0.32, h * 0.3); });   // dãy núi
      cone(0x7d4e2d, 13.9, Y0 + 0.5, 4.5, 0.95, 1.0); C(0.28, 0.3, 0.1, 0xff6b1a, 13.9, Y0 + 1.02, 4.5, 10);   // núi lửa
      const lava = new THREE.Mesh(SPH, new THREE.MeshBasicMaterial({ color: 0xff6b1a })); lava.scale.set(0.26, 0.1, 0.26); lava.position.set(13.9, Y0 + 1.06, 4.5); live(lava); R.add(lava); anim.push((t) => { lava.scale.y = 0.1 + Math.sin(t * 3) * 0.04; lava.material.color.setHSL(0.06, 1, 0.5 + Math.sin(t * 3) * 0.08); });
      inst(10, SPH, new THREE.MeshBasicMaterial({ color: 0xb6b6b6, transparent: true, opacity: 0.6, depthWrite: false }), (i, t, d) => { const f = (t * 0.25 + i / 10) % 1; d.position.set(13.9 + Math.sin(i * 2 + t) * 0.15 * f, Y0 + 1.1 + f * 1.5, 4.5); d.scale.setScalar(0.1 + f * 0.3); });
      const riverT = skin(1, 4, 40, (x, w, h) => { x.fillStyle = "#3b9be0"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,.55)"; for (let i = 0; i < 5; i++) x.fillRect(0.2 + (i % 2) * 0.4, i * 0.8, 0.12, 0.35); }); riverT.wrapS = riverT.wrapT = THREE.RepeatWrapping; riverT.repeat.set(1, 1);
      const rv = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 4.6), new THREE.MeshBasicMaterial({ map: riverT })); rv.rotation.x = -PI / 2; rv.position.set(16.2, Y0 + 0.02, 3.4); flat(rv); live(rv); R.add(rv); anim.push((t) => { riverT.offset.y = -t * 0.3; });   // sông chảy
      const lake = new THREE.Mesh(new THREE.CircleGeometry(0.95, 24), mat(0x3b9be0)); lake.rotation.x = -PI / 2; lake.position.set(18.2, Y0 + 0.02, 4.4); flat(lake); R.add(lake);
      B(0.5, 0.6, 0.3, 0x9aa5ae, 11.6, Y0 + 0.5, 1.5); B(0.2, 0.7, 0.05, 0xffffff, 11.6, Y0 + 0.52, 1.7);   // thác
      const sea = new THREE.Mesh(new THREE.CircleGeometry(1.2, 24), mat(0x3b9be0)); sea.rotation.x = -PI / 2; sea.position.set(13.9, Y0 + 0.02, 1.4); flat(sea); R.add(sea); sph(0x7fb069, 13.9, Y0, 1.4, 0.55, 0.3, 0.5); cone(0x2f9e44, 13.9, Y0 + 0.45, 1.4, 0.14, 0.5); cone(0x2f9e44, 14.15, Y0 + 0.3, 1.5, 0.1, 0.35);   // đảo
      const des = new THREE.Mesh(new THREE.CircleGeometry(1.15, 24), mat(0xeacb7a)); des.rotation.x = -PI / 2; des.position.set(16.3, Y0 + 0.02, 1.4); flat(des); R.add(des); [[15.9, 1.1], [16.6, 1.7]].forEach(([x, z]) => { C(0.07, 0.07, 0.5, 0x2f8f3a, x, Y0 + 0.25, z, 6); B(0.3, 0.06, 0.06, 0x2f8f3a, x, Y0 + 0.28, z); });   // sa mạc + xương rồng
      for (let i = 0; i < 12; i++) { const a = i * 2.3; const x = 18.5 + Math.cos(a) * (0.2 + (i % 4) * 0.22), z = 1.3 + Math.sin(a) * (0.15 + (i % 3) * 0.28); C(0.04, 0.05, 0.4, 0x6b4423, x, Y0 + 0.2, z, 5); sph(i % 2 ? 0x1f8f3a : 0x2fb04a, x, Y0 + 0.55, z, 0.26, 0.24, 0.26); }   // rừng mưa
      }
    // bản đồ thế giới 7 châu lục trên tường đông + la bàn dưới sàn
    { const mp = skin(16, 5.4, 36, (x, w, h) => { x.fillStyle = "#3a7bbf"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,.1)"; for (let i = 1; i < 16; i++) x.fillRect(i, 0, 0.02, h); for (let j = 1; j < 5; j++) x.fillRect(0, j, w, 0.02);
        const bl = (pts, c) => { x.fillStyle = c; x.beginPath(); pts.forEach(([X, Y], i) => i ? x.lineTo(X * w, Y * h) : x.moveTo(X * w, Y * h)); x.closePath(); x.fill(); };
        bl([[0.07, 0.16], [0.2, 0.1], [0.3, 0.18], [0.27, 0.36], [0.2, 0.42], [0.14, 0.34]], "#f6a84c"); bl([[0.23, 0.5], [0.3, 0.46], [0.32, 0.64], [0.27, 0.86], [0.24, 0.62]], "#e8669a"); bl([[0.44, 0.2], [0.53, 0.14], [0.55, 0.3], [0.48, 0.34]], "#8f7ae0"); bl([[0.45, 0.38], [0.56, 0.34], [0.6, 0.52], [0.54, 0.76], [0.48, 0.62]], "#e0c250");
        bl([[0.57, 0.14], [0.72, 0.08], [0.9, 0.18], [0.88, 0.38], [0.76, 0.46], [0.65, 0.38], [0.6, 0.28]], "#59b567"); bl([[0.78, 0.62], [0.9, 0.6], [0.92, 0.74], [0.8, 0.76]], "#37b5b5"); bl([[0.2, 0.92], [0.8, 0.92], [0.78, 1], [0.22, 1]], "#f4fbff");
        x.fillStyle = "#fff"; x.font = "bold 0.3px system-ui"; x.textAlign = "center"; [["N. AMERICA", 0.17, 0.27], ["S. AMERICA", 0.28, 0.58], ["EUROPE", 0.5, 0.25], ["AFRICA", 0.52, 0.55], ["ASIA", 0.74, 0.26], ["OCEANIA", 0.85, 0.68], ["ANTARCTICA", 0.5, 0.96]].forEach(([n, X, Y]) => x.fillText(n, X * w, Y * h));
        x.strokeStyle = "#fff"; x.lineWidth = 0.08; x.strokeRect(0.04, 0.04, w - 0.08, h - 0.08); });
      face(R, mp, 16, 5.4, 24.9, 3.2, 7, -PI / 2); B(0.3, 0.3, 16.6, WOOD, 24.8, 0.5, 7); sign("THE 7 CONTINENTS", 3.2, 24.7, 6.4, 7, "#a9791c", -PI / 2);
      const cr = skin(6, 6, 40, (x, w, h) => { x.fillStyle = "#e8d8a8"; x.beginPath(); x.arc(3, 3, 3, 0, 7); x.fill(); x.strokeStyle = "#6b4a2b"; x.lineWidth = 0.08; x.beginPath(); x.arc(3, 3, 2.6, 0, 7); x.stroke(); x.fillStyle = "#e03131"; x.beginPath(); x.moveTo(3, 0.3); x.lineTo(3.45, 3); x.lineTo(3, 3.4); x.lineTo(2.55, 3); x.fill(); x.fillStyle = "#495057"; [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([dx, dy], i) => { if (i) { x.beginPath(); x.moveTo(3 + dx * 2.7, 3 + dy * 2.7); x.lineTo(3 + dy * 0.45, 3 + dx * 0.45); x.lineTo(3 - dy * 0.45, 3 - dx * 0.45); x.fill(); } });
        x.fillStyle = "#222"; x.font = "bold 0.5px system-ui"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("N", 3, 0.95); x.fillText("S", 3, 5.1); x.fillText("E", 5.1, 3); x.fillText("W", 0.9, 3); });
      const cm = new THREE.Mesh(new THREE.CircleGeometry(2.6, 32), new THREE.MeshLambertMaterial({ map: cr, transparent: true })); cm.rotation.x = -PI / 2; cm.position.set(15, 0.02, 17.6); flat(cm); R.add(cm); }
    // ================= MÔI TRƯỜNG (environment) =================
    hsign("ENVIRONMENT", 3.2, -14, 6.3, -9, "#2b8a3e");
    { const bins = [["PLASTIC", 0xf4c20d, "#a37b00"], ["PAPER", 0x1c7ed6, "#0b4f8f"], ["GLASS", 0x2f9e44, "#1b6b2c"], ["METAL", 0x868e96, "#495057"], ["COMPOST", 0x8a5a33, "#5a3a1c"], ["SORT", 0x3b4a5c, "#1c2733"]];
      bins.forEach(([n, c, c2], i) => { const x = -22 + i * 2.5; B(1.5, 1.3, 1.0, c, x, 0.65, -27); B(1.6, 0.14, 1.1, c, x, 1.37, -27); B(0.6, 0.06, 0.04, 0x212529, x, 1.45, -26.5); sign(n, 1.5, x, 2.05, -26.45, c2); });
      sol(-15.75, -27, 7.5, 0.7);
      C(0.14, 0.14, 0.45, 0xa5d8ff, -22, 1.65, -27, 10); B(0.5, 0.12, 0.4, 0xf1f3f5, -19.5, 1.5, -27); B(0.45, 0.1, 0.35, 0xe9ecef, -19.5, 1.6, -27).rotation.y = 0.4; C(0.12, 0.12, 0.3, 0x51cf66, -17, 1.6, -27, 10); C(0.04, 0.05, 0.2, 0x51cf66, -17, 1.85, -27, 8); C(0.13, 0.13, 0.28, 0xced4da, -14.5, 1.6, -27, 10); sph(0xc92a2a, -12, 1.55, -27, 0.14);
      // băng chuyền (z −21): rác chạy
      B(10.8, 0.9, 1.3, 0x495057, -17.8, 0.45, -21); const bt = skin(2, 1.2, 40, (x, w, h) => { x.fillStyle = "#2b2f33"; x.fillRect(0, 0, w, h); x.fillStyle = "#3a3f44"; for (let i = 0; i < 8; i++) x.fillRect(i * 0.25, 0, 0.1, h); }); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(5, 1);
      const belt = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 1.0), new THREE.MeshLambertMaterial({ map: bt })); belt.rotation.x = -PI / 2; belt.position.set(-17.8, 0.91, -21); live(belt); R.add(belt); anim.push((t) => { bt.offset.x = -t * 0.35; });
      B(10.8, 0.12, 0.08, STEEL, -17.8, 1.0, -21.62); B(10.8, 0.12, 0.08, STEEL, -17.8, 1.0, -20.38); sol(-17.8, -21, 5.5, 0.8);
      const cols = [0xa5d8ff, 0xf1f3f5, 0x51cf66, 0xced4da, 0xf4c20d, 0xff8787, 0x74c0fc, 0xffd8a8]; const bi = new THREE.InstancedMesh(whiteBox, MV, 8); bi.frustumCulled = false; live(bi); R.add(bi); cols.forEach((c, i) => bi.setColorAt(i, new THREE.Color(c)));
      anim.push((t) => { for (let i = 0; i < 8; i++) { const f = ((t * 0.07 + i / 8) % 1); dummy.position.set(-22.4 + f * 9.2, 1.1 + (i % 3 === 0 ? 0.08 : 0), -21 + ((i * 0.37) % 1 - 0.5) * 0.4); dummy.rotation.set(0, i, 0); dummy.scale.set(0.22 + (i % 3) * 0.08, 0.28 + (i % 2) * 0.12, 0.22); dummy.updateMatrix(); bi.setMatrixAt(i, dummy.matrix); } bi.instanceMatrix.needsUpdate = true; });
      sign("SORTING LINE", 2.6, -17.8, 2.0, -21, "#495057");
      // bàn cây giống, sông bẩn / sạch, bóng đèn LED
      B(3.0, 0.1, 1.0, WOODL, -21, 0.9, -12); [[-1.3, -0.4], [1.3, -0.4], [-1.3, 0.4], [1.3, 0.4]].forEach(([dx, dz]) => B(0.1, 0.9, 0.1, WOOD, -21 + dx, 0.45, -12 + dz)); sol(-21, -12, 1.6, 0.6);
      [-1.0, -0.33, 0.33, 1.0].forEach((dx, i) => { C(0.2, 0.15, 0.3, 0xb5651d, -21 + dx, 1.1, -12, 8); cone(GREEN, -21 + dx - 0.05, 1.45, -12, 0.12, 0.35, [0, 0, 0.5]); cone(0x37b24d, -21 + dx + 0.06, 1.5, -12, 0.1, 0.3, [0, 0, -0.5]); }); sign("PLANT A TREE", 2.4, -21, 2.2, -12, "#2b8a3e");
      [[-17.8, 0x6b5a3a, 0x7a6a48], [-16.2, 0x3bb7e0, 0x6fd0f0]].forEach(([x, wc, wc2], i) => { B(1.5, 0.9, 1.0, WOOD, x, 0.45, -12); const tk = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.8, 0.9), mat(i ? 0xc9eef8 : 0xcdbf9a, { transparent: true, opacity: 0.35, depthWrite: false })); tk.position.set(x, 1.4, -12); R.add(tk); B(1.3, 0.55, 0.8, wc, x, 1.2, -12);
        if (i) { for (let k = 0; k < 3; k++) cone(0x2f9e44, x - 0.45 + k * 0.4, 1.65, -12, 0.08, 0.5); [[-0.2, 0.1], [0.3, -0.15]].forEach(([dx, dz]) => { const f = new THREE.Mesh(SPH, mat(0xff922b)); f.scale.set(0.12, 0.07, 0.04); f.position.set(x + dx, 1.5, -12 + dz); R.add(f); }); }
        else { B(0.25, 0.4, 0.2, 0x495057, x - 0.4, 1.7, -12); [[0.2, 0.1, 0x74c0fc], [0.4, -0.1, 0xf1f3f5], [-0.1, 0.2, 0xc92a2a]].forEach(([dx, dz, c]) => B(0.18, 0.1, 0.14, c, x + dx, 1.5, -12 + dz)); const pf = new THREE.Mesh(SPH, mat(0x8d8d8d, { transparent: true, opacity: 0.6 })); pf.position.set(x - 0.4, 2.3, -12); pf.scale.setScalar(0.25); live(pf); R.add(pf); anim.push((t) => { const f = (t * 0.3) % 1; pf.position.y = 2.0 + f * 0.8; pf.scale.setScalar(0.15 + f * 0.25); }); } });
      sol(-17, -12, 1.7, 0.6); sign("DIRTY    CLEAN", 3.2, -17, 2.4, -12, "#2b8a3e");
      B(1.6, 0.9, 1.0, WOOD, -12.5, 0.45, -12); sol(-12.5, -12, 0.9, 0.6);
      const oldB = new THREE.Mesh(SPH, new THREE.MeshBasicMaterial({ color: 0xffc766 })); oldB.scale.setScalar(0.22); oldB.position.set(-12.9, 1.25, -12); R.add(oldB); const ledB = new THREE.Mesh(SPH, new THREE.MeshBasicMaterial({ color: 0xfff8d6 })); ledB.scale.setScalar(0.22); ledB.position.set(-12.1, 1.25, -12); live(ledB); R.add(ledB); C(0.08, 0.1, 0.15, 0xadb5bd, -12.9, 1.0, -12, 8); C(0.08, 0.1, 0.15, 0xadb5bd, -12.1, 1.0, -12, 8);
      anim.push((t) => { ledB.scale.setScalar(0.22 + Math.sin(t * 3) * 0.01); ledB.material.color.setHSL(0.14, 0.4, 0.88 + Math.sin(t * 3) * 0.05); });
      sign("LED  SAVES  ENERGY", 3.2, -12.5, 2.2, -12, "#2b8a3e");
      // pin mặt trời, tua-bin gió, thùng hứng nước mưa
      C(0.1, 0.1, 1.6, 0x868e96, -7.8, 0.8, -14, 8); { const pn = B(0.1, 2.0, 3.0, 0x2a5fa8, -7.9, 1.75, -14); pn.rotation.z = -0.95; for (let k = -1; k <= 1; k += 0.5) B(0.12, 2.0, 0.04, STEEL, -7.9, 1.75, -14 + k).rotation.z = -0.95; sol(-7.8, -14, 0.9, 1.6); }
      C(0.16, 0.28, 5.0, 0xf1f3f5, -6, 2.5, -21, 10); B(0.6, 0.35, 0.35, 0xe9ecef, -5.85, 5.1, -21); sol(-6, -21, 0.5, 0.5);
      const tb = new THREE.Group(); tb.position.set(-5.5, 5.1, -21); live(tb); R.add(tb); for (let i = 0; i < 3; i++) { const bl = new THREE.Mesh(BOXG, mat(0xffffff)); bl.scale.set(0.06, 1.9, 0.22); bl.position.y = 0.95; const pv = new THREE.Group(); pv.rotation.x = i * 2.094; pv.add(bl); tb.add(pv); } anim.push((t) => { tb.rotation.x = t * 1.6; });
      C(0.55, 0.5, 1.2, 0x2f6f5e, -23.4, 0.6, -16.8, 14); C(0.57, 0.57, 0.06, 0x20493e, -23.4, 0.95, -16.8, 14); C(0.57, 0.57, 0.06, 0x20493e, -23.4, 0.3, -16.8, 14); B(1.8, 0.1, 0.9, WOOD, -23.9, 2.2, -16.8).rotation.z = -0.15; C(0.06, 0.06, 1.2, 0x868e96, -23.4, 1.5, -16.8, 6); sol(-23.4, -16.8, 0.7, 0.7); }
    // ================= BỐN MÙA + VÒNG TUẦN HOÀN NƯỚC (seasons) =================
    hsign("FOUR SEASONS", 3.2, 13, 6.3, -25.5, "#d9480f");
    const trunk = (x, z, h, c) => { C(0.22, 0.34, h, c || 0x6b4423, x, h / 2, z, 8); sol(x, z, 0.4, 0.4); };
    { // xuân: hoa anh đào
      trunk(9.8, -21.2, 2.4); [[0, 3.0, 0, 1.5], [-1.1, 2.6, 0.5, 1.0], [1.0, 2.7, -0.5, 1.1], [0.2, 3.5, 0.6, 0.9]].forEach(([x, y, z, r], i) => sph(i % 2 ? 0xffc2d9 : 0xffadc9, 9.8 + x, y, -21.2 + z, r, r * 0.8, r)); for (let i = 0; i < 14; i++) { const a = i * 1.9, r = 0.8 + (i % 5) * 0.28, p = new THREE.Mesh(new THREE.CircleGeometry(0.09, 5), mat(0xffc2d9)); p.rotation.x = -PI / 2; p.position.set(9.8 + Math.cos(a) * r, 0.045, -21.2 + Math.sin(a) * r); flat(p); R.add(p); }
      [[8.3, -19.8, 0xff6b9d], [11.2, -23.2, 0xffd43b], [8.2, -22.6, 0xffffff], [10.8, -19.4, 0xb197fc]].forEach(([x, z, c]) => { C(0.025, 0.025, 0.35, GREEN, x, 0.18, z, 4); sph(c, x, 0.4, z, 0.1); });
      // hạ: hoa hướng dương + mặt trời
      for (let i = 0; i < 8; i++) { const x = 14.6 + (i % 4) * 0.65 + (i > 3 ? 0.3 : 0), z = -22.8 + Math.floor(i / 4) * 0.8; C(0.04, 0.05, 1.5 + (i % 3) * 0.2, GREEN, x, 0.8, z, 5); const f = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 10), mat(0xffd43b)); f.rotation.x = 1.3; f.position.set(x, 1.65 + (i % 3) * 0.2, z + 0.05); R.add(f); sph(0x6b4423, x, 1.64 + (i % 3) * 0.2, z + 0.1, 0.12, 0.12, 0.05); }
      sol(16.2, -22.4, 1.5, 0.8); C(0.06, 0.06, 3.2, 0xb0b8c0, 17.8, 1.6, -19.8, 6); sol(17.8, -19.8, 0.15, 0.15);
      const sun = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffd43b })); sun.position.set(17.8, 3.5, -19.8); live(sun); R.add(sun); const rays = new THREE.Group(); rays.position.copy(sun.position); live(rays); R.add(rays);
      for (let i = 0; i < 10; i++) { const a = i * PI / 5, rc = new THREE.Mesh(CONE, new THREE.MeshBasicMaterial({ color: 0xffa94d })); rc.scale.set(0.12, 0.42, 0.12); rc.position.set(Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0); rc.rotation.z = a - PI / 2; rays.add(rc); } anim.push((t) => { sun.scale.setScalar(1 + Math.sin(t * 1.5) * 0.06); rays.rotation.z = t * 0.3; });
      // thu: cây lá vàng + lá rơi
      trunk(16.2, -14.8, 2.4, 0x5a3a1c); [[0, 3.0, 0, 1.5, 0xe8590c], [-1.1, 2.6, 0.5, 1.0, 0xf08c00], [1.0, 2.7, -0.5, 1.1, 0xd9480f], [0.2, 3.5, 0.6, 0.9, 0xfab005]].forEach(([x, y, z, r, c]) => sph(c, 16.2 + x, y, -14.8 + z, r, r * 0.8, r));
      for (let i = 0; i < 12; i++) { const a = i * 2.1, r = 0.8 + (i % 5) * 0.3, l = B(0.16, 0.02, 0.1, [0xe8590c, 0xf08c00, 0xc92a2a, 0xfab005][i % 4], 16.2 + Math.cos(a) * r, 0.05, -14.8 + Math.sin(a) * r); l.rotation.y = a; flat(l); }
      inst(50, BOXG, new THREE.MeshLambertMaterial({ color: 0xf08c00 }), (i, t, d) => { const f = (t * 0.2 + hsh(i, 8)) % 1; d.position.set(16.2 + Math.cos(i * 2.4 + f * 5) * (0.4 + hsh(i, 9) * 2.0), 4.2 - f * 4.1, -14.8 + Math.sin(i * 2.4 + f * 5) * (0.4 + hsh(i, 10) * 2.0)); d.rotation.set(f * 9 + i, i, f * 6); d.scale.set(0.16, 0.025, 0.1); });
      // đông: cây phủ tuyết + người tuyết + tuyết rơi
      trunk(9.8, -14.8, 2.2, 0x4a3a2a); [[0, 2.8, 0, 1.3], [-1.0, 2.4, 0.4, 0.9], [0.9, 2.5, -0.4, 1.0]].forEach(([x, y, z, r]) => { sph(0x3f7a52, 9.8 + x, y, -14.8 + z, r, r * 0.7, r); sph(0xffffff, 9.8 + x, y + r * 0.45, -14.8 + z, r * 0.8, r * 0.3, r * 0.8); });
      { const sx = 8.4, sz = -13.3; sph(0xffffff, sx, 0.5, sz, 0.55); sph(0xffffff, sx, 1.3, sz, 0.42); sph(0xffffff, sx, 1.9, sz, 0.3); cone(0xff922b, sx + 0.28, 1.9, sz, 0.05, 0.35, [0, 0, -PI / 2]); sph(0x222222, sx + 0.12, 2.0, sz + 0.1, 0.035); sph(0x222222, sx + 0.12, 2.0, sz - 0.1, 0.035); C(0.28, 0.28, 0.05, 0xc92a2a, sx, 1.65, sz, 10); sol(sx, sz, 0.55, 0.55); }
      inst(90, new THREE.SphereGeometry(0.06, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), (i, t, d) => { const f = (t * 0.14 + hsh(i, 11)) % 1; d.position.set(7 + hsh(i, 12) * 6 + Math.sin(t * 0.8 + i) * 0.25, 4.3 - f * 4.2, -17.5 + hsh(i, 13) * 5.6); d.scale.setScalar(0.8 + hsh(i, 14) * 0.9); }); }
    // mô hình vòng tuần hoàn nước (x 20…24,4; z −27…−9)
    { const DX = 22.2, DZ = -18; B(4.4, 0.9, 18.2, WOOD, DX, 0.45, DZ); sol(DX, DZ, 2.3, 9.2); B(4.2, 0.1, 18, 0x7fb069, DX, 0.95, DZ);
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 5.4), mat(0x3b9be0)); sea.rotation.x = -PI / 2; sea.position.set(DX, 1.01, -11.7); flat(sea); R.add(sea);
      const lk = new THREE.Mesh(new THREE.CircleGeometry(1.0, 20), mat(0x3b9be0)); lk.rotation.x = -PI / 2; lk.position.set(DX + 0.3, 1.01, -17.5); flat(lk); R.add(lk);
      const riv2 = skin(1, 4, 40, (x, w, h) => { x.fillStyle = "#3b9be0"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,.55)"; for (let i = 0; i < 5; i++) x.fillRect(0.2 + (i % 2) * 0.4, i * 0.8, 0.12, 0.35); }); riv2.wrapS = riv2.wrapT = THREE.RepeatWrapping;
      const rr = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 7.2), new THREE.MeshBasicMaterial({ map: riv2 })); rr.rotation.x = -PI / 2; rr.rotation.z = 0; rr.position.set(DX - 0.5, 1.02, -22.2); live(rr); flat(rr); R.add(rr); anim.push((t) => { riv2.offset.y = t * 0.3; });
      cone(0x868e96, DX - 0.6, 2.0, -25.2, 1.5, 2.2); cone(0xffffff, DX - 0.6, 2.9, -25.2, 0.55, 0.7); cone(0x7d8791, DX + 1.0, 1.6, -25.8, 1.0, 1.5);
      [[DX - 1.4, -19.6], [DX + 1.4, -21], [DX + 1.2, -14.8]].forEach(([x, z]) => { C(0.05, 0.06, 0.4, 0x6b4423, x, 1.2, z, 5); sph(0x2fb04a, x, 1.6, z, 0.28); });
      const sunD = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffd43b })); sunD.position.set(DX + 1.1, 4.4, -10.8); live(sunD); R.add(sunD); C(0.04, 0.04, 3.3, 0xb0b8c0, DX + 1.1, 2.7, -10.8, 5); anim.push((t) => { sunD.scale.setScalar(1 + Math.sin(t * 1.5) * 0.06); });
      const dc = new THREE.Mesh(cloudGeo(), MV); dc.scale.set(1.2, 0.9, 1.0); dc.position.set(DX - 0.4, 4.7, -22.3); live(dc); R.add(dc);
      inst(30, new THREE.SphereGeometry(0.07, 6, 4), new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.7, depthWrite: false }), (i, t, d) => { const f = (t * 0.12 + i / 30) % 1; d.position.set(DX + 1.0 - f * 1.5 + Math.sin(f * 9 + i) * 0.15, 1.2 + f * 3.3, -11.5 - f * 10.6 + Math.cos(i) * 0.2); d.scale.setScalar(0.6 + f * 0.8); });   // hơi nước bay lên
      inst(40, new THREE.BoxGeometry(0.03, 0.28, 0.03), new THREE.MeshBasicMaterial({ color: 0x3b9be0 }), (i, t, d) => { const f = (t * 0.7 + hsh(i, 15)) % 1; d.position.set(DX - 1.3 + hsh(i, 16) * 1.8, 4.5 - f * 3.0, -24 + hsh(i, 17) * 3.4); });   // mưa
      sign("THE WATER CYCLE", 3.2, DX, 3.0, -28.2, "#1c7ed6"); }
    // ---- bảng tiêu ngữ + cổng tường ----
    sign("REDUCE · REUSE · RECYCLE", 4.4, -14, 4.2, -29.9, "#2b8a3e"); sign("WE LIVE ON ONE EARTH", 4.0, 0, 8, -29.9, "#1c6fc4");
    // ---- CHỖ BÀY TỪ VỰNG (theo thứ tự VOCAB.nature) ----
    P.anchors = {
      weather: [[-9, 2.7, 9, -7.1, 9], [-12.5, 2.2, 14, -10.8, 14], [-12.5, 3.2, 17.4, -10.8, 17.6], [-16, 2.4, 11.5, -16, 9.8], [-16, 3.0, 18.5, -16, 20.3], [-12.5, 2.0, 2, -10.8, 2],
        [-24.4, 5.0, 8.5, -21.8, 8.5], [-8.5, 3.3, 4.5, -6.6, 4.5], [-8.5, 4.5, 12, -6.6, 12], [-24.4, 3.0, -6, -22.2, -6], [-22.5, 2.3, -9.6, -20.6, -9.6]],
      geography: [[15, 5.7, 13, 15, 16.4], [11.6, 2.5, 4.4, 11.6, 7.2], [13.9, 2.9, 4.5, 13.9, 7.2], [16.2, 2.2, 4.3, 16.2, 7.2], [18.2, 2.2, 4.4, 18.5, 7.2],
        [11.6, 2.4, 1.5, 11.6, -1.3], [13.9, 2.2, 1.4, 13.9, -1.3], [16.3, 2.2, 1.4, 16.3, -1.3], [18.5, 2.4, 1.3, 18.5, -1.3], [24.3, 3.8, 2, 22.1, 2], [24.3, 3.8, 11.5, 22.1, 11.5], [15, 1.0, 17.6, 15, 19.9]],
      environment: [[-22, 2.8, -27, -22, -24.6], [-19.5, 2.8, -27, -19.5, -24.6], [-17, 2.8, -27, -17, -24.6], [-14.5, 2.8, -27, -14.5, -24.6], [-12, 2.8, -27, -12, -24.6], [-9.5, 2.8, -27, -9.5, -24.6],
        [-7.9, 3.4, -14, -9.9, -14], [-5.6, 6.2, -21, -8.0, -21.2], [-12.5, 2.0, -12, -12.5, -10.2], [-17, 3.0, -12, -17, -10.2], [-21, 2.2, -12, -21, -10.2], [-23.4, 2.3, -16.8, -21.5, -16.8]],
      seasons: [[9.8, 4.5, -21.2, 9.8, -19.1], [16.2, 3.0, -22.4, 16.2, -19.1], [16.2, 4.6, -14.8, 16.2, -16.8], [9.8, 4.2, -14.8, 9.8, -16.8], [11.6, 2.6, -22.2, 11.9, -25.4], [8.4, 2.6, -13.3, 7.4, -15.6],
        [22.2, 2.4, -13, 18.6, -13], [22.2, 5.4, -19.6, 18.6, -19.6], [22.2, 3.8, -23.5, 18.6, -23.5], [22.2, 3.8, -28.2, 20.0, -28.6]]
    };
    Object.keys(P.anchors).forEach(k => P.anchors[k] = P.anchors[k].map(([x, y, z, sx, sz]) => [cx + x, y, cz + z, cx + sx, cz + sz]));   // chỗ bày dùng toạ độ tuyệt đối
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    A = { P, anim };
  }
  TICKS.push((dt, t) => { if (!A || typeof room === "undefined" || !room || room.P !== A.P) return; for (let i = 0; i < A.anim.length; i++) A.anim[i](t, dt); });
  return { furnish, wall };
})();
INTERIORS["naturehall"] = { furnish: NATURE_HALL.furnish, wall: NATURE_HALL.wall, bright: true };
