/* EnglishVerse Pilot – PHIẾU HỎI (dùng chung cho lam-bai.html, test.html, tools/pilot/build-survey.js).
   ④ Cảm xúc khi nói (cả 2 nhóm, lần Trước + Sau, làm TRƯỚC bài nói): 10 câu về nói trong FLCAS (Horwitz, Horwitz & Cope, 1986)
     + 8 câu nói trong thang WTC trong lớp (MacIntyre, Baker, Clément & Conrod, 2001).
   ① Trải nghiệm (chỉ nhóm G, lần Sau, làm SAU bài nói): IMI tiểu thang Interest/Enjoyment (7 câu, Ryan & Deci) + SUS (Brooke, 1996, 10 câu) + 1 câu có/không.
   Bản dịch tiếng Việt do nhóm nghiên cứu soạn (đơn giản hoá cho học sinh) – nên nhờ người thứ 2 dịch ngược trước khi dùng; báo cáo trong bài:
   thang 5 mức cho mọi phần (IMI gốc 7 mức), "foreign language" → "tiếng Anh", SUS: "system" → "game".
   r: 1 = câu đảo chiều (tính điểm = 6 − x). Sửa câu ở đây thì sửa luôn bản giấy (node tools/pilot/build-survey.js). */
const PILOT_SURVEY = {
  s4: { title: "④ Em thấy thế nào khi nói tiếng Anh?", when: ["pre", "post"], who: "all",
    parts: [
      { id: "anx", name: "Lo âu khi nói (FLCAS)", intro: "Mỗi câu, em chọn mức đúng với em nhất. Không có câu trả lời đúng hay sai.",
        scale: ["Hoàn toàn không đúng", "Không đúng", "Phân vân", "Đúng", "Rất đúng"],
        items: [
          { k: "a1", vi: "Em không bao giờ thấy thật tự tin khi nói trong giờ học tiếng Anh.", en: "I never feel quite sure of myself when I am speaking in my foreign language class. (FLCAS 1)" },
          { k: "a2", vi: "Em bắt đầu hoảng khi phải nói tiếng Anh mà không được chuẩn bị trước.", en: "I start to panic when I have to speak without preparation in language class. (9)" },
          { k: "a3", r: 1, vi: "Em sẽ không thấy lo nếu được nói tiếng Anh với người nước ngoài.", en: "I would not be nervous speaking the foreign language with native speakers. (14, R)" },
          { k: "a4", r: 1, vi: "Em thấy tự tin khi nói trong giờ học tiếng Anh.", en: "I feel confident when I speak in foreign language class. (18, R)" },
          { k: "a5", vi: "Tim em đập mạnh khi sắp bị gọi lên nói trong giờ tiếng Anh.", en: "I can feel my heart pounding when I'm going to be called on in language class. (20)" },
          { k: "a6", vi: "Em rất ngại nói tiếng Anh trước mặt các bạn.", en: "I feel very self-conscious about speaking the foreign language in front of other students. (24)" },
          { k: "a7", vi: "Em thấy lo và rối khi đang nói trong giờ học tiếng Anh.", en: "I get nervous and confused when I am speaking in my language class. (27)" },
          { k: "a8", vi: "Em sợ các bạn sẽ cười khi em nói tiếng Anh.", en: "I am afraid that the other students will laugh at me when I speak the foreign language. (31)" },
          { k: "a9", r: 1, vi: "Em sẽ thấy thoải mái khi ở cạnh người nước ngoài nói tiếng Anh.", en: "I would probably feel comfortable around native speakers of the foreign language. (32, R)" },
          { k: "a10", vi: "Em thấy lo khi thầy/cô hỏi câu mà em chưa chuẩn bị trước.", en: "I get nervous when the language teacher asks questions which I haven't prepared in advance. (33)" }] },
      { id: "wtc", name: "Mức sẵn sàng nói (WTC)", intro: "Em có MUỐN nói bằng TIẾNG ANH trong những lúc sau không?",
        scale: ["Hầu như không bao giờ", "Ít khi", "Thỉnh thoảng", "Thường", "Hầu như luôn luôn"],
        items: [
          { k: "w1", vi: "Kể với cả nhóm về kỳ nghỉ hè của em.", en: "Speaking in a group about your summer vacation." },
          { k: "w2", vi: "Nói với thầy/cô về bài tập về nhà.", en: "Speaking to your teacher about your homework assignment." },
          { k: "w3", vi: "Một người lạ vào phòng và nói chuyện với em trước – em trò chuyện lại.", en: "A stranger enters the room you are in; would you have a conversation if he talked to you first?" },
          { k: "w4", vi: "Em không hiểu một bài phải làm – em hỏi lại để được hướng dẫn.", en: "You are confused about a task you must complete; ask for instructions/clarification." },
          { k: "w5", vi: "Nói chuyện với bạn trong lúc xếp hàng chờ.", en: "Talking to a friend while waiting in line." },
          { k: "w6", vi: "Đóng một vai trong một vở kịch.", en: "Be an actor in a play." },
          { k: "w7", vi: "Kể luật chơi của trò chơi em thích nhất.", en: "Describe the rules of your favorite game." },
          { k: "w8", vi: "Chơi một trò chơi bằng tiếng Anh (ví dụ cờ tỷ phú).", en: "Play a game in English, for example Monopoly." }] }] },
  s1: { title: "① Em thấy game EnglishVerse thế nào?", when: ["post"], who: "G",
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
/* Điểm: anx, wtc, imi = trung bình 1–5 (đã đảo câu r); sus = 0–100 theo cách tính chuẩn (câu lẻ x−1, câu chẵn 5−x, tổng × 2,5). Thiếu câu → null. */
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
