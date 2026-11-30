/* EnglishVerse – nội thất ĐỀN DANH NHÂN (layout: "scholarhall", 60 × 60 m, mái 18 m). Mỗi nơi 1 file (xem docs/TEAM.md).
   Bản 2 (30/11): bên trong toà nhà trống đồng = SÂN VẬN ĐỘNG TRÒN.
     · Đi vào qua ĐƯỜNG HẦM có thảm đỏ (cửa phía nam phòng) → SÂN GIỮA lát hoa văn mặt trống đồng (sao 14 cánh, chim Lạc…)
     · Chính giữa: ĐÀI ÁNH SÁNG – sao vàng dưới chân, cột sáng xuyên lỗ mở trên mái (chính là biểu tượng tri thức nhìn từ ngoài), sách bay, chữ cái quay.
     · Quanh sân: 6 BẬC THANG ĐÁ vòng tròn (đi lên thì nhân vật cao dần – floorY) dẫn lên HÀNH LANG VÒNG CUNG rộng 32 m; trên hành lang 19 BIA RÙA ĐÁ (mô hình Tripo assets/props/stele-turtle.glb, nhân bản 1 lần vẽ) đứng sát mép bậc thang như hàng cột, mỗi bia ở giữa 2 tượng, mặt bia + đầu rùa quay về tâm → nhìn từ tâm ra không che tượng.
     · 36 TƯỢNG DANH NHÂN đứng trên bệ dọc hành lang (cách nhau ~7 m), MẶT QUAY VỀ TÂM; đi vòng hành lang để gặp từng người.
       4 cung = 4 chương (bắt đầu bên trái cửa vào), mỗi cung có BẢNG CHƯƠNG KIỂU CỔ trên tường (gỗ sơn son, chữ khắc thếp vàng, đầu bảng là mặt trống đồng).
   36 danh nhân lấy TỰ ĐỘNG từ SKILLS (parts/combat/engine.js, src.who). Tượng tạm dựng bằng code (sau thay mô hình 3D riêng):
     · linh hồn xanh mờ + bảng "? ? ?" = chưa khôi phục · tượng vàng + bảng tên = đã khôi phục (TẠM: đã học 1 chiêu của người đó; sau = xong nhiệm vụ HỒI ỨC)
   Cung chương chưa tới cấp (Lv.10 / 21 / 37 / 53): màn sương tím chắn trước tượng + bảng 🔒. Cập nhật mỗi lần bước vào. */
const SCHOLAR_HALL = (function () {
  const CH = [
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
  const restored = o => { if (typeof QUEST !== "undefined" && QUEST.isDone(o.name)) return true; try { const L = save.combat && save.combat.learned; return !!L && o.skills.some(id => L[id]); } catch (e) { return false; } };
  let H = null;
  let STELE = null, steleWait = [];
  function loadStele(cb) {   // mô hình bia rùa đá (Tripo): lấy 1 mesh + chuẩn hoá: đáy ở y = 0, cao 3,4 m, mặt bia quay +z
    if (STELE) return cb(STELE); steleWait.push(cb); if (steleWait.length > 1) return;
    const done = m => { STELE = m; steleWait.forEach(f => f(m)); steleWait = []; };
    const fallback = () => {   // dựng bằng code nếu tải lỗi
      const geos = [], add = (geo, x, y, z, sx, sy, sz) => { geo.scale(sx || 1, sy || 1, sz || 1); geo.translate(x, y, z); geos.push(geo.toNonIndexed()); };
      add(new THREE.SphereGeometry(1, 14, 10), 0, 0.5, 0, 1.2, 0.55, 1.5); add(new THREE.SphereGeometry(0.32, 10, 8), 0, 0.55, 1.6, 1, 0.9, 1.3); add(new THREE.BoxGeometry(1.4, 2.4, 0.3), 0, 2.1, 0); add(new THREE.CylinderGeometry(0.7, 0.7, 0.3, 16, 1, false, 0, Math.PI), 0, 3.3, 0, 1, 1, 1);
      const pos = []; geos.forEach(gm => pos.push(...gm.attributes.position.array)); const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
      done({ geo, mat: mat(0x9c958a), s: 1 }); };
    if (!THREE.GLTFLoader) return fallback();
    new THREE.GLTFLoader().load("assets/props/stele-turtle.glb", gl => { let mesh = null; gl.scene.traverse(o => { if (o.isMesh && !mesh) mesh = o; }); if (!mesh) return fallback();
      gl.scene.updateMatrixWorld(true); const geo = mesh.geometry.clone(); geo.applyMatrix4(mesh.matrixWorld); geo.computeBoundingBox(); const b = geo.boundingBox;
      geo.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); const m = mesh.material; if (m.map) m.map.encoding = THREE.LinearEncoding;
      const mt = new THREE.MeshLambertMaterial({ map: m.map || null, color: m.map ? 0xffffff : 0x9c958a });
      done({ geo, mat: mt, s: 3.4 / (b.max.y - b.min.y) }); }, undefined, fallback);
  }

  function furnish(P, g, cx, cz, W, D) {
    const Ht = (P.size || {}).h || 18, S = P.room.solids, GOLD = 0xd4a017;
    const RF = 16, RST = 18, NST = 6, SD = 0.5, SH = 0.35, RG = RST + NST * SD, GY = NST * SH, RW = D / 2 - 0.4, RS = RW - 3.4, GAP = 0.2, HOLE = 9;   // sân, chân thang, 6 bậc (sâu 0,5 m, cao 0,35 m), hành lang (r 21…29,6 cao 2,1 m), tượng, tường; nửa góc lối vào; lỗ mái
    const at = (th, r) => [cx + Math.sin(th) * r, cz + Math.cos(th) * r];   // góc tính từ hướng cửa (+z)
    const dum = new THREE.Object3D();
    const tex = (w, h, ppm, draw, rx, ry) => { const t = skin(w, h, ppm, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx || 1, ry || 1); return t; };
    const ring = (r0, r1, y, m, full) => { const geo = new THREE.LatheGeometry([new THREE.Vector2(r0, y), new THREE.Vector2(r1, y)], 96, full ? 0 : GAP, full ? Math.PI * 2 : Math.PI * 2 - GAP * 2), uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.PI * (r0 + r1) / 2, uv.getY(i) * (r1 - r0) / 2); const o = new THREE.Mesh(geo, m); o.position.set(cx, 0, cz); g.add(o); return o; };
    // ---- SÀN: đá tối toàn phòng, sân giữa lát hoa văn mặt trống, vành đi dạo lát đá đỏ ----
    g.children[0].material = mat(0x4a3a2c);
    const field = new THREE.Mesh(new THREE.CircleGeometry(RF, 96), new THREE.MeshLambertMaterial({ map: DONGSON.face(), emissive: 0x1c1206 })); field.rotation.x = -Math.PI / 2; field.position.set(cx, 0.012, cz); field.userData.flat = true; g.add(field);
    const redT = tex(2, 2, 40, x => { x.fillStyle = "#8a3f2a"; x.fillRect(0, 0, 2, 2); x.strokeStyle = "#6a2e1e"; x.lineWidth = 0.05; x.strokeRect(0, 0, 1, 2); x.strokeRect(1, 0, 1, 2); });
    const redM = new THREE.MeshLambertMaterial({ map: redT, side: THREE.DoubleSide });
    ring(RF, RST, 0.011, redM, true).userData.flat = true;
    const edge = new THREE.Mesh(new THREE.TorusGeometry(RF, 0.09, 6, 96), new THREE.MeshBasicMaterial({ color: 0xffd36b })); edge.rotation.x = Math.PI / 2; edge.position.set(cx, 0.06, cz); g.add(edge);
    // ---- 6 BẬC THANG ĐÁ vòng quanh sân (chừa lối vào) → HÀNH LANG VÒNG CUNG rộng ở trên ----
    const stoneT = tex(2, 2, 40, x => { x.fillStyle = "#cbbf9f"; x.fillRect(0, 0, 2, 2); x.strokeStyle = "#a89a78"; x.lineWidth = 0.04; x.strokeRect(0.02, 0.02, 0.96, 1.96); x.strokeRect(1.02, 0.02, 0.96, 1.96); x.fillStyle = "rgba(90,60,30,.08)"; for (let i = 0; i < 30; i++) x.fillRect(Math.random() * 2, Math.random() * 2, 0.08, 0.08); });
    const stepM = new THREE.MeshLambertMaterial({ map: stoneT, side: THREE.DoubleSide }), riserM = mat(0x8c7a5a, { side: THREE.DoubleSide }), noseM = mat(0xb8823e, { side: THREE.DoubleSide });
    for (let k = 0; k < NST; k++) { const r0 = RST + k * SD, y = (k + 1) * SH;
      ring(r0, r0 + SD, y, stepM);
      const rs = new THREE.Mesh(new THREE.CylinderGeometry(r0, r0, SH, 96, 1, true, GAP, Math.PI * 2 - GAP * 2), riserM); rs.position.set(cx, y - SH / 2, cz); g.add(rs);
      const ns = new THREE.Mesh(new THREE.CylinderGeometry(r0 + 0.02, r0 + 0.02, 0.06, 96, 1, true, GAP, Math.PI * 2 - GAP * 2), noseM); ns.position.set(cx, y - 0.03, cz); g.add(ns); }   // viền đồng mép bậc
    ring(RG, RW + 0.4, GY, redM).userData.flat = true;   // sàn hành lang
    [-1, 1].forEach(s => { const a = s * GAP, geo = new THREE.PlaneGeometry(RW - RST, GY), m = new THREE.Mesh(geo, riserM), [x, z] = at(a, (RW + RST) / 2); m.position.set(x, GY / 2, z); m.rotation.y = a + Math.PI / 2; g.add(m); });   // 2 má bậc ở lối vào
    const wallT = DONGSON.band("mid", 2 * Math.PI * RW / 44, Ht - GY); wallT.wrapS = THREE.RepeatWrapping; wallT.repeat.set(44, 1);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(RW, RW, Ht - GY, 128, 1, true), new THREE.MeshLambertMaterial({ map: wallT, side: THREE.BackSide, emissive: 0x1c1206 })); wall.position.set(cx, GY + (Ht - GY) / 2, cz); g.add(wall);
    const roofT = tex(2, 2, 32, x => { x.fillStyle = "#2a1a0e"; x.fillRect(0, 0, 2, 2); x.fillStyle = "#5a3512"; x.fillRect(0, 0, 0.12, 2); x.fillRect(0, 0, 2, 0.08); }, 120, 12);
    const roof = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(HOLE, Ht), new THREE.Vector2(RW + 0.4, Ht)], 128), new THREE.MeshLambertMaterial({ map: roofT, side: THREE.DoubleSide })); roof.position.set(cx, 0, cz); roof.userData.flat = true; g.add(roof);
    const rimL = new THREE.Mesh(new THREE.TorusGeometry(HOLE, 0.25, 8, 64), new THREE.MeshBasicMaterial({ color: 0xffd36b })); rimL.rotation.x = Math.PI / 2; rimL.position.set(cx, Ht - 0.2, cz); g.add(rimL);
    const sky = new THREE.Mesh(new THREE.CircleGeometry(HOLE, 48), new THREE.MeshBasicMaterial({ color: 0xcfe8ff })); sky.rotation.x = Math.PI / 2; sky.position.set(cx, Ht + 0.5, cz); g.add(sky);
    const lamps = []; [[28, 24], [41, 36]].forEach(([r, n]) => { for (let k = 0; k < n; k++) lamps.push(at((k + 0.5) / n * Math.PI * 2, r)); });   // đèn treo 2 vòng trên hành lang
    const lm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.45, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0c0 }), lamps.length); lamps.forEach(([x, z], i) => { dum.position.set(x, Ht - 2.5, z); dum.updateMatrix(); lm.setMatrixAt(i, dum.matrix); }); g.add(lm);
    lamps.forEach(([x, z]) => lb(g, 0.03, 2.2, 0.03, 0x2a1408, x, Ht - 1.2, z));
    // vật cản: góc phòng ngoài tường tròn
    for (let r = RW + 2.2; r < RW * 1.45; r += 3.6) for (let a = 0; a < Math.PI * 2; a += 3 / r) { const [x, z] = at(a, r); S.push({ x, z, hw: 2, hd: 2 }); }
    // ---- ĐƯỜNG HẦM VÀO (phía cửa, xuyên qua hành lang): 2 khối vách đồng, trần, thảm đỏ, cửa kính ----
    const TZ0 = RG - 0.5, TZ1 = RW + 0.4, TL = TZ1 - TZ0, TM = (TZ0 + TZ1) / 2, TW = Math.sin(GAP) * RW + 1;   // khối vách phủ kín phần hành lang bị cắt ở lối vào
    const tunT = DONGSON.band("top", TL, 8); tunT.wrapS = THREE.RepeatWrapping;
    [-1, 1].forEach(s => { const w = TW - 4.3, m = lb(g, w, 8, TL, new THREE.MeshLambertMaterial({ map: tunT, emissive: 0x1c1206 }), cx + s * (4.3 + w / 2), 4, cz + TM); S.push({ x: cx + s * (4.3 + w / 2), z: cz + TM, hw: w / 2 + 0.05, hd: TL / 2 }); });
    lb(g, TW * 2, 0.6, TL, 0x6a4520, cx, 8.3, cz + TM);
    const glassT = skin(8.6, 4.5, 30, (x, w, h) => { x.fillStyle = "#3a2410"; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fff1c4"); gr.addColorStop(1, "#e09a3a"); x.fillStyle = gr; x.fillRect(0.2 + i * 2.1, 0.2, 1.9, h - 0.2); } });
    const gd = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 4.5), new THREE.MeshBasicMaterial({ map: glassT })); gd.position.set(cx, 2.25, cz + D / 2 - 0.1); gd.rotation.y = Math.PI; g.add(gd);
    const CL = D / 2 - 3.5, crpT = tex(3, 4, 32, (x, w, h) => { x.fillStyle = "#8a1a1f"; x.fillRect(0, 0, w, h); x.fillStyle = "#d4a017"; x.fillRect(0.12, 0, 0.1, h); x.fillRect(w - 0.22, 0, 0.1, h); }, 1, CL / 4);
    const carpet = new THREE.Mesh(new THREE.PlaneGeometry(3, CL), new THREE.MeshLambertMaterial({ map: crpT })); carpet.rotation.x = -Math.PI / 2; carpet.position.set(cx, 0.02, cz + 3.5 + CL / 2); carpet.userData.flat = true; g.add(carpet);
    const wel = textPlate("WELCOME TO THE HALL OF SCHOLARS", 8, 0.8, "#3a2410", "#e8c06a"); wel.position.set(cx, 6.6, cz + TZ0 - 0.32); wel.rotation.y = Math.PI; g.add(wel);
    lb(g, TW * 2, 2.6, 0.3, 0x6a4520, cx, 6.4, cz + TZ0 - 0.15);
    // ---- 36 TƯỢNG sát tường hành lang, mặt quay về tâm (cách nhau ~7 m); 4 cung chương + bảng chương cổ ----
    const all = list(), slots = [], A0 = 0.42, nSlots = all.length + CH.length - 1, STEP = (Math.PI * 2 - A0 * 2) / Math.max(1, nSlots - 1);
    const ROM = ["I", "II", "III", "IV"];
    let k = 0;
    CH.forEach((c, ci) => { const who = all.filter(o => o.ch === c.n), th0 = -(A0 + k * STEP);
      who.forEach(o => { const th = -(A0 + k * STEP), [x, z] = at(th, RS); slots.push({ o, c, x, z, th, ry: th + Math.PI }); S.push({ x, z, hw: 0.7, hd: 0.7 }); k++; });
      c.th0 = th0; c.th1 = -(A0 + (k - 1) * STEP); k++;   // chừa 1 chỗ trống giữa 2 chương
      const mid = (c.th0 + c.th1) / 2, [bx, bz] = at(mid, RW - 0.25);
      // bảng chương kiểu cổ, vật liệu thật: tấm gỗ lim dày (khối 3D), khung gỗ nổi, chữ khắc chìm (thếp vàng đã mòn), đĩa trống đồng thật gắn trên đầu
      const ban = skin(2.4, 3.6, 72, (x, w, h) => {
        x.fillStyle = "#5a2814"; x.fillRect(0, 0, w, h);
        let sd = 7 + ci * 13; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
        for (let i = 0; i < 90; i++) { const X = rnd() * w, wv = 0.02 + rnd() * 0.05; x.strokeStyle = rnd() < 0.5 ? "rgba(30,10,4,.22)" : "rgba(140,70,30,.18)"; x.lineWidth = wv; x.beginPath(); x.moveTo(X, 0); x.bezierCurveTo(X + (rnd() - 0.5) * 0.3, h * 0.33, X + (rnd() - 0.5) * 0.3, h * 0.66, X + (rnd() - 0.5) * 0.2, h); x.stroke(); }   // vân gỗ không đều
        for (let i = 0; i < 4; i++) { const X = 0.3 + rnd() * (w - 0.6), Y = 0.3 + rnd() * (h - 0.6); x.strokeStyle = "rgba(25,8,2,.3)"; x.lineWidth = 0.025; x.beginPath(); x.ellipse(X, Y, 0.06, 0.16, 0, 0, 7); x.stroke(); }   // mắt gỗ
        const sh = x.createRadialGradient(w / 2, h / 2, 0.3, w / 2, h / 2, h * 0.7); sh.addColorStop(0, "rgba(255,200,140,.08)"); sh.addColorStop(1, "rgba(0,0,0,.35)"); x.fillStyle = sh; x.fillRect(0, 0, w, h);   // mòn sáng giữa, tối mép
        const eng = (t, y, f, sz) => { let z = sz; do { x.font = f + " " + z + "px Georgia, 'Times New Roman', serif"; z -= 0.01; } while (x.measureText(t).width > w - 0.7 && z > 0.08); x.textAlign = "center"; x.textBaseline = "middle";
          x.fillStyle = "rgba(255,220,170,.25)"; x.fillText(t, w / 2 + 0.02, y + 0.025); x.fillStyle = "#1e0a03"; x.fillText(t, w / 2, y);   // rãnh khắc chìm (mép dưới bắt sáng)
          x.save(); x.globalAlpha = 0.75; x.fillStyle = "#b8893a"; x.fillText(t, w / 2 - 0.008, y - 0.01); x.restore(); };   // thếp vàng đã mòn
        eng("CHAPTER", 0.55, "bold", 0.3); eng(ROM[ci], 1.25, "bold", 0.66);
        const words = c.en.toUpperCase().replace(" & ", " &\n").split(/\n| (?=WORLD)/); words.forEach((t, i) => eng(t, 2.1 + i * 0.36, "", 0.25));
        eng("LV." + c.lv, h - 0.42, "italic", 0.22);
        x.globalAlpha = 0.35; x.fillStyle = "#1e0a03"; for (let i = 0; i < 40; i++) x.fillRect(rnd() * w, rnd() * h, 0.03, 0.01 + rnd() * 0.04); x.globalAlpha = 1; });   // vết xước
      const woodM = new THREE.MeshLambertMaterial({ color: 0x4a2010 }), frameM = new THREE.MeshLambertMaterial({ color: 0x3a1808 });
      const bg = new THREE.Group(); bg.position.set(bx, GY + 7.2, bz); bg.rotation.y = mid + Math.PI; g.add(bg);
      const pl = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.6, 0.18), [woodM, woodM, woodM, woodM, new THREE.MeshLambertMaterial({ map: ban }), woodM]); bg.add(pl);
      [[0, 1.9, 2.8, 0.22], [0, -1.9, 2.8, 0.22], [-1.3, 0, 0.22, 4.02], [1.3, 0, 0.22, 4.02]].forEach(([px, py, ww, hh]) => { const f = new THREE.Mesh(new THREE.BoxGeometry(ww, hh, 0.3), frameM); f.position.set(px, py, 0.05); bg.add(f); });   // khung gỗ nổi
      [-1, 1].forEach(sx => { const k = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 6), frameM); k.position.set(sx * 1.3, -2.2, 0.05); k.rotation.z = Math.PI; bg.add(k); });   // chân trang trí
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.62, 0.12, 40), [mat(0x7a5224), new THREE.MeshLambertMaterial({ map: DONGSON.face() }), mat(0x7a5224)]); disc.rotation.x = Math.PI / 2; disc.position.set(0, 2.45, 0.08); bg.add(disc);   // đĩa trống đồng thật
      bg.traverse(o => o.userData.flat = true);
      c.mid = mid; });
    const pd = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.7, 0.8, 0.9, 16), mat(0x7a5224), slots.length), pt = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.78, 0.78, 0.1, 16), mat(GOLD), slots.length);
    slots.forEach((q, i) => { dum.rotation.set(0, q.ry, 0); dum.scale.set(1, 1, 1); dum.position.set(q.x, GY + 0.45, q.z); dum.updateMatrix(); pd.setMatrixAt(i, dum.matrix); dum.position.y = GY + 0.95; dum.updateMatrix(); pt.setMatrixAt(i, dum.matrix); });
    g.add(pd); g.add(pt);
    // ---- BIA RÙA ĐÁ: 1 vòng sát mép bậc thang (như hàng cột), ở giữa 2 tượng (cách 1 khe đặt 1 bia), mặt bia + đầu rùa quay về tâm ----
    const steles = []; { const ths = slots.map(q => q.th).concat([]); ths.sort((a, b) => b - a);
      for (let i = 0; i < ths.length - 1; i += 2) { const th = (ths[i] + ths[i + 1]) / 2, r = RG + 2.4, [x, z] = at(th, r); if (Math.abs(Math.atan2(Math.sin(th), Math.cos(th))) < 0.6) continue;   /* 2 bia sát lối vào bị lẫn vào đường hầm: bỏ */   /* 1 vòng sát mép bậc thang (như hàng cột), cách 1 khe đặt 1 bia */ steles.push({ x, z, ry: th + Math.PI / 2 });   /* mô hình Tripo: đầu rùa + mặt bia hướng +x → xoay thêm để quay về tâm */ S.push({ x, z, hw: 1.3, hd: 1.3 }); } }
    const steleDyn = new THREE.Group(); g.add(steleDyn); P.steleGroup = steleDyn;
    loadStele(m => { const im = new THREE.InstancedMesh(m.geo, m.mat, steles.length);
      steles.forEach((q, i) => { dum.position.set(q.x, GY, q.z); dum.rotation.set(0, q.ry, 0); dum.scale.setScalar(m.s); dum.updateMatrix(); im.setMatrixAt(i, dum.matrix); }); im.castShadow = true; steleDyn.add(im); });    // dáng tượng tạm: áo dài (tiện tròn) + đầu + cuốn sách ôm trước ngực
    const robe = new THREE.LatheGeometry([[0.46, 0], [0.48, 0.12], [0.4, 0.55], [0.32, 0.95], [0.3, 1.12], [0.36, 1.22], [0.3, 1.3], [0.12, 1.38], [0, 1.4]].map(([r, y]) => new THREE.Vector2(r, y)), 14);
    const headG = new THREE.SphereGeometry(0.21, 14, 10), bookG = new THREE.BoxGeometry(0.34, 0.26, 0.08);
    const ghostM = new THREE.MeshLambertMaterial({ color: 0x9cc4f0, emissive: 0x2a4a7a, transparent: true, opacity: 0.5, depthWrite: false });
    const goldM = new THREE.MeshLambertMaterial({ color: 0xe3b04b, emissive: 0x3d2a08 });
    const mk = (geo, m) => { const im = new THREE.InstancedMesh(geo, m, slots.length); im.count = 0; g.add(im); return im; };
    const dyn = new THREE.Group(); g.add(dyn); P.dyn = dyn;   // phần đổi theo tiến độ / chuyển động: không gộp khối (bakeWorld bỏ qua P.dyn)
    H = { P, slots, CH, cz, cx, GY, ghost: [mk(robe, ghostM), mk(headG, ghostM), mk(bookG, ghostM)], gold: [mk(robe, goldM), mk(headG, goldM), mk(bookG, goldM)], plates: new THREE.Group(), mist: [], sig: "",
      floorY: (x, z) => { const dx = x - cx, dz = z - cz, r = Math.hypot(dx, dz); if (r < RST || Math.abs(Math.atan2(dx, dz)) < GAP) return 0; return r >= RG ? GY : Math.min(NST, Math.floor((r - RST) / SD) + 1) * SH; } };   // độ cao sàn dưới chân (bậc thang)
    dyn.add(H.plates);
    // màn sương tím chắn trước cung chương chưa mở (+ vật cản dọc cung, trên hành lang)
    CH.forEach(c => { const a0 = Math.max(c.th0, c.th1) + STEP * 0.5, a1 = Math.min(c.th0, c.th1) - STEP * 0.5, RM = RS - 1.8;
      const m = new THREE.Mesh(new THREE.CylinderGeometry(RM, RM, 3.6, 48, 1, true, a1, a0 - a1), new THREE.MeshBasicMaterial({ color: 0x9b6bff, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide }));
      m.position.set(cx, GY + 1.8, cz); m.visible = false; dyn.add(m);
      const [lx, lz] = at(c.mid, RM - 0.1), lk = textPlate("🔒 Chapter " + ROM[c.n - 1] + " · Lv." + c.lv, 2.6, 0.55, "#3a1a0e", "#e3b45a"); lk.position.set(lx, GY + 2.8, lz); lk.rotation.y = c.mid + Math.PI; lk.visible = false; dyn.add(lk);
      const sol = []; for (let a = a1; a <= a0; a += 0.03) { const [x, z] = at(a, RM); sol.push({ x, z, hw: 0.45, hd: 0.45 }); }
      H.mist.push({ c, m, lk, sol }); });
    // ---- ĐÀI ÁNH SÁNG giữa sân: đài tròn, sao vàng, cột sáng xuyên mái, sách bay, chữ cái quay ----
    lc(g, 3.4, 3.6, 0.3, 0x7a5224, cx, 0.15, cz, 40); lc(g, 2.6, 2.7, 0.3, 0xb8823e, cx, 0.45, cz, 40);
    const star = new THREE.Shape(); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r = i % 2 ? 0.7 : 2.4; i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const sm = new THREE.Mesh(new THREE.ShapeGeometry(star), new THREE.MeshBasicMaterial({ color: 0xffd36b })); sm.rotation.x = -Math.PI / 2; sm.position.set(cx, 0.62, cz); g.add(sm);
    S.push({ x: cx, z: cz, hw: 3.4, hd: 3.4 });
    const lt = skin(1, 6, 24, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,226,140,.6)"); gr.addColorStop(1, "rgba(255,210,110,.1)"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,248,220,.3)"; for (let i = 0; i < 7; i++) x.fillRect((i * 0.29) % 1, (i * 1.7) % h, 0.04, 1.4); });
    lt.wrapS = lt.wrapT = THREE.RepeatWrapping;
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, Ht + 1, 28, 1, true), new THREE.MeshBasicMaterial({ map: lt, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    beam.position.set(cx, (Ht + 1) / 2, cz); g.add(beam);
    const book = new THREE.Group(); book.position.set(cx, 2.4, cz); dyn.add(book);
    [-1, 1].forEach(s => { const pg = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.85), new THREE.MeshBasicMaterial({ color: 0xfff6d8 })); pg.position.set(s * 0.3, 0.05, 0); pg.rotation.z = s * 0.28; book.add(pg);
      const cv = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 0.9), mat(0x7a1414)); cv.position.set(s * 0.31, 0, 0); cv.rotation.z = s * 0.28; book.add(cv); });
    const glow = (sz, a) => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, "rgba(255,240,180," + a + ")"); gr.addColorStop(1, "rgba(255,200,90,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.setScalar(sz); return sp; };
    book.add(glow(2.6, 0.9));
    const letters = [];
    "ABCDEFGHIJKL".split("").forEach((ch, i) => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); x.fillStyle = "#fff3c4"; x.font = "bold 40px Georgia, serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ch, 32, 34);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.setScalar(0.5); sp.userData = { a: i * 0.52, r: 1.6 + (i % 3) * 0.4, y: 1.4 + (i % 4) * 0.9 }; g.add(sp); letters.push(sp); });
    H.book = book; H.letters = letters; H.beam = beam;
    // 2 tượng chim Lạc đồng + bia đá + bát sen quanh đài
    DONGSON.lacStatue(g, cx - 5, cz - 2.4, Math.PI / 2, 0.62); DONGSON.lacStatue(g, cx + 5, cz - 2.4, -Math.PI / 2, 0.62);
    S.push({ x: cx - 5, z: cz - 2.4, hw: 0.7, hd: 0.7 }, { x: cx + 5, z: cz - 2.4, hw: 0.7, hd: 0.7 });
    lb(g, 0.9, 1.5, 0.2, 0xa39c8f, cx - 5, 0.95, cz + 2.6); lb(g, 1.3, 0.3, 0.7, 0x8c857a, cx - 5, 0.15, cz + 2.6); S.push({ x: cx - 5, z: cz + 2.6, hw: 0.7, hd: 0.45 });
    lc(g, 0.6, 0.4, 0.5, 0x5e4a2c, cx + 5, 0.25, cz + 2.6, 16); { const w2 = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16), mat(0x3f8fb5)); w2.rotation.x = -Math.PI / 2; w2.position.set(cx + 5, 0.49, cz + 2.6); g.add(w2);
      const lo = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.35, 7), mat(0xf2a7c3)); lo.rotation.x = Math.PI; lo.position.set(cx + 5, 0.7, cz + 2.6); g.add(lo); } S.push({ x: cx + 5, z: cz + 2.6, hw: 0.6, hd: 0.6 });
    // ---- GẦN LỐI VÀO: góc thư pháp (trái) + trống đồng thật trưng bày (phải) ----
    const LX = cx - 6, LZ = cz + 12.6;
    lb(g, 3, 0.45, 1.5, 0x5c2a12, LX, 0.22, LZ); lb(g, 3.2, 0.08, 1.7, 0x3a1a0e, LX, 0.48, LZ); lb(g, 1.5, 0.02, 0.85, new THREE.MeshLambertMaterial({ color: 0xf6eedb }), LX + 0.4, 0.53, LZ); lb(g, 0.35, 0.06, 0.22, 0x1a1a1a, LX - 1, 0.55, LZ);
    S.push({ x: LX, z: LZ, hw: 1.7, hd: 0.95 });
    lc(g, 0.09, 0.11, 0.28, 0x3a1a0e, LX + 1.2, 0.62, LZ - 0.1, 10); [-0.04, 0.04].forEach(d => lb(g, 0.02, 0.34, 0.02, 0x8a5a2b, LX + 1.2 + d, 0.88, LZ - 0.1));   // ống cắm bút
    lb(g, 0.5, 0.06, 0.08, 0x2a2a2a, LX + 0.4, 0.57, LZ - 0.35);   // chặn giấy
    const DX = cx + 6, DZ = cz + 12.4;   // trống đồng nhỏ trên bệ, 4 chú cóc trên mặt
    lc(g, 1.2, 1.3, 0.8, 0x8c857a, DX, 0.4, DZ, 24);
    const drum = new THREE.Mesh(new THREE.LatheGeometry([[0.95, 0], [0.9, 0.25], [0.82, 0.55], [0.95, 0.85], [1.02, 1.05], [1.0, 1.1], [0, 1.1]].map(([r, y]) => new THREE.Vector2(r, y)), 32), mat(0x9a6a30)); drum.position.set(DX, 0.8, DZ); g.add(drum);
    const dtop = new THREE.Mesh(new THREE.CircleGeometry(1.0, 40), new THREE.MeshLambertMaterial({ map: DONGSON.face(), emissive: 0x1c1206 })); dtop.rotation.x = -Math.PI / 2; dtop.position.set(DX, 1.915, DZ); g.add(dtop);
    [0.25, 0.75, 1.25, 1.75].forEach(k2 => { const a = k2 * Math.PI; DONGSON.frog(g, DX + Math.cos(a) * 0.78, 1.92, DZ + Math.sin(a) * 0.78, -a, 0.14); });
    S.push({ x: DX, z: DZ, hw: 1.3, hd: 1.3 });
    const plq = textPlate("DONG SON BRONZE DRUM", 2.2, 0.4, "#3a2410", "#ffd36b"); plq.position.set(DX, 0.5, DZ - 1.27); plq.rotation.y = Math.PI; g.add(plq);
    g.traverse(o => { if (o.isMesh && o.position.y > 4) o.userData.flat = true; });
    // ---- CHỖ BÀY TỪ VỰNG (thứ tự khớp VOCAB.scholars trong places.js) ----
    const sp = (th, r, y, rs) => { const [x, z] = at(th, r), [sx, sz] = at(th, rs); return [x, y, z, sx, sz]; };
    const c1 = CH[0], c2 = CH[1];
    P.anchors = {
      hall: [[cx + 0.7, 0.5, cz + 12, cx + 2.4, cz + 12], sp(0.6, 19.2, 1.6, 16.9), [cx - 3, 0.4, cz + 9, cx - 3, cz + 10.6], [DX, 2.2, DZ - 0.3, DX - 0.8, DZ - 2.1],
        [cx - 2.6, 2.4, cz + D / 2 - 0.6, cx - 2.6, cz + D / 2 - 2.6], [cx + 1.6, 1, cz + 1.8, cx + 2.4, cz + 4.6], [cx + 7, 0.4, cz + 5, cx + 7, cz + 6.8]],
      statues: [sp(slots[0].th, RS - 0.9, GY + 0.9, RS - 3), [cx - 2.2, 7, cz + RG - 0.9, cx - 2.2, cz + RG - 2.6], sp(c1.mid + 0.05, RW - 0.6, GY + 4.6, RS - 3), sp(slots[Math.min(13, slots.length - 1)].th, RS, GY + 2.6, RS - 3),
        [DX + 0.6, 2.2, DZ + 0.2, DX + 1.4, DZ - 2], [cx - 5, 2.4, cz - 2.4, cx - 6.6, cz - 1], [cx - 5, 1.9, cz + 2.8, cx - 6.6, cz + 4]],
      light: [[cx, 6, cz, cx, cz + 4.8], [cx + 0.8, 2.9, cz + 0.6, cx + 1.4, cz + 4.6], [cx - 1.6, 3.4, cz + 0.8, cx - 1.4, cz + 4.6], [cx + 2.2, 1.2, cz + 1.6, cx + 3.2, cz + 4.4], [cx + 5, 1.1, cz + 2.6, cx + 6.6, cz + 3.8]],
      desk: [[LX - 1, 0.95, LZ - 0.4, LX - 1, LZ - 1.9], [LX - 0.2, 0.95, LZ - 0.4, LX - 0.2, LZ - 1.9], [LX + 0.9, 0.9, LZ - 0.5, LX + 0.9, LZ - 1.9], [LX + 0.4, 0.95, LZ - 0.35, LX + 0.5, LZ - 1.9], [LX + 1.2, 1.35, LZ - 0.1, LX + 1.6, LZ - 1.9]]
    };
    void c2;
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    P.room.baseSpots = [];
    refresh();
  }

  function refresh() {   // cập nhật tượng (mờ / vàng), bảng tên, sương chắn cung chưa mở – theo tiến độ của người chơi
    if (!H) return;
    const L = (typeof save !== "undefined" && save.level) || 1, done = H.slots.map(q => restored(q.o)), sig = L + "|" + done.join("");
    if (sig === H.sig) return; H.sig = sig;
    const dum = new THREE.Object3D(); [...H.ghost, ...H.gold].forEach(m => m.count = 0);
    while (H.plates.children.length) H.plates.remove(H.plates.children[0]);
    const spots = [];
    H.slots.forEach((q, i) => { const set = done[i] ? H.gold : H.ghost, k = set[0].count;
      dum.rotation.set(0, q.ry, 0); dum.scale.set(1.25, 1.25, 1.25); dum.position.set(q.x, H.GY + 1.0, q.z); dum.updateMatrix(); set[0].setMatrixAt(k, dum.matrix);
      dum.position.set(q.x, H.GY + 1.0 + 1.6 * 1.25 + 0.02, q.z); dum.updateMatrix(); set[1].setMatrixAt(k, dum.matrix);
      dum.position.set(q.x, H.GY + 1.0 + 1.05 * 1.25, q.z); dum.translateZ(0.42); dum.rotateX(-0.5); dum.updateMatrix(); set[2].setMatrixAt(k, dum.matrix);
      set.forEach(m => { m.count = k + 1; m.instanceMatrix.needsUpdate = true; });
      const pl = textPlate(done[i] ? q.o.show : "? ? ?", 1.3, 0.34, done[i] ? "#5c0f0f" : "#2b2b45", done[i] ? "#ffd36b" : "#b8c8ff");
      pl.position.set(q.x, H.GY + 0.55, q.z); pl.rotation.y = q.ry; pl.translateZ(0.81); H.plates.add(pl);
      spots.push({ x: q.x + Math.sin(q.ry) * 1.5, z: q.z + Math.cos(q.ry) * 1.5, label: done[i] ? "✨ " + q.o.show : "👻 Who are you?", fn: () => talk(q, done[i]) }); });
    H.mist.forEach(M => { const lock = L < M.c.lv, S = H.P.room.solids; M.m.visible = M.lk.visible = lock;
      M.sol.forEach(s => { const j = S.indexOf(s); if (lock && j < 0) S.push(s); if (!lock && j >= 0) S.splice(j, 1); }); });
    H.P.room.baseSpots = spots;
  }
  function talk(q, ok) {   // chạm vào tượng: linh hồn chưa nhớ / danh nhân đã khôi phục
    if (typeof QUEST !== "undefined" && QUEST.onStatue(q.o)) return;   // nhịp GẶP / DẠY LẠI / HỒI ỨC của nhiệm vụ danh nhân
    const S = SKILLS[q.o.skills[0]] || {};
    if (ok) { flash("✨ <b>" + q.o.show + "</b><br><span style='font-size:13px'>" + (S.name ? "🎓 " + S.name : "") + "</span>", 2600); speak("I remember now. Thank you for teaching me!"); }
    else { flash("👻 <b>A lost memory…</b><br><span style='font-size:13px'>“Who am I? I can't remember…”<br>Chapter " + q.c.n + " · Lv." + q.o.lv + "</span>", 2600); speak("Who am I? I can't remember."); }
  }
  let inside = false;
  function tick(dt, t) {
    const on = !!(H && typeof room !== "undefined" && room && room.P === H.P);
    if (on && !inside) { refresh(); if (H.P.anchors && typeof refreshVocab === "function") refreshVocab(H.P); }   // vừa bước vào: cập nhật tượng + chỗ hỏi
    if (!on && inside && player.position.y) player.position.y = 0;   // ra khỏi đền: về mặt đất
    inside = on; if (!on) return;
    { const want = H.floorY(player.position.x, player.position.z), p = player.position; p.y += (want - p.y) * Math.min(1, dt * 14); if (Math.abs(want - p.y) < 0.005) p.y = want; }   // lên / xuống bậc thang mượt
    H.book.rotation.y += dt * 0.6; H.book.position.y = 2.4 + Math.sin(t * 1.6) * 0.15;
    H.beam.material.map.offset.y -= dt * 0.15;
    H.letters.forEach(sp => { const u = sp.userData, a = u.a + t * 0.35; sp.position.set(H.cx + Math.cos(a) * u.r, u.y + Math.sin(t + u.a) * 0.2, H.cz + Math.sin(a) * u.r); });
  }
  function slotOf(name) { const q = H && H.slots.find(q => q.o.name === name); return q ? { x: q.x, z: q.z, y: H.GY + 2.6 } : null; }   // vị trí tượng (dấu ❗ nhiệm vụ)
  return { furnish, refresh, tick, list, slotOf };
})();
INTERIORS["scholarhall"] = { furnish: SCHOLAR_HALL.furnish, customWalls: true };
