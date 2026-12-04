/* EnglishVerse – 🎨 ICON VẼ RIÊNG cho từ vựng có emoji SAI NGHĨA (02/12, chủ dự án: "icon emoji cũ đẹp, chỉ sửa cái sai hình").
   Giữ emoji cho mọi từ đúng; từ nào emoji sai / không có emoji thì vẽ ở đây theo PHONG CÁCH GIỐNG EMOJI:
   màu chuyển nhẹ + ánh bóng góc trên trái + viền mảnh cùng màu (bộ lọc "e" gắn vào từng mảng) – không viền đen đậm.
   ICONS["<từ>"] = chuỗi SVG khung 100 × 100 (tự chứa, dùng được làm <img> / vẽ lên canvas).
   ICON_SWAP["<từ>"] = emoji đúng hơn (có sẵn trong Unicode, không cần vẽ).
   Xem trước: docs/design/icon-fix.html. Danh sách lọc: ICON_AUDIT ở cuối file. */
const ICONS = (function () {
  const F = '<defs><filter id="e" x="-12%" y="-12%" width="124%" height="124%"><feColorMatrix in="SourceGraphic" type="matrix" values=".6 0 0 0 0 0 .6 0 0 0 0 0 .6 0 0 0 0 0 1 0" result="dk"/><feMorphology in="SourceAlpha" operator="erode" radius="1.1" result="er"/><feComposite in="dk" in2="er" operator="out" result="rim"/><feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b"/><feSpecularLighting in="b" surfaceScale="2.2" specularConstant=".6" specularExponent="13" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting><feComposite in="s" in2="er" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k2="1" k3=".75" result="lit"/><feMerge><feMergeNode in="lit"/><feMergeNode in="rim"/></feMerge></filter></defs>';
  const f = k => k === 'n' ? '' : ' filter="url(#e)"';   // k = "n": không ánh bóng (nét nhỏ, chữ, mũi tên)
  const C = (x, y, r, c, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${f(k)}/>`,
    R = (x, y, w, h, c, rx, k) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 0}" fill="${c}"${f(k)}/>`,
    P = (d, c, k) => `<path d="${d}" fill="${c}"${f(k)}/>`,
    E = (x, y, rx, ry, c, k) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"${f(k)}/>`,
    S = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"/>`,   // nét vẽ
    T = (x, y, s, sz, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="${sz || 11}" fill="${c || '#222'}">${s}</text>`,
    ARR = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 8; return S(`M${x1} ${y1}L${x2 - Math.cos(a) * 5} ${y2 - Math.sin(a) * 5}`, '#e03131', 3.5) + `<path d="M${x2} ${y2}L${x2 - h * Math.cos(a - .5)} ${y2 - h * Math.sin(a - .5)}L${x2 - h * Math.cos(a + .5)} ${y2 - h * Math.sin(a + .5)}Z" fill="#e03131"/>`; },
    WH = (x, y, r) => C(x, y, r, '#343a40') + C(x, y, r * .46, '#ced4da'),
    G = '#ced4da';
  const CAR = (o = {}) => P('M10 66 L12 52 Q14 46 22 45 L32 44 L42 32 Q45 29 52 29 L70 29 Q76 29 80 34 L88 45 Q92 46 92 52 L92 66 Z', G) +
    P('M36 44 L45 33 L57 33 L57 44Z', o.ws ? '#4dabf7' : '#e7f5ff') + P('M61 33 L70 33 Q74 33 77 37 L82 44 L61 44Z', '#e7f5ff') +
    (o.hl ? P('M86 49 L92 49 L92 56 L86 56Z', '#ffd43b') + S('M94 48 L99 45 M94 53 L99 53', '#fab005', 2.5) : R(86, 50, 5, 5, '#fff3bf', 1)) +
    (o.bp ? R(6, 60, 10, 7, '#fd7e14', 2) + R(86, 60, 10, 7, '#fd7e14', 2) : '') + (o.mr ? P('M38 44 L32 40 L30 46 Z', '#fd7e14') : '') +
    (o.ex ? R(2, 63, 14, 4, '#868e96', 2) + C(0, 58, 3, '#dee2e6', 'n') + C(-4, 53, 4, '#dee2e6', 'n') : '') + (o.ft ? R(18, 47, 7, 6, '#fab005', 1) : '') + WH(28, 66, 10) + WH(74, 66, 10);
  const spokes = (cx, cy, r1, r2, n, c, w) => S(Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n; return `M${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1}L${cx + Math.cos(a) * r2} ${cy + Math.sin(a) * r2}`; }).join(''), c, w);
  const D = {
    // ---------- CÔNG XƯỞNG ----------
    'submarine': () => P('M12 58 Q12 42 32 42 L72 42 Q90 42 90 56 Q90 70 72 70 L32 70 Q12 70 12 58Z', '#ffd43b') + R(44, 30, 14, 13, '#fab005', 3) + S('M54 30 L54 18 L63 18', '#868e96', 3.5) + C(36, 56, 5, '#74c0fc') + C(52, 56, 5, '#74c0fc') + C(68, 56, 5, '#74c0fc') + P('M90 56 L98 47 L98 65Z', '#fab005') + C(8, 40, 2.5, '#a5d8ff', 'n') + C(5, 31, 3.5, '#a5d8ff', 'n') + S('M4 80 Q14 75 24 80 T44 80 T64 80 T84 80', '#74c0fc', 3),
    'bulldozer': () => R(12, 62, 60, 20, '#495057', 10) + C(22, 72, 6, '#868e96') + C(42, 72, 6, '#868e96') + C(62, 72, 6, '#868e96') + R(18, 40, 48, 22, '#fab005', 3) + R(26, 22, 26, 20, '#fcc419', 3) + R(30, 26, 18, 11, '#d0ebff', 2) + P('M66 46 L78 50 L80 80 L92 84 L94 50 L80 44Z', '#adb5bd'),
    'tire': () => C(50, 50, 40, '#343a40') + C(50, 50, 21, '#ced4da') + C(50, 50, 7, '#868e96') + spokes(50, 50, 31, 39, 16, '#212529', 3.5),
    'engine': () => R(14, 40, 64, 44, '#868e96', 5) + R(20, 22, 13, 20, '#adb5bd', 3) + R(37, 22, 13, 20, '#adb5bd', 3) + R(54, 22, 13, 20, '#adb5bd', 3) + C(84, 60, 11, '#495057') + C(84, 60, 4, '#ced4da') + R(24, 52, 44, 6, '#495057', 3) + R(24, 64, 44, 6, '#495057', 3),
    'brake': () => C(46, 52, 37, '#343a40') + C(46, 52, 27, '#dee2e6') + C(46, 52, 7, '#868e96') + [0, 1, 2, 3, 4].map(i => C(46 + Math.cos(i * 1.257) * 16, 52 + Math.sin(i * 1.257) * 16, 2.6, '#868e96', 'n')).join('') + P('M56 21 Q82 25 82 50 L70 50 Q70 32 54 31Z', '#e03131') + ARR(97, 10, 80, 29),
    'steering wheel': () => C(50, 50, 38, '#343a40') + C(50, 50, 29, '#f8f9fa', 'n') + C(50, 50, 11, '#495057') + R(18, 46, 22, 8, '#343a40', 3) + R(60, 46, 22, 8, '#343a40', 3) + R(46, 58, 8, 22, '#343a40', 3),
    'seat belt': () => P('M30 20 Q30 12 40 12 L56 12 Q66 12 66 22 L64 58 L34 58Z', '#5c7cfa') + P('M26 58 L72 58 Q78 58 78 66 L76 80 L24 80 L22 66 Q22 58 26 58Z', '#4263eb') + P('M60 14 L67 18 L36 71 L29 67Z', '#fab005') + R(26, 64, 14, 9, '#adb5bd', 2),
    'headlight': () => CAR({ hl: 1 }) + ARR(70, 8, 88, 44),
    'side mirror': () => CAR({ mr: 1 }) + ARR(14, 16, 32, 38),
    'pedal': () => C(40, 56, 15, '#868e96') + C(40, 56, 5, '#343a40') + R(38, 53, 34, 6, '#495057', 2) + R(60, 43, 32, 13, '#fd7e14', 3) + S('M64 49.5 L88 49.5', '#c2410c', 2) + ARR(80, 12, 76, 39),
    'chain': () => C(26, 50, 17, '#adb5bd') + C(74, 50, 10, '#adb5bd') + C(26, 50, 5, '#495057') + C(74, 50, 3.5, '#495057') + Array.from({ length: 16 }, (_, i) => { const x = 26 + i * 3.1; return C(x, 32.5 + i * .45, 2, '#495057', 'n') + C(x, 67.5 - i * .45, 2, '#495057', 'n'); }).join(''),
    'exhaust pipe': () => CAR({ ex: 1 }) + ARR(14, 94, 8, 72),
    'bumper': () => CAR({ bp: 1 }) + ARR(52, 96, 88, 72),
    'handlebar': () => S('M50 30 L40 86', '#495057', 4) + S('M18 30 Q20 22 30 24 L50 30 L70 24 Q80 22 82 30', '#fd7e14', 5) + R(8, 26, 15, 8, '#343a40', 3) + R(77, 26, 15, 8, '#343a40', 3) + C(37, 86, 10, '#343a40') + ARR(50, 4, 62, 22),
    'windshield': () => CAR({ ws: 1 }) + ARR(28, 10, 46, 36),
    'license plate': () => R(8, 32, 84, 36, '#f8f9fa', 6) + R(12, 36, 76, 28, '#fff', 3, 'n') + T(50, 55.5, '51A-123.45', 12) + C(16, 50, 1.6, '#868e96', 'n') + C(84, 50, 1.6, '#868e96', 'n'),
    'fuel tank': () => CAR({ ft: 1 }) + R(-4, 30, 8, 16, '#40c057', 2) + S('M4 36 Q14 34 18 48', '#555', 2.5) + ARR(10, 10, 20, 44),
    'drill': () => P('M18 30 L64 30 Q70 30 70 38 L70 46 Q70 50 64 50 L46 50 L42 80 Q41 85 36 85 L28 85 Q24 85 25 80 L30 50 L18 50Z', '#fd7e14') + R(28, 70, 20, 15, '#343a40', 3) + R(70, 35, 9, 10, '#495057', 2) + P('M79 37 L97 40 L79 43Z', '#adb5bd') + R(46, 52, 6, 10, '#343a40', 2),
    'nail': () => R(30, 12, 40, 9, '#868e96', 3) + P('M46 21 L54 21 L54 72 L50 88 L46 72Z', '#adb5bd'),
    'bolt': () => P('M34 12 L66 12 L73 23 L66 34 L34 34 L27 23Z', '#868e96') + R(42, 34, 16, 52, '#adb5bd', 2) + S('M42 42 L58 46 M42 50 L58 54 M42 58 L58 62 M42 66 L58 70 M42 74 L58 78', '#6c757d', 2.2),
    'nut': () => P('M30 16 L70 16 L90 50 L70 84 L30 84 L10 50Z', '#adb5bd') + C(50, 50, 15, '#f8f9fa', 'n') + S('M38 50 A12 12 0 0 1 50 38', '#868e96', 2),
    'sandpaper': () => R(14, 22, 70, 54, '#e8c07d', 4) + Array.from({ length: 46 }, (_, i) => C(20 + (i * 13 % 60), 28 + (i * 7 % 44), 1.3, '#a47a3a', 'n')).join('') + R(54, 58, 38, 20, '#8d5a2b', 4),
    'paint roller': () => R(12, 16, 60, 24, '#4dabf7', 9) + S('M72 28 L84 28 L84 54 L52 54 L52 64', '#495057', 4) + R(45, 62, 14, 28, '#e8590c', 5) + R(6, 44, 70, 8, '#4dabf7', 4),
    'workbench': () => R(6, 40, 88, 11, '#b08968', 3) + R(10, 51, 9, 37, '#7f5539', 2) + R(81, 51, 9, 37, '#7f5539', 2) + R(12, 70, 76, 5, '#7f5539') + R(18, 28, 20, 12, '#868e96', 2) + R(25, 21, 6, 7, '#495057') + P('M56 38 L76 29 L79 34 L58 41Z', '#adb5bd') + R(46, 33, 13, 7, '#e03131', 2),
    'car jack': () => R(20, 80, 60, 9, '#495057', 3) + S('M30 80 L50 58 L70 80 M30 36 L50 58 L70 36', '#868e96', 5) + R(38, 29, 24, 7, '#fab005', 2) + S('M70 58 L95 58', '#868e96', 3.5) + C(50, 58, 4.5, '#495057') + P('M18 29 L82 29 L86 14 L14 14Z', G),
    'air pump': () => R(34, 80, 32, 7, '#343a40', 3) + R(43, 28, 14, 52, '#e03131', 4) + R(28, 20, 44, 8, '#343a40', 3) + R(48, 12, 4, 10, '#868e96') + C(66, 62, 9, '#f8f9fa') + S('M66 62 L70 57', '#e03131', 2) + S('M43 70 Q18 70 18 50 Q18 34 10 30', '#343a40', 3.5),
    'forklift': () => R(14, 46, 42, 27, '#fab005', 4) + R(20, 25, 28, 22, '#fff3bf', 3) + R(60, 18, 6, 60, '#495057', 2) + R(64, 64, 28, 6, '#495057', 2) + R(67, 40, 24, 24, '#d9a066', 3) + S('M67 52 L91 52', '#a47a3a', 2) + WH(25, 76, 9) + WH(49, 76, 9),
    'conveyor belt': () => R(6, 52, 88, 13, '#495057', 7) + [15, 30, 45, 60, 75, 89].map(x => C(x, 58.5, 4.2, '#adb5bd')).join('') + R(13, 65, 7, 24, '#868e96', 2) + R(80, 65, 7, 24, '#868e96', 2) + R(16, 30, 22, 22, '#d9a066', 3) + R(52, 35, 17, 17, '#d9a066', 3) + ARR(70, 20, 92, 20),
    'car lift': () => R(6, 18, 9, 72, '#fab005', 2) + R(85, 18, 9, 72, '#fab005', 2) + R(12, 50, 76, 6, '#495057', 2) + `<g transform="translate(5 -28) scale(.9)">` + CAR() + `</g>` + R(2, 88, 96, 7, '#868e96', 2) + ARR(50, 99, 50, 60),
    'generator': () => R(12, 34, 76, 44, '#2f9e44', 5) + R(8, 28, 84, 9, '#343a40', 3) + R(20, 45, 32, 22, '#495057', 3) + P('M68 42 L58 58 L67 58 L61 74 L79 54 L70 54 L76 42Z', '#ffd43b') + WH(25, 84, 7) + WH(75, 84, 7),
    // ---------- BIỂN / THUỶ CUNG ----------
    'seahorse': () => P('M54 14 Q68 12 70 24 L86 22 L86 30 L70 31 Q72 42 64 50 Q74 60 66 74 Q60 86 48 84 Q38 82 40 74 Q42 68 50 70 Q56 72 54 66 Q46 58 44 46 Q42 30 48 22Z', '#fab005') + P('M46 30 Q34 34 38 46 Q42 40 46 40Z', '#f08c00') + C(60, 23, 3, '#212529', 'n') + C(61, 22, 1, '#fff', 'n') + S('M52 40 L58 38 M52 48 L59 47 M54 56 L61 56', '#e67700', 2),
    'stingray': () => P('M50 12 Q74 30 88 50 Q70 62 54 60 L50 64 L46 60 Q30 62 12 50 Q26 30 50 12Z', '#a47a3a') + S('M50 62 Q54 78 48 96', '#7a5a2a', 3) + C(43, 34, 2.4, '#212529', 'n') + C(57, 34, 2.4, '#212529', 'n') + C(40, 45, 1.6, '#e9c88f', 'n') + C(60, 45, 1.6, '#e9c88f', 'n') + C(50, 50, 1.6, '#e9c88f', 'n'),
    'manta ray': () => P('M50 30 Q70 26 96 46 Q76 52 62 64 L54 70 L50 92 L46 70 L38 64 Q24 52 4 46 Q30 26 50 30Z', '#364fc7') + P('M40 32 L36 22 L44 28Z M60 32 L64 22 L56 28Z', '#364fc7') + P('M42 44 Q50 40 58 44 L54 58 L46 58Z', '#dbe4ff') + C(42, 34, 2, '#fff', 'n') + C(58, 34, 2, '#fff', 'n'),
    'eel': () => S('M10 70 Q24 40 40 60 T70 50 T88 30', '#82c91e', 13) + S('M10 70 Q24 40 40 60 T70 50 T88 30', '#a9e34b', 5) + C(86, 31, 8, '#82c91e') + C(88, 28, 2.2, '#212529', 'n') + S('M92 34 L96 35', '#5c940d', 2),
    'seagull': () => P('M26 56 Q30 40 50 40 Q66 40 72 50 L88 52 L72 58 Q64 68 46 68 Q32 68 26 56Z', '#f8f9fa') + P('M36 50 Q50 34 74 30 Q60 46 56 54Z', '#adb5bd') + P('M72 50 L84 52 L72 55Z', '#fab005') + C(66, 47, 2, '#212529', 'n') + S('M44 68 L42 84 M54 68 L56 84', '#fab005', 3) + S('M18 56 L26 58', '#adb5bd', 4),
    'flipper': () => P('M18 50 Q22 30 46 30 Q70 30 82 42 Q90 50 82 54 Q70 56 60 56 Q46 66 24 62 Q16 60 18 50Z', '#868e96') + C(72, 40, 2.4, '#212529', 'n') + S('M84 46 L90 44 M84 48 L91 49', '#495057', 1.5) + P('M44 58 Q40 76 28 86 Q48 84 58 62Z', '#fd7e14') + ARR(12, 92, 30, 82),
    'parrotfish': () => P('M10 50 Q26 26 58 30 Q78 32 88 46 Q90 50 88 54 Q78 68 58 70 Q26 74 10 50Z', '#20c997') + P('M10 50 L0 36 L0 64Z', '#12b886') + P('M84 44 Q96 48 84 56Z', '#f8f9fa') + S('M34 34 Q30 50 34 66 M48 31 Q44 50 48 69', '#e64980', 3) + C(74, 44, 3.4, '#212529', 'n') + C(75, 43, 1.2, '#fff', 'n'),
    'sunfish': () => E(48, 52, 32, 26, '#adb5bd') + P('M44 28 L52 4 L60 30Z', '#868e96') + P('M44 76 L52 98 L60 74Z', '#868e96') + P('M16 40 Q8 52 16 64Z', '#868e96') + C(70, 46, 4, '#212529', 'n') + C(71, 45, 1.3, '#fff', 'n') + E(80, 56, 3, 2, '#495057', 'n'),
    'anglerfish': () => P('M14 56 Q16 28 48 28 Q76 28 84 52 Q76 76 48 76 Q16 80 14 56Z', '#5f3dc4') + P('M14 56 L2 44 L2 68Z', '#4c2c9c') + S('M50 30 Q54 8 74 12', '#845ef7', 3) + C(76, 14, 6, '#ffe066') + P('M52 58 L86 52 L84 62 Q70 70 52 64Z', '#2b1a5c') + S('M58 58 L60 63 M64 57 L66 62 M70 56 L72 61 M76 55 L78 60', '#fff', 2) + C(60, 42, 4, '#fff') + C(61, 42, 2, '#212529', 'n'),
    'sea urchin': () => spokes(50, 54, 16, 40, 28, '#7048e8', 3) + C(50, 54, 22, '#5f3dc4'),
    // ---------- BẢO TÀNG / BƯU ĐIỆN / NGÂN HÀNG / KHÁC ----------
    'stamp': () => P('M14 12 h6 a3 3 0 0 0 6 0 h6 a3 3 0 0 0 6 0 h6 a3 3 0 0 0 6 0 h6 a3 3 0 0 0 6 0 h6 a3 3 0 0 0 6 0 h6 v8 a3 3 0 0 0 0 6 v8 a3 3 0 0 0 0 6 v8 a3 3 0 0 0 0 6 v8 a3 3 0 0 0 0 6 v8 a3 3 0 0 0 0 6 v8 a3 3 0 0 0 0 6 v8 h-6 a3 3 0 0 0 -6 0 h-6 a3 3 0 0 0 -6 0 h-6 a3 3 0 0 0 -6 0 h-6 a3 3 0 0 0 -6 0 h-6 a3 3 0 0 0 -6 0 h-6 v-8 a3 3 0 0 0 0 -6 v-8 a3 3 0 0 0 0 -6 v-8 a3 3 0 0 0 0 -6 v-8 a3 3 0 0 0 0 -6 v-8 a3 3 0 0 0 0 -6 v-8 a3 3 0 0 0 0 -6Z', '#fff4e6') + R(22, 20, 56, 52, '#a5d8ff', 2) + P('M22 60 Q40 44 56 56 T78 52 L78 72 L22 72Z', '#69db7c') + C(64, 34, 7, '#ffd43b') + T(50, 86, 'POST', 10, '#c92a2a'),
    'money counter': () => R(14, 50, 72, 36, '#495057', 6) + R(22, 58, 30, 14, '#212529', 2) + T(37, 69, '100', 11, '#69db7c') + C(66, 64, 4, '#40c057') + C(76, 64, 4, '#fa5252') + P('M26 50 L30 22 L70 22 L74 50Z', '#adb5bd') + [0, 1, 2].map(i => R(32 + i * 2, 14 + i * 4, 34, 18, ['#8ce99a', '#69db7c', '#51cf66'][i], 2)).join(''),
    'gold bar': () => P('M20 70 L30 52 L70 52 L80 70Z', '#fab005') + P('M30 52 L70 52 L66 46 L34 46Z', '#ffe066') + P('M28 46 L38 28 L74 28 L84 46Z', '#fcc419') + P('M38 28 L74 28 L70 22 L42 22Z', '#ffec99') + R(16, 70, 68, 6, '#e67700', 2),
    'pliers': () => P('M44 52 L18 90 L28 94 L52 58Z', '#e03131') + P('M56 52 L82 90 L72 94 L48 58Z', '#1c7ed6') + P('M44 54 L38 12 L48 10 L52 50Z', '#adb5bd') + P('M56 54 L62 12 L52 10 L48 50Z', '#868e96') + C(50, 52, 6, '#495057'),
    'skeleton': () => C(50, 16, 11, '#f8f9fa') + C(46, 15, 2.6, '#343a40', 'n') + C(54, 15, 2.6, '#343a40', 'n') + S('M50 27 L50 62', '#e9ecef', 5) + S('M38 34 Q50 30 62 34 M37 41 Q50 37 63 41 M38 48 Q50 44 62 48', '#dee2e6', 3.5) + S('M40 30 L26 52 L24 64 M60 30 L74 52 L76 64 M44 62 L38 92 M56 62 L62 92', '#e9ecef', 4.5) + E(50, 62, 10, 5, '#f1f3f5'),
    'snow globe': () => C(50, 44, 34, '#d0ebff') + P('M34 58 L50 42 L66 58Z', '#2f9e44') + R(44, 58, 12, 10, '#e8590c', 1) + [[30, 30], [62, 24], [70, 44], [38, 46], [56, 34], [28, 52]].map(([x, y]) => C(x, y, 2, '#fff', 'n')).join('') + P('M22 74 L78 74 L72 92 L28 92Z', '#8d5a2b') + E(42, 28, 9, 6, '#ffffff99', 'n'),
    'lunar module': () => P('M30 30 L70 30 L76 58 L24 58Z', '#fcc419') + P('M36 14 L64 14 L70 30 L30 30Z', '#ced4da') + R(44, 18, 12, 8, '#4dabf7', 2) + S('M28 58 L14 88 M72 58 L86 88 M40 58 L36 88 M60 58 L64 88', '#868e96', 3.5) + R(6, 86, 16, 4, '#868e96', 2) + R(78, 86, 16, 4, '#868e96', 2),
    'eraser': () => P('M16 60 L50 26 L84 46 L50 80Z', '#ff8fab') + P('M50 26 L84 46 L70 60 L36 40Z', '#4dabf7') + S('M36 40 L70 60', '#fff', 2) + E(68, 86, 6, 2, '#ffc9d6', 'n') + E(80, 82, 4, 1.6, '#ffc9d6', 'n'),
    'whistle': () => P('M24 42 L70 42 Q88 42 88 60 Q88 78 70 78 Q52 78 52 62 L24 62 Q16 62 16 52 Q16 42 24 42Z', '#adb5bd') + C(70, 60, 8, '#495057') + R(22, 46, 18, 5, '#e9ecef', 2, 'n') + S('M20 42 Q10 20 30 14 Q48 10 44 30', '#e03131', 3),
    'fan': () => C(50, 38, 30, '#e7f5ff') + [0, 1, 2].map(i => `<g transform="rotate(${i * 120} 50 38)">` + P('M50 38 Q70 20 62 12 Q52 8 50 38Z', '#74c0fc') + '</g>').join('') + C(50, 38, 6, '#1c7ed6') + S('M50 68 L50 86', '#868e96', 5) + E(50, 88, 18, 5, '#868e96') + spokes(50, 38, 22, 30, 24, '#a5d8ff', 1.4),
    // ---------- VƯỜN ----------
    'papaya': () => E(50, 52, 26, 38, '#fd7e14') + E(50, 52, 18, 30, '#ff922b', 'n') + E(50, 54, 8, 20, '#ffc078', 'n') + Array.from({ length: 12 }, (_, i) => C(46 + (i % 2) * 8, 38 + i * 2.6, 2.2, '#212529', 'n')).join('') + P('M46 14 Q50 6 56 12 L52 16Z', '#2f9e44'),
    'lychee': () => C(36, 56, 24, '#e03131') + Array.from({ length: 22 }, (_, i) => { const a = i * 2.39, r = (i % 5) * 4.2; return C(36 + Math.cos(a) * r, 56 + Math.sin(a) * r, 1.6, '#a61e1e', 'n'); }).join('') + C(70, 46, 18, '#fff9db') + E(66, 42, 6, 4, '#ffffffcc', 'n') + S('M36 32 Q40 18 52 14', '#5c940d', 3),
    'dragon fruit': () => E(34, 58, 24, 30, '#e64980') + [[22, 40], [40, 34], [18, 62], [44, 60], [30, 80]].map(([x, y]) => P(`M${x} ${y} l10 -10 l2 12Z`, '#82c91e')).join('') + C(68, 52, 22, '#e64980') + C(68, 52, 17, '#f8f9fa') + Array.from({ length: 24 }, (_, i) => C(68 + Math.cos(i * 2.4) * (i % 5) * 3.3, 52 + Math.sin(i * 2.4) * (i % 5) * 3.3, 1.2, '#212529', 'n')).join(''),
    'seed': () => [[30, 58, -20], [52, 64, 10], [72, 56, 30]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})">` + P(`M${x} ${y - 14} Q${x + 10} ${y} ${x} ${y + 12} Q${x - 10} ${y} ${x} ${y - 14}Z`, '#a47148') + S(`M${x} ${y - 9} L${x} ${y + 7}`, '#7f5539', 1.5) + '</g>').join('') + S('M52 50 Q50 30 56 22', '#40c057', 3) + P('M56 22 Q70 14 72 24 Q62 28 56 22Z', '#69db7c'),
    'spade': () => R(46, 8, 8, 52, '#b08968', 3) + P('M38 8 Q50 -2 62 8 L58 14 L42 14Z', '#495057') + P('M32 58 L68 58 L66 82 Q50 96 34 82Z', '#adb5bd') + S('M38 58 L62 58', '#868e96', 2),
    'rake': () => R(47, 6, 6, 58, '#b08968', 3) + R(20, 62, 60, 7, '#868e96', 2) + S('M24 69 L22 88 M33 69 L32 88 M42 69 L42 88 M58 69 L58 88 M67 69 L68 88 M76 69 L78 88 M50 69 L50 88', '#868e96', 3.5),
    'wheelbarrow': () => P('M14 36 L78 36 L66 62 L26 62Z', '#40c057') + S('M70 50 L96 66', '#7f5539', 4) + S('M26 62 L20 80 M60 62 L64 78', '#495057', 3.5) + WH(38, 78, 10) + P('M14 36 L4 30', '#7f5539', 'n') + S('M14 36 L2 28', '#7f5539', 4),
    'orchid': () => S('M50 96 L50 60', '#2f9e44', 3) + [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a} 50 40)">` + E(50, 20, 10, 18, a === 0 || a === 144 || a === 216 ? '#be4bdb' : '#e599f7') + '</g>').join('') + P('M42 44 Q50 66 58 44Z', '#862e9c') + C(50, 40, 5, '#ffd43b'),
    'lettuce': () => [[50, 58, 34, '#8ce99a'], [40, 50, 22, '#69db7c'], [60, 50, 22, '#69db7c'], [50, 42, 18, '#b2f2bb']].map(([x, y, r, c]) => C(x, y, r, c)).join('') + S('M50 86 L50 48 M50 70 L36 56 M50 70 L64 56', '#d3f9d8', 2.5) + S('M18 60 Q24 52 20 46 M82 60 Q76 52 80 46', '#51cf66', 3),
    // ---------- VŨ TRỤ ----------
    'Mars': () => C(50, 50, 38, '#e8590c') + C(36, 38, 7, '#d9480f') + C(62, 60, 9, '#d9480f') + C(60, 30, 4, '#d9480f') + C(34, 66, 4.5, '#d9480f') + P('M20 46 Q50 40 82 52 Q50 50 20 50Z', '#ff8787', 'n'),
    'solar system': () => [22, 34, 46].map(r => `<ellipse cx="50" cy="50" rx="${r}" ry="${r * .62}" fill="none" stroke="#adb5bd" stroke-width="1.5"/>`).join('') + C(50, 50, 11, '#fcc419') + C(72, 50, 4, '#74c0fc') + C(30, 30, 5, '#e8590c') + C(14, 60, 6.5, '#e0a878'),
    'galaxy': () => C(50, 50, 40, '#1b1d3a') + S('M50 50 Q70 38 62 24 Q50 12 34 26', '#b197fc', 6) + S('M50 50 Q30 62 38 76 Q50 88 66 74', '#748ffc', 6) + C(50, 50, 8, '#fff3bf') + [[24, 40], [76, 60], [70, 30], [30, 70], [80, 44]].map(([x, y]) => C(x, y, 1.6, '#fff', 'n')).join(''),
    // ---------- ĐỒ ĂN ----------
    'ice lolly': () => P('M30 18 Q30 8 50 8 Q70 8 70 18 L70 70 L30 70Z', '#ff6b6b') + P('M30 40 L70 40 L70 55 L30 55Z', '#ffd43b') + R(46, 70, 8, 22, '#e8c07d', 3) + E(40, 20, 4, 8, '#ffffff88', 'n'),
    'yogurt': () => P('M24 30 L76 30 L70 88 L30 88Z', '#f8f9fa') + R(20, 22, 60, 9, '#f783ac', 3) + C(50, 60, 10, '#ff8787') + P('M44 54 Q50 46 56 54Z', '#2f9e44') + R(52, 6, 5, 26, '#adb5bd', 2),
    // ---------- ĐIỆN MÁY / NHÀ ----------
    'fridge': () => R(24, 6, 52, 88, '#f1f3f5', 6) + S('M24 36 L76 36', '#ced4da', 2) + R(30, 16, 4, 14, '#868e96', 2) + R(30, 44, 4, 24, '#868e96', 2) + R(30, 92, 8, 4, '#868e96') + R(62, 92, 8, 4, '#868e96'),
    'microwave': () => R(8, 24, 84, 54, '#dee2e6', 6) + R(14, 30, 54, 42, '#343a40', 3) + R(18, 34, 46, 34, '#ffd8a8', 2, 'n') + R(72, 32, 14, 8, '#212529', 2) + C(79, 50, 3, '#868e96') + C(79, 62, 3, '#868e96'),
    'rice cooker': () => E(50, 40, 34, 10, '#f1f3f5') + P('M16 40 L16 76 Q16 88 50 88 Q84 88 84 76 L84 40Z', '#f8f9fa') + R(40, 24, 20, 8, '#868e96', 4) + R(40, 56, 20, 12, '#ff8787', 3) + C(46, 62, 2, '#fff', 'n'),
    'washing machine': () => R(16, 6, 68, 88, '#f1f3f5', 6) + R(16, 6, 68, 16, '#dee2e6', 6) + C(30, 14, 3, '#1c7ed6') + R(54, 11, 22, 6, '#495057', 2) + C(50, 58, 25, '#adb5bd') + C(50, 58, 19, '#74c0fc') + P('M33 62 Q42 56 50 62 T67 62 L67 72 Q50 80 33 72Z', '#4dabf7', 'n'),
    'electric fan': () => D['fan'](),
    'vacuum cleaner': () => E(34, 68, 22, 18, '#e03131') + WH(24, 84, 6) + WH(46, 84, 6) + S('M52 60 Q74 50 70 30 Q68 18 76 14', '#495057', 4) + S('M76 14 L80 80', '#868e96', 4) + R(66, 80, 28, 8, '#343a40', 3),
    'toaster': () => P('M16 46 Q16 36 28 36 L72 36 Q84 36 84 46 L84 84 L16 84Z', '#ced4da') + R(28, 18, 18, 24, '#f4a261', 4) + R(54, 18, 18, 24, '#f4a261', 4) + R(30, 34, 14, 4, '#212529', 'n') + R(56, 34, 14, 4, '#212529', 'n') + R(86, 50, 6, 14, '#495057', 2),
    'blender': () => P('M28 14 L72 14 L66 64 L34 64Z', '#d0ebff') + P('M31 34 L69 34 L66 64 L34 64Z', '#ff8787', 'n') + R(26, 8, 48, 8, '#343a40', 3) + R(24, 64, 52, 26, '#495057', 5) + C(50, 77, 5, '#adb5bd'),
    'hair dryer': () => R(18, 26, 56, 26, '#e64980', 13) + C(74, 39, 13, '#c2255c') + C(74, 39, 7, '#495057') + R(30, 50, 14, 38, '#e64980', 6) + S('M8 32 L2 28 M8 40 L0 40 M8 48 L2 52', '#a5d8ff', 3) + R(32, 62, 10, 5, '#fff', 2),
    'towel': () => R(14, 60, 72, 18, '#74c0fc', 5) + R(18, 44, 64, 18, '#ffa8a8', 5) + R(22, 28, 56, 18, '#ffe066', 5) + S('M22 36 L78 36 M18 52 L82 52 M14 68 L86 68', '#ffffff99', 2),
    'pram': () => P('M20 30 Q20 12 44 14 L44 46 L20 46Z', '#4263eb') + P('M20 46 L80 46 Q80 68 56 68 L36 68 Q20 68 20 46Z', '#5c7cfa') + S('M80 46 L88 26 L96 26', '#495057', 4) + WH(30, 82, 9) + WH(70, 82, 9),
    'stove': () => R(8, 40, 84, 16, '#343a40', 5) + E(30, 40, 14, 4, '#495057') + E(70, 40, 14, 4, '#495057') + [30, 70].map(x => P(`M${x - 8} 38 Q${x - 6} 22 ${x} 18 Q${x + 6} 22 ${x + 8} 38Z`, '#4dabf7') + P(`M${x - 4} 38 Q${x - 2} 28 ${x} 26 Q${x + 2} 28 ${x + 4} 38Z`, '#d0ebff', 'n')).join('') + C(22, 64, 4, '#adb5bd') + C(78, 64, 4, '#adb5bd') + R(8, 56, 84, 30, '#f1f3f5', 4),
    'oven': () => R(10, 10, 80, 80, '#dee2e6', 6) + R(10, 10, 80, 16, '#495057', 6) + [24, 40, 56, 72].map(x => C(x, 18, 3.4, '#ced4da')).join('') + R(20, 34, 60, 44, '#343a40', 4) + R(24, 38, 52, 36, '#ffa94d', 3, 'n') + R(30, 30, 40, 4, '#868e96', 2),
  };
  const out = {};
  for (const k in D) out[k] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 0 106 100">' + F + D[k]() + '</svg>';
  return out;
})();
/* Emoji Unicode đúng hơn (đổi thẳng, không cần vẽ) */
const ICON_SWAP = {};   // 02/12: skull 💀, oyster 🦪, scooter 🛵 đã đổi thẳng trong places.js
/* ẢNH THẬT ĐÃ XOÁ NỀN (assets/cards/photos/<từ>.webp, 256 px, nguồn + giấy phép: assets/cards/photos/CREDITS.json) – ưu tiên hơn icon vẽ */
const PHOTOS = { "TV stand": 1, "angelfish": 1, "armchair": 1, "baking tray": 1, "bar stool": 1, "barber chair": 1, "barcode scanner": 1, "bark": 1, "basil": 1, "bathroom cabinet": 1, "bench": 1, "big pot": 1, "blender": 1, "bolt": 1, "brochure": 1, "card machine": 1, "cardboard box": 1, "ceiling light": 1, "chandelier": 1, "charging cable": 1, "cheesecake": 1, "clay pot": 1, "clipboard": 1, "coffee bag": 1, "coffee grinder": 1, "coffee maker": 1, "coffee table": 1, "colander": 1, "cough syrup": 1, "curry powder": 1, "cutting board": 1, "delivery robot": 1, "desk": 1, "desk lamp": 1, "display case": 1, "dragon fruit": 1, "drill": 1, "drip": 1, "earphones": 1, "easel": 1, "eel": 1, "eraser": 1, "exit sign": 1, "floodlight": 1, "floor lamp": 1, "garden gloves": 1, "gauze": 1, "gift bag": 1, "gift box": 1, "gift tag": 1, "glue": 1, "gold bar": 1, "gum": 1, "hair clippers": 1, "hair dryer": 1, "hand gel": 1, "hand sanitiser": 1, "hand sanitizer": 1, "hand trowel": 1, "hanging plant": 1, "headset": 1, "hose": 1, "hot pot": 1, "iceberg": 1, "ink brush": 1, "keypad": 1, "koi": 1, "ladle": 1, "lemongrass": 1, "lettuce": 1, "lychee": 1, "magic cube": 1, "manta ray": 1, "measuring jug": 1, "measuring spoon": 1, "milk jug": 1, "mittens": 1, "mixing bowl": 1, "mortar and pestle": 1, "multimeter": 1, "nail": 1, "name tag": 1, "napkin": 1, "notepad": 1, "nut": 1, "open sign": 1, "orchid": 1, "oven mitt": 1, "oxygen tank": 1, "paint roller": 1, "papaya": 1, "paper towel": 1, "parcel": 1, "parrotfish": 1, "patio chair": 1, "payment terminal": 1, "perfume": 1, "pipette": 1, "pliers": 1, "power cable": 1, "pruning shears": 1, "reading lamp": 1, "refrigerator": 1, "rolling pin": 1, "rubber band": 1, "safe": 1, "sea urchin": 1, "seagull": 1, "seahorse": 1, "seed": 1, "side table": 1, "snow globe": 1, "soldering iron": 1, "soy milk": 1, "spade": 1, "spinning top": 1, "spiral staircase": 1, "stingray": 1, "sunfish": 1, "teacher's desk": 1, "terrarium": 1, "tip jar": 1, "tire": 1, "tissues": 1, "toaster": 1, "trellis": 1, "vine": 1, "water bottle": 1, "water heater": 1, "watering can": 1, "whisk": 1, "wire coil": 1, "wire cutter": 1, "work gloves": 1 };
/* PIC: chỗ DUY NHẤT quyết định hình của 1 từ: ảnh thật → icon vẽ → emoji trong places.js. Dùng ở sổ thẻ, bảng hỏi từ, đồ trưng bày 3D, câu hỏi khi đánh quái. */
const PIC = (function () {
  const cache = {}, imgs = {};
  function src(w) {
    if (!w) return null; if (w in cache) return cache[w];
    return cache[w] = PHOTOS[w] ? "assets/cards/photos/" + w.replace(/ /g, "-") + ".webp" : ICONS[w] ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(ICONS[w]) : null;
  }
  function html(w, pic) { const s = src(w); return s ? '<img src="' + s + '" alt="" style="width:1.15em;height:1.15em;object-fit:contain;vertical-align:middle">' : (pic || ""); }
  function img(w, onload) {   // ảnh đã tải (để vẽ lên canvas); chưa tải xong thì gọi onload khi xong
    const s = src(w); if (!s) return null; let I = imgs[w];
    if (!I) { I = imgs[w] = new Image(); I._cb = []; I.onload = () => { I._ok = true; I._cb.forEach(f => f()); I._cb = []; }; I.src = s; }
    if (I._ok) return I; if (onload) I._cb.push(onload); return null;
  }
  return { src, html, img };
})();
if (typeof module !== 'undefined') module.exports = { ICONS, ICON_SWAP, PHOTOS };
