/* ===== NHIỆM VỤ DANH NHÂN – NỘI DUNG (sửa ở đây, không cần đụng code) =====
   Code chạy nhiệm vụ: parts/quests/quest.js. Thiết kế 7 nhịp: docs/bible/quests.js (tab "Nhiệm vụ danh nhân" trong sổ tay).
   Mỗi nhiệm vụ: NHẬN (Collector, Grand Archive) → GẶP (hỏi đúng tượng trong Đền Danh Nhân) → TÌM 3 mảnh → LÀM (thí nghiệm)
   → NÓI (báo Collector, nhận Trang Ghi Chép) → DẠY LẠI (đưa Trang + nói lại cho danh nhân) → HỒI ỨC (bài đọc + 3 câu hỏi + câu "Why?") → trao chiêu + quà.
   Mảnh / Trang / quà là vật phẩm thường (ITEMS trong places.js): cất túi, trao đổi, bán được.
   find.how: "ask" = hỏi NPC (npc = tên trong lessons.js) · "pick" = nhặt ở chỗ (x, z ngoài trời) · "drop" = quái rơi cho MỌI người (mon = loại quái, dir/ring = vùng, rate = tỉ lệ).
   Nội dung lịch sử phải đúng; giai thoại ghi rõ là "story" (truyện kể). Tiếng Anh A1–A2 (Movers/Flyers). */
const QUESTS = {
  ltv: {
    who: "Lương Thế Vinh", show: "Luong The Vinh", lv: 10, ch: 1, skill: "elephant_scale",
    hint: "the man who weighed an elephant",
    // 📜 NHẬN – The Knowledge Collector
    give: { lines: ["A great mind has lost his memory. Oblivia took it away.", "Go to the Hall of Scholars and find the man who weighed an elephant."],
      vi: "Một danh nhân đã mất trí nhớ vì Oblivia. Hãy tới Đền Danh Nhân, tìm người đã cân con voi.",
      choices: [["Yes! I will find him.", 1, "Wonderful! The Hall of Scholars is south of the plaza."], ["Yes! I find him yesterday.", 0, "Việc sắp làm thì dùng “will”: “I will find him.”"], ["Find who him?", 0, "Hãy nói đơn giản: “Yes! I will find him.”"]] },
    // 🔔 GẶP – hỏi đúng tượng
    meet: { ask: "Are you the one who weighed an elephant?", others: ["Are you the one who made the first toothbrush?", "Are you hungry today?"],
      no: "No… I don't remember any elephant. Ask another statue.",
      yes: "An elephant… Yes! I think so… but I can't remember how.", question: "How can we weigh something too big for any scale?",
      clues: ["…a big animal…", "…a boat…", "…water…"], vi: "Danh nhân chỉ nhớ vài mẩu: một con vật to, một chiếc thuyền, nước. Hãy tìm 3 mảnh tri thức." },
    // 🔍 TÌM – 3 mảnh
    find: [
      { item: "q_ltv_story", how: "ask", npc: "Mr. Huy – Teacher", place: "school", label: "💬 Ask about the elephant",
        lines: ["Ah, the elephant story! A visitor asked: “Can you weigh this elephant?”", "There was no scale big enough. Take this old story. It can help you."],
        vi: "Thầy Huy kể chuyện sứ giả đố cân voi và đưa bạn cuộn truyện cổ." },
      { item: "q_ltv_rope", how: "pick", x: 109.5, z: 12, area: "Wet Market", label: "🪢 Pick up the rope",
        lines: ["You found a long rope with knots.", "Sailors use it to mark the water line on a boat."], vi: "Bạn nhặt được sợi dây đánh dấu mực nước ở chợ." },
      { item: "q_ltv_bell", how: "drop", mon: "bat", dir: "NE", ring: 1, rate: 0.08, where: "Blank Bat · Maple Highlands",
        vi: "Đánh Blank Bat ở Maple Highlands (đông bắc thành phố) để nhặt chiếc chuông voi bằng đồng (8%)." }
    ],
    // 🧪 LÀM – thí nghiệm cân voi bằng thuyền (Trạm thí nghiệm, Grand Archive)
    make: { kind: "boat", title: "Weigh the elephant with a boat",
      steps: ["Put the elephant on the boat.", "Mark the water line.", "Take the elephant off.", "Put stones on the boat until the water is at the line.", "Add up the stones."],
      vi: ["Cho voi lên thuyền.", "Đánh dấu mực nước.", "Đưa voi xuống.", "Chất đá lên thuyền tới đúng vạch.", "Cộng cân nặng các hòn đá."] },
    // 🎤 NÓI – báo Collector · 🧑‍🏫 DẠY LẠI – nói lại cho danh nhân
    say: "The boat goes down. The water line shows the weight.",
    sayVi: "Thuyền chìm xuống. Vạch nước cho biết cân nặng.",
    sayWrong: ["The boat go up. The water show weight.", "The elephant is a boat."],
    note: "q_ltv_note",
    teach: { give: "Here is your note page, Luong The Vinh.", thanks: "A boat… stones… the water line… Yes! Now I remember!" },
    // 📖 HỒI ỨC – bài đọc (đúng lịch sử; chuyện cân voi là truyện kể)
    story: {
      title: "The Man Who Weighed an Elephant",
      en: ["Luong The Vinh lived in Viet Nam more than 500 years ago.", "He was very good at math.", "In 1463, he got the top score in the King's big exam, so people called him “Trang Luong”.",
        "There is a famous story about him.", "One day, a visitor from another country asked: “Can you weigh this elephant?”", "There was no scale big enough.",
        "Luong The Vinh put the elephant on a boat. The boat went down into the water.", "He marked the water line on the boat.",
        "Then he took the elephant off and put stones on the boat.", "When the water came up to the line again, he stopped.",
        "He weighed the stones one by one and added the numbers.", "The stones were as heavy as the elephant!"],
      vi: ["Lương Thế Vinh sống ở Việt Nam cách đây hơn 500 năm.", "Ông rất giỏi toán.", "Năm 1463, ông đỗ đầu kỳ thi lớn của nhà vua (Trạng nguyên), nên người ta gọi ông là “Trạng Lường”.",
        "Có một câu chuyện nổi tiếng về ông.", "Một hôm, một sứ giả nước ngoài đố: “Ông có cân được con voi này không?”", "Không có cái cân nào đủ to.",
        "Lương Thế Vinh cho voi xuống thuyền. Thuyền chìm xuống nước.", "Ông đánh dấu mực nước trên mạn thuyền.",
        "Rồi ông dắt voi lên bờ và chất đá xuống thuyền.", "Khi nước lại lên tới vạch, ông dừng lại.",
        "Ông cân từng hòn đá rồi cộng các con số lại.", "Đống đá nặng đúng bằng con voi!"],
      quiz: [
        ["When did Luong The Vinh live?", ["More than 500 years ago.", "50 years ago.", "Last year."], 0],
        ["What did he put on the boat after the elephant?", ["Water.", "Stones.", "Rice."], 1],
        ["What did he do at the end?", ["He sold the boat.", "He put the elephant on a scale.", "He weighed the stones and added the numbers."], 2]
      ],
      why: ["If the elephant is heavier, does the boat go up or down? Why?",
        ["Down, because a heavier thing pushes the boat deeper into the water.", "Up, because heavy things fly.", "It doesn't move, because boats can't move."], 0,
        "Đúng rồi! Vật càng nặng thì thuyền càng chìm sâu. Vì thế vạch nước cho biết cân nặng."]
    },
    thanks: "Thank you, my young friend. You taught me again. Take my skill: Elephant Scale!",
    gifts: [["g_ltv_boat", 45], ["g_ltv_abacus", 45], ["g_ltv_elephant", 10]]   // [vật phẩm, % cơ hội] – ★ hiếm
  }
};
