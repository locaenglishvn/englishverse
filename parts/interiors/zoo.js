/* EnglishVerse – nội thất CITY ZOO PARK (layout: "zoohall", 90 × 90 m, ngoài trời trong nhà, 01/12). Mỗi nơi 1 file (xem docs/TEAM.md).
   Công viên sở thú lớn học từ vựng tên thú + bộ phận cơ thể (46 món, VOCAB.bigzoo). bright: true, customWalls: tường rào tre + nền trời đồi / mây + nền cỏ.
   Toạ độ rx/rz tính từ giữa sở thú, cổng vòm (lối ra) ở rz +44, chỗ vào ở rz +40,5. Lối chính rx 0 đi lên QUẢNG TRƯỜNG (0, -6) có đài phun nước.
     safari (tây-bắc, rx -38…-12, rz -43…-9): sư tử trên Đá Vua, voi ×2, hươu cao cổ ×2, ngựa vằn ×2, tê giác, hà mã trong hồ + cây keo.  Sàn cát. Hàng rào gỗ.
     jungle (đông-bắc, rx 12…38, rz -43…-9): khỉ ×2, hổ, gấu trúc + bụi tre, vẹt trên cành, rắn cuộn trên đá, tắc kè hoa trên khúc gỗ + cây rậm dây leo.
     polar  (giữa-bắc, rx -9…9, rz -43…-17): chim cánh cụt ×3, gấu Bắc Cực, hải cẩu bên hồ băng, igloo, khối băng; kính trong. Xem từ lối rz -15.
     farm   (tây, rx -38…-12, rz 0…24): chuồng bò đỏ + cỏ khô, bò ×2, cừu ×2, dê trên đá, gà ×2 + chuồng, thỏ ×2, vịt ×2 bơi trong ao.  Hàng rào trắng.
     birds  (đông, rx 12…38, rz 0…24): lồng chim lưới trong (khung cao), công xoè đuôi, hồng hạc ×2 trong ao, đại bàng trên đá, cú trên cành.
     care   (lối vào, rz 27…43): bảng bản đồ sở thú, lồng trưng bày, chòi người giữ thú, quầy thức ăn, bảng "cơ thể thú" (đuôi, lông, chân), quầy ống nhòm, phòng khám thú y.
   MỖI MÓN từ vựng = cột biển + đĩa màu + ❓ đặt trước chuồng / bảng; anchors tự khớp theo TỪ (reg[khu][từ]), chỗ đứng cách ~1,6 m.
   CON THÚ (≈ 37 con, 25 loài): mỗi loài 1 mẫu khối low-poly dựng từ các khối nguyên thuỷ gộp 1 lần có MÀU ĐỈNH (vertexColors) → mỗi bộ phận chỉ 1 lần vẽ:
     thân · đầu (gật / quay) · đuôi (vẫy) · chân (2 cặp chéo, đi nước kiệu) · cánh / vây (vỗ). Hình học dùng chung giữa các con cùng loài (clone nhẹ). Con vật nằm trong P.dyn, flag = true;
     di chuyển theo quỹ đạo elip trong chuồng (TICKS, theo thời gian thật), chỉ chạy khi đang ở trong sở thú. Mọi vật khác là khối tĩnh (gộp khối). */
const ZOO_HALL = (function () {
  let A = null;
  // ================= BỘ DỰNG THÚ (khối nguyên thuỷ gộp, màu đỉnh) =================
  const U = {}, GEO = {};
  const unit = t => U[t] || (U[t] = t === "s" ? new THREE.SphereGeometry(1, 9, 7) : t === "c" ? new THREE.CylinderGeometry(1, 1, 1, 8) : t === "k" ? new THREE.ConeGeometry(1, 1, 8) : new THREE.BoxGeometry(1, 1, 1));
  const pS = (c, x, y, z, a, b, d, rx, ry, rz) => ["s", c, x, y, z, a, b == null ? a : b, d == null ? a : d, rx || 0, ry || 0, rz || 0];   // ellipsoid: bán kính a, b, d
  const pC = (c, x, y, z, r, h, rx, ry, rz) => ["c", c, x, y, z, r, h, r, rx || 0, ry || 0, rz || 0];   // trụ: bán kính r, cao h (trục y)
  const pE = (c, x, y, z, a, h, d, rx, ry, rz) => ["c", c, x, y, z, a, h, d, rx || 0, ry || 0, rz || 0];   // trụ elip (vòng đai quanh thân)
  const pK = (c, x, y, z, r, h, rx, ry, rz) => ["k", c, x, y, z, r, h, r, rx || 0, ry || 0, rz || 0];   // nón: đỉnh ở +y
  const pX = (c, x, y, z, w, h, d, rx, ry, rz) => ["b", c, x, y, z, w, h, d, rx || 0, ry || 0, rz || 0];
  let VM = null;
  function build(list) {   // gộp danh sách khối thành 1 hình có màu đỉnh
    let nv = 0, ni = 0; const gs = list.map(r => { const g = unit(r[0]); nv += g.attributes.position.count; ni += g.index.count; return g; });
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Float32Array(nv * 3), idx = new Uint16Array(ni);
    const q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Color(); let ov = 0, oi = 0;
    list.forEach((r, k) => { const g = gs[k], P = g.attributes.position, N = g.attributes.normal, I = g.index; e.set(r[8], r[9], r[10]); q.setFromEuler(e); c.set(r[1]);
      for (let i = 0; i < P.count; i++) { v.set(P.getX(i) * r[5], P.getY(i) * r[6], P.getZ(i) * r[7]).applyQuaternion(q); const o = (ov + i) * 3; pos[o] = v.x + r[2]; pos[o + 1] = v.y + r[3]; pos[o + 2] = v.z + r[4];
        n.set(N.getX(i) / r[5], N.getY(i) / r[6], N.getZ(i) / r[7]).normalize().applyQuaternion(q); nor[o] = n.x; nor[o + 1] = n.y; nor[o + 2] = n.z; col[o] = c.r; col[o + 1] = c.g; col[o + 2] = c.b; }
      for (let i = 0; i < I.count; i++) idx[oi + i] = I.getX(i) + ov; ov += P.count; oi += I.count; });
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeBoundingSphere(); return geo;
  }
  // ---- thú 4 chân dùng chung: chân đi nước kiệu (2 cặp chéo quanh hông), đầu gật, đuôi vẫy ----
  function quad(o) {
    const c = o.c, L = o.L, W = o.W, H = o.H, lh = o.lh, by = lh + H / 2, lr = o.lr || W * 0.13, lc = o.lc || c, hr = o.hr, hy = o.hy == null ? H * 0.3 : o.hy, hz = o.hz == null ? L * 0.22 : o.hz;
    const body = [pS(c, 0, by, 0, W / 2, H / 2, L / 2)]; if (o.belly) body.push(pS(o.belly, 0, by - H * 0.2, 0.02, W * 0.47, H * 0.36, L * 0.46)); if (o.body) body.push(...o.body(by));
    const lx = W * 0.3, lz = L * 0.32, lg = (sx, sz) => [pC(lc, sx * lx, -lh / 2, sz * lz, lr, lh + 0.02), pX(o.hoof || 0x4a3a2a, sx * lx, -lh + 0.03, sz * lz + 0.02, lr * 2.1, 0.06, lr * 2.5)];
    const head = [pS(o.hc || c, 0, hy, hz, hr, hr * 0.95, hr * 1.05), pS(0x1a1a1a, hr * 0.55, hy + hr * 0.25, hz + hr * 0.72, hr * 0.15), pS(0x1a1a1a, -hr * 0.55, hy + hr * 0.25, hz + hr * 0.72, hr * 0.15)];
    if (o.neck) head.push(pC(c, 0, hy / 2, hz / 2 - 0.02, o.neck.r, Math.hypot(hy, hz) + 0.1, Math.atan2(hz, hy)));
    if (o.snout) { const sl = o.snout.l || 0.5; head.push(pS(o.snout.c || o.belly || c, 0, hy - hr * 0.3, hz + hr * 0.8, hr * 0.5 * (o.snout.w || 1), hr * 0.4, hr * sl), pS(0x1a1a1a, 0, hy - hr * 0.2, hz + hr * 0.8 + hr * sl * 0.95, hr * 0.13)); }
    if (o.ears) head.push(pS(o.ears.c || c, hr * 0.72, hy + hr * 0.8, hz - hr * 0.1, o.ears.r, o.ears.r, o.ears.r * 0.4), pS(o.ears.c || c, -hr * 0.72, hy + hr * 0.8, hz - hr * 0.1, o.ears.r, o.ears.r, o.ears.r * 0.4));
    if (o.head) head.push(...o.head(hy, hz, hr));
    const tl = o.tl || 0.6, ta = o.ta == null ? 0.7 : o.ta, tail = [pC(o.tc || c, 0, -Math.cos(ta) * tl / 2, -Math.sin(ta) * tl / 2, o.tr || 0.035, tl, Math.PI + ta)]; if (o.tuft) tail.push(pS(o.tuft, 0, -Math.cos(ta) * tl, -Math.sin(ta) * tl, (o.tr || 0.035) * 2.2));
    return { move: o.move || "walk", gait: o.gait || 5, parts: { body: { piv: [0, 0, 0], l: body }, head: { piv: [0, o.neck ? by + H * 0.25 : by + H * 0.1, o.neck ? L * 0.38 : L * 0.42], l: head, a: "head" }, tail: { piv: [0, by + H * 0.25, -L * 0.47], l: tail, a: "tail" }, legA: { piv: [0, lh, 0], l: [...lg(-1, 1), ...lg(1, -1)], a: "legA" }, legB: { piv: [0, lh, 0], l: [...lg(1, 1), ...lg(-1, -1)], a: "legB" } } };
  }
  const ringsAlong = (c, by, W, H, L, z0, z1, step, th) => { const r = []; for (let z = z0; z <= z1 + 1e-6; z += step) { const f = Math.sqrt(Math.max(0.05, 1 - (z / (L / 2)) * (z / (L / 2)))); r.push(pE(c, 0, by, z, W / 2 * f * 1.04, th || 0.07, H / 2 * f * 1.04, Math.PI / 2, 0, 0)); } return r; };   // sọc vắt ngang thân
  const SPEC = {
    lion: () => quad({ L: 1.7, W: 0.62, H: 0.7, lh: 0.5, c: 0xd9a441, belly: 0xeed9a0, hr: 0.27, hy: 0.22, hz: 0.3, snout: { c: 0xeed9a0, l: 0.5 }, ears: { r: 0.08 }, tl: 0.9, tuft: 0x7a3e0e, tc: 0xd9a441, gait: 5, head: (hy, hz, hr) => [pS(0x8a4b12, 0, hy - 0.03, hz - 0.3, hr * 1.6, hr * 1.6, hr * 1.1)] }),
    elephant: () => quad({ L: 2.3, W: 1.2, H: 1.25, lh: 0.95, c: 0x9aa0a6, lr: 0.28, hoof: 0xcfc8b8, hr: 0.5, hy: 0.15, hz: 0.58, tl: 0.9, tr: 0.045, tuft: 0x7d848a, gait: 3.2, head: (hy, hz, hr) => [pS(0xaab0b6, 0.58, hy + 0.05, hz - 0.28, 0.05, 0.46, 0.4), pS(0xaab0b6, -0.58, hy + 0.05, hz - 0.28, 0.05, 0.46, 0.4), pK(0x9aa0a6, 0, hy - 0.45, hz + 0.5, 0.2, 1.05, Math.PI, 0, 0), pS(0x8e949a, 0, hy - 0.96, hz + 0.55, 0.15, 0.1, 0.15), pK(0xf1e9d8, 0.28, hy - 0.32, hz + 0.45, 0.05, 0.5, 1.17, 0, -0.15), pK(0xf1e9d8, -0.28, hy - 0.32, hz + 0.45, 0.05, 0.5, 1.17, 0, 0.15)] }),
    giraffe: () => { const H = 0.75, lh = 1.6, by = lh + H / 2, sps = []; [[0.1, 0.2, 0.2], [-0.15, 0.1, 0.5], [0.3, -0.1, -0.2], [-0.35, -0.05, -0.1], [0.5, 0.15, 0.7], [-0.55, 0.2, 0.3]].forEach(([z, dy, s], i) => { const f = Math.sqrt(Math.max(0.1, 1 - (z / 0.7) * (z / 0.7) - (dy / 0.375) * (dy / 0.375))); [-1, 1].forEach(sx => sps.push(pS(0xa0601c, sx * 0.25 * f, by + dy, z, 0.04, 0.1, 0.12))); });
      return quad({ L: 1.4, W: 0.5, H, lh, c: 0xe8b84a, lc: 0xe8b84a, lr: 0.065, belly: 0xf6e3a8, hr: 0.15, hy: 1.9, hz: 0.7, neck: { r: 0.11 }, snout: { c: 0xf6e3a8, l: 0.7 }, ears: { r: 0.06 }, tl: 0.8, tr: 0.025, tuft: 0x6d4c41, gait: 3.5, body: () => sps,
        head: (hy, hz, hr) => [pC(0x8a5a2b, 0.06, hy + 0.2, hz - 0.05, 0.022, 0.2), pS(0x4a3a2a, 0.06, hy + 0.31, hz - 0.05, 0.035), pC(0x8a5a2b, -0.06, hy + 0.2, hz - 0.05, 0.022, 0.2), pS(0x4a3a2a, -0.06, hy + 0.31, hz - 0.05, 0.035), pS(0xa0601c, 0.1, hy * 0.5, hz * 0.5, 0.04, 0.12, 0.05), pS(0xa0601c, -0.09, hy * 0.75, hz * 0.75, 0.04, 0.1, 0.05)] }); },
    zebra: () => quad({ L: 1.5, W: 0.5, H: 0.7, lh: 0.8, c: 0xf8f9fa, lr: 0.055, hoof: 0x212529, hr: 0.19, hy: 0.55, hz: 0.55, neck: { r: 0.1 }, snout: { c: 0x3a3a3a, l: 0.8 }, tl: 0.7, tr: 0.03, tuft: 0x212529, gait: 4.5, body: by => ringsAlong(0x212529, by, 0.5, 0.7, 1.5, -0.6, 0.6, 0.22),
      head: (hy, hz, hr) => [pK(0xf8f9fa, 0.1, hy + hr * 1.1, hz - 0.05, 0.05, 0.16), pK(0xf8f9fa, -0.1, hy + hr * 1.1, hz - 0.05, 0.05, 0.16), pX(0x212529, 0, hy * 0.5, hz * 0.5 - 0.1, 0.05, Math.hypot(hy, hz) * 0.9, 0.14, Math.atan2(hz, hy), 0, 0), pX(0x212529, 0, hy + 0.12, hz - 0.1, 0.05, 0.08, 0.2)] }),
    rhino: () => quad({ L: 2.0, W: 0.9, H: 1.0, lh: 0.5, c: 0x868e96, lr: 0.2, hr: 0.4, hy: 0.0, hz: 0.65, snout: { l: 0.7, w: 1.2 }, tl: 0.5, tr: 0.03, tuft: 0x666d74, gait: 3.8, head: (hy, hz, hr) => [pK(0xece6d6, 0, hy + hr * 0.55, hz + hr * 1.1, 0.1, 0.5, 0.6, 0, 0), pK(0xece6d6, 0, hy + hr * 0.6, hz + hr * 0.5, 0.06, 0.25, 0.3, 0, 0), pK(0x868e96, 0.2, hy + hr * 0.95, hz - 0.1, 0.08, 0.2, 0, 0, -0.3), pK(0x868e96, -0.2, hy + hr * 0.95, hz - 0.1, 0.08, 0.2, 0, 0, 0.3)] }),
    hippo: () => quad({ L: 1.9, W: 1.25, H: 1.0, lh: 0.3, c: 0x9b8a99, lr: 0.25, hoof: 0x7a6a78, hr: 0.5, hy: 0.05, hz: 0.6, snout: { c: 0xa99aa8, l: 0.75, w: 1.5 }, tl: 0.3, tr: 0.03, gait: 2.5, move: "swimstill", head: (hy, hz, hr) => [pS(0x9b8a99, 0.28, hy + 0.45, hz + 0.1, 0.1), pS(0x9b8a99, -0.28, hy + 0.45, hz + 0.1, 0.1), pS(0x1a1a1a, 0.28, hy + 0.5, hz + 0.18, 0.04), pS(0x1a1a1a, -0.28, hy + 0.5, hz + 0.18, 0.04), pS(0xd9a8c0, 0.15, hy + 0.0, hz + 0.9, 0.05), pS(0xd9a8c0, -0.15, hy + 0.0, hz + 0.9, 0.05)] }),
    monkey: () => quad({ L: 0.5, W: 0.3, H: 0.38, lh: 0.28, c: 0x8d5a2b, belly: 0xd6b17c, lr: 0.045, hr: 0.14, hy: 0.2, hz: 0.18, tl: 0.7, tr: 0.025, ta: 1.2, tuft: 0x8d5a2b, gait: 7, head: (hy, hz, hr) => [pS(0xe2c08d, 0, hy - 0.02, hz + 0.1, 0.1, 0.09, 0.06), pS(0x8d5a2b, 0.14, hy + 0.04, hz - 0.02, 0.05), pS(0x8d5a2b, -0.14, hy + 0.04, hz - 0.02, 0.05)] }),
    tiger: () => quad({ L: 1.6, W: 0.55, H: 0.62, lh: 0.45, c: 0xf08c00, belly: 0xfff3e0, hr: 0.25, hy: 0.15, hz: 0.3, snout: { c: 0xfff3e0, l: 0.5 }, ears: { r: 0.07 }, tl: 0.85, tuft: 0x212529, gait: 5, body: by => ringsAlong(0x212529, by, 0.55, 0.62, 1.6, -0.6, 0.6, 0.24, 0.06),
      head: (hy, hz, hr) => [pX(0x212529, 0.12, hy + hr * 0.45, hz + hr * 0.7, 0.07, 0.025, 0.05), pX(0x212529, -0.12, hy + hr * 0.45, hz + hr * 0.7, 0.07, 0.025, 0.05), pX(0x212529, 0, hy + hr * 0.85, hz + 0.05, 0.05, 0.1, 0.03)] }),
    panda: () => quad({ L: 1.0, W: 0.75, H: 0.75, lh: 0.3, c: 0xf8f9fa, lc: 0x212529, hoof: 0x212529, lr: 0.15, hr: 0.35, hy: 0.18, hz: 0.3, tl: 0.14, tr: 0.06, gait: 4, body: by => [pE(0x212529, 0, by, 0.28, 0.375 * 0.93, 0.18, 0.375 * 0.93, Math.PI / 2, 0, 0)],
      head: (hy, hz, hr) => [pS(0x212529, 0.26, hy + 0.3, hz - 0.05, 0.11), pS(0x212529, -0.26, hy + 0.3, hz - 0.05, 0.11), pS(0x212529, 0.14, hy + 0.09, hz + 0.3, 0.09, 0.12, 0.05), pS(0x212529, -0.14, hy + 0.09, hz + 0.3, 0.09, 0.12, 0.05), pS(0x212529, 0, hy - 0.06, hz + 0.37, 0.06, 0.045, 0.045)] }),
    polarbear: () => quad({ L: 1.8, W: 0.8, H: 0.85, lh: 0.5, c: 0xf4f6f8, lr: 0.17, hoof: 0x2a2a2a, hr: 0.34, hy: 0.2, hz: 0.4, snout: { c: 0xf4f6f8, l: 0.55 }, tl: 0.15, tr: 0.05, gait: 3.5, head: (hy, hz, hr) => [pS(0xf4f6f8, 0.24, hy + 0.3, hz - 0.05, 0.08), pS(0xf4f6f8, -0.24, hy + 0.3, hz - 0.05, 0.08), pS(0x1a1a1a, 0, hy - 0.04, hz + 0.57, 0.07, 0.05, 0.05)] }),
    cow: () => quad({ L: 1.7, W: 0.72, H: 0.85, lh: 0.65, c: 0xf8f9fa, lr: 0.09, hr: 0.3, hy: 0.15, hz: 0.42, snout: { c: 0xffb8b8, l: 0.45, w: 1.2 }, ears: { r: 0.11, c: 0x212529 }, tl: 0.8, tuft: 0x212529, gait: 4,
      body: by => [pS(0x212529, 0.33, by + 0.12, 0.25, 0.05, 0.2, 0.22), pS(0x212529, -0.3, by + 0.15, -0.3, 0.05, 0.2, 0.24), pS(0x212529, -0.32, by - 0.05, 0.4, 0.05, 0.14, 0.16), pS(0x212529, 0.3, by + 0.2, -0.25, 0.05, 0.14, 0.16), pS(0xffb8b8, 0, 0.62, -0.3, 0.12, 0.1, 0.14)],
      head: (hy, hz, hr) => [pK(0xf1e9d8, 0.16, hy + 0.3, hz - 0.05, 0.035, 0.2, 0, 0, -0.6), pK(0xf1e9d8, -0.16, hy + 0.3, hz - 0.05, 0.035, 0.2, 0, 0, 0.6), pS(0x212529, 0.12, hy + 0.2, hz + 0.1, 0.1, 0.07, 0.1)] }),
    sheep: () => quad({ L: 0.9, W: 0.55, H: 0.55, lh: 0.4, c: 0xfaf3e6, lc: 0x3a3a3a, hoof: 0x222222, lr: 0.04, hc: 0x3a3a3a, hr: 0.16, hy: 0.15, hz: 0.42, ears: { r: 0.08, c: 0x3a3a3a }, tl: 0.14, tr: 0.06, tc: 0xfaf3e6, gait: 5, body: by => [pS(0xfffaf0, 0.18, by + 0.14, 0.2, 0.22), pS(0xfffaf0, -0.18, by + 0.14, 0.2, 0.22), pS(0xfffaf0, 0.18, by + 0.14, -0.2, 0.22), pS(0xfffaf0, -0.18, by + 0.14, -0.2, 0.22), pS(0xfffaf0, 0, by + 0.2, 0, 0.26)], head: (hy, hz, hr) => [pS(0xfffaf0, 0, hy + hr * 0.9, hz - 0.02, 0.12)] }),
    goat: () => quad({ L: 1.0, W: 0.4, H: 0.5, lh: 0.5, c: 0xe9dcc3, lr: 0.04, hr: 0.16, hy: 0.2, hz: 0.38, snout: { c: 0xe9dcc3, l: 0.6 }, ears: { r: 0.07, c: 0xb59b78 }, tl: 0.2, ta: 0.2, tr: 0.04, gait: 5, body: by => [pS(0xb59b78, 0.19, by + 0.05, 0.0, 0.04, 0.16, 0.2), pS(0xb59b78, -0.19, by + 0.1, -0.25, 0.04, 0.14, 0.14)], head: (hy, hz, hr) => [pK(0x6b5a45, 0.07, hy + 0.2, hz - 0.1, 0.035, 0.3, -0.6, 0, -0.2), pK(0x6b5a45, -0.07, hy + 0.2, hz - 0.1, 0.035, 0.3, -0.6, 0, 0.2), pK(0xe9dcc3, 0, hy - 0.2, hz + 0.1, 0.04, 0.15, Math.PI, 0, 0)] }),
    // ---- chim & thú đặc biệt (bộ phận riêng) ----
    penguin: () => ({ move: "waddle", gait: 7, parts: {
      body: { piv: [0, 0, 0], l: [pS(0x212529, 0, 0.42, 0, 0.2, 0.38, 0.18), pS(0xf8f9fa, 0, 0.4, 0.07, 0.15, 0.3, 0.11), pS(0x212529, 0, 0.8, 0.02, 0.13), pS(0xffffff, 0.06, 0.83, 0.12, 0.035), pS(0xffffff, -0.06, 0.83, 0.12, 0.035), pS(0x111111, 0.06, 0.83, 0.15, 0.018), pS(0x111111, -0.06, 0.83, 0.15, 0.018), pK(0xfd7e14, 0, 0.78, 0.15, 0.035, 0.12, Math.PI / 2, 0, 0), pX(0xfd7e14, 0.08, 0.015, 0.08, 0.1, 0.03, 0.16), pX(0xfd7e14, -0.08, 0.015, 0.08, 0.1, 0.03, 0.16)] },
      flipL: { piv: [-0.19, 0.6, 0], l: [pS(0x212529, -0.04, -0.14, 0, 0.05, 0.18, 0.1, 0, 0, 0.15)], a: "wingL" }, flipR: { piv: [0.19, 0.6, 0], l: [pS(0x212529, 0.04, -0.14, 0, 0.05, 0.18, 0.1, 0, 0, -0.15)], a: "wingR" } } }),
    seal: () => ({ move: "walkslow", gait: 2, parts: {
      body: { piv: [0, 0, 0], l: [pS(0x7b8794, 0, 0.3, -0.05, 0.3, 0.28, 0.8), pS(0xb8c2cc, 0, 0.2, 0.0, 0.24, 0.2, 0.7), pS(0x66707d, 0.32, 0.14, 0.4, 0.2, 0.04, 0.1, 0, -0.5, 0.2), pS(0x66707d, -0.32, 0.14, 0.4, 0.2, 0.04, 0.1, 0, 0.5, -0.2)] },
      head: { piv: [0, 0.42, 0.62], l: [pS(0x7b8794, 0, 0.04, 0.12, 0.2, 0.19, 0.22), pS(0xb8c2cc, 0, -0.03, 0.3, 0.1, 0.08, 0.1), pS(0x1a1a1a, 0, 0.0, 0.39, 0.035), pS(0x111111, 0.09, 0.1, 0.22, 0.03), pS(0x111111, -0.09, 0.1, 0.22, 0.03), pX(0xdddddd, 0.1, -0.02, 0.35, 0.18, 0.006, 0.006), pX(0xdddddd, -0.1, -0.02, 0.35, 0.18, 0.006, 0.006)], a: "head" },
      tail: { piv: [0, 0.3, -0.8], l: [pS(0x66707d, 0.12, 0, -0.12, 0.14, 0.035, 0.14), pS(0x66707d, -0.12, 0, -0.12, 0.14, 0.035, 0.14)], a: "tail" } } }),
    chicken: () => ({ move: "walk", gait: 8, parts: {
      body: { piv: [0, 0, 0], l: [pS(0xf8f9fa, 0, 0.36, 0, 0.17, 0.18, 0.26), pS(0xeceff1, 0.12, 0.36, -0.02, 0.05, 0.12, 0.2), pS(0xeceff1, -0.12, 0.36, -0.02, 0.05, 0.12, 0.2), pC(0xfab005, 0.06, 0.14, 0, 0.015, 0.28), pC(0xfab005, -0.06, 0.14, 0, 0.015, 0.28), pX(0xfab005, 0.06, 0.012, 0.04, 0.08, 0.02, 0.12), pX(0xfab005, -0.06, 0.012, 0.04, 0.08, 0.02, 0.12)] },
      head: { piv: [0, 0.5, 0.2], l: [pS(0xf8f9fa, 0, 0.14, 0.06, 0.08), pK(0xfab005, 0, 0.12, 0.17, 0.03, 0.08, Math.PI / 2, 0, 0), pS(0xe03131, 0, 0.23, 0.05, 0.025, 0.05, 0.06), pS(0xe03131, 0, 0.06, 0.14, 0.02, 0.035, 0.02), pS(0x111111, 0.06, 0.16, 0.1, 0.015), pS(0x111111, -0.06, 0.16, 0.1, 0.015)], a: "peck" },
      tail: { piv: [0, 0.42, -0.22], l: [pK(0xe9ecef, 0, 0.12, -0.05, 0.07, 0.28, -0.6, 0, 0), pK(0xb08968, 0.04, 0.1, -0.04, 0.04, 0.2, -0.7, 0, -0.2)], a: "tail" } } }),
    duck: () => ({ move: "swim", gait: 3, parts: {
      body: { piv: [0, 0, 0], l: [pS(0xffe066, 0, 0.2, 0, 0.18, 0.15, 0.26), pS(0xfcc419, 0.14, 0.24, -0.02, 0.04, 0.1, 0.18), pS(0xfcc419, -0.14, 0.24, -0.02, 0.04, 0.1, 0.18)] },
      head: { piv: [0, 0.32, 0.18], l: [pS(0xffe066, 0, 0.08, 0.04, 0.095), pS(0xfd7e14, 0, 0.05, 0.14, 0.05, 0.02, 0.08), pS(0x111111, 0.06, 0.11, 0.09, 0.015), pS(0x111111, -0.06, 0.11, 0.09, 0.015)], a: "head" },
      tail: { piv: [0, 0.27, -0.24], l: [pK(0xfcc419, 0, 0.05, -0.04, 0.05, 0.14, -1.0, 0, 0)], a: "tail" } } }),
    rabbit: () => ({ move: "hop", gait: 6, parts: {
      body: { piv: [0, 0, 0], l: [pS(0xf1f3f5, 0, 0.27, 0, 0.15, 0.17, 0.23), pS(0xf1f3f5, 0.12, 0.17, -0.12, 0.06, 0.1, 0.14), pS(0xf1f3f5, -0.12, 0.17, -0.12, 0.06, 0.1, 0.14), pS(0xffffff, 0, 0.28, -0.25, 0.06), pS(0xe3d6cf, 0.07, 0.07, 0.17, 0.035, 0.07, 0.04), pS(0xe3d6cf, -0.07, 0.07, 0.17, 0.035, 0.07, 0.04)] },
      head: { piv: [0, 0.4, 0.2], l: [pS(0xf1f3f5, 0, 0, 0.04, 0.1, 0.095, 0.11), pS(0xf1f3f5, 0.05, 0.2, -0.01, 0.03, 0.14, 0.045, -0.2, 0, -0.15), pS(0xf1f3f5, -0.05, 0.2, -0.01, 0.03, 0.14, 0.045, -0.2, 0, 0.15), pS(0xffb3c6, 0.05, 0.19, 0.0, 0.015, 0.1, 0.02, -0.2, 0, -0.15), pS(0xffb3c6, -0.05, 0.19, 0.0, 0.015, 0.1, 0.02, -0.2, 0, 0.15), pS(0xff8fab, 0, -0.01, 0.145, 0.02), pS(0x111111, 0.06, 0.04, 0.1, 0.015), pS(0x111111, -0.06, 0.04, 0.1, 0.015)], a: "head" } } }),
    parrot: () => ({ move: "perch", gait: 3, parts: {
      body: { piv: [0, 0, 0], l: [pS(0xe03131, 0, 0.5, 0, 0.13, 0.22, 0.12), pS(0xff8787, 0, 0.47, 0.05, 0.1, 0.17, 0.07), pC(0x868e96, 0.04, 0.14, 0, 0.012, 0.28), pC(0x868e96, -0.04, 0.14, 0, 0.012, 0.28)] },
      head: { piv: [0, 0.74, 0.03], l: [pS(0xe03131, 0, 0.02, 0, 0.09), pS(0xf8f9fa, 0.065, 0.03, 0.06, 0.035), pS(0xf8f9fa, -0.065, 0.03, 0.06, 0.035), pS(0x111111, 0.07, 0.03, 0.085, 0.017), pS(0x111111, -0.07, 0.03, 0.085, 0.017), pS(0xece6d6, 0, -0.02, 0.1, 0.045, 0.05, 0.055), pK(0x555555, 0, -0.06, 0.1, 0.025, 0.05, Math.PI, 0, 0)], a: "head" },
      wingL: { piv: [-0.12, 0.62, 0], l: [pS(0x1c7ed6, -0.03, -0.14, -0.02, 0.04, 0.22, 0.1), pS(0xfcc419, -0.03, -0.12, -0.02, 0.042, 0.1, 0.1)], a: "wingL" }, wingR: { piv: [0.12, 0.62, 0], l: [pS(0x1c7ed6, 0.03, -0.14, -0.02, 0.04, 0.22, 0.1), pS(0xfcc419, 0.03, -0.12, -0.02, 0.042, 0.1, 0.1)], a: "wingR" },
      tail: { piv: [0, 0.36, -0.08], l: [pC(0x1c7ed6, 0, -0.22, -0.06, 0.03, 0.5, Math.PI + 0.25), pC(0xfcc419, 0.03, -0.2, -0.05, 0.02, 0.42, Math.PI + 0.25), pC(0xe03131, -0.03, -0.2, -0.05, 0.02, 0.42, Math.PI + 0.25)], a: "tail" } } }),
    peacock: () => { const fan = []; for (let i = -6; i <= 6; i++) { const a = i * 0.24, sx = Math.sin(a), cy = Math.cos(a); fan.push(pC(i % 2 ? 0x2f9e44 : 0x37b24d, sx * 0.6, 0.3 + cy * 0.6, -0.12, 0.018, 1.2, 0, 0, -a), pS(0x1c7ed6, sx * 1.12, 0.3 + cy * 1.12, -0.1, 0.1, 0.13, 0.025, 0, 0, -a), pS(0x15aabf, sx * 1.12, 0.3 + cy * 1.12, -0.085, 0.055, 0.075, 0.025, 0, 0, -a), pS(0xfab005, sx * 1.12, 0.3 + cy * 1.12, -0.07, 0.025, 0.035, 0.025, 0, 0, -a)); }
      return { move: "walkslow", gait: 3, parts: {
        body: { piv: [0, 0, 0], l: [pS(0x1c7ed6, 0, 0.55, 0, 0.2, 0.2, 0.35), pS(0x15aabf, 0, 0.5, 0.1, 0.15, 0.14, 0.25), pC(0x1c7ed6, 0, 0.78, 0.3, 0.05, 0.4, 0.25), pC(0x868e96, 0.07, 0.25, 0, 0.012, 0.5), pC(0x868e96, -0.07, 0.25, 0, 0.012, 0.5), pS(0x2f9e44, 0, 0.6, -0.3, 0.14, 0.1, 0.2)] },
        head: { piv: [0, 0.98, 0.36], l: [pS(0x1c7ed6, 0, 0, 0, 0.07), pK(0xe8d4a8, 0, -0.02, 0.09, 0.025, 0.07, Math.PI / 2, 0, 0), pC(0x222222, 0, 0.1, -0.01, 0.006, 0.14), pS(0x15aabf, 0, 0.18, -0.01, 0.022), pC(0x222222, 0.03, 0.1, -0.01, 0.006, 0.12, 0, 0, -0.3), pS(0x15aabf, 0.06, 0.17, -0.01, 0.02), pC(0x222222, -0.03, 0.1, -0.01, 0.006, 0.12, 0, 0, 0.3), pS(0x15aabf, -0.06, 0.17, -0.01, 0.02), pS(0xffffff, 0.04, 0.02, 0.05, 0.016), pS(0x111111, 0.045, 0.02, 0.065, 0.01)], a: "head" },
        fan: { piv: [0, 0.5, -0.3], l: fan, a: "fan" } } }; },
    flamingo: () => ({ move: "walkslow", gait: 2, parts: {
      body: { piv: [0, 0, 0], l: [pS(0xf783ac, 0, 1.0, 0, 0.2, 0.18, 0.3), pS(0xf06595, 0.17, 1.0, -0.05, 0.04, 0.12, 0.2), pS(0xf06595, -0.17, 1.0, -0.05, 0.04, 0.12, 0.2), pC(0xe64980, 0.06, 0.5, 0, 0.012, 1.0), pC(0xe64980, -0.06, 0.5, 0.0, 0.012, 1.0), pX(0xe64980, 0.06, 0.01, 0.04, 0.07, 0.02, 0.1), pX(0xe64980, -0.06, 0.01, 0.04, 0.07, 0.02, 0.1)] },
      head: { piv: [0, 1.06, 0.25], l: [pC(0xf783ac, 0, 0.17, 0.04, 0.035, 0.36, 0.25), pC(0xf783ac, 0, 0.45, 0.1, 0.032, 0.3, -0.3), pS(0xf783ac, 0, 0.66, 0.15, 0.058), pK(0xfce4ec, 0, 0.63, 0.24, 0.032, 0.12, Math.PI / 2 + 0.6, 0, 0), pK(0x212529, 0, 0.58, 0.28, 0.026, 0.06, Math.PI / 2 + 1.0, 0, 0), pS(0x111111, 0.05, 0.69, 0.18, 0.014)], a: "head" } } }),
    eagle: () => ({ move: "perch", gait: 3, parts: {
      body: { piv: [0, 0, 0], l: [pS(0x6d4c41, 0, 0.45, 0, 0.18, 0.3, 0.16), pS(0xa1887f, 0, 0.42, 0.06, 0.12, 0.2, 0.08), pK(0xf8f9fa, 0, 0.25, -0.13, 0.09, 0.35, Math.PI + 0.3, 0, 0), pC(0xfab005, 0.06, 0.06, 0.02, 0.015, 0.12), pC(0xfab005, -0.06, 0.06, 0.02, 0.015, 0.12)] },
      head: { piv: [0, 0.76, 0.05], l: [pS(0xf8f9fa, 0, 0.03, 0, 0.11), pK(0xfab005, 0, 0.0, 0.12, 0.04, 0.12, Math.PI / 2 + 0.5, 0, 0), pS(0xffd43b, 0.07, 0.06, 0.07, 0.03), pS(0x111111, 0.08, 0.06, 0.09, 0.015), pS(0xffd43b, -0.07, 0.06, 0.07, 0.03), pS(0x111111, -0.08, 0.06, 0.09, 0.015)], a: "head" },
      wingL: { piv: [-0.15, 0.68, 0], l: [pS(0x5d4037, -0.1, -0.2, -0.02, 0.06, 0.3, 0.17, 0, 0, 0.2), pS(0x4e342e, -0.14, -0.35, -0.05, 0.05, 0.16, 0.13, 0, 0, 0.2)], a: "wingL" }, wingR: { piv: [0.15, 0.68, 0], l: [pS(0x5d4037, 0.1, -0.2, -0.02, 0.06, 0.3, 0.17, 0, 0, -0.2), pS(0x4e342e, 0.14, -0.35, -0.05, 0.05, 0.16, 0.13, 0, 0, -0.2)], a: "wingR" } } }),
    owl: () => ({ move: "perch", gait: 3, parts: {
      body: { piv: [0, 0, 0], l: [pS(0x8d6e63, 0, 0.4, 0, 0.2, 0.26, 0.18), pS(0xf1e3d3, 0, 0.38, 0.08, 0.14, 0.2, 0.09), pX(0xfd7e14, 0.06, 0.02, 0.05, 0.07, 0.03, 0.1), pX(0xfd7e14, -0.06, 0.02, 0.05, 0.07, 0.03, 0.1), pK(0x6d4c41, 0, 0.12, -0.14, 0.08, 0.25, Math.PI + 0.3, 0, 0)] },
      head: { piv: [0, 0.68, 0.02], l: [pS(0x8d6e63, 0, 0.04, 0, 0.19, 0.16, 0.17), pS(0xf1e3d3, 0.08, 0.03, 0.12, 0.09, 0.1, 0.03), pS(0xf1e3d3, -0.08, 0.03, 0.12, 0.09, 0.1, 0.03), pS(0xffd43b, 0.08, 0.04, 0.15, 0.06), pS(0x111111, 0.08, 0.04, 0.2, 0.03), pS(0xffd43b, -0.08, 0.04, 0.15, 0.06), pS(0x111111, -0.08, 0.04, 0.2, 0.03), pK(0xfd7e14, 0, -0.03, 0.17, 0.028, 0.07, Math.PI / 2, 0, 0), pK(0x6d4c41, 0.12, 0.2, 0, 0.04, 0.12, 0, 0, -0.4), pK(0x6d4c41, -0.12, 0.2, 0, 0.04, 0.12, 0, 0, 0.4)], a: "turn" } } }),
    snake: () => { const l = []; for (let i = 0; i < 18; i++) { const a = i * 0.72, r = 0.34 - i * 0.012, rad = 0.095 - i * 0.003; l.push(pS(i % 4 === 0 ? 0xfcc419 : (i % 2 ? 0x37b24d : 0x2b8a3e), Math.cos(a) * r, 0.1 + (i % 2) * 0.02, Math.sin(a) * r, rad)); } l.push(pC(0x37b24d, 0, 0.2, 0, 0.075, 0.28));
      return { move: "still", gait: 2, parts: { body: { piv: [0, 0, 0], l }, head: { piv: [0, 0.34, 0], l: [pS(0x37b24d, 0, 0, 0.05, 0.1, 0.075, 0.14), pS(0x111111, 0.06, 0.03, 0.12, 0.016), pS(0x111111, -0.06, 0.03, 0.12, 0.016), pX(0xe03131, 0, -0.02, 0.2, 0.012, 0.006, 0.1), pX(0xe03131, 0.02, -0.02, 0.27, 0.025, 0.006, 0.03)], a: "snake" } } }; },
    chameleon: () => { const t = []; for (let i = 0; i < 10; i++) { const a = i * 0.95, r = 0.13 - i * 0.01; t.push(pS(i % 2 ? 0x66bb2a : 0x7cc83a, Math.cos(a) * r * 0.2, Math.sin(a) * r + 0.02 - 0.0, -0.05 - i * 0.03, 0.04 - i * 0.003)); }
      return { move: "still", gait: 2, parts: { body: { piv: [0, 0, 0], l: [pS(0x66bb2a, 0, 0.22, 0, 0.09, 0.13, 0.2), pS(0xfd7e14, 0.08, 0.24, 0.0, 0.02, 0.04, 0.05), pS(0xfd7e14, -0.08, 0.2, 0.06, 0.02, 0.04, 0.05), pC(0x558b2f, 0.09, 0.12, 0.1, 0.018, 0.2, 0, 0, 0.4), pC(0x558b2f, -0.09, 0.12, 0.1, 0.018, 0.2, 0, 0, -0.4), pC(0x558b2f, 0.09, 0.12, -0.1, 0.018, 0.2, 0, 0, 0.4), pC(0x558b2f, -0.09, 0.12, -0.1, 0.018, 0.2, 0, 0, -0.4)] },
        head: { piv: [0, 0.3, 0.2], l: [pS(0x66bb2a, 0, 0, 0.05, 0.07, 0.08, 0.11), pK(0x8bc34a, 0, 0.1, -0.03, 0.05, 0.12, -0.25, 0, 0), pS(0x8bc34a, 0.07, 0.04, 0.05, 0.045), pS(0xfcc419, 0.1, 0.04, 0.07, 0.02), pS(0x111111, 0.11, 0.04, 0.08, 0.01), pS(0x8bc34a, -0.07, 0.04, 0.05, 0.045), pS(0xfcc419, -0.1, 0.04, 0.07, 0.02), pS(0x111111, -0.11, 0.04, 0.08, 0.01)], a: "turn" },
        tail: { piv: [0, 0.22, -0.2], l: t, a: "tail" } } }; }
  };
  const gparts = (name, spec) => GEO[name] || (GEO[name] = Object.keys(spec.parts).map(k => ({ k, geo: build(spec.parts[k].l), piv: spec.parts[k].piv, a: spec.parts[k].a })));
  function makeAnimal(name, scale) {   // 1 con: Group gốc + các bộ phận (pivot) – dùng chung hình học theo loài
    if (!VM) VM = new THREE.MeshLambertMaterial({ vertexColors: true });
    const spec = SPEC[name](), root = new THREE.Group(), pv = {}; root.scale.setScalar(scale || 1);
    gparts(name, spec).forEach(p => { const pg = new THREE.Group(); pg.position.set(p.piv[0], p.piv[1], p.piv[2]); const m = new THREE.Mesh(p.geo, VM); m.userData.flag = true; pg.add(m); root.add(pg); if (p.a) pv[p.a] = pg; });
    return { root, pv, move: spec.move, gait: spec.gait };
  }
  // ================= NỘI THẤT =================
  function furnish(P, g, cx, cz, W, D) {
    const S = P.room.solids, HW = W / 2, HD = D / 2, WOOD = 0xb08968, DWOOD = 0x7f5539, GREEN = 0x2f9e44, LG = 0x69db7c, DG = 0x2b8a3e, SOIL = 0x6b4a2f, STONE = 0xcfc8b8;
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
    const tilt = (m, rx, ry, rz) => { m.rotation.set(rx || 0, ry || 0, rz || 0); return m; };
    const flatM = (geo, m, x, z, y, sx, sz) => { const o = new THREE.Mesh(geo, m); o.rotation.x = -Math.PI / 2; o.position.set(cx + x, y, cz + z); o.scale.set(sx || 1, sz || 1, 1); o.userData.flat = true; g.add(o); return o; };
    const circG = new THREE.CircleGeometry(1, 36), disc = (r, c, x, z, y, sz) => flatM(circG, mat(c), x, z, y, r, sz ? r * sz : r);
    const rectF = (w, d, m, x, z, y, rep) => { const geo = new THREE.PlaneGeometry(w, d), uv = geo.attributes.uv; if (rep) for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / rep, uv.getY(i) * d / rep); return flatM(geo, typeof m === "number" ? mat(m) : m, x, z, y); };
    const tile = t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
    const frond = (x, y, z, a, len, wid, tl, c, th) => { const m = B(len, th || 0.05, wid, c, x + Math.cos(a) * len / 2 * Math.cos(tl), y + Math.sin(tl) * len / 2, z + Math.sin(a) * len / 2 * Math.cos(tl)); m.rotation.set(0, -a, tl); return m; };
    // ---- chất liệu hoạ tiết ----
    const speck = (base, cols, n, rep, emis) => new THREE.MeshLambertMaterial({ map: tile(skin(4, 4, 18, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { x.fillStyle = cols[i % cols.length]; x.fillRect((i * 0.618 * w * 9) % w, (i * 0.382 * h * 13) % h, 0.07 + (i % 3) * 0.04, 0.05 + (i % 2) * 0.05); } })), emissive: emis || 0x1a1a10 });
    const grassM = speck("#86c874", ["#79bd68", "#94d482", "#6fb35f", "#9ddc8a"], 260, 4, 0x1f3a1c), sandM = speck("#e8cf8a", ["#dbbf74", "#f0dca0", "#cfb066", "#f4e6b4"], 240, 4, 0x2e2610), jungM = speck("#4f9a4a", ["#3f8a3f", "#5fae55", "#356f35", "#78b85a"], 260, 4, 0x142a14), snowM = speck("#eef6ff", ["#ffffff", "#d8ebff", "#e3f1ff", "#cfe3f5"], 200, 4, 0x2b3a48), farmM = speck("#8ccf6a", ["#7bc35b", "#9bd87a", "#6fb852", "#c9e89a"], 220, 4, 0x1f3a14);
    const stoneM = new THREE.MeshLambertMaterial({ map: tile(skin(2, 2, 28, (x, w, h) => { x.fillStyle = "#e6d8b4"; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? "#dccb9f" : "#efe3c4"; x.fillRect(i * 0.5 + 0.02, j * 0.5 + 0.02, 0.46, 0.46); } x.strokeStyle = "#b5a37c"; x.lineWidth = 0.025; x.strokeRect(0, 0, w, h); })), emissive: 0x2a2616 });
    const waterT = tile(skin(4, 4, 24, (x, w, h) => { x.fillStyle = "#58b4f0"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 0.05; for (let k = 0; k < 6; k++) { x.beginPath(); for (let i = 0; i <= 16; i++) { const px = i * w / 16, py = (k + 0.5) * h / 6 + Math.sin(i * 1.57 + k) * 0.12; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); } }));
    const waterM = new THREE.MeshLambertMaterial({ map: waterT, emissive: 0x16466a });
    const iceM = new THREE.MeshLambertMaterial({ map: waterT, color: 0xbfe8ff, emissive: 0x2a5a7a });
    const wallT = tile(skin(4, 3.6, 28, (x, w, h) => { x.fillStyle = "#8fbf5a"; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? "#7aa94a" : "#a2cc6c"; x.fillRect(i * 0.25 + 0.015, 0, 0.22, h); x.fillStyle = "#6a9a3c"; for (let k = 1; k < 7; k++) x.fillRect(i * 0.25, k * 0.5, 0.25, 0.03); }
      for (let i = 0; i < 24; i++) { x.fillStyle = ["#ff6b6b", "#ffd43b", "#f783ac", "#ffffff"][i % 4]; x.beginPath(); x.arc((i * 0.7 * w * 5) % w, 0.3 + (i * 0.37 * h * 3) % (h - 0.6), 0.08, 0, 7); x.fill(); } }));
    const wallM = new THREE.MeshLambertMaterial({ map: wallT, emissive: 0x16240c });
    // ---- NỀN + trời ----
    g.children[0].material = grassM; grassM.map.repeat.set(W / 4, D / 4);
    { const gd = new THREE.Mesh(new THREE.CircleGeometry(72, 40), mat(0x7cc46a)); gd.rotation.x = -Math.PI / 2; gd.position.set(cx, -0.03, cz); gd.userData.flat = true; g.add(gd);
      const bt = tile(skin(94.2, 44, 7, (x, w, h) => { const sk = x.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, "#cfe8ff"); sk.addColorStop(0.55, "#bfe0ff"); sk.addColorStop(0.8, "#f1f8e8"); sk.addColorStop(1, "#eafaf0"); x.fillStyle = sk; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 9; i++) { x.fillStyle = "rgba(255,255,255,.85)"; const c0 = i * w / 9 + 2, cy = 8 + (i * 5 % 9); x.beginPath(); x.ellipse(c0, cy, 5, 1.4, 0, 0, 7); x.ellipse(c0 + 3, cy + 0.6, 3.5, 1.1, 0, 0, 7); x.ellipse(c0 - 3, cy + 0.7, 3, 1, 0, 0, 7); x.fill(); }
        [["#c9e6a0", 11, 0.5, 4], ["#a9d68a", 8, 1.7, 6], ["#8cc673", 6, 2.4, 8]].forEach(([c, amp, ph, cyc]) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 120; i++) { const px = i * w / 120; x.lineTo(px, h - 10 - amp * 0.5 - Math.sin(px / w * Math.PI * 2 * cyc + ph) * amp * 0.45 - Math.sin(px / w * Math.PI * 2 * cyc * 2 + ph) * amp * 0.12); } x.lineTo(w, h); x.fill(); });
        for (let i = 0; i < 40; i++) { const px = (i * 2.35) % w, ty = h - 7 + (i % 5) * 1.1; x.fillStyle = "#5e8c4c"; x.fillRect(px - 0.12, ty, 0.24, 1.4); x.fillStyle = i % 2 ? "#3f9a55" : "#4cae5f"; x.beginPath(); x.arc(px, ty - 0.2, 1 + (i % 3) * 0.3, 0, 7); x.fill(); } }));
      bt.repeat.set(4, 1); const bd = new THREE.Mesh(new THREE.CylinderGeometry(66, 66, 44, 48, 1, true), new THREE.MeshBasicMaterial({ map: bt, side: THREE.BackSide, fog: false })); bd.position.set(cx, 21, cz); bd.userData.flat = true; g.add(bd); }
    // ---- TƯỜNG RÀO TRE bao quanh + cổng vòm ra (tường nam có khe ở giữa) ----
    const wall = (len, x, z, ry) => { const geo = new THREE.BoxGeometry(len, 3.4, 1.2), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len / 4); const m = new THREE.Mesh(geo, wallM); m.position.set(cx + x, 1.7, cz + z); m.rotation.y = ry || 0; g.add(m);
      for (let i = 0; i < len / 1.5; i++) { const o = -len / 2 + 0.75 + i * 1.5, b = new THREE.Mesh(sphG(7), mat(i % 2 ? GREEN : DG)); b.scale.set(0.9, 0.55, 0.9); b.position.set(cx + x + (ry ? 0 : o), 3.55, cz + z + (ry ? o : 0)); g.add(b); } };
    wall(W, 0, -HD + 0.6, 0); wall(D, -HW + 0.6, 0, Math.PI / 2); wall(D, HW - 0.6, 0, Math.PI / 2); wall(W / 2 - 3.5, -(W / 4 + 1.75), HD - 0.6, 0); wall(W / 2 - 3.5, W / 4 + 1.75, HD - 0.6, 0);
    sol(0, -HD + 0.6, HW, 0.7); sol(-HW + 0.6, 0, 0.7, HD); sol(HW - 0.6, 0, 0.7, HD); sol(-(W / 4 + 1.75), HD - 0.6, W / 4 - 1.75, 0.7); sol(W / 4 + 1.75, HD - 0.6, W / 4 - 1.75, 0.7);
    [-3.5, 3.5].forEach(x => { B(0.6, 3.8, 0.6, 0xc92a2a, x, 1.9, HD - 0.6); sol(x, HD - 0.6, 0.35, 0.35); Cy(0.7, 0.7, 0.2, 0xfab005, x, 3.9, HD - 0.6, 12); });
    { const a = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.28, 7, 26, Math.PI), mat(0xc92a2a)); a.position.set(cx, 3.8, cz + HD - 0.6); g.add(a); const ex = textPlate("EXIT · LỐI RA  🐘", 4.2, 0.8, "#e8590c", "#fff8dc"); ex.position.set(cx, 8.0, cz + HD - 0.75); ex.rotation.y = Math.PI; g.add(ex); }
    // ---- LỐI ĐI ----
    const stonePath = (w, d, x, z) => rectF(w, d, stoneM, x, z, 0.035, 2);
    stonePath(4, 38, 0, 24.5); stonePath(4, 14, 0, 5.5); stonePath(76, 2.4, 0, 29.5); stonePath(3, 68, -10.5, -10); stonePath(3, 68, 10.5, -10); stonePath(30, 2.4, 0, -6); stonePath(18, 2.4, 0, -15);
    { const pz = flatM(new THREE.CircleGeometry(7, 44), stoneM, 0, -6, 0.037); const uv = pz.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) - 0.5) * 7, (uv.getY(i) - 0.5) * 7); const rg = new THREE.Mesh(new THREE.RingGeometry(6.6, 7.0, 44), mat(0xb5a37c)); rg.rotation.x = -Math.PI / 2; rg.position.set(cx, 0.04, cz - 6); rg.userData.flat = true; g.add(rg); }
    // ---- đèn lồng + ghế + thùng rác dọc lối ----
    const lamp = (x, z) => { Cy(0.07, 0.09, 2.6, DWOOD, x, 1.3, z); Sp(0.3, 0xffe066, x, 2.8, z); B(0.5, 0.08, 0.5, DWOOD, x, 3.15, z); sol(x, z, 0.15, 0.15); };
    [[-3.4, 40], [3.4, 40], [-3.4, 33], [3.4, 33], [-3.4, 24], [3.4, 24], [-3.4, 15], [3.4, 15], [-4, 3.5], [4, 3.5], [-8.2, -14.5], [8.2, -14.5], [-9.4, 27], [9.4, 27]].forEach(([x, z]) => lamp(x, z));
    const bench = (x, z, ry) => { const m = B(1.8, 0.1, 0.55, WOOD, x, 0.5, z), b2 = B(1.8, 0.5, 0.08, WOOD, x, 0.85, z + (ry ? 0.25 : -0.25)); [-0.75, 0.75].forEach(dx => B(0.1, 0.5, 0.45, DWOOD, x + dx, 0.25, z)); sol(x, z, 0.95, 0.35); };
    [[-4.6, -1.5], [4.6, -1.5], [-5.2, 12], [5.2, 12], [-5.2, 20], [5.2, 20]].forEach(([x, z], i) => bench(x, z, i % 2));
    // ---- trang trí chung: cây, đá ----
    const acacia = (x, z, s) => { Cy(0.14 * s, 0.22 * s, 3.2 * s, 0x7a5a3a, x, 1.6 * s, z, 7); Sp(1.9 * s, 0x6aa83e, x, 3.6 * s, z, 0.32, 9); Sp(1.3 * s, 0x7cba45, x + 0.9 * s, 3.4 * s, z + 0.4 * s, 0.3, 8); tilt(Cy(0.07 * s, 0.1 * s, 1.4 * s, 0x7a5a3a, x + 0.5 * s, 3.0 * s, z, 6), 0, 0, -0.9); };
    const tree = (x, z, s, c1, c2) => { Cy(0.3 * s, 0.45 * s, 3 * s, 0x6d4c41, x, 1.5 * s, z, 8); [[0, 3.6, 0, 1.8], [1.0, 3.1, 0.4, 1.3], [-0.9, 3.2, -0.3, 1.3], [0.2, 4.6, 0, 1.2]].forEach(([dx, dy, dz, r], k) => Sp(r * s, k % 2 ? (c1 || GREEN) : (c2 || DG), x + dx * s, dy * s, z + dz * s, 0.9, 8)); };
    const rock = (x, z, r, c, sy) => Sp(r, c || 0x9c968c, x, r * (sy || 0.5) * 0.6, z, sy || 0.6, 6, 1.2, 1);
    // ================= các chuồng: sàn + hàng rào =================
    const fenceH = (x0, x1, z, st) => { const n = Math.max(1, Math.round((x1 - x0) / 2)), dx = (x1 - x0) / n; for (let i = 0; i <= n; i++) B(st.pw, st.ph, st.pw, st.col, x0 + i * dx, st.ph / 2, z); st.rails.forEach(([y, c]) => B(x1 - x0, 0.09, 0.09, c || st.col, (x0 + x1) / 2, y, z)); sol((x0 + x1) / 2, z, (x1 - x0) / 2, 0.15); };
    const fenceV = (z0, z1, x, st) => { const n = Math.max(1, Math.round((z1 - z0) / 2)), dz = (z1 - z0) / n; for (let i = 0; i <= n; i++) B(st.pw, st.ph, st.pw, st.col, x, st.ph / 2, z0 + i * dz); st.rails.forEach(([y, c]) => B(0.09, 0.09, z1 - z0, c || st.col, x, y, (z0 + z1) / 2)); sol(x, (z0 + z1) / 2, 0.15, (z1 - z0) / 2); };
    const pen = (x0, x1, z0, z1, st) => { fenceH(x0, x1, z0, st); fenceH(x0, x1, z1, st); fenceV(z0, z1, x0, st); fenceV(z0, z1, x1, st); };
    const ST = { wood: { pw: 0.2, ph: 1.4, col: 0x8a5a2b, rails: [[0.5], [1.0]] }, jung: { pw: 0.22, ph: 1.5, col: 0x5c3d2e, rails: [[0.45], [0.95], [1.35]] }, white: { pw: 0.16, ph: 1.2, col: 0xf8f9fa, rails: [[0.4], [0.85]] }, glass: { pw: 0.14, ph: 1.4, col: 0x74c0fc, rails: [[0.15], [1.4]] }, net: { pw: 0.2, ph: 2.2, col: 0x868e96, rails: [[0.3], [1.0], [2.0]] } };
    const glassW = (x0, x1, z0, z1) => { const gm = mat(0xcdeeff, { transparent: true, opacity: 0.28, side: THREE.DoubleSide }); [[x1 - x0, 0, 0, (x0 + x1) / 2, z0], [x1 - x0, 0, 0, (x0 + x1) / 2, z1]].forEach(([w, , , x, z]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.2), gm); m.position.set(cx + x, 0.8, cz + z); m.userData.flat = true; g.add(m); }); [x0, x1].forEach(x => { const m = new THREE.Mesh(new THREE.PlaneGeometry(z1 - z0, 1.2), gm); m.rotation.y = Math.PI / 2; m.position.set(cx + x, 0.8, cz + (z0 + z1) / 2); m.userData.flat = true; g.add(m); }); };
    const reg = {}, ZC = { safari: 0xe8a317, jungle: 0x2b8a3e, polar: 0x1c7ed6, farm: 0xc2410c, birds: 0xd6336c, care: 0x7048e8 };
    const mark = (zone, w, sx, sz, tx, tz) => { B(0.09, 1.5, 0.09, DWOOD, sx, 0.75, sz); const d1 = Cy(0.45, 0.45, 0.05, 0xffffff, sx, 1.75, sz, 14); d1.rotation.x = Math.PI / 2; const d2 = Cy(0.38, 0.38, 0.08, ZC[zone], sx, 1.75, sz, 14); d2.rotation.x = Math.PI / 2; (reg[zone] = reg[zone] || {})[w] = [cx + sx, 1.78, cz + sz + 0.1, cx + tx, cz + tz]; };
    const signB = (text, col, x, z, ry, w) => { const ax = Math.cos(ry), az = -Math.sin(ry), nx = Math.sin(ry), nz = Math.cos(ry), ww = w || 4.4; [-1, 1].forEach(s => { B(0.22, 3.6, 0.22, DWOOD, x + ax * s * (ww / 2 + 0.1), 1.8, z + az * s * (ww / 2 + 0.1)); sol(x + ax * s * (ww / 2 + 0.1), z + az * s * (ww / 2 + 0.1), 0.2, 0.2); }); [0, Math.PI].forEach(r => { const p = textPlate(text, ww, 0.85, col, "#fff8dc"); p.position.set(cx + x + nx * (r ? -0.1 : 0.1), 3.2, cz + z + nz * (r ? -0.1 : 0.1)); p.rotation.y = ry + r; g.add(p); }); const bm = B(ww + 0.2, 1.0, 0.18, WOOD, x, 3.2, z); bm.rotation.y = ry; };
    const pond = (x, z, rx, rz, m) => { disc(1, 0xa59f94, x, z, 0.045).scale.set(rx + 0.4, rz + 0.4, 1); const w = flatM(new THREE.CircleGeometry(1, 36), m || waterM, x, z, 0.07, rx, rz), uv = w.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) - 0.5) * rx * 0.8, (uv.getY(i) - 0.5) * rz * 0.8); };
    // ---------- SAFARI ----------
    rectF(26, 34, sandM, -25, -26, 0.02, 4); pen(-38, -12, -43, -9, ST.wood); signB("SAFARI 🦁", "#e8a317", -20, -9.4, 0, 4.2);
    pond(-31, -14, 4.5, 2.8); [[-34.5, -40, 1.1], [-17, -41, 1.0], [-36, -27, 1.2], [-15, -30, 0.9], [-26, -12, 0.8]].forEach(([x, z, s]) => acacia(x, z, s));
    { const rx = -33, rz = -37; Sp(1.6, 0x9c8f7c, rx, 0.7, rz, 0.7, 7, 1.4, 1.1); Sp(1.1, 0xb0a28c, rx + 0.7, 1.3, rz + 0.4, 0.8, 7); Sp(0.8, 0xa59882, rx - 0.5, 1.6, rz - 0.3, 0.8, 6); }   // Đá Vua
    [[-14.5, -36, 0.5], [-30, -42, 0.4], [-14, -20, 0.55], [-36, -20, 0.45]].forEach(([x, z, r]) => rock(x, z, r, 0xa09a8c));
    // ---------- JUNGLE ----------
    rectF(26, 34, jungM, 25, -26, 0.02, 4); pen(12, 38, -43, -9, ST.jung); signB("JUNGLE 🐒", "#2b8a3e", 20, -9.4, 0, 4.2);
    [[14.5, -40, 1.2], [36, -41, 1.3], [37, -26, 1.1], [14, -28, 0.9], [26, -41.5, 1.1], [36, -12, 0.9]].forEach(([x, z, s], i) => { tree(x, z, s, i % 2 ? 0x2f9e44 : 0x1f7a34, 0x1b6b2e); for (let k = 0; k < 4; k++) Cy(0.03, 0.03, 1.8 + k * 0.4, 0x4f7a2e, x + Math.cos(k * 1.7) * 1.0 * s, 3.6 * s - 0.9, z + Math.sin(k * 1.7) * 1.0 * s, 4); });
    { const bx = 33, bz = -17; for (let i = 0; i < 9; i++) { const dx = Math.cos(i * 2.1) * 1.0, dz = Math.sin(i * 2.1) * 0.9, h = 3.2 + (i % 3) * 0.5; Cy(0.07, 0.08, h, i % 2 ? 0x7cb342 : 0x8bc34a, bx + dx, h / 2, bz + dz, 6); for (let k = 0; k < 2; k++) frond(bx + dx, h - 0.2, bz + dz, k * 2.5 + i, 0.8, 0.14, -0.3, 0x66bb2a); } }   // bụi tre
    { const px = 24, pz = -34; Cy(0.1, 0.13, 2.4, 0x6d4c41, px, 1.2, pz, 6); tilt(B(1.4, 0.1, 0.1, 0x6d4c41, px, 2.4, pz), 0, 0, 0); [[-0.4, 1.6], [0.5, 2.1]].forEach(([dx, y], i) => Sp(0.35, i ? GREEN : DG, px + dx, y, pz, 0.5, 6)); }   // cành đậu của vẹt
    { rock(32.5, -40, 1.1, 0x8f8a7f, 0.55); rock(33, -39.5, 0.5, 0x9c968c); const lx = 16, lz = -14; B(1.8, 0.35, 0.4, 0x6d4c41, lx, 0.3, lz); Cy(0.2, 0.2, 0.45, 0x6d4c41, lx - 0.9, 0.3, lz, 7).rotation.z = Math.PI / 2; Co(0.15, 0.5, 0x558b2f, lx + 0.4, 0.7, lz, 5); }   // đá rắn + khúc gỗ tắc kè
    // ---------- POLAR ----------
    rectF(18, 26, snowM, 0, -30, 0.02, 4); pen(-9, 9, -43, -17, ST.glass); glassW(-9, 9, -43, -17); signB("POLAR WORLD ❄️", "#1c7ed6", 0, -17.5, 0, 4.4);
    { const pm = new THREE.Mesh(new THREE.CircleGeometry(1, 30), iceM); pm.rotation.x = -Math.PI / 2; pm.position.set(cx + 3.5, 0.06, cz - 24); pm.scale.set(4.2, 3.0, 1); pm.userData.flat = true; g.add(pm); const rim = disc(1, 0xdff3ff, 3.5, -24, 0.045); rim.scale.set(4.7, 3.4, 1); }
    [[-6.5, -39, 1.6], [6, -40, 2.0], [-7, -30, 1.1], [7.5, -33, 1.4], [-2, -41, 1.2]].forEach(([x, z, h], i) => { Co(0.9 + (i % 2) * 0.4, h * 1.4, i % 2 ? 0xcfe9ff : 0xe3f3ff, x, h * 0.7, z, 5); Co(0.5, h * 0.9, 0xbfe0ff, x + 0.7, h * 0.45, z + 0.5, 5); });
    { const ix = -5.2, iz = -36; Sp(1.9, 0xf4fbff, ix, 0, iz, 0.9, 12); Sp(1.0, 0xcfe0ee, ix, 0.3, iz + 1.6, 0.9, 8, 0.9, 1.2); B(1.0, 1.0, 0.1, 0x3b4a58, ix, 0.55, iz + 2.5); }   // igloo
    // ---------- FARM ----------
    rectF(26, 24, farmM, -25, 12, 0.02, 4); pen(-38, -12, 0, 24, ST.white); signB("FARM 🐄", "#c2410c", -18, 0.6, Math.PI, 3.6);
    { const bx = -34.5, bz = 6.5; B(6, 3.4, 4.5, 0xc92a2a, bx, 1.7, bz); B(2.4, 2.4, 0.12, 0xf8f9fa, bx, 1.2, bz + 2.3); B(0.12, 2.4, 0.2, 0xc92a2a, bx, 1.2, bz + 2.34); B(0.12, 0.12, 0.12, 0xf8f9fa, bx, 3.6, bz + 2.3); const rf = new THREE.Shape(); rf.moveTo(-3.3, 0); rf.lineTo(3.3, 0); rf.lineTo(0, 1.8); rf.lineTo(-3.3, 0); const rg = new THREE.ExtrudeGeometry(rf, { depth: 5, bevelEnabled: false }); rg.translate(0, 0, -2.5); const rm = new THREE.Mesh(rg, mat(0x5c3d2e)); rm.position.set(cx + bx, 3.4, cz + bz); g.add(rm);
      [[-31, 10], [-29.5, 10.5]].forEach(([x, z], i) => Cy(0.6, 0.6, 0.8, 0xe9b949, x, 0.4 + i * 0.5, z, 10).rotation.z = Math.PI / 2); B(1.2, 0.5, 0.5, WOOD, -30, 0.25, 12.5); B(1.1, 0.04, 0.4, 0x4dabf7, -30, 0.5, 12.5); }
    { const cx2 = -35, cz2 = 17.5; B(2.2, 1.0, 1.6, 0xd9a05b, cx2, 0.5, cz2); const rf = new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.8, 4), mat(0x8a3b2e)); rf.rotation.y = Math.PI / 4; rf.position.set(cx + cx2, 1.3, cz + cz2); g.add(rf); B(0.4, 0.5, 0.05, 0x3a2a1a, cx2, 0.3, cz2 + 0.82); }   // chuồng gà
    pond(-18, 9, 3.4, 2.2); [[-16.5, 22.5], [-36.5, 2]].forEach(([x, z]) => tree(x, z, 0.8)); rock(-17, 4, 0.9, 0x9c968c, 0.7); rock(-16.2, 4.4, 0.5, 0xa59f94); B(1.4, 0.7, 0.9, 0xc9a26b, -33, 0.35, 22.5);
    // ---------- BIRDS (lồng chim lưới) ----------
    rectF(26, 24, farmM, 25, 12, 0.02, 4); pen(12, 38, 0, 24, ST.net); signB("BIRD PARK 🦚", "#d6336c", 18, 0.6, Math.PI, 3.8);
    { const wm = mat(0xffffff, { transparent: true, opacity: 0.16, side: THREE.DoubleSide }); [[25, 0, 26, 0], [25, 24, 26, 0]].forEach(([x, z, w]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 3.2), wm); m.position.set(cx + x, 3.8, cz + z); m.userData.flat = true; g.add(m); }); [12, 38].forEach(x => { const m = new THREE.Mesh(new THREE.PlaneGeometry(24, 3.2), wm); m.rotation.y = Math.PI / 2; m.position.set(cx + x, 3.8, cz + 12); m.userData.flat = true; g.add(m); });
      [[12, 0], [38, 0], [12, 24], [38, 24]].forEach(([x, z]) => B(0.3, 5.6, 0.3, 0x868e96, x, 2.8, z)); const rf = new THREE.Mesh(new THREE.PlaneGeometry(26, 24), mat(0xffffff, { transparent: true, opacity: 0.1, side: THREE.DoubleSide })); rf.rotation.x = Math.PI / 2; rf.position.set(cx + 25, 5.6, cz + 12); rf.userData.flat = true; g.add(rf); }
    pond(22, 14, 4.2, 2.6); [[36, 3, 1], [16, 3, 0.9], [36, 22, 1], [14, 22, 0.9]].forEach(([x, z, s]) => tree(x, z, s, 0x37b24d, 0x2f9e44)); { const ex = 34, ez = 18; Sp(1.5, 0x8f8a7f, ex, 0.7, ez, 0.8, 7, 1.2, 1); Sp(0.9, 0x9c968c, ex + 0.6, 1.5, ez + 0.2, 0.8, 6); Cy(0.12, 0.16, 3, 0x6d4c41, 18, 1.5, 20, 6); tilt(B(1.8, 0.12, 0.12, 0x6d4c41, 18, 2.7, 20), 0, 0, 0); Cy(0.12, 0.16, 1.1, 0x6d4c41, 30, 0.55, 6, 6); tilt(B(1.2, 0.1, 0.1, 0x6d4c41, 30, 1.1, 6), 0, 0.3, 0); }
    // ================= QUẢNG TRƯỜNG: đài phun nước =================
    { Cy(3.4, 3.5, 0.7, 0xb7b0a2, 0, 0.35, -6, 24); Cy(3.0, 3.0, 0.06, 0x4dabf7, 0, 0.7, -6, 24); Cy(0.4, 0.55, 1.6, 0xc9c2b4, 0, 1.5, -6, 12); Cy(1.5, 0.7, 0.3, 0xb7b0a2, 0, 1.9, -6, 18); Cy(1.35, 1.35, 0.04, 0x4dabf7, 0, 2.07, -6, 18); Sp(0.45, 0xfab005, 0, 2.6, -6, 1, 8); sol(0, -6, 3.5, 3.5);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.5, px = Math.cos(a) * 5.6, pz = -6 + Math.sin(a) * 5.6; Cy(0.55, 0.45, 0.5, 0xc2410c, px, 0.25, pz, 10); Sp(0.5, GREEN, px, 0.7, pz, 0.7, 7); for (let k = 0; k < 4; k++) Sp(0.14, [0xff6b6b, 0xffd43b, 0xf783ac, 0xff922b][(i + k) % 4], px + Math.cos(k * 1.6) * 0.3, 0.95, pz + Math.sin(k * 1.6) * 0.3); sol(px, pz, 0.5, 0.5); } }
    // ================= LỐI VÀO / CARE =================
    // bản đồ sở thú (cạnh lối chính, bên trái)
    { const mx = -6.5, mz = 31.6; B(0.16, 3.4, 0.16, DWOOD, mx - 2.1, 1.7, mz); B(0.16, 3.4, 0.16, DWOOD, mx + 2.1, 1.7, mz);
      face(g, skin(4.0, 2.6, 60, (x, w, h) => { x.fillStyle = "#6b4a2f"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff4d6"; x.fillRect(0.1, 0.1, w - 0.2, h - 0.2); x.fillStyle = "#c2410c"; x.font = "bold 0.3px system-ui"; x.textAlign = "center"; x.fillText("🐘 CITY ZOO MAP", w / 2, 0.45);
        x.fillStyle = "#cfe8b8"; x.fillRect(0.3, 0.65, w - 0.6, 1.75); const Z = (t, c, X, Y, ww, hh) => { x.fillStyle = c; x.fillRect(X, Y, ww, hh); x.fillStyle = "#222"; x.font = "bold 0.17px system-ui"; x.fillText(t, X + ww / 2, Y + hh / 2 + 0.06); };
        Z("SAFARI 🦁", "#f0dca0", 0.4, 0.75, 1.1, 0.7); Z("POLAR ❄️", "#d8ebff", 1.55, 0.75, 0.9, 0.7); Z("JUNGLE 🐒", "#8fcf8f", 2.5, 0.75, 1.1, 0.7); Z("FARM 🐄", "#d4f0b8", 0.4, 1.55, 1.1, 0.7); Z("BIRDS 🦚", "#ffd6e6", 2.5, 1.55, 1.1, 0.7); x.fillStyle = "#fff"; x.fillRect(1.55, 1.55, 0.9, 0.7); x.fillStyle = "#e8590c"; x.font = "bold 0.15px system-ui"; x.fillText("YOU ARE HERE ▼", 2.0, 2.0); }), 4.0, 2.6, cx + mx, 1.9, cz + mz, 0);
      sol(mx, mz, 2.2, 0.2); mark("care", "zoo map", -3.7, 33.4, -3.7, 35.0); }
    // lồng trưng bày (cage)
    { const kx = -12.5, kz = 36; B(2.2, 0.2, 1.6, 0x8a5a2b, kx, 0.1, kz); [-1, 1].forEach(sx => [-1, 1].forEach(sz2 => B(0.1, 1.6, 0.1, 0x495057, kx + sx * 1.0, 1.0, kz + sz2 * 0.7))); B(2.2, 0.1, 1.6, 0x495057, kx, 1.85, kz); for (let i = 0; i <= 8; i++) { B(0.04, 1.5, 0.04, 0x868e96, kx - 1.0 + i * 0.25, 1.0, kz + 0.7); B(0.04, 1.5, 0.04, 0x868e96, kx - 1.0 + i * 0.25, 1.0, kz - 0.7); } for (let i = 0; i <= 5; i++) { B(0.04, 1.5, 0.04, 0x868e96, kx - 1.0, 1.0, kz - 0.7 + i * 0.28); B(0.04, 1.5, 0.04, 0x868e96, kx + 1.0, 1.0, kz - 0.7 + i * 0.28); }
      Sp(0.25, 0xfcc419, kx, 0.45, kz, 1, 8); Sp(0.17, 0xfcc419, kx + 0.2, 0.75, kz + 0.1, 1, 7); Co(0.05, 0.12, 0xfd7e14, kx + 0.36, 0.75, kz + 0.1, 4).rotation.z = -Math.PI / 2; B(0.9, 0.05, 0.05, 0x6d4c41, kx, 0.55, kz - 0.2); sol(kx, kz, 1.2, 0.9); mark("care", "cage", kx, kz + 1.9, kx, kz + 3.5); }
    // chòi người giữ thú (keeper) + hình nộm đồng phục
    { const hx = -21, hz = 36; B(4.2, 2.6, 3.0, 0x2b8a3e, hx, 1.3, hz); B(4.6, 0.2, 3.4, 0x5c3d2e, hx, 2.7, hz); const rf = new THREE.Mesh(new THREE.ConeGeometry(2.9, 1.3, 4), mat(0x5c3d2e)); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, 0.8); rf.position.set(cx + hx, 3.4, cz + hz); g.add(rf); B(1.0, 1.9, 0.1, 0xf8f9fa, hx, 0.95, hz + 1.55); B(0.9, 0.6, 0.1, 0xa5d8ff, hx - 1.4, 1.5, hz + 1.55); sol(hx, hz, 2.3, 1.6);
      const mx = hx + 2.9; B(0.1, 1.2, 0.1, DWOOD, mx, 0.6, hz + 1.2); Sp(0.22, 0xf2d49b, mx, 1.95, hz + 1.2, 1, 8); B(0.55, 0.8, 0.28, 0x2f9e44, mx, 1.35, hz + 1.2); B(0.4, 0.06, 0.4, 0x2b8a3e, mx, 2.2, hz + 1.2); Cy(0.26, 0.26, 0.05, 0x2b8a3e, mx, 2.2, hz + 1.2, 10); B(1.1, 0.1, 0.1, 0x2f9e44, mx, 1.5, hz + 1.2); sol(mx, hz + 1.2, 0.5, 0.4); mark("care", "keeper", mx, hz + 2.6, mx, hz + 4.0); }
    // quầy thức ăn (feed)
    { const fx = -29.5, fz = 36; B(3.6, 1.0, 1.4, 0xb08968, fx, 0.5, fz); B(3.8, 0.1, 1.6, 0x7f5539, fx, 1.05, fz); [-1.7, 1.7].forEach(dx => B(0.1, 2.4, 0.1, 0x7f5539, fx + dx, 1.2, fz - 0.7)); for (let i = 0; i < 6; i++) B(0.7, 0.08, 1.9, i % 2 ? 0xf8f9fa : 0xe8590c, fx - 1.75 + i * 0.7, 2.5, fz - 0.4);
      [[-1.2, 0xfd7e14], [-0.4, 0x74c0fc], [0.4, 0xf1c27d]].forEach(([dx, c], i) => { Cy(0.3, 0.25, 0.4, 0xc9a26b, fx + dx, 1.3, fz, 10); for (let k = 0; k < 3; k++) Sp(0.12, c, fx + dx + (k - 1) * 0.1, 1.55, fz + (k % 2) * 0.1, 0.8, 6); });
      B(0.8, 0.5, 0.5, 0xe9b949, fx + 1.3, 1.3, fz); sol(fx, fz, 2.0, 0.9); mark("care", "feed", fx, fz + 1.7, fx, fz + 3.3); }
    // quầy ống nhòm
    { const bx = 9, bz = 36; B(2.8, 1.0, 1.2, 0x1c7ed6, bx, 0.5, bz); B(3.0, 0.1, 1.4, 0xf8f9fa, bx, 1.05, bz); for (let i = 0; i < 3; i++) { const bn = bx - 0.8 + i * 0.8; Cy(0.1, 0.1, 0.5, 0x212529, bn - 0.1, 1.4, bz, 8).rotation.x = 0.5; Cy(0.1, 0.1, 0.5, 0x212529, bn + 0.1, 1.4, bz, 8).rotation.x = 0.5; }
      B(2.6, 0.5, 0.06, 0xf8f9fa, bx, 2.0, bz - 0.5); sol(bx, bz, 1.5, 0.7); mark("care", "binoculars", bx, bz + 1.5, bx, bz + 3.1); }
    // bảng "cơ thể thú": hổ vẽ + 3 điểm (tail, fur, paw) + bục
    { const tx = 24, tz = 33.5; B(0.2, 4.4, 0.2, DWOOD, tx - 4.3, 2.2, tz); B(0.2, 4.4, 0.2, DWOOD, tx + 4.3, 2.2, tz);
      face(g, skin(8.4, 4.0, 50, (x, w, h) => { x.fillStyle = "#6b4a2f"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff4d6"; x.fillRect(0.12, 0.12, w - 0.24, h - 0.24); x.fillStyle = "#c2410c"; x.font = "bold 0.4px system-ui"; x.textAlign = "center"; x.fillText("ANIMAL BODY", w / 2, 0.55);
        x.fillStyle = "#f08c00"; x.beginPath(); x.ellipse(4.2, 2.5, 1.6, 0.8, 0, 0, 7); x.fill(); x.beginPath(); x.arc(5.6, 1.9, 0.6, 0, 7); x.fill(); x.fillRect(3.0, 3.0, 0.3, 0.7); x.fillRect(3.6, 3.1, 0.3, 0.6); x.fillRect(4.6, 3.1, 0.3, 0.6); x.fillRect(5.2, 3.0, 0.3, 0.7);
        x.strokeStyle = "#212529"; x.lineWidth = 0.09; x.beginPath(); x.moveTo(2.9, 2.4); x.quadraticCurveTo(2.0, 1.6, 1.5, 2.3); x.stroke(); [-0.6, -0.2, 0.2, 0.6].forEach(o => { x.beginPath(); x.moveTo(4.1 + o, 1.8); x.lineTo(4.0 + o, 3.1); x.stroke(); });
        x.fillStyle = "#212529"; x.beginPath(); x.arc(5.75, 1.8, 0.07, 0, 7); x.fill(); x.fillStyle = "#c2410c"; x.font = "bold 0.3px system-ui"; x.fillText("tail", 1.5, 1.7); x.fillText("fur", 4.1, 1.35); x.fillText("paw", 3.3, 3.95); x.fillText("🐾", 6.8, 3.0); }), 8.4, 4.0, cx + tx, 2.4, cz + tz, 0);
      sol(tx, tz, 4.4, 0.2); [[tx - 3.6, "tail"], [tx, "fur"], [tx + 3.6, "paw"]].forEach(([x, w]) => { B(1.4, 0.5, 0.8, 0xe9d8a6, x, 0.25, tz + 1.8); sol(x, tz + 1.8, 0.8, 0.5); mark("care", w, x, tz + 2.7, x, tz + 4.3); }); }
    // phòng khám thú y (hình ngôi nhà nhỏ) – NPC đứng trước cửa
    { const vx = 36, vz = 37; B(6, 3, 4, 0xf8f9fa, vx, 1.5, vz); B(6.4, 0.25, 4.4, 0xc92a2a, vx, 3.1, vz); B(1.2, 2.0, 0.1, 0x74c0fc, vx, 1.0, vz + 2.05); B(1.4, 1.0, 0.1, 0xa5d8ff, vx - 2.0, 1.8, vz + 2.05); B(1.4, 1.0, 0.1, 0xa5d8ff, vx + 2.0, 1.8, vz + 2.05); B(1.2, 0.4, 0.1, 0xe03131, vx, 2.5, vz + 2.1); B(0.4, 1.2, 0.1, 0xe03131, vx, 2.5, vz + 2.1); sol(vx, vz, 3.1, 2.1);
      const pl = textPlate("ZOO VET 🩺", 3.2, 0.6, "#2b8a3e", "#fff8dc"); pl.position.set(cx + vx, 3.7, cz + vz + 2.14); g.add(pl); }
    // xe jeep thám hiểm (bên trái bãi cỏ giữa)
    { const jx = -6.5, jz = 10; B(2.4, 0.6, 1.2, 0x2f9e44, jx, 0.65, jz); B(1.3, 0.6, 1.1, 0x2f9e44, jx - 0.3, 1.2, jz); B(1.5, 0.08, 1.4, 0xf1e9d8, jx - 0.3, 1.9, jz); [[-0.8, 0.55], [0.8, 0.55], [-0.8, -0.55], [0.8, -0.55]].forEach(([dx, dz]) => { Cy(0.32, 0.32, 0.22, 0x212529, jx + dx, 0.32, jz + dz, 10).rotation.x = Math.PI / 2; }); [-0.9, 0.3].forEach(dx => [-0.5, 0.5].forEach(dz => B(0.05, 0.7, 0.05, 0x495057, jx + dx - 0.3, 1.55, jz + dz))); B(0.7, 0.3, 0.05, 0xfab005, jx + 1.25, 0.9, jz); sol(jx, jz, 1.4, 0.8); }
    // thảm picnic + cây nhỏ bãi cỏ giữa
    [[-3, 17, 0xff8787], [4.5, 22, 0x74c0fc]].forEach(([x, z, c]) => { B(2.0, 0.03, 1.6, c, x, 0.04, z); B(2.0, 0.035, 0.2, 0xf8f9fa, x, 0.045, z); }); tree(-6, 22, 0.7); tree(6.5, 8, 0.7, 0x37b24d, 0x2f9e44);
    // cây ngoài chuồng sát tường (hậu cảnh)
    [[-41, -38], [-41, -24], [-41, -8], [-41, 8], [-41, 24], [-41, 40], [41, -38], [41, -24], [41, -8], [41, 8], [41, 24], [41, 40], [-20, -41.5], [0, -41.5], [20, -41.5], [-16, 40], [16, 40]].forEach(([x, z], i) => tree(x, z, 1.5 + (i % 3) * 0.2, i % 2 ? 0x37b24d : GREEN, DG));

    // ================= CON THÚ (P.dyn) =================
    const dyn = new THREE.Group(); g.add(dyn); P.dyn = dyn;
    const an = [];
    // [loài, tỉ lệ, tâm x, tâm z, bán kính x, bán kính z, tốc độ góc, pha, ghi chú]  (toạ độ rx/rz so với giữa sở thú)
    [["lion", 1, -33, -37, 0, 0, 0, 0, 0.9, 1.6], ["elephant", 1, -23, -26, 4, 2.2, 0.18, 0], ["elephant", 0.7, -30, -20, 2, 1.4, -0.3, 2], ["giraffe", 1, -24, -37, 2.2, 1.2, 0.2, 1], ["giraffe", 0.85, -29, -31, 1.5, 1.0, -0.22, 3],
      ["zebra", 1, -18, -19, 3, 1.6, 0.3, 0], ["zebra", 1, -22, -15, 2.5, 1.4, -0.28, 2], ["rhino", 1, -17, -30, 2.2, 1.6, 0.2, 1], ["hippo", 1, -31, -14, 0, 0, 0, 0, 0.3],
      ["monkey", 1.3, 20, -37, 2, 1.6, 0.6, 0], ["monkey", 1.2, 27, -29, 2.4, 1.6, -0.55, 2], ["tiger", 1, 22, -22, 3, 2, 0.28, 0], ["panda", 1, 31, -22, 1.4, 1.0, 0.22, 1], ["parrot", 1.2, 24, -34, 0, 0, 0, 0, 0], ["snake", 1.1, 33, -40, 0, 0, 0, 0, 0.5],
      ["chameleon", 1.3, 16, -14, 0, 0, 0, 0, 1.6], ["penguin", 1, -4, -24, 1.2, 1.0, 0.5, 0], ["penguin", 1, -6.5, -28, 1.0, 0.9, -0.55, 2], ["penguin", 0.85, -1.5, -27, 1.0, 1.0, 0.6, 4], ["polarbear", 1, -2, -34, 3, 2, 0.22, 0], ["seal", 1, 4.5, -24, 0, 0, 0, 0, 2.2],
      ["chicken", 1.2, -33, 14, 1.8, 1.2, 0.6, 0], ["chicken", 1.1, -31, 21, 1.5, 1.0, -0.6, 2], ["duck", 1.2, -18, 9, 1.8, 1.0, 0.45, 0], ["duck", 1.0, -18, 9, 1.4, 0.8, -0.5, 3], ["cow", 1, -25, 12, 3, 2, 0.2, 0], ["cow", 1, -21, 19, 2.4, 1.6, -0.2, 2],
      ["sheep", 1.1, -31, 17, 2, 1.4, 0.25, 0], ["sheep", 1.1, -27, 21, 1.6, 1.0, -0.3, 2], ["goat", 1.1, -17, 4, 0, 0, 0, 0, 0.3], ["rabbit", 1.4, -15, 22, 1.2, 1.0, 0.7, 0], ["rabbit", 1.4, -17, 19, 1.0, 0.8, -0.8, 2],
      ["peacock", 1, 29, 6, 2.2, 1.6, 0.18, 0], ["flamingo", 1, 22, 13, 3.0, 1.4, 0.15, 0], ["flamingo", 1, 22, 13, 2.6, 1.0, -0.18, 3], ["eagle", 1.3, 34, 18, 0, 0, 0, 0, 0.3], ["owl", 1.4, 18, 20, 0, 0, 0, 0, 3.1]].forEach(([nm, s, x, z, rx, rz, w, ph, yaw, y0]) => {
      const a = makeAnimal(nm, s); let y = 0; if (nm === "eagle") y = 1.85; if (nm === "owl") y = 2.75; if (nm === "parrot") y = 2.45; if (nm === "snake") y = 0.9; if (nm === "chameleon") y = 0.45; if (nm === "lion") y = 1.8; if (nm === "hippo") y = -0.35; if (nm === "goat") y = 0.9; if (nm === "seal") y = 0.02;
      a.u = { nm, s, x, z, rx, rz, w: w || 0, ph: ph || 0, yaw: nm === "peacock" ? 0 : (yaw || 0), y0: y, gait: a.gait, still: !rx }; a.root.position.set(cx + x, y, cz + z); dyn.add(a.root); an.push(a); });
    // ---- tia nước đài phun ----
    const drops = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const m = new THREE.Mesh(sphG(5), new THREE.MeshBasicMaterial({ color: 0xcff1ff })); m.scale.setScalar(0.11); m.userData = { flag: true, a: i * 0.628, ph: i / 10 }; dyn.add(m); return m; });
    // ---- CHỖ BÀY TỪ VỰNG: khớp từ → vị trí ----
    // an toàn: các từ chưa gán chỗ riêng sẽ đặt theo bảng vị trí dưới đây
    const SIGN = [
      ["safari", ["lion", "elephant", "giraffe", "zebra", "rhino", "hippo", "tusk", "mane", "horn"], -11.9, -41, 3.75, -10.5, "x"],
      ["jungle", ["monkey", "tiger", "panda", "parrot", "snake", "chameleon", "stripe", "tongue"], 11.9, -41, 4.6, 10.5, "x"],
      ["polar", ["penguin", "polar bear", "seal", "flipper", "iceberg"], -6.4, -16.7, 3.2, -15.0, "z"],
      ["farm", ["chicken", "duck", "cow", "sheep", "goat", "rabbit", "hay", "barn"], -11.9, 2.6, 2.9, -10.5, "x"],
      ["birds", ["peacock", "flamingo", "eagle", "owl", "feather", "beak", "wing", "perch"], 11.9, 2.6, 2.9, 10.5, "x"]];
    SIGN.forEach(([zone, ws, a0, b0, step, st, ax]) => ws.forEach((w, i) => { if (ax === "x") mark(zone, w, a0, b0 + i * step, st, b0 + i * step); else mark(zone, w, a0 + i * step, b0, a0 + i * step, st); }));
    P.anchors = {}; (VOCAB[P.id] || []).forEach(v => { const a = (reg[v.at] || {})[v.w]; (P.anchors[v.at] = P.anchors[v.at] || []).push(a || [cx, 1, cz + 38, cx, cz + 38]); if (!a && typeof console !== "undefined") console.warn("zoo: chưa có chỗ bày cho", v.w); });
    P.vgroup = new THREE.Group(); g.add(P.vgroup);
    g.traverse(o => { if (o.isMesh && o.position.y > 3.7 && !(o.userData && o.userData.flag)) o.userData.flat = true; });
    A = { P, cx, cz, an, drops, waterT, iceT: iceM.map };
  }
  TICKS.push((dt, t) => {
    if (!A || typeof room === "undefined" || !room || room.P !== A.P) return;
    A.waterT.offset.x = (A.waterT.offset.x + dt * 0.05) % 1;
    A.an.forEach(a => { const u = a.u, mv = a.move, ph = u.ph, r = a.root; let sw = 0, bob = 0, flap = 0;
      if (u.still) { r.position.set(A.cx + u.x, u.y0, A.cz + u.z); r.rotation.y = u.yaw; }
      else { const ang = ph + t * u.w, X = u.x + Math.cos(ang) * u.rx, Z = u.z + Math.sin(ang) * u.rz, sg = u.w >= 0 ? 1 : -1; r.rotation.y = Math.atan2(-Math.sin(ang) * u.rx * sg, Math.cos(ang) * u.rz * sg); sw = Math.sin(t * u.gait + ph * 3);
        if (mv === "hop") bob = Math.max(0, sw) * 0.28; else if (mv === "swim") bob = Math.sin(t * 2 + ph) * 0.015; else bob = Math.abs(sw) * 0.035; r.position.set(A.cx + X, u.y0 + bob, A.cz + Z);
        r.rotation.z = mv === "waddle" ? sw * 0.14 : 0; }
      const p = a.pv, k = t + ph * 2;
      if (p.legA) { const m = mv === "walkslow" ? 0.3 : 0.55; p.legA.rotation.x = sw * m; p.legB.rotation.x = -sw * m; }
      if (p.head) p.head.rotation.x = Math.sin(k * 1.3) * 0.1;
      if (p.peck) p.peck.rotation.x = Math.max(0, Math.sin(t * 4 + ph)) * 0.7;
      if (p.turn) p.turn.rotation.y = Math.sin(k * 0.45) * 1.1 * Math.min(1, Math.abs(Math.sin(k * 0.3)) * 3);
      if (p.snake) { p.snake.rotation.y = Math.sin(k * 0.8) * 0.7; p.snake.rotation.x = Math.sin(k * 1.1) * 0.15; }
      if (p.tail) p.tail.rotation.y = Math.sin(k * 3.2) * 0.4;
      if (p.fan) { p.fan.rotation.y = Math.sin(k * 0.7) * 0.08; p.fan.scale.x = 0.95 + Math.sin(k * 1.1) * 0.05; }
      if (p.wingL) { flap = mv === "waddle" ? Math.sin(t * 5 + ph) * 0.25 + 0.1 : mv === "perch" ? Math.max(0, Math.sin(k * 0.8) - 0.55) * 2.0 : 0; p.wingL.rotation.z = -flap; p.wingR.rotation.z = flap; } });
    A.drops.forEach(m => { const u = m.userData, k = (t * 0.8 + u.ph) % 1, r = 0.15 + k * 2.2; m.position.set(A.cx + Math.cos(u.a) * r, 2.7 + 3.4 * k - 6.0 * k * k, A.cz - 6 + Math.sin(u.a) * r); });
  });
  return { furnish };
})();
INTERIORS["zoohall"] = { furnish: ZOO_HALL.furnish, customWalls: true, bright: true };
