/* EnglishVerse Pilot – PHIẾU HỎI (dùng chung cho lam-bai.html, test.html, tools/pilot/build-survey.js).
   ① Trải nghiệm (chỉ nhóm G, lần Sau, làm SAU bài nói): IMI tiểu thang Interest/Enjoyment (7 câu, Ryan & Deci) + SUS (Brooke, 1996, 10 câu) + 1 câu có/không.
   Bản dịch tiếng Việt do nhóm nghiên cứu soạn (đơn giản hoá cho học sinh) – nên nhờ người thứ 2 dịch ngược trước khi dùng; báo cáo trong bài:
   thang 5 mức (IMI gốc 7 mức), "this activity" = nhiệm vụ Voice Guard, SUS: "system" → "game".
   (Phiếu ④ FLCAS/WTC đã bỏ 15/12: can thiệp quá ngắn để lo âu / sẵn sàng nói thay đổi; để dành cho luận văn.)
   r: 1 = câu đảo chiều (tính điểm = 6 − x). Sửa câu ở đây thì sửa luôn bản giấy (node tools/pilot/build-survey.js). */
const PILOT_SURVEY = {
  s1: { title: "Em thấy game EnglishVerse thế nào?", when: ["post"], who: "G",
    parts: [
      { id: "imi", name: "Hứng thú (IMI – Interest/Enjoyment)", intro: "Nghĩ về lúc em chơi nhiệm vụ “Trở thành Voice Guard”.",
        scale: ["Hoàn toàn không đúng", "Không đúng", "Phân vân", "Đúng", "Rất đúng"],
        items: [
          { k: "i1", vi: "Em rất thích chơi trò này.", en: "I enjoyed doing this activity very much." },
          { k: "i2", vi: "Chơi trò này rất vui.", en: "This activity was fun to do." },
          { k: "i3", r: 1, vi: "Em thấy trò này chán.", en: "I thought this was a boring activity. (R)" },
          { k: "i4", r: 1, vi: "Trò này không làm em chú ý chút nào.", en: "This activity did not hold my attention at all. (R)" },
          { k: "i5", vi: "Em thấy trò này rất thú vị.", en: "I would describe this activity as very interesting." },
          { k: "i6", vi: "Em thấy trò này khá hay.", en: "I thought this activity was quite enjoyable." },
          { k: "i7", vi: "Trong lúc chơi, em nghĩ là mình thích trò này lắm.", en: "While I was doing this activity, I was thinking about how much I enjoyed it." }] },
      { id: "sus", name: "Dễ dùng (SUS)", intro: "Về cách dùng game (bấm, nói, đi lại, tìm đường…).",
        scale: ["Hoàn toàn không đồng ý", "Không đồng ý", "Phân vân", "Đồng ý", "Hoàn toàn đồng ý"],
        items: [
          { k: "u1", vi: "Em nghĩ em sẽ muốn chơi game này thường xuyên.", en: "I think that I would like to use this system frequently." },
          { k: "u2", vi: "Em thấy game này phức tạp quá mức cần thiết.", en: "I found the system unnecessarily complex." },
          { k: "u3", vi: "Em thấy game này dễ dùng.", en: "I thought the system was easy to use." },
          { k: "u4", vi: "Em nghĩ em cần người khác giúp thì mới dùng được game này.", en: "I think that I would need the support of a technical person to be able to use this system." },
          { k: "u5", vi: "Em thấy các phần trong game ăn khớp với nhau.", en: "I found the various functions in this system were well integrated." },
          { k: "u6", vi: "Em thấy game này có nhiều chỗ lộn xộn, không thống nhất.", en: "I thought there was too much inconsistency in this system." },
          { k: "u7", vi: "Em nghĩ hầu hết các bạn sẽ biết cách chơi game này rất nhanh.", en: "I would imagine that most people would learn to use this system very quickly." },
          { k: "u8", vi: "Em thấy game này rườm rà, khó dùng.", en: "I found the system very cumbersome to use." },
          { k: "u9", vi: "Em thấy rất tự tin khi chơi game này.", en: "I felt very confident using the system." },
          { k: "u10", vi: "Em phải học nhiều thứ rồi mới chơi được game này.", en: "I needed to learn a lot of things before I could get going with this system." }] }],
    yesno: { k: "more", vi: "Nếu được, em có muốn chơi tiếp game này không?" } }
};
/* Điểm: imi = trung bình 1–5 (đã đảo câu r); sus = 0–100 theo cách tính chuẩn (câu lẻ x−1, câu chẵn 5−x, tổng × 2,5). Thiếu câu → null. */
function pilotSurveyScore(sv, ans) {
  const out = {}; if (!ans) return out;
  sv.parts.forEach(p => {
    const xs = p.items.map(it => ans[it.k]);
    if (xs.some(x => !(x >= 1 && x <= 5))) { out[p.id] = null; return; }
    if (p.id === "sus") out.sus = xs.reduce((a, x, i) => a + (i % 2 === 0 ? x - 1 : 5 - x), 0) * 2.5;
    else out[p.id] = Math.round(p.items.reduce((a, it) => a + (it.r ? 6 - ans[it.k] : ans[it.k]), 0) / xs.length * 100) / 100;
  });
  if (sv.yesno && ans[sv.yesno.k]) out[sv.yesno.k] = ans[sv.yesno.k];
  return out;
}
if (typeof module !== "undefined") module.exports = { PILOT_SURVEY, pilotSurveyScore };
