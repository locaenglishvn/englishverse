/* EnglishVerse – MÔ HÌNH QUÁI (dễ thương, low-poly). Xem docs/design/voice-combat.html mục 5.
   MONSTER_MODELS.make(type, season, lv) → { g, update(dt, t, state) }
     type:   "ghost" (Echo Ghost) · "bug" (Riddle Bug) · "worm" (Scramble Worm) · "crab" (Question Crab) · "bat" (Blank Bat)
             · "turtle" (Tense Turtle) · "slime" (Shy Slime) · "parrot" (Mimic Parrot) · "owl" (Story Owl)
     season: "winter" | "autumn" | "desert" | "tropic" | "spring" (đổi màu + phụ kiện); khác / bỏ trống = màu tím nhạt trung tính
     lv:     chỉ làm quái to thêm tối đa 15% (cao 1,2–1,8 m, chân ở y = 0, mặt hướng +z)
     state:  "idle" (nhún nhẹ) · "walk" (lắc lư) · "attack" (lao tới / vung, 0,5 s) · "hit" (nháy trắng + rung) · "die" (xẹp + mờ dần, 0,8 s)
   Cách dựng cho nhẹ máy: mỗi quái chỉ 2–6 lần vẽ — các khối nhỏ được gộp thành 1 mảng, tô màu theo đỉnh (khác mat(màu) chung của lõi game vì cần
   nháy trắng / mờ dần riêng từng con; chất liệu tạo 1 lần lúc make, KHÔNG tạo thêm mỗi khung hình). Bóng đổ do lõi game bật (shade) nếu muốn. */
const MONSTER_MODELS = (function () {
  const TP = {};
  function tpl(g, ty) { if (ty) g.translate(0, ty, 0); return g.toNonIndexed(); }
  function init() {
    if (TP.sph) return;
    TP.sph = tpl(new THREE.SphereGeometry(1, 9, 6)); TP.cone = tpl(new THREE.ConeGeometry(1, 1, 8), 0.5);
    TP.cyl = tpl(new THREE.CylinderGeometry(1, 1, 1, 8), 0.5); TP.box = tpl(new THREE.BoxGeometry(1, 1, 1), 0.5);
  }
  const _m = new THREE.Matrix4(), _nm = new THREE.Matrix3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _v = new THREE.Vector3();
  const add = (L, tn, c, x, y, z, sx, sy, sz, ry, rx, rz) => L.push([tn, c, x, y, z, sx, sy === undefined ? sx : sy, sz === undefined ? sx : sz, ry || 0, rx || 0, rz || 0]);
  function bake(L, opacity) {   // gộp danh sách khối thành 1 Mesh (màu theo đỉnh), chất liệu riêng cho con quái này
    const pos = [], nor = [], col = [];
    L.forEach(a => {
      const G = TP[a[0]], P = G.attributes.position, N = G.attributes.normal, c = a[1], r = ((c >> 16) & 255) / 255, g = ((c >> 8) & 255) / 255, b = (c & 255) / 255;
      _e.set(a[9], a[8], a[10], "YXZ"); _q.setFromEuler(_e); _m.compose(_p.set(a[2], a[3], a[4]), _q, _s.set(a[5], a[6], a[7])); _nm.getNormalMatrix(_m);
      for (let i = 0; i < P.count; i++) {
        _v.fromBufferAttribute(P, i).applyMatrix4(_m); pos.push(_v.x, _v.y, _v.z);
        _v.fromBufferAttribute(N, i).applyMatrix3(_nm).normalize(); nor.push(_v.x, _v.y, _v.z); col.push(r, g, b);
      }
    });
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    const m = new THREE.MeshLambertMaterial({ vertexColors: true }); if (opacity < 1) { m.transparent = true; m.opacity = opacity; }
    const mesh = new THREE.Mesh(geo, m); mesh.userData.flag = true; mesh.frustumCulled = true; mesh.castShadow = false; return mesh;
  }

  /* ----- bảng màu theo mùa ----- */
  const PAL = {
    winter: { main: 0xf1f6ff, dark: 0xb9c9e6, accent: 0x4f9de8, ghost: 0xeaf3ff },
    autumn: { main: 0xe8903a, dark: 0xb85a1c, accent: 0xd33a2c, ghost: 0xffe3c2 },
    desert: { main: 0xe6c585, dark: 0xbf9650, accent: 0xc8573a, ghost: 0xfff0cf },
    tropic: { main: 0xff8f80, dark: 0xe0605a, accent: 0x38c6d9, ghost: 0xffe0dc },
    spring: { main: 0xa6e37e, dark: 0x6ebf52, accent: 0xff8fc0, ghost: 0xe6ffe0 },
    none: { main: 0xbca6ff, dark: 0x8b73e6, accent: 0xffd43b, ghost: 0xeeeaff }
  };
  const EYE = 0x2b2d42, WHITE = 0xffffff, PINK = 0xff9ab0, OR2 = 0xffb300;

  /* phụ kiện trên đầu theo mùa (đặt ở (x, y, z), r = bán kính đầu) */
  function accessory(L, season, x, y, z, r, P) {
    if (season === "winter") {   // mũ len + bông
      add(L, "cyl", WHITE, x, y - 0.04, z, r * 0.9, 0.16, r * 0.9); add(L, "cone", P.accent, x, y + 0.08, z, r * 0.8, r * 1.0, r * 0.8, 0, -0.12, 0.1); add(L, "sph", WHITE, x + 0.03, y + r * 1.08, z - 0.02, 0.13);
    } else if (season === "autumn") {   // lá phong
      for (let i = 0; i < 3; i++) { const a = i * 2.094; add(L, "sph", i === 1 ? 0xf08a24 : 0xd33a2c, x + Math.sin(a) * 0.16, y + 0.06, z + Math.cos(a) * 0.16, 0.2, 0.04, 0.11, a); }
      add(L, "cyl", 0x7a5236, x, y, z, 0.025, 0.1, 0.025);
    } else if (season === "desert") {   // xương rồng tí hon có hoa
      add(L, "box", 0x4f9d4e, x, y, z, 0.15, 0.34, 0.15); add(L, "box", 0x4f9d4e, x + 0.14, y + 0.12, z, 0.14, 0.07, 0.07); add(L, "box", 0x4f9d4e, x + 0.2, y + 0.12, z, 0.07, 0.17, 0.07); add(L, "sph", 0xff7eb6, x, y + 0.36, z, 0.07);
    } else if (season === "tropic") {   // hoa dâm bụt
      for (let i = 0; i < 5; i++) { const a = i * 1.2566; add(L, "sph", 0xff4f87, x + Math.sin(a) * 0.15, y + 0.08, z + Math.cos(a) * 0.15, 0.14, 0.05, 0.14, a); }
      add(L, "sph", 0xffd43b, x, y + 0.12, z, 0.07);
    } else if (season === "spring") {   // 3 bông hoa
      [[-0.15, 0, 0xff8fc0], [0.14, 0.04, 0xffd43b], [0, -0.12, WHITE]].forEach(f => { add(L, "cyl", 0x4e9e3a, x + f[0], y - 0.02, z + f[1], 0.018, 0.2, 0.018); add(L, "sph", f[2], x + f[0], y + 0.22, z + f[1], 0.09); add(L, "sph", 0xffb300, x + f[0], y + 0.24, z + f[1] + 0.05, 0.04); });
    }
  }
  /* mặt dễ thương: mắt to + điểm sáng + má hồng + miệng nhỏ (cx, cy, cz = tâm mặt; fw = nửa rộng mặt; fz = chiều sâu mặt phía trước) */
  function face(L, cx, ey, ez, sp, es) {
    [-1, 1].forEach(k => { add(L, "sph", EYE, cx + k * sp, ey, ez, 0.1 * es, 0.13 * es, 0.06 * es); add(L, "sph", WHITE, cx + k * (sp - 0.03 * es), ey + 0.05 * es, ez + 0.04 * es, 0.035 * es); });
  }
  function cheeks(L, cx, cy, cz, sp) { [-1, 1].forEach(k => add(L, "sph", PINK, cx + k * sp, cy, cz, 0.1, 0.06, 0.03)); }

  /* ----- bong bóng chữ (sprite) và ô chữ cái, dùng chung ảnh ----- */
  const TEX = {};
  function bubbleTex(txt, color) {
    const key = txt + color; if (TEX[key]) return TEX[key];
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
    x.fillStyle = "#fff"; x.strokeStyle = color; x.lineWidth = 8; x.beginPath(); x.arc(64, 60, 50, 0, 7); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(52, 104); x.lineTo(64, 124); x.lineTo(76, 104); x.closePath(); x.fill(); x.stroke(); x.fillStyle = "#fff"; x.fillRect(54, 100, 20, 8);
    x.fillStyle = color; x.font = "bold 70px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, 64, 62);
    return TEX[key] = new THREE.CanvasTexture(c);
  }
  const LMAT = {};
  function letterMat(ch) {
    if (LMAT[ch]) return LMAT[ch];
    const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
    x.fillStyle = "#fff6d6"; x.fillRect(2, 2, 60, 60); x.strokeStyle = "#8a6a2f"; x.lineWidth = 4; x.strokeRect(3, 3, 58, 58);
    x.fillStyle = "#3b2a1a"; x.font = "bold 44px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ch, 32, 35);
    return LMAT[ch] = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide });
  }
  let TILE = null;
  const LETTERS = "ABCDEFGHILMNOPRSTW";

  /* ----- 9 loại quái: mỗi hàm dựng vào group "body" và trả về phần hoạt hình riêng ----- */
  function mesh(ctx, parent, L, opacity) { const m = bake(L, opacity === undefined ? 1 : opacity); parent.add(m); ctx.mats.push({ m: m.material, base: opacity === undefined ? 1 : opacity }); return m; }
  function sprite(ctx, parent, txt, color, x, y, z, size) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTex(txt, color), depthWrite: false })); s.scale.set(size, size, 1); s.position.set(x, y, z); s.userData.flag = true; parent.add(s); ctx.mats.push({ m: s.material, base: 1 }); return s;
  }
  const BUILD = {
    ghost(ctx, body, P, season) {   // Echo Ghost: bóng ma tròn trịa, váy lượn sóng, nổi bồng bềnh
      const B = [], F = [], c = P.ghost;
      add(B, "sph", c, 0, 0.86, 0, 0.54, 0.54, 0.5); add(B, "cyl", c, 0, 0.24, 0, 0.54, 0.62, 0.5);
      for (let i = 0; i < 8; i++) { const a = i * 0.785; add(B, "sph", c, Math.sin(a) * 0.4, 0.27, Math.cos(a) * 0.37, 0.17, 0.15, 0.17); }
      add(B, "sph", c, -0.58, 0.72, 0.08, 0.15, 0.24, 0.15, 0, 0, 0.5); add(B, "sph", c, 0.58, 0.72, 0.08, 0.15, 0.24, 0.15, 0, 0, -0.5);
      face(F, 0, 0.94, 0.44, 0.2, 1); cheeks(F, 0, 0.8, 0.45, 0.33); add(F, "sph", EYE, 0, 0.74, 0.5, 0.055, 0.045, 0.03);
      accessory(F, season, 0, 1.36, 0, 0.5, P);
      mesh(ctx, body, B, 0.86); mesh(ctx, body, F, 1);
      return { float: 0.12, bob: 0.07 };
    },
    bug(ctx, body, P, season) {   // Riddle Bug: bọ cánh cứng, râu có bi, chấm hỏi trên đầu
      const B = [], A = [], F = [];
      add(B, "sph", P.main, 0, 0.55, -0.05, 0.6, 0.46, 0.7); add(B, "sph", P.dark, 0, 0.55, -0.05, 0.04, 0.5, 0.7);   // vỏ + đường giữa lưng
      [[0, 0.98, -0.28], [0.3, 0.88, 0.05], [-0.3, 0.88, 0.05], [0.34, 0.8, -0.38], [-0.34, 0.8, -0.38]].forEach(s => add(B, "sph", P.dark, s[0], s[1], s[2], 0.11, 0.05, 0.11));
      add(B, "sph", 0xfff0d6, 0, 0.7, 0.62, 0.36, 0.34, 0.34);   // đầu
      [-1, 1].forEach(k => { for (let i = 0; i < 3; i++) add(B, "cyl", P.dark, k * 0.5, 0.05, -0.38 + i * 0.36, 0.05, 0.32, 0.05, 0, 0, -k * 0.9); });   // 6 chân
      face(F, 0, 0.78, 0.9, 0.15, 0.95); cheeks(F, 0, 0.62, 0.92, 0.27); add(F, "sph", EYE, 0, 0.6, 0.96, 0.05, 0.035, 0.03);
      accessory(F, season, 0, 0.98, -0.3, 0.3, P);
      [-1, 1].forEach(k => { add(A, "cyl", P.dark, k * 0.15, 0.95, 0.7, 0.025, 0.5, 0.025, 0, 0.25, -k * 0.35); add(A, "sph", P.accent, k * 0.3, 1.42, 0.78, 0.07); });
      mesh(ctx, body, B); mesh(ctx, body, F); const ant = mesh(ctx, body, A);
      const q = sprite(ctx, body, "?", "#7048e8", 0, 1.75, 0.3, 0.55);
      return { ant, q, qy: 1.75 };
    },
    worm(ctx, body, P, season) {   // Scramble Worm: sâu nhiều đốt, mỗi đốt mang một chữ cái
      const B = [], F = [], segs = [[-0.78, 0.26, 0.3], [-0.42, 0.34, 0.34], [-0.1, 0.56, 0.38], [0.12, 0.84, 0.42]];
      segs.forEach((s, i) => add(B, "sph", i % 2 ? P.dark : P.main, 0, s[1], s[0], s[2], s[2], s[2]));
      add(B, "sph", P.main, 0, 1.02, 0.3, 0.46, 0.44, 0.44);
      [-1, 1].forEach(k => add(B, "cone", P.accent, k * 0.2, 1.38, 0.2, 0.05, 0.22, 0.05, 0, 0, -k * 0.3));
      face(F, 0, 1.08, 0.7, 0.19, 0.95); cheeks(F, 0, 0.94, 0.72, 0.3); add(F, "sph", EYE, 0, 0.9, 0.74, 0.06, 0.04, 0.03);
      accessory(F, season, 0, 1.44, 0.25, 0.4, P);
      mesh(ctx, body, B); mesh(ctx, body, F);
      if (!TILE) TILE = new THREE.PlaneGeometry(0.36, 0.36);
      const tiles = segs.map((s, i) => { const t = new THREE.Mesh(TILE, letterMat(LETTERS[(Math.random() * LETTERS.length) | 0])); t.position.set(0, s[1] + s[2] * 0.96, s[0] + 0.02); t.rotation.x = -0.95; t.userData.flag = true; body.add(t); return t; });
      return { tiles };
    },
    crab(ctx, body, P, season) {   // Question Crab: cua giơ càng, mắt cuống
      const B = [], F = [];
      add(B, "sph", P.main, 0, 0.46, 0, 0.74, 0.4, 0.56); [[0, 0.8, -0.1], [0.3, 0.74, 0.1], [-0.3, 0.74, 0.1]].forEach(s => add(B, "sph", P.dark, s[0], s[1] - 0.12, s[2], 0.11, 0.05, 0.11));
      [-1, 1].forEach(k => { add(B, "cyl", P.dark, k * 0.22, 0.7, 0.3, 0.035, 0.32, 0.035); for (let i = 0; i < 3; i++) add(B, "cyl", P.dark, k * 0.62, 0.12, -0.18 + i * 0.22, 0.04, 0.42, 0.04, 0, 0, k * 1.0); });
      [-1, 1].forEach(k => { add(F, "sph", WHITE, k * 0.22, 1.08, 0.3, 0.12); add(F, "sph", EYE, k * 0.22, 1.09, 0.4, 0.065); add(F, "sph", WHITE, k * 0.2, 1.12, 0.44, 0.02); });
      cheeks(F, 0, 0.45, 0.5, 0.36); add(F, "sph", EYE, 0, 0.42, 0.54, 0.07, 0.04, 0.03);
      accessory(F, season, 0, 0.72, -0.1, 0.34, P);
      mesh(ctx, body, B); mesh(ctx, body, F);
      const claws = [-1, 1].map(k => { const C = [], gr = new THREE.Group(); gr.position.set(k * 0.66, 0.6, 0.3); body.add(gr);
        add(C, "cyl", P.main, 0, 0, 0, 0.06, 0.4, 0.06, 0, 0, -k * 0.5); add(C, "sph", P.accent, k * 0.22, 0.52, 0.04, 0.27, 0.23, 0.22); add(C, "cone", P.dark, k * 0.22, 0.6, 0.2, 0.09, 0.2, 0.09, 0, 1.0, 0); add(C, "sph", EYE, k * 0.22, 0.54, 0.25, 0.03);
        mesh(ctx, gr, C); return gr; });
      return { claws };
    },
    bat(ctx, body, P, season) {   // Blank Bat: dơi tròn, tai to, cánh vỗ
      const B = [], F = [], dk = P.dark;
      add(B, "sph", P.main, 0, 0.8, 0, 0.5, 0.48, 0.46); add(B, "sph", 0xfff0d6, 0, 0.74, 0.2, 0.32, 0.3, 0.22);
      [-1, 1].forEach(k => { add(B, "cone", P.main, k * 0.28, 1.12, 0, 0.17, 0.36, 0.1, 0, 0, -k * 0.25); add(B, "cone", PINK, k * 0.28, 1.14, 0.03, 0.09, 0.22, 0.05, 0, 0, -k * 0.25); add(B, "sph", dk, k * 0.17, 0.32, 0.05, 0.1, 0.07, 0.13); });
      face(F, 0, 0.92, 0.4, 0.19, 1.05); cheeks(F, 0, 0.76, 0.42, 0.33); add(F, "sph", EYE, 0, 0.7, 0.46, 0.05, 0.035, 0.03); [-1, 1].forEach(k => add(F, "cone", WHITE, k * 0.07, 0.69, 0.45, 0.025, 0.06, 0.025, 0, 3.14));
      accessory(F, season, 0, 1.24, 0.0, 0.3, P);
      mesh(ctx, body, B); mesh(ctx, body, F);
      const wings = [-1, 1].map(k => { const W = [], gr = new THREE.Group(); gr.position.set(k * 0.46, 0.85, -0.02); body.add(gr);
        add(W, "sph", dk, k * 0.45, 0.06, 0, 0.5, 0.045, 0.3); [0.1, 0.4, 0.7].forEach(f => add(W, "sph", dk, k * (0.3 + f * 0.7), -0.02, 0.18 - f * 0.1, 0.12, 0.05, 0.12));
        mesh(ctx, gr, W); return gr; });
      const q = sprite(ctx, body, "__", "#e8590c", 0.5, 1.55, 0.1, 0.5);
      return { wings, q, qy: 1.55, float: 0.2 };
    },
    turtle(ctx, body, P, season) {   // Tense Turtle: rùa lo lắng, trên mai có đồng hồ kim quay tích tắc
      const B = [], F = [], skin = P.ghost, TH = 0.7;
      add(B, "sph", P.dark, 0, 0.66, -0.05, 0.8, 0.56, 0.86); add(B, "sph", skin, 0, 0.22, 0, 0.7, 0.2, 0.74);
      add(B, "sph", P.main, 0, 1.2, -0.4, 0.26, 0.07, 0.26); [[-0.52, 0.92, -0.25], [0.52, 0.92, -0.25], [-0.48, 0.88, -0.62], [0.48, 0.88, -0.62]].forEach(q => add(B, "sph", P.main, q[0], q[1], q[2], 0.22, 0.07, 0.22, 0, 0, q[0] > 0 ? -0.5 : 0.5));   // mảnh mai
      add(B, "sph", skin, 0, 0.5, 0.62, 0.26, 0.24, 0.3); add(B, "sph", skin, 0, 0.64, 0.9, 0.34, 0.32, 0.36);   // cổ + đầu
      [[-0.48, 0.42], [0.48, 0.42], [-0.48, -0.5], [0.48, -0.5]].forEach(q => add(B, "sph", skin, q[0], 0.17, q[1], 0.17, 0.17, 0.21));
      add(B, "cone", skin, 0, 0.3, -0.9, 0.09, 0.3, 0.09, 0, -1.4);
      add(B, "cyl", P.accent, 0, 1.11, 0.22, 0.35, 0.05, 0.35, 0, TH); add(B, "cyl", WHITE, 0, 1.13, 0.22, 0.3, 0.05, 0.3, 0, TH);   // viền + mặt đồng hồ
      face(F, 0, 0.74, 1.17, 0.15, 0.85); cheeks(F, 0, 0.58, 1.18, 0.25); add(F, "box", EYE, 0, 0.5, 1.22, 0.1, 0.02, 0.03);
      [-1, 1].forEach(k => add(F, "box", EYE, k * 0.15, 0.88, 1.16, 0.14, 0.03, 0.04, 0, 0, -k * 0.45));   // lông mày lo lắng
      add(F, "sph", 0x7fd3ff, 0.36, 0.92, 1.05, 0.07, 0.09, 0.06); add(F, "cone", 0x7fd3ff, 0.36, 0.95, 1.05, 0.05, 0.11, 0.05);   // giọt mồ hôi
      accessory(F, season, 0, 0.94, 0.86, 0.3, P);
      mesh(ctx, body, B); mesh(ctx, body, F);
      const hg = new THREE.Group(); hg.position.set(0, 1.16 + 0.03, 0.22 + 0.03); hg.rotation.x = TH; body.add(hg);   // hai kim: quay quanh trục pháp tuyến mặt đồng hồ
      const hands = [0.26, 0.17].map((len, i) => { const L = [], g = new THREE.Group(); add(L, "box", i ? P.accent : EYE, 0, 0, len / 2, i ? 0.05 : 0.035, 0.025, len); add(L, "sph", EYE, 0, 0.01, 0, 0.04); g.position.y = i * 0.012; hg.add(g); mesh(ctx, g, L); return g; });
      return { hands };
    },
    slime(ctx, body, P, season) {   // Shy Slime: giọt nhầy nửa trong suốt, má hồng, e thẹn
      const B = [], C = [], F = [];
      add(B, "sph", P.main, 0, 0.6, 0, 0.7, 0.62, 0.7); add(B, "sph", P.main, 0, 0.1, 0, 0.84, 0.15, 0.84); [[-0.55, 0.3], [0.5, 0.42], [0.1, -0.7]].forEach(q => add(B, "sph", P.main, q[0], 0.12, q[1], 0.17, 0.13, 0.17));   // thân + vũng + giọt chảy
      add(C, "sph", P.dark, 0, 0.5, 0, 0.3, 0.26, 0.3); [[0.3, 0.78, -0.1, 0.09], [-0.28, 0.4, 0.2, 0.07], [0.1, 0.98, 0.15, 0.06], [-0.2, 0.85, -0.2, 0.05]].forEach(q => add(C, "sph", WHITE, q[0], q[1], q[2], q[3]));   // lõi + bọt khí
      face(F, 0, 0.68, 0.62, 0.22, 0.9); [-1, 1].forEach(k => add(F, "sph", 0xff6f91, k * 0.4, 0.52, 0.58, 0.16, 0.09, 0.04)); add(F, "sph", EYE, 0, 0.48, 0.67, 0.05, 0.03, 0.03);
      add(F, "sph", WHITE, -0.38, 0.68, 0.64, 0.045); add(F, "sph", WHITE, 0.46, 0.7, 0.62, 0.04);   // ánh nhìn né sang bên
      accessory(F, season, 0, 1.16, 0.0, 0.4, P);
      mesh(ctx, body, B, 0.72); mesh(ctx, body, C, 0.92); mesh(ctx, body, F);
      return { jelly: 2.8, bob: 0.025 };
    },
    parrot(ctx, body, P, season) {   // Mimic Parrot: vẹt nhiều màu, mào + đuôi cầu vồng, mỏ mở ra nhại lại
      const B = [], F = [], J = [], R = [0xff4d4d, 0xffa94d, 0xffe066, 0x69db7c, 0x4dabf7, 0x9775fa], OR = 0xffb300;
      add(B, "sph", P.main, 0, 0.78, -0.05, 0.42, 0.52, 0.4); add(B, "sph", P.ghost, 0, 0.7, 0.12, 0.3, 0.4, 0.24); add(B, "sph", P.main, 0, 1.3, 0.12, 0.34, 0.32, 0.32); add(B, "sph", 0xfff6e0, 0, 1.27, 0.3, 0.26, 0.22, 0.16);
      [[0, 0.08, 0], [-1, 0.1, 0.4], [1, 0.1, -0.4]].forEach((c, i) => add(B, "cone", R[i * 2], c[0] * 0.1, 1.58, -0.02, 0.07, 0.26 - i * 0.02, 0.07, 0, -0.3, -c[2]));   // mào
      add(B, "cone", OR, 0, 1.24, 0.52, 0.13, 0.26, 0.13, 0, 1.15); add(B, "cone", 0xe69500, 0, 1.18, 0.64, 0.07, 0.12, 0.07, 0, 2.9);   // mỏ trên + móc
      [-1, 1].forEach(k => { add(B, "cyl", OR, k * 0.14, 0, 0, 0.05, 0.4, 0.05); add(B, "box", OR, k * 0.14, 0, 0.1, 0.16, 0.05, 0.24); });
      for (let i = 0; i < 6; i++) add(B, "cone", R[i], (i - 2.5) * 0.09, 0.68, -0.4, 0.07, 0.95 + (i % 2) * 0.18, 0.05, 0, -2.1, (i - 2.5) * 0.09);   // đuôi cầu vồng
      face(F, 0, 1.36, 0.4, 0.15, 0.9); cheeks(F, 0, 1.22, 0.4, 0.23); accessory(F, season, 0, 1.64, 0.08, 0.28, P);
      add(J, "cone", 0xe69500, 0, 0, 0, 0.1, 0.22, 0.1, 0, 1.5);   // mỏ dưới (gốc ở khớp hàm)
      mesh(ctx, body, B); mesh(ctx, body, F);
      const jaw = new THREE.Group(); jaw.position.set(0, 1.19, 0.44); body.add(jaw); mesh(ctx, jaw, J);
      const pwings = [-1, 1].map(k => { const W = [], g = new THREE.Group(); g.position.set(k * 0.4, 1.0, -0.04); body.add(g);
        add(W, "sph", 0x4dabf7, k * 0.05, -0.25, 0, 0.12, 0.42, 0.22); add(W, "sph", 0x69db7c, k * 0.07, -0.52, -0.02, 0.1, 0.22, 0.18); add(W, "sph", 0xffe066, k * 0.08, -0.68, -0.03, 0.08, 0.14, 0.14); mesh(ctx, g, W); return g; });
      const q = sprite(ctx, body, "♪", "#2f9e44", 0.5, 2.05, 0.2, 0.5);
      return { pwings, jaw, q, qy: 2.05 };
    },
    owl(ctx, body, P, season) {   // Story Owl: cú đeo kính, ôm quyển sách mở
      const B = [], F = [], K = [], bk = P.accent;
      add(B, "sph", P.main, 0, 0.62, 0, 0.56, 0.62, 0.5); add(B, "sph", 0xfff0d6, 0, 0.58, 0.2, 0.4, 0.48, 0.32);
      add(B, "sph", P.main, 0, 1.22, 0.04, 0.5, 0.4, 0.42); add(B, "sph", 0xfff0d6, 0, 1.2, 0.28, 0.4, 0.3, 0.2);
      [-1, 1].forEach(k => { add(B, "cone", P.dark, k * 0.3, 1.5, 0, 0.12, 0.3, 0.1, 0, 0, -k * 0.35); add(B, "sph", P.dark, k * 0.5, 0.62, -0.02, 0.14, 0.44, 0.3, 0, 0, k * 0.2); add(B, "sph", P.dark, k * 0.36, 0.5, 0.32, 0.12, 0.14, 0.17);
        add(B, "sph", OR2, k * 0.17, 0.07, 0.28, 0.15, 0.08, 0.2); });
      add(B, "cone", 0xffb300, 0, 1.13, 0.5, 0.07, 0.15, 0.07, 0, 1.7); add(B, "cone", P.dark, 0, 0.22, -0.5, 0.2, 0.3, 0.12, 0, -1.7);
      [-1, 1].forEach(k => { add(F, "sph", 0x6b4a2f, k * 0.19, 1.26, 0.44, 0.2, 0.2, 0.05); add(F, "sph", WHITE, k * 0.19, 1.26, 0.47, 0.16, 0.16, 0.04); add(F, "sph", EYE, k * 0.19, 1.25, 0.51, 0.085, 0.1, 0.04); add(F, "sph", WHITE, k * 0.16, 1.3, 0.54, 0.03); add(F, "box", 0x6b4a2f, k * 0.4, 1.27, 0.28, 0.03, 0.03, 0.3); });   // kính
      add(F, "box", 0x6b4a2f, 0, 1.25, 0.45, 0.12, 0.03, 0.04); cheeks(F, 0, 1.08, 0.44, 0.3); accessory(F, season, 0, 1.6, 0.0, 0.38, P);
      add(K, "box", bk, 0, -0.04, -0.01, 0.84, 0.04, 0.34); add(K, "box", 0xfff6e0, -0.19, 0.0, 0, 0.36, 0.04, 0.3, 0, 0, -0.2); add(K, "box", 0xfff6e0, 0.19, 0.0, 0, 0.36, 0.04, 0.3, 0, 0, 0.2);
      [-1, 1].forEach(k => [-0.08, 0, 0.08].forEach(z => add(K, "box", 0xb8a98a, k * 0.2, 0.035, z, 0.26, 0.01, 0.02, 0, 0, k * 0.2)));   // dòng chữ
      mesh(ctx, body, B); mesh(ctx, body, F);
      const book = new THREE.Group(); book.position.set(0, 0.62, 0.52); book.rotation.x = -0.6; body.add(book); mesh(ctx, book, K);
      return { book };
    }
  };

  /* ----- quái dựng bằng Tripo (GLB tĩnh, cử động bằng code như quái khối). Khoá = mùa:loại quái cũ → đổi hình + tên hiển thị.
     yaw = xoay cho mặt hướng +z · h = chiều cao (m). Chưa tải xong thì dùng quái khối, con sinh sau sẽ là mô hình mới. ----- */
  const GLB = {
    "spring:ghost": { file: "to-he", name: "To He", yaw: -Math.PI / 2, h: 1.25, sway: 0.05, wave: 0.07, waveK: 7 },   // thân mềm: uốn lượn như sên
    "spring:bug": { file: "tacke-gecko", name: "Tacke Gecko", yaw: 0, h: 1.7, sway: 0.11, wave: 0.0, step: 0.12 },   // chim 2 chân: lắc đầu, nhún theo bước
    /* 18/12: quái Việt vòng 1 (ảnh concept sổ tay → Tripo image_to_model P1, 50 credit/con, chưa gắn xương – cử động bằng code) */
    "tropic:crab": { file: "hermit-crab", name: "Hermit Crab", yaw: -Math.PI / 2, h: 1.5, sway: 0.07, step: 0.08 },   // bạch tuộc trong vỏ: xúc tu lắc
    "desert:crab": { file: "rooster-shrimp", name: "Shrimp-Tail Rooster", yaw: -Math.PI, h: 1.35, sway: 0.08, step: 0.1 },   // ảnh vẽ nghiêng → xoay thêm 90°
    "desert:worm": { file: "elephant-mouse", name: "Elephant-Head Mousetail", yaw: -Math.PI / 2, h: 1.5, sway: 0.05, wave: 0.05, waveK: 5 },
    "autumn:bug": { file: "mud-buffalo", name: "Mud Buffalo", yaw: -Math.PI / 2, h: 1.35, sway: 0.04, step: 0.1 },   // bọ hung sừng: nặng, nhún mạnh
    "autumn:bat": { file: "bu-nhin", name: "Bu Nhin", yaw: -Math.PI / 2, h: 1.6, sway: 0.09, step: 0.06 },   // bù nhìn chân nhện
    "winter:ghost": { file: "roi-nuoc", name: "Roi Nuoc", yaw: -Math.PI / 2, h: 1.5, sway: 0.08, step: 0.06 },   // rối nước chân nhện nước
    "winter:crab": { file: "swan-toad", name: "Swan-Craving Toad", yaw: -Math.PI / 2, h: 1.5, sway: 0.04, step: 0.16 }   // cóc: nhảy cao
  };
  /* Cử động không cần xương: đẩy đỉnh trong shader. hN = độ cao tương đối (0 chân → 1 đỉnh) nên chân đứng yên, phần trên lắc;
     sóng chạy dọc thân (trục dài) cho quái thân mềm. uSp = tốc độ (đứng 1, đi 2,6). */
  const WOB_HEAD = "#include <common>\nuniform float uT, uSp, uSway, uWave, uWaveK, uMinY, uH, uLen; uniform int uAxis;";
  const WOB_BODY = `#include <begin_vertex>
    float hN = clamp((transformed.y - uMinY) / uH, 0.0, 1.0); float L = (uAxis == 0 ? transformed.x : transformed.z) / uLen;
    float sw = uSway * uH * hN * hN;
    transformed.x += sin(uT * uSp * 3.1 + hN * 2.2) * sw; transformed.z += cos(uT * uSp * 2.3 + hN * 1.7) * sw * 0.7;
    transformed.y += sin(L * uWaveK - uT * uSp * 5.0) * uWave * uH * (1.0 - hN * 0.4);
    transformed.y *= 1.0 + sin(uT * uSp * 2.0) * 0.02;`;
  const GT = {}, GW = {};
  function loadGlb(file) {
    if (GT[file] || GW[file] || !THREE.GLTFLoader) return; GW[file] = 1;
    new THREE.GLTFLoader().load("assets/monsters/" + file + ".glb", gl => {
      const inner = gl.scene, wrap = new THREE.Group(); wrap.add(inner); GT[file] = wrap;
      Object.values(GLB).filter(o => o.file === file).slice(0, 1).forEach(o => {
        inner.rotation.y = o.yaw; inner.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(inner), c = b.getCenter(new THREE.Vector3()), k = o.h / (b.max.y - b.min.y);
        inner.scale.setScalar(k); inner.position.set(-c.x * k, -b.min.y * k, -c.z * k);
      });
      inner.traverse(m => { if (m.isMesh) { m.castShadow = false; m.frustumCulled = true;
        const mp = m.material && m.material.map; if (mp) { mp.encoding = THREE.LinearEncoding; mp.needsUpdate = true; }   // hiện đúng màu ảnh như phần còn lại của game (game không đổi sRGB)
        m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox, sx = bb.max.x - bb.min.x, sz = bb.max.z - bb.min.z;
        m.userData.wob = { minY: bb.min.y, h: bb.max.y - bb.min.y, axis: sx >= sz ? 0 : 1, len: Math.max(sx, sz) }; } });
      wrap.updateMatrixWorld(true); const fb = new THREE.Box3().setFromObject(wrap); wrap.userData.foot = Math.max(fb.max.x - fb.min.x, fb.max.z - fb.min.z) * 0.42;
    }, undefined, () => { GW[file] = 0; });
  }
  function preload(season) { Object.keys(GLB).forEach(k => { if (!season || k.indexOf(season + ":") === 0) loadGlb(GLB[k].file); }); }   // season: chỉ tải quái của vùng đang đứng (nhẹ máy)
  function make(type, season, lv) {
    init();
    const G = GLB[season + ":" + type]; if (G) loadGlb(G.file);
    if (G && GT[G.file]) return makeGlb(G, lv);
    const P = PAL[season] || PAL.none, build = BUILD[type] || BUILD.ghost, g = new THREE.Group(), body = new THREE.Group(); g.add(body);
    body.scale.setScalar((1 + Math.min(lv || 1, 30) * 0.005) * ({ ghost: 0.86, worm: 0.84, bug: 0.9, parrot: 0.82, owl: 0.92, slime: 0.95 }[type] || 1));   // chỉnh để mọi loài cao khoảng 1,2–1,8 m
    const ctx = { mats: [] }, X = build(ctx, body, P, PAL[season] ? season : "none"), k0 = body.scale.x, phase = Math.random() * 6.28;
    const letters = X.tiles || [];
    let cur = "idle", st = 0, flashOn = false, lastAlpha = 1, dead = false;
    function setAlpha(a) { if (a === lastAlpha) return; lastAlpha = a; ctx.mats.forEach(o => { const t = a < 1; if (o.m.transparent !== (t || o.base < 1)) o.m.transparent = t || o.base < 1; o.m.opacity = o.base * a; }); }
    function setFlash(on) { if (on === flashOn) return; flashOn = on; ctx.mats.forEach(o => { if (o.m.emissive) o.m.emissive.setHex(on ? 0xcccccc : 0); }); }
    function update(dt, t, state) {
      state = state || "idle";
      if (state !== cur) { cur = state; st = 0; if (state !== "die" && dead) { dead = false; body.visible = true; setAlpha(1); letters.forEach(l => l.visible = true); } }
      st += dt;
      const ph = t * 2.2 + phase; let bx = 0, by = X.float || 0, bz = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, alpha = 1, flash = false, lunge = 0, wave = 1;
      if (state === "idle") { by += Math.sin(ph) * (X.bob || 0.03); sy = 1 + Math.sin(ph) * 0.025 * (X.jelly || 1); sx = 1 - Math.sin(ph) * 0.012 * (X.jelly || 1); }
      else if (state === "walk") { const w = t * 8 + phase; rz = Math.sin(w) * 0.12; by += Math.abs(Math.sin(w)) * 0.08; sy = 1 + Math.sin(w * 2) * 0.03; wave = 2.2; }
      else if (state === "attack") {   // 0–0,5 s: lùi lấy đà, phồng lên, rung (báo trước cho người chơi né) · 0,5–0,8 s: lao tới mạnh
        if (st < 0.5) { const w = Math.sin(Math.min(1, st / 0.5) * Math.PI / 2); bz = -0.4 * w; rx = -0.3 * w; sy = 1 + 0.14 * w; sx = 1 - 0.06 * w; bx = Math.sin(st * 60) * 0.03 * w; flash = st > 0.3 && Math.floor(st * 20) % 2 === 0; }
        else { const p = Math.min(1, (st - 0.5) / 0.3); lunge = Math.sin(p * Math.PI); bz = -0.4 * (1 - p) + lunge * 1.1; rx = lunge * 0.45; by += lunge * 0.15; sy = 1 - lunge * 0.15; sx = 1 + lunge * 0.1; }
        wave = 3; }
      else if (state === "hit") {   // trúng đòn: nhá trắng, bẹp rồi nảy như thạch, ngả ra sau, rung
        const f = Math.max(0, 1 - st / 0.4), j = Math.cos(st * 32) * f;
        bx = Math.sin(st * 55) * 0.12 * f; rz = Math.sin(st * 40) * 0.12 * f; rx = -0.35 * f; flash = st < 0.09; sy = 1 - 0.22 * j; sx = 1 + 0.14 * j; }
      else if (state === "die") {   // nảy lên + xoay, rồi bẹp xuống và mờ dần
        const p = Math.min(1, st / 0.8), up = Math.min(1, p / 0.3), dn = Math.max(0, (p - 0.3) / 0.7);
        by = Math.sin(up * Math.PI / 2) * 0.7 * (1 - dn) ; ry = p * 7; sy = p < 0.3 ? 1 + 0.2 * up : 1.2 - 1.0 * dn; sx = p < 0.3 ? 1 - 0.1 * up : 0.9 + 0.5 * dn; flash = p < 0.12; alpha = 1 - dn * dn;
        if (p >= 1 && !dead) { dead = true; body.visible = false; } letters.forEach(l => l.visible = p < 0.3); }
      body.position.set(bx, by, bz); body.rotation.set(rx, ry, rz); body.scale.set(k0 * sx, k0 * sy, k0 * sx);
      setAlpha(alpha); setFlash(flash);
      // phần riêng từng loài
      if (X.ant) { X.ant.rotation.z = Math.sin(t * 5 * wave + phase) * 0.14; X.ant.rotation.x = Math.sin(t * 3 + phase) * 0.1 + lunge * 0.3; }
      if (X.claws) X.claws.forEach((c, i) => { const s = i ? 1 : -1; c.rotation.z = s * (Math.sin(t * 2.4 * wave + phase + i) * 0.12 + 0.08); c.rotation.x = -0.15 + lunge * 1.5 + (state === "idle" ? Math.sin(t * 2.4 + i * 2) * 0.12 : 0); });
      if (X.wings) X.wings.forEach((w, i) => { const s = i ? 1 : -1, f = state === "die" ? -0.3 : Math.sin(t * (state === "idle" ? 7 : 13) + phase) * (state === "idle" ? 0.35 : 0.6) + 0.15 - lunge * 0.6; w.rotation.z = s * f; });
      if (X.hands) { const a = t * (state === "attack" ? 7 : 1.6) + phase; X.hands[0].rotation.y = a; X.hands[1].rotation.y = a / 12; }   // kim đồng hồ rùa
      if (X.pwings) X.pwings.forEach((w, i) => { const s = i ? 1 : -1, f = state === "die" ? 0 : 0.1 + (state === "idle" ? Math.max(0, Math.sin(t * 3 + phase)) * 0.1 : Math.abs(Math.sin(t * 14 + phase)) * (state === "walk" ? 0.5 : 0.95)); w.rotation.z = s * f; });
      if (X.jaw) X.jaw.rotation.x = state === "attack" ? 0.6 : state === "die" ? 0.2 : 0.06 + Math.max(0, Math.sin(t * 2.5 + phase)) * (state === "idle" ? 0.3 : 0.15);   // mỏ mở ra nhại lại
      if (X.book) { X.book.rotation.z = Math.sin(t * 1.7 + phase) * 0.06; X.book.rotation.x = -0.6 - lunge * 0.5; }
      if (X.q) { X.q.position.y = X.qy + Math.sin(t * 3 + phase) * 0.05; }
    }
    return { g, update };
  }
  function makeGlb(G, lv) {   // bản sao mô hình Tripo + chất liệu riêng mỗi con (để nháy trắng / mờ dần)
    const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
    const m = GT[G.file].clone(true), mats = []; body.add(m);
    const U = { uT: { value: 0 }, uSp: { value: 1 } };
    m.traverse(o => { if (!o.isMesh) return; const s0 = o.material, w = o.userData.wob || { minY: 0, h: 1, axis: 0, len: 1 };
      const mt = new THREE.MeshLambertMaterial({ map: s0.map, color: 0xffffff, side: s0.side, emissive: 0x1c1c1c, emissiveMap: s0.map });   // Lambert: cùng kiểu ánh sáng với cả game, nhẹ máy; tự sáng rất nhẹ
      mt.onBeforeCompile = sh => { Object.assign(sh.uniforms, U, { uSway: { value: G.sway || 0 }, uWave: { value: G.wave || 0 }, uWaveK: { value: G.waveK || 6 }, uMinY: { value: w.minY }, uH: { value: w.h }, uLen: { value: w.len }, uAxis: { value: w.axis } });
        sh.vertexShader = sh.vertexShader.replace("#include <common>", WOB_HEAD).replace("#include <begin_vertex>", WOB_BODY); };
      mt.customProgramCacheKey = () => "wob"; o.material = mt; mats.push({ m: mt, base: 1 }); });
    const blob = new THREE.Mesh(new THREE.CircleGeometry(GT[G.file].userData.foot || 0.5, 20), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.25, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.03; g.add(blob);   // bóng mềm dưới chân: quái không còn trông lơ lửng   // Lambert: cùng kiểu ánh sáng với cả game, nhẹ máy hơn; tự sáng nhẹ để không tối khi quay lưng về mặt trời
    body.scale.setScalar(1 + Math.min(lv || 1, 30) * 0.005);
    const k0 = body.scale.x, phase = Math.random() * 6.28; let cur = "idle", st = 0, flashOn = false, lastAlpha = 1, dead = false;
    function setAlpha(a) { if (a === lastAlpha) return; lastAlpha = a; mats.forEach(o => { o.m.transparent = a < 1; o.m.opacity = a; o.m.depthWrite = a >= 1; }); }
    function setFlash(on) { if (on === flashOn) return; flashOn = on; mats.forEach(o => { if (o.m.emissive) o.m.emissive.setHex(on ? 0xdddddd : 0x1c1c1c); }); }
    function update(dt, t, state) {
      state = state || "idle";
      if (state !== cur) { cur = state; st = 0; if (state !== "die" && dead) { dead = false; body.visible = true; setAlpha(1); } }
      st += dt;
      const ph = t * 2.2 + phase; let bx = 0, by = 0, bz = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, alpha = 1, flash = false;
      if (state === "idle") { by = Math.sin(ph) * 0.03; sy = 1 + Math.sin(ph) * 0.025; sx = 1 - Math.sin(ph) * 0.012; }
      else if (state === "walk") { const w = t * 8 + phase; rz = Math.sin(w) * 0.1; by = Math.abs(Math.sin(w)) * (0.08 + (G.step || 0)); rx = (G.step ? 0.12 + Math.sin(w * 2) * 0.06 : 0); sy = 1 + Math.sin(w * 2) * 0.03; }
      else if (state === "attack") {
        if (st < 0.5) { const w = Math.sin(Math.min(1, st / 0.5) * Math.PI / 2); bz = -0.4 * w; rx = -0.25 * w; sy = 1 + 0.12 * w; sx = 1 - 0.05 * w; bx = Math.sin(st * 60) * 0.03 * w; flash = st > 0.3 && Math.floor(st * 20) % 2 === 0; }
        else { const p = Math.min(1, (st - 0.5) / 0.3), l = Math.sin(p * Math.PI); bz = -0.4 * (1 - p) + l * 1.1; rx = l * 0.4; by = l * 0.15; sy = 1 - l * 0.12; sx = 1 + l * 0.08; } }
      else if (state === "hit") { const f = Math.max(0, 1 - st / 0.4), j = Math.cos(st * 32) * f; bx = Math.sin(st * 55) * 0.12 * f; rz = Math.sin(st * 40) * 0.1 * f; rx = -0.3 * f; flash = st < 0.09; sy = 1 - 0.18 * j; sx = 1 + 0.12 * j; }
      else if (state === "die") { const p = Math.min(1, st / 0.8), up = Math.min(1, p / 0.3), dn = Math.max(0, (p - 0.3) / 0.7);
        by = Math.sin(up * Math.PI / 2) * 0.7 * (1 - dn); ry = p * 7; sy = p < 0.3 ? 1 + 0.2 * up : 1.2 - 1.0 * dn; sx = p < 0.3 ? 1 - 0.1 * up : 0.9 + 0.5 * dn; flash = p < 0.12; alpha = 1 - dn * dn;
        if (p >= 1 && !dead) { dead = true; body.visible = false; } }
      body.position.set(bx, by, bz); body.rotation.set(rx, ry, rz); body.scale.set(k0 * sx, k0 * sy, k0 * sx);
      setAlpha(alpha); setFlash(flash);
      U.uT.value = t + phase; U.uSp.value = state === "walk" ? 2.6 : state === "attack" ? 3.5 : state === "die" ? 0.3 : 1; blob.visible = state !== "die";
    }
    return { g, update, name: G.name, id: G.file };   // id = mã quái thiết kế (nhiệm vụ danh nhân: quests.js QUEST_MON)
  }
  /* 18/12: bỏ tải sẵn mọi quái lúc mở game – engine.js gọi preload(mùa) khi bước vào một vùng hoang dã */
  return { make, preload, ids: () => Object.values(GLB).map(G => G.file) };   // mã các quái thiết kế đã có mô hình
})();
