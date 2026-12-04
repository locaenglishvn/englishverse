/* EnglishVerse – ngoại thất ROBOTICS LAB (CITY id "robotics", 02/12 đợt 5). Mỗi nơi 1 file (xem docs/TEAM.md).
   Toà công nghệ tương lai 30 × 22 m cao 9 m (Tech Valley): tấm nhôm trắng + kính xanh đậm, dải đèn LED xanh ngọc chạy ngang, mặt tiền trái là MÀN HÌNH LED hiển thị CODE,
   mặt tiền phải là cửa kính lớn nhìn thấy phòng thí nghiệm có cánh tay robot + màn hình. Sảnh kính nhô ra có CỬA TRƯỢT dưới mái che xanh ngọc, biển "ROBOTICS LAB".
   Trên mái: ĐẦU ROBOT THÂN THIỆN khổng lồ (mắt chớp, ăng-ten nháy) bên trái, CÁNH TAY ROBOT KHỔNG LỒ (xoay, gập) cầm khối phát sáng bên phải, chảo vệ tinh, cột ăng-ten đèn đỏ nháy, pin mặt trời.
   Sân trước: ROBOT GIAO HÀNG nhỏ chạy qua lại, robot MASCOT vẫy tay trên bệ, BÁNH RĂNG phát sáng quay trên cột, chậu cây, ghế, trụ đèn LED.
   Vật chuyển động gắn userData.flag = true (không bị gộp khối) + TICKS (chỉ chạy khi đứng ngoài trời, gần toà nhà). Mặt tiền quay +z. Không logo thật, không robot có bản quyền. */
const ROBO_EXT = { P: null, S: null };
EXTERIORS_EXTRA["robotics"] = function (g, P) {
  const W = 30, D = 22, H = 9, BW = 10, BD = 2, BH = 7, ppm = 22;
  const WHITE = 0xf1f3f5, GREY = 0xced4da, DARK = 0x343a40, INDIGO = 0x364fc7, CY = 0x15aabf, ORG = 0xff922b, LED = 0x3bc9db;
  const glow = c => mat(c, { emissive: c });
  const fl = o => { o.userData.flag = true; return o; };
  // ---------- ảnh vẽ ----------
  const colorText = (x, X, Y, segs, fs) => { x.font = fs + "px monospace"; x.textBaseline = "alphabetic"; let cx = X; segs.forEach(([t, c]) => { x.fillStyle = c; x.fillText(t, cx, Y); cx += x.measureText(t).width; }); };
  const panels = (x, w, h) => {
    x.fillStyle = "#f1f3f5"; x.fillRect(0, 0, w, h); x.fillStyle = "#dde2e7";
    for (let X = 2.5; X < w; X += 2.5) x.fillRect(X - 0.02, 0, 0.04, h); for (let Y = 1.5; Y < h; Y += 1.5) x.fillRect(0, Y - 0.02, w, 0.04);
    x.fillStyle = "#2b3a67"; x.fillRect(0, h - 0.7, w, 0.7); x.fillStyle = "#3bc9db"; x.fillRect(0, h - 0.78, w, 0.08);   // chân tường tối + vạch LED
    x.fillStyle = "#364fc7"; x.fillRect(0, 0, w, 0.5); x.fillStyle = "#3bc9db"; x.fillRect(0, 0.5, w, 0.07);
  };
  const glassGrad = (x, X, Y, w, h) => { const gr = x.createLinearGradient(X, Y, X + w, Y + h); gr.addColorStop(0, "#0b2a52"); gr.addColorStop(0.5, "#1864ab"); gr.addColorStop(1, "#0c4a78"); x.fillStyle = gr; x.fillRect(X, Y, w, h); };
  const reflect = (x, X, Y, w, h) => { x.fillStyle = "rgba(255,255,255,.16)"; x.beginPath(); x.moveTo(X + w * 0.1, Y + h); x.lineTo(X + w * 0.38, Y); x.lineTo(X + w * 0.52, Y); x.lineTo(X + w * 0.24, Y + h); x.fill(); x.beginPath(); x.moveTo(X + w * 0.6, Y + h); x.lineTo(X + w * 0.78, Y); x.lineTo(X + w * 0.84, Y); x.lineTo(X + w * 0.66, Y + h); x.fill(); };
  const codeScreen = (x, X, Y, w, h) => {   // màn hình LED hiển thị code
    x.fillStyle = "#e9ecef"; x.fillRect(X - 0.18, Y - 0.18, w + 0.36, h + 0.36); x.fillStyle = "#0b1020"; x.fillRect(X, Y, w, h);
    x.fillStyle = "#1c2541"; x.fillRect(X, Y, w, 0.5); ["#ff6b6b", "#fcc419", "#51cf66"].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(X + 0.3 + i * 0.35, Y + 0.25, 0.1, 0, 7); x.fill(); });
    x.fillStyle = "#8fa3d6"; x.font = "0.3px monospace"; x.fillText("robot.py", X + 1.6, Y + 0.34);
    const fs = 0.5, L = 0.75, X0 = X + 0.9, Y0 = Y + 1.25;
    const lines = [[["while ", "#da77f2"], ["True", "#ffa94d"], [":", "#dee2e6"]],
      [["  if ", "#da77f2"], ["sensor", "#74c0fc"], [".", "#dee2e6"], ["near", "#69db7c"], ["():", "#dee2e6"]],
      [["    robot", "#74c0fc"], [".", "#dee2e6"], ["turn_left", "#69db7c"], ["()", "#dee2e6"]],
      [["  else", "#da77f2"], [":", "#dee2e6"]],
      [["    robot", "#74c0fc"], [".", "#dee2e6"], ["move", "#69db7c"], ["(", "#dee2e6"], ["3", "#ffa94d"], [")", "#dee2e6"]]];
    lines.forEach((ln, i) => { x.fillStyle = "#4c5880"; x.font = "0.3px monospace"; x.fillText(String(i + 1), X + 0.3, Y0 + i * L); colorText(x, X0, Y0 + i * L, ln, fs); });
    x.fillStyle = "#3bc9db"; x.fillRect(X0 + 3.6, Y0 + 4 * L - 0.42, 0.28, 0.5);   // con trỏ
    x.fillStyle = "rgba(59,201,219,.12)"; x.fillRect(X, Y + h - 0.3, w, 0.3);
  };
  const labWindow = (x, X, Y, w, h) => {   // cửa kính lớn: thấy phòng thí nghiệm có cánh tay robot + màn hình
    x.fillStyle = "#364fc7"; x.fillRect(X - 0.16, Y - 0.16, w + 0.32, h + 0.32);
    const gr = x.createLinearGradient(0, Y, 0, Y + h); gr.addColorStop(0, "#d0ebff"); gr.addColorStop(1, "#74c0fc"); x.fillStyle = gr; x.fillRect(X, Y, w, h);
    x.fillStyle = "#e7f5ff"; x.fillRect(X, Y + 0.1, w, 0.12);   // đèn trần
    x.fillStyle = "#adb5bd"; x.fillRect(X, Y + h * 0.72, w, h * 0.28); x.fillStyle = "#dee2e6"; x.fillRect(X, Y + h * 0.7, w, 0.1);   // bàn dài
    const ax = X + w * 0.28, ay = Y + h * 0.7;   // cánh tay robot cam
    x.strokeStyle = "#f76707"; x.lineCap = "round"; x.lineWidth = 0.34; x.beginPath(); x.moveTo(ax, ay); x.lineTo(ax + 0.2, ay - 1.5); x.lineTo(ax + 1.5, ay - 2.1); x.stroke();
    x.fillStyle = "#495057"; x.beginPath(); x.arc(ax, ay, 0.45, Math.PI, 0); x.fill(); x.beginPath(); x.arc(ax + 1.5, ay - 2.1, 0.22, 0, 7); x.fill();
    x.fillStyle = "#212529"; x.fillRect(X + w * 0.55, Y + h * 0.3, 1.8, 1.2); x.fillStyle = "#3bc9db"; x.fillRect(X + w * 0.55 + 0.1, Y + h * 0.3 + 0.1, 1.6, 1.0); x.fillStyle = "#0b1020"; [0.25, 0.5, 0.75].forEach(f => x.fillRect(X + w * 0.55 + 0.25, Y + h * 0.3 + f * 1.0, 0.5 + f, 0.1));   // màn hình
    x.fillStyle = "#e9ecef"; x.beginPath(); x.arc(X + w * 0.86, Y + h * 0.62, 0.38, 0, 7); x.fill(); x.fillStyle = "#3bc9db"; x.fillRect(X + w * 0.86 - 0.2, Y + h * 0.6, 0.4, 0.1);   // robot nhỏ trên bàn
    x.strokeStyle = "#364fc7"; x.lineWidth = 0.12; for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(X + w * i / 4, Y); x.lineTo(X + w * i / 4, Y + h); x.stroke(); }
    reflect(x, X, Y, w, h);
  };
  const winRow = (x, X, Y, w, h, n) => { x.fillStyle = "#364fc7"; x.fillRect(X - 0.12, Y - 0.12, w + 0.24, h + 0.24); glassGrad(x, X, Y, w, h); x.strokeStyle = "#364fc7"; x.lineWidth = 0.1; for (let i = 1; i < n; i++) { x.beginPath(); x.moveTo(X + w * i / n, Y); x.lineTo(X + w * i / n, Y + h); x.stroke(); } reflect(x, X, Y, w, h); };
  // ---------- THÂN NHÀ ----------
  lb(g, W, H, D, WHITE, 0, H / 2, 0);
  const facade = skin(W, H, ppm, (x, w, h) => { panels(x, w, h);
    codeScreen(x, 1.4, 1.5, 11.2, 5.6);   // trái: màn code
    labWindow(x, 17.6, 1.7, 11, 5.0);      // phải: cửa kính lớn nhìn vào phòng
    x.fillStyle = "#3bc9db"; x.fillRect(0, 7.7, 13.2, 0.1); x.fillRect(16.8, 7.7, 13.2, 0.1); });
  face(g, facade, W, H, 0, H / 2, D / 2 + 0.02);
  const side = skin(D, H, 16, (x, w, h) => { panels(x, w, h); winRow(x, 1.6, 1.7, 7, 3.2, 3); winRow(x, w - 8.6, 1.7, 7, 3.2, 3); x.fillStyle = "#3bc9db"; x.fillRect(0, 6.0, w, 0.08); });
  face(g, side, D, H, W / 2 + 0.02, H / 2, 0, Math.PI / 2); face(g, side, D, H, -W / 2 - 0.02, H / 2, 0, -Math.PI / 2);
  const back = skin(W, H, 12, (x, w, h) => { panels(x, w, h); for (let X = 1.6; X < w - 5; X += 6.2) winRow(x, X, 1.7, 5, 3.2, 2); });
  face(g, back, W, H, 0, H / 2, -D / 2 - 0.02, Math.PI);
  lb(g, W + 0.6, 0.4, D + 0.6, 0xced4da, 0, H + 0.1, 0); lb(g, W + 0.6, 0.36, 0.2, INDIGO, 0, H + 0.12, D / 2 + 0.2); lb(g, W + 0.6, 0.36, 0.2, INDIGO, 0, H + 0.12, -D / 2 - 0.2); [-1, 1].forEach(s => lb(g, 0.2, 0.36, D + 0.6, INDIGO, s * (W / 2 + 0.2), H + 0.12, 0));
  lb(g, W + 0.6, 0.07, 0.07, LED, 0, H + 0.34, D / 2 + 0.3); lb(g, W + 0.6, 0.07, 0.07, LED, 0, H + 0.34, -D / 2 - 0.3); [-1, 1].forEach(s => lb(g, 0.07, 0.07, D + 0.6, LED, s * (W / 2 + 0.3), H + 0.34, 0));   // gờ mái (mặt mái xám nhạt) + viền LED
  lb(g, W + 0.7, 0.07, 0.07, LED, 0, H - 0.2, D / 2 + 0.3);   // dải đèn LED phía trên mặt tiền
  // ---------- SẢNH KÍNH + CỬA TRƯỢT ----------
  lb(g, BW, BH, BD, 0x1c3a6b, 0, BH / 2, D / 2 + BD / 2);
  const bay = skin(BW, BH, 28, (x, w, h) => {
    x.fillStyle = "#364fc7"; x.fillRect(0, 0, w, h); x.fillStyle = "#3bc9db"; x.fillRect(0, h - 0.2, w, 0.2);
    glassGrad(x, 0.25, 0.4, w - 0.5, h - 0.65);
    x.strokeStyle = "#cfe3ff"; x.lineWidth = 0.07; for (let X = 1.25; X < w; X += 1.25) { x.beginPath(); x.moveTo(X, 0.4); x.lineTo(X, h - 0.25); x.stroke(); } [2.0, 3.6].forEach(Y => { x.beginPath(); x.moveTo(0.25, Y); x.lineTo(w - 0.25, Y); x.stroke(); });
    reflect(x, 0.25, 0.4, w - 0.5, h - 0.65);
    const dx = w / 2 - 1.7, dy = h - 3.1;   // cửa trượt 2 cánh (mở hé), sáng đèn bên trong
    x.fillStyle = "#364fc7"; x.fillRect(dx - 0.16, dy - 0.16, 3.72, 3.1); x.fillStyle = "#fff9db"; x.fillRect(dx, dy, 3.4, 2.9);
    x.fillStyle = "rgba(116,192,252,.6)"; x.fillRect(dx, dy, 1.2, 2.9); x.fillRect(dx + 2.2, dy, 1.2, 2.9); x.fillStyle = "#364fc7"; x.fillRect(dx + 1.15, dy, 0.1, 2.9); x.fillRect(dx + 2.15, dy, 0.1, 2.9);
    x.fillStyle = "#ffd43b"; x.fillRect(dx, dy + 2.6, 3.4, 0.07);
    x.fillStyle = "#364fc7"; x.fillRect(w / 2 - 1.2, 0.5, 2.4, 0.8); x.fillStyle = "#3bc9db"; x.font = "bold 0.5px system-ui, sans-serif"; x.textAlign = "center"; x.fillText("ENTER", w / 2, 1.08); });
  face(g, bay, BW, BH, 0, BH / 2, D / 2 + BD + 0.02);
  const bside = skin(BD, BH, 24, (x, w, h) => { x.fillStyle = "#364fc7"; x.fillRect(0, 0, w, h); glassGrad(x, 0.2, 0.4, w - 0.4, h - 0.6); });
  face(g, bside, BD, BH, BW / 2 + 0.02, BH / 2, D / 2 + BD / 2, Math.PI / 2); face(g, bside, BD, BH, -BW / 2 - 0.02, BH / 2, D / 2 + BD / 2, -Math.PI / 2);
  lb(g, BW + 1.6, 0.22, BD + 1.4, CY, 0, BH + 0.11, D / 2 + BD / 2 + 0.3); lb(g, BW + 1.6, 0.06, BD + 1.4, LED, 0, BH + 0.25, D / 2 + BD / 2 + 0.3);   // mái che
  [-1, 1].forEach(s => lc(g, 0.1, 0.1, BH, GREY, s * (BW / 2 + 0.6), BH / 2, D / 2 + BD + 0.8, 10));
  [0, 1, 2].forEach(i => lb(g, BW + 1.0 - i * 0.5, 0.12 * (i + 1), 0.7, 0xadb5bd, 0, 0.06 * (i + 1), D / 2 + BD + 0.9 + (2 - i) * 0.7 - 0.1));   // bậc thềm
  // ---------- BIỂN HIỆU ----------
  const sign = skin(11.6, 1.5, 36, (x, w, h) => { x.fillStyle = "#2b3a67"; x.fillRect(0, 0, w, h); x.fillStyle = "#3bc9db"; x.fillRect(0, 0, w, 0.1); x.fillRect(0, h - 0.1, w, 0.1);
    x.fillStyle = "#3bc9db"; x.beginPath(); x.arc(1.0, h / 2, 0.5, 0, 7); x.fill(); x.fillStyle = "#2b3a67"; x.fillRect(0.72, h / 2 - 0.12, 0.2, 0.2); x.fillRect(1.08, h / 2 - 0.12, 0.2, 0.2); x.fillRect(0.75, h / 2 + 0.18, 0.5, 0.07);   // mặt robot
    x.fillStyle = "#ffffff"; x.font = "bold 0.82px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("ROBOTICS LAB", 1.9, h / 2 + 0.04); });
  { const sp = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 1.5), new THREE.MeshBasicMaterial({ map: sign })); sp.position.set(0, 8.1, D / 2 + 0.06); sp.userData.flat = true; g.add(sp); }
  // ---------- MÁI: đầu robot, cánh tay robot, chảo, ăng-ten, pin mặt trời ----------
  const RY = H + 0.35;
  const S = ROBO_EXT.S = { eyes: [], lamps: [], arm: null, gear: null, patrol: null, wave: null, ant: null };
  { const hx = -8.5, hz = -1.5, hg = new THREE.Group(); hg.position.set(hx, RY, hz); g.add(hg);   // ĐẦU ROBOT thân thiện
    lb(hg, 4.4, 0.7, 3.6, DARK, 0, 0.35, 0); lc(hg, 0.8, 1.0, 1.3, GREY, 0, 1.3, 0, 16);
    lb(hg, 5.2, 3.5, 3.8, WHITE, 0, 3.6, 0); lb(hg, 5.4, 0.35, 4.0, INDIGO, 0, 5.55, 0); lb(hg, 5.4, 0.35, 4.0, INDIGO, 0, 1.85, 0);
    lb(hg, 4.4, 2.5, 0.12, 0x0b1a3a, 0, 3.6, 1.93);   // mặt kính tối
    [-1, 1].forEach(s => { const e = lc(hg, 0.55, 0.55, 0.14, glow(LED), s * 1.15, 3.9, 2.02, 18); e.rotation.x = Math.PI / 2; fl(e); S.eyes.push(e);
      lc(hg, 0.5, 0.5, 0.5, GREY, s * 2.9, 3.6, 0, 16).rotation.z = Math.PI / 2; lc(hg, 0.35, 0.35, 0.6, INDIGO, s * 3.1, 3.6, 0, 12).rotation.z = Math.PI / 2;   // tai
      const ch = lc(hg, 0.3, 0.3, 0.1, glow(ORG), s * 1.9, 3.2, 2.0, 12); ch.rotation.x = Math.PI / 2; });
    { const sm = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.09, 6, 20, Math.PI), glow(LED)); sm.rotation.z = Math.PI; sm.position.set(0, 3.45, 2.02); hg.add(sm); }   // nụ cười
    lc(hg, 0.07, 0.07, 1.4, GREY, 0, 6.4, 0, 8); { const bl = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd43b })); bl.position.set(0, 7.2, 0); fl(bl); hg.add(bl); S.ant = bl; }
    S.head = hg; }
  { const ax = 8.5, az = -2.5, ag = new THREE.Group(); ag.position.set(ax, RY, az); g.add(ag);   // CÁNH TAY ROBOT khổng lồ
    lb(ag, 4.2, 0.6, 4.2, DARK, 0, 0.3, 0); lc(ag, 1.6, 1.8, 0.7, 0xdee2e6, 0, 0.9, 0, 18);
    const sw = new THREE.Group(); sw.position.set(0, 1.25, 0); ag.add(sw); fl(sw); lc(sw, 1.2, 1.2, 1.0, ORG, 0, 0.5, 0, 16);
    const sh = new THREE.Group(); sh.position.set(0, 1.1, 0); sw.add(sh); lc(sh, 0.8, 0.8, 1.9, WHITE, 0, 0, 0, 14).rotation.x = Math.PI / 2; lb(sh, 1.0, 4.6, 0.9, WHITE, 0, 2.2, 0); lb(sh, 1.04, 4.4, 0.4, ORG, 0, 2.2, 0.4);
    const el = new THREE.Group(); el.position.set(0, 4.6, 0); sh.add(el); lc(el, 0.65, 0.65, 1.6, DARK, 0, 0, 0, 12).rotation.x = Math.PI / 2; lb(el, 4.0, 0.8, 0.8, WHITE, 1.8, 0, 0); lb(el, 3.9, 0.84, 0.35, ORG, 1.8, 0, 0.3);
    const wr = new THREE.Group(); wr.position.set(3.8, 0, 0); el.add(wr); lc(wr, 0.45, 0.45, 1.0, DARK, 0, 0, 0, 10).rotation.x = Math.PI / 2; lb(wr, 0.5, 0.5, 0.9, GREY, 0.4, 0, 0);
    [-1, 1].forEach(s => lb(wr, 0.9, 0.18, 0.18, DARK, 1.0, 0.0, s * 0.42)); const cube = lb(wr, 0.7, 0.7, 0.7, glow(LED), 1.25, 0, 0); cube.userData.flag = true;
    S.arm = { sw, sh, el }; }
  { const dg = new THREE.Group(); dg.position.set(-1, RY, -6.5); g.add(dg);   // chảo vệ tinh
    const dish = new THREE.Mesh(new THREE.SphereGeometry(1.6, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), mat(0xf8f9fa, { side: THREE.DoubleSide })); dish.rotation.x = -1.9; dish.position.y = 2.3; dg.add(dish);
    lc(dg, 0.12, 0.12, 2.2, GREY, 0, 1.1, 0, 8); lc(dg, 0.04, 0.04, 1.5, DARK, 0, 2.7, 0.9, 6).rotation.x = 0.7; }
  [[-13.5, -9], [13.5, -9]].forEach(([x, z], i) => { lc(g, 0.12, 0.18, 6.5, GREY, x, RY + 3.25, z, 8); lc(g, 0.04, 0.04, 2.2, DARK, x, RY + 7.4, z, 6);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff6b6b })); lamp.position.set(x, RY + 6.6, z); fl(lamp); g.add(lamp); S.lamps.push(lamp);
    [2.2, 4.4].forEach(y => lb(g, 1.4, 0.07, 0.07, GREY, x, RY + y, z)); });
  for (let i = 0; i < 5; i++) { const p = lb(g, 1.8, 0.07, 1.2, 0x1c3d6e, -12 + i * 2.1, RY + 0.55, 5.2); p.rotation.x = -0.4; lb(g, 0.07, 0.55, 0.07, GREY, -12 + i * 2.1, RY + 0.28, 4.9); lb(g, 1.5, 0.02, 0.05, 0x74c0fc, -12 + i * 2.1, RY + 0.6, 5.2).rotation.x = -0.4; }   // pin mặt trời
  [[11.5, 5], [14, 5]].forEach(([x, z]) => { lb(g, 2.2, 1.0, 1.4, 0xdee2e6, x, RY + 0.5, z); lc(g, 0.45, 0.45, 0.06, DARK, x, RY + 1.03, z, 14); });
  // ---------- SÂN TRƯỚC ----------
  const FZ = D / 2 + BD;   // mép trước sảnh
  { const pad = skin(14, 6, 14, (x, w, h) => { x.fillStyle = "#3a4566"; x.fillRect(0, 0, w, h); x.strokeStyle = "#3bc9db"; x.lineWidth = 0.08; x.strokeRect(0.15, 0.15, w - 0.3, h - 0.3); x.setLineDash([0.5, 0.4]); x.beginPath(); x.moveTo(0.5, h / 2); x.lineTo(w - 0.5, h / 2); x.stroke(); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshLambertMaterial({ map: pad })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.03, FZ + 3.6); m.userData.flat = true; g.add(m); }   // bãi chạy của robot giao hàng
  [-1, 1].forEach(s => { const px = s * 7.9, pz = FZ + 0.9;   // chậu cây
    lb(g, 1.6, 0.6, 1.2, 0xadb5bd, px, 0.3, pz); lb(g, 1.5, 0.08, 1.1, 0x5c4033, px, 0.62, pz);
    [[0, 0, 0.7], [-0.4, 0.2, 0.5], [0.4, -0.15, 0.55]].forEach(([dx, dz, r], i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat(i ? 0x37b24d : 0x2f9e44)); b.position.set(px + dx, 1.05 + r * 0.4, pz + dz); g.add(b); }); });
  [-12.5, 12.5].forEach(x => { lb(g, 1.8, 0.1, 0.5, 0x868e96, x, 0.5, D / 2 + 1.3); lb(g, 1.8, 0.5, 0.06, 0x868e96, x, 0.8, D / 2 + 1.05); [-0.7, 0.7].forEach(dx => lb(g, 0.08, 0.5, 0.4, DARK, x + dx, 0.25, D / 2 + 1.3)); });   // ghế
  [[-2.6, FZ + 1.6], [2.6, FZ + 1.6], [-2.6, FZ + 5.0], [2.6, FZ + 5.0]].forEach(([x, z]) => { lc(g, 0.14, 0.16, 0.9, 0x495057, x, 0.45, z, 10); lc(g, 0.16, 0.16, 0.16, glow(LED), x, 0.95, z, 10); });   // trụ đèn LED
  { const mx = -10.5, mz = FZ + 3.2, mg = new THREE.Group(); mg.position.set(mx, 0, mz); mg.rotation.y = 0.25; g.add(mg);   // ROBOT MASCOT vẫy tay
    lc(mg, 1.15, 1.25, 0.5, 0x2b3a67, 0, 0.25, 0, 20); lc(mg, 0.95, 0.95, 0.07, glow(LED), 0, 0.53, 0, 20);
    [-1, 1].forEach(s => { lb(mg, 0.3, 0.8, 0.34, WHITE, s * 0.28, 0.9, 0); lb(mg, 0.4, 0.14, 0.5, DARK, s * 0.28, 0.5, 0.08); });
    lb(mg, 0.95, 0.9, 0.55, WHITE, 0, 1.75, 0); lb(mg, 0.4, 0.3, 0.04, glow(LED), 0, 1.8, 0.29); lb(mg, 0.95, 0.12, 0.57, ORG, 0, 1.38, 0);
    lb(mg, 0.28, 0.75, 0.3, WHITE, -0.64, 1.7, 0);
    const hd = lb(mg, 0.85, 0.7, 0.7, WHITE, 0, 2.5, 0); lb(mg, 0.68, 0.34, 0.05, 0x0b1a3a, 0, 2.52, 0.36); [-1, 1].forEach(s => lb(mg, 0.16, 0.16, 0.05, glow(LED), s * 0.17, 2.55, 0.39));
    lc(mg, 0.04, 0.04, 0.4, GREY, 0, 3.0, 0, 6); const ab = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), glow(ORG)); ab.position.set(0, 3.25, 0); mg.add(ab);
    const wv = new THREE.Group(); wv.position.set(0.62, 2.05, 0); mg.add(wv); fl(wv); lb(wv, 0.28, 0.75, 0.3, WHITE, 0.05, 0.3, 0); lb(wv, 0.34, 0.24, 0.34, ORG, 0.05, 0.75, 0); S.wave = wv;
    const tag = textPlate("HELLO!", 1.4, 0.4, "#2b3a67", "#74f0ff"); tag.position.set(0, 0.45, 1.25); tag.rotation.x = -0.35; mg.add(tag); }
  { const gx = 10.5, gz = FZ + 3.2, gr = new THREE.Group(); gr.position.set(gx, 0, gz); g.add(gr);   // BÁNH RĂNG phát sáng quay trên cột
    lc(gr, 0.7, 0.9, 0.4, 0x2b3a67, 0, 0.2, 0, 16); lc(gr, 0.12, 0.12, 2.2, GREY, 0, 1.4, 0, 8);
    const gy = new THREE.Group(); gy.position.set(0, 2.9, 0); gr.add(gy); fl(gy); lc(gy, 0.8, 0.8, 0.3, ORG, 0, 0, 0, 20).rotation.x = Math.PI / 2;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, t = lb(gy, 0.42, 0.5, 0.3, ORG, Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0); t.rotation.z = a - Math.PI / 2; }
    { const hl = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.06, 6, 20), glow(LED)); gy.add(hl); }
    S.gear = gy; }
  // ---------- ROBOT GIAO HÀNG nhỏ chạy qua lại ----------
  { const rg = new THREE.Group(); g.add(rg); fl(rg); const bd = lb(rg, 1.1, 0.7, 0.8, WHITE, 0, 0.7, 0); lb(rg, 1.12, 0.14, 0.82, ORG, 0, 0.55, 0); lb(rg, 0.9, 0.5, 0.65, 0xc2862e, 0, 1.3, 0); lb(rg, 0.92, 0.06, 0.1, 0xe3c98f, 0, 1.3, 0);
    [-1, 1].forEach(sx => [-1, 1].forEach(sz => { lc(rg, 0.22, 0.22, 0.14, DARK, sx * 0.42, 0.25, sz * 0.46, 12).rotation.x = Math.PI / 2; }));
    lb(rg, 0.4, 0.18, 0.04, glow(LED), 0.0, 0.8, 0.41); lc(rg, 0.02, 0.02, 0.9, GREY, -0.4, 1.8, 0, 6); lb(rg, 0.3, 0.2, 0.02, ORG, -0.25, 2.1, 0);
    S.patrol = { g: rg, x: -9, dir: 1, wait: 0, z: FZ + 3.6 }; rg.position.set(-9, 0, FZ + 3.6); rg.rotation.y = Math.PI / 2; }
  ROBO_EXT.P = P;
  return { solids: [[0, 0, W / 2, D / 2], [0, D / 2 + BD / 2, BW / 2, BD / 2], [-7.9, FZ + 0.9, 0.8, 0.6], [7.9, FZ + 0.9, 0.8, 0.6], [-10.5, FZ + 3.2, 1.2, 1.2], [10.5, FZ + 3.2, 0.9, 0.9]],
    door: [0, FZ + 1.5], map: [[0, 0, W, D], [0, D / 2 + BD / 2, BW, BD]] };
};
TICKS.push((dt, t) => {   // cánh tay / đầu robot, robot giao hàng, mascot, bánh răng (chỉ khi ở ngoài trời, gần toà nhà)
  const P = ROBO_EXT.P, S = ROBO_EXT.S; if (!P || !P.ext || !S || !S.arm || room || Math.hypot(player.position.x - P.x, player.position.z - P.z) > 90) return;
  const a = S.arm; a.sw.rotation.y = Math.sin(t * 0.35) * 1.1; a.sh.rotation.z = -0.35 + Math.sin(t * 0.6) * 0.25; a.el.rotation.z = 0.1 + Math.sin(t * 0.9 + 1) * 0.55;
  const blink = (t % 4.2) < 0.14 ? 0.1 : 1; S.eyes.forEach(e => { e.scale.z = blink; }); S.head.rotation.y = Math.sin(t * 0.4) * 0.12;
  S.ant.material.color.setHex(Math.sin(t * 5) > 0 ? 0xffd43b : 0xfff3bf); S.lamps.forEach((l, i) => l.material.color.setHex(Math.sin(t * 3 + i * 3) > 0.3 ? 0xff6b6b : 0x5c2b2b));
  S.wave.rotation.z = -2.3 + Math.sin(t * 5) * 0.35; S.gear.rotation.z += dt * 0.9;
  const p = S.patrol; if (p.wait > 0) p.wait -= dt; else { p.x += p.dir * dt * 1.5; if (Math.abs(p.x) > 9.5) { p.x = Math.sign(p.x) * 9.5; p.dir = -p.dir; p.wait = 1.6; p.g.rotation.y = p.dir > 0 ? Math.PI / 2 : -Math.PI / 2; } }
  p.g.position.x = p.x; p.g.position.y = Math.abs(Math.sin(t * 9)) * 0.015;
});
