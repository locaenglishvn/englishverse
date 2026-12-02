/* EnglishVerse – 🧪 NHÂN VẬT THỬ "Go go" của chủ dự án (01/12): đặt tên "Go go" (không phân biệt hoa thường / dấu cách) là mở khoá TOÀN BỘ để thử như người dùng:
   Lv.100, đủ EXP, 99.999 xu, CHẠY NHANH ×10 ngoài trời / ×3 trong nhà (01/12 đợt 4, vòng lặp index.html), học mọi chiêu (kể cả chiêu danh nhân / thần thoại), điểm kỹ năng thoải mái, nói chuyện được với mọi NPC (minLv), vào mọi nơi (Codebreak…),
   không bị cổng chương chặn; trong 📘 Sổ Tri Thức có nút "🧪 Test" để nhảy thẳng vào bất kỳ nhiệm vụ / thí nghiệm nào.
   Chỉ áp dụng cho đúng tên này, gọi 1 lần sau initCombat (index.html). */
const TESTER = { on: false };
function TESTER_INIT() {
  const n = (typeof myName !== "undefined" ? myName : "").trim().toLowerCase().replace(/\s+/g, "");
  if (n !== "gogo") return;
  TESTER.on = true;
  try {
    save.level = 100; if (typeof XP_CUM !== "undefined") score = Math.max(score, XP_CUM[100] || score); save.coins = Math.max(save.coins || 0, 99999);
    const C = save.combat = save.combat || {}; C.learned = C.learned || {}; C.skills = C.skills || {};
    if (typeof SKILLS !== "undefined") for (const id in SKILLS) { if (SKILLS[id].type !== "passive") C.learned[id] = 1; if (!C.skills[id] && SKILLS[id].type !== "passive") C.skills[id] = 1; }
    if (typeof spTotal === "function") spTotal = () => 9999;   // nâng chiêu thoải mái
    if (typeof saveNow === "function") saveNow(); if (typeof renderHud === "function") renderHud();
    setTimeout(() => { if (typeof flash === "function") flash("🧪 TEST MODE · Go go<div style='font-size:13px;font-weight:400'>Lv.100 · mọi chiêu · mọi NPC · chạy nhanh ×10 · 📘 Sổ Tri Thức có nút Test nhiệm vụ</div>", 3200); }, 2500);
  } catch (e) { console.warn("tester", e); }
}
/* nhảy thẳng vào nhiệm vụ: b = 1 (bắt đầu) hoặc 3 (thí nghiệm) */
TESTER.quest = function (id, b) {
  if (!TESTER.on || typeof QUESTS === "undefined" || !QUESTS[id]) return;
  save.quests = save.quests || { cur: null, st: {}, done: {} }; save.quests.cur = id; save.quests.st[id] = { b }; delete save.quests.done[id]; if (typeof saveNow === "function") saveNow();
  if (typeof KBOOK !== "undefined") KBOOK.close();
  if (b === 3 && typeof QUEST !== "undefined") setTimeout(() => QUEST.experiment(), 200);
  else if (typeof flash === "function") flash("🧪 Quest: " + QUESTS[id].show + " · xem ô Gợi ý tiếp theo", 2400);
};
