/* EnglishVerse – THÍ NGHIỆM RIÊNG: chương 3 – Fleming, Mendel, Lãn Ông, Tôn Thất Tùng, Edison, Tesla, Carrier, Marconi, Baird, Benz, Stephenson, Wright
   (chuẩn chất lượng: đầu file parts/quests/labs.js). Mỗi thí nghiệm: ĐOÁN → tự tay LÀM trên canvas → THẤY hiện tượng → tự RÚT KẾT LUẬN (= câu q.say) → L.finish().
   LAB3 = vài hàm vẽ / hình học dùng chung riêng của file này. Mỗi hàm gán thêm L.dbg (trả vị trí các vật bấm được) để công cụ kiểm thử chơi tự động; game thật không dùng. */
const LAB3 = {
  near: (X, Y, x, y, r) => Math.hypot(X - x, Y - y) < r,
  grad: (x, X, Y, w, h, a, b) => { const g = x.createLinearGradient(0, Y, 0, Y + h); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(X, Y, w, h); },
  txt: (x, t, X, Y, s, c, al) => { x.font = "bold " + s + "px system-ui, sans-serif"; x.fillStyle = c; x.textAlign = al || "center"; x.textBaseline = "middle"; x.fillText(t, X, Y); },
  rnd: s => { const v = Math.sin(s * 127.1 + 1.7) * 43758.5453; return v - Math.floor(v); },
  disc: (x, X, Y, r, fill, stroke, lw) => { x.beginPath(); x.arc(X, Y, r, 0, 7); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw || 2; x.stroke(); } },
  segDist: (px, py, a, b, c, d) => { const dx = c - a, dy = d - b, t = Math.max(0, Math.min(1, ((px - a) * dx + (py - b) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(px - (a + t * dx), py - (b + t * dy)); },
  clock: () => { let l = performance.now(); return () => { const n = performance.now(), d = (n - l) / 1000; l = n; return Math.min(d, 0.5); }; },   // dt theo thời gian thật (máy yếu vẫn đúng tốc độ)
  pred: (L, q, vi, o, next) => L.predict(q, vi, o, () => { L.btns([]); L.fb(""); next(); }),   // như L.predict nhưng dọn nút cũ trước khi sang bước sau
  ch: (L, q, vi, o, next) => L.choose(q, vi, o, () => { L.btns([]); L.fb(""); next(); }),
  ease: t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
};

/* 🧫 FLEMING (1928) – đĩa nuôi vi khuẩn để hở 2 tuần; một đốm nấm mốc xanh (Penicillium) rơi vào và mọc; quanh nấm có VÒNG SẠCH không còn vi khuẩn.
   Người chơi: đếm khuẩn lạc → "đi nghỉ" (đoán) → tua nhanh → tìm vòng sạch → tự thử lại với đĩa mới (kéo mốc vào đĩa). */
LABS.fleming = function (L) {
  const { x } = L.stage({ title: "The lucky mistake" }), W = 640, H = 360, T = LAB3;
  const mk = (cx, cy, R) => ({ cx, cy, R, g: 0, mould: null, spore: null, col: Array.from({ length: 52 }, (_, i) => { const a = T.rnd(i + 1) * 6.283, r = Math.sqrt(0.12 + 0.88 * T.rnd(i + 60)) * (R - 20); return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, s: 4 + T.rnd(i + 120) * 5, tap: false }; }) });
  let D = mk(330, 190, 128), ph = 0, count = 0, day = 0, jar = { x: 560, y: 300 }, drag = null;
  const clearR = d => 6 + 66 * d.g, mouldR = d => 4 + 20 * d.g;
  const alpha = (d, c) => d.mould ? Math.max(0, Math.min(1, (Math.hypot(c.x - d.mould.x, c.y - d.mould.y) - clearR(d)) / 14 + 0.15)) : 1;
  function dish(d) {
    x.save(); x.shadowColor = "rgba(0,0,0,.35)"; x.shadowBlur = 16; x.shadowOffsetY = 8; T.disc(x, d.cx, d.cy, d.R + 8, "rgba(210,235,245,.55)"); x.restore();
    const g = x.createRadialGradient(d.cx - 30, d.cy - 30, 10, d.cx, d.cy, d.R); g.addColorStop(0, "#f7e3a0"); g.addColorStop(1, "#dcb45a"); T.disc(x, d.cx, d.cy, d.R, g, "rgba(255,255,255,.7)", 4);
    d.col.forEach(c => { const a = alpha(d, c);
      if (a <= 0.02) return; x.globalAlpha = a; T.disc(x, c.x, c.y, c.s * (1 + 0.6 * d.g), "#fffaf0", c.tap ? "#2f9e44" : "rgba(150,110,40,.5)", c.tap ? 3 : 1); x.globalAlpha = 1; });
    if (d.mould) { const m = d.mould, r = mouldR(d), gg = x.createRadialGradient(m.x, m.y, 1, m.x, m.y, r + 5); gg.addColorStop(0, "#3f9a63"); gg.addColorStop(0.6, "#7fcf8a"); gg.addColorStop(1, "rgba(180,230,190,0)"); T.disc(x, m.x, m.y, r + 5, gg);
      for (let i = 0; i < 9; i++) T.disc(x, m.x + Math.cos(i * 2.1) * r * 0.6, m.y + Math.sin(i * 2.1) * r * 0.6, 2.5, "#2b7a4b"); }
    if (d.spore) T.disc(x, d.spore.x, d.spore.y, 6, "#59c46e", "#1f6a3a", 2);
  }
  function room() { T.grad(x, 0, 0, W, 250, "#cfd9e2", "#e6ecf1"); x.fillStyle = "#8fc3e8"; x.fillRect(24, 24, 96, 100); x.strokeStyle = "#5a4a3a"; x.lineWidth = 6; x.strokeRect(24, 24, 96, 100); x.beginPath(); x.moveTo(72, 24); x.lineTo(72, 124); x.moveTo(24, 74); x.lineTo(120, 74); x.stroke();
    T.grad(x, 0, 250, W, 110, "#7a5a3a", "#5a3f28"); x.fillStyle = "#8a6a46"; x.fillRect(0, 250, W, 8); }
  L.loop(() => { room(); dish(D);
    if (ph === 1 || (ph === 3 && D.g > 0)) T.txt(x, "Day " + day, 560, 40, 26, "#2a3a4a");
    if (ph === 2 && D.mould) { x.save(); x.beginPath(); x.arc(D.cx, D.cy, D.R, 0, 7); x.clip(); x.setLineDash([6, 5]); T.disc(x, D.mould.x, D.mould.y, clearR(D), null, "rgba(47,158,68,.9)", 3); x.setLineDash([]); x.restore(); }
    if (ph === 3 && !D.mould) { x.fillStyle = "#6b4a32"; x.fillRect(jar.x - 36, jar.y - 22, 72, 44); T.disc(x, drag ? drag.x : jar.x, drag ? drag.y : jar.y - 8, 13, "#59c46e", "#1f6a3a", 3); T.txt(x, "mould", jar.x, jar.y + 32, 14, "#fff"); } });
  // 1) đếm khuẩn lạc
  L.step(1, 4, "Look at the dish. Tap 5 germs.", "Nhìn đĩa. Chạm vào 5 khuẩn lạc (vi khuẩn)."); L.word("germ", "🦠", "vi khuẩn"); L.word("dish", "🧫", "đĩa");
  L.pointer({ down(X, Y) {
    if (ph === 0) { const c = D.col.find(c => !c.tap && T.near(X, Y, c.x, c.y, c.s + 14)); if (!c) { L.fb("Tap a white round germ 🙂"); return; } c.tap = true; count++; L.fb("🦠 " + count + "/5");
      if (count === 5) { ph = 9; L.fb("✅ Lots of germs! Fleming goes on holiday."); L.btns([["🏖️ Go on holiday", holiday, "ok"]]); } }
    else if (ph === 2) { const dd = Math.hypot(X - D.mould.x, Y - D.mould.y), c = D.col.find(c => alpha(D, c) > 0.3 && T.near(X, Y, c.x, c.y, c.s + 10));
      if (c) { L.fb("Germs are here. Look near the mould 🙂"); return; } if (dd > mouldR(D) + 6 && dd < clearR(D) - 6) { ph = 9; L.fb("✅ No germs here!"); L.word("mould", "🟢", "nấm mốc"); setTimeout(why, 900); } else L.fb("Tap the empty space around the green mould."); }
    else if (ph === 3 && !D.mould && T.near(X, Y, jar.x, jar.y - 8, 40)) drag = { x: X, y: Y };
  }, move(X, Y, held) { if (drag && held) { drag.x = X; drag.y = Y; } },
  up(X, Y) { if (!drag) return; const d = drag; drag = null; if (Math.hypot(d.x - D.cx, d.y - D.cy) < D.R - 20) { D.mould = { x: d.x, y: d.y }; L.fb("✅ The mould is on the dish."); L.btns([["⏩ Wait two weeks", () => grow(done4), "ok"]]); } else L.fb("Drop the mould on the dish 🙂"); } });
  function holiday() { L.btns([]); LAB3.pred(L, "Fleming forgets to close the dish. He is away for two weeks. What will happen?", "Fleming quên đậy đĩa và đi vắng hai tuần. Điều gì sẽ xảy ra?",
    [["Something new may grow.", true, "Let's see what grows!"], ["Nothing will change.", false, "Let's see!"], ["The germs will all go away.", false, "Let's see!"]], step2); }
  function step2() { ph = 1; L.step(2, 4, "Fast forward two weeks.", "Tua nhanh hai tuần."); L.btns([["⏩ Fast forward", () => { D.spore = { x: 72, y: 60 }; L.btns([]); const t0 = performance.now(); const f = () => { const t = (performance.now() - t0) / 1000; if (!L.alive()) return;
      if (t < 1) { D.spore.x = 72 + (D.cx + 34 - 72) * T.ease(t); D.spore.y = 60 + (D.cy - 30 - 60) * T.ease(t); } else { D.spore = null; if (!D.mould) D.mould = { x: D.cx + 34, y: D.cy - 30 }; D.g = Math.min(1, (t - 1) / 4); day = Math.round(14 * D.g); }
      if (t < 5) requestAnimationFrame(f); else { D.g = 1; day = 14; ph = 2; L.word("spore", "✨", "bào tử"); L.step(3, 4, "Look closely. Tap the clear space around the mould.", "Nhìn kỹ. Chạm vào chỗ trống sạch quanh nấm mốc."); } }; f(); }, "ok"]]); }
  function why() { LAB3.ch(L, "There are no germs near the mould. Why?", "Quanh nấm mốc không có vi khuẩn. Tại sao?",
    [["The mould killed them.", true, "Yes! Fleming found penicillin."], ["The germs went home.", false, "Germs can't walk 🙂"], ["The germs are asleep.", false, "Look again: the clear ring is around the mould."]],
    () => { L.word("kill", "🚫", "tiêu diệt"); D = mk(330, 190, 128); ph = 3; day = 0; L.step(4, 4, "Test it again! Drag the mould onto a new dish.", "Thử lại! Kéo nấm mốc vào đĩa mới."); L.btns([]); }); }
  function grow(cb) { L.btns([]); const t0 = performance.now(), f = () => { if (!L.alive()) return; const t = Math.min(1, (performance.now() - t0) / 4000); D.g = t; day = Math.round(14 * t); if (t < 1) requestAnimationFrame(f); else cb(); }; f(); }
  function done4() { LAB3.ch(L, "The same thing happened! What kills the germs?", "Lại xảy ra y như vậy! Cái gì diệt vi khuẩn?",
    [["The mould.", true, "Yes! The mould killed the germs around it."], ["The dish.", false, "The dish is just glass 🙂"], ["The window.", false, "Look at the clear ring again 🙂"]], L.finish); }
  L.dbg = () => ({ ph, colonies: D.col.filter(c => !c.tap).map(c => [c.x, c.y]), clear: D.mould ? [D.mould.x + (mouldR(D) + clearR(D)) / 2, D.mould.y] : null, dish: [D.cx, D.cy], jar: [jar.x, jar.y - 8] });
};

/* 🫛 MENDEL – lai đậu hoa tím × hoa trắng: đời 1 toàn tím; cho tự thụ phấn, đời 2 xấp xỉ 3 tím : 1 trắng (Mendel thật: 705 tím : 224 trắng). */
LABS.mendel = function (L) {
  const { x } = L.stage({ title: "From parents, or learned?" }), W = 640, H = 360, T = LAB3, PUR = "#9b4dd1", WHT = "#ffffff";
  let ph = 0, brush = null, grow = 0, plants = [], tally = { p: 0, w: 0 }, gen = 0;
  const WF = { x: 110, y: 250 }, PF = { x: 500, y: 250 };
  function flower(X, Y, s, c) { for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 1.57; T.disc(x, X + Math.cos(a) * 9 * s, Y + Math.sin(a) * 9 * s, 8 * s, c, "rgba(90,60,120,.45)", 1.2); } T.disc(x, X, Y, 4 * s, "#ffd43b"); }
  function plant(X, Y, s, c, grow) { const h = 70 * s * grow; if (h < 2) return; x.strokeStyle = "#3f8f4a"; x.lineWidth = 3 * s; x.beginPath(); x.moveTo(X, Y); x.lineTo(X, Y - h); x.stroke();
    x.fillStyle = "#4fae5a"; [[-1, 0.45], [1, 0.7]].forEach(([sg, f]) => { x.beginPath(); x.ellipse(X + sg * 9 * s * grow, Y - h * f, 10 * s * grow, 4 * s * grow, sg * -0.5, 0, 7); x.fill(); }); if (grow > 0.7) flower(X, Y - h - 4 * s, s * grow, c); }
  function scene() { T.grad(x, 0, 0, W, 130, "#bfe4ff", "#eaf7ff"); T.grad(x, 0, 130, W, 230, "#8fcf6a", "#4f9a3c"); x.fillStyle = "rgba(90,60,40,.55)"; if (ph >= 2) [205, 300].forEach(Y => x.fillRect(20, Y - 6, 600, 14)); T.disc(x, 560, 50, 26, "#ffe27a"); }
  function table() { x.fillStyle = "rgba(255,255,255,.92)"; x.fillRect(20, 14, 200, 76); x.strokeStyle = "#5a3a6a"; x.lineWidth = 2; x.strokeRect(20, 14, 200, 76); x.beginPath(); x.moveTo(120, 14); x.lineTo(120, 90); x.moveTo(20, 40); x.lineTo(220, 40); x.stroke();
    T.disc(x, 45, 27, 9, PUR); T.disc(x, 145, 27, 9, WHT, "#888", 1.5); x.fillStyle = "#2a1a3a"; x.font = "bold 22px system-ui"; x.textAlign = "center"; x.fillText("✓".repeat(0) + tally.p, 85, 66); x.fillText(tally.w, 170, 66); }
  L.loop(() => { scene();
    if (ph <= 1) { [[WF, WHT], [PF, PUR]].forEach(([p, c]) => { x.fillStyle = "#b5651d"; x.beginPath(); x.moveTo(p.x - 32, p.y + 30); x.lineTo(p.x + 32, p.y + 30); x.lineTo(p.x + 24, p.y + 70); x.lineTo(p.x - 24, p.y + 70); x.fill(); plant(p.x, p.y + 30, 1.3, c, 1); });
      T.txt(x, "white parent", WF.x, 345, 14, "#fff"); T.txt(x, "purple parent", PF.x, 345, 14, "#fff");
      const b = brush || { x: 110, y: 140 }; x.save(); x.translate(b.x, b.y); x.rotate(-0.6); x.fillStyle = "#c98a3a"; x.fillRect(-4, -4, 8, 46); x.fillStyle = b.pollen ? "#ffd43b" : "#e9c46a"; x.beginPath(); x.ellipse(0, -10, 8, 14, 0, 0, 7); x.fill(); x.restore(); }
    else { if (grow < 0.1) plants.forEach(p => T.disc(x, p.x, p.y + 2, 5, "#8a5a2a", "#5a3a1a", 1.5)); plants.forEach(p => { const g = Math.max(0, Math.min(1, grow * 1.3 - p.d)); plant(p.x, p.y, p.s, p.c, g); if (p.tap) T.disc(x, p.x, p.y - 90 * p.s * 0.85, 16 * p.s, null, "#2f9e44", 3); }); table();
      T.txt(x, gen === 1 ? "Parents' children (1st)" : "Their children (2nd)", 460, 24, 15, "#2a3a4a"); } });
  // 1) lai: kéo cọ phấn hoa từ hoa trắng sang hoa tím
  L.step(1, 4, "Drag the brush from the white flower to the purple flower.", "Kéo cọ từ hoa trắng sang hoa tím."); L.word("pollen", "🌼", "phấn hoa"); L.word("parents", "👪", "bố mẹ");
  const row = (n, cols, y0, dy, x0, dx, s) => Array.from({ length: n }, (_, i) => ({ x: x0 + (i % cols) * dx, y: y0 + Math.floor(i / cols) * dy, s, d: 0.035 * (i % cols) + 0.02 * Math.floor(i / cols), tap: false }));
  function plant1() { ph = 2; gen = 1; plants = row(8, 8, 300, 0, 50, 76, 0.85).map(p => Object.assign(p, { c: PUR })); grow = 0; L.step(2, 4, "Plant the seeds. Wait for spring.", "Gieo hạt. Chờ đến mùa xuân.");
    L.btns([["🌱 Plant seeds · fast forward", () => { L.btns([]); const t0 = performance.now(), f = () => { if (!L.alive()) return; grow = Math.min(1, (performance.now() - t0) / 3500); if (grow < 1) requestAnimationFrame(f); else { ph = 3; L.say("Tap each plant to count the colours.", "Chạm từng cây để đếm màu."); } }; f(); }, "ok"]]); }
  function bothDone() { return plants.every(p => p.tap); }
  L.pointer({ down(X, Y) {
    if (ph === 0) { const b = brush || { x: 110, y: 140 }; if (T.near(X, Y, b.x, b.y, 50)) brush = { x: X, y: Y, pollen: false }; return; }
    if (ph !== 3) return; const p = plants.find(p => !p.tap && T.near(X, Y, p.x, p.y - 55 * p.s, 34)); if (!p) return; p.tap = true; if (p.c === PUR) tally.p++; else tally.w++; L.fb("👆 " + (tally.p + tally.w) + "/" + plants.length);
    if (bothDone()) { ph = 4; if (gen === 1) { L.fb("✅ " + tally.p + " purple, " + tally.w + " white. Where is white?"); L.btns([["🌼 Let these plants make seeds", gen2, "ok"]]); } else { L.fb("✅ " + tally.p + " purple · " + tally.w + " white"); setTimeout(ratio, 900); } } },
    move(X, Y, held) { if (brush && held) { brush.x = X; brush.y = Y; if (T.near(X, Y, WF.x, WF.y - 60, 55)) brush.pollen = true; } },
    up(X, Y) { if (ph !== 0 || !brush) return; if (brush.pollen && T.near(X, Y, PF.x, PF.y - 60, 65)) { ph = 1; L.fb("✅ The pollen is on the purple flower!"); brush = null; L.word("seed", "🌰", "hạt");
        LAB3.pred(L, "The purple flower makes seeds. What colour are the new flowers?", "Hoa tím cho hạt. Hoa mới sẽ có màu gì?", [["All purple.", true, "Let's plant the seeds and see!"], ["All white.", false, "Let's plant the seeds and see!"], ["Some purple, some white.", false, "Let's plant the seeds and see!"]], plant1); }
      else { L.fb(brush.pollen ? "Drop the brush on the purple flower 🙂" : "First touch the white flower to get pollen 🙂"); brush = null; } } });
  function gen2() { L.btns([]); gen = 2; tally = { p: 0, w: 0 }; const cols = [].concat(Array(12).fill(PUR), Array(4).fill(WHT)); for (let i = cols.length - 1; i > 0; i--) { const j = Math.floor(T.rnd(i * 7 + 3) * (i + 1)); [cols[i], cols[j]] = [cols[j], cols[i]]; }
    plants = row(16, 8, 205, 95, 50, 76, 0.7).map((p, i) => Object.assign(p, { c: cols[i] })); grow = 0; ph = 2; L.step(3, 4, "The plants make seeds. Plant them. Count the colours.", "Cây tự cho hạt. Gieo tiếp rồi đếm màu."); L.word("count", "🔢", "đếm");
    const t0 = performance.now(), f = () => { if (!L.alive()) return; grow = Math.min(1, (performance.now() - t0) / 3500); if (grow < 1) requestAnimationFrame(f); else { ph = 3; L.fb("Tap each plant to count."); } }; f(); }
  function ratio() { L.step(4, 4, "Look at the table. How many purple for one white?", "Nhìn bảng. Mấy cây tím cho mỗi cây trắng?");
    LAB3.ch(L, "About how many purple for one white?", "Khoảng mấy cây tím cho một cây trắng?", [["About 3 purple for 1 white.", true, "Yes! 12 : 4 is 3 : 1. White was hiding!"], ["1 purple for 1 white.", false, "Count again: 12 purple, 4 white 🙂"], ["No white at all.", false, "Look: there are white flowers 🙂"]],
      () => LAB3.ch(L, "So where do the colours come from?", "Vậy màu hoa đến từ đâu?", [["From the parents.", true, "Yes! Children get features from their parents."], ["From the rain.", false, "Rain doesn't change the colour 🙂"], ["From the soil.", false, "The seeds carry the colour 🙂"]], L.finish)); }
  L.dbg = () => ({ ph, gen, wf: [WF.x, WF.y - 60], pf: [PF.x, PF.y - 60], plants: plants.filter(p => !p.tap).map(p => [p.x, p.y - 55 * p.s]) });
};

/* 🌿 HẢI THƯỢNG LÃN ÔNG – vườn thuốc: hái đúng cây cho cảm lạnh nhẹ (gừng, sả, tía tô), nấu nước xông / trà gừng ấm, rồi PHÂN LOẠI bệnh:
   nhẹ → trà thảo mộc + nghỉ; nặng (sốt cao, khó thở…) → đi bác sĩ. An toàn trẻ em: lửa nóng → nhờ người lớn; không ăn nấm lạ; bệnh nặng luôn gặp bác sĩ. */
LABS.lanong = function (L) {
  const { x } = L.stage({ title: "Herb tea, or see a doctor?" }), W = 640, H = 360, T = LAB3;
  const PL = [{ id: "ginger", x: 80, y: 262, ok: true, n: "ginger" }, { id: "lemongrass", x: 200, y: 262, ok: true, n: "lemongrass" }, { id: "perilla", x: 320, y: 262, ok: true, n: "perilla" },
    { id: "tulip", x: 440, y: 262, ok: false, n: "tulip", fb: "A tulip is a flower, not medicine 🙂" }, { id: "cactus", x: 140, y: 335, ok: false, n: "cactus", fb: "Ouch! A cactus is not for tea 🙂" }, { id: "mushroom", x: 380, y: 335, ok: false, n: "mushroom", fb: "Never eat wild mushrooms! Ask an adult." }];
  let ph = 0, picked = 0, pot = { water: 0, herbs: 0, fire: 0, steam: 0, tea: 0 }, patient = null;
  function herb(p, s) {
    const X = p.x, Y = p.y; x.save(); x.translate(X, Y);
    if (p.id === "ginger") { x.fillStyle = "#4f9a3c"; [[-8, -60, -2], [4, -66, 3]].forEach(([a, b, c]) => { x.beginPath(); x.ellipse(a, b, 5, 24, c * 0.12, 0, 7); x.fill(); }); x.fillStyle = "#d9b27a"; [[-16, -6, 18, 11], [8, -10, 20, 12], [-2, 4, 16, 10], [24, 2, 11, 8]].forEach(([a, b, c, d]) => { x.beginPath(); x.ellipse(a, b, c, d, 0.25, 0, 7); x.fill(); }); x.strokeStyle = "#a07a45"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(-6, -4); x.lineTo(2, -10); x.stroke(); }
    else if (p.id === "lemongrass") { x.strokeStyle = "#8fbf3a"; x.lineWidth = 4; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(i * 5, 6); x.quadraticCurveTo(i * 9, -40, i * 15, -72 + Math.abs(i) * 4); x.stroke(); } x.fillStyle = "#eef2c0"; x.fillRect(-18, -8, 36, 14); }
    else if (p.id === "perilla") { x.fillStyle = "#5a2f6a"; x.strokeStyle = "#3a1a48"; [[-18, -24, -0.5], [18, -24, 0.5], [0, -46, 0]].forEach(([a, b, r]) => { x.beginPath(); x.ellipse(a, b, 17, 24, r, 0, 7); x.fill(); x.stroke(); }); x.strokeStyle = "#7fbf6a"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 8); x.lineTo(0, -30); x.stroke(); }
    else T.txt(x, p.id === "tulip" ? "🌷" : p.id === "cactus" ? "🌵" : "🍄", 0, -26, 56, "#000");
    x.restore(); }
  function scene() { T.grad(x, 0, 0, W, 230, "#d8f0ff", "#f3fbff"); T.grad(x, 0, 230, W, 130, "#8bc368", "#5a9a45"); x.fillStyle = "#6b4a32"; PL.forEach(p => { x.beginPath(); x.ellipse(p.x, p.y + 6, 44, 11, 0, 0, 7); x.fill(); });
    x.fillStyle = "#c98a4a"; x.fillRect(470, 70, 150, 8); x.fillRect(480, 78, 6, 160); x.fillRect(604, 78, 6, 160); }
  function basket() { x.fillStyle = "#a8743a"; x.beginPath(); x.moveTo(520, 290); x.lineTo(630, 290); x.lineTo(620, 345); x.lineTo(530, 345); x.fill(); x.strokeStyle = "#7a5224"; x.lineWidth = 2; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(525 + i * 22, 292); x.lineTo(530 + i * 20, 344); x.stroke(); } T.txt(x, "basket", 575, 318, 14, "#fff"); }
  function drawPot(t) {
    const X = 320, Y = 250; x.fillStyle = "rgba(0,0,0,.2)"; x.beginPath(); x.ellipse(X, Y + 62, 110, 14, 0, 0, 7); x.fill();
    if (pot.fire) { for (let i = 0; i < 5; i++) { const a = Math.sin(t * 9 + i * 2) * 5, h = 34 + Math.sin(t * 7 + i) * 8; x.fillStyle = i % 2 ? "#ffb02e" : "#ff6a2e"; x.beginPath(); x.moveTo(X - 50 + i * 25 - 12, Y + 60); x.quadraticCurveTo(X - 50 + i * 25 + a, Y + 60 - h, X - 50 + i * 25, Y + 60 - h - 8); x.quadraticCurveTo(X - 50 + i * 25 + 14, Y + 60 - h / 2, X - 50 + i * 25 + 12, Y + 60); x.fill(); } }
    x.fillStyle = "#3a3d44"; x.beginPath(); x.moveTo(X - 80, Y - 20); x.lineTo(X + 80, Y - 20); x.quadraticCurveTo(X + 92, Y + 50, X + 52, Y + 56); x.lineTo(X - 52, Y + 56); x.quadraticCurveTo(X - 92, Y + 50, X - 80, Y - 20); x.fill(); x.fillStyle = "#2a2d33"; x.fillRect(X - 86, Y - 26, 172, 10);
    if (pot.water) { x.fillStyle = pot.tea ? "#d9a441" : "#7fc8f0"; x.beginPath(); x.ellipse(X, Y - 18, 76, 12, 0, 0, 7); x.fill(); }
    if (pot.herbs) for (let i = 0; i < pot.herbs; i++) { x.fillStyle = ["#d9b27a", "#8fbf3a", "#5a2f6a"][i]; x.beginPath(); x.ellipse(X - 30 + i * 30 + Math.sin(t * 3 + i) * 3, Y - 20 + Math.cos(t * 2 + i) * 2, 15, 7, 0.3 * i, 0, 7); x.fill(); }
    if (pot.steam) for (let i = 0; i < 7; i++) { const f = ((t * 0.5 + i / 7) % 1); x.globalAlpha = 0.5 * (1 - f); T.disc(x, X - 50 + i * 17 + Math.sin(t * 2 + i) * 8, Y - 30 - f * 110, 8 + f * 16, "#fff"); x.globalAlpha = 1; } }
  const PAT = [["🤧", "Runny nose, small cough, 1 day.", "Herb tea and rest", "See a doctor", 0, "Yes! A small cold: herb tea, water and rest."],
    ["🥵", "High fever. Hard to breathe.", "Herb tea and rest", "See a doctor", 1, "Yes! A high fever is serious. See a doctor now."],
    ["😷", "Sore throat. A bit tired.", "Herb tea and rest", "See a doctor", 0, "Right! Warm ginger tea can help. Rest well."],
    ["🤒", "Bad pain in the chest for many days.", "Herb tea and rest", "See a doctor", 1, "Yes. Many days of bad pain: see a doctor."]];
  L.loop((t) => { scene(); if (ph <= 1) { PL.forEach(p => { if (!p.in) herb(p); else T.txt(x, "✓", p.x, p.y - 30, 30, "rgba(47,158,68,.8)"); T.txt(x, p.n, p.x, p.y + 28, 13, "#2a3a2a"); }); basket(); T.txt(x, "🤧", 590, 190, 60, "#000"); T.txt(x, "I have a cold!", 548, 108, 13, "#2a3a4a"); }
    else if (ph <= 3) { drawPot(t); }
    else if (patient) { T.disc(x, 320, 170, 88, "#fff", "#c9a227", 4); T.txt(x, patient[0], 320, 160, 90, "#000"); T.txt(x, patient[1], 320, 290, 18, "#13315c"); x.fillStyle = "#d9a441"; } });
  const begin = () => { ph = 1; L.step(1, 4, "Pick the plants for a cold: ginger, lemongrass, perilla.", "Hái cây trị cảm: gừng, sả, tía tô."); L.word("herb", "🌿", "thảo mộc"); L.word("cold", "🤧", "cảm lạnh"); L.word("ginger", "🟤", "gừng"); L.word("lemongrass", "🌾", "sả"); };
  L.pointer({ down(X, Y) { if (ph !== 1) return; const p = PL.find(p => !p.in && T.near(X, Y, p.x, p.y - 28, 48)); if (!p) return;
    if (!p.ok) { L.fb(p.fb); return; } p.in = true; picked++; L.fb("✅ " + p.n + " " + picked + "/3"); if (picked === 3) { ph = 9; setTimeout(cook, 900); } } });
  LAB3.pred(L, "You have a small cold with a runny nose. What helps?", "Bạn bị cảm nhẹ, sổ mũi. Cái gì giúp ích?", [["Warm herb tea and rest.", true, "Let's make some herb tea!"], ["Cold ice cream.", false, "Let's make something warm!"], ["Nothing. Go out and play.", false, "Rest is important. Let's make tea!"]], begin);
  function cook() { ph = 2; L.step(2, 4, "Make the herb tea. Press the buttons.", "Nấu trà thảo mộc. Bấm lần lượt các nút."); L.word("steam", "♨️", "hơi nước"); L.word("hot", "🔥", "nóng");
    const s1 = () => L.btns([["💧 Add water", () => { pot.water = 1; L.fb("💧 Water!"); s2(); }, "ok"]]), s2 = () => L.btns([["🌿 Put in the herbs", () => { pot.herbs = 3; L.fb("🌿 Ginger, lemongrass, perilla."); s3(); }, "ok"]]),
      s3 = () => L.btns([["🔥 Heat it (ask an adult!)", () => { pot.fire = 1; L.fb("🔥 Careful, it is hot! Ask an adult to help you."); setTimeout(() => { pot.steam = 1; pot.tea = 1; L.fb("♨️ The tea is hot. Smell the steam!"); s4(); }, 1800); L.btns([]); }, "ok"]]),
      s4 = () => L.btns([["☕ Pour a warm cup", () => { pot.fire = 0; L.btns([]); L.fb("☕ Warm tea. Drink slowly."); setTimeout(triage, 1400); }, "ok"]]); s1(); }
  let pi = 0;
  function triage() { ph = 4; L.step(3, 4, "Who needs a doctor? Look at each person.", "Ai cần gặp bác sĩ? Xem từng người."); L.word("fever", "🌡️", "sốt"); L.word("doctor", "🧑‍⚕️", "bác sĩ"); L.btns([]); nextP(); }
  function nextP() { if (pi >= PAT.length) { ph = 5; patient = null; return end(); } patient = PAT[pi]; const P = PAT[pi]; pi++;
    LAB3.ch(L, "Herb tea, or see a doctor?", "Trà thảo mộc, hay đi bác sĩ?", [["Herb tea and rest", P[4] === 0, P[5]], ["See a doctor", P[4] === 1, P[5]]], nextP); }
  function end() { ph = 5; L.step(4, 4, "Ginger and lemongrass are good for a …", "Gừng và sả tốt cho …"); LAB3.ch(L, "Ginger and lemongrass are good for a …", "Gừng và sả tốt cho …", [["cold", true, "Yes! Ginger and lemongrass are good for a cold. For a bad illness, see a doctor."], ["broken leg", false, "A broken leg needs a doctor 🙂"], ["high fever", false, "A high fever needs a doctor, not only tea 🙂"]], L.finish); }
  L.dbg = () => ({ ph, herbs: PL.filter(p => p.ok && !p.in).map(p => [p.x, p.y - 28]) });
};

/* 🫀 TÔN THẤT TÙNG – mô hình gan dạng sơ đồ: vẽ BẢN ĐỒ mạch máu bằng ngón tay, rồi vạch đường cắt an toàn không chạm mạch (phẫu thuật gan theo "các thuỳ" và mạch máu). */
LABS.tung = function (L) {
  const { x } = L.stage({ title: "A safe operation" }), W = 640, H = 360, T = LAB3;
  const V = [{ n: "A", w: 12, c: "#3b82f6", p: [[540, 335], [440, 255], [340, 205]] }, { n: "B", w: 8, c: "#e03131", p: [[340, 205], [265, 172], [195, 140], [135, 118]] }, { n: "C", w: 7, c: "#3b82f6", p: [[265, 172], [215, 235], [165, 280]] },
    { n: "D", w: 7, c: "#e03131", p: [[340, 205], [420, 165], [500, 150], [560, 112]] }, { n: "E", w: 6, c: "#e03131", p: [[195, 140], [150, 195], [102, 222]] }];
  const START = [95, 48], END = [95, 322];
  const samp = v => { const o = []; for (let i = 0; i < v.p.length - 1; i++) { const [a, b] = v.p[i], [c, d] = v.p[i + 1], n = Math.ceil(Math.hypot(c - a, d - b) / 22); for (let k = 0; k < n; k++) o.push([a + (c - a) * k / n, b + (d - b) * k / n]); } o.push(v.p[v.p.length - 1]); return o; };
  V.forEach(v => { v.s = samp(v); v.k = 0; v.done = false; });
  let ph = 0, cur = null, cut = null, fails = 0, ok = false;
  function liver() { T.grad(x, 0, 0, W, H, "#e8f1f8", "#cfdde8");
    const blob = () => { x.beginPath(); x.moveTo(70, 190); x.bezierCurveTo(60, 70, 240, 30, 380, 60); x.bezierCurveTo(520, 80, 600, 150, 575, 250); x.bezierCurveTo(540, 330, 400, 345, 300, 300); x.bezierCurveTo(200, 340, 80, 300, 70, 190); };
    x.save(); x.translate(6, 10); x.fillStyle = "rgba(0,0,0,.2)"; blob(); x.fill(); x.restore();
    const g = x.createLinearGradient(60, 40, 580, 340); g.addColorStop(0, "#e9a37a"); g.addColorStop(1, "#c4694a"); x.fillStyle = g; blob(); x.fill();
    x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 3; x.beginPath(); x.moveTo(330, 70); x.quadraticCurveTo(300, 200, 330, 300); x.stroke(); }
  function vessels() { V.forEach(v => { const full = ph >= 1 || v.done; x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = v.w + 3; x.beginPath(); v.p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke();
      if (full) { x.strokeStyle = v.c; x.lineWidth = v.w; x.stroke(); } else if (v.k > 0) { x.strokeStyle = "#ffd43b"; x.lineWidth = v.w; x.beginPath(); for (let i = 0; i <= v.k; i++) { const [a, b] = v.s[i]; i ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke(); } }); }
  L.loop((t) => { liver(); vessels();
    if (ph === 0) { V.filter(v => !v.done).forEach(v => { const [a, b] = v.p[0]; x.globalAlpha = 0.5 + 0.5 * Math.sin(t * 5); T.disc(x, a, b, 12, null, "#fff", 3); x.globalAlpha = 1; }); }
    if (ph >= 1) { if (ph === 1) { T.disc(x, START[0], START[1], 15, "#2f9e44", "#fff", 3); T.txt(x, "start", START[0] + 40, START[1], 13, "#13315c"); T.disc(x, END[0], END[1], 15, "#e03131", "#fff", 3); T.txt(x, "🚩", END[0], END[1] - 2, 20, "#000"); }
      if (cut) { x.strokeStyle = ok ? "#2f9e44" : "#ffd43b"; x.lineWidth = 5; x.setLineDash([2, 8]); x.beginPath(); cut.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); x.setLineDash([]); } } });
  const hitV = (X, Y, m) => V.some(v => { for (let i = 0; i < v.p.length - 1; i++) if (T.segDist(X, Y, v.p[i][0], v.p[i][1], v.p[i + 1][0], v.p[i + 1][1]) < v.w / 2 + (m || 9)) return true; return false; });
  L.pointer({ down(X, Y) { if (ph === 0) { cur = V.find(v => !v.done && T.near(X, Y, v.p[0][0], v.p[0][1], 36)); if (!cur) L.fb("Start at a glowing circle 🙂"); else cur.k = 0; }
      else if (ph === 1) { if (T.near(X, Y, START[0], START[1], 34)) { cut = [[X, Y]]; ok = false; } else L.fb("Start from the green dot 🙂"); } },
    move(X, Y, held) { if (!held) return;
      if (ph === 0 && cur) { const s = cur.s[cur.k + 1]; if (s && T.near(X, Y, s[0], s[1], 30)) { cur.k++; while (cur.s[cur.k + 1] && T.near(X, Y, cur.s[cur.k + 1][0], cur.s[cur.k + 1][1], 30)) cur.k++; }
        if (cur.k >= cur.s.length - 1) { cur.done = true; cur = null; const n = V.filter(v => v.done).length; L.fb("✅ " + n + "/" + V.length); if (n === V.length) { ph = 9; setTimeout(step2, 900); } } }
      else if (ph === 1 && cut && !ok) { if (hitV(X, Y)) { fails++; cut = null; L.fb(fails >= 2 ? "Go around the end of the short vessel on the left, then down 🙂" : "Oops! You touched a vessel. Try again 🙂"); return; } cut.push([X, Y]); } },
    up(X, Y) { if (ph === 1 && cut && !ok) { if (T.near(X, Y, END[0], END[1], 34) && !hitV(X, Y)) { ok = true; ph = 9; L.fb("✅ A safe cut!"); setTimeout(step3, 1000); } else { cut = null; L.fb("Draw all the way to the flag 🚩"); } } cur = null; } });
  LAB3.pred(L, "Look at the liver model. Where do the blood vessels go?", "Nhìn mô hình gan. Mạch máu đi đâu?", [["All through the liver.", true, "Let's trace them and make a map!"], ["Only at the edge.", false, "Let's trace them and see!"], ["There are no vessels.", false, "Let's trace them and see!"]], () => { L.step(1, 3, "Trace the blood vessels with your finger.", "Dùng ngón tay lần theo các mạch máu."); L.word("liver", "🫀", "gan"); L.word("blood vessel", "🩸", "mạch máu"); L.word("map", "🗺️", "bản đồ"); });
  function step2() { ph = 1; L.step(2, 3, "Now draw a safe cut. Do not touch any vessel.", "Giờ vạch đường cắt an toàn. Không chạm vào mạch nào."); L.word("safe", "🛡️", "an toàn"); L.fb("Drag from the green dot to the flag."); }
  function step3() { ph = 2; L.step(3, 3, "Why did we make a map first?", "Vì sao phải vẽ bản đồ trước?"); LAB3.ch(L, "Why did we make a map first?", "Vì sao phải vẽ bản đồ trước?", [["To see where the blood vessels are.", true, "Yes! A map of the blood vessels helps doctors."], ["To make the liver bigger.", false, "A map doesn't change the liver 🙂"], ["To paint the liver red.", false, "Think about a safe cut 🙂"]], L.finish); }
  L.dbg = () => ({ ph, starts: V.filter(v => !v.done).map(v => v.s), cutStart: START, cutEnd: END });
};

/* 💡 EDISON – thử sợi dây tóc cho bóng đèn: giấy cháy, chỉ bông than hoá, dây kim loại mảnh, TRE THAN HOÁ (sáng > 1.000 giờ, 1880). Ghi biểu đồ rồi kết luận. */
LABS.edison = function (L) {
  const { x } = L.stage({ title: "Find a good wire for the bulb" }), W = 640, H = 360, T = LAB3;
  const C = [{ n: "burnt paper", pic: "📄", h: 4, c: "#e8d9b0" }, { n: "burnt cotton thread", pic: "🧵", h: 14, c: "#d6c3a0" }, { n: "thin metal wire", pic: "➰", h: 2, c: "#b8bcc4" }, { n: "burnt bamboo", pic: "🎋", h: 1200, c: "#6b8f4a" }];
  let ph = 0, sel = -1, run = null, res = [], glow = 0, broken = false, hours = 0;
  const bulb = { x: 150, y: 130, r: 72 };
  function filament(c, br) { x.strokeStyle = c; x.lineWidth = 3; x.beginPath(); if (br) { x.moveTo(bulb.x - 26, bulb.y + 28); x.lineTo(bulb.x - 26, bulb.y - 10); x.quadraticCurveTo(bulb.x - 16, bulb.y - 26, bulb.x - 4, bulb.y - 12); x.moveTo(bulb.x + 8, bulb.y - 14); x.quadraticCurveTo(bulb.x + 18, bulb.y - 26, bulb.x + 26, bulb.y - 10); x.lineTo(bulb.x + 26, bulb.y + 28); }
    else { x.moveTo(bulb.x - 26, bulb.y + 28); x.lineTo(bulb.x - 26, bulb.y - 10); x.quadraticCurveTo(bulb.x - 14, bulb.y - 28, bulb.x, bulb.y - 12); x.quadraticCurveTo(bulb.x + 14, bulb.y - 28, bulb.x + 26, bulb.y - 10); x.lineTo(bulb.x + 26, bulb.y + 28); } x.stroke(); }
  function draw(t) {
    T.grad(x, 0, 0, W, 360, "#2a2418", "#4a3a24"); x.fillStyle = "#6b4a32"; x.fillRect(0, 262, W, 98); x.fillStyle = "#8a6a46"; x.fillRect(0, 262, W, 7);
    if (glow > 0) { const g = x.createRadialGradient(bulb.x, bulb.y, 10, bulb.x, bulb.y, 150); g.addColorStop(0, "rgba(255,225,130," + (0.75 * glow) + ")"); g.addColorStop(1, "rgba(255,225,130,0)"); x.fillStyle = g; x.fillRect(0, 0, 320, 300); }
    x.fillStyle = "#b8bcc4"; x.fillRect(bulb.x - 22, bulb.y + 60, 44, 30); x.fillStyle = "#8a8f98"; for (let i = 0; i < 3; i++) x.fillRect(bulb.x - 22, bulb.y + 66 + i * 8, 44, 3);
    const gg = x.createRadialGradient(bulb.x - 20, bulb.y - 24, 6, bulb.x, bulb.y, bulb.r); gg.addColorStop(0, "rgba(255,255,255,.55)"); gg.addColorStop(1, "rgba(200,225,245,.25)"); T.disc(x, bulb.x, bulb.y, bulb.r, gg, "rgba(255,255,255,.7)", 3);
    if (sel >= 0) filament(glow > 0.05 ? "#fff4b0" : C[sel].c, broken);
    // pin + dây
    x.fillStyle = "#2f6f8f"; L.rr(x, 30, 214, 70, 40, 6); x.fill(); x.fillStyle = "#c9a227"; x.fillRect(46, 208, 12, 7); T.txt(x, "battery", 65, 252, 12, "#fff"); T.txt(x, "+ −", 65, 232, 16, "#fff");
    x.strokeStyle = "#c7782e"; x.lineWidth = 3; x.beginPath(); x.moveTo(52, 208); x.quadraticCurveTo(52, 160, bulb.x - 12, bulb.y + 70); x.stroke();
    x.fillStyle = "#ffe9a8"; x.font = "bold 22px system-ui"; x.textAlign = "center"; x.fillText(Math.round(hours).toLocaleString("en-US") + " hours", bulb.x, 20);
    // thẻ chọn dây
    C.forEach((c, i) => { const X = 46 + i * 78, done = res[i] != null; x.fillStyle = i === sel ? "#ffd43b" : done ? "#3a5a3a" : "#2c365f"; L.rr(x, X - 33, 296, 66, 56, 8); x.fill(); T.txt(x, c.pic, X, 316, 26, "#000"); T.txt(x, c.n.replace("burnt ", "").replace("thin ", ""), X, 342, 11, i === sel ? "#2a1a00" : "#fff"); });
    // biểu đồ (thang căn bậc hai cho dễ nhìn)
    x.fillStyle = "rgba(255,255,255,.93)"; L.rr(x, 330, 14, 296, 268, 10); x.fill(); T.txt(x, "How long did it shine?", 478, 34, 15, "#13315c");
    C.forEach((c, i) => { const Y = 56 + i * 55, v = res[i]; T.txt(x, c.n, 340, Y + 8, 12, "#13315c", "left"); x.fillStyle = "#e1e6ee"; x.fillRect(340, Y + 18, 270, 16); if (v != null) { const w = Math.max(6, Math.sqrt(v / 1200) * 270); x.fillStyle = v >= 1000 ? "#2f9e44" : "#e8590c"; x.fillRect(340, Y + 18, w, 16); T.txt(x, (v >= 1000 ? "1,200+" : v) + " h", 340 + Math.min(w + 4, 235), Y + 26, 12, "#13315c", "left"); } });
    T.txt(x, "(bars use a short scale)", 478, 270, 11, "#5a6a7a");
    if (run) { const p = Math.min(1, (performance.now() - run.t0) / run.dur); hours = run.h * p; const flick = (run.h < 1000 && p > 0.85) ? (Math.sin(t * 50) > 0 ? 1 : 0.2) : 1; glow = flick; if (p >= 1) { const r = run; run = null; fin(r); } }
  }
  L.loop((t) => draw(t));
  function fin(r) { res[r.i] = r.h; if (r.h < 1000) { broken = true; glow = 0; L.fb("💥 It broke after " + r.h + " hours."); } else { glow = 1; L.fb("🌟 Still shining after 1,200 hours!"); L.word("hour", "⏱️", "giờ"); }
    const all = res.filter(v => v != null).length; if (all === C.length) { ph = 9; setTimeout(step2, 1500); } else L.btns([]); }
  function load() { L.btns([["💡 Switch on", () => { if (sel < 0 || res[sel] != null) return; broken = false; hours = 0; glow = 1; run = { i: sel, h: C[sel].h, t0: performance.now(), dur: 1000 + 3200 * Math.sqrt(C[sel].h / 1200) }; L.btns([]); L.fb("Fast forward…"); }, "ok"]]); }
  LAB3.pred(L, "Edison tests many wires. Which one will shine the longest?", "Edison thử rất nhiều loại dây. Loại nào sẽ sáng lâu nhất?", [["Burnt bamboo.", true, "Let's test all four!"], ["Paper.", false, "Let's test all four!"], ["Metal wire.", false, "Let's test all four!"]], () => { ph = 1; L.step(1, 3, "Tap a wire to put it in the bulb. Then switch on.", "Chạm một loại dây để lắp vào bóng. Rồi bật điện."); L.word("filament", "〰️", "dây tóc"); L.word("bulb", "💡", "bóng đèn"); L.word("battery", "🔋", "pin"); });
  function step2() { ph = 2; sel = -1; L.step(2, 3, "Look at the chart. Tap the longest bar.", "Nhìn biểu đồ. Chạm vào thanh dài nhất."); L.btns([]); L.fb(""); }
  L.pointer({ down(X, Y) { if (ph === 1 && !run) { const i = C.findIndex((c, i) => X > 46 + i * 78 - 36 && X < 46 + i * 78 + 36 && Y > 292 && Y < 356); if (i < 0) return; if (res[i] != null) { L.fb("You tested it. Try another one 🙂"); return; } sel = i; broken = false; glow = 0; hours = 0; L.fb(C[i].pic + " " + C[i].n); load(); return; }
    if (ph === 2) { const i = C.findIndex((c, i) => X > 330 && X < 626 && Y > 56 + i * 55 && Y < 56 + i * 55 + 52); if (i < 0) return; if (C[i].h === 1200) { ph = 9; L.fb("✅ Burnt bamboo shone for more than 1,000 hours!"); L.word("bamboo", "🎋", "tre"); setTimeout(step3, 1200); } else L.fb("That bar is short. Find the longest one 🙂"); } } });
  function step3() { ph = 3; L.step(3, 3, "What does a light bulb do?", "Bóng đèn làm gì?"); LAB3.ch(L, "A light bulb turns electricity into …", "Bóng đèn biến điện năng thành …", [["light", true, "Yes! A light bulb turns electricity into light."], ["water", false, "No water comes out of a bulb 🙂"], ["music", false, "A bulb shines, it doesn't play music 🙂"]], L.finish); }
  L.dbg = () => ({ ph, cards: C.map((c, i) => [46 + i * 78, 324]), bars: C.map((c, i) => [478, 56 + i * 55 + 26]), tested: res.map(v => v != null), run: !!run });
};

/* ⚡ TESLA – nối mạch: kéo dây pin → công tắc → bóng đèn. Mạch hở (còn khe hở / công tắc mở) không sáng; mạch KÍN thì điện chạy thành vòng (hạt điện tử trôi quanh vòng) và đèn sáng.
   Rồi xem cuộn Tesla nhỏ phóng tia (an toàn: "Ask an adult" về ổ điện). */
LABS.tesla = function (L) {
  const { x } = L.stage({ title: "Does the bulb light up?" }), W = 640, H = 360, T = LAB3;
  const N = { A: [90, 150, "+"], B: [90, 235, "−"], C: [250, 70], D: [390, 70], E: [515, 262], F: [565, 262] }, EL = { A: "B", B: "A", C: "D", D: "C", E: "F", F: "E" };
  let ph = 0, wires = [], drag = null, closed = false, mode = "wire", coilT = 0;
  const part = k => ({ A: 0, B: 0, C: 1, D: 1, E: 2, F: 2 })[k], partner = k => { const w = wires.find(w => w[0] === k || w[1] === k); return w ? (w[0] === k ? w[1] : w[0]) : null; };
  const cycle = () => { if (wires.length < 3) return null; const o = ["A"]; let c = "A"; for (let i = 0; i < 8; i++) { c = EL[c]; o.push(c); const p = partner(c); if (!p) return null; if (p === "A") return o; c = p; o.push(c); } return null; };
  const lit = () => closed && !!cycle();
  function nodeAt(X, Y) { return Object.keys(N).find(k => T.near(X, Y, N[k][0], N[k][1], 30)); }
  function draw(t) {
    T.grad(x, 0, 0, W, H, "#16213e", "#0f3460"); x.fillStyle = "rgba(255,255,255,.05)"; for (let i = 0; i < 640; i += 32) x.fillRect(i, 0, 1, H); for (let i = 0; i < 360; i += 32) x.fillRect(0, i, W, 1);
    if (mode === "coil") { coil(t); return; }
    // pin
    x.fillStyle = "#2f6f8f"; L.rr(x, 40, 160, 100, 66, 8); x.fill(); x.fillStyle = "#c9a227"; x.fillRect(52, 152, 22, 10); x.fillRect(52, 226, 22, 10); T.txt(x, "battery", 100, 196, 14, "#fff", "center"); T.txt(x, "+", 63, 177, 20, "#ffd43b"); T.txt(x, "−", 63, 215, 20, "#ffd43b");
    // công tắc
    x.fillStyle = "#5a3f28"; L.rr(x, 230, 70, 180, 22, 6); x.fill(); x.strokeStyle = "#c9a227"; x.lineWidth = 7; x.lineCap = "round"; x.beginPath(); x.moveTo(N.C[0], N.C[1]); if (closed) x.lineTo(N.D[0], N.D[1]); else x.lineTo(N.D[0] - 25, N.D[1] - 50); x.stroke(); T.txt(x, "switch", 320, 118, 14, "#ffe9a8");
    // bóng đèn
    const on = lit(), bx = 540, by = 190; if (on) { const g = x.createRadialGradient(bx, by, 10, bx, by, 110); g.addColorStop(0, "rgba(255,230,140,.9)"); g.addColorStop(1, "rgba(255,230,140,0)"); x.fillStyle = g; x.fillRect(bx - 120, by - 120, 240, 240); }
    x.fillStyle = "#8a8f98"; x.fillRect(bx - 25, 240, 50, 22); T.disc(x, bx, by, 50, on ? "#fff3b0" : "rgba(220,235,245,.35)", "#dfe6ee", 3); x.strokeStyle = on ? "#ff9a1f" : "#9aa3ad"; x.lineWidth = 3; x.beginPath(); x.moveTo(bx - 14, 240); x.lineTo(bx - 14, by); x.lineTo(bx + 14, by); x.lineTo(bx + 14, 240); x.stroke();
    // dây
    x.lineCap = "round"; wires.forEach(([a, b]) => { x.strokeStyle = "#c7782e"; x.lineWidth = 7; x.beginPath(); x.moveTo(N[a][0], N[a][1]); x.lineTo(N[b][0], N[b][1]); x.stroke(); x.strokeStyle = "#f0a860"; x.lineWidth = 2.5; x.stroke(); });
    if (drag) { x.strokeStyle = "#ffd43b"; x.lineWidth = 4; x.setLineDash([6, 6]); x.beginPath(); x.moveTo(N[drag.k][0], N[drag.k][1]); x.lineTo(drag.x, drag.y); x.stroke(); x.setLineDash([]); }
    Object.keys(N).forEach(k => { const used = partner(k); T.disc(x, N[k][0], N[k][1], 12, used ? "#51cf66" : "#ffd43b", "#fff", 3); });
    // điện tử chạy vòng
    const cy = lit() && cycle(); if (cy) { const P = cy.map(k => N[k]), segs = []; let tot = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], d = Math.hypot(b[0] - a[0], b[1] - a[1]); segs.push([a, b, d]); tot += d; }
      for (let i = 0; i < 24; i++) { let s = ((t * 110 + i * tot / 24) % tot); for (const [a, b, d] of segs) { if (s <= d) { T.disc(x, a[0] + (b[0] - a[0]) * s / d, a[1] + (b[1] - a[1]) * s / d, 4.5, "#7fd8ff"); break; } s -= d; } } }
    if (ph >= 1 && !on && wires.length === 3) T.txt(x, "gap in the circuit!", 320, 36, 18, "#ff8787"); }
  function coil(t) {
    const cx = 320; x.fillStyle = "#3a2a18"; x.fillRect(cx - 70, 300, 140, 30); const g = x.createLinearGradient(cx - 30, 0, cx + 30, 0); g.addColorStop(0, "#8a4a1c"); g.addColorStop(0.5, "#d9893a"); g.addColorStop(1, "#8a4a1c"); x.fillStyle = g; x.fillRect(cx - 28, 130, 56, 170);
    x.strokeStyle = "rgba(60,25,5,.5)"; x.lineWidth = 2; for (let y = 134; y < 300; y += 7) { x.beginPath(); x.moveTo(cx - 28, y); x.lineTo(cx + 28, y); x.stroke(); }
    x.strokeStyle = "#c9ced6"; x.lineWidth = 16; x.beginPath(); x.ellipse(cx, 112, 62, 18, 0, 0, 7); x.stroke();
    if (coilT > 0) for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283 + Math.sin(t * 3) * 0.6, ex = cx + Math.cos(a) * (140 + (k % 2) * 60), ey = 112 + Math.sin(a) * 90 - 30; x.strokeStyle = k % 2 ? "#b8a4ff" : "#d9f0ff"; x.lineWidth = 2.5; x.beginPath(); let px = cx + Math.cos(a) * 62, py = 112 + Math.sin(a) * 18; x.moveTo(px, py); for (let s = 1; s <= 7; s++) { const f = s / 7; px = cx + Math.cos(a) * 62 + (ex - cx - Math.cos(a) * 62) * f + (Math.random() - 0.5) * 22 * (s < 7); py = 112 + Math.sin(a) * 18 + (ey - 112 - Math.sin(a) * 18) * f + (Math.random() - 0.5) * 22 * (s < 7); x.lineTo(px, py); } x.stroke(); }
    T.txt(x, "Mini Tesla coil", cx, 340, 15, "#ffe9a8"); }
  L.loop((t) => { draw(t); if (mode === "coil" && coilT > 0) coilT -= 0; });
  L.step(1, 4, "Drag from one yellow dot to another to connect a wire.", "Kéo từ chấm vàng này sang chấm vàng khác để nối dây."); L.word("battery", "🔋", "pin"); L.word("wire", "🧶", "dây điện"); L.word("switch", "🔘", "công tắc"); L.word("circuit", "⭕", "mạch điện");
  L.pointer({ down(X, Y) { if (ph === 0 || ph === 1 && false) { const k = nodeAt(X, Y); if (k && !partner(k)) drag = { k, x: X, y: Y }; else if (k) L.fb("This dot has a wire already 🙂"); return; }
    if ((ph === 1 || ph === 2) && T.near(X, Y, 320, 70, 90)) { closed = !closed; if (ph === 1 && closed) { ph = 9; L.fb("✅ The bulb is ON! Electricity goes round and round."); L.word("flow", "🌊", "chảy"); setTimeout(openIt, 1800); } else if (ph === 2 && !closed) { ph = 9; L.fb("💡 The light went out."); setTimeout(why, 1000); } } },
    move(X, Y, held) { if (drag && held) { drag.x = X; drag.y = Y; } },
    up(X, Y) { if (!drag) return; const a = drag.k, b = nodeAt(X, Y); drag = null; if (!b || b === a) return; if (partner(b)) { L.fb("This dot has a wire already 🙂"); return; } if (part(a) === part(b)) { L.fb("Those two dots are the same part. Connect different parts 🙂"); return; }
      wires.push([a, b]); L.fb("🔌 Wire " + wires.length + "/3"); if (wires.length === 3) { if (!cycle()) { wires.pop(); L.fb("Hmm, that makes two loops. Try another wire 🙂"); return; } ph = 1; L.fb("All wires are connected. Is the bulb on? No!"); setTimeout(() => L.step(2, 4, "The bulb is off. Tap the switch to close it.", "Đèn chưa sáng. Chạm công tắc để đóng lại."), 1200); } } });
  LAB3.pred(L, "A battery, a switch and a bulb. If there is a gap, will the bulb light up?", "Pin, công tắc và bóng đèn. Nếu mạch còn khe hở, đèn có sáng không?", [["No, it will not.", true, "Let's connect it and see!"], ["Yes, it will.", false, "Let's connect it and see!"]], () => { L.step(1, 4, "Drag from one yellow dot to another to connect a wire.", "Kéo từ chấm vàng này sang chấm vàng khác để nối dây."); });
  function openIt() { ph = 2; L.step(3, 4, "Now tap the switch again to open it.", "Giờ chạm công tắc lần nữa để mở ra."); }
  function why() { LAB3.ch(L, "The light went out. Why?", "Đèn tắt rồi. Vì sao?", [["Electricity can't go all the way round.", true, "Yes! A gap stops the electricity."], ["The battery ran away.", false, "The battery is still there 🙂"], ["The bulb is shy.", false, "Look at the switch 🙂"]], coilStep); }
  function coilStep() { ph = 3; mode = "coil"; coilT = 0; L.btns([]); L.step(4, 4, "Watch the mini Tesla coil. Ask an adult before you touch electricity!", "Xem cuộn Tesla nhỏ. Hãy hỏi người lớn trước khi chạm vào điện!"); L.word("spark", "⚡", "tia lửa");
    L.btns([["⚡ Turn on the coil", () => { coilT = 1; L.btns([]); setTimeout(() => { coilT = 0; safe(); }, 3000); }, "ok"]]); }
  function safe() { LAB3.ch(L, "Sockets and wires can hurt you. Who can you ask?", "Ổ điện và dây điện có thể làm bạn đau. Bạn có thể hỏi ai?", [["Ask an adult.", true, "Yes! Always ask an adult about electricity."], ["Touch it and see.", false, "Never touch sockets! Ask an adult 🙂"], ["Ask my toy.", false, "A grown-up can help you 🙂"]],
      () => LAB3.ch(L, "A bulb lights up when electricity flows in a closed …", "Bóng đèn sáng khi điện chạy trong một … kín.", [["circuit", true, "Yes! Electricity flows in a closed circuit."], ["box", false, "Think about the loop of wires 🙂"], ["bottle", false, "Think about the loop of wires 🙂"]], L.finish)); }
  L.dbg = () => ({ ph, nodes: N, wires: wires.length, switchAt: [320, 70] });
};

/* 🌬️ CARRIER – xưởng in nóng ẩm: giấy cong, mực nhoè. Máy lạnh: chất lỏng LẠNH trong ống đồng hút nhiệt, quạt thổi không khí phòng qua dàn lạnh (hơi nước đọng thành giọt),
   nhiệt ra ngoài trời; nhiệt kế + ẩm kế hạ, giấy phẳng lại. Cần ĐỦ cả quạt lẫn chất lỏng lạnh. */
LABS.carrier = function (L) {
  const { x } = L.stage({ title: "Save energy with the air conditioner" }), W = 640, H = 360, T = LAB3;
  let ph = 0, fan = 0, pump = 0, cool = 0, parts = [], drops = [], tray = 0, spinA = 0, tapped = 0;
  for (let i = 0; i < 26; i++) parts.push({ x: T.rnd(i + 1) * 250, y: 205 + T.rnd(i + 40) * 55, v: 40 + T.rnd(i + 70) * 30 });
  const temp = () => 34 - 10 * cool, hum = () => 90 - 40 * cool;
  function paper(X, Y, curl) { x.save(); x.translate(X, Y); x.fillStyle = "#fffdf5"; x.strokeStyle = "#cfc8b0"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(30, -curl * 22, 60, curl * 22, 90, -curl * 10); x.lineTo(90, 36 - curl * 10); x.bezierCurveTo(60, 36 + curl * 22, 30, 36 - curl * 22, 0, 36); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = "#2a3a6a"; for (let i = 0; i < 3; i++) { x.globalAlpha = 0.9; x.fillRect(10, 8 + i * 9, 55 - i * 6, 3 + curl * 2.5); } x.globalAlpha = 1; if (curl > 0.5) { x.fillStyle = "rgba(42,58,106,.18)"; x.beginPath(); x.ellipse(40, 18, 38, 14, 0, 0, 7); x.fill(); } x.restore(); }
  function gauge(X, Y, label, val, max, col) { x.fillStyle = "#fff"; L.rr(x, X - 24, Y - 36, 48, 84, 10); x.fill(); x.strokeStyle = "#8a93a3"; x.lineWidth = 2; x.stroke(); x.fillStyle = "#e1e6ee"; x.fillRect(X - 5, Y - 26, 10, 54); x.fillStyle = col; const h = 54 * Math.max(0, Math.min(1, val / max)); x.fillRect(X - 5, Y + 28 - h, 10, h); T.disc(x, X, Y + 34, 8, col); T.txt(x, label, X, Y + 58, 12, "#fff"); }
  function draw(t, dt) {
    const hot = 1 - cool; T.grad(x, 0, 0, 420, 360, "rgb(" + (255 - 40 * cool | 0) + "," + (225 + 15 * cool | 0) + "," + (200 + 55 * cool | 0) + ")", "rgb(" + (250 - 30 * cool | 0) + "," + (235 + 10 * cool | 0) + "," + (225 + 25 * cool | 0) + ")"); T.grad(x, 420, 0, 220, 360, "#9fd3f0", "#d8efc8"); x.fillStyle = "#6b6f78"; x.fillRect(416, 0, 10, 360); x.fillStyle = "#8a6a46"; x.fillRect(0, 290, 420, 70);
    // bàn in + giấy
    x.fillStyle = "#5a3f28"; x.fillRect(20, 262, 150, 10); x.fillRect(30, 272, 8, 24); x.fillRect(152, 272, 8, 24); paper(40, 232, 0.2 + hot * 1.0); paper(70, 214, 0.1 + hot * 1.2); T.txt(x, "🖨️", 150, 244, 32, "#000");
    // thiết bị trong nhà
    x.fillStyle = "#eef2f6"; L.rr(x, 190, 40, 214, 130, 14); x.fill(); x.strokeStyle = "#9aa3ad"; x.lineWidth = 3; x.stroke(); T.txt(x, "air conditioner", 297, 56, 13, "#5a6a7a");
    x.strokeStyle = "#b8671f"; x.lineWidth = 6; x.lineJoin = "round"; x.beginPath(); for (let i = 0; i < 8; i++) { const X = 238 + i * 16; x.lineTo(X, i % 2 ? 70 : 150); x.lineTo(X + 8, i % 2 ? 70 : 150); } x.stroke(); if (pump) { x.strokeStyle = "rgba(90,170,255,.8)"; x.lineWidth = 3; x.stroke(); }
    T.txt(x, "cold pipe", 300, 162, 11, "#13315c");
    // quạt trong
    const fx = 205, fy = 110; x.save(); x.translate(fx, fy); x.rotate(spinA); x.fillStyle = "#7a8594"; for (let i = 0; i < 3; i++) { x.rotate(2.094); x.beginPath(); x.ellipse(11, 0, 11, 4, 0, 0, 7); x.fill(); } x.restore();
    // khay hứng nước
    x.fillStyle = "#c8d0da"; x.fillRect(236, 164, 140, 6); x.fillStyle = "#7fc8f0"; x.fillRect(240, 164 - tray * 6, 130, tray * 6);
    // đường ống nối ra ngoài
    x.strokeStyle = "#b8671f"; x.lineWidth = 7; [[78, 440], [140, 440]].forEach(([y, X]) => { x.beginPath(); x.moveTo(396, y); x.lineTo(540, y); x.stroke(); });
    if (pump) for (let i = 0; i < 9; i++) { const s = ((t * 0.5 + i / 9) % 1); T.disc(x, 540 - s * 144, 78, 4, "#5aaaff"); T.disc(x, 396 + s * 144, 140, 4, "#ff6b4a"); }
    // ngoài trời
    x.fillStyle = "#e9ecef"; L.rr(x, 500, 170, 120, 110, 10); x.fill(); x.strokeStyle = "#9aa3ad"; x.lineWidth = 3; x.stroke(); T.disc(x, 560, 225, 40, "#2c3340"); x.save(); x.translate(560, 225); x.rotate(spinA * (pump ? 1.4 : 0)); x.fillStyle = "#cfd4dc"; for (let i = 0; i < 4; i++) { x.rotate(1.571); x.beginPath(); x.ellipse(18, 0, 18, 6, 0, 0, 7); x.fill(); } x.restore(); T.txt(x, "outside", 560, 292, 13, "#13315c");
    if (pump && fan) for (let i = 0; i < 6; i++) { const s = ((t * 0.4 + i / 6) % 1); x.globalAlpha = 1 - s; x.strokeStyle = "#ff6b4a"; x.lineWidth = 3; const Y = 160 - s * 70; x.beginPath(); x.moveTo(510 + i * 18, Y); x.quadraticCurveTo(516 + i * 18, Y - 8, 510 + i * 18, Y - 16); x.stroke(); x.globalAlpha = 1; }
    // hạt không khí
    parts.forEach(p => { if (fan) { p.x += p.v * dt * (0.6 + 0.8 * fan); if (p.x > 300 && p.x < 330 && pump && T.rnd(p.v) > 0.7 && drops.length < 20) drops.push({ x: 238 + T.rnd(p.v * 9) * 120, y: 150, v: 0 }); if (p.x > 400) { p.x = -10; p.y = 205 + Math.random() * 55; } }
      const k = pump && fan ? Math.max(0, Math.min(1, (p.x - 190) / 110)) : 0; const r = 255 - 150 * k | 0, b = 90 + 150 * k | 0; T.disc(x, p.x + 0, p.y - (p.x > 190 && pump && fan ? 20 : 0), 4.5, "rgb(" + r + ",110," + b + ")"); });
    drops.forEach(d => { d.v += 160 * dt; d.y += d.v * dt; T.disc(x, d.x, d.y, 3.5, "#7fc8f0"); }); drops = drops.filter(d => { if (d.y > 164) { tray = Math.min(2.5, tray + 0.12); return false; } return true; });
    gauge(52, 64, "", temp(), 40, "#e03131"); gauge(122, 64, "", hum(), 100, "#1c7ed6"); x.font = "bold 12px system-ui"; x.textAlign = "center"; x.fillStyle = "#13315c"; x.fillText(temp().toFixed(0) + " °C", 52, 140); x.fillText(hum().toFixed(0) + " %", 122, 140); x.fillStyle = "#5a6a7a"; x.font = "11px system-ui"; x.fillText("thermometer", 52, 156); x.fillText("humidity", 122, 156);
    if (fan) spinA += dt * 14 * fan; if (fan && pump) cool = Math.min(1, cool + dt / 5); }
  const ck = LAB3.clock(); L.loop((t) => draw(t, ck()));
  L.step(1, 4, "Look: it is hot and wet. The paper is curly and the ink is blurry.", "Nhìn: nóng và ẩm. Giấy cong, mực nhoè."); L.word("thermometer", "🌡️", "nhiệt kế"); L.word("humid", "💧", "ẩm");
  setTimeout(() => L.alive() && LAB3.pred(L, "We turn on the air conditioner. What will the thermometer show?", "Bật máy lạnh lên. Nhiệt kế sẽ chỉ gì?", [["The number goes down.", true, "Let's turn it on!"], ["The number goes up.", false, "Let's turn it on and see!"], ["It stays the same.", false, "Let's turn it on and see!"]], () => { ph = 1; step2(); }), 3200);
  function step2() { L.step(2, 4, "Turn on the fan and the cold liquid.", "Bật quạt và chất lỏng lạnh."); L.word("fan", "🌀", "quạt"); L.word("pipe", "🔧", "ống");
    const upd = () => { L.btns([[fan ? "🌀 Fan: ON" : "🌀 Turn on the fan", () => { fan = 1; L.fb(pump ? "" : "Warm air only. Now add the cold liquid!"); upd(); chk(); }, fan ? "alt" : "ok"], [pump ? "💧 Cold liquid: ON" : "💧 Pump cold liquid", () => { pump = 1; L.fb(fan ? "" : "Cold pipe, but no air moves. Turn on the fan!"); upd(); chk(); }, pump ? "alt" : "ok"]]); }; upd();
    const chk = () => { if (fan && pump && ph === 1) { ph = 2; L.fb("❄️ The room is getting cool…"); const w = setInterval(() => { if (!L.alive()) return clearInterval(w); if (cool >= 1) { clearInterval(w); L.word("drop", "💧", "giọt nước"); L.fb("✅ 24 °C. The paper is flat again!"); setTimeout(step3, 1500); } }, 300); } }; }
  function step3() { ph = 3; L.btns([]); L.step(3, 4, "Where does the heat go? Tap the heat.", "Hơi nóng đi đâu? Chạm vào chỗ có hơi nóng."); L.word("heat", "🔥", "nhiệt"); }
  L.pointer({ down(X, Y) { if (ph === 3) { if (X > 440 && Y > 90) { ph = 9; L.fb("✅ The red heat goes outside!"); setTimeout(step4, 1000); } else L.fb("Look at the red waves. They are outside 🙂"); } } });
  function step4() { L.step(4, 4, "An air conditioner moves heat … ?", "Máy lạnh chuyển nhiệt … ?"); LAB3.ch(L, "An air conditioner moves heat …", "Máy lạnh chuyển nhiệt …", [["outside", true, "Yes! An air conditioner moves heat outside."], ["into the paper", false, "The paper is flat now. The heat went out 🙂"], ["into the ice", false, "Look at the red waves 🙂"]], L.finish); }
  L.dbg = () => ({ ph, fan, pump, cool, heat: [560, 130] });
};

/* 📡 MARCONI – gõ SOS bằng mã Morse (… --- …: chạm ngắn = chấm, giữ lâu = gạch). Sóng radio toả vòng tròn; ăng-ten thấp không tới tàu, nâng ăng-ten cao thì tới và tàu trả lời. */
LABS.marconi = function (L) {
  const { x } = L.stage({ title: "Answer a ship in danger" }), W = 640, H = 360, T = LAB3, SHIP = { x: 540, y: 262 }, BASE = { x: 90, y: 262 };
  let ph = 0, seq = [], down = 0, waves = [], ah = 70, dragA = false, answered = false, boatX = 640, flash = 0;
  const range = () => 40 + 3.1 * ah, SOS = ["•", "•", "•", "−", "−", "−", "•", "•", "•"];
  function emit() { waves.push({ t0: performance.now(), R: range() }); }
  function draw(t) {
    T.grad(x, 0, 0, W, 250, "#243b6b", "#8fb8e8"); T.grad(x, 0, 250, W, 110, "#2f6fa8", "#173f6b"); for (let i = 0; i < 14; i++) { x.strokeStyle = "rgba(255,255,255,.2)"; x.lineWidth = 2; x.beginPath(); const X = (i * 53 + t * 20) % 700 - 30, Y = 280 + (i % 4) * 18; x.moveTo(X, Y); x.quadraticCurveTo(X + 10, Y - 5, X + 20, Y); x.stroke(); }
    x.fillStyle = "#7a6a4a"; x.beginPath(); x.moveTo(0, 262); x.lineTo(150, 262); x.lineTo(120, 360); x.lineTo(0, 360); x.fill(); x.fillStyle = "#c9a36a"; x.fillRect(40, 238, 50, 30); x.fillStyle = "#8a5a3a"; x.beginPath(); x.moveTo(34, 238); x.lineTo(65, 218); x.lineTo(96, 238); x.fill();
    x.strokeStyle = "#e8e2d0"; x.lineWidth = 5; x.beginPath(); x.moveTo(BASE.x, 230); x.lineTo(BASE.x, 262 - ah - 0); x.stroke(); T.disc(x, BASE.x, 262 - ah, 8, ph >= 3 ? "#ffd43b" : "#fff", "#c9a227", 3); if (ph === 3) T.txt(x, "↕ drag", BASE.x + 42, 262 - ah, 13, "#ffe9a8");
    // tàu
    x.save(); x.translate(SHIP.x, SHIP.y); x.rotate(Math.sin(t * 1.5) * 0.06 + (answered ? 0 : 0.12)); x.fillStyle = "#b22222"; x.beginPath(); x.moveTo(-50, -4); x.lineTo(50, -4); x.lineTo(34, 24); x.lineTo(-38, 24); x.fill(); x.fillStyle = "#fff"; x.fillRect(-26, -26, 40, 22); x.fillStyle = "#3a4a6a"; x.fillRect(-18, -20, 8, 8); x.fillRect(-4, -20, 8, 8); x.strokeStyle = "#fff"; x.lineWidth = 3; x.beginPath(); x.moveTo(24, -4); x.lineTo(24, -40); x.stroke(); x.restore();
    if (flash > 0 || (ph === 0 && Math.sin(t * 6) > 0.3)) T.disc(x, SHIP.x + 24, SHIP.y - 44, 7, "#ffe27a");
    if (boatX < 640) { boatX -= 0; x.fillStyle = "#e8590c"; x.beginPath(); x.moveTo(boatX - 30, 276); x.lineTo(boatX + 30, 276); x.lineTo(boatX + 20, 292); x.lineTo(boatX - 22, 292); x.fill(); T.txt(x, "🛟", boatX, 270, 22, "#000"); }
    // sóng
    const now = performance.now(); waves = waves.filter(w => (now - w.t0) / 1000 < 3.2); waves.forEach(w => { const s = (now - w.t0) / 1000, r = Math.min(w.R, s * 190), a = Math.max(0, 1 - (s * 190) / (w.R + 60)); x.strokeStyle = "rgba(255,226,122," + a + ")"; x.lineWidth = 3; x.beginPath(); x.arc(BASE.x, 262 - ah, r, -1.1, 0.3); x.stroke(); x.beginPath(); x.arc(BASE.x, 262 - ah, r * 0.8, -1.1, 0.3); x.stroke();
      if (!w.hit && r >= Math.hypot(SHIP.x - BASE.x, SHIP.y - 262 + ah) - 8 && w.R >= Math.hypot(SHIP.x - BASE.x, SHIP.y - 262 + ah)) { w.hit = true; got(); } });
    // bàn phím Morse
    x.fillStyle = "#3a2a18"; L.rr(x, 230, 300, 180, 50, 8); x.fill(); T.disc(x, 320, 322, 22, down ? "#c92a2a" : "#e8590c", "#fff", 3); T.txt(x, "KEY", 320, 322, 14, "#fff");
    if (ph === 0 || ph === 1) { x.fillStyle = "rgba(0,0,0,.45)"; L.rr(x, 160, 14, 320, 44, 8); x.fill(); SOS.forEach((s, i) => T.txt(x, seq[i] || s, 196 + i * 31, 36, 26, seq[i] ? (seq[i] === s ? "#51cf66" : "#ff8787") : "rgba(255,255,255,.35)")); } }
  L.loop((t) => draw(t));
  L.step(1, 4, "The ship needs help! Send SOS: · · ·  − − −  · · ·", "Tàu cần giúp! Gửi SOS: ba chấm, ba gạch, ba chấm."); L.word("Morse code", "📟", "mã Morse"); L.word("signal", "📶", "tín hiệu"); L.word("SOS", "🆘", "cầu cứu");
  L.fb("Tap the key quickly = dot (·). Press and hold = dash (−).");
  function got() { if (ah >= 120 && !answered) { answered = true; flash = 1; ph = 9; L.fb("✅ The ship answers: “We hear you!”"); setTimeout(() => { boatX = 600; const mv = () => { if (!L.alive()) return; boatX -= 1.6; if (boatX > 560) requestAnimationFrame(mv); else { L.fb("🛟 The rescue boat is coming!"); } }; mv(); L.word("rescue", "🛟", "cứu hộ"); setTimeout(step4, 3200); }, 800); } }
  L.pointer({ down(X, Y) { if (ph === 0 && T.near(X, Y, 320, 322, 50)) { down = performance.now(); }
      else if (ph === 3 && X < 200 && Y > 40 && Y < 250) dragA = true; },
    move(X, Y, held) { if (dragA && held) { ah = Math.max(60, Math.min(190, 262 - Y)); } },
    up(X, Y) { dragA = false; if (ph === 0 && down) { const d = performance.now() - down; down = 0; seq.push(d < 330 ? "•" : "−"); const i = seq.length - 1; if (seq[i] !== SOS[i]) { L.fb("Hmm, try again 🙂 · · ·  − − −  · · ·"); seq = []; return; } if (seq.length === 9) { ph = 1; L.fb("✅ SOS sent!"); emit(); setTimeout(() => LAB3.pred(L, "The radio waves go out. Will the ship hear us?", "Sóng radio lan ra. Tàu có nghe thấy không?", [["No, the antenna is too low.", true, "Let's watch the waves…"], ["Yes, the ship will hear us.", false, "Let's watch the waves…"]], step2), 800); } }
      else if (ph === 3 && ah >= 120 && !answered) { ph = 3; L.btns([["📡 Send SOS again", () => { L.btns([]); emit(); }, "ok"]]); } } });
  function step2() { ph = 2; L.step(2, 4, "The waves stop. The ship cannot hear us.", "Sóng dừng lại. Tàu không nghe được."); L.fb("No answer…"); L.word("wave", "🌊", "sóng"); L.word("antenna", "📡", "ăng-ten"); setTimeout(step3, 2200); }
  function step3() { ph = 3; L.step(3, 4, "Drag the antenna up. A tall antenna sends waves far.", "Kéo ăng-ten lên cao. Ăng-ten cao gửi sóng đi xa."); L.fb("Drag the antenna up, then send SOS again."); }
  function step4() { L.step(4, 4, "Radio waves carry messages … ?", "Sóng radio mang tin nhắn …?"); LAB3.ch(L, "Radio waves carry messages …", "Sóng radio mang tin nhắn …", [["without wires", true, "Yes! Radio waves carry messages without wires."], ["with a string", false, "There was no string between the shore and the ship 🙂"], ["with a bird", false, "The waves flew through the air 🙂"]], L.finish); }
  L.dbg = () => ({ ph, key: [320, 322], mast: [BASE.x, 262 - ah], ah });
};

/* 📺 BAIRD – đĩa Nipkow: đĩa xoay có các lỗ xếp xoắn ốc; mỗi lỗ quét 1 DÒNG của khuôn mặt (Stooky Bill, hình nộm của Baird), màn hình ghép các dòng thành ảnh.
   Tăng số dòng 8 → 16 → 30 (TV đầu tiên của Baird có 30 dòng, 1925–26) thì ảnh rõ dần. */
LABS.baird = function (L) {
  const { x } = L.stage({ title: "How the first TV worked" }), W = 640, H = 360, T = LAB3, COLS = 20, FW = 90, FH = 100;
  const src = document.createElement("canvas"); src.width = FW; src.height = FH; { const s = src.getContext("2d"); s.fillStyle = "#14141c"; s.fillRect(0, 0, FW, FH); s.fillStyle = "#2a2a36"; s.beginPath(); s.ellipse(45, 40, 36, 34, 0, 0, 7); s.fill();
    s.fillStyle = "#f0c8a0"; s.beginPath(); s.ellipse(45, 54, 29, 38, 0, 0, 7); s.fill(); s.fillStyle = "#2a2a36"; s.beginPath(); s.ellipse(45, 22, 31, 13, 0, 0, 7); s.fill();
    s.fillStyle = "#fff"; [[34, 48], [56, 48]].forEach(([a, b]) => { s.beginPath(); s.ellipse(a, b, 6, 4, 0, 0, 7); s.fill(); }); s.fillStyle = "#101018"; [[34, 48], [56, 48]].forEach(([a, b]) => { s.beginPath(); s.arc(a, b, 2.5, 0, 7); s.fill(); });
    s.strokeStyle = "#b8845a"; s.lineWidth = 2.5; s.beginPath(); s.moveTo(45, 52); s.lineTo(42, 64); s.lineTo(47, 65); s.stroke(); s.fillStyle = "#c2453a"; s.beginPath(); s.ellipse(45, 78, 11, 4.5, 0, 0, 7); s.fill(); s.fillStyle = "#1a1a24"; s.fillRect(0, 88, FW, 12); }
  const data = src.getContext("2d").getImageData(0, 0, FW, FH).data;
  const lum = N => Array.from({ length: N }, (_, j) => { const y0 = Math.floor(j * FH / N), y1 = Math.max(y0 + 1, Math.floor((j + 1) * FH / N)); return Array.from({ length: COLS }, (_, c) => { const x0 = Math.floor(c * FW / COLS), x1 = Math.floor((c + 1) * FW / COLS); let s = 0, n = 0;
    for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) { const i = (yy * FW + xx) * 4; s += (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255; n++; } return s / n; }); });
  let N = 8, rows = lum(8), lit = Array(8).fill(0), spin = false, phi = 0, ph = 0, tried = {};
  const DC = { x: 155, y: 205, R: 130 };
  function draw(t, dt) {
    T.grad(x, 0, 0, W, H, "#1b1f2e", "#2b3045"); if (spin) phi += dt * 3.2;
    // khuôn mặt sau đĩa (hiện qua các lỗ)
    x.drawImage(src, DC.x - FW / 2, DC.y - DC.R + 5, FW, FH);
    x.beginPath(); x.arc(DC.x, DC.y, DC.R, 0, 7); const hr = Math.max(2.4, 62 / N), pos = [];
    for (let i = 0; i < N; i++) { const a = i * 6.283 / N - phi, r = DC.R - 6 - i * (FH - 4) / N - hr; pos.push([DC.x + Math.sin(a) * r, DC.y - Math.cos(a) * r, a, i]); x.moveTo(DC.x + Math.sin(a) * r + hr, DC.y - Math.cos(a) * r); x.arc(DC.x + Math.sin(a) * r, DC.y - Math.cos(a) * r, hr, 0, 7, true); }
    x.fillStyle = "#6a707e"; x.fill("evenodd"); x.strokeStyle = "#c9ced6"; x.lineWidth = 3; x.beginPath(); x.arc(DC.x, DC.y, DC.R, 0, 7); x.stroke(); T.disc(x, DC.x, DC.y, 8, "#c9a227");
    if (spin) pos.forEach(([X, Y, a, i]) => { const w = Math.abs(((a % 6.283) + 6.283) % 6.283 - 0); if (w < 0.25 || w > 6.283 - 0.25) lit[i] = 1; });    pos.forEach(([X, Y, a, i]) => { const w = ((a % 6.283) + 6.283) % 6.283; if (spin && (w < 0.2 || w > 6.083)) { x.strokeStyle = "#ffd43b"; x.lineWidth = 2; x.beginPath(); x.moveTo(DC.x - 50, Y); x.lineTo(DC.x + 50, Y); x.stroke(); } });
    T.txt(x, "disc", DC.x, 350, 14, "#ffe9a8"); T.txt(x, "Stooky Bill", DC.x, 22, 13, "#ffe9a8");
    // màn hình
    x.fillStyle = "#3a2a1a"; L.rr(x, 330, 30, 290, 310, 14); x.fill(); x.fillStyle = "#050505"; x.fillRect(350, 50, 250, 270); const ch = 266 / N, cw = 240 / COLS;
    rows.forEach((row, j) => { if (!lit[j]) return; row.forEach((b, c) => { x.fillStyle = "rgb(" + (255 * Math.min(1, b * 1.15) | 0) + "," + (120 * b | 0) + "," + (50 * b | 0) + ")"; x.fillRect(355 + c * cw, 52 + j * ch, cw + 0.5, ch + 0.5); }); });
    T.txt(x, N + " lines", 475, 336, 15, "#ffe9a8"); }
  const ck = LAB3.clock(); L.loop((t) => draw(t, ck()));
  function reset(n) { N = n; rows = lum(n); lit = Array(n).fill(0); }
  L.step(1, 4, "Spin the disc. Each hole scans one line.", "Quay đĩa. Mỗi lỗ quét một dòng."); L.word("disc", "💿", "cái đĩa"); L.word("hole", "🕳️", "cái lỗ"); L.word("line", "➖", "dòng"); L.word("scan", "🔍", "quét");
  L.btns([["🌀 Spin the disc", () => { spin = true; L.btns([]); L.fb("The picture grows, line by line…"); const w = setInterval(() => { if (!L.alive()) return clearInterval(w); if (lit.every(v => v)) { clearInterval(w); L.fb("✅ 8 lines. The picture is blurry."); setTimeout(pred, 1200); } }, 300); }, "ok"]]);
  function pred() { LAB3.pred(L, "What will happen if the disc has more holes?", "Nếu đĩa có nhiều lỗ hơn thì sao?", [["The picture will be clearer.", true, "Let's try 16 and 30 lines!"], ["The picture will be the same.", false, "Let's try and see!"], ["The picture will go away.", false, "Let's try and see!"]], step2); }
  function step2() { ph = 2; L.step(2, 4, "Try 16 lines. Then try 30 lines.", "Thử 16 dòng. Rồi thử 30 dòng."); opts(); }
  function opts() { L.btns([[tried[16] ? "✔ 16 lines" : "16 lines", () => { tried[16] = 1; reset(16); L.fb("16 lines: better!"); opts(); chk(); }, tried[16] ? "alt" : "ok"], [tried[30] ? "✔ 30 lines" : "30 lines", () => { tried[30] = 1; reset(30); L.fb("30 lines: now it is a face!"); opts(); chk(); }, tried[30] ? "alt" : "ok"], ["8 lines", () => { reset(8); L.fb("8 lines: blurry."); }, "alt"]]); }
  function chk() { if (tried[16] && tried[30] && ph === 2) { ph = 3; setTimeout(() => { L.btns([]); L.step(3, 4, "Compare the pictures.", "So sánh các hình."); LAB3.ch(L, "Which picture is the clearest?", "Hình nào rõ nhất?", [["30 lines", true, "Yes! More lines, a clearer picture."], ["8 lines", false, "Look again: 8 lines is blurry 🙂"], ["16 lines", false, "16 is better than 8, but 30 is clearer 🙂"]], step4); }, 2200); } }
  function step4() { L.word("screen", "📺", "màn hình"); L.step(4, 4, "A TV picture is made of many tiny … ?", "Hình trên ti vi được tạo từ nhiều … nhỏ?"); LAB3.ch(L, "A TV picture is made of many tiny …", "Hình trên ti vi được tạo từ nhiều … nhỏ", [["lines", true, "Yes! A TV picture is made of many tiny lines."], ["trees", false, "Look at the screen: lines 🙂"], ["fish", false, "Look at the screen: lines 🙂"]], L.finish); }
  L.dbg = () => ({ ph, N, lit: lit.every(v => v) });
};

/* 🚗 BENZ – động cơ 4 kỳ (hút – nén – nổ – xả): người chơi mở van, đóng van, đánh tia lửa ĐÚNG LÚC để piston và bánh đà chạy; rồi chuyến đi 1888 của Bertha Benz
   (Mannheim → Pforzheim, ~106 km): hết nhiên liệu, mua "ligroin" ở hiệu thuốc (Wiesloch) – trạm xăng đầu tiên – rồi đi tiếp. */
LABS.benz = function (L) {
  const { x } = L.stage({ title: "How the engine works" }), W = 640, H = 360, T = LAB3, CX = 155, CY = 300, RC = 52, RL = 168;
  let mode = "engine", ph = 0, s = 0, u = 0, running = false, need = null, spark = 0, spin = 0, valves = { i: 0, e: 0 }, cars = { x: 60, fuel: 1 }, smoke = [], parts = Array.from({ length: 34 }, (_, i) => [T.rnd(i + 3), T.rnd(i + 9)]), cycles = 0, drive = 0;
  const STR = ["Intake", "Compression", "Power", "Exhaust"];
  const theta = () => (s + u) * Math.PI;
  function engine(t, dt) {
    T.grad(x, 0, 0, W, H, "#2a2f3a", "#3a4150"); const th = theta(), pinX = CX + RC * Math.sin(th), pinY = CY - RC * Math.cos(th), py = pinY - Math.sqrt(RL * RL - (pinX - CX) * (pinX - CX)), p = (py - 80) / 104;
    x.fillStyle = "#59606e"; x.fillRect(CX - 70, 40, 140, 210); x.fillStyle = "#14171f"; x.fillRect(CX - 46, 70, 92, 190); x.fillStyle = "#59606e"; x.fillRect(CX - 70, 40, 140, 30);
    // hỗn hợp / khí
    const top = 72, bot = py - 12, n = parts.length; for (let i = 0; i < n; i++) { const fx = parts[i][0], fy = parts[i][1]; const col = (s === 0 && running) ? "#5aaaff" : s === 1 ? "#5aaaff" : s === 2 ? (spark > 0 ? "#ff9a2e" : "#ff6a2e") : "#9aa0a8"; if (s === 3 && !valves.e) continue;
      const vis = s === 0 ? (i / n < Math.min(1, p * 1.3)) : true; if (!vis) continue; T.disc(x, CX - 40 + fx * 80 + Math.sin(t * 3 + i) * 2, top + fy * Math.max(6, bot - top), 3.2, col); }
    if (spark > 0) { const g = x.createRadialGradient(CX, 90, 4, CX, 90, 70); g.addColorStop(0, "rgba(255,240,170,.95)"); g.addColorStop(1, "rgba(255,140,40,0)"); x.fillStyle = g; x.fillRect(CX - 60, 70, 120, 120); spark -= dt; }
    // van + bugi
    const vd = v => 6 + 12 * v; x.fillStyle = "#c9a227"; x.fillRect(CX - 33, 70 - 14 + vd(valves.i) * 0.6, 10, 5); x.fillRect(CX - 29, 40, 3, 30 + vd(valves.i) * 0.6); x.fillRect(CX + 23, 70 - 14 + vd(valves.e) * 0.6, 10, 5); x.fillRect(CX + 27, 40, 3, 30 + vd(valves.e) * 0.6);
    x.fillStyle = "#d9d9de"; x.fillRect(CX - 3, 20, 6, 50); T.disc(x, CX, 20, 6, "#fff"); T.txt(x, "intake", CX - 60, 26, 11, "#ffe9a8"); T.txt(x, "exhaust", CX + 62, 26, 11, "#ffe9a8"); T.txt(x, "spark plug", CX, 8, 11, "#ffe9a8");
    // piston
    x.fillStyle = "#b8bcc4"; x.fillRect(CX - 44, py - 14, 88, 26); x.fillStyle = "#8a8f98"; [0, 7, 14].forEach(o => x.fillRect(CX - 44, py - 8 + o - 4, 88, 2)); x.fillStyle = "#6a707e"; x.fillRect(CX - 44, py + 10, 88, 3);
    x.strokeStyle = "#cfd4dc"; x.lineWidth = 8; x.beginPath(); x.moveTo(CX, py + 12); x.lineTo(pinX, pinY); x.stroke();
    // bánh đà
    x.fillStyle = "#3a3d44"; x.beginPath(); x.arc(CX, CY, RC + 12, 0, 7); x.fill(); x.strokeStyle = "#c9a227"; x.lineWidth = 4; x.stroke(); T.disc(x, CX, CY, 6, "#c9a227"); T.disc(x, pinX, pinY, 8, "#ffd43b", "#7a5a12", 2);
    // cột: tên kỳ + bánh xe + khói
    T.txt(x, need && !running ? "Your turn!" : STR[s] + " stroke", 440, 40, 20, "#ffe9a8");
    STR.forEach((n2, i) => { x.fillStyle = i === s && (running || need) ? "#ffd43b" : "#2c365f"; L.rr(x, 330 + (i % 2) * 150, 70 + Math.floor(i / 2) * 50, 140, 40, 8); x.fill(); T.txt(x, (i + 1) + ". " + n2, 400 + (i % 2) * 150, 90 + Math.floor(i / 2) * 50, 15, i === s && (running || need) ? "#2a1a00" : "#fff"); });
    x.save(); x.translate(440, 250); x.rotate(spin); T.disc(x, 0, 0, 50, "#1a1a1a", "#c9ced6", 5); x.strokeStyle = "#c9ced6"; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.rotate(1.047); x.beginPath(); x.moveTo(0, 0); x.lineTo(46, 0); x.stroke(); } x.restore(); T.txt(x, "wheel", 440, 318, 13, "#ffe9a8");
    smoke = smoke.filter(q => q.a > 0); smoke.forEach(q => { q.y -= 40 * dt; q.x += 16 * dt; q.a -= dt * 0.5; x.globalAlpha = Math.max(0, q.a); T.disc(x, q.x, q.y, 8 + (1 - q.a) * 10, "#9aa0a8"); x.globalAlpha = 1; });
    if (running) { u += dt / (drive ? 0.7 : 2.0); if (u >= 1) { u = 0; s = (s + 1) % 4; running = false; if (drive) { running = true; if (s === 0) { cycles++; } } else next(); }
      if (s === 3 && valves.e) smoke.push({ x: CX + 46, y: 40, a: 1 }); if (s === 2) spin += dt * 4; else spin += dt * 2; } else if (drive) spin += dt * 6; }
  function road(t, dt) {
    T.grad(x, 0, 0, W, 200, "#bfe4ff", "#eaf7ff"); T.grad(x, 0, 200, W, 160, "#7bbf5a", "#5a9a45"); x.fillStyle = "#555a63"; x.fillRect(0, 250, W, 56); x.fillStyle = "#ddd"; for (let i = 0; i < 10; i++) x.fillRect(((i * 80 - t * 40 * (drive ? 1 : 0)) % 700 + 700) % 700 - 30, 276, 40, 4);
    [["Mannheim", 40, "#c2453a"]].forEach(([n, X, c]) => { x.fillStyle = c; x.fillRect(X - 28, 190, 56, 54); x.fillStyle = "#6a2a20"; x.beginPath(); x.moveTo(X - 34, 190); x.lineTo(X, 160); x.lineTo(X + 34, 190); x.fill(); T.txt(x, n, X, 262 - 52, 13, "#fff"); });
    x.fillStyle = "#3b6fd6"; x.fillRect(570, 190, 56, 54); x.fillStyle = "#1f3f8a"; x.beginPath(); x.moveTo(564, 190); x.lineTo(598, 160); x.lineTo(632, 190); x.fill(); T.txt(x, "Pforzheim", 598, 210, 12, "#fff");
    if (ph >= 4 || ph === 3) { x.fillStyle = "#fff"; x.fillRect(300, 180, 80, 70); x.fillStyle = "#2f9e44"; x.fillRect(300, 170, 80, 14); T.txt(x, "PHARMACY ✚", 340, 177, 11, "#fff"); x.fillStyle = "#eab8b8"; x.fillRect(200, 195, 55, 52); T.txt(x, "BAKERY", 227, 215, 11, "#6a2a20"); x.fillStyle = "#cfc8b0"; x.fillRect(430, 195, 60, 52); T.txt(x, "BANK", 460, 215, 11, "#3a3a2a"); }
    T.txt(x, "🚗", cars.x, 262, 52, "#000"); x.fillStyle = "#fff"; L.rr(x, 20, 14, 150, 30, 8); x.fill(); x.fillStyle = "#e1e6ee"; x.fillRect(30, 24, 130, 10); x.fillStyle = cars.fuel > 0.3 ? "#2f9e44" : "#e03131"; x.fillRect(30, 24, 130 * cars.fuel, 10); T.txt(x, "fuel", 180, 29, 13, "#ffe9a8", "left");
    if (drive === 1) { cars.x += 70 * dt; cars.fuel = Math.max(0, 1 - (cars.x - 60) / 300); if (cars.fuel <= 0.02 || cars.x >= 330) { drive = 0; ph = 3; L.btns([]); L.step(3, 4, "No fuel! Where can Bertha buy fuel? Tap the shop.", "Hết nhiên liệu! Bertha mua nhiên liệu ở đâu? Chạm vào cửa hàng."); L.word("pharmacy", "💊", "hiệu thuốc"); L.fb("The fuel is low…"); } }
    else if (drive === 2) { cars.x += 90 * dt; if (cars.x > 520) cars.fuel = cars.fuel; if (cars.x >= 566) { drive = 0; ph = 5; L.fb("🎉 Bertha arrives in Pforzheim after about 106 km!"); setTimeout(step4, 2200); } } }
  const ck = LAB3.clock(); L.loop((t) => { const dt = ck(); if (mode === "engine") engine(t, dt); else road(t, dt); });
  const STEP = ["Open the intake valve to let the fuel in.", "Close the valves. The piston pushes up and squeezes the fuel.", "Fire the spark at the top!", "Open the exhaust valve to let the smoke out."];
  const VI = ["Mở van hút để nhiên liệu vào.", "Đóng van. Piston đi lên nén nhiên liệu.", "Đánh tia lửa ở trên cùng!", "Mở van xả để khói ra."];
  const BTN = ["🔓 Open intake valve", "🔒 Close the valves", "⚡ Spark!", "💨 Open exhaust valve"];
  function next() { if (s === 0 && ph === 1) { cycles = 0; } ask(); }
  function ask() { need = s; L.step(1, 4, STEP[s], VI[s]); L.btns([[BTN[s], () => { if (running) return; act(); }, "ok"]]); }
  function act() { if (s === 0) { valves.i = 1; valves.e = 0; } if (s === 1) { valves.i = 0; valves.e = 0; } if (s === 2) { valves.i = 0; valves.e = 0; spark = 0.5; L.fb("💥 BANG! The burning fuel pushes the piston down!"); } if (s === 3) { valves.e = 1; valves.i = 0; }
    need = null; running = true; L.btns([]); if (s === 3) { cycles = 1; } if (s === 3) { setTimeout(() => { if (L.alive() && mode === "engine") { ph = 2; } }, 100); } }
  // kết thúc 1 vòng: khi kỳ xả xong
  const origNext = next; next = function () { if (s === 0 && ph === 2) { ph = 3; L.fb("✅ One full cycle: the engine turns the wheel!"); L.word("engine", "⚙️", "động cơ"); L.btns([]); setTimeout(carStep, 1800); return; } origNext(); };
  LAB3.pred(L, "What makes the piston go down in an engine?", "Cái gì làm piston đi xuống trong động cơ?", [["Burning fuel.", true, "Let's run the engine and see!"], ["A big magnet.", false, "Let's run the engine and see!"], ["Cold water.", false, "Let's run the engine and see!"]], () => { ph = 1; L.word("piston", "🔩", "pít-tông"); L.word("fuel", "⛽", "nhiên liệu"); L.word("spark", "⚡", "tia lửa"); ask(); });
  function carStep() { mode = "road"; ph = 4; drive = 0; L.btns([]); L.step(2, 4, "Bertha Benz drives 106 km in 1888. Press Drive!", "Bertha Benz lái xe 106 km năm 1888. Bấm Drive!"); L.btns([["🚗 Drive", () => { drive = 1; L.btns([]); }, "ok"]]); }
  L.pointer({ down(X, Y) { if (mode === "road" && ph === 3) { if (X > 290 && X < 390 && Y > 160 && Y < 255) { ph = 4; cars.fuel = 1; L.fb("✅ Bertha buys fuel at the pharmacy! It was the first fuel station."); L.btns([]); L.word("exhaust", "💨", "khí xả"); setTimeout(() => { L.step(3, 4, "Full tank! Drive on to Pforzheim.", "Đầy bình! Đi tiếp tới Pforzheim."); L.btns([["🚗 Drive on", () => { drive = 2; L.btns([]); }, "ok"]]); }, 1500); } else L.fb("Look for the shop with a green cross 🙂"); } } });
  function step4() { L.step(4, 4, "An engine burns fuel to make the car … ?", "Động cơ đốt nhiên liệu để xe …?"); LAB3.ch(L, "An engine burns fuel to make the car …", "Động cơ đốt nhiên liệu để xe …", [["move", true, "Yes! An engine burns fuel to make the car move."], ["sleep", false, "A car doesn't sleep 🙂"], ["swim", false, "This car drives on the road 🙂"]], L.finish); }
  L.dbg = () => ({ ph, mode, s, running, need, drive, shop: [340, 215] });
};

/* 🚂 STEPHENSON – đầu máy hơi nước: xúc than → nước sôi → kim áp suất lên → mở van → piston đẩy bánh xe; chọn khổ ray đúng (4 ft 8½ in ≈ 1.435 m, "khổ Stephenson"). */
LABS.stephenson = function (L) {
  const { x } = L.stage({ title: "Make the steam train go" }), W = 640, H = 360, T = LAB3;
  let ph = 0, coal = 0, heat = 0, pres = 0, open = false, wheelA = 0, offs = 0, steam = [], shovel = 0, trackSel = null;
  const GAUGE = { x: 330, y: 70 };
  function loco(t, dt) {
    T.grad(x, 0, 0, W, H, "#bfe4ff", "#e8f6ff"); x.fillStyle = "#6a6f78"; x.fillRect(0, 300, W, 8); x.fillStyle = "#5a3f28"; for (let i = 0; i < 12; i++) x.fillRect(((i * 60 - offs) % 720 + 720) % 720 - 30, 308, 34, 10);
    // nồi hơi
    x.fillStyle = "#2a2d33"; L.rr(x, 60, 110, 330, 120, 18); x.fill(); x.fillStyle = "#3b5f3a"; L.rr(x, 64, 114, 322, 112, 16); x.fill(); const wl = 150; x.fillStyle = "rgba(90,170,255,.85)"; L.rr(x, 160, wl + 20, 220, 50, 6); x.fill();
    if (heat > 0.5) for (let i = 0; i < 8; i++) { const f = (t * 0.6 + i / 8) % 1; T.disc(x, 175 + i * 26, wl + 66 - f * 44, 3 + f * 3, "rgba(255,255,255,.7)"); }
    x.fillStyle = "rgba(255,255,255,.2)"; x.fillRect(160, 130, 220, 20); T.txt(x, "water", 270, 206, 13, "#fff"); if (pres > 0.2) { x.globalAlpha = Math.min(0.5, pres * 0.6); x.fillStyle = "#fff"; x.fillRect(160, 120, 220, 28); x.globalAlpha = 1; T.txt(x, "steam", 270, 133, 13, "#2a3a4a"); }
    // lò + than
    x.fillStyle = "#3a3d44"; L.rr(x, 60, 150, 100, 110, 10); x.fill(); x.fillStyle = "#14161a"; x.fillRect(74, 200, 72, 50); const nC = Math.min(coal, 5); for (let i = 0; i < nC; i++) T.disc(x, 84 + (i % 3) * 22, 236 - Math.floor(i / 3) * 14, 10, "#222"); if (heat > 0.05) for (let i = 0; i < 6; i++) { const h2 = (10 + heat * 24) * (0.7 + 0.3 * Math.sin(t * 9 + i)); x.fillStyle = i % 2 ? "#ffb02e" : "#ff6a2e"; x.beginPath(); x.moveTo(78 + i * 12, 240); x.quadraticCurveTo(82 + i * 12, 240 - h2, 78 + i * 12 + 6, 240 - h2 * 1.1); x.quadraticCurveTo(90 + i * 12, 240 - h2 / 2, 90 + i * 12, 240); x.fill(); }
    T.txt(x, "coal fire", 110, 272, 13, "#fff"); T.txt(x, "🪣", 110 + (shovel > 0 ? 14 : 0), 120 + shovel * 4, 1, "#000");
    // ống khói + khói
    x.fillStyle = "#1a1a1e"; x.fillRect(330, 60, 36, 52); x.fillRect(322, 54, 52, 10);
    steam = steam.filter(q => q.a > 0); steam.forEach(q => { q.y -= 36 * dt; q.x -= 10 * dt; q.a -= dt * 0.45; x.globalAlpha = Math.max(0, q.a); T.disc(x, q.x, q.y, 8 + (1 - q.a) * 16, "#fff"); x.globalAlpha = 1; }); if (open && Math.random() < 0.3) steam.push({ x: 348, y: 52, a: 1 });
    // đồng hồ áp suất
    T.disc(x, 140, 80, 34, "#f4ead2", "#c9a227", 5); for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.8 + i * Math.PI * 1.4 / 10; x.strokeStyle = i >= 6 && i <= 9 ? "#2f9e44" : "#555"; x.lineWidth = i >= 6 && i <= 9 ? 4 : 2; x.beginPath(); x.moveTo(140 + Math.cos(a) * 24, 80 + Math.sin(a) * 24); x.lineTo(140 + Math.cos(a) * 31, 80 + Math.sin(a) * 31); x.stroke(); }
    const na = Math.PI * 0.8 + Math.min(1, pres) * Math.PI * 1.4; x.strokeStyle = "#c92a2a"; x.lineWidth = 3; x.beginPath(); x.moveTo(140, 80); x.lineTo(140 + Math.cos(na) * 28, 80 + Math.sin(na) * 28); x.stroke(); T.disc(x, 140, 80, 4, "#333"); T.txt(x, "pressure", 140, 124, 12, "#13315c");
    // van
    x.fillStyle = "#c9a227"; L.rr(x, 220, 82, 48, 24, 6); x.fill(); x.strokeStyle = "#7a5a12"; x.lineWidth = 3; x.beginPath(); x.moveTo(244, 94); x.lineTo(open ? 270 : 244, open ? 72 : 60); x.stroke(); T.disc(x, open ? 270 : 244, open ? 72 : 60, 7, "#e03131"); T.txt(x, open ? "valve OPEN" : "valve", 244, 120 - 6, 12, "#13315c");
    if (ph === 2 && !open) { x.globalAlpha = 0.5 + 0.5 * Math.sin(t * 6); T.disc(x, 244, 94, 30, null, "#ffd43b", 3); x.globalAlpha = 1; }
    // xi lanh + piston + bánh
    x.fillStyle = "#59606e"; x.fillRect(400, 175, 90, 36); const pp = open ? Math.sin(wheelA) * 14 : 0; x.fillStyle = "#c9ced6"; x.fillRect(404 + 12 + pp, 179, 22, 28); x.strokeStyle = "#cfd4dc"; x.lineWidth = 6; x.beginPath(); x.moveTo(438 + pp, 193); x.lineTo(430 + Math.cos(wheelA) * 22, 270 + Math.sin(wheelA) * 22 * 0 + 0); x.stroke();
    [[130, 40], [240, 40], [420, 46]].forEach(([X, R]) => { x.save(); x.translate(X, 270); x.rotate(wheelA); T.disc(x, 0, 0, R, "#1a1a1a", "#c92a2a", 5); x.strokeStyle = "#c9ced6"; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.rotate(1.047); x.beginPath(); x.moveTo(0, 0); x.lineTo(R - 6, 0); x.stroke(); } x.restore(); });
    T.txt(x, "piston", 450, 160, 13, "#13315c"); x.fillStyle = "#7a2a2a"; x.fillRect(120, 305, 0, 0);
    if (ph === 0) { const hm = Math.sin(t * 4); T.txt(x, "tap here ⬇", 110, 296 + hm * 3, 14, "#13315c"); }
    if (open) { wheelA += dt * 6; offs += dt * 110; } else if (ph >= 1 && heat > 0) { heat = Math.min(1, heat); }
    if (ph === 1) { heat = Math.min(1, heat + dt * 0.3); pres = Math.min(0.85, pres + dt * 0.2); if (pres >= 0.62 && !ph1done) { ph1done = true; ph = 2; L.say("Steam pressure is ready! Tap the valve.", "Áp suất hơi đã đủ! Chạm van."); L.fb("The needle is in the green zone."); } } }
  let ph1done = false;
  function tracks(t) { T.grad(x, 0, 0, W, H, "#bfe4ff", "#e8f6ff"); T.grad(x, 0, 230, W, 130, "#7bbf5a", "#5a9a45");
    // bánh xe: khoảng cách chuẩn
    x.fillStyle = "#fff"; L.rr(x, 220, 20, 200, 100, 12); x.fill(); T.txt(x, "The train wheels", 320, 36, 15, "#13315c"); x.fillStyle = "#1a1a1a"; L.rr(x, 250, 50, 28, 50, 6); x.fill(); L.rr(x, 362, 50, 28, 50, 6); x.fill(); x.strokeStyle = "#c9ced6"; x.lineWidth = 5; x.beginPath(); x.moveTo(278, 75); x.lineTo(362, 75); x.stroke(); T.txt(x, "4 ft 8½ in", 320, 102, 13, "#13315c");
    [[90, 70, "A"], [320, 84, "B"], [550, 120, "C"]].forEach(([X, g, n], i) => { const y0 = 150; x.fillStyle = trackSel === i ? "rgba(255,212,59,.35)" : "rgba(255,255,255,.35)"; L.rr(x, X - 100, y0 - 14, 200, 190, 12); x.fill(); x.fillStyle = "#5a3f28"; for (let k = 0; k < 6; k++) x.fillRect(X - g / 2 - 14, y0 + k * 28, g + 28, 10); x.fillStyle = "#c9ced6"; x.fillRect(X - g / 2 - 5, y0 - 4, 10, 176); x.fillRect(X + g / 2 - 5, y0 - 4, 10, 176); T.txt(x, "Track " + n, X, y0 + 190, 16, "#13315c"); }); }
  let mode = "loco"; const ck = LAB3.clock(); L.loop((t) => { const dt = ck(); if (mode === "loco") loco(t, dt); else tracks(t); });
  L.step(1, 4, "Tap the coal fire to shovel coal. Do it 5 times.", "Chạm lò than để xúc than. Làm 5 lần."); L.word("coal", "⚫", "than đá"); L.word("steam", "♨️", "hơi nước");
  L.pointer({ down(X, Y) {
    if (mode === "loco" && ph === 0 && X < 170 && Y > 140 && Y < 300) { coal++; shovel = 1; setTimeout(() => shovel = 0, 200); heat = Math.min(0.3, coal * 0.06); L.fb("⚫ " + coal + "/5"); if (coal >= 5) { ph = 9; L.fb("🔥 A hot fire!"); setTimeout(pred, 800); } }
    else if (mode === "loco" && ph === 2 && X > 210 && X < 290 && Y > 50 && Y < 125) { open = true; ph = 9; L.word("valve", "🚰", "van"); L.word("piston", "🔩", "pít-tông"); L.fb("✅ Steam pushes the piston. The wheels turn!"); setTimeout(step3, 4000); }
    else if (mode === "loco" && ph === 1 && X > 210 && X < 290 && Y > 50 && Y < 125) L.fb("Wait! More steam first 🙂");
    else if (mode === "track") { const i = X < 200 ? 0 : X < 440 ? 1 : 2; trackSel = i; if (i === 1) { ph = 9; L.fb("✅ Track B fits the wheels!"); L.word("rail", "🛤️", "đường ray"); setTimeout(step4, 1400); } else L.fb("The wheels do not fit " + (i ? "(too wide)" : "(too narrow)") + ". Try another track 🙂"); } } });
  function pred() { LAB3.pred(L, "The fire heats the water. What will happen to the water?", "Lửa đun nước. Nước sẽ thế nào?", [["It boils and makes steam.", true, "Let's watch the pressure!"], ["It freezes.", false, "Let's watch the pressure!"], ["It stays the same.", false, "Let's watch the pressure!"]], () => { ph = 1; L.step(2, 4, "Watch the pressure. When the needle is green, open the valve.", "Xem áp suất. Khi kim vào vùng xanh, mở van."); L.word("pressure", "🔴", "áp suất"); }); }
  function step3() { mode = "track"; open = false; ph = 3; L.step(3, 4, "The rails must fit the wheels. Tap the right track.", "Ray phải vừa với bánh xe. Chạm vào đường ray đúng."); }
  function step4() { L.step(4, 4, "Steam makes the train … ?", "Hơi nước làm tàu …?"); LAB3.ch(L, "Steam makes the train …", "Hơi nước làm tàu …", [["move", true, "Yes! Steam makes the train move."], ["sing", false, "A train doesn't sing 🙂"], ["fly", false, "A train goes on rails 🙂"]], L.finish); }
  L.dbg = () => ({ ph, mode, coal, pres, fire: [110, 220], valve: [244, 94] });
};

/* ✈️ WRIGHT – hầm gió: cánh phẳng và cánh cong (đo lực nâng), rồi lái tàu lượn bằng cách VẶN cánh (wing warping) qua 2 vòng, và chuyến bay đầu tiên 17/12/1903: 12 giây, ~37 m (120 ft). */
LABS.wright = function (L) {
  const { x } = L.stage({ title: "Test the wings" }), W = 640, H = 360, T = LAB3;
  let mode = "tunnel", ph = 0, sel = -1, fan = 0, lift = 0, tested = [false, false], parts = Array.from({ length: 36 }, (_, i) => [T.rnd(i + 1) * 380, T.rnd(i + 30) * 200, 80 + T.rnd(i + 70) * 60]);
  const G = { x: 0, y: 0, w: 0, t: 0, ok: [false, false], tries: 0 }, RING = [[-80, 200], [60, 540]], SPEED = 90;
  let knob = 0, dragK = false, flightT = 0, flying = false, fly = 0;
  function wing(X, Y, curved, s) { x.save(); x.translate(X, Y); x.scale(s, s); x.fillStyle = "#e8d9a8"; x.strokeStyle = "#7a5a2a"; x.lineWidth = 2; x.beginPath(); if (curved) { x.moveTo(-60, 4); x.quadraticCurveTo(-20, -26, 60, 6); x.quadraticCurveTo(0, -8, -60, 4); } else { x.moveTo(-60, 0); x.lineTo(60, 0); x.lineTo(60, 4); x.lineTo(-60, 4); } x.closePath(); x.fill(); x.stroke(); x.restore(); }
  function tunnelDraw(t, dt) {
    T.grad(x, 0, 0, W, H, "#26303f", "#3a4658"); x.fillStyle = "#59606e"; L.rr(x, 20, 70, 440, 220, 14); x.fill(); x.fillStyle = "#14202e"; L.rr(x, 36, 86, 408, 188, 8); x.fill(); x.fillStyle = "#3a3d44"; L.rr(x, 10, 120, 40, 120, 8); x.fill(); x.save(); x.translate(30, 180); x.rotate(fan * t * 20); x.fillStyle = "#cfd4dc"; for (let i = 0; i < 3; i++) { x.rotate(2.094); x.beginPath(); x.ellipse(0, -26, 8, 28, 0, 0, 7); x.fill(); } x.restore(); T.txt(x, "fan", 30, 252, 12, "#ffe9a8");
    parts.forEach(p => { if (fan) { p[0] += p[2] * dt * 1.6; if (p[0] > 400) { p[0] = 0; p[1] = Math.random() * 180; } } const X = 44 + p[0], Y = 88 + p[1]; let yy = Y; if (sel >= 0 && X > 170 && X < 330) { const d = Math.abs(Y - 180); if (d < 40) yy = Y + (Y < 180 ? -1 : 1) * (sel === 1 ? 14 : 5) * Math.sin((X - 170) / 160 * Math.PI) * (1 - d / 40); } T.disc(x, X, yy, 2.4, "rgba(180,220,255,.8)"); });
    if (sel >= 0) { const Y = 190 - lift * 7; x.strokeStyle = "#cfd4dc"; x.lineWidth = 3; x.beginPath(); x.moveTo(250, 270); x.lineTo(250, Y + 4); x.stroke(); wing(250, Y, sel === 1, 1.3); }
    // đồng hồ lực nâng
    x.fillStyle = "#f4ead2"; L.rr(x, 490, 70, 130, 220, 12); x.fill(); T.txt(x, "lift", 555, 88, 16, "#13315c"); x.fillStyle = "#e1e6ee"; x.fillRect(535, 104, 40, 160); x.fillStyle = "#2f9e44"; x.fillRect(535, 264 - lift * 16, 40, lift * 16); for (let i = 0; i <= 10; i += 2) T.txt(x, i, 600, 264 - i * 16, 11, "#555"); T.txt(x, lift.toFixed(1), 555, 280, 14, "#13315c");
    x.fillStyle = tested[0] ? "#3a5a3a" : sel === 0 ? "#ffd43b" : "#2c365f"; L.rr(x, 60, 296, 150, 50, 8); x.fill(); wing(135, 318, false, 0.7); T.txt(x, "flat wing", 135, 336, 12, sel === 0 ? "#2a1a00" : "#fff");
    x.fillStyle = tested[1] ? "#3a5a3a" : sel === 1 ? "#ffd43b" : "#2c365f"; L.rr(x, 250, 296, 150, 50, 8); x.fill(); wing(325, 318, true, 0.7); T.txt(x, "curved wing", 325, 336, 12, sel === 1 ? "#2a1a00" : "#fff");
    const target = fan && sel >= 0 ? (sel === 1 ? 8 : 3) : 0; lift += (target - lift) * Math.min(1, dt * 2.2); }
  function glideDraw(t, dt) {
    T.grad(x, 0, 0, W, H, "#7fc3ee", "#cfe9f8"); const cam = G.y; for (let i = 0; i < 8; i++) { x.fillStyle = "rgba(255,255,255,.7)"; const Y = ((i * 120 - cam * 0.5) % 480 + 480) % 480 - 60; x.beginPath(); x.ellipse(60 + (i * 97) % 560, Y, 50, 14, 0, 0, 7); x.fill(); }
    RING.forEach(([rx, ry], i) => { const Y = 300 - (ry - cam), X = 320 + rx; if (Y < -40 || Y > 420) return; x.strokeStyle = G.ok[i] ? "#51cf66" : "#ffd43b"; x.lineWidth = 7; x.beginPath(); x.ellipse(X, Y, 54, 16, 0, 0, 7); x.stroke(); T.txt(x, i + 1, X, Y - 26, 18, "#13315c"); });
    const X = 320 + G.x; x.save(); x.translate(X, 300); x.rotate(knob * 0.35); x.fillStyle = "#e8d9a8"; x.strokeStyle = "#7a5a2a"; x.lineWidth = 2; x.fillRect(-70, -6, 140, 12); x.strokeRect(-70, -6, 140, 12); x.fillStyle = knob < 0 ? "#ff8787" : "#e8d9a8"; x.fillRect(-72, -6 - Math.max(0, -knob) * 6, 30, 12); x.fillStyle = knob > 0 ? "#ff8787" : "#e8d9a8"; x.fillRect(42, -6 - Math.max(0, knob) * 6, 30, 12); x.fillStyle = "#5a3f28"; x.fillRect(-6, -22, 12, 48); T.disc(x, 0, 28, 7, "#c92a2a"); x.restore();
    // cần vặn cánh
    x.fillStyle = "#2c365f"; L.rr(x, 90, 336, 460, 16, 8); x.fill(); T.disc(x, 320 + knob * 220, 344, 22, "#ffd43b", "#7a5a12", 3); T.txt(x, "twist ◀", 70, 344, 12, "#13315c", "right"); T.txt(x, "▶ twist", 570, 344, 12, "#13315c", "left");
    if (flying) { G.t += dt; G.y += SPEED * dt; G.x += 110 * knob * dt; G.x = Math.max(-260, Math.min(260, G.x));
      RING.forEach(([rx, ry], i) => { if (!G.ok[i] && G.y >= ry && G.y - SPEED * dt < ry) { if (Math.abs(G.x - rx) < 70) { G.ok[i] = true; L.fb("✅ Ring " + (i + 1) + "!"); } else { G.miss = i + 1; } } });
      if (G.miss) { flying = false; G.tries++; L.fb("Missed ring " + G.miss + ". Try again 🙂" + (G.tries >= 2 ? (G.ok[0] ? " Twist right a lot." : " Twist left first.") : "")); G.x = 0; G.y = 0; G.ok = [false, false]; G.miss = 0; knob = 0; L.btns([["✈️ Fly again", () => { flying = true; L.btns([]); }, "ok"]]); }
      else if (G.ok[0] && G.ok[1]) { flying = false; setTimeout(step3, 1200); L.fb("🎉 Both rings! You steer with wing warping."); } } }
  function flyDraw(t, dt) {
    T.grad(x, 0, 0, W, 250, "#9fd3f0", "#eaf7ff"); T.grad(x, 0, 250, W, 110, "#e8d7a0", "#cdb878"); x.fillStyle = "#8a7a5a"; x.fillRect(0, 300, W, 6); T.txt(x, "Kitty Hawk, 17 December 1903", 320, 22, 16, "#13315c");
    if (flying) fly += dt * 3; const p = Math.min(1, fly / 12), FX = 60 + p * 480, FY = 292 - Math.sin(Math.min(1, fly / 1.5) * 1.5708) * 54 + (p > 0.9 ? (p - 0.9) * 540 : 0);
    x.save(); x.translate(FX, Math.min(292, FY)); x.rotate(-0.06); x.fillStyle = "#e8d9a8"; x.strokeStyle = "#7a5a2a"; x.lineWidth = 2; x.fillRect(-42, -22, 84, 7); x.strokeRect(-42, -22, 84, 7); x.fillRect(-42, 4, 84, 7); x.strokeRect(-42, 4, 84, 7); x.strokeStyle = "#5a3f28"; [-30, 0, 30].forEach(o => { x.beginPath(); x.moveTo(o, -15); x.lineTo(o, 4); x.stroke(); }); T.disc(x, 10, -5, 5, "#c92a2a"); x.save(); x.translate(52, -8); x.rotate(fly * 30); x.fillStyle = "#9a6a3a"; x.fillRect(-2, -14, 4, 28); x.restore(); x.restore();
    x.fillStyle = "#fff"; L.rr(x, 20, 50, 150, 54, 10); x.fill(); T.txt(x, Math.min(12, fly).toFixed(1) + " s", 95, 70, 26, "#13315c"); T.txt(x, Math.round(Math.min(1, fly / 12) * 37) + " m", 95, 94, 14, "#5a6a7a");
    if (flying && fly >= 12) { flying = false; L.fb("The first flight: 12 seconds, about 37 metres (120 feet)!"); setTimeout(ask12, 1800); } }
  const ck = LAB3.clock(); L.loop((t) => { const dt = ck(); if (mode === "tunnel") tunnelDraw(t, dt); else if (mode === "glide") glideDraw(t, dt); else flyDraw(t, dt); });
  const begin = () => { ph = 1; L.step(1, 4, "Pick a wing. Then turn on the fan.", "Chọn một cánh. Rồi bật quạt."); L.word("wing", "🪽", "cánh"); L.word("wind tunnel", "🌬️", "hầm gió"); L.word("lift", "⬆️", "lực nâng"); };
  LAB3.pred(L, "The Wright brothers test two wings in the wind. Which wing lifts more?", "Anh em nhà Wright thử hai cánh trong gió. Cánh nào nâng nhiều hơn?", [["The curved wing.", true, "Let's measure the lift!"], ["The flat wing.", false, "Let's measure the lift!"], ["Both are the same.", false, "Let's measure the lift!"]], begin);
  L.pointer({ down(X, Y) {
    if (mode === "tunnel" && ph === 1) { if (Y > 292 && Y < 350 && ((X > 60 && X < 210) || (X > 250 && X < 400))) { sel = X < 230 ? 0 : 1; fan = 0; lift = 0; L.fb(sel ? "Curved wing" : "Flat wing"); L.btns([["🌬️ Turn on the fan", () => { fan = 1; L.btns([]); setTimeout(() => { tested[sel] = true; L.fb("Lift: " + (sel ? 8 : 3) + (sel ? " – a lot!" : " – a little.")); if (tested[0] && tested[1]) { ph = 9; setTimeout(step2, 2200); } else { fan = 0; L.fb("Now try the other wing."); } }, 2600); }, "ok"]]); } }
    else if (mode === "glide" && ph === 2) { if (Math.abs(Y - 344) < 34 && X > 80 && X < 560) dragK = true; } },
    move(X, Y, held) { if (dragK && held) { knob = Math.max(-1, Math.min(1, (X - 320) / 220)); } },
    up() { dragK = false; } });
  function step2() { mode = "glide"; ph = 2; fan = 0; L.step(2, 4, "Twist the wings to turn. Fly through ring 1, then ring 2.", "Vặn cánh để rẽ. Bay qua vòng 1, rồi vòng 2."); L.word("twist", "🌀", "vặn"); L.word("glider", "🪁", "tàu lượn"); L.fb("Drag the yellow knob left or right."); L.btns([["✈️ Fly!", () => { flying = true; L.btns([]); }, "ok"]]); }
  function step3() { mode = "flight"; ph = 3; fly = 0; flying = false; L.fb(""); L.step(3, 4, "17 December 1903. The Flyer takes off!", "Ngày 17/12/1903. Máy bay Flyer cất cánh!"); L.btns([["✈️ Take off", () => { flying = true; L.btns([]); }, "ok"]]); }
  function ask12() { LAB3.ch(L, "How long was the first flight?", "Chuyến bay đầu tiên kéo dài bao lâu?", [["12 seconds", true, "Yes! 12 seconds, and the world changed."], ["12 minutes", false, "It was much shorter 🙂"], ["12 hours", false, "It was much shorter 🙂"]], step4); }
  function step4() { L.step(4, 4, "Wings lift the plane up into the … ?", "Cánh nâng máy bay lên …?"); LAB3.ch(L, "Wings lift the plane up into the …", "Cánh nâng máy bay lên …", [["air", true, "Yes! Wings lift the plane up into the air."], ["sea", false, "A plane flies, it doesn't swim 🙂"], ["ground", false, "Up, not down 🙂"]], L.finish); }
  L.setKnob = v => { knob = v; };   // chỉ để kiểm thử tự động
  L.dbg = () => ({ ph, mode, sel, tested, knob, flying, G: { x: G.x, y: G.y, ok: G.ok }, cards: [[135, 320], [325, 320]], fanBtn: true });
};
