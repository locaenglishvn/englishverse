/* EnglishVerse – QA ĐƯỜNG ĐI NHIỆM VỤ DANH NHÂN. Chạy:  node tools/qa/quests.js          (tất cả nhiệm vụ trong QUESTS)
                                                        node tools/qa/quests.js ltv curie (chỉ vài nhiệm vụ, theo mã)
   Phần A – kiểm tra tĩnh từng nhiệm vụ (dò đường lưới 0,4 m như tools/qa/run.js mục 3):
     find "ask": NPC có trong LESSONS, đúng nơi (place), tới được · find "pick": chỗ nhặt không bị chắn, tới được từ cửa, đứng trong tầm nearSpot (< 1,8 m)
     find "drop": mã quái có trong QUEST_MON · make.at: STATIONS[at] tồn tại, không bị chắn, tới được · mọi item / Trang ghi chép có trong ITEMS.
   Phần B – chạy thử THẬT 3 nhiệm vụ mẫu (ltv, pasteur, armstrong): nhận → gặp tượng → lấy đủ 3 mảnh (dịch chuyển người chơi tới đúng chỗ, xác nhận
     QUEST.nearSpot() === chỗ bấm của plan() rồi mới bấm) → trạm thí nghiệm → tới bước "Tell the Collector". Thí nghiệm (mini-game riêng) chỉ MỞ thử rồi
     đóng, sau đó đặt thẳng nhịp 4 như khi làm xong. Mảnh "drop": quái chưa có mô hình → xin bản sao ở Collector; có rồi → cấp thẳng bằng addItem.
   Lỗi DỮ LIỆU (toạ độ sai, NPC sai) chỉ được báo kèm gợi ý toạ độ trống gần nhất – công cụ này không sửa quests.js. Exit code 1 nếu có ❌. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), ONLY = process.argv.slice(2).filter(a => a[0] !== '-'), SAMPLES = ['ltv', 'pasteur', 'armstrong'];
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.gltf': 'model/gltf+json', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream', '.jpg': 'image/jpeg' };
const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let fails = 0;

/* ---------- chạy trong trình duyệt: phần A ---------- */
async function staticChecks(only) {
  const fr = () => new Promise(r => requestAnimationFrame(r)), ST = 0.4, out = {}, jobs = {};
  const add = (id, ok, msg) => (out[id] = out[id] || []).push([ok, msg]);
  const job = (pl, fn) => (jobs[pl || ''] = jobs[pl || ''] || []).push(fn);
  const f1 = n => Math.round(n * 10) / 10;
  function freeNear(x, z, rmax, okFn) {   // ô trống gần nhất (không chắn) để gợi ý toạ độ đúng
    let best = null; for (let r = 0.4; r <= rmax; r += 0.4) for (let a = 0; a < 24; a++) { const X = x + Math.cos(a / 24 * 6.283) * r, Z = z + Math.sin(a / 24 * 6.283) * r; if (!blocked(X, Z) && (!okFn || okFn(X, Z))) { best = [X, Z]; break; } if (best) break; } return best; }
  const ring = (x, z, r0, r1) => { for (let r = r0; r <= r1; r += 0.4) for (let a = 0; a < 16; a++) if (!blocked(x + Math.cos(a / 16 * 6.283) * r, z + Math.sin(a / 16 * 6.283) * r)) return true; return false; };
  const wild = (x, z) => { try { const s = typeof WILDS !== 'undefined' && WILDS.sectorAt && WILDS.sectorAt(x, z); return s ? 'vùng hoang dã ' + (s.dir || '') + ' vòng ' + s.ring : (x < -360 || x > 150 || Math.abs(z) > 150) ? 'ngoài thành phố' : 'trong thành phố'; } catch (e) { return '?'; } };
  Object.keys(QUESTS).filter(id => !only.length || only.includes(id)).forEach(id => {
    const q = QUESTS[id];
    q.find.forEach((f, i) => {
      const tag = 'mảnh ' + (i + 1) + ' (' + f.how + ' ' + f.item + ')';
      if (!ITEMS[f.item]) add(id, false, tag + ': item không có trong ITEMS');
      if (f.how === 'ask') {
        const L = LESSONS.find(l => l.name === f.npc);
        if (!L) { add(id, false, tag + ': NPC "' + f.npc + '" không có trong LESSONS'); return; }
        const where = L.inPlace ? L.inPlace.id : null;
        if (f.place && where !== f.place) { add(id, false, tag + ': NPC ' + f.npc + ' đứng ở ' + (where || 'ngoài trời') + ', quests.js ghi place "' + f.place + '"'); return; }
        if (!f.place && where) { add(id, false, tag + ': NPC ' + f.npc + ' đứng trong "' + where + '" nhưng quests.js không ghi place (gợi ý: place "' + where + '")'); return; }
        if (f.place) job(f.place, e => { const ok = e.near(L.x, L.z, 2.4); add(id, ok, tag + ': NPC ' + f.npc + ' trong ' + f.place + (ok ? ' – tới được' : ' – KHÔNG tới được (cách ô đi được ≥ 2,4 m)')); });
        else job('', () => { const ok = ring(L.x, L.z, 0.8, 2.4); add(id, ok, tag + ': NPC ' + f.npc + ' ngoài trời (' + f1(L.x) + ', ' + f1(L.z) + ')' + (ok ? ' – đứng cạnh được' : ' – bị vật cản vây quanh')); });
      } else if (f.how === 'pick' && f.place) {
        if (!CITY.find(c => c.id === f.place)) { add(id, false, tag + ': nơi "' + f.place + '" không có trong CITY'); return; }
        job(f.place, e => { const x = e.R.cx + f.rx, z = e.R.cz + f.rz, b = blocked(x, z), ok = !b && e.near(x, z, 0.5), s = !ok && e.suggest(x, z);
          add(id, ok, tag + ': ' + f.place + ' (rx ' + f.rx + ', rz ' + f.rz + ')' + (ok ? ' – đứng được, tới được' : (b ? ' – BỊ CHẮN' : ' – KHÔNG tới được') + (s ? '; gợi ý rx ' + f1(s[0] - e.R.cx) + ', rz ' + f1(s[1] - e.R.cz) : ''))); });
      } else if (f.how === 'pick') {
        job('', () => { const b = blocked(f.x, f.z), ok = !b, near = ring(f.x, f.z, 0.4, 1.5), s = b && freeNear(f.x, f.z, 4);
          add(id, ok && near, tag + ': ngoài trời (' + f.x + ', ' + f.z + ') · ' + wild(f.x, f.z) + (ok && near ? ' – đứng được' : (b ? ' – BỊ CHẮN' : ' – bị vây') + (s ? '; gợi ý x ' + f1(s[0]) + ', z ' + f1(s[1]) : ''))); });
      } else if (f.how === 'drop') {
        if (!QUEST_MON[f.mon]) add(id, false, tag + ': mã quái "' + f.mon + '" không có trong QUEST_MON');
        else add(id, true, tag + ': quái ' + QUEST_MON[f.mon][0] + ' (' + QUEST_MON[f.mon][1] + ')' + (QUEST.monReady(f.mon) ? ' – đã có mô hình' : ' – chưa có mô hình (xin bản sao)'));
      } else add(id, false, tag + ': how không hợp lệ');
    });
    if (!ITEMS[q.note]) add(id, false, 'Trang ghi chép "' + q.note + '" không có trong ITEMS');
    const at = q.make && q.make.at;
    if (at) {
      if (!CITY.find(c => c.id === at)) add(id, false, 'make.at "' + at + '": không có trong CITY');
      else if (!STATIONS[at]) add(id, false, 'make.at "' + at + '": STATIONS["' + at + '"] chưa được nội thất đặt');
      else job(at, e => { const S = STATIONS[at], b = blocked(S.x, S.z), ok = !b && e.near(S.x, S.z, 0.5), s = !ok && e.suggest(S.x, S.z);
        add(id, ok, 'trạm thí nghiệm ' + at + ' (rx ' + f1(S.x - e.R.cx) + ', rz ' + f1(S.z - e.R.cz) + ')' + (ok ? ' – đứng được, tới được' : (b ? ' – BỊ CHẮN' : ' – KHÔNG tới được') + (s ? '; gợi ý rx ' + f1(s[0] - e.R.cx) + ', rz ' + f1(s[1] - e.R.cz) : ''))); });
    } else add(id, !!STATIONS.archive, 'make không có at → dùng Grand Archive' + (STATIONS.archive ? '' : ' (STATIONS.archive chưa có)'));
  });
  // chạy các việc cần đứng trong phòng: ngoài trời trước, rồi từng phòng (dò đường từ chỗ đứng khi vào)
  if (room) exitRoom();
  for (const pl of Object.keys(jobs).sort()) {
    let ent = null;
    if (pl) { const P = CITY.find(c => c.id === pl); if (room) { try { exitRoom(); } catch (e) { room = null; } } enterRoom(P); await fr(); await fr(); const R = room, key = (x, z) => Math.round((x - R.cx) / ST) + ',' + Math.round((z - R.cz) / ST), seen = new Set(), q = [[player.position.x, player.position.z]]; seen.add(key(...q[0]));
      while (q.length) { const [x, z] = q.pop(); [[ST, 0], [-ST, 0], [0, ST], [0, -ST]].forEach(([dx, dz]) => { const nx = x + dx, nz = z + dz, k = key(nx, nz); if (!seen.has(k) && !blocked(nx, nz)) { seen.add(k); q.push([nx, nz]); } }); }
      const near = (x, z, r) => { const n = Math.ceil(r / ST); for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) if (Math.hypot(a, b) * ST <= r + 1e-6 && seen.has(key(x + a * ST, z + b * ST))) return true; return false; };
      ent = { R, near, suggest: (x, z) => { let best = null, bd = 1e9; seen.forEach(k => { const [i, j] = k.split(',').map(Number), X = R.cx + i * ST, Z = R.cz + j * ST, d = Math.hypot(X - x, Z - z); if (d < bd) { bd = d; best = [X, Z]; } }); return best; } }; }
    else if (room) { try { exitRoom(); } catch (e) { room = null; } }
    jobs[pl].forEach(fn => fn(ent));
  }
  if (room) { try { exitRoom(); } catch (e) { room = null; } }
  return out;
}

/* ---------- chạy trong trình duyệt: phần B (chạy thử thật 1 nhiệm vụ) ---------- */
async function playQuest(id) {
  const log = [], fr = () => new Promise(r => requestAnimationFrame(r)), sleep = ms => new Promise(r => setTimeout(r, ms)), ST = 0.4;
  const q = QUESTS[id], step = (ok, msg) => { log.push([ok, msg]); return ok; };
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 9000)) { try { if (fn()) return true; } catch (e) {} await sleep(60); } return false; };
  const btn = (re, sel) => [...document.querySelectorAll(sel || '#qIn button')].find(b => re.test(b.textContent));
  const clickWhen = async (re, sel) => { if (!(await waitFor(() => btn(re, sel)))) return false; btn(re, sel).click(); return true; };
  const beat = () => (save.quests.st[id] || {}).b || 0, has = it => (save.items[it] || 0) > 0;
  const refresh = () => { QUEST.tick(1, 0); return QUEST.plan(); };   // ép cập nhật gợi ý (bình thường 0,4 giây một lần)
  const reachCache = {};
  async function enterPlace(pl) {   // vào đúng phòng (hoặc ra ngoài trời nếu pl = null) và dựng bản đồ ô đi được
    if (!pl || pl === 'wild') { if (room) { try { exitRoom(); } catch (e) { room = null; } } return null; }
    if (!room || room.P.id !== pl) { if (room) { try { exitRoom(); } catch (e) { room = null; } } enterRoom(CITY.find(c => c.id === pl)); await fr(); await fr(); }
    if (reachCache[pl]) return reachCache[pl];
    const R = room, key = (x, z) => Math.round((x - R.cx) / ST) + ',' + Math.round((z - R.cz) / ST), seen = new Set(), s = [[player.position.x, player.position.z]]; seen.add(key(...s[0]));
    while (s.length) { const [x, z] = s.pop(); [[ST, 0], [-ST, 0], [0, ST], [0, -ST]].forEach(([dx, dz]) => { const nx = x + dx, nz = z + dz, k = key(nx, nz); if (!seen.has(k) && !blocked(nx, nz)) { seen.add(k); s.push([nx, nz]); } }); }
    return reachCache[pl] = { R, seen, cell: (x, z, r) => { let best = null, bd = r; seen.forEach(k => { const [i, j] = k.split(',').map(Number), X = R.cx + i * ST, Z = R.cz + j * ST, d = Math.hypot(X - x, Z - z); if (d <= bd) { bd = d; best = [X, Z]; } }); return best; } };
  }
  async function goTo(p, what) {   // dịch chuyển người chơi tới đúng chỗ của plan p; trả true nếu nearSpot() === p.spot
    const ent = await enterPlace(p.place), tx = p.mark ? p.mark.position.x : p.x, tz = p.mark ? p.mark.position.z : p.z, rad = p.mark ? 2.4 : 0.5;
    let pos = null;
    if (ent) pos = ent.cell(tx, tz, rad); else if (!blocked(tx, tz)) pos = [tx, tz]; else { for (let r = 0.4; r < 2.4 && !pos; r += 0.4) for (let a = 0; a < 16 && !pos; a++) { const X = tx + Math.cos(a / 16 * 6.283) * r, Z = tz + Math.sin(a / 16 * 6.283) * r; if (!blocked(X, Z)) pos = [X, Z]; } }
    if (!pos) return step(false, what + ': không có ô đi được trong ' + rad + ' m quanh (' + tx.toFixed(1) + ', ' + tz.toFixed(1) + ')');
    player.position.set(pos[0], 0, pos[1]); await fr(); const pl = refresh(), ns = QUEST.nearSpot();
    return step(!!ns && ns === pl.spot, what + ': nearSpot() ' + (ns ? (ns === pl.spot ? 'đúng chỗ bấm "' + ns.label + '"' : 'trả chỗ khác') : 'null (đứng cách ' + Math.hypot(player.position.x - tx, player.position.z - tz).toFixed(1) + ' m)'));
  }
  const overlayOpen = () => document.getElementById('qOver').style.display === 'flex';
  const closeOverlay = async () => { const l = btn(/Later|OK|Thank/i, '#qRow .ev-btn'); if (l) l.click(); await waitFor(() => !overlayOpen(), 3000); if (overlayOpen()) { document.getElementById('qOver').style.display = 'none'; talking = false; } };
  // --- chuẩn bị ---
  save.level = 99; save.items = {}; save.quests = { cur: null, st: {}, done: {} };
  Object.keys(QUESTS).some(k => { if (k === id) return true; save.quests.done[k] = 1; return false; });   // plan() nhận nhiệm vụ CHƯA XONG đầu tiên → coi các nhiệm vụ trước là đã xong if (room) { try { exitRoom(); } catch (e) { room = null; } }
  const first = refresh(); step(!!first && !!first.spot && first.place === 'archive', 'chưa nhận: gợi ý dẫn tới Collector ở archive');
  // 1. NHẬN
  const co = LESSONS.find(l => l.name === 'The Knowledge Collector – Archive Keeper');
  if (!(await goTo(first, 'nhận nhiệm vụ'))) return log;
  first.spot.fn();
  const right = q.give.choices.find(c => c[1])[0];
  if (!step(await clickWhen(new RegExp('^' + right.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$'), '#qCh button'), 'bấm câu trả lời đúng khi nhận')) return log;
  if (!step(await waitFor(() => save.quests.cur === id), 'nhận xong: save.quests.cur = ' + id)) return log;
  await closeOverlay();
  // 2. GẶP (hỏi đúng tượng)
  let pl = refresh(); step(pl && pl.place === 'scholars', 'gợi ý nhịp 1 dẫn tới Đền Danh Nhân');
  QUEST.onStatue({ name: q.who });
  if (!step(await clickWhen(new RegExp('^' + q.meet.ask.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$'), '#qCh button'), 'bấm câu hỏi đúng ở tượng')) return log;
  if (!step(await clickWhen(/I will help you/i, '#qRow .ev-btn'), 'danh nhân hiện lời nhờ giúp')) return log;
  if (!step(await waitFor(() => beat() === 2), 'sang nhịp 2 (Tìm)')) return log;
  await closeOverlay();
  // 3. TÌM 3 mảnh
  for (let n = 0; n < q.find.length; n++) {
    pl = refresh(); const f = q.find.find(f => !has(f.item));
    if (!f) break;
    if (!step(!!pl && /Find 3/.test(pl.text), 'mảnh ' + (n + 1) + ' (' + f.how + ' ' + f.item + '): plan() ở nhịp Tìm')) return log;
    if (f.how === 'drop' && QUEST.monReady(f.mon)) { addItem(save.items, BAG_SIZE, f.item); step(true, 'mảnh ' + (n + 1) + ' (drop ' + f.mon + '): quái đã có mô hình → cấp thẳng bằng addItem'); continue; }
    if (!pl.spot) { step(false, 'mảnh ' + (n + 1) + ' (' + f.how + '): plan() không có chỗ bấm (spot) – NPC/ chỗ nhặt thiếu?'); return log; }
    if (!(await goTo(pl, 'mảnh ' + (n + 1) + ' (' + f.how + ' ' + f.item + ')'))) return log;
    pl.spot.fn();
    if (!step(await clickWhen(/Take it|Thank you/i, '#qRow .ev-btn'), 'mảnh ' + (n + 1) + ': hộp thoại có nút nhận')) return log;
    if (!step(await waitFor(() => has(f.item)), 'mảnh ' + (n + 1) + ': đã vào túi ' + f.item)) return log;
    await closeOverlay();
  }
  // 4. LÀM (thí nghiệm ở trạm)
  pl = refresh(); const at = (q.make && q.make.at) || 'archive';
  if (!step(!!pl && /experiment/i.test(pl.text) && pl.place === at, 'nhịp 3: plan() dẫn tới trạm thí nghiệm ở ' + at + (pl ? ' (plan.place = ' + pl.place + ')' : ''))) return log;
  if (!(await goTo(pl, 'trạm thí nghiệm ' + at))) return log;
  pl.spot.fn(); step(await waitFor(() => overlayOpen() && document.querySelector('#qIn h2')), 'thí nghiệm "' + (q.make.title || '') + '" mở được');
  await closeOverlay();
  q.find.forEach(f => takeItem(save.items, f.item)); save.quests.st[id].b = 4; saveNow();   // như makeDone() sau khi chơi xong mini-game
  // 5. NÓI (tới Collector)
  pl = refresh(); if (!step(!!pl && /Tell the Collector/.test(pl.text), 'nhịp 4: plan() = "Tell the Collector"')) return log;
  if (!(await goTo(pl, 'báo Collector'))) return log;
  pl.spot.fn(); step(await waitFor(() => overlayOpen() && /Tell/.test(document.querySelector('#qIn .kick').textContent)), 'bước "Tell the Collector" mở được (dừng ở đây)');
  await closeOverlay(); save.quests = { cur: null, st: {}, done: {} };
  return log;
}

server.listen(0, async () => {
  const port = server.address().port, b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 900, height: 600 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/supabase|websocket|realtime|Failed to load resource/i.test(m.text())) errs.push(m.text()); });
  await p.addInitScript(() => { try { localStorage.setItem('ev_name', 'QA'); localStorage.setItem('ev_qa', '1'); } catch (e) {} });
  await p.goto('http://localhost:' + port + '/index.html'); await p.waitForTimeout(5000);
  await p.evaluate(() => { save.metEcho = 1; });
  const ids = await p.evaluate(() => Object.keys(QUESTS)), pick = ONLY.length ? ids.filter(i => ONLY.includes(i)) : ids;
  console.log('A. KIỂM TRA TĨNH ' + pick.length + ' nhiệm vụ');
  const res = await p.evaluate(staticChecks, ONLY);
  let bad = 0;
  for (const id of pick) { const r = res[id] || [], x = r.filter(c => !c[0]); console.log((x.length ? '❌' : '✅') + ' ' + id + (x.length ? '' : ' (' + r.length + ' kiểm tra)')); x.forEach(c => console.log('     ❌ ' + c[1])); bad += x.length; if (process.env.QA_VERBOSE) r.filter(c => c[0]).forEach(c => console.log('     ✅ ' + c[1])); }
  fails += bad;
  console.log('\nB. CHẠY THỬ THẬT');
  for (const id of (ONLY.length ? SAMPLES.filter(i => ONLY.includes(i)) : SAMPLES)) {
    const log = await p.evaluate(playQuest, id); const x = log.filter(c => !c[0]);
    console.log((x.length ? '❌' : '✅') + ' ' + id + ' (' + log.length + ' bước' + (x.length ? ', dừng ở lỗi' : '') + ')'); x.forEach(c => console.log('     ❌ ' + c[1])); if (process.env.QA_VERBOSE) log.filter(c => c[0]).forEach(c => console.log('     ✅ ' + c[1])); fails += x.length;
  }
  console.log('\nLỖI JAVASCRIPT'); if (errs.length) { errs.slice(0, 10).forEach(e => { console.log('  ❌ ' + e); fails++; }); } else console.log('  ✅ không có lỗi');
  console.log('\nKẾT QUẢ: ' + (fails ? '❌ TRƯỢT – ' + fails + ' lỗi' : '✅ ĐẠT')); await b.close(); server.close(); process.exit(fails ? 1 : 0);
});
