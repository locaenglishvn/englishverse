/* EnglishVerse – QA THÍ NGHIỆM RIÊNG (parts/quests/labs*.js). Chạy: node tools/qa/labs.js [id …]
   Với mỗi nhiệm vụ có LABS[id]: đặt nhiệm vụ ở nhịp 🧪 LÀM, mở thí nghiệm, chụp ảnh tools/qa/out/lab-<id>.png, kiểm tra không lỗi JS,
   có canvas, có câu hướng dẫn tiếng Anh, có nút "Later" đóng được. (Chơi trọn từng thí nghiệm: tự viết script riêng, xem chuẩn trong labs.js.) */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), OUT = path.join(__dirname, 'out'), ONLY = process.argv.slice(2);
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200); fs.createReadStream(f).pipe(r); });
srv.listen(0, async () => {
  fs.mkdirSync(OUT, { recursive: true }); let fails = 0;
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 420, height: 860 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/supabase|websocket|realtime|Failed to load resource/i.test(m.text())) errs.push(m.text()); });
  await p.addInitScript(() => { localStorage.setItem('ev_name', 'QA'); localStorage.setItem('ev_qa', '1'); });
  await p.goto('http://localhost:' + srv.address().port + '/index.html'); await p.waitForTimeout(6000);
  const ids = await p.evaluate(`Object.keys(QUESTS).filter(id => LABS[id])`), list = ONLY.length ? ids.filter(i => ONLY.includes(i)) : ids;
  console.log('Thí nghiệm riêng: ' + ids.length + '/36 (' + ids.join(', ') + ')');
  for (const id of list) {
    const n0 = errs.length;
    const r = await p.evaluate(`(() => { save.metEcho = 1; document.querySelectorAll('#dlg').forEach(e => e.style.display = 'none'); talking = false;
      save.level = 99; save.quests = { cur: "${id}", st: { "${id}": { b: 3 } }, done: {} }; QUEST.experiment(); return true; })()`).catch(e => (errs.push(e.message), false));
    await p.waitForTimeout(1500);
    const st = await p.evaluate(`({ cv: !!document.getElementById('qCv'), step: (document.getElementById('qStep') || {}).textContent || '', later: [...document.querySelectorAll('#qRow button')].some(b => /Later/.test(b.textContent)) })`);
    await p.screenshot({ path: path.join(OUT, 'lab-' + id + '.png') });
    await p.evaluate(`[...document.querySelectorAll('#qRow button')].find(b => /Later/.test(b.textContent))?.click()`);
    const bad = []; if (!r) bad.push('không mở được'); if (!st.cv) bad.push('không có canvas'); if (!/[A-Za-z]{3}/.test(st.step)) bad.push('thiếu câu hướng dẫn'); if (!st.later) bad.push('thiếu nút Later'); if (errs.length > n0) bad.push('lỗi JS: ' + errs.slice(n0).join(' | '));
    console.log((bad.length ? '❌ ' : '✅ ') + id + (bad.length ? ' – ' + bad.join('; ') : ' · ' + st.step.slice(0, 70)));
    if (bad.length) fails++;
  }
  console.log('\nKẾT QUẢ: ' + (fails ? '❌ TRƯỢT – ' + fails : '✅ ĐẠT') + ' · ảnh: tools/qa/out/lab-*.png'); await b.close(); srv.close(); process.exit(fails ? 1 : 0);
});
