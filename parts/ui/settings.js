/* EnglishVerse – ⚙️ SETTINGS (chủ dự án chốt 01/12): MỌI cài đặt (âm thanh, …) gom vào 1 nút ⚙️, không để nút lẻ cạnh nút 🌟 Skills.
   Thêm cài đặt mới: SETTINGS.add({ id, icon, label, vi, get: () => bool, set: v => … }) – hiện thành 1 dòng bật/tắt trong bảng.
   Nút ⚙️ đứng ngay bên phải nút 🌟 Skills (cùng kiểu); nút 📘 Sổ Tri Thức đứng sau nút ⚙️. */
const SETTINGS = (function () {
  const list = []; let ui = false;
  const css = `#setOver{position:fixed;inset:0;z-index:38;display:none;align-items:center;justify-content:center;background:rgba(5,8,20,.6);padding:12px}
#setOver .ev-panel{width:min(100%,340px)} #setOver .ev-in{padding:14px;color:var(--ev-fg)}
#setOver .rowS{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 4px;border-bottom:1px solid rgba(255,255,255,.08);font:700 15px var(--ev-font,system-ui)}
#setOver .rowS small{display:block;font:500 12px system-ui;color:var(--ev-mut)}
#setOver .tg{width:54px;height:30px;border-radius:15px;border:0;background:#495057;position:relative;transition:background .2s}
#setOver .tg::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:left .2s}
#setOver .tg.on{background:#2f9e44} #setOver .tg.on::after{left:27px}`;
  function init() { if (ui) return; ui = true; const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const o = document.createElement("div"); o.id = "setOver"; o.innerHTML = '<div class="ev-panel"><div class="ev-in"><div class="ev-title">⚙️ Settings</div><div id="setList"></div><div style="text-align:right;margin-top:12px"><button class="ev-btn alt" id="setClose">Close</button></div></div></div>';
    document.body.appendChild(o); o.addEventListener("pointerdown", e => { if (e.target === o) close(); }); document.getElementById("setClose").onclick = close; }
  function refresh() { const L = document.getElementById("setList"); if (!L) return;
    L.innerHTML = list.map(s => `<div class="rowS"><div>${s.icon || ""} ${s.label}${s.vi ? `<small>${s.vi}</small>` : ""}</div><button class="tg ${s.get() ? "on" : ""}" data-id="${s.id}" aria-label="${s.label}"></button></div>`).join("");
    L.querySelectorAll(".tg").forEach(b => b.onclick = () => { const s = list.find(x => x.id === b.dataset.id); s.set(!s.get()); refresh(); }); }
  function open() { init(); refresh(); document.getElementById("setOver").style.display = "flex"; }
  function close() { const o = document.getElementById("setOver"); if (o) o.style.display = "none"; }
  addEventListener("load", () => setTimeout(() => {   // nút ⚙️ bên phải nút 🌟 Skills, cùng kiểu dáng
    const ref = document.getElementById("skBtn") || document.getElementById("bagBtn"); if (!ref) return;
    const b = document.createElement("button"), cs = getComputedStyle(ref), r = ref.getBoundingClientRect(); b.id = "setBtn"; b.textContent = "⚙️"; b.title = "Settings";
    ["background", "border", "borderRadius", "boxShadow", "color", "fontSize", "padding", "width", "height"].forEach(k => b.style[k] = cs[k]);
    b.style.position = "fixed"; b.style.zIndex = cs.zIndex || 5; b.style.top = cs.top; b.style.left = (r.right + 10) + "px"; b.style.minWidth = r.width + "px"; b.style.height = r.height + "px";
    b.onclick = e => { e.stopPropagation(); open(); }; document.body.appendChild(b);
  }, 1500));
  return { add: s => { list.push(s); refresh(); }, refresh, open, close };
})();
