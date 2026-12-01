/* EnglishVerse – THÍ NGHIỆM RIÊNG TỪNG DANH NHÂN (nhịp 🧪 LÀM của nhiệm vụ, chủ dự án chốt 01/12: đa dạng, đúng bản chất kiến thức, tiếng Anh).
   Mỗi danh nhân 1 hàm: LABS["<id nhiệm vụ trong quests.js>"] = function (L) { … }. Chưa có hàm → dùng kiểu chung make.kind (order / sort) trong quest.js.
   File: labs.js (khung + bộ công cụ L, file này) · labs-ch1.js (chương 1 + Leeuwenhoek, Pasteur) · labs-ch3.js (chương 3 + Fleming, Mendel, Lãn Ông, Tôn Thất Tùng) · labs-ch4.js (chương 4 + Curie, Mendeleev).
   NGUYÊN TẮC (chuẩn chất lượng – bắt buộc):
   1. ĐOÁN → LÀM → THẤY → HIỂU: có ít nhất 1 câu L.predict (đoán trước khi thấy, đoán sai không phạt), người chơi TỰ TAY làm (chạm / kéo trên canvas),
      thấy hiện tượng thật (mô phỏng đúng khoa học, đơn giản hoá được nhưng không sai), cuối cùng tự rút ra kết luận = câu q.say (câu sẽ NÓI ở nhịp sau).
   2. TIẾNG ANH A1–A2: mỗi bước 1 câu ngắn (≤ 12 từ), máy đọc to (chạm câu để nghe lại), dòng 🇻🇳 gợi ý nhỏ. Từ khoá mới → L.word("thermometer", "🌡️", "nhiệt kế"):
      hiện thẻ nhỏ + đọc to; cuối bài tóm tắt các từ đã gặp. Câu ra lệnh dùng động từ mạnh (Pour, Heat, Turn, Look, Count, Drag…).
   3. ĐIỆN THOẠI TRƯỚC: canvas 640 × 360 (tự co theo bề ngang), vật bấm ≥ 60 px, kéo thả bằng L.pointer; không cần bàn phím; 1–2 phút / thí nghiệm.
   4. KHÔNG CÓ THUA: sai thì gợi ý nhẹ ("Hmm, try again 🙂"), sai 2 lần thì chỉ rõ. Không bạo lực, không nguy hiểm khi bắt chước ở nhà (ghi "Ask an adult" khi có lửa / điện).
   5. Đẹp: vẽ canvas có chuyển màu, bóng, hoạt cảnh nhẹ (L.loop), emoji chỉ để điểm xuyết. Dừng hoạt cảnh khi đóng (L.alive()).
   BỘ CÔNG CỤ L (đưa vào mỗi hàm LABS):
     L.q (nhiệm vụ) · L.m (q.make) · L.stage({ title, h }) → { cv, x } mở khung có canvas · L.step(n, N, en, vi) · L.say(en, vi) (không đánh số)
     L.btns([[nhãn, hàm, "alt"|"ok"|""], …]) · L.fb(chữ) · L.word(w, pic, vi) · L.predict(câu hỏi, vi, [[đáp án, đúng?, phản hồi], …], tiếp)
     L.choose(câu hỏi, vi, [[đáp án, đúng?, phản hồi], …], tiếp) (phải chọn đúng mới đi tiếp) · L.loop(fn(t, dt)) · L.pointer({ down, move, up }) (toạ độ canvas)
     L.finish() (tóm tắt từ + câu q.say rồi sang nhịp NÓI) · L.alive() · L.speak · L.esc · L.shuffle · L.rr(x, X, Y, w, h, r) (hình chữ nhật bo góc) · L.emoji(x, e, X, Y, size) */
const LABS = {};
const LAB_KIT = function (q, api) {
  const $ = id => document.getElementById(id), words = []; let alive = true, raf = 0, ptr = null, cvEl = null;
  const L = { q, m: q.make, speak: api.speak, esc: api.esc, shuffle: api.shuffle };
  L.alive = () => alive && !!cvEl && document.body.contains(cvEl);
  L.stage = (o) => {
    o = o || {}; const H = o.h || 360;
    api.open(`<div class="kick">🧪 Make · ${L.esc(q.show)}</div><h2>${L.esc(o.title || q.make.title)}</h2>
      <canvas id="qCv" width="640" height="${H}" style="touch-action:none"></canvas>
      <div id="qWords" style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 0"></div>
      <div class="say" id="qStep"></div><div class="vi" id="qStepVi"></div><div class="row" id="qBtns"></div><div class="fb" id="qFb"></div><div class="row" id="qRow"></div>`);
    cvEl = $("qCv"); $("qStep").onclick = () => api.speak($("qStep").dataset.say || "");
    const x = document.createElement("button"); x.className = "ev-btn alt"; x.textContent = "Later"; x.onclick = () => { alive = false; api.close(); }; $("qRow").appendChild(x);
    api.onClose(() => { alive = false; cancelAnimationFrame(raf); });
    const pos = e => { const r = cvEl.getBoundingClientRect(); return [(e.clientX - r.left) * cvEl.width / r.width, (e.clientY - r.top) * cvEl.height / r.height]; };
    cvEl.addEventListener("pointerdown", e => { if (!ptr) return; e.preventDefault(); cvEl.setPointerCapture && cvEl.setPointerCapture(e.pointerId); const [X, Y] = pos(e); ptr.down && ptr.down(X, Y); });
    cvEl.addEventListener("pointermove", e => { if (!ptr || !ptr.move) return; const [X, Y] = pos(e); ptr.move(X, Y, e.buttons > 0 || e.pointerType === "touch"); });
    cvEl.addEventListener("pointerup", e => { if (!ptr || !ptr.up) return; const [X, Y] = pos(e); ptr.up(X, Y); });
    return { cv: cvEl, x: cvEl.getContext("2d") };
  };
  L.say = (en, vi) => { if (!$("qStep")) return; $("qStep").textContent = "🔊 " + en; $("qStep").dataset.say = en; $("qStepVi").textContent = vi ? "🇻🇳 " + vi : ""; api.speak(en); };
  L.step = (n, N, en, vi) => { L.say(en, vi); $("qStep").textContent = "🔊 Step " + n + "/" + N + ": " + en; };
  L.fb = t => { if ($("qFb")) $("qFb").textContent = t || ""; };
  L.btns = list => { const B = $("qBtns"); if (!B) return []; B.innerHTML = ""; return (list || []).map(([t, fn, cls]) => { const b = document.createElement("button"); b.className = "ev-btn " + (cls || ""); b.textContent = t; b.onclick = () => fn(b); B.appendChild(b); return b; }); };
  L.word = (w, pic, vi) => { if (words.some(o => o.w === w)) return; words.push({ w, pic, vi }); const c = document.createElement("span");
    c.style.cssText = "background:#2c365f;border:1px solid var(--ev-gold);border-radius:12px;padding:2px 9px;font:600 12px system-ui;color:#ffe9a8;cursor:pointer;animation:qpulse .6s 2";
    c.textContent = (pic || "📘") + " " + w; c.title = vi || ""; c.onclick = () => api.speak(w); if ($("qWords")) $("qWords").appendChild(c); setTimeout(() => api.speak(w), 50); };
  const ask = (strict) => (qq, vi, opts, next) => { L.say(qq, vi); let miss = 0;
    const bs = L.btns(L.shuffle(opts).map(([t, ok, fb]) => [t, (b) => {
      if (ok || !strict) { bs.forEach(o => o.disabled = true); b.classList.add(ok ? "ok" : "alt"); L.fb((ok ? "✅ " : "🤔 ") + (fb || (ok ? "Yes!" : "Let's see!"))); api.speak(ok ? (fb || "Yes!") : (fb || "Let's see!")); setTimeout(next, 1300); }
      else { miss++; L.fb((fb || "Hmm, try again 🙂") + (miss >= 2 ? " → " + opts.find(o => o[1])[0] : "")); }
    }]));
    return bs; };
  L.predict = ask(false); L.choose = ask(true);
  L.loop = fn => { let last = performance.now(); const f = now => { if (!L.alive()) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(now / 1000, dt); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
  L.pointer = h => { ptr = h; };
  L.rr = (x, X, Y, w, h, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); };
  L.emoji = (x, e, X, Y, s) => { x.font = (s || 32) + "px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',system-ui"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(e, X, Y); };
  L.expose = o => { window.LAB_HOOK = o; };   // cho script kiểm thử gọi thẳng các thao tác (không dùng trong game)
  L.finish = () => { if (!alive) return; alive = false;
    try { if (typeof KBOOK !== "undefined" && KBOOK.keep && cvEl) { const c = document.createElement("canvas"); c.width = 320; c.height = Math.round(320 * cvEl.height / cvEl.width); c.getContext("2d").drawImage(cvEl, 0, 0, c.width, c.height);
      KBOOK.keep(q.id || (save.quests && save.quests.cur), { img: c.toDataURL("image/jpeg", 0.62), words: words.map(o => [o.w, o.pic, o.vi]) }); } } catch (e) {}   // Sổ Tri Thức: ảnh thí nghiệm + từ đã học (lưu riêng trên máy) L.btns([]); L.say(q.say, q.sayVi);
    $("qStep").innerHTML = "✨ <b>" + L.esc(q.say) + "</b>"; L.fb(words.length ? "New words: " + words.map(o => o.w).join(" · ") : "");
    api.done(q, q.say); };
  return L;
};
