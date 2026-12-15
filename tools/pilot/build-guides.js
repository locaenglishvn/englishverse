// Dựng 2 file hướng dẫn Word cho pilot Voice Guard (nội dung bài kiểm tra lấy từ docs/pilot/items.js):
//   docs/pilot/Huong-dan-chay-pilot.docx      – người nghiên cứu: cài máy chủ, tạo mã, lịch, tải dữ liệu
//   docs/pilot/Huong-dan-giao-vien-kiem-tra.docx – giáo viên hỗ trợ: tổ chức pretest / posttest, xử lý sự cố, chấm điểm
// Chạy: node tools/pilot/build-guides.js
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const { PILOT_TEST } = require(ROOT + "/docs/pilot/items.js");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, HeadingLevel, PageBreak, LevelFormat, BorderStyle, Footer, PageNumber } = require("docx");

const FONT = "Times New Roman", W = 9638;
const SITE = "https://locaenglishvn.github.io/englishverse/";
const L = { teacher: SITE + "docs/pilot/test.html", pre: SITE + "docs/pilot/lam-bai.html?t=pre", post: SITE + "docs/pilot/lam-bai.html?t=post", delayed: SITE + "docs/pilot/lam-bai.html?t=delayed", game: SITE,
  sql: "https://github.com/locaenglishvn/englishverse/blob/main/docs/setup/pilot.sql", sb: "https://supabase.com/dashboard" };
const t = (s, o = {}) => new TextRun(Object.assign({ text: s, font: FONT }, o));
const rich = s => s.split(/(\*\*[^*]+\*\*|`[^`]+`)/).filter(Boolean).map(x => x.startsWith("**") ? t(x.slice(2, -2), { bold: true }) : x.startsWith("`") ? t(x.slice(1, -1), { font: "Consolas", size: 21, color: "0B5D4A" }) : t(x));
const P = (s, o = {}) => new Paragraph(Object.assign({ children: typeof s === "string" ? rich(s) : s, spacing: { after: 100 } }, o));
const H1 = s => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [t(s)] });
const H2 = s => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [t(s)] });
const B = s => new Paragraph({ numbering: { reference: "b", level: 0 }, children: rich(s), spacing: { after: 60 } });
let nref = 0; const NL = () => "n" + (++nref);   // mỗi danh sách đánh số bắt đầu lại từ 1
const N = (ref, s) => new Paragraph({ numbering: { reference: ref, level: 0 }, children: rich(s), spacing: { after: 60 } });
const steps = arr => { const r = NL(); return arr.map(s => N(r, s)); };
const border = { style: BorderStyle.SINGLE, size: 4, color: "B7BFCC" };
function table(widths, rows, fill) {
  const sum = widths.reduce((a, b) => a + b, 0), ws = widths.map(w => Math.round(w / sum * W)); ws[ws.length - 1] += W - ws.reduce((a, b) => a + b, 0);
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: ws,
    rows: rows.map((r, ri) => new TableRow({ tableHeader: ri === 0, cantSplit: true, children: r.map((c, ci) => new TableCell({
      width: { size: ws[ci], type: WidthType.DXA }, borders: { top: border, bottom: border, left: border, right: border },
      shading: ri === 0 ? { type: ShadingType.CLEAR, fill: fill || "DCEBF5", color: "auto" } : undefined, margins: { top: 50, bottom: 50, left: 80, right: 80 },
      children: [new Paragraph({ children: ri === 0 ? [t(c, { bold: true })] : rich(c), spacing: { after: 0 } })] })) })) });
}
const box = (title, lines, fill = "FFF8E6") => new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows: [new TableRow({ children: [new TableCell({
  width: { size: W, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill, color: "auto" }, borders: { top: border, bottom: border, left: border, right: border }, margins: { top: 100, bottom: 100, left: 140, right: 140 },
  children: [new Paragraph({ children: [t(title, { bold: true })], spacing: { after: 60 } })].concat(lines.map(s => new Paragraph({ children: rich(s), spacing: { after: 60 } }))) })] })] });
const sp = () => new Paragraph({ children: [], spacing: { after: 80 } });
const pb = () => new Paragraph({ children: [new PageBreak()] });
const cover = (title, sub) => [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 80 }, children: [t("EnglishVerse · Pilot “Trở thành Voice Guard”", { size: 22, color: "667085" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [t(title, { bold: true, size: 36, color: "12355B" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 300 }, children: [t(sub, { italics: true, size: 22 })] })];
function save(file, title, children) {
  const nums = [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] }];
  for (let i = 1; i <= nref; i++) nums.push({ reference: "n" + i, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 300 } } } }] });
  const doc = new Document({ creator: "EnglishVerse", title,
    styles: { default: { document: { run: { font: FONT, size: 24 } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 30, bold: true, color: "12355B" }, paragraph: { spacing: { before: 280, after: 120 }, keepNext: true, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 26, bold: true, color: "0B7285" }, paragraph: { spacing: { before: 180, after: 80 }, keepNext: true, outlineLevel: 1 } }] },
    numbering: { config: nums },
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [t(title + " · trang ", { size: 18, color: "667085" }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: "667085" })] })] }) },
      children }] });
  return Packer.toBuffer(doc).then(b => { fs.writeFileSync(path.join(ROOT, "docs/pilot", file), b); console.log("ok", file); });
}
const linkRows = [["Công cụ", "Link", "Ai dùng"],
  ["Trang giáo viên", L.teacher, "Người nghiên cứu, người chấm"],
  ["Học sinh làm PRETEST", L.pre, "Cả 2 nhóm"],
  ["Học sinh làm POSTTEST", L.post, "Cả 2 nhóm"],
  ["Kiểm tra trì hoãn (tuỳ chọn)", L.delayed, "Cả 2 nhóm"],
  ["Game", L.game, "Nhóm G (nhóm C sau khi mở)"]];

/* =============== 1. HƯỚNG DẪN CHẠY PILOT (người nghiên cứu) =============== */
(async () => {
const A = [];
A.push(...cover("Hướng dẫn chạy pilot từng bước", "Dành cho người nghiên cứu · cài máy chủ → tạo mã → kiểm tra → chơi → chấm → tải dữ liệu"));
A.push(H1("Các link công cụ"));
A.push(table([24, 52, 24], linkRows));
A.push(sp());
A.push(P("Thiết kế: **2 nhóm**. Nhóm **G** (thực nghiệm) chơi game; nhóm **C** (đối chứng) học bình thường, không chơi. Cả 2 nhóm làm pretest và posttest giống nhau, rồi so sánh mức tiến bộ. Sau bài kiểm tra cuối, nhóm C được mở game để các em không thấy bị đối xử khác (không ảnh hưởng dữ liệu vì đã thu xong)."));
A.push(table([14, 43, 43], [["Bước", "Nhóm G (thực nghiệm)", "Nhóm C (đối chứng)"],
  ["Pretest", "Làm bài", "Làm bài"], ["2 buổi", "**Chơi game**", "Học bình thường, game bị khoá"], ["Posttest", "Làm bài", "Làm bài"],
  ["(Trì hoãn)", "Làm bài sau 1–2 tuần", "Làm bài sau 1–2 tuần"], ["Cuối cùng", "—", "Được mở game"]]));

A.push(H1("Bước 0 · Cài máy chủ (1 lần, khoảng 3 phút)"));
A.push(...steps([`Mở file cài: ${L.sql} → bấm nút **Copy raw file** (biểu tượng 2 tờ giấy, góc phải trên).`,
  `Vào ${L.sb} → chọn project **EnglishVerse** → menu trái **SQL Editor** → **New query** → dán toàn bộ.`,
  "Kéo xuống **dòng cuối** (dòng có `DOI-MAT-KHAU-NAY`), đổi mật khẩu như khung bên dưới.",
  "Bấm **Run** (hoặc Ctrl + Enter). Thấy **Success. No rows returned** là xong."]));
A.push(box("🔑 Đổi mật khẩu thế nào? (1 mật khẩu dùng chung cho mọi người chấm)", [
  "Chỉ sửa **chữ nằm giữa 2 dấu nháy đơn**, giữ nguyên dấu nháy và mọi thứ khác. Ví dụ mật khẩu là VoiceGuard-Lop7-2026:",
  "Trước: `extensions.digest('DOI-MAT-KHAU-NAY', 'sha256')`",
  "Sau:  `extensions.digest('VoiceGuard-Lop7-2026', 'sha256')`",
  "**Chỉ có 1 mật khẩu.** 2 người chấm (hoặc nhiều hơn) dùng **chung** mật khẩu này. Hệ thống phân biệt người chấm bằng ô **“Người chấm”** trên trang giáo viên: bạn gõ GV1, người kia gõ GV2. Điểm của mỗi người lưu riêng theo tên đó → trang tự tính độ tin cậy giữa 2 người.",
  "Mật khẩu: ít nhất 10 ký tự, không dấu tiếng Việt, tránh dấu nháy đơn ('). Sai 10 lần liền thì khoá 15 phút.",
  "Đổi mật khẩu sau này: chỉ dán lại **2 dòng cuối** (insert … on conflict …) với mật khẩu mới rồi bấm Run. Dữ liệu không bị mất."]));
A.push(sp());
A.push(P("Chạy lại cả file lần nữa cũng không sao (không xoá dữ liệu)."));
A.push(box("Đã cài pilot.sql từ trước (bản cũ)?", [
  "Không cần chạy lại cả file. Chỉ chạy thêm, mỗi file 1 lần, theo thứ tự (New query → dán → Run): `docs/setup/pilot-update-1.sql` (làm bài từ xa) → `docs/setup/pilot-update-2.sql` (phiếu hỏi ① ④). Không đụng mật khẩu, không mất dữ liệu.",
  "Thiếu update-1: học sinh vẫn làm bài nói được nhưng không lưu nơi làm, thời gian từng câu và phiếu hỏi. Thiếu update-2: nhóm G không được hỏi phiếu ① sau posttest."]));

A.push(H1("Bước 1 · Chuẩn bị (khoảng 1 tuần trước)"));
A.push(...steps(["Gửi **phiếu đồng ý** (mục 10 trong file Bo-kit-pilot-Voice-Guard.docx) cho phụ huynh ký; đọc lời ưng thuận cho học sinh.",
  "**Bốc thăm** chia học sinh vào nhóm G và C (tốt nhất bốc từng em; nếu chia theo lớp thì ghi rõ là bán thực nghiệm).",
  `Mở trang giáo viên ${L.teacher} → nhập mật khẩu + tên người chấm (GV1) → **Kết nối**.`,
  "Tab **👥 Học sinh** → điền Số mã, chọn Nhóm G, Ghi chú (vd. 7A), EXP × 1 → **➕ Tạo mã**. Làm lại một lần cho nhóm C.",
  "**🖨️ In phiếu mã** → cắt phát cho từng em. **⬇️ Danh sách mã (CSV)** → mở Excel, tự điền cột tên. **Giữ file này riêng**, không đưa tên lên hệ thống.",
  "Gửi cho giáo viên hỗ trợ file **Huong-dan-giao-vien-kiem-tra.docx** + mật khẩu (nếu họ chấm)."]));

A.push(H1("Bước 2 · Chạy thử với 1 học sinh"));
A.push(...steps(["Tạo 1 mã thử (ghi chú “THU”). Cho 1 em (không thuộc mẫu) làm pretest rồi chơi 70 phút.",
  "Nếu em chưa tới **Lv.5** sau 70 phút: xoá các mã thật đã tạo (✏️ → Xoá mã) và tạo lại với **EXP × 1.5**. Mọi học sinh phải cùng một hệ số.",
  "Kiểm tra trên điện thoại thật: micro ghi âm được, giáo viên nghe được bản ghi ở tab Chấm bài nộp.",
  "Xong thì xoá mã thử để không lẫn vào dữ liệu."]));

A.push(H1("Bước 3 · Pretest (cả 2 nhóm)"));
A.push(...steps([`Gửi link ${L.pre} (Zalo / mã QR / viết lên bảng). Nên làm **tập trung tại lớp** có giáo viên trông.`,
  "Học sinh: nhập mã → điền tuổi, giới tính, lớp, số năm học tiếng Anh… → **phiếu hỏi ④** (18 câu bấm 1–5, khoảng 3 phút) → thử micro → 24 câu (khoảng 8 phút).",
  "Theo dõi ở tab **Học sinh**, cột **Trước**: 🎙 18/24 … = đã nộp 18 câu; ✓ = đã xong. Bấm 🔄 để cập nhật.",
  "Em nào vắng: hẹn làm bù trước buổi chơi 1. **Không cho em nào chơi game trước khi làm pretest.**"]));
A.push(box("🏠 Không tập trung được cả lớp? Cho làm TỪ XA (ở nhà) – được", [
  "Gửi link qua Zalo kèm lời dặn (mẫu trong file hướng dẫn giáo viên, mục 4), hạn **24–48 giờ**. Ai có thể thì gọi video nhóm 5–8 em cùng làm.",
  "Trước khi làm, học sinh chọn **làm ở đâu** (🏫 lớp / 💻 video / 🏠 nhà) và **tick cam kết tự làm**. Trang tự ghi **thời gian từng câu** và **số lần rời trang** (chuyển sang app khác, ví dụ Google Dịch).",
  "Câu bị đánh dấu ⚠️ = rời trang, hoặc nghĩ quá 30 giây trước khi nói. Tab Học sinh hiện ⚠️ + số câu; khi chấm, mỗi câu có dòng ⏱.",
  "**Quan trọng:** dùng **cùng một cách** cho cả 2 nhóm và cả pretest lẫn posttest (ví dụ: tất cả làm ở nhà). Ghi cách làm vào phần Phương pháp; nêu trong Hạn chế là không có người trông.",
  "Khi phân tích: chạy kết quả chính với mọi câu, rồi chạy lại **bỏ các câu ⚠️** (cột flag trong test_scores.csv) – gọi là phân tích độ nhạy. Hai kết quả giống nhau → kết luận vững."], "E6FCF5"));

A.push(H1("Bước 4 · 2 buổi chơi (chỉ nhóm G, mỗi buổi 35–40 phút)"));
A.push(...steps([`Học sinh mở ${L.game} → ô **“invite code”** nhập mã của em → cho phép micro.`,
  "Commander Vy tự chào; các em làm theo ô xanh **🎖️ Talk to Commander Vy**, ra cổng đánh quái, quay lại khi lên cấp.",
  "Tiến độ **tự lưu lên máy chủ** khoảng 30 giây / lần. Thoát ra, tắt máy, đổi máy: nhập lại mã là chơi tiếp đúng chỗ.",
  "Máy dùng chung: cuối buổi bấm nút **🧪** → **🚪 Đăng xuất** để em sau dùng.",
  "Buổi 2 (cách 1–3 ngày): chơi tiếp tới Lv.5, nhận huy hiệu. Xem tiến độ ở tab Học sinh, cột **Game** (Lv., số phút chơi thật).",
  "Nhóm C: học bình thường. Nếu em nhóm C thử nhập mã vào game, sẽ thấy thông báo chờ."]));

A.push(H1("Bước 5 · Posttest (cả 2 nhóm, ngay sau buổi 2)"));
A.push(P(`Gửi link ${L.post}. Làm **đúng cách như pretest** (cùng kiểu tổ chức, cùng thời lượng). Học sinh chỉ nhập mã (không phải điền lại thông tin). Trang tự hỏi phiếu ④ trước bài nói (cả 2 nhóm) và **phiếu ① sau bài nói (chỉ nhóm G)** – nhóm G cần thêm khoảng 4 phút.`));
A.push(box("📝 Phiếu hỏi ① ④ (đo kèm)", [
  "**④ Cảm xúc khi nói:** 10 câu lo âu khi nói (FLCAS) + 8 câu sẵn sàng nói (WTC). Cả 2 nhóm, lần Trước và Sau, làm **trước** bài nói.",
  "**① Trải nghiệm game:** 7 câu hứng thú (IMI) + 10 câu dễ dùng (SUS) + “có muốn chơi tiếp không”. Chỉ nhóm G, lần Sau, làm **sau** bài nói.",
  "Trên điện thoại: tự hiện trong trang làm bài, câu trả lời tự lưu lên máy chủ. Tab Học sinh hiện 📝 khi em đã làm phiếu.",
  "Em làm **1:1** hoặc mất mạng: dùng bản giấy **Phieu-hoi-pilot.docx** (in 1 tờ ④ mỗi lần, thêm 1 tờ ① cho nhóm G lần Sau), sau đó nhập tay vào survey_items.csv.",
  "Lần trì hoãn không có phiếu."], "E6FCF5"));

A.push(H1("Bước 6 · Chấm điểm"));
A.push(...steps(["Người chấm 1 (GV1): trang giáo viên → tab **🎧 Chấm bài nộp** → để bật **Chấm mù** → bấm **🎧 Chấm** từng bài → nghe từng câu → bấm 0 / 1 / 2 (lưu ngay).",
  "Người chấm 2 (GV2): đăng nhập cùng mật khẩu, ô Người chấm gõ **GV2**, chấm lại khoảng **25%** số bài (chọn ngẫu nhiên, chia đều trước / sau và 2 nhóm).",
  "Tab **📊 Kết quả & dữ liệu** → mục **Độ tin cậy giữa 2 người chấm**: κ có trọng số ≥ 0,61 là đạt. Thấp hơn: 2 người ngồi lại thống nhất rubric, chấm lại phần lệch.",
  "Chi tiết thang chấm + đáp án: file Huong-dan-giao-vien-kiem-tra.docx."]));

A.push(H1("Bước 7 · (Tuỳ chọn) Kiểm tra trì hoãn – sau 1–2 tuần"));
A.push(P(`Link ${L.delayed}. Cả 2 nhóm. Giữa posttest và bài này, nhóm G không chơi thêm, nhóm C vẫn chưa được mở game.`));

A.push(H1("Bước 8 · Mở game cho nhóm C"));
A.push(P("Sau bài kiểm tra **cuối cùng**: tab **Học sinh** → **▶ Mở game cho nhóm C**. Các em nhóm C nhập mã vào game như nhóm G."));

A.push(H1("Bước 9 · Tải dữ liệu để phân tích"));
A.push(table([28, 72], [["File (tab Kết quả & dữ liệu)", "Dùng để"],
  ["participants.csv", "1 dòng / học sinh: nhóm, tuổi, giới tính, lớp, số năm học tiếng Anh…, điểm trước / sau / trì hoãn, mức tăng, nơi làm bài, cam kết, số câu ⚠️, thời gian chơi, cấp, số lượt nói → **phân tích chính (ANCOVA)**"],
  ["items_prepost.csv", "Học sinh × 24 mục: điểm từng mục + số ⭐, số lần luyện trong game → H3"],
  ["test_scores.csv", "Mọi điểm, mỗi người chấm 1 cột → độ tin cậy trong SPSS / R. Kèm nơi làm (place), thời gian nghĩ / tổng mỗi câu (think_s, total_s), số lần rời trang (left_app), câu bị đánh dấu (flag = 1)"],
  ["game_events.csv", "Mọi lượt nói, thẻ, cấp trong game → mô tả quá trình học"],
  ["survey_items.csv", "Phiếu hỏi: từng câu trả lời 1–5 + điểm đã đảo câu ngược → tính Cronbach’s α. Điểm tổng (pre_anx, post_anx, pre_wtc, post_wtc, imi, sus, want_more) đã nằm sẵn trong participants.csv"]]));
A.push(sp());
A.push(P("Ô **Tổng quan** trên trang cho xem nhanh điểm trung bình từng nhóm. Phân tích chính thức làm trong SPSS / JASP / R (xem mục 2 file Bo-kit)."));

A.push(H1("Xử lý nhanh"));
A.push(table([38, 62], [["Gặp", "Làm"],
  ["Học sinh cần làm lại cả bài kiểm tra", "Tab Học sinh → ô của lần đó → nút **↺** → gõ LAM LAI. (Xoá ghi âm + điểm của lượt đó.)"],
  ["Nhập sai thông tin tuổi / giới tính", "Tab Học sinh → **✏️** → sửa → Lưu."],
  ["Em quên mã", "Tra file CSV mã ↔ tên của bạn."],
  ["Em lỡ chơi game trước pretest", "Ghi lại, cân nhắc loại em đó khỏi phân tích (báo cáo trong bài)."],
  ["Trang giáo viên báo “Sai mật khẩu”", "Gõ lại cẩn thận (phân biệt hoa thường). Sai 10 lần liền: chờ 15 phút."],
  ["Trang báo “Máy chủ pilot chưa được cài”", "Chưa chạy Bước 0, hoặc chạy bị lỗi – chạy lại pilot.sql."],
  ["Muốn xoá hẳn dữ liệu sau nghiên cứu", "Tab Học sinh → ✏️ từng mã → Xoá mã (xoá cả ghi âm, điểm, dữ liệu game của mã đó)."]]));
await save("Huong-dan-chay-pilot.docx", "Hướng dẫn chạy pilot", A);

/* =============== 2. HƯỚNG DẪN GIÁO VIÊN HỖ TRỢ KIỂM TRA =============== */
nref = 0;
const G = [];
G.push(...cover("Hướng dẫn giáo viên hỗ trợ kiểm tra nói", "Tổ chức pretest / posttest · xử lý sự cố · chấm điểm 0 / 1 / 2"));
G.push(box("Tóm tắt 30 giây", [
  "Bài kiểm tra nói có **24 câu** (khoảng 8 phút): A – nhìn hình gọi tên đồ vật, B – nghe tình huống nói câu, C – nghe tình huống đặt câu hỏi.",
  "Học sinh làm trên **điện thoại**, mỗi câu bấm 🎙 nói, máy ghi âm và tự gửi lên. Thầy cô **trông lớp, giúp kỹ thuật, không giúp nội dung**.",
  "Sau đó thầy cô **nghe ghi âm và chấm 0 / 1 / 2** trên trang giáo viên."], "E6FCF5"));
G.push(sp());
G.push(table([30, 70], [["", "Link"], ["Học sinh làm PRETEST", L.pre], ["Học sinh làm POSTTEST", L.post], ["Trang giáo viên (chấm)", L.teacher]]));

G.push(H1("1. Nguyên tắc vàng khi trông kiểm tra"));
["**Không gợi ý, không dịch, không nhắc từ**, không nói “đúng rồi / sai rồi”. Chỉ giúp phần kỹ thuật (mã, micro, mạng).",
 "Mỗi em làm **một mình**: ngồi giãn cách, không hỏi bạn, không tra từ điển / Google / app.",
 "Em không biết thì bấm **“Em không biết”** để sang câu sau – không sao cả, không bị phạt.",
 "Không chụp ảnh / quay màn hình đề. Không nói trước nội dung bài.",
 "Pretest và posttest tổ chức **giống hệt nhau** (cùng phòng / cùng kiểu, cùng thời lượng, cùng lời dặn)."].forEach(s => G.push(B(s)));

G.push(H1("2. Trước buổi kiểm tra"));
["Nhận **phiếu mã** của từng em (VG-XXXX-XXXX) từ người nghiên cứu. Mã thay cho tên – không ghi tên lên đâu cả.",
 "Phòng yên tĩnh, **wifi ổn định** (hoặc 4G). Nếu có: tai nghe có micro, ngồi cách nhau ít nhất 1 m.",
 "Điện thoại sạc pin > 30%, dùng **Chrome** (Android) hoặc **Safari** (iPhone). Không dùng chế độ ẩn danh.",
 "Chuẩn bị link: viết lên bảng, gửi Zalo nhóm lớp, hoặc in mã QR.",
 "Tự làm thử 1 lần bằng mã thử (người nghiên cứu cấp) để biết các màn hình."].forEach(s => G.push(B(s)));

G.push(H1("3. Trong buổi kiểm tra (khoảng 15 phút cả lớp)"));
G.push(H2("Lời dặn đọc cho học sinh"));
G.push(box("Đọc to:", ["“Hôm nay các em làm một bài nói tiếng Anh ngắn trên điện thoại, khoảng 8 phút. Bài này **không tính điểm** học tập. Các em mở link trên bảng, nhập mã trên phiếu của mình – **không nhập tên**. Mỗi câu, các em bấm nút micro màu xanh, nói tiếng Anh, rồi bấm lại để dừng. Được nghe lại và nói lại 1 lần. Không biết thì bấm ‘Em không biết’. Các em tự làm, không hỏi bạn, không tra từ. Gặp lỗi máy thì giơ tay, thầy/cô đến giúp.”"], "F1F3F9"));
G.push(H2("Học sinh sẽ thấy lần lượt"));
G.push(...steps(["**Nhập mã** → Bắt đầu.",
  "**Trước khi bắt đầu**: chọn đang làm ở đâu (🏫 lớp / 💻 video / 🏠 nhà) và tick **“Em hứa”** tự làm, không tra từ.",
  "(Chỉ bài đầu tiên) **Vài thông tin về em**: tuổi, giới tính, lớp, số năm học tiếng Anh, có học thêm không, chơi game bao lâu. Nhắc các em điền đúng.",
  "**Phiếu hỏi ④** (2 trang, 18 câu): em bấm 1–5 theo cảm nhận của mình. Nhắc: không có đúng sai, trả lời thật lòng. (Bài Sau của nhóm G: cuối bài còn **phiếu ①** về game.)",
  "**Thử micro**: bấm 🎙, nói “One, two, three”, bấm lại, nghe lại. Không nghe thấy → xem mục 4.",
  "**Phần A** (14 hình): máy đọc “What is this?”, em nói tên đồ vật.",
  "**Phần B** (7 tình huống): đọc tình huống tiếng Việt, em nói câu tiếng Anh.",
  "**Phần C** (3 tình huống): em đặt câu hỏi tiếng Anh.",
  "Mỗi phần có 1 **câu mẫu** (không tính điểm, không ghi âm).",
  "Màn hình **🎉 Xong rồi!** → em giơ tay, thầy/cô xác nhận rồi em mới đóng trang."]));
G.push(P("Nếu màn hình báo **“Đang gửi bài…”**: giữ trang mở, có mạng là tự gửi; vẫn kẹt thì bấm **Gửi lại**."));

G.push(H1("4. Làm bài từ xa (học sinh ở nhà)"));
G.push(P("Dùng khi không tập trung được cả lớp. Kỹ thuật chạy y như ở lớp; chỉ khác là không có người trông, nên cần dặn kỹ và theo dõi."));
G.push(...steps(["Thống nhất với người nghiên cứu: **mọi em, mọi lần** đều làm theo cùng một cách (ví dụ: tất cả làm ở nhà). Không trộn lần trước ở lớp, lần sau ở nhà.",
  "Gửi tin nhắn mẫu bên dưới qua Zalo nhóm lớp / phụ huynh, kèm link và hạn làm (**24–48 giờ**). Mã của từng em gửi riêng (tin nhắn riêng hoặc phiếu mã).",
  "Nếu được: hẹn gọi **video nhóm 5–8 em** (Zoom / Google Meet / Zalo), bật camera, cùng làm trong 10–15 phút – gần bằng làm ở lớp. Khi đó các em chọn “💻 Gọi video với thầy/cô”.",
  "Theo dõi trên trang giáo viên, tab **Học sinh**, cột Trước / Sau: 🎙 số câu đã nộp, ✓ đã xong, 🏠 / 💻 / 🏫 nơi làm, ⚠️ số câu bị đánh dấu.",
  "Gần hết hạn: nhắn riêng các em chưa có ✓. Em làm dở chỉ cần mở lại link, nhập mã là làm tiếp."]));
G.push(box("Tin nhắn mẫu gửi học sinh / phụ huynh", [
  "“Chào các em và quý phụ huynh. Các em làm một bài nói tiếng Anh ngắn (khoảng 8 phút) trên điện thoại **trước [giờ, ngày]**. Bài **không tính điểm** học tập.",
  "Link: [dán link]. Mã của em: [mã riêng]. Không nhập tên.",
  "Nhờ phụ huynh cho con ngồi **chỗ yên tĩnh, một mình**. Con **tự làm, không tra từ điển / Google Dịch, không ai nhắc**, không chuyển sang app khác khi đang làm. Con không biết câu nào thì bấm ‘Em không biết’ – không sao cả. Cần cho phép trình duyệt dùng micro. Gặp lỗi thì nhắn thầy/cô. Cảm ơn!”"], "F1F3F9"));
G.push(sp());
G.push(P("Trang tự ghi lại cho mỗi câu: **thời gian nghĩ** trước khi bấm nói, **tổng thời gian**, **số lần rời trang** (em chuyển sang app khác, ví dụ Google Dịch). Câu bị đánh dấu **⚠️** khi em rời trang hoặc nghĩ quá 30 giây. Đánh dấu **không** tự trừ điểm – người nghiên cứu dùng nó khi phân tích."));

G.push(H1("5. Xử lý sự cố"));
G.push(table([36, 64], [["Gặp", "Làm"],
  ["“Mã chưa đúng”", "Kiểm tra lại phiếu (dễ nhầm chữ / số). Mã có dạng VG-XXXX-XXXX, không có chữ O, I, S, số 0, 1, 2, 5, 8."],
  ["“Không mở được micro” (Android, Chrome)", "Chạm biểu tượng ổ khoá / ⓘ cạnh địa chỉ web → Quyền (Permissions) → Micrô → Cho phép → tải lại trang."],
  ["“Không mở được micro” (iPhone, Safari)", "Chạm **aA** cạnh địa chỉ web → Cài đặt trang web → Micrô → Cho phép → tải lại trang. Hoặc Cài đặt → Safari → Micrô."],
  ["Ghi âm nghe rất nhỏ / toàn tiếng ồn", "Cho em cầm điện thoại gần miệng hơn (15–20 cm), ra chỗ yên hơn, hoặc dùng tai nghe có micro."],
  ["Mất mạng, tắt nhầm trang, hết pin", "Mở lại link, nhập lại mã → làm tiếp từ câu chưa nộp (câu đã nộp được giữ)."],
  ["Em bấm nhầm “Em không biết” / gửi nhầm", "Không sửa được trong bài. Ghi lại mã + số câu, báo người nghiên cứu."],
  ["Em cần làm lại cả bài", "Báo người nghiên cứu (họ bấm ↺ trên trang giáo viên)."],
  ["“Em đã nộp bài này rồi”", "Bài đã xong – không cần làm nữa."],
  ["“Bài này thầy/cô đã chấm trực tiếp với em rồi”", "Em đã làm 1:1 với giáo viên ở lần này; không làm lại qua link."]]));

G.push(H1("6. Cách B: kiểm tra 1:1 (chỉ khi người nghiên cứu chọn cách này)"));
G.push(...steps([`Thầy/cô mở ${L.teacher} → nhập mật khẩu + tên người chấm → Kết nối → tab **📝 Chấm trực tiếp**.`,
  "Nhập mã học sinh, chọn lần kiểm tra (Trước / Sau). Nếu hiện ô thông tin, hỏi em tuổi, giới tính… và điền.",
  "Đưa màn hình cho em nhìn hình / tình huống. Hỏi theo câu hiện trên màn hình (“What is this?” / “Em nói gì bằng tiếng Anh?”).",
  "Được hỏi lại 1 lần, chờ tối đa khoảng 8 giây. Bấm 0 / 1 / 2 ngay (bấm 👁 để xem đáp án). Im lặng → 0.",
  "Hết bài, bấm **Học sinh tiếp theo**. Điểm tự gửi lên máy chủ."]));
G.push(P("Một nghiên cứu chỉ dùng **một cách** (tự làm qua link **hoặc** 1:1) cho mọi em, mọi lần."));

G.push(pb());
G.push(H1("7. Chấm bài (nghe ghi âm)"));
G.push(H2("Đăng nhập"));
G.push(...steps([`Mở ${L.teacher} (nên dùng **máy tính + Chrome**, có loa / tai nghe).`,
  "Ô **Mật khẩu giáo viên**: mật khẩu chung người nghiên cứu đưa. Ô **Người chấm**: tên viết tắt **riêng của bạn** (vd. GV1 hoặc GV2) – **luôn dùng đúng tên này** mỗi lần chấm.",
  "Bấm **Kết nối** → tab **🎧 Chấm bài nộp**."]));
G.push(H2("Chấm"));
G.push(...steps(["Giữ bật **Chấm mù** (không thấy mã học sinh, không biết bài trước hay sau, nhóm nào) – để chấm công bằng.",
  "Bấm **🎧 Chấm** ở một bài → nghe từng câu (▶) → bấm **0 / 1 / 2**. Điểm lưu ngay, ô chuyển màu xanh.",
  "Muốn ghi lại em nói gì thì gõ vào ô dưới (không bắt buộc, có ích khi 2 người chấm cần đối chiếu).",
  "Câu em bấm “Em không biết” được tự chấm 0.",
  "Dưới mỗi bản ghi có dòng **⏱** (thời gian nghĩ, rời trang). Dòng đỏ ⚠️ = đáng ngờ. **Vẫn chấm theo những gì nghe được**; nếu nghe thấy em **đọc theo chữ** (giọng đều đều như đọc), **có người nhắc**, hoặc tiếng máy đọc (Google Dịch), gõ ghi chú vào ô “em nói gì” (vd. “có người nhắc”).",
  "Bấm **✓ Xong – về danh sách**. Đánh dấu “Chỉ bài tôi chưa chấm xong” để danh sách chỉ còn bài cần chấm.",
  "**Người chấm 2** chỉ chấm khoảng 25% số bài (theo danh sách người nghiên cứu đưa), và **không xem điểm của người 1** trước khi chấm."]));
G.push(H2("Quy tắc chung"));
["Chấm **câu trả lời cuối cùng** em nói trong bản ghi.",
 "Chấm **ý nghĩa + từ / cấu trúc mục tiêu**, không trừ điểm giọng địa phương. Phát âm sai 1 âm nhưng vẫn nhận ra từ → vẫn tính.",
 "Nói tiếng Việt, im lặng, nói từ khác nghĩa → 0.",
 "Phân vân giữa 2 mức: chọn mức thấp hơn và ghi chú lại; cuối buổi trao đổi với người chấm kia.",
 "Chấm mỗi lần 1 phiên khoảng 30–40 phút rồi nghỉ, để không mệt mà chấm lệch."].forEach(s => G.push(B(s)));

G.push(H2("Thang chấm từng phần"));
G.push(table([16, 28, 28, 28], [["Phần", "2 điểm", "1 điểm", "0 điểm"]].concat(PILOT_TEST.sections.map(s => [s.id + " · " + s.name, s.rule2, s.rule1, s.rule0]))));

G.push(H1("8. Đáp án 24 câu"));
G.push(P("Thứ tự câu trên điện thoại khác nhau giữa trước / sau – tra theo **tên mục**. MT = mục tiêu (có trong game), ĐC = đối chứng (không có trong game) – chấm như nhau."));
PILOT_TEST.sections.forEach(s => {
  G.push(H2("Phần " + s.id + " · " + s.name));
  const rows = [["Mục", s.id === "A" ? "Hình" : "Tình huống (học sinh đọc)", "2 điểm", "1 điểm (ví dụ)"]];
  s.items.forEach(it => rows.push([(it.kind === "target" ? "MT" : "ĐC"), s.id === "A" ? (it.photo || it.id.slice(2)) : it.prompt, "**" + it.answer + "**", it.one || ""]));
  G.push(table([7, s.id === "A" ? 20 : 40, s.id === "A" ? 33 : 26, s.id === "A" ? 40 : 27], rows));
});

G.push(H1("9. Bảo mật"));
["Không chia sẻ mật khẩu giáo viên; không đăng nhập trên máy công cộng (nếu có, không tick “Nhớ mật khẩu”).",
 "Không tải ghi âm ra ngoài, không gửi ghi âm qua mạng xã hội.",
 "Không ghi tên học sinh vào ô ghi chú hay ô “em nói gì”.",
 "Danh sách mã ↔ tên chỉ người nghiên cứu giữ."].forEach(s => G.push(B(s)));
await save("Huong-dan-giao-vien-kiem-tra.docx", "Hướng dẫn giáo viên hỗ trợ kiểm tra nói", G);
})();
