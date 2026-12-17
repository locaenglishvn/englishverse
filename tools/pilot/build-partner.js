// Dựng file Word NGẮN (2 trang) cho GIÁO VIÊN CỘNG TÁC (16/12): triển khai pilot TỪ XA với học sinh của mình + CHẤM CHÉO học sinh của 2 GV kia.
//   docs/pilot/Huong-dan-GV-cong-tac.docx
// "Học sinh của GV" không phải 1 lớp cố định (học sinh cũ / mới, nhiều lớp, cấp 2 – 3) → ghi chú lúc tạo mã = tên GV.
// Đáp án + thang chấm không in ở đây: trang chấm hiện ngay dưới mỗi câu (nút "Đáp án"). Chạy: node tools/pilot/build-partner.js
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, HeadingLevel, LevelFormat, BorderStyle, Footer, PageNumber } = require("docx");

const FONT = "Times New Roman", SZ = 22, MARGIN = 1080, W = 11906 - 2 * MARGIN, OUT = "Huong-dan-GV-cong-tac.docx", TITLE = "Hướng dẫn giáo viên cộng tác";
const SITE = "https://locaenglishvn.github.io/englishverse/";
const L = { hub: SITE + "docs/pilot/hoc-sinh.html", teacher: SITE + "docs/pilot/test.html", pre: SITE + "docs/pilot/lam-bai.html?t=pre", post: SITE + "docs/pilot/lam-bai.html?t=post", game: SITE, check: SITE + "docs/pilot/kiem-tra-am-thanh.html" };
const t = (s, o = {}) => new TextRun(Object.assign({ text: s, font: FONT, size: SZ }, o));
const rich = s => s.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(x => x.startsWith("**") ? t(x.slice(2, -2), { bold: true }) : t(x));
const P = s => new Paragraph({ children: rich(s), spacing: { after: 60 } });
const H = s => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [t(s, { size: 26 })] });
const B = s => new Paragraph({ numbering: { reference: "b", level: 0 }, children: rich(s), spacing: { after: 30 } });
let nref = 0; const steps = arr => { const r = "n" + (++nref); return arr.map(s => new Paragraph({ numbering: { reference: r, level: 0 }, children: rich(s), spacing: { after: 30 } })); };
const border = { style: BorderStyle.SINGLE, size: 4, color: "B7BFCC" };
const cell = (w, kids, fill) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: { top: border, bottom: border, left: border, right: border },
  shading: fill ? { type: ShadingType.CLEAR, fill, color: "auto" } : undefined, margins: { top: 40, bottom: 40, left: 80, right: 80 }, children: kids });
function table(widths, rows) {
  const sum = widths.reduce((a, b) => a + b, 0), ws = widths.map(w => Math.round(w / sum * W)); ws[ws.length - 1] += W - ws.reduce((a, b) => a + b, 0);
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: ws, rows: rows.map((r, ri) => new TableRow({ cantSplit: true,
    children: r.map((c, ci) => cell(ws[ci], [new Paragraph({ children: ri === 0 ? [t(c, { bold: true })] : rich(c), spacing: { after: 0 } })], ri === 0 ? "DCEBF5" : null)) })) });
}
const box = (title, lines, fill = "F1F3F9") => new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows: [new TableRow({ cantSplit: true, children: [cell(W,
  [new Paragraph({ children: [t(title, { bold: true })], spacing: { after: 40 } })].concat(lines.map(s => new Paragraph({ children: rich(s), spacing: { after: 40 } }))), fill)] })] });
const gap = () => new Paragraph({ children: [], spacing: { after: 40 } });

const D = [];
D.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [t(TITLE + " – Pilot EnglishVerse “Trở thành Voice Guard”", { bold: true, size: 30, color: "12355B" })] }));
D.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [t("Làm từ xa với học sinh của thầy/cô · chấm chéo bài nói của học sinh 2 thầy/cô kia", { italics: true })] }));
D.push(P("Học sinh của thầy/cô (lớp nào, cấp 2 hay cấp 3 đều được) chia làm 2 nhóm bằng **bốc thăm**: nhóm **G** chơi game khoảng 70 phút (2 buổi), nhóm **C** học bình thường. Cả 2 nhóm làm **bài nói 8 phút trên điện thoại** trước và sau. Nhóm C được chơi game sau khi thu xong dữ liệu. **Mật khẩu trang giáo viên** và **tên người chấm (GV1 / GV2 / GV3)** người nghiên cứu nhắn riêng."));

D.push(H("1. Chuẩn bị (1 tuần trước)"));
D.push(...steps([
  "Gửi phụ huynh **phiếu đồng ý** (người nghiên cứu gửi mẫu); chụp ảnh phiếu đã ký gửi lại qua Zalo là được.",
  "**Bốc thăm** các em đã đồng ý: rút lần lượt, lá 1 vào G, lá 2 vào C, cứ xen kẽ (2 nhóm lệch tối đa 1 em). Không tự chọn.",
  "Báo người nghiên cứu số em G, số em C → nhận **danh sách mã** (cột group = G / C, cột note = tên thầy/cô). Tự điền tên cạnh mã, **giữ riêng**, không ghi tên lên web.",
  "**Nhắn riêng mã cho từng em** (VG-XXXX-XXXX), không đăng cả danh sách vào nhóm. Học sinh chỉ cần **1 link** cho cả đợt: " + L.hub + " – nhập mã 1 lần, trang dẫn em làm đúng thứ tự."]));

D.push(H("2. Lịch – cả 3 thầy/cô làm cùng ngày, cùng tin nhắn, cùng hạn 48 giờ"));
D.push(table([14, 48, 38], [["Ngày", "Nhóm G", "Nhóm C"],
  ["1–2", "Bước 1: **Bài nói TRƯỚC**", "Bước 1: Bài nói TRƯỚC"],
  ["3–7", "Bước 2: **Chơi game 2 buổi**, mỗi buổi 35–40 phút, tới Lv.5", "Học bình thường"],
  ["8–9", "Bước 3: **Bài nói SAU** + phiếu hỏi 4 phút", "Bước 3: Bài nói SAU, rồi **được mở game**"]]));
D.push(P("Trang học sinh **tự khoá**: chưa xong bài TRƯỚC thì chưa vào game; nhóm G chưa nhận huy hiệu Voice Guard (Lv.5) thì chưa làm bài SAU. Không ôn riêng các từ trong game trong thời gian này."));

D.push(H("3. Tin nhắn mẫu (copy, sửa phần [ ])"));
D.push(box("💬 Bài nói (lần TRƯỚC / SAU)", [
  "“Các em làm **bài nói tiếng Anh 8 phút** trên điện thoại trước **[giờ, ngày]**, không tính điểm. Link: " + L.hub + " → nhập mã riêng của em (không nhập tên) → bấm **[Bước 1 – TRƯỚC / Bước 3 – SAU]**. Ngồi chỗ yên tĩnh, **tự làm**, không tra Google Dịch, không chuyển app khác. Câu nào không biết bấm “Em không biết”.”",
  "Lần SAU, gửi riêng nhóm G thêm câu: “Nói xong, trang **tự hiện phiếu hỏi về game khoảng 4 phút** – các em trả lời hết rồi mới tới màn hình Xong nhé.” (Không cần gửi phiếu riêng. Lỡ thoát giữa chừng: mở lại link, nhập mã là phiếu hiện lại. Em làm xong phiếu có dấu 📝 ở tab Học sinh.)"]));
D.push(gap());
D.push(box("💬 Chơi game (chỉ nhóm G)", [
  "“Nhóm Voice Guard chơi game **35–40 phút** trước **[ngày]**: " + L.hub + " → bấm **Bước 2 – Vào game**. Làm theo Commander Vy, **giữ nút chiêu và nói tiếng Anh** để đánh quái. Game tự lưu, vào lại nhập mã là chơi tiếp.”"]));
D.push(gap());
D.push(box("📌 Dán thêm vào mọi tin (để micro và loa chạy)", [
  "“(1) Bấm link trong Zalo sẽ hiện nút **Mở bằng Safari / Chrome** – bấm nút đó. (2) **Tắt chế độ im lặng** của điện thoại. (3) Máy hỏi micro thì bấm **Cho phép**.”"], "FFF8E6"));

D.push(H("4. Học sinh báo lỗi"));
[ "**Nói không nhận / không có tiếng** → em đang mở trong Zalo: bấm **Mở bằng Safari / Chrome** (hoặc ••• → Mở bằng trình duyệt).",
  "**Không nghe máy đọc (iPhone)** → tắt chế độ im lặng (nút bên hông / 🔕 trong Trung tâm điều khiển).",
  "**Không mở được micro** → iPhone: aA cạnh địa chỉ web → Cài đặt trang web → Micrô → Cho phép. Android: ổ khoá cạnh địa chỉ → Quyền → Micrô.",
  "**Vẫn lỗi** → nhờ em mở " + L.check + " bằng Safari / Chrome, bấm 📋 Chép kết quả, gửi người nghiên cứu.",
  "Làm dở / mất mạng → mở lại link, nhập lại mã là làm tiếp. Theo dõi ai đã làm: trang giáo viên, tab **Học sinh** (✓ = xong)." ].forEach(s => D.push(B(s)));

D.push(H("5. Chấm bài nói (sau khi tất cả xong bài SAU)"));
D.push(P("Mỗi thầy/cô chấm **toàn bộ** bài của học sinh **2 thầy/cô kia**, **không chấm học sinh mình** (nghe giọng là biết em ở nhóm nào → mất khách quan). Mỗi bài có 2 người chấm; điểm = trung bình 2 người."));
D.push(table([20, 50, 30], [["Người chấm", "Chấm học sinh của", "Không chấm"],
  ["**GV1** = [tên]", "GV2 + GV3", "học sinh mình"], ["**GV2** = [tên]", "GV1 + GV3", "học sinh mình"], ["**GV3** = [tên]", "GV1 + GV2", "học sinh mình"]]));
D.push(...steps([
  L.teacher + " (máy tính + Chrome, tai nghe) → mật khẩu + tên người chấm (GV1 / GV2 / GV3) → **Kết nối** → tab **🎧 Chấm bài nộp**.",
  "Ô lọc **“Học sinh của mọi GV”** → chọn tên 1 thầy/cô được phân công. Giữ tick **Chấm mù**.",
  "Bấm **🎧 Chấm** → nghe từng câu → bấm **0 / 1 / 2** (lưu ngay). Không chắc thì bấm **Đáp án** dưới câu đó (có thang chấm).",
  "Chấm ý nghĩa + từ / mẫu câu mục tiêu, không trừ điểm giọng. Im lặng, nói tiếng Việt → 0. Phân vân → chọn mức thấp hơn.",
  "Chấm **độc lập**, không hỏi điểm người kia. Khoảng 5 phút / bài; chia nhiều phiên 30–40 phút."]));
D.push(P("**Bảo mật:** không chia sẻ mật khẩu, không tải / gửi ghi âm ra ngoài, không ghi tên học sinh lên trang web."));

const nums = [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 220 } } } }] }];
for (let i = 1; i <= nref; i++) nums.push({ reference: "n" + i, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 260 } } } }] });
const doc = new Document({ creator: "EnglishVerse", title: TITLE,
  styles: { default: { document: { run: { font: FONT, size: SZ } } },
    paragraphStyles: [{ id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 26, bold: true, color: "0B7285" }, paragraph: { spacing: { before: 160, after: 60 }, keepNext: true, outlineLevel: 0 } }] },
  numbering: { config: nums },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [t(TITLE + " · trang ", { size: 16, color: "667085" }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16, color: "667085" })] })] }) },
    children: D }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(path.join(ROOT, "docs/pilot", OUT), b); console.log("ok", OUT); });
