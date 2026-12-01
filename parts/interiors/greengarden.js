/* EnglishVerse – nội thất GREEN GARDEN (layout: "greengardenhall", 80 × 80 m, ngoài trời trong nhà, 01/12). Mỗi nơi 1 file (xem docs/TEAM.md).
   Khu vườn lớn học từ vựng trái cây – rau củ – hoa – bộ phận cây – dụng cụ (59 món, VOCAB.greengarden). bright: true, customWalls: tự dựng
   tường rào cây xanh + nền trời (xi lanh vẽ đồi / mây) + nền cỏ. Toạ độ rx/rz tính từ giữa vườn, cửa (cổng vòm trong) ở rz +40.
     LỐI VÀO (rz 40 → 16): lối đá, bảng chỉ đường, cổng vòm ra, đèn lồng.   SUỐI (rz 9…15): suối + ao sen, CẦU GỖ ở rx 0 (lối duy nhất sang phía bắc).
     QUẢNG TRƯỜNG (0, -4): đài phun nước, ghế, chậu hoa; 4 lối: tây → VƯỜN CÂY ĂN QUẢ, đông → LUỐNG RAU CỦ, bắc → PHÒNG THỰC VẬT.
     fruit  (tây-bắc, rx -33…-15, rz -34…-2, 5 hàng × 3 cột): cây táo, cam, xoài, dừa, chuối, đu đủ, vải, đào, anh đào, chanh, thanh long, giàn nho, dâu, dưa hấu, dứa.
     veg    (đông-bắc, rx 14…33, rz -34…-2): ngô, đậu, dưa leo, cà chua, cà tím, ớt, bông cải, bắp cải, xà lách, bí ngô, khoai, hành, cà rốt, tỏi (+ cỏ khô).
     plant  (giữa-bắc, rx -7…7, rz -37…-13): bảng vẽ CÂY CẮT LỚP ở tường bắc, 8 bệ trưng bày (rễ, thân, lá, hạt, nụ, cánh hoa, gai, cành), gốc cây + vỏ cây, giàn dây leo.
     flower (tây-nam, rx -34…-7, rz 24…32, 2 hàng × 5 cột): hướng dương, tre, xương rồng, dương xỉ, cỏ, hồng, tulip, lan, cúc, nấm.
     tools  (đông-nam, rx 8…26, rz 25…33 + tổ ong + nhà kho + cối xay gió): cào, xe cút kít, bù nhìn, ủ phân, vòi nước, xẻng, xô, giỏ, tổ ong.
   Mỗi món từ vựng = 1 mô hình khối + cột biển tròn (đĩa màu + ❓) đặt trước mô hình; chỗ đứng cách ~3,5 m. Anchors tự khớp thứ tự VOCAB.greengarden theo từ.
   Vật chuyển động (bướm, ong, cối xay gió, tia nước đài phun) nằm trong P.dyn, flag = true; nước suối chảy bằng cách trượt hoạ tiết (TICKS). Mọi vật khác là khối tĩnh (gộp khối). */
const GREEN_GARDEN = (function () {
  let A = null;
  function furnish(P, g, cx, cz, W, D) {
    const S = P.room.solids, HW = W / 2, HD = D / 2, WOOD = 0xb08968, DWOOD = 0x7f5539, GREEN = 0x2f9e44, LG = 0x69db7c, DG = 0x2b8a3e, SOIL = 0x6b4a2f, STONE = 0xcfc8b8;
    // ---- hình khối dùng chung (co dãn bằng scale → ít bộ nhớ) ----
    const gSph = {}, gCyl = {}, gCone = {}, gBox = new THREE.BoxGeometry(1, 1, 1);
    const sphG = s => gSph[s] || (gSph[s] = new THREE.SphereGeometry(1, s, Math.max(4, s - 2)));
    const cylG = (a, b, s) => { const k = a + "|" + b + "|" + s; return gCyl[k] || (gCyl[k] = new THREE.CylinderGeometry(a, b, 1, s)); };
    const coneG = s => gCone[s] || (gCone[s] = new THREE.ConeGeometry(1, 1, s));
    const put = (geo, c, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(geo, typeof c === "number" ? mat(c) : c); m.position.set(cx + x, y, cz + z); m.scale.set(sx, sy, sz); g.add(m); return m; };
    const B = (w, h, d, c, x, y, z) => put(gBox, c, x, y, z, w, h, d);
    const Cy = (rt, rb, h, c, x, y, z, seg) => put(cylG(rt, rb, seg || 8), c, x, y, z, 1, h, 1);
    const Sp = (r, c, x, y, z, sy, seg, sx, sz) => put(sphG(seg || 7), c, x, y, z, r * (sx || 1), r * (sy || 1), r * (sz || sx || 1));
    const Co = (r, h, c, x, y, z, seg) => put(coneG(seg || 8), c, x, y, z, r, h, r);
    const sol = (x, z, hw, hd) => S.push({ x: cx + x, z: cz + z, hw, hd });
    const flatM = (geo, m, x, z, y, sx, sz) => { const o = new THREE.Mesh(geo, m); o.rotation.x = -Math.PI / 2; o.position.set(cx + x, y, cz + z); o.scale.set(sx || 1, sz || 1, 1); o.userData.flat = true; g.add(o); return o; };
    const circG = new THREE.CircleGeometry(1, 36);
    const disc = (r, c, x, z, y, sz) => flatM(circG, mat(c), x, z, y, r, sz ? r * sz : r);
    const tile = (t, w, h, ppm) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
    const frond = (x, y, z, a, len, wid, tilt, c, th) => { const m = B(len, th || 0.05, wid, c, x + Math.cos(a) * len / 2 * Math.cos(tilt), y + Math.sin(tilt) * len / 2, z + Math.sin(a) * len / 2 * Math.cos(tilt)); m.rotation.set(0, -a, tilt); return m; };   // lá dài toả theo hướng a, tilt âm = rũ xuống
    const tilt = (m, rx, ry, rz) => { m.rotation.set(rx || 0, ry || 0, rz || 0); return m; };
    const pathPlane = (w, d, x, z, y) => { const geo = new THREE.PlaneGeometry(w, d), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 2, uv.getY(i) * d / 2); return flatM(geo, stoneM, x, z, y || 0.035); };

    // ---- chất liệu có hoạ tiết ----
    const grassT = tile(skin(8, 8, 14, (x, w, h) => { x.fillStyle = "#86c874"; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { x.fillStyle = ["#79bd68", "#94d482", "#6fb35f", "#9ddc8a"][i % 4]; const px = (i * 0.618 * w * 9) % w, py = (i * 0.382 * h * 13) % h; x.fillRect(px, py, 0.05, 0.22); x.fillRect(px + 0.12, py + 0.05, 0.05, 0.16); }
      for (let i = 0; i < 20; i++) { x.fillStyle = ["#ffffff", "#ffe066", "#ffa8cc"][i % 3]; x.beginPath(); x.arc((i * 0.7 * w * 5) % w, (i * 0.31 * h * 7) % h, 0.05, 0, 7); x.fill(); } }));
    grassT.repeat.set(W / 8, D / 8);
    g.children[0].material = new THREE.MeshLambertMaterial({ map: grassT, emissive: 0x1f3a1c });
    const stoneM = new THREE.MeshLambertMaterial({ map: tile(skin(2, 2, 28, (x, w, h) => { x.fillStyle = "#d8cfbd"; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? "#cfc5b0" : "#e2dac8"; x.fillRect(i * 0.5 + 0.02, j * 0.5 + 0.02, 0.46, 0.46); }
      x.strokeStyle = "#b5ab98"; x.lineWidth = 0.025; x.strokeRect(0, 0, w, h); x.beginPath(); x.moveTo(1, 0); x.lineTo(1, h); x.moveTo(0, 1); x.lineTo(w, 1); x.stroke(); })), emissive: 0x2a2822 });
    const waterT = tile(skin(4, 4, 24, (x, w, h) => { x.fillStyle = "#58b4f0"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 0.05;
      for (let k = 0; k < 6; k++) { x.beginPath(); for (let i = 0; i <= 16; i++) { const px = i * w / 16, py = (k + 0.5) * h / 6 + Math.sin(i * 1.57 + k) * 0.12; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); } }));
    const waterM = new THREE.MeshLambertMaterial({ map: waterT, emissive: 0x16466a });
    const hedgeT = tile(skin(4, 3, 30, (x, w, h) => { x.fillStyle = "#2f9e44"; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 240; i++) { x.fillStyle = ["#2b8a3e", "#51cf66", "#37b24d", "#69db7c", "#248a3d"][i % 5]; x.beginPath(); x.arc((i * 0.61803 * w * 11) % w, (i * 0.3819 * h * 7) % h, 0.08 + (i % 4) * 0.05, 0, 7); x.fill(); }
      for (let i = 0; i < 26; i++) { x.fillStyle = ["#ff6b6b", "#ffd43b", "#f783ac", "#ffffff", "#b197fc"][i % 5]; x.beginPath(); x.arc((i * 0.7 * w * 5) % w, 0.2 + (i * 0.37 * h * 3) % (h - 0.4), 0.09, 0, 7); x.fill(); } }));
    const hedgeM = new THREE.MeshLambertMaterial({ map: hedgeT, emissive: 0x143d1c });
    const plankT = tile(skin(1, 1, 28, (x, w, h) => { x.fillStyle = "#b98f64"; x.fillRect(0, 0, w, h); x.strokeStyle = "#8a6743"; x.lineWidth = 0.03; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(0, i * 0.25); x.lineTo(w, i * 0.25); x.stroke(); } }));
    const plankM = new THREE.MeshLambertMaterial({ map: plankT });

    // ---- NỀN: đĩa cỏ rộng quanh + nền trời vẽ đồi / mây (xi lanh bao quanh) ----
    { const gd = new THREE.Mesh(new THREE.CircleGeometry(66, 40), mat(0x7cc46a)); gd.rotation.x = -Math.PI / 2; gd.position.set(cx, -0.03, cz); gd.userData.flat = true; g.add(gd);
      const bt = tile(skin(94.2, 44, 7, (x, w, h) => { const sk = x.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, "#cfe8ff"); sk.addColorStop(0.55, "#bfe0ff"); sk.addColorStop(0.8, "#e3f4ff"); sk.addColorStop(1, "#eafaf0"); x.fillStyle = sk; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 9; i++) { x.fillStyle = "rgba(255,255,255,.85)"; const cx0 = i * w / 9 + 3, cy = 8 + (i * 5 % 9); x.beginPath(); x.ellipse(cx0, cy, 5, 1.4, 0, 0, 7); x.ellipse(cx0 + 3, cy + 0.6, 3.5, 1.1, 0, 0, 7); x.ellipse(cx0 - 3, cy + 0.7, 3, 1, 0, 0, 7); x.fill(); }
        [["#b9e3a8", 11, 0, 5], ["#a0d68f", 8, 1.3, 7], ["#86c874", 6, 2.1, 9]].forEach(([c, amp, ph, cyc]) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 120; i++) { const px = i * w / 120; x.lineTo(px, h - 10 - amp * 0.5 - Math.sin(px / w * Math.PI * 2 * cyc + ph) * amp * 0.45 - Math.sin(px / w * Math.PI * 2 * cyc * 2 + ph) * amp * 0.12); } x.lineTo(w, h); x.fill(); });
        for (let i = 0; i < 46; i++) { const px = (i * 2.05 + (i * 7 % 3) * 0.3) % w, ty = h - 7 + (i % 5) * 1.1; x.fillStyle = "#5e8c4c"; x.fillRect(px - 0.12, ty, 0.24, 1.4); x.fillStyle = i % 2 ? "#3f9a55" : "#4cae5f"; x.beginPath(); x.arc(px, ty - 0.2, 1 + (i % 3) * 0.3, 0, 7); x.fill(); } }));
      bt.repeat.set(4, 1);
      const bd = new THREE.Mesh(new THREE.CylinderGeometry(60, 60, 44, 48, 1, true), new THREE.MeshBasicMaterial({ map: bt, side: THREE.BackSide, fog: false })); bd.position.set(cx, 21, cz); bd.userData.flat = true; g.add(bd); }

    // ---- TƯỜNG RÀO CÂY XANH bao quanh (cổng ra ở giữa tường nam) ----
    const hedge = (len, x, z, ry) => { const geo = new THREE.BoxGeometry(len, 3.2, 1.6), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len / 4);
      const m = new THREE.Mesh(geo, hedgeM); m.position.set(cx + x, 1.6, cz + z); m.rotation.y = ry || 0; g.add(m);
      for (let i = 0; i < len / 1.3; i++) { const b = new THREE.Mesh(sphG(7), mat(i % 2 ? GREEN : DG)); b.scale.set(0.85, 0.55, 0.85); const o = -len / 2 + 0.65 + i * 1.3; b.position.set(cx + x + (ry ? 0 : o), 3.25, cz + z + (ry ? o : 0)); g.add(b); } };
    hedge(W, 0, -HD + 0.8, 0); hedge(D, -HW + 0.8, 0, Math.PI / 2); hedge(D, HW - 0.8, 0, Math.PI / 2); hedge(W / 2 - 3, -(W / 4 + 1.5), HD - 0.8, 0); hedge(W / 2 - 3, (W / 4 + 1.5), HD - 0.8, 0);
    sol(0, -HD + 0.8, HW, 0.9); sol(-HW + 0.8, 0, 0.9, HD); sol(HW - 0.8, 0, 0.9, HD); sol(-(W / 4 + 1.5), HD - 0.8, W / 4 - 1.5, 0.9); sol(W / 4 + 1.5, HD - 0.8, W / 4 - 1.5, 0.9);
    // cổng vòm ra (nhìn từ trong): 2 trụ + vòng cung phủ dây leo + biển
    [-3.2, 3.2].forEach(x => { B(0.55, 3.6, 0.55, DWOOD, x, 1.8, HD - 0.8); sol(x, HD - 0.8, 0.3, 0.3); });
    { const a = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.26, 7, 26, Math.PI), mat(DWOOD)); a.position.set(cx, 3.6, cz + HD - 0.8); g.add(a);
      for (let i = 0; i <= 24; i++) { const an = Math.PI * i / 24; Sp(0.22, i % 2 ? GREEN : LG, Math.cos(an) * 3.2, 3.6 + Math.sin(an) * 3.2, HD - 1.1, 0.85); if (i % 3 === 1) Sp(0.13, [0xff6b6b, 0xffd43b, 0xf783ac, 0xffffff][i % 4], Math.cos(an) * 3.2, 3.6 + Math.sin(an) * 3.2 + 0.2, HD - 1.3); }
      const ex = textPlate("EXIT · LỐI RA", 3.4, 0.7, "#2f9e44", "#fff8dc"); ex.position.set(cx, 7.2, cz + HD - 1.0); ex.rotation.y = Math.PI; g.add(ex); }
    // đèn lồng: lối vào + quanh quảng trường + dọc lối chính
    const lamp = (x, z) => { Cy(0.07, 0.09, 2.6, DWOOD, x, 1.3, z); Sp(0.3, 0xffe066, x, 2.8, z); B(0.5, 0.08, 0.5, DWOOD, x, 3.15, z); sol(x, z, 0.15, 0.15); };
    [[-3.4, 36], [3.4, 36], [-3.4, 28], [3.4, 28], [-3.4, 19], [3.4, 19], [-4.2, 5], [4.2, 5], [-8.5, -11], [8.5, -11], [-8.5, 3.2], [8.5, 3.2]].forEach(([x, z]) => lamp(x, z));

    // ---- LỐI ĐÁ: vào cổng → cầu → quảng trường → 3 ngả ----
    pathPlane(4, 24.5, 0, 27.75); pathPlane(4, 5.6, 0, 5.8); pathPlane(3, 25, 0, -23.5);
    pathPlane(31, 2.6, -22.5, -6); pathPlane(31, 2.6, 22.5, -6); pathPlane(36, 2.4, -20, 20.2); pathPlane(27, 2.4, 15.5, 20.2);
    { const pz = flatM(new THREE.CircleGeometry(7, 44), stoneM, 0, -4, 0.036); const uv = pz.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) - 0.5) * 7, (uv.getY(i) - 0.5) * 7);
      const rg = new THREE.Mesh(new THREE.RingGeometry(6.6, 7.0, 44), mat(0x9c8f78)); rg.rotation.x = -Math.PI / 2; rg.position.set(cx, 0.04, cz - 4); rg.userData.flat = true; g.add(rg); }

    // ---- SUỐI + AO SEN + CẦU GỖ ----
    { const st = flatM(new THREE.PlaneGeometry(W - 1.6, 6), waterM, 0, 12, 0.06), uv = st.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (W - 1.6) / 4, uv.getY(i) * 6 / 4); }
    [8.7, 15.3].forEach(z => { B(W - 1.6, 0.28, 0.5, 0x9c968c, 0, 0.14, z); });
    { const rim = flatM(circG, mat(0xa59f94), -22, 12, 0.045, 8.8, 6.3), wat = flatM(new THREE.CircleGeometry(1, 40), waterM, -22, 12, 0.07, 8.2, 5.7); const uv = wat.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) - 0.5) * 4, (uv.getY(i) - 0.5) * 3); }
    for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 1.5 + (i * 7 % 5) * 1.1; disc(0.55 + (i % 3) * 0.12, i % 2 ? 0x37b24d : 0x51cf66, -22 + Math.cos(a) * r * 1.3, 12 + Math.sin(a) * r * 0.8, 0.09);
      if (i % 3 === 0) Sp(0.2, [0xf783ac, 0xffffff, 0xffa8cc][i % 3 === 0 ? (i / 3) % 3 : 0], -22 + Math.cos(a) * r * 1.3, 0.2, 12 + Math.sin(a) * r * 0.8, 0.7); }
    sol(-21.4, 12, 18.6, 3); sol(21.4, 12, 18.5, 3); sol(-22, 12, 7.0, 5.0);
    for (let i = 0; i < 12; i++) B(4.8, 0.1, 0.52, plankM, 0, 0.2, 8.65 + i * 0.6);   // mặt cầu ván ngang
    B(0.18, 0.2, 7.2, DWOOD, -2.2, 0.15, 12); B(0.18, 0.2, 7.2, DWOOD, 2.2, 0.15, 12);
    [-2.45, 2.45].forEach(x => { [8.6, 10.4, 12.2, 14.0, 15.4].forEach(z => B(0.16, 1.05, 0.16, DWOOD, x, 0.62, z)); B(0.1, 0.1, 7.1, WOOD, x, 1.1, 12); B(0.07, 0.07, 7.1, WOOD, x, 0.65, 12); sol(x, 12, 0.12, 3.4); });
    // tảng đá + cỏ lau bên bờ suối
    [[-36, 8], [-12.5, 7.5], [10, 8.2], [34, 8.4], [-37, 16], [12, 16], [31, 16.2]].forEach(([x, z], i) => { Sp(0.55 + (i % 3) * 0.15, 0x9c968c, x, 0.3, z, 0.65, 6); for (let k = 0; k < 4; k++) Co(0.08, 1.1 + k * 0.15, k % 2 ? LG : GREEN, x + 0.5 + k * 0.14, 0.6, z - 0.2 + (k % 2) * 0.3, 4); });

    // ---- QUẢNG TRƯỜNG: đài phun nước + ghế + chậu hoa ----
    { const fx = 0, fz = -4; Cy(3.4, 3.5, 0.7, 0xb7b0a2, fx, 0.35, fz, 24); Cy(3.0, 3.0, 0.06, 0x4dabf7, fx, 0.7, fz, 24); Cy(0.35, 0.5, 1.5, 0xc9c2b4, fx, 1.45, fz, 12); Cy(1.5, 0.7, 0.3, 0xb7b0a2, fx, 1.85, fz, 18); Cy(1.35, 1.35, 0.04, 0x4dabf7, fx, 2.02, fz, 18); Sp(0.4, 0xc9c2b4, fx, 2.45, fz, 1, 8);
      sol(fx, fz, 3.5, 3.5);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.5, px = Math.cos(a) * 5.6, pz = fz + Math.sin(a) * 5.6; Cy(0.55, 0.45, 0.5, 0xc2410c, px, 0.25, pz, 10); Sp(0.5, GREEN, px, 0.7, pz, 0.7, 7); for (let k = 0; k < 4; k++) Sp(0.14, [0xff6b6b, 0xffd43b, 0xf783ac, 0xff922b][(i + k) % 4], px + Math.cos(k * 1.6) * 0.3, 0.95, pz + Math.sin(k * 1.6) * 0.3); sol(px, pz, 0.5, 0.5); }
    }
    [[-4.6, 0.6, 0], [4.6, 0.6, 0], [-3.4, -8.8, Math.PI], [3.4, -8.8, Math.PI]].forEach(([x, z, ry]) => { B(1.8, 0.1, 0.55, WOOD, x, 0.5, z); B(1.8, 0.5, 0.08, WOOD, x, 0.85, z + (ry ? 0.25 : -0.25)); [-0.75, 0.75].forEach(dx => B(0.1, 0.5, 0.45, DWOOD, x + dx, 0.25, z)); sol(x, z, 0.95, 0.35); });

    // ---- phụ kiện: hàm làm cột biển + bảng chỉ đường ----
    const reg = {}, ZC = { fruit: 0xe03131, veg: 0xe8590c, flower: 0xae3ec9, plant: 0x2f9e44, tools: 0x8a5a2b };
    const mark = (zone, w, sx, sz, tx, tz) => {   // cột biển + đĩa màu nền ❓ trước mô hình; (tx, tz) = chỗ đứng hỏi từ
      B(0.09, 1.5, 0.09, DWOOD, sx, 0.75, sz); const d1 = Cy(0.45, 0.45, 0.05, 0xffffff, sx, 1.75, sz, 14); d1.rotation.x = Math.PI / 2; const d2 = Cy(0.38, 0.38, 0.08, ZC[zone], sx, 1.75, sz, 14); d2.rotation.x = Math.PI / 2;
      (reg[zone] = reg[zone] || {})[w] = [cx + sx, 1.78, cz + sz + 0.1, cx + tx, cz + tz]; };
    const plot = (zone, w, x, z, dz) => mark(zone, w, x, z + (dz || 2.1), x, z + (dz || 2.1) + 1.6);
    const archSign = (text, col, x, z, ry, span, top) => {   // cổng chào hai trụ + biển hai mặt
      const nx = Math.sin(ry), nz = Math.cos(ry), ax = Math.cos(ry), az = -Math.sin(ry);
      [-1, 1].forEach(s => { B(0.3, 3.4, 0.3, DWOOD, x + ax * s * span / 2, 1.7, z + az * s * span / 2); sol(x + ax * s * span / 2, z + az * s * span / 2, 0.25, 0.25); });
      [0, Math.PI].forEach(r => { const p = textPlate(text, 4.4, 0.8, col, "#fff8dc"); p.position.set(cx + x + nx * (r ? -0.14 : 0.14), top || 3.5, cz + z + nz * (r ? -0.14 : 0.14)); p.rotation.y = ry + r; g.add(p); });
      const bm = B(4.6, 0.95, 0.22, WOOD, x, top || 3.5, z); bm.rotation.y = ry; for (let i = 0; i < 7; i++) Sp(0.2, i % 2 ? LG : GREEN, x + ax * (-2.1 + i * 0.7), (top || 3.5) + 0.52, z + az * (-2.1 + i * 0.7), 0.8); };
    archSign("FRUIT ORCHARD 🍎", "#e03131", -12, -6, Math.PI / 2, 4.8); archSign("VEGETABLE GARDEN 🥕", "#e8590c", 12, -6, -Math.PI / 2, 4.8);
    archSign("FLOWERS & PLANTS 🌻", "#ae3ec9", -10, 20.2, Math.PI / 2, 3.6); archSign("GARDEN SHED 🧰", "#8a5a2b", 10, 20.2, -Math.PI / 2, 3.6);
    // bảng chỉ đường lối vào
    { B(0.14, 2.8, 0.14, DWOOD, 5.2, 1.4, 30.4); B(0.14, 2.8, 0.14, DWOOD, 8.4, 1.4, 30.4);
      face(g, skin(3.5, 2.2, 60, (x, w, h) => { x.fillStyle = "#6b4a2f"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff4d6"; x.fillRect(0.1, 0.1, w - 0.2, h - 0.2); x.fillStyle = "#2b8a3e"; x.font = "bold 0.3px system-ui"; x.textAlign = "center"; x.fillText("🌿 GREEN GARDEN MAP", w / 2, 0.45);
        x.font = "bold 0.21px system-ui"; x.textAlign = "left"; [["🍎 Fruit Orchard", "← north-west"], ["🥕 Vegetables", "→ north-east"], ["🔬 Plant Lab", "↑ north"], ["🌻 Flowers", "← here, west"], ["🧰 Tools & Bees", "→ here, east"]].forEach(([a, b], i) => { x.fillStyle = "#3b2a1a"; x.fillText(a, 0.25, 0.95 + i * 0.28); x.fillStyle = "#868e96"; x.font = "0.16px system-ui"; x.fillText(b, 2.0, 0.95 + i * 0.28); x.font = "bold 0.21px system-ui"; }); }), 3.5, 2.2, cx + 6.8, 1.75, cz + 30.25, 0);
      sol(5.2, 30.4, 0.2, 0.2); sol(8.4, 30.4, 0.2, 0.2); sol(6.8, 30.4, 1.6, 0.2); }

    // ================= FRUIT: vườn cây ăn quả (5 hàng × 3 cột) =================
    const tree = (x, z, o) => { const h = o.h || 2.2, r = o.r || 1.7; Cy(0.2, 0.3, h, o.tc || 0x7a4b25, x, h / 2, z); sol(x, z, 0.4, 0.4);
      Sp(r, o.c, x, h + r * 0.55, z, 0.85, 9); Sp(r * 0.7, o.c2 || o.c, x + r * 0.7, h + r * 0.2, z + r * 0.25, 0.85, 8); Sp(r * 0.65, o.c2 || o.c, x - r * 0.7, h + r * 0.25, z - r * 0.3, 0.85, 8); Sp(r * 0.6, o.c, x + r * 0.1, h + r * 0.15, z + r * 0.8, 0.85, 8);
      for (let i = 0; i < (o.n || 9); i++) { const a = i * 2.39, rr = r * (0.75 + (i % 3) * 0.12); Sp(o.fs || 0.17, o.f, x + Math.cos(a) * rr, h + r * 0.15 + (i % 4) * r * 0.26, z + Math.sin(a) * rr, 1, 6, 1, 1); }
      if (o.bl) for (let i = 0; i < 7; i++) Sp(0.12, o.bl, x + Math.cos(i * 2.7) * r * 0.9, h + r * 0.9 + (i % 3) * 0.2, z + Math.sin(i * 2.7) * r * 0.9, 0.7, 5); };
    const dirt = (x, z, r) => disc(r, 0x7a5a3a, x, z, 0.025);
    const FR = { x: [-33, -24, -15], z: [-34, -26, -18, -10, -2] };
    const fp = (row, col, w, fn) => { const x = FR.x[col], z = FR.z[row]; dirt(x, z, 2.1); fn(x, z); plot("fruit", w, x, z); };
    fp(0, 0, "coconut", (x, z) => { for (let i = 0; i < 6; i++) Cy(0.2 - i * 0.015, 0.23 - i * 0.015, 0.9, 0x9a7b4f, x + Math.sin(i * 0.5) * 0.12 * i * 0.4, 0.45 + i * 0.85, z, 8); sol(x, z, 0.4, 0.4);
      for (let i = 0; i < 8; i++) frond(x + 0.4, 5.4, z, i / 8 * Math.PI * 2, 2.6, 0.5, i % 2 ? -0.6 : -0.35, i % 2 ? 0x2f9e44 : 0x37b24d); [[0.25, 0.2], [-0.25, 0.1], [0.05, -0.3]].forEach(([dx, dz]) => Sp(0.26, 0x7a4b25, x + 0.4 + dx, 5.05, z + dz, 1, 7)); });
    fp(0, 1, "banana", (x, z) => { Cy(0.22, 0.3, 3.2, 0x7cb342, x, 1.6, z, 8); sol(x, z, 0.4, 0.4); for (let i = 0; i < 7; i++) frond(x, 3.3, z, i / 7 * Math.PI * 2, 2.2, 0.75, -0.45 - (i % 2) * 0.2, i % 2 ? 0x51cf66 : 0x40c057, 0.04);
      for (let i = 0; i < 6; i++) tilt(Sp(0.1, 0xffd43b, x + 0.45 + (i % 3) * 0.18, 2.55 - Math.floor(i / 3) * 0.2, z + 0.1 + Math.floor(i / 3) * 0.14, 3.2, 6, 1, 1), 0, 0, 0.1); Sp(0.17, 0x862e9c, x + 0.6, 2.15, z + 0.12, 1.4, 6); });
    fp(0, 2, "papaya", (x, z) => { Cy(0.14, 0.2, 3.0, 0x94d82d, x, 1.5, z, 8); sol(x, z, 0.35, 0.35); for (let i = 0; i < 7; i++) frond(x, 3.0, z, i / 7 * Math.PI * 2, 1.7, 0.95, 0.2 - (i % 2) * 0.5, i % 2 ? 0x40c057 : 0x51cf66, 0.04);
      [[0.3, 0.1], [-0.3, 0.2], [0.05, -0.32], [0.2, 0.3]].forEach(([dx, dz]) => Sp(0.27, 0xfd7e14, x + dx, 2.7, z + dz, 1.3, 7)); });
    fp(1, 0, "mango", (x, z) => tree(x, z, { c: 0x2b8a3e, c2: 0x37b24d, f: 0xffa94d, fs: 0.26, n: 8, r: 1.9, h: 2.4 }));
    fp(1, 1, "apple", (x, z) => tree(x, z, { c: 0x40c057, c2: 0x51cf66, f: 0xe03131, fs: 0.2, n: 11 }));
    fp(1, 2, "orange", (x, z) => tree(x, z, { c: 0x2f9e44, c2: 0x37b24d, f: 0xfd7e14, fs: 0.2, n: 11 }));
    fp(2, 0, "lychee", (x, z) => tree(x, z, { c: 0x2b8a3e, c2: 0x2f9e44, f: 0xe8473f, fs: 0.12, n: 18 }));
    fp(2, 1, "peach", (x, z) => tree(x, z, { c: 0x69db7c, c2: 0x8ce99a, f: 0xffa8a8, fs: 0.2, n: 10, bl: 0xffc9de }));
    fp(2, 2, "cherry", (x, z) => tree(x, z, { c: 0x37b24d, c2: 0x51cf66, f: 0xc92a2a, fs: 0.11, n: 22, tc: 0x6d4c41 }));
    fp(3, 0, "lemon", (x, z) => tree(x, z, { c: 0x51cf66, c2: 0x69db7c, f: 0xffe066, fs: 0.2, n: 11 }));
    fp(3, 1, "dragon fruit", (x, z) => { Cy(0.35, 0.4, 2.4, 0x74b816, x, 1.2, z, 7); sol(x, z, 0.5, 0.5); [-1, 1].forEach((s, i) => { Cy(0.22, 0.22, 1.0, 0x74b816, x + s * 0.55, 1.5 + i * 0.3, z, 7); Cy(0.22, 0.22, 0.7, 0x74b816, x + s * 0.9, 2.2 + i * 0.3, z, 7); });
      [[0.5, 2.6, 0.3], [-0.6, 2.5, 0.2], [0.9, 2.2, -0.1], [-0.85, 2.9, -0.1]].forEach(([dx, y, dz]) => { Sp(0.27, 0xf06595, x + dx, y, z + dz, 1.25, 7); Co(0.07, 0.3, 0x74b816, x + dx, y + 0.3, z + dz, 4); }); });
    fp(3, 2, "grape", (x, z) => { [-1.6, 1.6].forEach(s => { B(0.14, 2.6, 0.14, WOOD, x + s, 1.3, z); sol(x + s, z, 0.15, 0.15); }); B(3.6, 0.12, 0.12, WOOD, x, 2.55, z); B(3.6, 0.12, 0.12, WOOD, x, 2.05, z + 0.5); B(3.6, 0.12, 0.12, WOOD, x, 2.05, z - 0.5);
      for (let i = 0; i < 15; i++) { Sp(0.3, i % 2 ? 0x2f9e44 : 0x40c057, x - 1.5 + i * 0.21, 2.5 + (i % 3) * 0.12, z + (i % 2 ? 0.25 : -0.25), 0.7, 6); }
      [-1.2, -0.3, 0.6, 1.4].forEach((dx, i) => { for (let k = 0; k < 6; k++) Sp(0.13, i % 2 ? 0x7048e8 : 0x5f3dc4, x + dx + (k % 2 ? 0.1 : -0.1), 2.15 - Math.floor(k / 2) * 0.22 - (k === 5 ? 0.1 : 0), z + 0.1, 1, 6); }); });
    fp(4, 0, "strawberry", (x, z) => { B(3.4, 0.3, 1.6, SOIL, x, 0.15, z); sol(x, z, 1.8, 0.9); for (let i = 0; i < 12; i++) { const px = x - 1.4 + (i % 6) * 0.56, pz = z + (i < 6 ? -0.4 : 0.4); Sp(0.26, i % 2 ? 0x40c057 : 0x37b24d, px, 0.46, pz, 0.7, 6); Co(0.09, 0.22, 0xe03131, px + 0.12, 0.38, pz + 0.18, 6).rotation.x = Math.PI; Co(0.09, 0.22, 0xf03e3e, px - 0.14, 0.38, pz - 0.1, 6).rotation.x = Math.PI; } });
    fp(4, 1, "watermelon", (x, z) => { dirt(x, z, 2.1); Sp(1.6, 0x51cf66, x, 0.12, z, 0.08, 8); sol(x, z, 1.2, 1.0); [[-0.8, -0.3], [0.5, -0.7], [0.1, 0.5], [0.9, 0.35]].forEach(([dx, dz], i) => { Sp(0.52, i % 2 ? 0x2f7d32 : 0x246b2a, x + dx, 0.5, z + dz, 0.9, 9, 1.2, 1); Sp(0.53, 0x69b872, x + dx, 0.51, z + dz, 0.9, 9, 0.2, 1.01); });
      Sp(0.44, 0xe03131, x - 0.2, 0.35, z + 1.1, 0.7, 8, 1, 1); Cy(0.45, 0.45, 0.05, 0x2f7d32, x - 0.2, 0.2, z + 1.1, 10); });
    fp(4, 2, "pineapple", (x, z) => { dirt(x, z, 2.1); sol(x, z, 1.2, 1.0); [[-0.8, -0.3], [0.7, -0.5], [0.1, 0.5]].forEach(([dx, dz]) => { Sp(0.34, 0xfab005, x + dx, 0.62, z + dz, 1.3, 8); for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; tilt(Co(0.08, 0.75, 0x2f9e44, x + dx + Math.cos(a) * 0.17, 1.35, z + dz + Math.sin(a) * 0.17, 4), Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4); }
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; tilt(Co(0.07, 0.9, 0x40c057, x + dx + Math.cos(a) * 0.6, 0.45, z + dz + Math.sin(a) * 0.6, 4), Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); } }); });

    // ================= VEG: luống rau củ (5 hàng × 3 cột) =================
    const bed = (x, z, w, d) => { B(w, 0.3, d, SOIL, x, 0.15, z); B(w + 0.2, 0.1, 0.12, DWOOD, x, 0.3, z - d / 2); B(w + 0.2, 0.1, 0.12, DWOOD, x, 0.3, z + d / 2); B(0.12, 0.1, d, DWOOD, x - w / 2, 0.3, z); B(0.12, 0.1, d, DWOOD, x + w / 2, 0.3, z); sol(x, z, w / 2 + 0.1, d / 2 + 0.1); };
    const VG = { x: [14, 23.5, 33], z: [-34, -26, -18, -10, -2] };
    const vp = (row, col, w, fn) => { const x = VG.x[col], z = VG.z[row]; bed(x, z, 3.6, 1.7); fn(x, z); plot("veg", w, x, z, 1.9); };
    const row8 = (x, z, n, fn) => { for (let i = 0; i < n; i++) fn(x - 1.5 + i * (3 / (n - 1)), z + (i % 2 ? 0.25 : -0.25), i); };
    vp(0, 0, "corn", (x, z) => row8(x, z, 6, (px, pz, i) => { Cy(0.06, 0.08, 2.5, 0x69b04a, px, 1.5, pz, 6); frond(px, 1.4, pz, i * 1.3, 0.8, 0.12, -0.5, 0x51cf66); frond(px, 1.9, pz, i * 1.3 + 3, 0.7, 0.12, -0.4, 0x40c057); tilt(Cy(0.11, 0.09, 0.5, 0xfcc419, px + 0.12, 1.7, pz, 6), 0, 0, 0.15); Co(0.05, 0.3, 0xe8c07d, px, 2.9, pz, 4); }));
    vp(0, 1, "bean", (x, z) => [-1.0, 1.0].forEach(dx => { for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.7; tilt(Cy(0.03, 0.03, 2.3, WOOD, x + dx + Math.cos(a) * 0.35, 1.25, z + Math.sin(a) * 0.35, 5), Math.sin(a) * 0.17, 0, -Math.cos(a) * 0.17); }
      for (let i = 0; i < 9; i++) { Sp(0.17, i % 2 ? LG : GREEN, x + dx + Math.cos(i * 1.9) * 0.22, 0.6 + i * 0.2, z + Math.sin(i * 1.9) * 0.22, 1.2, 6); if (i % 2) Cy(0.03, 0.03, 0.3, 0x82c91e, x + dx + Math.cos(i * 1.9) * 0.3, 0.55 + i * 0.2, z + Math.sin(i * 1.9) * 0.3, 4); } }));
    vp(0, 2, "cucumber", (x, z) => { [-1.7, 1.7].forEach(dx => B(0.1, 2.2, 0.1, WOOD, x + dx, 1.2, z)); B(3.6, 0.07, 0.07, WOOD, x, 2.25, z); B(3.4, 0.05, 0.05, WOOD, x, 1.5, z); B(3.4, 0.05, 0.05, WOOD, x, 0.9, z);
      for (let i = 0; i < 10; i++) { Sp(0.21, i % 2 ? GREEN : DG, x - 1.5 + i * 0.33, 1.0 + (i * 3 % 5) * 0.28, z + 0.05, 1, 6); if (i % 2 === 0) Cy(0.09, 0.08, 0.55, 0x37b24d, x - 1.5 + i * 0.33, 0.75 + (i % 3) * 0.1, z + 0.18, 6); } });
    vp(1, 0, "tomato", (x, z) => row8(x, z, 5, (px, pz) => { Cy(0.04, 0.04, 1.8, WOOD, px, 1.0, pz, 5); Sp(0.4, DG, px, 0.9, pz, 1.1, 7); Sp(0.18, 0xe03131, px + 0.25, 0.8, pz + 0.2, 1, 6); Sp(0.16, 0xf03e3e, px - 0.25, 1.1, pz + 0.15, 1, 6); Sp(0.15, 0xe03131, px + 0.1, 1.35, pz - 0.2, 1, 6); }));
    vp(1, 1, "eggplant", (x, z) => row8(x, z, 5, (px, pz, i) => { Sp(0.38, DG, px, 0.75, pz, 1, 7); Cy(0.04, 0.04, 0.4, 0x2b8a3e, px, 0.45, pz, 4); Sp(0.17, 0x6741d9, px + 0.2, 0.55, pz + 0.2, 1.8, 7); Sp(0.15, 0x7048e8, px - 0.2, 0.62, pz - 0.15, 1.7, 7); }));
    vp(1, 2, "chili", (x, z) => row8(x, z, 5, (px, pz) => { Sp(0.34, DG, px, 0.7, pz, 1, 7); for (let k = 0; k < 4; k++) tilt(Co(0.06, 0.4, k % 2 ? 0xe03131 : 0xf03e3e, px + Math.cos(k * 1.7) * 0.25, 0.7 + (k % 2) * 0.15, pz + Math.sin(k * 1.7) * 0.25, 5), Math.PI, 0, 0.2); }));
    vp(2, 0, "broccoli", (x, z) => row8(x, z, 5, (px, pz) => { Cy(0.09, 0.12, 0.45, 0x94d82d, px, 0.5, pz, 6); Sp(0.3, 0x2b8a3e, px, 0.85, pz, 0.8, 7); Sp(0.2, 0x37b24d, px + 0.2, 0.8, pz + 0.1, 0.8, 6); Sp(0.2, 0x2f9e44, px - 0.2, 0.8, pz - 0.1, 0.8, 6); }));
    vp(2, 1, "cabbage", (x, z) => row8(x, z, 5, (px, pz) => { Sp(0.4, 0x8ce99a, px, 0.6, pz, 0.95, 8); Sp(0.47, 0x40c057, px, 0.5, pz, 0.6, 8); }));
    vp(2, 2, "lettuce", (x, z) => row8(x, z, 7, (px, pz, i) => { Sp(0.3, i % 2 ? 0x94d82d : 0xa9e34b, px, 0.5, pz, 0.7, 7); Sp(0.22, 0x82c91e, px + 0.05, 0.62, pz, 0.7, 6); }));
    vp(3, 0, "pumpkin", (x, z) => { [[-1.0, -0.2], [0.2, 0.3], [1.2, -0.2]].forEach(([dx, dz]) => { Sp(0.5, 0xfd7e14, x + dx, 0.62, z + dz, 0.8, 9, 1.15, 1); Sp(0.5, 0xf76707, x + dx, 0.62, z + dz, 0.8, 9, 0.5, 1.02); Cy(0.05, 0.07, 0.25, 0x6a8a2e, x + dx, 1.08, z + dz, 5); }); for (let i = 0; i < 6; i++) Sp(0.24, i % 2 ? GREEN : LG, x - 1.4 + i * 0.56, 0.45, z + (i % 2 ? 0.5 : -0.55), 0.35, 6); });
    vp(3, 1, "potato", (x, z) => row8(x, z, 5, (px, pz) => { Sp(0.34, 0x37b24d, px, 0.5, pz, 0.7, 7); Sp(0.14, 0xc69c6d, px + 0.25, 0.34, pz + 0.3, 0.8, 6, 1.3, 1); Sp(0.12, 0xb98a5a, px - 0.2, 0.34, pz + 0.32, 0.8, 6, 1.2, 1); }));
    vp(3, 2, "onion", (x, z) => row8(x, z, 7, (px, pz, i) => { Sp(0.16, i % 2 ? 0xf1c27d : 0xe6b06a, px, 0.42, pz, 0.9, 7); for (let k = 0; k < 3; k++) tilt(Cy(0.025, 0.03, 0.75, 0x82c91e, px + (k - 1) * 0.06, 0.8, pz, 4), 0, 0, (k - 1) * 0.15); }));
    vp(4, 0, "carrot", (x, z) => row8(x, z, 8, (px, pz, i) => { Sp(0.1, 0xfd7e14, px, 0.33, pz, 0.7, 6); for (let k = 0; k < 3; k++) tilt(Co(0.03, 0.7, 0x51cf66, px + (k - 1) * 0.06, 0.65, pz, 4), 0, 0, (k - 1) * 0.3); }));
    vp(4, 1, "garlic", (x, z) => row8(x, z, 7, (px, pz, i) => { Sp(0.15, i % 2 ? 0xf8f0ff : 0xe5dbff, px, 0.4, pz, 0.85, 7); for (let k = 0; k < 2; k++) tilt(Cy(0.02, 0.03, 0.8, 0x69b04a, px + (k - 0.5) * 0.08, 0.85, pz, 4), 0, 0, (k - 0.5) * 0.2); }));
    // ô 15: đống rơm + máng nước (trang trí)
    { const hx = VG.x[2], hz = VG.z[4]; [[-1.0, -0.4], [0.9, -0.4], [0, 0.6]].forEach(([dx, dz], i) => { const h = Cy(0.8, 0.8, 1.1, i === 2 ? 0xf0c040 : 0xe9b949, hx + dx, 0.6 + (i === 2 ? 0.7 : 0), hz + dz, 12); h.rotation.z = i === 2 ? 0 : Math.PI / 2; h.rotation.y = i * 0.4; }); sol(hx, hz, 2.0, 1.4);
      B(1.8, 0.5, 0.7, WOOD, hx + 2.4, 0.25, hz + 1.4); B(1.6, 0.04, 0.5, 0x4dabf7, hx + 2.4, 0.5, hz + 1.4); sol(hx + 2.4, hz + 1.4, 1.0, 0.4); }

    // ================= FLOWER: vườn hoa & cây (2 hàng × 5 cột) =================
    const FL = { x: [-34, -27, -20, -13, -7], z: [24, 32] };
    const fbed = (x, z) => { disc(1.9, 0x7a5a3a, x, z, 0.025); const r = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.12, 5, 20), mat(0xa59f94)); r.rotation.x = Math.PI / 2; r.position.set(cx + x, 0.1, cz + z); g.add(r); sol(x, z, 1.1, 1.1); };
    const lp = (row, col, w, fn) => { const x = FL.x[col], z = FL.z[row]; fbed(x, z); fn(x, z); plot("flower", w, x, z, 2.2); };
    lp(0, 0, "sunflower", (x, z) => [[-0.7, -0.3], [0.5, -0.5], [0.1, 0.4], [1.0, 0.3]].forEach(([dx, dz], i) => { const h = 2.3 + (i % 2) * 0.5; Cy(0.05, 0.07, h, 0x5fa83a, x + dx, h / 2, z + dz, 5); frond(x + dx, h * 0.5, z + dz, i * 1.7, 0.5, 0.2, -0.3, 0x51cf66);
      const d = Cy(0.42, 0.42, 0.08, 0xffc107, x + dx, h + 0.05, z + dz + 0.05, 14); d.rotation.x = Math.PI / 2 - 0.15; const c = Cy(0.24, 0.24, 0.1, 0x6d4c41, x + dx, h + 0.05, z + dz + 0.1, 12); c.rotation.x = Math.PI / 2 - 0.15; }));
    lp(0, 1, "bamboo", (x, z) => { for (let i = 0; i < 7; i++) { const dx = Math.cos(i * 1.7) * 0.8, dz = Math.sin(i * 1.7) * 0.8, h = 3.8 + (i % 3) * 0.6; Cy(0.09, 0.1, h, i % 2 ? 0x7cb342 : 0x8bc34a, x + dx, h / 2, z + dz, 7); for (let k = 1; k < 4; k++) Cy(0.115, 0.115, 0.05, 0x558b2f, x + dx, k * h / 4, z + dz, 7);
      for (let k = 0; k < 3; k++) frond(x + dx, h - 0.2, z + dz, k * 2.1 + i, 0.8, 0.14, -0.3 - k * 0.1, 0x66bb2a); } });
    lp(0, 2, "cactus", (x, z) => { Cy(0.38, 0.4, 2.0, 0x4caf50, x, 1.0, z, 8); Sp(0.38, 0x4caf50, x, 2.0, z, 1, 8); Cy(0.2, 0.2, 0.6, 0x43a047, x + 0.5, 1.2, z, 7); Cy(0.2, 0.2, 0.9, 0x43a047, x + 0.7, 1.7, z, 7); Sp(0.2, 0x43a047, x + 0.7, 2.15, z, 1, 6); Cy(0.2, 0.2, 0.5, 0x43a047, x - 0.5, 1.5, z, 7); Cy(0.2, 0.2, 0.9, 0x43a047, x - 0.7, 1.8, z, 7); Sp(0.2, 0x43a047, x - 0.7, 2.25, z, 1, 6); Sp(0.2, 0xf783ac, x, 2.4, z, 0.8, 6);
      for (let i = 0; i < 10; i++) { const a = i * 1.1; Co(0.03, 0.14, 0xfff3bf, x + Math.cos(a) * 0.4, 0.5 + (i % 5) * 0.35, z + Math.sin(a) * 0.4, 4); } [[-1.2, 0.9], [1.1, 1.0], [1.2, -0.9]].forEach(([dx, dz]) => { Cy(0.15, 0.17, 0.45, 0xc2410c, x + dx, 0.22, z + dz, 8); Sp(0.17, 0x4caf50, x + dx, 0.55, z + dz, 1, 7); }); });
    lp(0, 3, "fern", (x, z) => { for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; frond(x, 0.35, z, a, 1.6, 0.4, 0.5 - (i % 3) * 0.4, i % 2 ? 0x2f9e44 : 0x37b24d, 0.03); Sp(0.12, DG, x + Math.cos(a) * 1.4, 0.7 - (i % 3) * 0.15, z + Math.sin(a) * 1.4, 0.6, 5); } });
    lp(0, 4, "grass", (x, z) => { for (let i = 0; i < 18; i++) { const a = i * 0.9, r = 0.2 + (i % 5) * 0.2; tilt(Co(0.07, 1.3 + (i % 4) * 0.25, i % 3 ? 0x7cc04a : 0x5fa83a, x + Math.cos(a) * r, 0.7 + (i % 4) * 0.12, z + Math.sin(a) * r, 4), Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25); } });
    lp(1, 0, "rose", (x, z) => { Sp(0.8, DG, x, 0.8, z, 0.8, 8); Sp(0.6, GREEN, x + 0.5, 0.7, z + 0.4, 0.8, 7); for (let i = 0; i < 7; i++) { const a = i * 0.95; Sp(0.17, i % 2 ? 0xe03131 : 0xc92a2a, x + Math.cos(a) * 0.7, 1.1 + (i % 3) * 0.2, z + Math.sin(a) * 0.7, 0.9, 7); Sp(0.09, 0x9c1b1b, x + Math.cos(a) * 0.7, 1.15 + (i % 3) * 0.2, z + Math.sin(a) * 0.7 + 0.08, 0.8, 5); }
      for (let i = 0; i < 6; i++) { const a = i * 1.1 + 0.3; Co(0.05, 0.18, 0x7a4b25, x + Math.cos(a) * 0.9, 0.7 + (i % 3) * 0.15, z + Math.sin(a) * 0.9, 4); } });
    lp(1, 1, "tulip", (x, z) => { for (let i = 0; i < 11; i++) { const a = i * 1.3, r = 0.3 + (i % 4) * 0.28, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r, h = 0.9 + (i % 3) * 0.15; Cy(0.025, 0.03, h, 0x5fa83a, px, h / 2, pz, 4); frond(px, 0.2, pz, a, 0.5, 0.1, 0.5, 0x51cf66);
      Sp(0.14, [0xf06595, 0xff6b6b, 0xffd43b, 0xf783ac, 0xff922b][i % 5], px, h + 0.05, pz, 1.3, 6); } });
    lp(1, 2, "orchid", (x, z) => { Cy(0.35, 0.28, 0.5, 0xc2410c, x, 0.25, z, 10); frond(x, 0.5, z, 0.5, 0.7, 0.18, 0.7, 0x2f9e44); frond(x, 0.5, z, 2.6, 0.7, 0.18, 0.6, 0x37b24d); [0, 1, 2].forEach(k => { const h = 0.7 + k * 0.4; tilt(Cy(0.025, 0.025, 1.6, 0x6a8a2e, x + 0.2 + k * 0.1, 1.3, z, 4), 0, 0, -0.5 + k * 0.2); });
      for (let i = 0; i < 8; i++) { const px = x + 0.45 + i * 0.12, py = 1.9 - i * 0.12, pz = z + (i % 2 ? 0.1 : -0.1); Sp(0.17, i % 2 ? 0xae3ec9 : 0xda77f2, px - 0.4, py - (i > 4 ? 0.25 : 0), pz, 0.55, 7, 1.3, 1); Sp(0.07, 0xfff0f6, px - 0.4, py - 0.02 - (i > 4 ? 0.25 : 0), pz + 0.12, 0.6, 5); } });
    lp(1, 3, "daisy", (x, z) => { for (let i = 0; i < 14; i++) { const a = i * 1.55, r = 0.2 + (i % 5) * 0.25, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r, h = 0.55 + (i % 3) * 0.15; Cy(0.02, 0.025, h, 0x5fa83a, px, h / 2, pz, 4);
      const p = Cy(0.2, 0.2, 0.03, 0xffffff, px, h + 0.03, pz, 10); p.rotation.x = -0.25; Sp(0.07, 0xffc107, px, h + 0.07, pz + 0.03, 0.8, 5); } });
    lp(1, 4, "mushroom", (x, z) => { [[0, 0, 0.55, 0xe03131], [0.8, 0.3, 0.4, 0xf03e3e], [-0.7, 0.4, 0.38, 0xe03131], [0.3, -0.7, 0.33, 0xfa5252], [-0.4, -0.6, 0.3, 0xe03131]].forEach(([dx, dz, s, c]) => { Cy(0.14 * s / 0.4, 0.18 * s / 0.4, s * 1.2, 0xf8f0e0, x + dx, s * 0.6, z + dz, 8); Sp(s, c, x + dx, s * 1.3, z + dz, 0.6, 9);
      for (let k = 0; k < 4; k++) Sp(s * 0.14, 0xffffff, x + dx + Math.cos(k * 1.9) * s * 0.55, s * 1.3 + 0.5 * s * 0.8 * 0.5 + 0.05, z + dz + Math.sin(k * 1.9) * s * 0.55, 0.5, 5); }); });

    // ================= PLANT: phòng thực vật (bảng cây cắt lớp + bệ trưng bày + gốc cây) =================
    const board = skin(8, 5.2, 80, (x, w, h) => {
      x.fillStyle = "#6b4a2f"; x.fillRect(0, 0, w, h); x.fillStyle = "#fffaf0"; x.fillRect(0.15, 0.15, w - 0.3, h - 0.3);
      const sk = x.createLinearGradient(0, 0.15, 0, 3.0); sk.addColorStop(0, "#bfe3ff"); sk.addColorStop(1, "#eaf7ff"); x.fillStyle = sk; x.fillRect(0.15, 0.15, w - 0.3, 2.85);
      x.fillStyle = "#c28a55"; x.fillRect(0.15, 3.0, w - 0.3, h - 3.15); x.fillStyle = "#9a6a3a"; x.fillRect(0.15, 3.0, w - 0.3, 0.12); x.fillStyle = "#a8743f"; for (let i = 0; i < 40; i++) x.fillRect(0.3 + (i * 0.73) % (w - 0.6), 3.3 + (i * 0.37) % 1.6, 0.09, 0.05);
      x.fillStyle = "#ffe066"; x.beginPath(); x.arc(0.9, 0.9, 0.38, 0, 7); x.fill(); x.font = "0.3px system-ui"; x.textAlign = "center"; x.fillText("☀️ sunlight", 0.9, 1.6);
      x.strokeStyle = "#5fa83a"; x.lineWidth = 0.12; x.lineCap = "round"; x.beginPath(); x.moveTo(4, 3.0); x.lineTo(4, 1.2); x.stroke();   // thân
      x.fillStyle = "#51cf66"; [[3.1, 2.3, -0.5], [4.9, 1.9, 0.5], [3.2, 1.5, -0.4]].forEach(([lx, ly, s]) => { x.beginPath(); x.ellipse(lx + 0.2, ly, 0.55, 0.2, s, 0, 7); x.fill(); });   // lá
      x.fillStyle = "#f783ac"; for (let k = 0; k < 6; k++) { x.beginPath(); x.ellipse(4 + Math.cos(k * 1.05) * 0.28, 1.0 + Math.sin(k * 1.05) * 0.28, 0.2, 0.12, k * 1.05, 0, 7); x.fill(); } x.fillStyle = "#ffd43b"; x.beginPath(); x.arc(4, 1.0, 0.14, 0, 7); x.fill();   // hoa
      x.strokeStyle = "#8d5a2b"; x.lineWidth = 0.1; x.beginPath(); x.moveTo(4, 3.0); x.lineTo(4, 4.1); x.stroke(); x.lineWidth = 0.05; [[3.3, 4.7], [3.0, 4.2], [4.7, 4.5], [5.1, 4.0], [3.7, 4.8], [4.3, 4.8]].forEach(([rx, ry]) => { x.beginPath(); x.moveTo(4, 4.0); x.quadraticCurveTo((4 + rx) / 2, 4.1, rx, ry); x.stroke(); });   // rễ
      x.font = "bold 0.3px system-ui"; x.fillStyle = "#1e1e1e"; x.textAlign = "left"; [["flower", 4.55, 0.85], ["leaf", 5.6, 1.9], ["stem", 4.25, 2.4], ["root", 5.35, 4.3], ["seed", 1.6, 4.4]].forEach(([t, tx, ty]) => x.fillText(t, tx, ty));
      x.fillStyle = "#8d5a2b"; x.beginPath(); x.arc(1.9, 3.7, 0.12, 0, 7); x.fill(); x.fillStyle = "#2b8a3e"; x.font = "bold 0.36px system-ui"; x.textAlign = "center"; x.fillText("HOW A PLANT GROWS", w * 0.72, 0.5);
      x.font = "0.25px system-ui"; x.fillStyle = "#1971c2"; x.fillText("💧 water + ☀️ sunlight → 🌱 food + 🍃 air", w * 0.72, 0.95); });
    face(g, board, 8, 5.2, cx, 3.2, cz - 38.75, 0); [-1, 1].forEach(s => { B(0.25, 3.8, 0.3, DWOOD, s * 4.2, 1.9, -38.6); }); B(8.8, 0.3, 0.4, DWOOD, 0, 5.9, -38.6);
    const ped = (x, z, hw) => { B(hw || 1.7, 0.9, 1.0, WOOD, x, 0.45, z); B((hw || 1.7) + 0.15, 0.1, 1.15, DWOOD, x, 0.95, z); sol(x, z, (hw || 1.7) / 2 + 0.05, 0.55); };
    const pp = (w, x, z, fn, hw) => { ped(x, z, hw); fn(x, 1.0, z); mark("plant", w, x, z + 1.5, x, z + 3.1); };
    pp("root", -7, -31, (x, y, z) => { tilt(Co(0.2, 1.1, 0xb98a5a, x, y + 0.65, z, 8), Math.PI, 0, 0); [[-0.35, 0.4], [0.3, 0.45], [-0.2, 0.2], [0.25, 0.2]].forEach(([dx, h], i) => tilt(Co(0.05, 0.5, 0xa97c50, x + dx, y + 0.5 - i * 0.05, z, 5), Math.PI, 0, dx * 0.9)); Cy(0.05, 0.05, 0.35, 0x69b04a, x, y + 1.37, z, 5); frond(x, y + 1.45, z, 0.5, 0.5, 0.12, 0.7, 0x51cf66); frond(x, y + 1.45, z, 3.6, 0.5, 0.12, 0.7, 0x40c057); });
    pp("stem", -7, -26, (x, y, z) => { Cy(0.09, 0.1, 1.5, 0x5fa83a, x, y + 0.75, z, 7); [0.4, 0.8, 1.2].forEach((h, i) => { Cy(0.12, 0.12, 0.05, 0x3f7d27, x, y + h, z, 7); frond(x, y + h, z, i * 2.2, 0.45, 0.14, 0.4, 0x51cf66); }); Sp(0.1, 0xf783ac, x, y + 1.55, z, 1.2, 6); });
    pp("leaf", -7, -21, (x, y, z) => { const l = Sp(0.55, 0x37b24d, x, y + 0.75, z, 0.07, 10, 1.2, 0.7); l.rotation.z = 0.35; const v = B(1.2, 0.03, 0.04, 0xb2f2bb, x, y + 0.75, z + 0.08); v.rotation.z = 0.35; B(0.05, 0.5, 0.05, 0x5fa83a, x - 0.65, y + 0.45, z).rotation.z = 0.3; });
    pp("seed", -7, -16, (x, y, z) => { Cy(0.7, 0.55, 0.14, 0xe9ecef, x, y + 0.07, z, 14); for (let i = 0; i < 14; i++) Sp(0.09, i % 3 ? 0x8d5a2b : 0x6d4c41, x + Math.cos(i * 2.1) * (0.12 + (i % 4) * 0.12), y + 0.2 + (i > 9 ? 0.1 : 0), z + Math.sin(i * 2.1) * (0.1 + (i % 3) * 0.12), 0.7, 5, 1.3, 1); });
    pp("bud", 7, -31, (x, y, z) => { Cy(0.05, 0.06, 1.1, 0x5fa83a, x, y + 0.55, z, 6); Sp(0.2, 0x69db7c, x, y + 1.3, z, 1.5, 8); Sp(0.12, 0xf783ac, x, y + 1.55, z, 1.4, 7); frond(x, y + 0.5, z, 1, 0.5, 0.12, 0.5, 0x51cf66); });
    pp("petal", 7, -26, (x, y, z) => { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, p = Sp(0.28, i % 2 ? 0xf783ac : 0xfaa2c1, x + Math.cos(a) * 0.45, y + 0.7, z + Math.sin(a) * 0.45, 0.12, 8, 1.5, 0.8); p.rotation.y = -a; } Sp(0.16, 0xffd43b, x, y + 0.72, z, 0.8, 7); Cy(0.04, 0.05, 0.6, 0x5fa83a, x, y + 0.35, z, 5); });
    pp("thorn", 7, -21, (x, y, z) => { tilt(Cy(0.07, 0.08, 1.5, 0x6a8a2e, x, y + 0.75, z, 6), 0, 0, 0.12); for (let i = 0; i < 6; i++) tilt(Co(0.06, 0.26, 0x7a4b25, x + 0.1 + (i % 2 ? 0.1 : -0.1), y + 0.3 + i * 0.2, z + (i % 2 ? 0.08 : -0.08), 4), (i % 2 ? 1 : -1) * 1.2, 0, (i % 2 ? -1 : 1) * 0.6); Sp(0.2, 0xe03131, x + 0.2, y + 1.6, z, 0.9, 7); });
    pp("branch", 7, -16, (x, y, z) => { tilt(Cy(0.09, 0.12, 1.8, 0x7a4b25, x, y + 0.7, z, 7), 0, 0, 1.2); tilt(Cy(0.05, 0.07, 0.8, 0x7a4b25, x + 0.35, y + 1.1, z, 6), 0, 0, 0.5); tilt(Cy(0.05, 0.06, 0.7, 0x7a4b25, x - 0.1, y + 0.8, z, 6), 0, 0, 1.9); for (let i = 0; i < 7; i++) Sp(0.2, i % 2 ? 0x51cf66 : 0x40c057, x - 0.7 + i * 0.25, y + 0.5 + (i * 3 % 5) * 0.18, z + (i % 2 ? 0.1 : -0.1), 0.45, 6, 1.4, 1); }, 2.0);
    // gốc cây + vỏ cây (chính giữa-sau)
    { const tx = 4.2, tz = -35, bx = -4.2; Cy(0.65, 0.78, 1.6, 0x7a4b25, tx, 0.8, tz, 14); Cy(0.62, 0.62, 0.04, 0xe3c394, tx, 1.62, tz, 14); [0.15, 0.3, 0.45].forEach(r => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 4, 16), mat(0x8d6a3a)); t.rotation.x = Math.PI / 2; t.position.set(cx + tx, 1.65, cz + tz); g.add(t); }); sol(tx, tz, 0.9, 0.9); mark("plant", "trunk", tx, tz + 1.6, tx, tz + 3.2);
      Cy(0.55, 0.6, 1.5, 0x6a4a2c, bx, 0.75, tz, 10); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; B(0.12, 1.45, 0.14, i % 2 ? 0x4e3722 : 0x7d5a38, bx + Math.cos(a) * 0.6, 0.75, tz + Math.sin(a) * 0.6).rotation.y = -a; } Cy(0.55, 0.55, 0.05, 0x8d6a3a, bx, 1.52, tz, 10); sol(bx, tz, 0.9, 0.9); mark("plant", "bark", bx, tz + 1.6, bx, tz + 3.2); }
    // giàn dây leo (vine) bắc ngang lối chính + bảng PLANT LAB
    { const vz = -14; [-2.4, 2.4].forEach(x => { B(0.25, 3.0, 0.25, DWOOD, x, 1.5, vz); sol(x, vz, 0.25, 0.25); }); B(5.4, 0.2, 0.2, DWOOD, 0, 3.0, vz); B(5.4, 0.16, 0.16, DWOOD, 0, 3.0, vz - 1); [-2.4, 2.4].forEach(x => B(0.12, 0.12, 1.1, DWOOD, x, 3.0, vz - 0.5));
      for (let i = 0; i < 18; i++) { Sp(0.26, i % 2 ? GREEN : LG, -2.4 + i * 0.3, 2.9 + (i % 3) * 0.1, vz - (i % 2) * 0.9, 0.8, 6); if (i % 4 === 0) Cy(0.03, 0.03, 0.9 + (i % 3) * 0.3, 0x5fa83a, -2.4 + i * 0.3, 2.3, vz, 4); }
      for (let i = 0; i < 8; i++) Sp(0.2, i % 2 ? GREEN : LG, 2.5 + Math.sin(i) * 0.1, 0.4 + i * 0.35, vz + 0.1, 1.2, 6); const pl = textPlate("PLANT LAB 🔬", 3.4, 0.7, "#2b8a3e", "#fff8dc"); pl.position.set(cx, 3.6, cz + vz + 0.2); g.add(pl); mark("plant", "vine", 3.7, vz + 1.6, 3.4, vz + 3.2); }

    // ================= TOOLS: nhà kho + dụng cụ + tổ ong + cối xay gió =================
    const TL = { x: [8, 14, 20, 26], z: [25, 33] };
    const tp = (row, col, w, fn) => { const x = TL.x[col], z = TL.z[row]; dirt(x, z, 1.6); fn(x, z); plot("tools", w, x, z, 2.0); };
    tp(0, 0, "rake", (x, z) => { tilt(B(0.07, 2.3, 0.07, WOOD, x, 1.2, z + 0.15), -0.3, 0, 0); B(0.9, 0.07, 0.1, 0x868e96, x, 0.1, z + 0.5); for (let i = 0; i < 6; i++) B(0.04, 0.22, 0.04, 0x868e96, x - 0.4 + i * 0.16, 0.05, z + 0.5); tilt(B(0.07, 0.07, 0.5, WOOD, x, 0.55, z + 0.48), 0.8, 0, 0); sol(x, z, 0.6, 0.6); });
    tp(0, 1, "wheelbarrow", (x, z) => { B(1.0, 0.45, 1.3, 0x1c7ed6, x, 0.75, z); B(0.8, 0.08, 1.1, 0x6b4a2f, x, 1.0, z); Sp(0.45, 0x6b4a2f, x, 1.1, z, 0.6, 7); Cy(0.3, 0.3, 0.14, 0x212529, x, 0.3, z + 0.8, 12).rotation.z = Math.PI / 2; B(0.06, 0.4, 0.06, 0x868e96, x - 0.3, 0.5, z + 0.8); B(0.06, 0.4, 0.06, 0x868e96, x + 0.3, 0.5, z + 0.8); [-0.4, 0.4].forEach(dx => { B(0.07, 0.07, 1.1, WOOD, x + dx, 0.62, z - 0.9); B(0.06, 0.45, 0.06, 0x868e96, x + dx, 0.22, z - 0.4); }); sol(x, z, 0.8, 1.2); });
    tp(0, 2, "scarecrow", (x, z) => { B(0.1, 2.5, 0.1, WOOD, x, 1.25, z); B(1.8, 0.09, 0.09, WOOD, x, 1.8, z); B(0.7, 0.9, 0.3, 0xc92a2a, x, 1.6, z); Sp(0.3, 0xf2d49b, x, 2.45, z, 1, 8); Cy(0.55, 0.55, 0.06, 0xd9a441, x, 2.68, z, 12); Cy(0.28, 0.32, 0.3, 0xd9a441, x, 2.82, z, 10); Sp(0.04, 0x212529, x - 0.1, 2.5, z + 0.27, 1, 4); Sp(0.04, 0x212529, x + 0.1, 2.5, z + 0.27, 1, 4);
      [-1, 1].forEach(s => { for (let k = 0; k < 4; k++) tilt(Co(0.04, 0.35, 0xf0c040, x + s * (0.95 + k * 0.1), 1.65 - k * 0.04, z, 4), 0, 0, s * (1.4 + k * 0.1)); }); for (let k = 0; k < 4; k++) tilt(Co(0.05, 0.3, 0xf0c040, x - 0.2 + k * 0.13, 1.0, z + 0.05, 4), Math.PI, 0, 0); sol(x, z, 0.5, 0.5); });
    tp(0, 3, "compost", (x, z) => { [[-0.9, 0.0, 1.0], [0.9, 0.0, 1.0]].forEach(([dx]) => B(0.1, 1.0, 1.8, WOOD, x + dx, 0.5, z)); B(1.9, 1.0, 0.1, WOOD, x, 0.5, z - 0.9); B(1.9, 0.5, 0.1, WOOD, x, 0.3, z + 0.9); Sp(0.95, 0x4e342e, x, 0.65, z, 0.5, 8, 1, 0.9);
      [[0.2, 0.2, 0xfd7e14], [-0.4, 0, 0x94d82d], [0.5, -0.4, 0xf1c27d], [-0.2, -0.4, 0xe03131]].forEach(([dx, dz, c]) => Sp(0.15, c, x + dx, 0.98, z + dz, 0.6, 5)); sol(x, z, 1.1, 1.0); });
    tp(1, 0, "hose", (x, z) => { Cy(0.55, 0.55, 0.12, 0x2f9e44, x, 0.3, z, 14); for (let k = 0; k < 3; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.36 + k * 0.06, 0.07, 5, 18), mat(0x2f9e44)); t.rotation.x = Math.PI / 2; t.position.set(cx + x, 0.36 + k * 0.1, cz + z); g.add(t); } B(0.1, 0.9, 0.1, 0x868e96, x - 0.75, 0.45, z - 0.2); Cy(0.1, 0.07, 0.4, 0xfab005, x - 0.75, 1.0, z - 0.2, 7); B(0.9, 0.06, 0.06, 0x2f9e44, x + 0.9, 0.08, z + 0.5); sol(x, z, 0.8, 0.8); });
    tp(1, 1, "spade", (x, z) => { Sp(0.9, SOIL, x, 0.12, z, 0.25, 8); tilt(B(0.4, 0.5, 0.05, 0x868e96, x, 0.4, z), 0, 0, 0.05); tilt(B(0.07, 1.6, 0.07, WOOD, x, 1.35, z), 0, 0, 0.05); B(0.3, 0.07, 0.07, WOOD, x, 2.2, z); sol(x, z, 0.5, 0.5); });
    tp(1, 2, "bucket", (x, z) => { Cy(0.55, 0.4, 0.8, 0x4dabf7, x, 0.4, z, 12); Cy(0.55, 0.55, 0.03, 0x1c7ed6, x, 0.8, z, 12); Cy(0.5, 0.5, 0.04, 0x74c0fc, x, 0.76, z, 12); const h = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 4, 14, Math.PI), mat(0x868e96)); h.position.set(cx + x, 0.8, cz + z); g.add(h); sol(x, z, 0.65, 0.65); });
    tp(1, 3, "basket", (x, z) => { Cy(0.7, 0.5, 0.65, 0xc9a26b, x, 0.33, z, 12); Cy(0.72, 0.72, 0.06, 0xa67c46, x, 0.67, z, 12); [[0.2, 0.2, 0xe03131], [-0.3, 0.1, 0xfd7e14], [0.0, -0.3, 0xffe066], [-0.2, 0.4, 0x94d82d], [0.35, -0.15, 0xe03131]].forEach(([dx, dz, c]) => Sp(0.2, c, x + dx, 0.85, z + dz, 1, 6)); const h = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.04, 4, 16, Math.PI), mat(0xa67c46)); h.position.set(cx + x, 0.7, cz + z); g.add(h); sol(x, z, 0.8, 0.8); });
    // tổ ong (+ hoa quanh) – ong bay quanh trong P.dyn
    const BHX = 33.5, BHZ = 28; { Cy(0.12, 0.12, 0.6, DWOOD, BHX - 0.5, 0.3, BHZ - 0.5, 5); [[-0.55, -0.5], [0.55, -0.5], [-0.55, 0.5], [0.55, 0.5]].forEach(([dx, dz]) => B(0.1, 0.5, 0.1, DWOOD, BHX + dx, 0.25, BHZ + dz)); [0, 1, 2].forEach(i => B(1.3, 0.38, 1.1, i % 2 ? 0xe9b949 : 0xfab005, BHX, 0.7 + i * 0.4, BHZ)); B(1.5, 0.1, 1.3, 0x8a5a2b, BHX, 1.95, BHZ); B(1.4, 0.05, 1.2, 0x6b4a2f, BHX, 2.03, BHZ); B(0.5, 0.12, 0.08, 0x3b2a1a, BHX, 0.85, BHZ + 0.56); sol(BHX, BHZ, 0.9, 0.8);
      for (let i = 0; i < 8; i++) { const a = i * 0.8; Sp(0.22, i % 2 ? LG : GREEN, BHX + Math.cos(a) * 2.1, 0.3, BHZ + Math.sin(a) * 1.6, 0.8, 6); Sp(0.1, [0xffd43b, 0xf783ac, 0xffffff, 0xb197fc][i % 4], BHX + Math.cos(a) * 2.1, 0.55, BHZ + Math.sin(a) * 1.6, 1, 5); }
      mark("tools", "beehive", BHX, BHZ + 2.0, BHX, BHZ + 3.6); }
    // nhà kho gỗ (đỏ) + mái, cửa đôi
    { const sx = 33.5, sz = 17.8; B(6, 3.0, 3.6, 0xc92a2a, sx, 1.5, sz); B(6.1, 0.25, 0.25, 0xf8f9fa, sx, 3.0, sz + 1.8); const rf = new THREE.Shape(); rf.moveTo(-3.3, 0); rf.lineTo(3.3, 0); rf.lineTo(0, 1.5); rf.lineTo(-3.3, 0); const rgeo = new THREE.ExtrudeGeometry(rf, { depth: 4.0, bevelEnabled: false }); rgeo.translate(0, 0, -2);
      const r = new THREE.Mesh(rgeo, mat(0x5c3d2e)); r.rotation.y = Math.PI / 2; r.rotation.y = 0; r.position.set(cx + sx, 3.0, cz + sz); g.add(r); B(1.6, 2.2, 0.1, 0xf8f9fa, sx, 1.1, sz + 1.85); B(0.08, 2.2, 0.12, 0xc92a2a, sx, 1.1, sz + 1.9); B(0.7, 0.7, 0.1, 0xf8f9fa, sx - 2.1, 1.8, sz + 1.85); B(0.7, 0.7, 0.1, 0xf8f9fa, sx + 2.1, 1.8, sz + 1.85); sol(sx, sz, 3.1, 1.9); }
    // cối xay gió nhỏ (thân đá + mái + cánh quay)
    const WMX = 35.5, WMZ = 35.2; { Cy(1.0, 1.5, 5.0, 0xf1e8d5, WMX, 2.5, WMZ, 12); Co(1.3, 1.6, 0xc92a2a, WMX, 5.8, WMZ, 12); B(0.7, 1.2, 0.1, 0x7f5539, WMX, 0.6, WMZ - 1.45); Sp(0.25, 0x74c0fc, WMX, 3.2, WMZ - 1.15, 1, 6); Sp(0.18, 0x74c0fc, WMX, 4.2, WMZ - 0.95, 1, 6); sol(WMX, WMZ, 1.6, 1.6);
      for (let i = 0; i < 5; i++) Sp(0.18, i % 2 ? GREEN : LG, WMX - 2 + i * 1.0, 0.2, WMZ - 2.1, 0.8, 6); }

    // ---- cây to trang trí dọc tường rào (cao hơn tường; hậu cảnh) ----
    [[-35, -37], [-21, -37.5], [-8, -37.2], [8, -37.2], [21, -37.5], [35, -37], [-37.5, -22], [-37.5, 2], [37.5, -22], [37.5, 2], [-37, 14], [37, 14], [-37.5, 36], [37.5, 36], [-18, 37.5], [18, 37.5]].forEach(([x, z], i) => { const s = 1.4 + (i % 3) * 0.25; Cy(0.35, 0.5, 3 * s, 0x6d4c41, x, 1.5 * s, z, 8); [[0, 3.6, 0, 1.8], [1.0, 3.1, 0.4, 1.3], [-0.9, 3.2, -0.3, 1.3], [0.2, 4.6, 0, 1.2]].forEach(([dx, dy, dz, r], k) => Sp(r * s, k % 2 ? GREEN : DG, x + dx * s, dy * s, z + dz * s, 0.9, 8)); });

    // ---- vật chuyển động (bướm, ong, cối xay gió, tia đài phun) trong P.dyn ----
    const dyn = new THREE.Group(); g.add(dyn); P.dyn = dyn;
    const wingM = [0xff922b, 0xfcc419, 0xcc5de8, 0x74c0fc, 0xff8fab, 0xffffff].map(c => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
    const bf = [[-27, 28], [-14, 30], [-20, 26], [-26, -18], [-18, -8], [20, -20], [28, -8], [22, 28]].map((c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.2), wingM[i % 6]); m.userData = { flag: true, ph: i * 1.9, cx: c[0], cz: c[1], r: 3 + (i % 3) * 1.2, y: 1.2 + (i % 4) * 0.4 }; dyn.add(m); return m; });
    const beeM = new THREE.MeshBasicMaterial({ color: 0xffc107 }), bees = [0, 1, 2, 3, 4, 5].map(i => { const m = new THREE.Mesh(sphG(5), beeM); m.scale.set(0.09, 0.07, 0.12); m.userData = { flag: true, ph: i * 1.1, r: 0.8 + (i % 3) * 0.55, cx: i < 4 ? BHX : -20 + (i - 4) * 7, cz: i < 4 ? BHZ : 28, y: 1.2 + (i % 3) * 0.4 }; dyn.add(m); return m; });
    const hub = new THREE.Group(); hub.position.set(cx + WMX, 4.1, cz + WMZ - 1.35); dyn.add(hub); hub.userData.flag = true;
    for (let k = 0; k < 4; k++) { const arm = new THREE.Group(); arm.rotation.z = k * Math.PI / 2; const bl = new THREE.Mesh(gBox, mat(0xf8f9fa)); bl.scale.set(0.7, 2.7, 0.05); bl.position.set(0.4, 1.7, 0); const sp = new THREE.Mesh(gBox, mat(DWOOD)); sp.scale.set(0.1, 3.2, 0.1); sp.position.y = 1.6; arm.add(bl, sp); hub.add(arm); }
    const drops = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const m = new THREE.Mesh(sphG(5), new THREE.MeshBasicMaterial({ color: 0xcff1ff })); m.scale.setScalar(0.1); m.userData = { flag: true, a: i * 0.628, ph: i / 10 }; dyn.add(m); return m; });

    // ---- CHỖ BÀY TỪ VỰNG: khớp thứ tự VOCAB.greengarden theo từng khu ----
    P.anchors = {};
    (VOCAB[P.id] || []).forEach(v => { const a = (reg[v.at] || {})[v.w]; (P.anchors[v.at] = P.anchors[v.at] || []).push(a || [cx, 1, cz + 36, cx, cz + 36]); if (!a && typeof console !== "undefined") console.warn("greengarden: chưa có chỗ bày cho", v.w); });
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    g.traverse(o => { if (o.isMesh && o.position.y > 3.6 && !(o.userData && o.userData.flag)) o.userData.flat = true; });
    A = { P, cx, cz, bf, bees, hub, drops, waterT, WMX, WMZ };
  }
  TICKS.push((dt, t) => {
    if (!A || typeof room === "undefined" || !room || room.P !== A.P) return;
    A.waterT.offset.x = (A.waterT.offset.x + dt * 0.06) % 1;
    A.bf.forEach(m => { const u = m.userData, a = t * 0.45 + u.ph; m.position.set(A.cx + u.cx + Math.cos(a) * u.r, u.y + Math.sin(t * 2 + u.ph) * 0.25, A.cz + u.cz + Math.sin(a * 1.3) * u.r); m.rotation.y = -a; m.scale.x = 0.5 + Math.abs(Math.sin(t * 9 + u.ph)) * 0.7; });
    A.bees.forEach(m => { const u = m.userData, a = t * 1.6 + u.ph * 2; m.position.set(A.cx + u.cx + Math.cos(a) * u.r, u.y + Math.sin(t * 3 + u.ph) * 0.3, A.cz + u.cz + Math.sin(a * 1.2) * u.r * 0.8); m.rotation.y = -a; });
    A.hub.rotation.z -= dt * 0.9;
    A.drops.forEach(m => { const u = m.userData, k = (t * 0.8 + u.ph) % 1, r = 0.15 + k * 2.2; m.position.set(A.cx + Math.cos(u.a) * r, 2.5 + 3.4 * k - 6.0 * k * k, A.cz - 4 + Math.sin(u.a) * r); });
  });
  return { furnish };
})();
INTERIORS["greengardenhall"] = { furnish: GREEN_GARDEN.furnish, customWalls: true, bright: true };
