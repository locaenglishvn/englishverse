/* EnglishVerse – CÂY CỎ MÔ HÌNH (Quaternius, CC0 – assets/nature/, nguồn: assets/CREDITS.md). Hiện dùng cho mùa xuân (Blossom Valley + Bamboo Hills).
   - Cây: bộ "Textured Stylized Trees" (lá ảnh cắt hình, tán bông xốp; biến thể lá hồng = hoa anh đào). Thay cây "bông" lushTree của wilds.js.
   - Bụi, hoa, cây nhỏ, gốc cây: bộ "Ultimate Nature" (tô màu thuần). KHÔNG rải cỏ: nhìn từ camera cao thành đốm tối li ti (chủ dự án chê 18/11).
   - Lá: pháp tuyến hướng ra từ tâm tán → tán tròn mềm, không lộ mặt góc cạnh.
   Cách làm cho nhẹ máy: wilds.js chỉ ghi chỗ đặt (NATURE.tree / ground / bush) lúc dựng thế giới; file này nạp mô hình (~0,8 MB) rồi GỘP theo ô 40 m,
   mỗi ô × lớp × vật liệu = 1 lần vẽ. Cỏ/hoa chỉ vẽ trong 50 m quanh người chơi, cây trong 100 m (góc rộng 70 / 180 m). Không đổ bóng thật (bóng râm vẽ sẵn vào nền).
   Nạp lỗi → không có cây cỏ mới (vật cản vẫn giữ), game vẫn chạy. */
const NATURE = (function () {
  const DIR = "assets/nature/";
  const H = { Tree_1: 4.4, Tree_7: 4.8, Tree_9: 4.6, Tree_10: 4.0, Birch_2: 6.0, Birch_4: 6.4,   // chiều cao chuẩn (m); nhân thêm cỡ s khi đặt
    PineTree_Snow_1: 4.8, PineTree_Snow_3: 5.6, PineTree_Snow_5: 4.6, Cactus_1: 2.4, Cactus_2: 3.4, Cactus_3: 2.9, CactusFlowers_2: 3.0,
    PalmTree_1: 6.2, PalmTree_3: 5.6, PalmTree_4: 5.2,
    Bush_1: 0.95, Bush_2: 0.85, BushBerries_1: 0.95, Flowers: 0.42, TreeStump_Moss: 0.45 };
  const TREES = ["Tree_1", "Tree_7", "Tree_9", "Tree_10"];   // 4 mẫu nhẹ nhất (800–1.330 mặt)
  const KIND = {   // cây theo mùa (wilds.js gọi NATURE.place): [danh sách mẫu, biến thể lá]
    maple: () => rnd() < 0.3 ? [pick(["Birch_2", "Birch_4"]), "yellow"] : [pick(TREES), rnd() < 0.55 ? "orange" : "red"],   // thu
    pine: () => [pick(["PineTree_Snow_1", "PineTree_Snow_3", "PineTree_Snow_5"]), null],   // đông
    cactus: () => [pick(["Cactus_1", "Cactus_2", "Cactus_3", "CactusFlowers_2"]), null],   // sa mạc
    palm: () => [pick(["PalmTree_1", "PalmTree_3", "PalmTree_4"]), null],   // biển
    city: () => [pick(TREES), null],   // thành phố
    cpalm: () => [pick(["PalmTree_1", "PalmTree_3", "PalmTree_4"]), null],   // cây quanh toà nhà (bigTree trong ngoại thất)
    cblossom: () => [pick(TREES), "pink"],   // cây hoa đào (khuôn viên Đền Danh Nhân)
    cbush: () => [pick(["Bush_1", "Bush_2", "BushBerries_1"]), null], cflower: () => ["Flowers", null]   // bồn hoa quảng trường
  };
  const NOPUFF = /^Cactus/;   // xương rồng giữ dáng gai, không làm mềm
  const GROUND = { flower: ["Flowers"], plant: ["TreeStump_Moss"] };   // bỏ cây con màu sẫm: thành đốm tối khi nhìn từ trên
  const TEX = { Tree_Leaves: "Tree_Leaves.png", Bark: "Tree_Bark.jpg", Birch_Leaves: "Birch_Leaves_Yellow.png", Birch_Bark: "Birch_Bark.png" },
    VTEX = { pink: "Leaves_Pink.png", orange: "Leaves_Orange.png", red: "Leaves_Red.png" },   // lá cây Tree_* theo biến thể
    TINT = { null: [0.8, 0.8, 0.8], pink: [0.92, 0.74, 0.74], orange: [0.85, 0.82, 0.8], red: [0.82, 0.78, 0.78], yellow: [0.86, 0.84, 0.8] },
    FOL = /Leaves|Green|Orange|Snow|Pink|Yellow/;   // tối bớt cho thật (chủ dự án 18/11); hồng: bớt xanh dương → hết ánh tím
  const CH = 40, Q = [], DEC = [];   // chỗ đặt: [tên, x, z, cỡ, biến thể ("pink" | null), lớp ("t" cây / "g" mặt đất)]
  let seed = 911; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const pick = a => a[(rnd() * a.length) | 0];
  function tree(x, z, s, cherry) { Q.push([pick(TREES), x, z, s, cherry ? "pink" : null, "t"]); }
  function place(kind, x, z, s) { const [n, v] = KIND[kind](); Q.push([n, x, z, s, v, kind[0] === "c" ? "c" : "t"]); }
  function bush(x, z, s) { Q.push([pick(["Bush_1", "Bush_2", "BushBerries_1"]), x, z, s || 1, null, "g"]); }
  function clearArea(x, z, r) { for (let i = Q.length - 1; i >= 0; i--) if (Math.hypot(Q[i][1] - x, Q[i][2] - z) < r) Q.splice(i, 1); }   // bỏ chỗ cây đã xếp (dọn chỗ cho cổng vết rách – rifts.js)
  /* ---------- CÂY VẼ TAY DẠNG ẢNH (billboard) – bản 2.5D Blossom Valley (26/11, chủ dự án chọn) ----------
     Ảnh: assets/painted/trees.webp (2048 × 1024, 26 hình) gộp từ "Tree Collection v2.6" – Bleed (CC-BY) + "Hand Painted Trees" – Robert Ramsay (CC-BY) + "Large rocks" – davidbv (CC-BY); xem assets/CREDITS.md.
     Đã xoá bóng vẽ sẵn trong ảnh, lật ngang (ánh sáng vẽ từ phải, khớp nắng trong game). Mỗi cây = 1 tấm ảnh nghiêng ra sau 20° (camera cố định nhìn hướng Bắc),
     kéo cao bù góc nhìn; + 1 tấm "đổ bóng" quay về phía nắng, không hiện ra màn hình, chỉ để đổ bóng thật theo dáng cây. Gộp theo ô 40 m. */
  const SPR = {"t01a":[0,0,301,320,0.504],"t01b":[303,0,322,320,0.495],"t08a":[627,0,186,320,0.43],"t08b":[815,0,193,320,0.565],"t09a":[1010,0,231,320,0.465],"t09b":[1243,0,240,320,0.533],"t12a":[1485,0,411,320,0.539],"t12b":[0,322,385,320,0.778],"t13a":[387,322,149,320,0.497],"t13b":[538,322,150,320,0.491],"t05a":[690,322,353,320,0.521],"b11a":[1045,322,395,320,0.197],"b11b":[1442,322,414,320,0.514],"cherry":[0,644,308,320,0.623],"r200":[310,644,94,160,0.464],"r201":[406,644,94,160,0.583],"r202":[502,644,97,160,0.522],"r210":[601,644,100,160,0.517],"r211":[703,644,111,160,0.593],"r212":[816,644,122,160,0.55],"r300":[940,644,94,160,0.464],"r301":[1036,644,94,160,0.583],"r302":[1132,644,97,160,0.522],"r310":[1231,644,100,160,0.517],"r311":[1333,644,111,160,0.593],"r312":[1446,644,122,160,0.55]};   // tên: [x, y, rộng, cao (px trong ảnh gộp), vị trí gốc thân theo chiều ngang 0–1]
  const SKIND = { tree: ["t01a", "t01b", "t08a", "t08b", "t09a", "t09b", "t12a", "t12b", "t13a", "t13b"], cherry: ["cherry"], willow: ["t05a"], bush: ["b11a", "b11b"], slim: ["t08a", "t08b", "t13a", "t13b"], maple: ["m14a", "m14b", "m14a", "m14b", "m06a", "m06b", "m07a", "m07b"], bare: ["m10a"], fir: ["x02a", "x02b"], palm: ["x03a", "x03b", "x04a", "x04b"], windmill: ["pWind"], hay: ["bHay"], pumpkins: ["bPump"], snowman: ["pSnow"], rock: Object.keys(SPR).filter(k => k[0] === "r") };
  const SH = { tree: 5.4, cherry: 4.8, willow: 5.2, bush: 1.7, slim: 5.0, rock: 1.8, maple: 5.6, bare: 5.0, fir: 5.8, palm: 6.6, windmill: 10, hay: 2.0, pumpkins: 1.3, snowman: 2.3 }, SWX = { rock: 1.55 }, TILT = 0.35, STRETCH = 1.15;
  const SQ = [], CNT = {};   // CNT: đếm số hình đã đặt theo loại (kiểm tra)
  const SPR2 = {"m14a":[0,0,220,320,0.492],"m14b":[222,0,206,320,0.505],"m06a":[430,0,240,320,0.612],"m06b":[672,0,234,320,0.379],"m07a":[908,0,146,320,0.502],"m07b":[1056,0,151,320,0.493],"m10a":[1209,0,193,320,0.461]};   // ảnh gộp 2: assets/painted/autumn.webp (2048 × 512) – cây thu của Bleed: phong đỏ (m14), liễu vàng (m06), thông cam (m07), cây trụi (m10)
  const SPR3 = {"x02a":[0,0,157,320,0.429],"x02b":[159,0,156,320,0.606],"x03a":[317,0,191,320,0.45],"x03b":[510,0,193,320,0.544],"x04a":[705,0,234,320,0.483],"x04b":[941,0,248,320,0.504]};   // ảnh gộp 3: assets/painted/extra.webp (2048 × 512) – Bleed: thông (x02), dừa 1 thân (x03), dừa 2 thân (x04)
  const SPR4 = {"pWind":[0,0,296,400,0.524],"bHay":[298,0,332,312,0.596],"bPump":[632,0,376,338,0.5],"pSnow":[1010,0,324,316,0.502]};   // ảnh gộp 4: assets/painted/props.webp – vật trang trí vẽ bằng AI (Canva, 26/11): cối xay gió, đống rơm, bí ngô, người tuyết
  const ATL = [{ src: "assets/painted/trees.webp", W: 2048, H: 1024, S: SPR }, { src: "assets/painted/autumn.webp", W: 2048, H: 512, S: SPR2 }, { src: "assets/painted/extra.webp", W: 2048, H: 512, S: SPR3 }, { src: "assets/painted/props.webp", W: 2048, H: 512, S: SPR4 }];
  function sprite(kind, x, z, s, tint) { CNT[kind] = (CNT[kind] || 0) + 1; const k = pick(SKIND[kind]); SQ.push([k, SH[kind] * (s || 1), x, z, SWX[kind] || 1, SPR[k] ? 0 : SPR2[k] ? 1 : SPR3[k] ? 2 : 3, tint || null]); }   // tint: [r, g, b] nhuộm màu (đá theo vùng)   // đá: kéo ngang cho thành tảng
  function buildSprites() {
    if (!SQ.length) return;
    const used = new Set(SQ.map(q => q[5])), cast = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });   // tấm đổ bóng: không vẽ ra màn hình
    ATL.forEach((A, i) => { if (!used.has(i)) return; const tex = TL.load(A.src); tex.anisotropy = 4;   // chỉ tải ảnh gộp có dùng
      A.mt = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, color: 0xf2f2ea, vertexColors: true });
      A.mt.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace("#include <color_fragment>", `#ifdef USE_COLOR
  if (vColor.r > 1.25) diffuseColor.rgb = vec3(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))) * (vColor - 1.0) * 2.2; else diffuseColor.rgb *= vColor;   // màu > 1,25: xám hoá rồi nhuộm (đá vùng tuyết)
#endif`); };   // ảnh đã vẽ sẵn sáng tối → không cần đèn
      A.cdm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 }); });
    const sd = new THREE.Vector3(15, 0, 3).normalize(), tx = -sd.z, tz = sd.x;   // hướng nắng (look25.js SUN1) → tấm bóng vuông góc
    const up = [0, Math.cos(TILT), -Math.sin(TILT)], B = new Map();
    SQ.forEach(([k, H, x, z, wx, ai, tint]) => {
      const A = ATL[ai], SW = A.W, SHT = A.H, [px, py, pw, ph, bx] = A.S[k], w = H * pw / ph * wx, h = H * STRETCH, ck = ai + ":" + Math.floor(x / CH) + "," + Math.floor(z / CH);
      let C = B.get(ck); if (!C) B.set(ck, C = { A, v: [], u: [], col: [], c: [], cu: [], d: [], du: [] });
      const u0 = (px + pw) / SW, u1 = px / SW, v0 = 1 - (py + ph) / SHT, v1 = 1 - py / SHT;   // lật ngang: u0 bên trái là mép phải ảnh
      const l = x - w * (1 - bx), y0 = -0.15;
      const P = [[l, y0, z], [l + w, y0, z], [l + w + up[0] * h, y0 + up[1] * h, z + up[2] * h], [l + up[0] * h, y0 + up[1] * h, z + up[2] * h]];
      [0, 1, 2, 0, 2, 3].forEach(i => { C.v.push(...P[i]); C.col.push(...(tint || [1, 1, 1])); });
      [[u0, v0], [u1, v0], [u1, v1], [u0, v0], [u1, v1], [u0, v1]].forEach(q => C.u.push(...q));
      if (k[0] === "r" || k[0] === "b") {   // đá, bụi (thấp): bóng = vệt mềm nằm đất sát chân, lệch nhẹ theo nắng (tấm đổ bóng dựng đứng làm bóng đá bị lệch – 26/11)
        const cx = x - H * 0.22, cz = z - H * 0.08, rx = w * 0.5 + H * 0.25, rz = Math.max(0.5, w * 0.3);
        const D4 = [[cx - rx, cz + rz, 0, 0], [cx + rx, cz + rz, 1, 0], [cx + rx, cz - rz, 1, 1], [cx - rx, cz - rz, 0, 1]];
        [0, 1, 2, 0, 2, 3].forEach(i => { C.d.push(D4[i][0], 0.035, D4[i][1]); C.du.push(D4[i][2], D4[i][3]); });
        return;
      }
      const a = -w * (1 - bx), b = w * bx, Q = [[x + tx * a, y0, z + tz * a], [x + tx * b, y0, z + tz * b], [x + tx * b, H, z + tz * b], [x + tx * a, H, z + tz * a]];
      [0, 1, 2, 0, 2, 3].forEach(i => C.c.push(...Q[i]));
      [[u0, v0], [u1, v0], [u1, v1], [u0, v0], [u1, v1], [u0, v1]].forEach(q => C.cu.push(...q));
    });
    const mk = (pos, uv, m) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((v, i) => i % 3 === 2 ? 1 : 0), 3)); g.computeBoundingSphere();
      const o = new THREE.Mesh(g, m); o.userData.flat = true; o.userData.flag = true; o.visible = false; scene.add(o);
      managed.push({ o, x: g.boundingSphere.center.x, z: g.boundingSphere.center.z, r: g.boundingSphere.radius, layer: "k" }); return o; };
    let blobM = null;
    B.forEach(C => { if (C.d.length) { if (!blobM) { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d"), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, "rgba(25,35,20,.55)"); gr.addColorStop(0.55, "rgba(25,35,20,.32)"); gr.addColorStop(1, "rgba(25,35,20,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
        blobM = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }); }
      const bo = mk(C.d, C.du, blobM); bo.renderOrder = 1; }
      if (!C.v.length) return;
      mk(C.v, C.u, C.A.mt).geometry.setAttribute("color", new THREE.Float32BufferAttribute(C.col, 3));   // (đã bỏ khoét lỗ quanh nhân vật – chủ dự án 26/11: lá thưa, nhìn xuyên được)
      if (!C.c.length) return; const s = mk(C.c, C.cu, cast); s.castShadow = true; s.customDepthMaterial = C.A.cdm; });
    SQ.length = 0;
  }
  function ground(x, z, kind) { Q.push([pick(GROUND[kind] || GROUND.flower), x, z, 0.8 + rnd() * 0.45, null, "g"]); }

  /* ---------- vật liệu (dùng chung) ---------- */
  const MATS = {}, TL = new THREE.TextureLoader();
  function material(key, mesh, variant) {   // key = tên mảnh (+ màu); lá có ảnh: cắt hình bằng alphaTest
    const k = key + (variant ? "|" + variant : ""); if (MATS[k]) return MATS[k];
    const base = key.split("#")[0], tex = base === "Tree_Leaves" && VTEX[variant] ? VTEX[variant] : TEX[base], leaf = /Leaves/.test(base);
    let m;
    if (tex) { const t = TL.load(DIR + tex); t.anisotropy = 4; m = new THREE.MeshLambertMaterial({ map: t, alphaTest: leaf ? 0.5 : 0, side: leaf ? THREE.DoubleSide : THREE.FrontSide });
      if (leaf) m.color.setRGB(...(TINT[variant] || TINT.null)); }
    else { const c = mesh.material.color.clone(); c.convertLinearToSRGB(); if (FOL.test(base) && base !== "Snow") c.multiplyScalar(1.2); m = new THREE.MeshLambertMaterial({ color: c }); }
    if (/Leaves|Bark|Snow|Green|Wood|Coconuts/.test(base) && !/^(Bush|Flowers|TreeStump)/.test(mesh.parent && mesh.parent.name || "")) seeThrough(m);   // chỉ cây to (bụi, hoa thấp không cần)
    return MATS[k] = m;
  }

  /* tán cây (> 1,1 m trên chân người chơi; tán bộ này thấp) nằm giữa camera và người chơi: lấm tấm trong suốt (như cây "bông" của wilds.js) */
  const pu = { value: new THREE.Vector3(0, -99, 0) };
  function seeThrough(m) {
    m.onBeforeCompile = sh => {
      sh.uniforms.pPos = pu;
      sh.vertexShader = "varying vec3 vWP;\n" + sh.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n  vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      sh.fragmentShader = "uniform vec3 pPos; varying vec3 vWP;\n" + sh.fragmentShader.replace("void main() {", `void main() {
  { vec2 d = vWP.xz - pPos.xz; float k = (1.0 - smoothstep(2.8, 5.0, length(vec2(d.x, max(0.0, -d.y) * 1.6 + d.y * 0.8)))) * step(1.1, vWP.y - pPos.y) * step(-1.5, d.y);
    float h = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453); if (h < k * 0.85) discard; }`);
    };
  }
  const setP = () => { try { pu.value.copy(player.position); } catch (e) {} };

  /* ---------- mẫu: các mảnh đã co về chiều cao chuẩn, gốc ở mặt đất, lá làm mềm ---------- */
  const TPL = {};
  function prep(name, root) {
    root.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(root), k = H[name] / Math.max(0.01, bb.max.y - bb.min.y), fb = new THREE.Box3();
    root.traverse(o => { if (o.isMesh && FOL.test(o.name)) fb.expandByObject(o); });
    const cen = new THREE.Vector3(); if (!fb.isEmpty()) { fb.getCenter(cen); cen.y -= (fb.max.y - fb.min.y) * 0.2; }
    const M = new THREE.Matrix4().makeScale(k, k, k).multiply(new THREE.Matrix4().makeTranslation(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2));
    const parts = [];
    root.traverse(o => {
      if (!o.isMesh) return;
      let g = o.geometry.clone(); if (g.index) g = g.toNonIndexed(); g.applyMatrix4(o.matrixWorld);
      const base = o.name.replace(/[._]\d+$/, "");
      if (FOL.test(base) && !fb.isEmpty() && !NOPUFF.test(name)) { const p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).sub(cen).normalize(); n.setXYZ(i, v.x, v.y, v.z); } }
      g.applyMatrix4(M);
      if (!g.attributes.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      parts.push({ key: TEX[base] ? base : base + "#" + o.material.color.getHexString(), mesh: o, g });
    });
    TPL[name] = parts;
  }

  /* ---------- gộp theo ô ---------- */
  const managed = [], _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _P = new THREE.Vector3(), _S = new THREE.Vector3(), _N = new THREE.Matrix3();
  function buildChunks() {
    const B = new Map();
    Q.forEach(([name, x, z, s, variant, layer]) => {
      const T = TPL[name]; if (!T) return;
      if (layer === "c" && /Tree/.test(name)) DEC.push([x + 0.6, z + 0.5, 2.3 * s]);
      const ck = Math.floor(x / CH) + "," + Math.floor(z / CH) + "," + layer; let C = B.get(ck); if (!C) B.set(ck, C = { layer, mats: new Map() });
      _E.set(0, rnd() * 6.283, 0); _Q.setFromEuler(_E); _M.compose(_P.set(x, 0, z), _Q, _S.set(s, s * (0.9 + rnd() * 0.2), s)); _N.getNormalMatrix(_M);
      T.forEach(P => { const mt = material(P.key, P.mesh, variant); let L = C.mats.get(mt); if (!L) C.mats.set(mt, L = []); L.push([P.g, _M.clone(), _N.clone()]); });
    });
    const v = new THREE.Vector3();
    B.forEach(C => C.mats.forEach((list, mt) => {
      let nv = 0; list.forEach(([g]) => nv += g.attributes.position.count);
      const Pp = new Float32Array(nv * 3), Nn = new Float32Array(nv * 3), Uu = new Float32Array(nv * 2); let o = 0;
      list.forEach(([g, M, Nm]) => { const a = g.attributes;
        for (let i = 0; i < a.position.count; i++, o++) {
          v.fromBufferAttribute(a.position, i).applyMatrix4(M); Pp[o * 3] = v.x; Pp[o * 3 + 1] = v.y; Pp[o * 3 + 2] = v.z;
          v.fromBufferAttribute(a.normal, i).applyMatrix3(Nm).normalize(); Nn[o * 3] = v.x; Nn[o * 3 + 1] = v.y; Nn[o * 3 + 2] = v.z;
          Uu[o * 2] = a.uv.getX(i); Uu[o * 2 + 1] = a.uv.getY(i);
        } });
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(Pp, 3)); g.setAttribute("normal", new THREE.BufferAttribute(Nn, 3)); g.setAttribute("uv", new THREE.BufferAttribute(Uu, 2)); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mt); m.userData.flat = true; m.userData.flag = true; m.castShadow = m.receiveShadow = false; m.visible = false; m.onBeforeRender = setP; scene.add(m);
      managed.push({ o: m, x: g.boundingSphere.center.x, z: g.boundingSphere.center.z, r: g.boundingSphere.radius, layer: C.layer });
    }));
    if (DEC.length) {   // bóng râm dưới cây thành phố (thành phố có bóng thật, cây gộp thì không đổ bóng → thêm vệt bóng mềm)
      const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d"), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, "rgba(20,40,20,.42)"); gr.addColorStop(0.6, "rgba(20,40,20,.25)"); gr.addColorStop(1, "rgba(20,40,20,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
      const mt = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }), pos = [], uv = [];
      DEC.forEach(([cx, cz, r]) => { const a = [[-r, -r, 0, 0], [r, r, 1, 1], [r, -r, 1, 0], [-r, -r, 0, 0], [-r, r, 0, 1], [r, r, 1, 1]];   // ngửa lên
        a.forEach(([dx, dz, u, v]) => { pos.push(cx + dx, 0.04, cz + dz); uv.push(u, v); }); });
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mt); m.userData.flat = true; m.userData.flag = true; m.renderOrder = 1; scene.add(m);
      managed.push({ o: m, x: 0, z: 0, r: 1e5, layer: "c" }); DEC.length = 0;
    }
    Q.length = 0;
  }
  function updateVis() {
    try {
      const inside = (typeof room !== "undefined" && room) || (typeof maze !== "undefined" && maze), p = player.position, wide = typeof camWide !== "undefined" && camWide;
      managed.forEach(it => { const far = typeof SKY_ALL !== "undefined" && SKY_ALL ? 1e9 : it.layer === "g" ? (wide ? 70 : 50) : (wide ? 180 : 100); /* 🛰️ bản đồ trên trời: hiện hết */ it.o.visible = !inside && Math.hypot(it.x - p.x, it.z - p.z) - it.r < far; });
    } catch (e) {}
  }
  let started = false;
  function build() {   // gọi sau khi wilds.js ghi xong chỗ đặt
    if (started || typeof THREE.GLTFLoader === "undefined") return; started = true;
    try { scene.updateMatrixWorld(true); const v = new THREE.Vector3(); scene.traverse(o => { if (o.userData.npalm) { o.getWorldPosition(v); place("cpalm", v.x, v.z, o.userData.npalm * 1.05); } }); } catch (e) {}   // chỗ cây quanh toà nhà
    if (!Q.length) { buildSprites(); updateVis(); setInterval(updateVis, 250); return; }
    const names = [...new Set(Q.map(q => q[0]))], L = new THREE.GLTFLoader();
    Promise.all(names.map(n => new Promise(ok => L.load(DIR + n + ".glb", g => { try { prep(n, g.scene); } catch (e) {} ok(); }, undefined, () => ok()))))
      .then(() => { buildChunks(); buildSprites(); updateVis(); setInterval(updateVis, 250); });
  }
  return { tree, place, bush, ground, sprite, build, _count: CNT, clearArea, _managed: () => managed };
})();
