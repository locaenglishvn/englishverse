/* EnglishVerse – PHÁT HIỆN TRÌNH DUYỆT TRONG APP (15/12, kết quả trang kiểm tra loa + micro trên iPhone thật):
   bấm link trong Zalo / Facebook / Messenger / TikTok… thì trang mở trong TRÌNH DUYỆT RIÊNG của app đó. Ở đó iPhone KHÔNG cho
   nhận giọng (lỗi service-not-allowed) và máy đọc câu “đang đọc” mà không ra tiếng → game nói không nhận, nghe không có tiếng.
   Trang này hiện màn hình hướng dẫn mở bằng Safari (iPhone) / Chrome (Android). Dùng chung cho game + trang pilot (lam-bai, kiểm tra).
   Gọi: <script src=".../parts/ui/inapp.js"></script> (tự chạy). Thử: thêm ?inapp=1 vào link. */
(function () {
  const ua = navigator.userAgent || "", q = new URLSearchParams(location.search);
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const app = (ua.match(/Zalo|FBAN|FBAV|FB_IAB|Messenger|Instagram|Line\/|TikTok|musical_ly|BytedanceWebview|Telegram|Snapchat|MicroMessenger/i) || [""])[0];
  const webview = ios && !/Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);   // iPhone: WebView của app khác không có chữ "Safari/"
  const inApp = q.has("inapp") || !!app || webview || (android && /; wv\)/.test(ua));
  window.EV_INAPP = inApp ? (app || "app") : "";
  if (!inApp) return;
  let skip = false; try { skip = sessionStorage.getItem("ev_inapp_skip") === "1"; } catch (e) {}
  if (skip) return;
  const name = /Zalo/i.test(app) ? "Zalo" : /FB|Messenger/i.test(app) ? "Facebook / Messenger" : /TikTok|musical|Bytedance/i.test(app) ? "TikTok" : app || "ứng dụng này";
  const url = location.href.replace(/([?&])inapp=1&?/, "$1").replace(/[?&]$/, "");
  const safari = "x-safari-" + url;   // iPhone (iOS 17+): mở thẳng Safari
  const chrome = "intent://" + url.replace(/^https?:\/\//, "") + "#Intent;scheme=https;package=com.android.chrome;end";   // Android: mở thẳng Chrome
  function show() {
    const o = document.createElement("div"); o.id = "evInApp";
    o.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:18px;background:#0b1024;color:#fff;font:16px system-ui,-apple-system,sans-serif;text-align:center";
    o.innerHTML = "<div style='max-width:380px'><div style='font-size:46px'>🧭</div>" +
      "<p style='font-size:18px;font-weight:700;margin:6px 0'>Em đang mở trong " + name + "</p>" +
      "<p style='margin:6px 0;opacity:.9'>Trong " + name + ", <b>micro không nhận giọng</b> và <b>máy đọc không có tiếng</b>. Hãy mở bằng <b>" + (ios ? "Safari" : "Chrome") + "</b> nhé.</p>" +
      "<a id='evIaGo' href='" + (ios ? safari : chrome) + "' style='display:block;margin:14px 0 8px;padding:13px;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;text-decoration:none'>Mở bằng " + (ios ? "Safari" : "Chrome") + " ▸</a>" +
      "<p style='font-size:14px;opacity:.85;margin:8px 0'>Không mở được? Bấm <b>•••</b> (hoặc biểu tượng 🧭 / ↗) ở góc màn hình → <b>" + (ios ? "Mở bằng Safari / Open in Safari" : "Mở bằng trình duyệt / Open in browser") + "</b>.<br>Hoặc chép link rồi dán vào " + (ios ? "Safari" : "Chrome") + ":</p>" +
      "<button id='evIaCp' style='font:600 15px system-ui;padding:10px 16px;border:0;border-radius:8px;background:#343a5c;color:#fff'>📋 Chép link</button>" +
      "<p style='margin-top:18px'><button id='evIaNo' style='font:13px system-ui;background:none;border:0;color:#9aa0c0;text-decoration:underline'>Vẫn ở lại đây (micro sẽ không dùng được)</button></p></div>";
    document.body.appendChild(o);
    ["pointerdown", "touchstart", "keydown"].forEach(ev => o.addEventListener(ev, e => e.stopPropagation()));
    o.querySelector("#evIaCp").onclick = async () => {
      const b = o.querySelector("#evIaCp");
      try { await navigator.clipboard.writeText(url); b.textContent = "✓ Đã chép – dán vào " + (ios ? "Safari" : "Chrome"); }
      catch (e) { prompt("Chép link này:", url); }
    };
    o.querySelector("#evIaNo").onclick = () => { try { sessionStorage.setItem("ev_inapp_skip", "1"); } catch (e) {} o.remove(); };
  }
  if (document.body) show(); else addEventListener("DOMContentLoaded", show);
})();
