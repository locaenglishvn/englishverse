/* EnglishVerse – 🛰️ BẢN ĐỒ NHÌN TỪ TRÊN TRỜI (01/12 đợt 4, chủ dự án: "bấm vô bản đồ tròn thì giống như mình zoom xa từ trên trời nhìn xuống, tên chỗ chữ nhỏ thôi").
   Bấm bản đồ nhỏ (ngoài trời, trong thành phố + vùng hoang dã): camera BAY THẲNG LÊN TRỜI (~1 giây, sương tan dần, nhà ở xa hiện ra),
   rồi mở bản đồ lớn bằng ẢNH CHỤP THẬT thế giới 3D nhìn thẳng từ trên xuống (máy ảnh vuông góc, chụp 3 × 3 ô 1024 điểm ảnh, ghép thành 1 ảnh).
   Ảnh được nhớ lại 2 phút (mở lại không phải chụp). Tên địa điểm + chấm NPC / mình / đích vẫn vẽ chồng lên như cũ (drawBig trong index.html), chữ nhỏ.
   Trong nhà, trong mê cung, ở khu văn hoá xa (vết rách): dùng bản đồ vẽ như cũ.
   Móc trong index.html: SKY_ALL (bỏ giới hạn tầm nhìn khi bay / chụp: updateCity, nature.js, wilds.js), SKYMAP.cam() trước khi vẽ khung, SKYMAP.open() khi bấm bản đồ nhỏ,
   drawBig dùng SKYMAP.img thay cho drawCity khi có ảnh. */
var SKY_ALL = false;
const SKYMAP = (function () {
  const N = 3, T = 1024, FLY = 1.0, TOP = 150;   // 3 × 3 ô · bay 1 giây lên cao 150 m
  let img = null, at = -1e9, fly = null;
  const inBig = () => { const p = player.position; return typeof BIG !== "undefined" && p.x > BIG.x0 && p.x < BIG.x0 + BIG.w && p.z > BIG.z0 && p.z < BIG.z0 + BIG.h; };
  const usable = () => !room && !maze && !creating && inBig();
  function forceLod() { try { lodT = 1; updateCity(0); } catch (e) {} }
  function shoot() {   // chụp ảnh nhìn thẳng từ trên xuống cả khung BIG
    const cv = document.createElement("canvas"); cv.width = cv.height = N * T; const ctx = cv.getContext("2d");
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 900); cam.up.set(0, 0, -1);
    const size = renderer.getSize(new THREE.Vector2()), pr = renderer.getPixelRatio(), bg = scene.background, fog = scene.fog, skyV = sky.visible, cl = clouds.map(c => c.visible);
    const tags = []; LESSONS.forEach(L => { if (L.tag) tags.push([L.tag, L.tag.visible]); if (L.mark) tags.push([L.mark, L.mark.visible]); });
    if (typeof others !== "undefined") for (const id in others) { const o = others[id]; if (o && o.tag) tags.push([o.tag, o.tag.visible]); }
    tags.forEach(([o]) => o.visible = false);
    scene.fog = null; sky.visible = false; clouds.forEach(c => c.visible = false); scene.background = new THREE.Color(0x6fae64);
    renderer.setPixelRatio(1); renderer.setSize(T, T, false);
    const cw = BIG.w / N, ch = BIG.h / N;
    try {
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const x0 = BIG.x0 + i * cw, z0 = BIG.z0 + j * ch;
        cam.left = -cw / 2; cam.right = cw / 2; cam.top = ch / 2; cam.bottom = -ch / 2; cam.updateProjectionMatrix();
        cam.position.set(x0 + cw / 2, 400, z0 + ch / 2); cam.lookAt(x0 + cw / 2, 0, z0 + ch / 2);
        renderer.render(scene, cam); ctx.drawImage(renderer.domElement, 0, 0, T, T, i * T, j * T, T, T);
      }
    } finally {
      renderer.setPixelRatio(pr); renderer.setSize(size.x, size.y, false);
      scene.fog = fog; sky.visible = skyV; clouds.forEach((c, k) => c.visible = cl[k]); scene.background = bg; tags.forEach(([o, v]) => o.visible = v);
    }
    img = cv; at = performance.now();
  }
  function open() {   // bấm bản đồ nhỏ: true = đã lo (bay lên rồi mở), false = để index.html mở bản đồ vẽ như cũ
    if (!usable()) return false;
    if (fly) return true;
    SKY_ALL = true; forceLod();
    fly = { t0: performance.now(), from: camera.position.clone(), fogN: scene.fog ? scene.fog.near : 0, fogF: scene.fog ? scene.fog.far : 0 };
    return true;
  }
  function finish() {
    try { if (!img || performance.now() - at > 120000) shoot(); } catch (e) { console.warn("skymap", e); img = null; }
    fly = null; SKY_ALL = false; forceLod(); camSnap = true;
    if (scene.fog && !room) scene.fog = outdoorFog();
    $("bigmap").style.display = "block"; if (img && bigZoom < 3.5) bigZoom = 3.5; drawBig();
  }
  function cam() {   // gọi mỗi khung ngay trước khi vẽ (ngoài trời): đang bay thì đặt camera
    if (!fly) return;
    if (!usable()) { fly = null; SKY_ALL = false; forceLod(); return; }
    const k = Math.min(1, (performance.now() - fly.t0) / 1000 / FLY), e = k * k * (3 - 2 * k), p = player.position;
    camera.position.set(fly.from.x + (p.x - fly.from.x) * e, fly.from.y + (TOP - fly.from.y) * e, fly.from.z + (p.z + 0.01 - fly.from.z) * e);
    camera.lookAt(p.x, 0, p.z);
    if (scene.fog) { scene.fog.near = fly.fogN + e * 400; scene.fog.far = fly.fogF + e * 900; }
    if (k >= 1 && !fly.done) { fly.done = true; setTimeout(finish, 0); }
  }
  return { open, cam, shoot, get img() { return usable() || room ? img : null; } };
})();
