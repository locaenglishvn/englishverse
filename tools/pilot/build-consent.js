// Dựng PHIẾU ĐỒNG Ý 1 trang cho phụ huynh – bản LÀM TỪ XA (16/12): GV cộng tác gửi thẳng cho phụ huynh.
//   docs/pilot/Phieu-dong-y-phu-huynh.docx
// Nội dung khớp thiết kế hiện tại: bài nói 8 phút trước / sau trên điện thoại ở nhà, nhóm G chơi 2 buổi ~35–40 phút + phiếu hỏi 4 phút,
// nhóm C chờ rồi được chơi; dữ liệu theo mã; ghi âm chỉ để chấm. Bản đầy đủ (tại lớp) vẫn ở mục 10 Bo-kit-pilot-Voice-Guard.docx.
// Chạy: node tools/pilot/build-consent.js
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const { Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, BorderStyle } = require("docx");
const FONT = "Times New Roman", SZ = 22, OUT = "Phieu-dong-y-phu-huynh.docx";
const t = (s, o = {}) => new TextRun(Object.assign({ text: s, font: FONT, size: SZ }, o));
const rich = s => s.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(x => x.startsWith("**") ? t(x.slice(2, -2), { bold: true }) : t(x));
const P = (s, o = {}) => new Paragraph(Object.assign({ children: rich(s), spacing: { after: 80 } }, o));
const B = s => new Paragraph({ numbering: { reference: "b", level: 0 }, children: rich(s), spacing: { after: 40 } });
const line = () => new Paragraph({ children: [], border: { bottom: { style: BorderStyle.DASHED, size: 6, color: "999999", space: 4 } }, spacing: { after: 120 } });

const D = [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 }, children: [t("PHIẾU ĐỒNG Ý CỦA PHỤ HUYNH", { bold: true, size: 28 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 160 }, children: [t("Nghiên cứu thử nghiệm: học nói tiếng Anh qua trò chơi EnglishVerse", { italics: true })] }),
  P("Kính gửi Quý phụ huynh,"),
  P("Tôi là **………………………………**, học viên cao học ngành Ngôn ngữ Anh, trường **………………………………**. Tôi đang thực hiện một nghiên cứu nhỏ về việc học **nói** tiếng Anh qua trò chơi EnglishVerse, phối hợp với thầy/cô **………………………** của con. Con được mời tham gia. Mọi hoạt động làm **trên điện thoại, tại nhà**, trong khoảng 10 ngày."),
  P("**Con sẽ làm gì?**"),
  B("Làm một **bài nói tiếng Anh khoảng 8 phút** trên điện thoại, 2 lần (đầu và cuối đợt). Bài **không tính điểm** học tập."),
  B("Học sinh được **bốc thăm** chia 2 nhóm. **Nhóm chơi trước**: chơi game 2 buổi, mỗi buổi khoảng 35–40 phút, rồi trả lời một phiếu hỏi ngắn (4 phút) về game. **Nhóm chơi sau**: học bình thường, **được chơi game ngay sau bài nói lần cuối**. Hai nhóm làm cùng các bài nói."),
  P("**Thu thập những gì?** Tuổi, giới tính, lớp, số năm học tiếng Anh; **bản ghi âm** và điểm bài nói; dữ liệu trong game (thời gian chơi, các câu con nói được máy nhận dạng thành chữ, cấp độ); câu trả lời phiếu hỏi. Con dùng **mã số**, **không dùng họ tên** trong game và trong dữ liệu. Danh sách tên – mã chỉ thầy/cô của con giữ."),
  P("**Bảo vệ dữ liệu:** lưu trên máy chủ có mật khẩu, chỉ nhóm nghiên cứu truy cập, chỉ dùng cho nghiên cứu, chỉ công bố số liệu tổng hợp – không nhận ra cá nhân. Bản ghi âm chỉ để giáo viên chấm điểm (2 người chấm), không công bố, và được **xoá sau khi phân tích xong** (dự kiến **…………………**)."),
  P("**Tự nguyện:** Quý phụ huynh và con có thể **dừng bất cứ lúc nào**, không cần nêu lý do, không ảnh hưởng tới việc học. Muốn rút dữ liệu của con, chỉ cần báo thầy/cô."),
  P("**Liên hệ:** ……………………………………… (điện thoại / Zalo / email)."),
  line(),
  P("☐ **Tôi đồng ý** cho con tham gia, kể cả ghi âm bài nói.          ☐ **Tôi không đồng ý.**", { spacing: { after: 160 } }),
  P("Họ tên học sinh: ……………………………………   Lớp: ………   Họ tên phụ huynh: ……………………………………", { spacing: { after: 160 } }),
  P("Chữ ký: ……………………………      Ngày: ……/……/………", { spacing: { after: 200 } }),
  P("**Lời ưng thuận của học sinh** (phụ huynh đọc cho con nghe): “Con được mời chơi một trò chơi học nói tiếng Anh và làm một bài nói ngắn trên điện thoại (máy ghi âm để thầy cô chấm). Bài này không tính điểm. Con có thể dừng bất cứ lúc nào. Con có muốn tham gia không?”   ☐ Có   ☐ Không"),
  P("Ký xong, Quý phụ huynh **chụp ảnh phiếu gửi lại thầy/cô qua Zalo** là được.", { spacing: { before: 120 } })
];
const doc = new Document({ creator: "EnglishVerse", title: "Phiếu đồng ý của phụ huynh",
  styles: { default: { document: { run: { font: FONT, size: SZ } } } },
  numbering: { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 220 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1080, bottom: 1080, left: 1134, right: 1134 } } }, children: D }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(path.join(ROOT, "docs/pilot", OUT), b); console.log("ok", OUT); });
