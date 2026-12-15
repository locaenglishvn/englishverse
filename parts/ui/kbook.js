/* EnglishVerse – 📘 SỔ TRI THỨC (Knowledge Book, 01/12). Thiết kế: docs/bible/quests.js ("📘 Sổ Tri Thức = hồ sơ khoe").
   Mỗi danh nhân 1 trang, tự ghép khi xong nhiệm vụ: ngày hoàn thành, ẢNH THÍ NGHIỆM của mình (chụp lúc xong thí nghiệm – parts/quests/labs.js),
   câu kiến thức (card), câu mình đã nói (say), từ đã học trong thí nghiệm, quà đã nhận, và bài đọc hồi ức để đọc lại (🔊 + 🇻🇳).
   Chưa xong: trang khoá, chỉ có gợi ý. Nút "📸 Save picture" tạo ảnh dọc 9:16 để khoe (tải về máy, KHÔNG gửi đi đâu).
   Dữ liệu: đọc save.quests.done (đã có). Ảnh + từ của thí nghiệm lưu RIÊNG trong localStorage "ev_kbook" (không đổi cấu trúc save, không đồng bộ server).
   Mở: nút 📘 cạnh nút 🎵, bục sách trong Nhà Của Tôi (KBOOK.open()), nhật ký nhiệm vụ. */
const KBOOK = (function () {
  const KEY = "ev_kbook", ROM = ["I", "II", "III", "IV"], CH = ["Everyday life", "Health & life", "Machines & moving", "Space & the digital world"];
  let mem = null, cur = null, tab = 1, viOn = false;
  const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const load = () => { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { mem = {}; } return mem; };
  function keep(id, data) { if (!id) return; const m = load(); m[id] = Object.assign(m[id] || {}, data, { at: Date.now() });
    try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) { delete m[id].img; try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e2) {} } }
  const ids = () => typeof QUESTS === "undefined" ? [] : Object.keys(QUESTS);
  const done = id => !!(typeof save !== "undefined" && save.quests && save.quests.done && save.quests.done[id]);
  const icon = q => ((typeof SKILLS !== "undefined" && SKILLS[q.skill]) || {}).icon || "📜";
  const have = k => typeof save !== "undefined" && ((save.items || {})[k] || (save.chest || {})[k] || Object.values(save.equip || {}).indexOf(k) >= 0);
  const css = `
#kb{position:fixed;inset:0;z-index:37;display:none;align-items:center;justify-content:center;background:rgba(5,8,20,.75);padding:max(10px,env(safe-area-inset-top,0px)) 10px max(10px,env(safe-area-inset-bottom,0px))}
#kb .ev-panel{width:min(100%,460px)} #kb .ev-in{max-height:88vh;overflow-y:auto;padding:12px 14px;color:var(--ev-fg)}
#kb .kick{font:700 11px var(--ev-font);letter-spacing:.12em;text-transform:uppercase;color:var(--ev-gold)}
#kb h2{margin:2px 0 6px;font:800 21px var(--ev-font)} #kb .mut{font-size:12.5px;color:var(--ev-mut)}
#kb .tabs{display:flex;gap:6px;margin:8px 0} #kb .tabs button{flex:1;border:1px solid var(--ev-line);background:#2c365f;color:var(--ev-fg);border-radius:8px;padding:6px 0;font:700 13px system-ui}
#kb .tabs button.on{background:linear-gradient(180deg,#ffe9a8,#ffc94a);color:#2a1a00}
#kb .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#kb .cell{background:#232b4d;border:1px solid var(--ev-line);border-radius:10px;padding:8px 4px;text-align:center;cursor:pointer;font:600 12px system-ui;color:var(--ev-fg)}
#kb .cell .i{font-size:30px;line-height:1.2} #kb .cell.lock{opacity:.45} #kb .cell.ok{border-color:var(--ev-gold);box-shadow:0 0 10px rgba(255,201,74,.25)}
#kb .page{background:linear-gradient(180deg,#f7efdc,#ecdcb8);color:#3a2a10;border-radius:10px;padding:12px;margin-top:6px;font-family:Georgia,serif}
#kb .page h3{margin:0 0 2px;font-size:20px} #kb .page .sub{font:12px system-ui;color:#7a6440}
#kb .page img{width:100%;border-radius:8px;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.25);margin:8px 0}
#kb .q{background:#fffaf0;border-left:4px solid #c9a227;padding:7px 9px;margin:7px 0;font-size:15px;cursor:pointer}
#kb .q small{display:block;font:11px system-ui;color:#7a6440;letter-spacing:.05em;text-transform:uppercase}
#kb .chips span{display:inline-block;background:#fff3d0;border:1px solid #c9a227;border-radius:10px;padding:2px 8px;margin:2px;font:600 12px system-ui;cursor:pointer}
#kb .story p{margin:4px 0;font-size:14.5px;line-height:1.45;cursor:pointer} #kb .story .v{display:block;font:12.5px system-ui;color:#7a6440}
#kb .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center} #kb .bar{height:8px;background:#2c365f;border-radius:4px;overflow:hidden;margin:6px 0}
#kb .bar i{display:block;height:100%;background:linear-gradient(90deg,#51cf66,#ffd43b)}
#kbBtn{position:fixed;z-index:5}`;
  let ui = false;
  function init() { if (ui) return; ui = true; const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const o = document.createElement("div"); o.id = "kb"; o.innerHTML = '<div class="ev-panel"><div class="ev-in" id="kbIn"></div></div>'; document.body.appendChild(o);
    o.addEventListener("pointerdown", e => { if (e.target === o) close(); }); }
  function open(id) { init(); if (id && QUESTS[id]) { cur = id; tab = QUESTS[id].ch; } else cur = null; draw(); $("kb").style.display = "flex"; }   // không đặt talking: vừa đi vừa đọc sổ được
  function close() { $("kb").style.display = "none"; if (typeof speechSynthesis !== "undefined") { SPEAK_U = null; speechSynthesis.cancel(); } }
  const say = t => { if (typeof speak === "function") speak(t); };
  function draw() { const el = $("kbIn"); el.innerHTML = cur ? pageHtml(cur) : indexHtml(); wire(el); el.scrollTop = 0; }
  function indexHtml() {
    const all = ids(), n = all.filter(done).length;
    let h = `<div class="kick">📘 Knowledge Book</div><h2>${esc(typeof myName !== "undefined" && myName ? myName + "'s" : "My")} Knowledge Book</h2>
      <div class="mut">${n} / ${all.length} great minds restored · Đã khôi phục ${n}/${all.length} danh nhân</div><div class="bar"><i style="width:${Math.round(100 * n / Math.max(1, all.length))}%"></i></div>
      <div class="tabs">${[1, 2, 3, 4].map(c => `<button data-tab="${c}" class="${c === tab ? "on" : ""}">Ch. ${ROM[c - 1]}</button>`).join("")}</div>
      <div class="mut" style="margin-bottom:6px">Chapter ${ROM[tab - 1]} · ${CH[tab - 1]}</div><div class="grid">`;
    all.filter(id => QUESTS[id].ch === tab).forEach(id => { const q = QUESTS[id], ok = done(id);
      h += `<div class="cell ${ok ? "ok" : "lock"}" data-id="${id}"><div class="i">${ok ? icon(q) : "❔"}</div>${esc(ok ? q.show : "Lv." + q.lv)}</div>`; });
    return h + `</div><div class="row"><button class="ev-btn alt" data-x="close">Close</button></div>`;
  }
  function pageHtml(id) {
    const q = QUESTS[id], ok = done(id), m = load()[id] || {}, list = ids().filter(k => QUESTS[k].ch === q.ch), i = list.indexOf(id);
    const test = typeof TESTER !== "undefined" && TESTER.on ? `<div class="row"><button class="ev-btn alt" data-test="1">🧪 Test: start quest</button><button class="ev-btn alt" data-test="3">🧪 Test: experiment</button></div>` : "";
    const nav = test + `<div class="row"><button class="ev-btn alt" data-x="index">☰ All</button><span style="flex:1"></span>
      <button class="ev-btn alt" data-go="${list[i - 1] || ""}" ${i > 0 ? "" : "disabled"}>◀</button><button class="ev-btn alt" data-go="${list[i + 1] || ""}" ${i < list.length - 1 ? "" : "disabled"}>▶</button></div>`;
    if (!ok) return `<div class="kick">📘 Knowledge Book · Chapter ${ROM[q.ch - 1]}</div><div class="page" style="text-align:center"><div style="font-size:54px">❔</div>
      <h3>A lost memory</h3><div class="sub">Lv.${q.lv} · Chapter ${ROM[q.ch - 1]}</div><p style="font-size:15px">Find ${esc(q.hint)} in the Hall of Scholars.</p>
      <div class="sub">Hoàn thành nhiệm vụ để mở trang này. Gặp The Knowledge Collector ở Grand Archive.</div></div>${nav}`;
    const d = new Date(typeof save.quests.done[id] === "number" && save.quests.done[id] > 1e9 ? save.quests.done[id] : (m.at || Date.now()));
    const gifts = Object.keys(q.items || {}).filter(k => k.indexOf("g_") === 0), st = q.story || { en: [], vi: [] };
    return `<div class="kick">📘 Knowledge Book · Chapter ${ROM[q.ch - 1]}</div><div class="page">
      <div style="display:flex;gap:10px;align-items:center"><div style="font-size:44px">${icon(q)}</div><div><h3>${esc(q.show)}</h3><div class="sub">${esc(q.who)} · restored ${d.toLocaleDateString()}</div></div></div>
      ${m.img ? `<img src="${m.img}" alt="my experiment">` : `<div style="text-align:center;font-size:60px;margin:6px 0">${icon(q)}</div>`}
      <div class="sub">🧪 My experiment: ${esc((q.make && q.make.title) || "")}</div>
      <div class="q" data-say="${esc(q.say)}"><small>🎤 What I learned</small>🔊 ${esc(q.say)}</div>
      ${q.card ? `<div class="q" data-say="${esc(q.card)}"><small>🎴 Knowledge card</small>🔊 ${esc(q.card)}</div>` : ""}
      ${m.words && m.words.length ? `<div class="sub" style="margin-top:6px">📘 New words</div><div class="chips">${m.words.map(([w, p, v]) => `<span data-say="${esc(w)}" title="${esc(v || "")}">${p || ""} ${esc(w)}</span>`).join("")}</div>` : ""}
      ${gifts.length ? `<div class="sub" style="margin-top:6px">🎁 Gifts</div><div class="chips">${gifts.map(k => { const it = ITEMS[k] || {}; return `<span style="${have(k) ? "" : "opacity:.35"}">${it.icon || "🎁"} ${esc(it.name || k)}</span>`; }).join("")}</div>` : ""}
      <div class="sub" style="margin-top:8px">📖 ${esc(st.title || "Story")} <button class="ev-btn alt" data-x="vi" style="font-size:11px;padding:1px 8px">🇻🇳</button> <button class="ev-btn alt" data-x="read" style="font-size:11px;padding:1px 8px">🔊 Read</button></div>
      <div class="story">${st.en.map((l, k) => `<p data-say="${esc(l)}">${esc(l)}${viOn ? `<span class="v">${esc(st.vi[k] || "")}</span>` : ""}</p>`).join("")}</div></div>
      <div class="row"><button class="ev-btn ok" data-x="pic">📸 Save picture</button></div>${nav}`;
  }
  function wire(el) {
    el.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = +b.dataset.tab; draw(); });
    el.querySelectorAll("[data-id]").forEach(b => b.onclick = () => { cur = b.dataset.id; draw(); });
    el.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { if (b.dataset.go) { cur = b.dataset.go; draw(); } });
    el.querySelectorAll("[data-test]").forEach(b => b.onclick = () => TESTER.quest(cur, +b.dataset.test));
    el.querySelectorAll("[data-say]").forEach(b => b.onclick = () => say(b.dataset.say));
    el.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { const x = b.dataset.x;
      if (x === "close") close(); if (x === "index") { cur = null; draw(); } if (x === "vi") { viOn = !viOn; draw(); }
      if (x === "read") { const q = QUESTS[cur]; say((q.story && q.story.en || []).join(" ")); } if (x === "pic") picture(cur); });
  }
  /* 📸 ảnh dọc 9:16 để khoe: tên người chơi, danh nhân, ảnh thí nghiệm, câu đã học – tải về máy */
  function picture(id) {
    const q = QUESTS[id], m = load()[id] || {}, W = 1080, H = 1920, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1b2340"); g.addColorStop(1, "#3a2a5a"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 120; i++) { x.fillStyle = "rgba(255,255,255," + (0.2 + (i % 5) * 0.12) + ")"; x.fillRect((i * 97.3) % W, (i * 151.7) % H, 3, 3); }
    x.fillStyle = "#f7efdc"; x.beginPath(); x.roundRect ? x.roundRect(70, 260, W - 140, 1420, 40) : x.rect(70, 260, W - 140, 1420); x.fill();
    x.textAlign = "center"; x.fillStyle = "#ffc94a"; x.font = "bold 54px system-ui"; x.fillText("EnglishVerse · Knowledge Book", W / 2, 150);
    x.fillStyle = "#fff"; x.font = "40px system-ui"; x.fillText((typeof myName !== "undefined" && myName ? myName : "I") + " restored a great mind!", W / 2, 215);
    x.font = "150px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',system-ui"; x.fillText(icon(q), W / 2, 460);
    x.fillStyle = "#3a2a10"; x.font = "bold 76px Georgia"; x.fillText(q.show, W / 2, 580); x.font = "34px system-ui"; x.fillStyle = "#7a6440"; x.fillText("Chapter " + ROM[q.ch - 1] + " · " + CH[q.ch - 1], W / 2, 635);
    const wrap = (t, y, size, col, font) => { x.fillStyle = col; x.font = (font || "italic ") + size + "px Georgia"; const words = t.split(" "); let line = "", yy = y;
      words.forEach(w => { if (x.measureText(line + w).width > W - 260) { x.fillText(line.trim(), W / 2, yy); line = ""; yy += size * 1.3; } line += w + " "; }); x.fillText(line.trim(), W / 2, yy); return yy; };
    const finish = () => { let y = wrap("“" + q.say + "”", 1310, 58, "#3a2a10"); if (q.card) wrap(q.card, y + 100, 40, "#7a6440", "");
      x.fillStyle = "#ffc94a"; x.font = "bold 40px system-ui"; x.fillText("🎓 Learn English with great minds", W / 2, 1800);
      const a = document.createElement("a"); a.download = "knowledge-" + id + ".png"; a.href = c.toDataURL("image/png"); document.body.appendChild(a); a.click(); a.remove();
      if (typeof flash === "function") flash("📸 Saved! / Đã lưu ảnh vào máy", 1800); };
    if (m.img) { const im = new Image(); im.onload = () => { const w = W - 260, h = w * im.height / im.width; x.fillStyle = "#fff"; x.fillRect(120, 690, w + 20, h + 20); x.drawImage(im, 130, 700, w, h); finish(); }; im.onerror = finish; im.src = m.img; } else finish();
  }
  addEventListener("load", () => setTimeout(() => {   // nút 📘 bên phải nút 🌟 Skills
    const ref = document.getElementById("skBtn") || document.getElementById("bagBtn"); if (!ref) return;
    const b = document.createElement("button"), cs = getComputedStyle(ref), r = ref.getBoundingClientRect(); b.id = "kbBtn"; b.textContent = "📘"; b.title = "Knowledge Book";
    ["background", "border", "borderRadius", "boxShadow", "color", "fontSize", "padding", "width", "height"].forEach(k => b.style[k] = cs[k]);
    b.style.position = "fixed"; b.style.zIndex = cs.zIndex || 5; b.style.top = cs.top; b.style.left = (r.right + 10) + "px"; b.style.minWidth = r.width + "px"; b.style.height = r.height + "px";
    b.onclick = e => { e.stopPropagation(); open(); }; document.body.appendChild(b);
  }, 2200));
  return { open, close, keep, done };
})();
