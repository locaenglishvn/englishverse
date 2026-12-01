/* EnglishVerse – GÓC TRƯNG BÀY DANH NHÂN trong "Nhà Của Tôi" (01/12). Gọi từ index.html: HOME_GALLERY.build (1 lần, trong furnishHome) + HOME_GALLERY.refresh(P) (cuối homeRefresh).
   Phòng nhà riêng nới thành 34 × 26 m (places.js, size). 36 BỤC danh nhân chia 4 chương, nhìn từ cửa vào:
     Chapter I (11 người) dọc tường TRÁI · Chapter II (8) dọc tường PHẢI · Chapter III (8) tường trước bên trái cửa · Chapter IV (9) tường trước bên phải cửa.
   Mỗi bục luôn có (tĩnh, gộp khối): đế + bảng tên (ô trong 1 ảnh atlas: ❔ nếu chưa xong). Danh nhân đã xong nhiệm vụ (save.quests.done) → TƯỢNG BÁN THÂN vàng
   (6 kiểu tóc / mũ / râu theo thứ tự) + bảng tên có biểu tượng chiêu SKILLS[q.skill].icon + khung treo tường "Trang Ghi Chép" (Note page).
   Quà danh nhân (ITEMS g_* trong túi / rương / đang mặc) bày trong 2 TỦ KÍNH cạnh tường sau (mỗi tủ 3 tầng × 5 ô): 1 ảnh atlas ghép khối; món hiếm (epic+/★) có ánh vàng nhấp nháy nhẹ (TICKS).
   BỤC SÁCH "📘 Knowledge Book" bên trái: lại gần → nút gọi KBOOK.open() (parts/ui/kbook.js).
   Chỉ ĐỌC save (quests.done, items, chest, equip). Vật động nằm trong P.dyn (homeRefresh xoá mỗi lần vẽ lại, nên mọi thứ ở đây dựng lại gọn); phần tĩnh (bục, tủ, bục sách) gộp khối. Lần vẽ thêm ≈ 20. */
const HOME_GALLERY = (function () {
  const COLS = 4, CELL_W = 256, CELL_H = 128, GCOLS = 6, GCELL = 128, GOLD = 0xd8a62d;
  const S = { P: null, slots: [], cases: [], atlas: null, gatlas: null, glowMat: null, geo: {}, mats: {} };
  const ROMAN = ["I", "II", "III", "IV"];
  function order() {   // [{ id, q, ch, ci (số thứ tự trong chương) }] theo chương rồi theo thứ tự trong QUESTS
    const out = [], cnt = [0, 0, 0, 0, 0];
    Object.keys(QUESTS).forEach(id => { const q = QUESTS[id], c = Math.min(4, Math.max(1, q.ch || 1)); out.push({ id, q, ch: c, ci: cnt[c]++ }); });
    return out.sort((a, b) => a.ch - b.ch || a.ci - b.ci);
  }
  function layout(cx, cz, W, D) {   // vị trí từng bục: (x, z, ry) – ry = hướng nhìn của bục (quay vào phòng)
    const ord = order(), n = [0, 0, 0, 0, 0]; ord.forEach(o => n[o.ch]++);
    return ord.map(o => { let x, z, ry;
      if (o.ch === 1) { x = cx - W / 2 + 1.4; z = cz + (o.ci - (n[1] - 1) / 2) * 1.55; ry = Math.PI / 2; }
      else if (o.ch === 2) { x = cx + W / 2 - 1.4; z = cz + (o.ci - (n[2] - 1) / 2) * 1.8; ry = -Math.PI / 2; }
      else if (o.ch === 3) { x = cx - W / 2 + 2.6 + o.ci * 1.5; z = cz + D / 2 - 1.4; ry = Math.PI; }
      else { x = cx + 4.2 + o.ci * 1.45; z = cz + D / 2 - 1.4; ry = Math.PI; }
      return Object.assign(o, { x, z, ry, idx: 0 }); }).map((o, i) => (o.idx = i, o));
  }
  const have = k => !!(save.items && save.items[k]) || !!(save.chest && save.chest[k]) || (save.equip && Object.values(save.equip).indexOf(k) >= 0);
  const doneQ = id => !!(save.quests && save.quests.done && save.quests.done[id]);

  /* ---------- phần TĨNH (gọi 1 lần trong furnishHome): bục + bảng tên (atlas), tủ kính, bục sách ---------- */
  function build(P, g, cx, cz, W, D) {
    const R = P.room, sol = (x, z, hw, hd) => R.solids.push({ x, z, hw, hd });
    S.P = P; S.slots = layout(cx, cz, W, D); S.cx = cx; S.cz = cz; S.W = W; S.D = D;
    const cv = document.createElement("canvas"); cv.width = COLS * CELL_W; cv.height = Math.ceil(36 / COLS) * CELL_H; S.atlas = { cv, tex: new THREE.CanvasTexture(cv), sig: "" }; S.atlas.tex.anisotropy = 4;
    const quads = [], pos = [], uv = [], idx = [];
    const rows = Math.ceil(36 / COLS);
    S.slots.forEach((s, i) => {
      const f = [Math.sin(s.ry), Math.cos(s.ry)], r = [Math.cos(s.ry), -Math.sin(s.ry)];
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.95, 0.56), new THREE.MeshLambertMaterial({ color: 0xf3ead7 })); ped.material = S.mats.ped || (S.mats.ped = ped.material);
      ped.position.set(s.x, 0.475, s.z); ped.rotation.y = s.ry; g.add(ped);
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.07, 0.62), S.mats.gold || (S.mats.gold = new THREE.MeshLambertMaterial({ color: GOLD, emissive: 0x3a2a00 }))); band.position.set(s.x, 0.97, s.z); band.rotation.y = s.ry; g.add(band);
      const sw = Math.abs(Math.sin(s.ry)) > 0.7; sol(s.x, s.z, sw ? 0.32 : 0.42, sw ? 0.42 : 0.32);
      // quad bảng tên trên mặt trước bục
      const pw = 0.66, ph = 0.33, c = [s.x + f[0] * 0.285, 0.52, s.z + f[1] * 0.285], base = pos.length / 3;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => pos.push(c[0] + r[0] * a * pw / 2, c[1] + b * ph / 2, c[2] + r[1] * a * pw / 2));
      const col = i % COLS, row = Math.floor(i / COLS), u0 = col / COLS, u1 = (col + 1) / COLS, v1 = 1 - row / rows, v0 = 1 - (row + 1) / rows; uv.push(u0, v0, u1, v0, u1, v1, u0, v1); idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    });
    const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); pg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); pg.setIndex(idx); pg.computeVertexNormals();
    const pm = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ map: S.atlas.tex })); pm.userData.flat = true; g.add(pm);
    // thảm đỏ chạy dưới mỗi hàng bục
    const rug = (x, z, w, d) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ color: 0x7a2f2f })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.012, z); m.userData.flat = true; g.add(m);
      const e = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.16 * (w < d ? 1 : 0) , d - 0.16 * (w < d ? 0 : 1)), new THREE.MeshLambertMaterial({ color: 0xc9a227, transparent: true, opacity: 0.0 })); };
    rug(cx - W / 2 + 2.2, cz, 2.0, 18.2); rug(cx + W / 2 - 2.2, cz, 2.0, 15.6); rug(cx - W / 2 + 9.4, cz + D / 2 - 2.2, 14.2, 2.0); rug(cx + 10.0, cz + D / 2 - 2.2, 13.6, 2.0);
    { const rn = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 15), new THREE.MeshLambertMaterial({ color: 0x2f4a7a })); rn.rotation.x = -Math.PI / 2; rn.position.set(cx, 0.011, cz + 3); rn.userData.flat = true; g.add(rn);   // thảm xanh từ cửa vào giữa nhà
      [-1.6, 1.6].forEach(dx => { const e = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 15), new THREE.MeshLambertMaterial({ color: 0xc9a227 })); e.rotation.x = -Math.PI / 2; e.position.set(cx + dx, 0.013, cz + 3); e.userData.flat = true; g.add(e); }); }
    // 2 TỦ KÍNH quà (sát tường sau): gỗ + 3 kệ kính
    [-11, 11].forEach((dx, ci) => { const x = cx + dx, z = cz - D / 2 + 0.55, wood = S.mats.wood || (S.mats.wood = new THREE.MeshLambertMaterial({ color: 0x8d5a2b })), glass = S.mats.glass || (S.mats.glass = new THREE.MeshLambertMaterial({ color: 0xcdeef7, transparent: true, opacity: 0.22, depthWrite: false }));
      const bx = (w, h, d, m, X, Y, Z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(X, Y, Z); g.add(b); return b; };
      bx(5.8, 0.55, 0.9, wood, x, 0.275, z); bx(5.8, 0.1, 0.9, wood, x, 2.45, z); [-2.85, 2.85].forEach(o => bx(0.1, 2.5, 0.9, wood, x + o, 1.25, z)); bx(5.6, 2.0, 0.04, glass, x, 1.5, z + 0.44);
      [0.62, 1.22, 1.82].forEach(y => bx(5.6, 0.04, 0.8, glass, x, y, z)); bx(5.6, 2.0, 0.04, new THREE.MeshLambertMaterial({ color: 0xfff1d0 }), x, 1.5, z - 0.4);
      sol(x, z, 2.95, 0.5); S.cases.push({ x, z });
      const pl = textPlate(ci ? "GIFTS · Quà tặng" : "GIFTS · Quà tặng", 2.4, 0.38, "#6c4a2f", "#ffe9a8"); pl.position.set(x, 2.8, cz - D / 2 + 0.05); g.add(pl); });
    // BỤC SÁCH Knowledge Book (bên trái)
    { const px = cx - 10.5, pz = cz + 2.5, wood = S.mats.wood;
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.0, 0.6), wood); base.position.set(px, 0.5, pz); g.add(base);
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 0.7), new THREE.MeshLambertMaterial({ color: 0x5c3a1c })); top.position.set(px, 1.12, pz); top.rotation.x = -0.25; g.add(top);
      const bk = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.1, 0.5), new THREE.MeshLambertMaterial({ color: 0x1c4fa8, emissive: 0x0a2050 })); bk.position.set(px, 1.2, pz); bk.rotation.x = -0.25; g.add(bk);
      const pg2 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.44), new THREE.MeshLambertMaterial({ color: 0xfff6dc })); pg2.position.set(px, 1.26, pz); pg2.rotation.x = -0.25; g.add(pg2);
      const tp = textPlate("📘 Knowledge Book", 1.6, 0.32, "#1c3d7a", "#ffe9a8"); tp.position.set(px, 1.95, pz); g.add(tp); sol(px, pz, 0.55, 0.4); S.book = { x: px, z: pz }; }
    // atlas ảnh quà (6 cột × 5 hàng = 30 ô) + vật liệu ánh vàng
    const gcv = document.createElement("canvas"); gcv.width = GCOLS * GCELL; gcv.height = 5 * GCELL; S.gatlas = { cv: gcv, tex: new THREE.CanvasTexture(gcv) };
    const gl = document.createElement("canvas"); gl.width = gl.height = 64; { const x = gl.getContext("2d"), gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, "rgba(255,230,120,.95)"); gr.addColorStop(0.5, "rgba(255,200,60,.35)"); gr.addColorStop(1, "rgba(255,200,60,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); }
    S.glowMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gl), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const nc = document.createElement("canvas"); nc.width = 128; nc.height = 160; { const x = nc.getContext("2d"); x.fillStyle = "#fff9e6"; x.fillRect(0, 0, 128, 160); x.strokeStyle = "#c9a227"; x.lineWidth = 6; x.strokeRect(3, 3, 122, 154); x.fillStyle = "#e9dfc2"; for (let i = 0; i < 9; i++) x.fillRect(16, 38 + i * 11, 96 - (i % 3) * 18, 3); x.fillStyle = "#c92a2a"; x.font = "bold 20px Georgia"; x.textAlign = "center"; x.fillText("Note page", 64, 24); }
    S.noteMat = new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(nc), emissive: 0x333022 });
  }

  /* ---------- vẽ lại ảnh atlas bảng tên (chỉ khi có thay đổi) ---------- */
  function drawAtlas() {
    const A = S.atlas, sig = S.slots.map(s => doneQ(s.id) ? 1 : 0).join(""); if (A.sig === sig) return; A.sig = sig; const x = A.cv.getContext("2d");
    x.textBaseline = "middle"; x.textAlign = "center";
    S.slots.forEach((s, i) => { const X = (i % COLS) * CELL_W, Y = Math.floor(i / COLS) * CELL_H, done = doneQ(s.id);
      x.fillStyle = done ? "#fff3cf" : "#d6d0c2"; x.fillRect(X, Y, CELL_W, CELL_H); x.strokeStyle = done ? "#c9a227" : "#a39d8d"; x.lineWidth = 6; x.strokeRect(X + 3, Y + 3, CELL_W - 6, CELL_H - 6);
      if (done) { const sk = (typeof SKILLS !== "undefined" && SKILLS[s.q.skill]) || {}; x.font = "54px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',system-ui"; x.fillStyle = "#000"; x.fillText(sk.icon || "⭐", X + 46, Y + CELL_H / 2 + 3);
        let fs = 30; x.fillStyle = "#5a3a10"; do { x.font = "bold " + fs + "px system-ui, sans-serif"; fs -= 2; } while (x.measureText(s.q.show).width > CELL_W - 100 && fs > 12); x.textAlign = "left"; x.fillText(s.q.show, X + 84, Y + CELL_H / 2); x.textAlign = "center"; }
      else { x.font = "54px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',system-ui"; x.fillStyle = "#000"; x.globalAlpha = 0.55; x.fillText("❔", X + 56, Y + CELL_H / 2 + 3); x.globalAlpha = 1; x.font = "bold 30px system-ui"; x.fillStyle = "#8a8472"; x.fillText("Chapter " + ROMAN[s.ch - 1], X + 170, Y + CELL_H / 2); } });
    A.tex.needsUpdate = true;
  }
  function gift(arr) {   // danh sách quà đã có, hiếm trước
    const rank = { legendary: 5, epic: 4, rare: 3, uncommon: 2, common: 1 };
    return Object.keys(ITEMS).filter(k => /^g_/.test(k) && have(k)).sort((a, b) => (rank[ITEMS[b].rarity] || 0) - (rank[ITEMS[a].rarity] || 0) || ITEMS[a].name.localeCompare(ITEMS[b].name)).slice(0, 30);
  }
  function inst(dyn, geo, mat, list) {   // InstancedMesh từ danh sách ma trận [x,y,z,ry,sx,sy,sz]
    if (!list.length) return null; const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D();
    list.forEach((a, i) => { o.position.set(a[0], a[1], a[2]); o.rotation.set(a[7] || 0, a[3] || 0, 0); o.scale.set(a[4] || 1, a[5] || 1, a[6] || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.userData.flag = true; dyn.add(m); return m;
  }

  /* ---------- phần ĐỘNG (gọi cuối homeRefresh): tượng vàng, khung Note page, quà, nhãn chương, nút Knowledge Book ---------- */
  function refresh(P) {
    if (!S.P || S.P !== P || !P.dyn) return; const dyn = P.dyn, R = P.room;
    drawAtlas();
    const G = S.geo, gold = S.mats.gold;
    G.sh || (G.sh = new THREE.SphereGeometry(0.3, 12, 8)); G.neck || (G.neck = new THREE.CylinderGeometry(0.075, 0.09, 0.14, 8)); G.head || (G.head = new THREE.SphereGeometry(0.17, 12, 10));
    G.dome || (G.dome = new THREE.SphereGeometry(0.185, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2)); G.bun || (G.bun = new THREE.SphereGeometry(0.075, 8, 6)); G.hat || (G.hat = new THREE.ConeGeometry(0.2, 0.22, 10)); G.beard || (G.beard = new THREE.ConeGeometry(0.11, 0.2, 8));
    G.frame || (G.frame = new THREE.BoxGeometry(0.56, 0.72, 0.05)); G.paper || (G.paper = new THREE.PlaneGeometry(0.44, 0.58));
    const L = { sh: [], neck: [], head: [], dome: [], bun: [], hat: [], beard: [], frame: [], paper: [] }, perC = [0, 0, 0, 0, 0], doneC = [0, 0, 0, 0, 0];
    S.slots.forEach(s => { perC[s.ch]++; if (!doneQ(s.id)) return; doneC[s.ch]++;
      const f = [Math.sin(s.ry), Math.cos(s.ry)], x = s.x, z = s.z, y0 = 1.0, v = s.idx % 6;
      L.sh.push([x, y0 + 0.17, z, s.ry, 1, 0.58, 0.72]); L.neck.push([x, y0 + 0.37, z, 0]); L.head.push([x, y0 + 0.56, z, 0, 1, 1.12, 1]);
      if (v === 0 || v === 1 || v === 3 || v === 5) L.dome.push([x, y0 + 0.58, z, 0, 1, 1, 1]);
      if (v === 1) L.bun.push([x - f[0] * 0.12, y0 + 0.78, z - f[1] * 0.12, 0]);
      if (v === 2) L.hat.push([x, y0 + 0.8, z, 0]);
      if (v === 3 || v === 5) L.beard.push([x + f[0] * 0.07, y0 + 0.4, z + f[1] * 0.07, 0, 1, 1, 1, Math.PI]);
      const wx = x - f[0] * 1.27, wz = z - f[1] * 1.27;   // khung Note page treo tường phía trên bục
      L.frame.push([wx, 2.15, wz, s.ry]); L.paper.push([wx + f[0] * 0.04, 2.15, wz + f[1] * 0.04, s.ry]); });
    const m = gold;
    inst(dyn, G.sh, m, L.sh); inst(dyn, G.neck, m, L.neck); inst(dyn, G.head, m, L.head); inst(dyn, G.dome, m, L.dome); inst(dyn, G.bun, m, L.bun); inst(dyn, G.hat, m, L.hat); inst(dyn, G.beard, m, L.beard);
    S.mats.frame || (S.mats.frame = new THREE.MeshLambertMaterial({ color: 0x8d5a2b })); inst(dyn, G.frame, S.mats.frame, L.frame); inst(dyn, G.paper, S.noteMat, L.paper);
    // nhãn chương (4 bảng trên tường, kèm tiến độ)
    [1, 2, 3, 4].forEach(c => { const sl = S.slots.filter(s => s.ch === c), mid = sl[(sl.length - 1) >> 1], a = sl[0], b = sl[sl.length - 1], f = [Math.sin(mid.ry), Math.cos(mid.ry)];
      const pl = textPlate("CHAPTER " + ROMAN[c - 1] + " · " + doneC[c] + "/" + perC[c], 2.6, 0.42, "#6c4a2f", "#ffe9a8"); pl.position.set((a.x + b.x) / 2 - f[0] * 1.28, 3.15, (a.z + b.z) / 2 - f[1] * 1.28); pl.rotation.y = mid.ry; dyn.add(pl); });
    // quà trong tủ kính (atlas ghép khối) + ánh vàng cho món hiếm
    const gl = gift(), gc = S.gatlas.cv.getContext("2d"), pos = [], uv = [], idx = [], gpos = [], guv = [], gidx = [];
    gc.clearRect(0, 0, S.gatlas.cv.width, S.gatlas.cv.height); gc.textAlign = "center"; gc.textBaseline = "middle";
    gl.forEach((k, i) => { const it = ITEMS[k], X = (i % GCOLS) * GCELL, Y = Math.floor(i / GCOLS) * GCELL, ci = Math.floor(i / 15), j = i % 15, row = Math.floor(j / 5), col = j % 5, rare = /epic|legend/.test(it.rarity || "") || /^★/.test(it.name);
      gc.font = "64px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',system-ui"; gc.fillStyle = "#000"; gc.fillText(it.icon, X + 64, Y + 46); let fs = 15; gc.fillStyle = "#fff6dc"; do { gc.font = "bold " + fs + "px system-ui, sans-serif"; fs--; } while (gc.measureText(it.name).width > 122 && fs > 8); gc.lineWidth = 3; gc.strokeStyle = "rgba(60,35,10,.85)"; gc.strokeText(it.name, X + 64, Y + 108); gc.fillText(it.name, X + 64, Y + 108);
      const cs = S.cases[ci] || S.cases[0], cxx = cs.x + (col - 2) * 1.08, yy = 0.7 + row * 0.6, zz = cs.z + 0.35, w = 0.62, h = 0.62, base = pos.length / 3;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => pos.push(cxx + a * w / 2, yy + 0.31 + b * h / 2, zz)); const c0 = (i % GCOLS) / GCOLS, c1 = c0 + 1 / GCOLS, r1 = 1 - Math.floor(i / GCOLS) / 5, r0 = r1 - 1 / 5; uv.push(c0, r0, c1, r0, c1, r1, c0, r1); idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      if (rare) { const gb = gpos.length / 3, gw = 0.95; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => gpos.push(cxx + a * gw / 2, yy + 0.4 + b * gw / 2, zz - 0.01)); guv.push(0, 0, 1, 0, 1, 1, 0, 1); gidx.push(gb, gb + 1, gb + 2, gb, gb + 2, gb + 3); } });
    S.gatlas.tex.needsUpdate = true;
    if (pos.length) { const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); const me = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: S.gatlas.tex, transparent: true, alphaTest: 0.05 })); me.userData.flag = true; dyn.add(me); }
    if (gpos.length) { const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(gpos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(guv, 2)); geo.setIndex(gidx); const me = new THREE.Mesh(geo, S.glowMat); me.userData.flag = true; me.renderOrder = 2; dyn.add(me); }
    // nút hành động: Knowledge Book (không trùng khi vẽ lại)
    R.spots = (R.spots || []).filter(o => !o.hg);
    if (S.book) R.spots.push({ x: S.book.x + 1.5, z: S.book.z, hg: true, label: "📘 Knowledge Book", fn: () => { if (typeof KBOOK !== "undefined" && KBOOK.open) KBOOK.open(); else flash("📘 Coming soon / Sắp có"); } });
  }
  if (typeof TICKS !== "undefined") TICKS.push((dt, t) => { if (S.glowMat) S.glowMat.opacity = 0.55 + 0.35 * Math.sin(t * 2.6); });
  return { build, refresh };
})();
