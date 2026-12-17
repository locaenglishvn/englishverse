/* EnglishVerse – TIẾT KIỆM BỘ NHỚ ĐỒ HOẠ (17/12).
   Chủ dự án báo: iPhone đang chọn nhân vật / đang chơi thì màn hình đen "A problem repeatedly occurred", hoặc tự tải lại trang.
   Đó là Safari đóng tab vì hết bộ nhớ. Đo bằng máy (Chromium, lúc vừa vào game): ~1.550 texture (ảnh dán lên mô hình), ước ~730 MB bộ nhớ đồ hoạ.
   Nguyên nhân chính: đèn đường, xe, bàn ghế, cây… cùng dùng 1 tấm ảnh atlas, nhưng mỗi file mô hình (.gltf) nạp ra 1 bản riêng → card đồ hoạ giữ hàng chục bản giống nhau.
   Cách sửa (không đụng code từng nơi):
   1) THREE.Cache bật: cùng đường dẫn ảnh → trình duyệt giải mã 1 lần.
   2) Sau khi nạp mỗi mô hình GLTF/GLB: texture nào trùng ảnh + trùng thông số với texture đã có → dùng chung texture cũ.
   3) Điện thoại: ảnh lớn hơn 1024 px tự thu về 1024 khi đưa lên card đồ hoạ (báo MAX_TEXTURE_SIZE = 1024 cho three.js).
   Phải nạp SAU lib/three.min.js + lib/GLTFLoader.js và TRƯỚC khi tạo renderer (index.html). Tắt để so sánh: thêm ?gpudiet=0 vào link. */
(function () {
  if (typeof THREE === "undefined" || /[?&]gpudiet=0/.test(location.search)) return;
  THREE.Cache.enabled = true;
  const MOBILE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (MOBILE) [window.WebGLRenderingContext, window.WebGL2RenderingContext].forEach(C => {
    if (!C || !C.prototype.getParameter) return; const get = C.prototype.getParameter;
    C.prototype.getParameter = function (p) { const v = get.call(this, p); return p === 0x0D33 ? Math.min(v, 1024) : v; };   // 0x0D33 = MAX_TEXTURE_SIZE
  });
  /* nhiều mô hình nạp CÙNG LÚC cùng 1 ảnh: bộ nhớ đệm của three.js chỉ có ảnh khi lần nạp đầu xong → các lần sau vẫn tải + giải mã riêng.
     Gộp: đang nạp đường dẫn đó thì chờ chung kết quả. */
  const IBL = THREE.ImageBitmapLoader && THREE.ImageBitmapLoader.prototype, ibl = IBL && IBL.load, pend = {};
  if (ibl) IBL.load = function (url, onLoad, onProgress, onError) {
    const key = url + "|" + JSON.stringify(this.options || {});
    if (pend[key]) { pend[key].push([onLoad, onError]); return; }
    pend[key] = [[onLoad, onError]];
    const end = (i, v) => { const L = pend[key] || []; delete pend[key]; L.forEach(f => { if (f[i]) try { f[i](v); } catch (e) { console.error(e); } }); };
    return ibl.call(this, url, v => end(0, v), onProgress, e => end(1, e));
  };
  const canon = new Map();   // ảnh → các texture đã dùng ảnh đó
  const same = (a, b) => a.flipY === b.flipY && a.wrapS === b.wrapS && a.wrapT === b.wrapT && a.encoding === b.encoding && a.magFilter === b.magFilter && a.minFilter === b.minFilter &&
    a.repeat.equals(b.repeat) && a.offset.equals(b.offset) && a.rotation === b.rotation && a.channel === b.channel;
  function dedup(root) {
    if (!root || !root.traverse) return;
    root.traverse(o => { if (!o.material) return; [].concat(o.material).forEach(m => { if (!m) return; for (const k in m) {
      const t = m[k]; if (!t || !t.isTexture || !t.image || k === "envMap") continue;
      const list = canon.get(t.image) || [], hit = list.find(x => same(x, t));
      if (hit) { if (hit !== t) { m[k] = hit; m.needsUpdate = true; } } else { list.push(t); canon.set(t.image, list); } } }); });
  }
  const P = THREE.GLTFLoader && THREE.GLTFLoader.prototype, parse = P && P.parse;
  if (parse) P.parse = function (data, path, onLoad, onError) {
    return parse.call(this, data, path, g => { try { dedup(g.scene); } catch (e) {} onLoad(g); }, onError);
  };
  window.GPU_DIET = { dedup, mobile: MOBILE };
})();
