/* EnglishVerse Pilot – NỘI DUNG TRANG ĐỒNG Ý THAM GIA (informed consent), hiện ngay lần đầu mở link học sinh, trước bài nói TRƯỚC (hoc-sinh.html).
   Chủ dự án SỬA NỘI DUNG Ở ĐÂY (không đụng code). Đổi nội dung đáng kể thì tăng v → bản lưu ghi rõ người tham gia đã đồng ý với bản nào.
   Lấy từ docs/pilot/Phieu-dong-y-phu-huynh.docx, rút gọn cho điện thoại. Điền các chỗ [ ... ]. */
const PILOT_CONSENT = {
  v: "2026-12-28",
  who: "Châu Trình Diệu Huy, học viên cao học ngành Ngôn ngữ Anh, Trường Đại học Ngoại ngữ – Tin học TP.HCM. Giáo viên phối hợp: cô Phạm Ngọc Hoàng Viên, cô Ngô Thị Kiều Anh",
  contact: "",   // để trống = không hiện dòng liên hệ
  deleteBy: "tháng 12/2027",
  /* đoạn giới thiệu: {you} = "bạn" (người lớn) hoặc "con" (phụ huynh đọc) */
  intro: [
    ["Nghiên cứu là gì?", "Nghiên cứu nhỏ về việc học nói tiếng Anh qua trò chơi EnglishVerse. Mọi hoạt động làm trên điện thoại, trong khoảng 10 ngày."],
    ["{You} sẽ làm gì?", "Làm 1 bài nói tiếng Anh khoảng 8 phút, 2 lần (đầu và cuối đợt). Một nửa người tham gia chơi game trước (tới Lv.5, khoảng 2 buổi), nửa còn lại chơi sau bài nói lần cuối. Bài không tính điểm."],
    ["Thu thập những gì?", "Tuổi, giới tính, lớp, số năm học tiếng Anh; bản ghi âm và điểm bài nói; dữ liệu trong game (thời gian chơi, câu nói được máy nhận dạng, cấp độ); câu trả lời phiếu hỏi. Chỉ dùng mã số, không dùng họ tên."],
    ["Bảo vệ dữ liệu", "Lưu trên máy chủ có mật khẩu, chỉ nhóm nghiên cứu xem, chỉ công bố số liệu tổng hợp, không nhận ra cá nhân. Bản ghi âm chỉ để giáo viên chấm, không công bố, xoá sau khi phân tích xong (dự kiến {deleteBy})."],
    ["Tự nguyện", "{You} có thể dừng bất cứ lúc nào, không cần nêu lý do. Muốn rút dữ liệu, chỉ cần nhắn người gửi link."]
  ],
  adultOk: "Tôi đã đọc và đồng ý tham gia, kể cả ghi âm bài nói.",
  parentOk: "Tôi là bố / mẹ / người giám hộ, tôi đã đọc và đồng ý cho con tham gia, kể cả ghi âm bài nói.",
  childAsk: "Phụ huynh đọc cho con nghe: “Con được mời chơi một trò chơi học nói tiếng Anh và làm một bài nói ngắn trên điện thoại (máy ghi âm để thầy cô chấm). Bài này không tính điểm. Con có thể dừng bất cứ lúc nào. Con có muốn tham gia không?”",
  childOk: "Con muốn tham gia."
};
