/* EnglishVerse – NHIỆM VỤ MỞ ĐẦU "TRỞ THÀNH VOICE GUARD" (Lv.1–5, tuyến tính) – CHỈ DỮ LIỆU, sửa nội dung ở đây.
   Code chạy nhiệm vụ: parts/quests/voiceguard.js. Ghi nhận / xuất dữ liệu pilot: parts/ui/pilot.js.
   - Người chơi MỚI nào cũng nhận cùng 18 thẻ theo cùng thứ tự: 10 📦 từ vựng · 6 💬 câu nói · 2 ❓ câu hỏi.
   - Mỗi bài (lesson) mở ở đúng cấp lv; học xong bài → ra cổng thành đánh quái luyện thẻ → lên cấp → về gặp Commander Vy học bài tiếp.
   - Trong lúc làm nhiệm vụ KHÔNG nhận thẻ ở nơi khác (vẫn nói chuyện / mua bán được). Lên Lv.5 + gặp Vy lần cuối = hoàn thành → sưu tầm tự do.
   - Bộ kiểm tra trước / sau của pilot dùng ĐÚNG 18 mục này (docs/pilot/). ĐỔI THẺ Ở ĐÂY THÌ PHẢI ĐỔI CẢ BÀI KIỂM TRA.
   Loại bước: v = hỏi "What is this?" để nhận thẻ từ vựng · p = nghe Vy làm mẫu rồi nói lại câu (thẻ câu nói) · q = như p, thẻ câu hỏi.
   wrong = 2 câu sai dùng khi người chơi không nói được (chọn câu đúng thay vì nói). */
const VG_QUEST = {
  giver: { name: "Commander Vy", job: "Voice Guard Captain", x: 4.5, z: 28.5, color: 0x0ca678 },
  lessons: [
    { lv: 1, title: "Gear & first words",
      intro: ["Welcome to the Voice Guard! I'm Commander Vy.", "Monsters of silence are near our city. Your voice is your power.", "A Voice Guard needs good gear and strong words. Let's start!"],
      vi: "Chào mừng em đến đội Voice Guard! Quái của sự im lặng đang ở gần thành phố. Giọng nói là sức mạnh của em. Mình bắt đầu học đồ nghề và câu nói nhé!",
      steps: [
        { t: "v", w: "whistle", pic: "📯", pos: "noun", kind: "thing", say: "It's a whistle.", ex: "Blow the whistle to call your team.", line: "Every Voice Guard has this. Ask me about it!" },
        { t: "v", w: "binoculars", pic: "🔭", pos: "noun", kind: "thing", say: "They're binoculars.", ex: "I can see far away with binoculars.", line: "And this one? Ask me!" },
        { t: "v", w: "raincoat", pic: "🧥", pos: "noun", kind: "thing", say: "It's a raincoat.", ex: "Wear a raincoat on rainy days.", line: "It rains a lot outside the city. Ask me about this!" },
        { t: "p", w: "Stay behind me!", pic: "🛡️", line: "A monster is coming. Your friend is scared. Say this:", vi: "Quái đang tới, bạn em sợ. Hãy nói: “Đứng sau lưng mình!”", wrong: ["Stay behind of me!", "Stay me behind!"] },
        { t: "p", w: "Cover your ears!", pic: "🙉", line: "The monster screams very loudly! Tell your team:", vi: "Quái hét rất to! Bảo cả đội: “Bịt tai lại!”", wrong: ["Cover you ears!", "Your ears cover!"] }
      ],
      outro: ["Great job! Now go out of the city gate.", "Fight Echo monsters. Hold a skill button and say your new words.", "Come back to me at level 2!"],
      outroVi: "Giỏi lắm! Giờ ra cổng thành, đánh quái Echo: giữ nút chiêu và nói các từ, câu vừa học. Lên Lv.2 thì quay lại gặp chị nhé!" },
    { lv: 2, title: "Safety first",
      intro: ["Level 2! You are getting stronger.", "A Voice Guard keeps everyone safe. Here is more gear."],
      vi: "Lv.2 rồi! Em mạnh hơn rồi đấy. Voice Guard giữ an toàn cho mọi người. Học thêm đồ nghề nào.",
      steps: [
        { t: "v", w: "first aid kit", pic: "🩹", pos: "noun", kind: "thing", say: "It's a first aid kit.", ex: "Use the first aid kit when someone is hurt.", line: "We always carry this. Ask me about it!" },
        { t: "v", w: "water bottle", pic: "🧴", pos: "noun", kind: "thing", say: "It's a water bottle.", ex: "Bring a water bottle on long trips.", line: "Long trips make you thirsty. Ask me about this!" },
        { t: "v", w: "padlock", pic: "🔒", pos: "noun", kind: "thing", say: "It's a padlock.", ex: "Lock the gate with a padlock.", line: "We use this on the city gate. Ask me!" },
        { t: "p", w: "Be careful, it's coming!", pic: "⚠️", line: "You see a big monster behind your friend. Warn your friend:", vi: "Em thấy quái to sau lưng bạn. Cảnh báo bạn: “Cẩn thận, nó đang tới!”", wrong: ["Be careful, it coming!", "Careful be, it's coming!"] },
        { t: "q", w: "Which way should we go?", pic: "🧭", line: "Your team is lost in the forest. Ask your team:", vi: "Cả đội bị lạc trong rừng. Hỏi cả đội: “Mình nên đi đường nào?”", wrong: ["Which way we should go?", "Which way should we going?"] }
      ],
      outro: ["Well done! Practise these cards in the wild.", "At level 3, you need cards with two stars. Say them well in battle!", "Come back to me at level 3."],
      outroVi: "Tốt lắm! Ra ngoài luyện các thẻ này. Từ Lv.3, muốn lên cấp phải có thẻ đạt ⭐⭐ – nói đúng nhiều lần khi đánh quái nhé. Lên Lv.3 thì quay lại!" },
    { lv: 3, title: "Into the dark",
      intro: ["Level 3! Tonight we go into a dark cave.", "We need light, and we need each other."],
      vi: "Lv.3! Tối nay mình vào một hang tối. Mình cần ánh sáng, và cần có nhau.",
      steps: [
        { t: "v", w: "oil lamp", pic: "🪔", pos: "noun", kind: "thing", say: "It's an oil lamp.", ex: "The oil lamp gives us light at night.", line: "This old thing still helps us. Ask me about it!" },
        { t: "v", w: "work gloves", pic: "🧤", pos: "noun", kind: "thing", say: "They're work gloves.", ex: "Wear work gloves to keep your hands safe.", line: "The rocks in the cave are sharp. Ask me about these!" },
        { t: "p", w: "We need more light.", pic: "💡", line: "The cave is very dark. Tell your team:", vi: "Hang rất tối. Nói với cả đội: “Mình cần thêm ánh sáng.”", wrong: ["We needs more light.", "We need more lights much."] },
        { t: "p", w: "Let's work as a team.", pic: "🤝", line: "Your friends want to fight alone. Say:", vi: "Các bạn muốn đánh một mình. Hãy nói: “Mình cùng làm việc như một đội nhé.”", wrong: ["Let's working as a team.", "Let's work as team a."] }
      ],
      outro: ["Brave work! Go and practise in the wild.", "Come back to me at level 4."],
      outroVi: "Dũng cảm lắm! Ra ngoài luyện thẻ, lên Lv.4 thì quay lại nhé." },
    { lv: 4, title: "The last lesson",
      intro: ["Level 4! This is your last lesson.", "A real Voice Guard is not afraid of mistakes."],
      vi: "Lv.4! Đây là bài cuối. Voice Guard thật sự không sợ nói sai.",
      steps: [
        { t: "v", w: "life ring", pic: "🛟", pos: "noun", kind: "thing", say: "It's a life ring.", ex: "Throw the life ring to the boy in the water.", line: "We keep this near the river. Ask me about it!" },
        { t: "v", w: "traffic cone", pic: "🚧", pos: "noun", kind: "thing", say: "It's a traffic cone.", ex: "Put a traffic cone in front of the hole.", line: "We put this on the road. Ask me about it!" },
        { t: "p", w: "Mistakes help me learn.", pic: "🌱", line: "You said a word wrong and you feel sad. Remember what Voice Guards say:", vi: "Em nói sai một từ và thấy buồn. Hãy nhớ câu của Voice Guard: “Lỗi sai giúp mình học.”", wrong: ["Mistakes helps me learn.", "Mistakes help me learning."] },
        { t: "q", w: "How many monsters can you see?", pic: "👀", line: "Your friend has binoculars. Ask your friend:", vi: "Bạn em đang cầm ống nhòm. Hỏi bạn: “Bạn thấy bao nhiêu con quái?”", wrong: ["How many monster can you see?", "How much monsters can you see?"] }
      ],
      outro: ["Excellent! Practise in the wild one more time.", "Come back to me at level 5 for your Voice Guard badge!"],
      outroVi: "Xuất sắc! Ra luyện thêm lần cuối. Lên Lv.5 thì quay lại nhận huy hiệu Voice Guard!" }
  ],
  final: { lv: 5, coins: 50,
    lines: ["Level 5! You did it!", "You know your gear. You use your voice. You are not afraid of mistakes.", "From today, you are a Voice Guard!"],
    vi: "Lv.5 rồi! Em làm được rồi! Từ hôm nay em là một Voice Guard thật sự. Giờ em có thể tự do đi khắp thành phố, nói chuyện với mọi người và sưu tầm thẻ mới!",
    after: "Now explore the city! Talk to people and collect new cards." }
};
