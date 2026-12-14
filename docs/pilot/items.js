/* BÀI KIỂM TRA TRƯỚC / SAU – PILOT "TRỞ THÀNH VOICE GUARD" (dùng cho docs/pilot/test.html và bộ kit Word).
   24 mục, nói 1:1 với người chấm, ~4–5 phút / học sinh. Mỗi mục chấm 0 / 1 / 2.
   - 18 mục MỤC TIÊU = đúng 18 thẻ trong nhiệm vụ (voiceguard.js). Đổi thẻ trong game thì phải đổi ở đây.
   - 6 mục ĐỐI CHỨNG = cùng độ khó, cùng chủ đề, KHÔNG có trong nhiệm vụ → nếu mục tiêu tăng mà đối chứng không tăng thì tiến bộ là nhờ game, không phải nhờ quen bài kiểm tra.
   - Tình huống ở phần B, C viết KHÁC lời thoại trong game (đo khả năng dùng câu, không phải nhớ đúng cảnh trong game).
   Phần A dùng ảnh trong assets/cards/photos/ (cùng ảnh thẻ trong game – ghi rõ trong phần hạn chế của bài báo). */
const PILOT_TEST = {
  version: "VG-1 · 14/12/2026",
  sections: [
    { id: "A", name: "Từ vựng – nhìn hình, gọi tên", ask: "Examiner: “What is this?” (chỉ vào hình). Được hỏi lại 1 lần.",
      rule2: "Đúng từ (hoặc cụm từ), nghe hiểu được. Số ít / số nhiều, có hay không có “a / an / It's” đều được.",
      rule1: "Gần đúng: nói được một phần cụm từ (vd. “lamp” cho oil lamp, “gloves” cho work gloves), hoặc sai 1 âm nhưng vẫn nhận ra từ.",
      rule0: "Không nói, nói tiếng Việt, hoặc từ khác nghĩa.",
      items: [
        { id: "v:whistle", kind: "target", answer: "whistle", one: "whistler, wissle (sai âm nhưng nhận ra)" },
        { id: "v:binoculars", kind: "target", answer: "binoculars", one: "binocular, “bino…” (phần đầu rõ)" },
        { id: "v:raincoat", kind: "target", answer: "raincoat", one: "coat, rain jacket" },
        { id: "v:first aid kit", kind: "target", answer: "first aid kit", one: "first aid, aid kit, medicine box/kit" },
        { id: "v:water bottle", kind: "target", answer: "water bottle", one: "bottle" },
        { id: "v:padlock", kind: "target", answer: "padlock", one: "lock" },
        { id: "v:oil lamp", kind: "target", answer: "oil lamp", one: "lamp, lantern" },
        { id: "v:work gloves", kind: "target", answer: "work gloves", one: "gloves" },
        { id: "v:life ring", kind: "target", answer: "life ring", one: "ring, life buoy (2 điểm nếu nói đúng “lifebuoy”)" },
        { id: "v:traffic cone", kind: "target", answer: "traffic cone", one: "cone" },
        { id: "c:dust mask", kind: "control", answer: "dust mask", photo: "dust mask", one: "mask" },
        { id: "c:power bank", kind: "control", answer: "power bank", photo: "power bank", one: "battery, charger" },
        { id: "c:safety boots", kind: "control", answer: "safety boots", photo: "safety boots", one: "boots" },
        { id: "c:face shield", kind: "control", answer: "face shield", photo: "face shield", one: "shield, mask" }
      ] },
    { id: "B", name: "Câu nói – nghe tình huống, nói câu tiếng Anh", ask: "Người chấm đọc tình huống tiếng Việt, rồi hỏi: “Em nói gì bằng tiếng Anh?”",
      rule2: "Câu đủ ý, đúng ngữ pháp, nghe hiểu được (dạng rút gọn hay đầy đủ đều được; câu khác chữ nhưng đúng và tự nhiên cũng được 2).",
      rule1: "Hiểu được ý nhưng thiếu từ / sai ngữ pháp (vd. “Stay behind!”, “Be careful, it coming!”).",
      rule0: "Không nói, nói tiếng Việt, hoặc không hiểu được ý.",
      items: [
        { id: "p:Stay behind me!", kind: "target", pic: "🛡️", answer: "Stay behind me!", prompt: "Có một con quái đang tiến lại gần. Bạn của em rất sợ. Em bảo bạn: hãy đứng sau lưng mình.", one: "Stay behind! · Behind me! · Stand behind me (2)" },
        { id: "p:Cover your ears!", kind: "target", pic: "🙉", answer: "Cover your ears!", prompt: "Sắp có một tiếng nổ rất to. Em bảo cả nhóm: bịt tai lại!", one: "Cover ears! · Close your ears!" },
        { id: "p:Be careful, it's coming!", kind: "target", pic: "⚠️", answer: "Be careful, it's coming!", prompt: "Em thấy một con chó lớn đang chạy về phía bạn em. Em cảnh báo bạn: cẩn thận, nó đang tới!", one: "Be careful! (thiếu vế sau) · Careful, it coming!" },
        { id: "p:We need more light.", kind: "target", pic: "💡", answer: "We need more light.", prompt: "Căn phòng quá tối, cả nhóm không nhìn thấy gì. Em nói với nhóm: mình cần thêm ánh sáng.", one: "Need more light. · We need light. · We needs more light." },
        { id: "p:Let's work as a team.", kind: "target", pic: "🤝", answer: "Let's work as a team.", prompt: "Các bạn trong nhóm muốn làm bài một mình. Em rủ: mình cùng làm như một đội nhé.", one: "Let's work team. · Work as a team. · Let's together." },
        { id: "p:Mistakes help me learn.", kind: "target", pic: "🌱", answer: "Mistakes help me learn.", prompt: "Bạn em nói sai và thấy xấu hổ. Em nhắc bạn câu khẩu hiệu: lỗi sai giúp mình học.", one: "Mistakes help learn. · Mistake help me learn. (“…help you / us learn” đúng ngữ pháp = 2)" },
        { id: "c:Don't touch that button!", kind: "control", pic: "🔴", answer: "Don't touch that button!", prompt: "Em thấy một em nhỏ sắp bấm vào một cái nút lạ. Em bảo: đừng chạm vào cái nút đó!", one: "Don't touch! · No touch the button." }
      ] },
    { id: "C", name: "Câu hỏi – nghe tình huống, đặt câu hỏi", ask: "Người chấm đọc tình huống tiếng Việt, rồi hỏi: “Em hỏi thế nào bằng tiếng Anh?”",
      rule2: "Câu hỏi đủ ý, đúng trật tự từ của câu hỏi, nghe hiểu được.",
      rule1: "Hiểu được ý nhưng sai trật tự / thiếu từ (vd. “Which way we go?”, “How many monster?”).",
      rule0: "Không nói, nói tiếng Việt, không phải câu hỏi hoặc không hiểu được ý.",
      items: [
        { id: "q:Which way should we go?", kind: "target", pic: "🧭", answer: "Which way should we go?", prompt: "Cả nhóm đứng ở ngã ba, không biết đi hướng nào. Em hỏi nhóm: mình nên đi đường nào?", one: "Which way we go? · Where should we go? (đủ ý, đúng = 2)" },
        { id: "q:How many monsters can you see?", kind: "target", pic: "👀", answer: "How many monsters can you see?", prompt: "Bạn em đang nhìn ra cửa sổ, ngoài kia có nhiều con quái. Em hỏi bạn: bạn thấy bao nhiêu con quái?", one: "How many monsters? · How many monster can you see?" },
        { id: "c:Where should we meet?", kind: "control", pic: "📍", answer: "Where should we meet?", prompt: "Em muốn hẹn bạn cuối tuần đi chơi. Em hỏi bạn: mình nên gặp nhau ở đâu?", one: "Where we meet? · Where meet?" }
      ] }
  ],
  /* thứ tự hỏi trong mỗi phần (xáo cố định) cho từng lần kiểm tra – để học sinh không nhớ thứ tự */
  forms: { pre: 1, post: 2, delayed: 3 }
};
function pilotOrder(sec, form) {   // xáo cố định theo phần + lần kiểm tra (cùng kết quả ở mọi máy)
  let s = (form * 97 + sec.id.charCodeAt(0) * 13) >>> 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const a = sec.items.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a;
}
function pilotPhoto(it) { const w = it.photo || it.id.slice(2); return "../../assets/cards/photos/" + w.replace(/ /g, "-") + ".webp"; }
if (typeof module !== "undefined") module.exports = { PILOT_TEST, pilotOrder, pilotPhoto };
