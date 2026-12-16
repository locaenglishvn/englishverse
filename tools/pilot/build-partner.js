// Dựng file Word cho GIÁO VIÊN CỘNG TÁC (16/12): triển khai pilot TỪ XA với lớp của mình + CHẤM CHÉO lớp của nhau (3 GV = 3 người chấm).
//   docs/pilot/Huong-dan-GV-cong-tac.docx
// Thang chấm + đáp án lấy từ docs/pilot/items.js (khớp trang làm bài + trang chấm). Chạy: node tools/pilot/build-partner.js
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const { PILOT_TEST } = require(ROOT + "/docs/pilot/items.js");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, HeadingLevel, PageBreak, LevelFormat, BorderStyle, Footer, PageNumber } = require("docx");

const FONT = "Times New Roman", W = 9638, OUT = "Huong-dan-GV-cong-tac.docx", TITLE = "Hướng dẫn giáo viên cộng tác";
const SITE = "https://locaenglishvn.github.io/englishverse/";
const L = { teacher: SITE + "docs/pilot/test.html", pre: SITE + "docs/pilot/lam-bai.html?t=pre", post: SITE + "docs/pilot/lam-bai.html?t=post",
  delayed: SITE + "docs/pilot/lam-bai.html?t=delayed", game: SITE, check: SITE + "docs/pilot/kiem-tra-am-thanh.html" };
const t = (s, o = {}) => new TextRun(Object.assign({ text: s, font: FONT }, o));
const rich = s => s.split(/(\*\*[^*]+\*\*|`[^`]+`)/).filter(Boolean).map(x => x.startsWith("**") ? t(x.slice(2, -2), { bold: true }) : x.startsWith("`") ? t(x.slice(1, -1), { font: "Consolas", size: 20, color: "0B5D4A" }) : t(x));
const P = (s, o = {}) => new Paragraph(Object.assign({ children: rich(s), spacing: { after: 100 } }, o));
const H1 = s => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [t(s)] });
const H2 = s => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [t(s)] });
const B = s => new Paragraph({ numbering: { reference: "b", level: 0 }, children: rich(s), spacing: { after: 60 } });
let nref = 0; const steps = arr => { const r = "n" + (++nref); return arr.map(s => new Paragraph({ numbering: { reference: r, level: 0 }, children: rich(s), spacing: { after: 60 } })); };
const border = { style: BorderStyle.SINGLE, size: 4, color: "B7BFCC" };
function table(widths, rows, fill) {
  const sum = widths.reduce((a, b) => a + b, 0), ws = widths.map(w => Math.round(w / sum * W)); ws[ws.length - 1] += W - ws.reduce((a, b) => a + b, 0);
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: ws,
    rows: rows.map((r, ri) => new TableRow({ tableHeader: ri === 0, cantSplit: true, children: r.map((c, ci) => new TableCell({
      width: { size: ws[ci], type: WidthType.DXA }, borders: { top: border, bottom: border, left: border, right: border },
      shading: ri === 0 ? { type: ShadingType.CLEAR, fill: fill || "DCEBF5", color: "auto" } : undefined, margins: { top: 50, bottom: 50, left: 80, right: 80 },
      children: [new Paragraph({ children: ri === 0 ? [t(c, { bold: true })] : rich(c), spacing: { after: 0 } })] })) })) });
}
const box = (title, lines, fill = "FFF8E6") => new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows: [new TableRow({ cantSplit: true, children: [new TableCell({
  width: { size: W, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill, color: "auto" }, borders: { top: border, bottom: border, left: border, right: border }, margins: { top: 100, bottom: 100, left: 140, right: 140 },
  children: [new Paragraph({ children: [t(title, { bold: true })], spacing: { after: 60 } })].concat(lines.map(s => new Paragraph({ children: rich(s), spacing: { after: 60 } }))) })] })] });
const sp = () => new Paragraph({ children: [], spacing: { after: 80 } });
const pb = () => new Paragraph({ children: [new PageBreak()] });
const msg = (title, lines) => [box("💬 " + title, lines, "F1F3F9"), sp()];

const D = [];
D.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 80 }, children: [t("EnglishVerse · Pilot “Trở thành Voice Guard”", { size: 22, color: "667085" })] }));
D.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [t(TITLE, { bold: true, size: 36, color: "12355B" })] }));
D.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 300 }, children: [t("Triển khai từ xa với lớp của thầy/cô · chấm chéo bài nói của 2 lớp bạn", { italics: true, size: 22 })] }));

/* ---------- 1. TÓM TẮT ---------- */
D.push(H1("1. Tóm tắt trong 1 phút"));
D.push(P("Thầy/cô giúp thử nghiệm game học tiếng Anh **EnglishVerse**. Lớp của thầy/cô chia làm 2 nhóm bằng bốc thăm: nhóm **G** chơi game khoảng 70 phút (2 buổi), nhóm **C** học bình thường. Cả 2 nhóm làm **bài nói 8 phút trên điện thoại** trước và sau. Mọi việc làm **từ xa**, học sinh dùng điện thoại ở nhà. Nhóm C được chơi game sau khi thu xong dữ liệu."));
D.push(table([30, 70], [["Việc của thầy/cô", "Thời gian ước tính"],
  ["**A.** Bốc thăm chia nhóm, xin phiếu đồng ý, phát mã cho học sinh", "khoảng 1 giờ (1 tuần trước)"],
  ["**B.** Gửi tin nhắn Zalo theo lịch, nhắc học sinh chưa làm, hỗ trợ khi các em gặp lỗi", "5–10 phút / ngày trong khoảng 10 ngày"],
  ["**C.** Chấm toàn bộ bài nói của **2 lớp bạn** (chấm mù) trên máy tính", "khoảng 5 phút / bài, 6–7 giờ tổng – xem mục 6"]]));
D.push(sp());
D.push(table([28, 72], [["Công cụ", "Link"],
  ["Trang giáo viên (theo dõi + chấm)", L.teacher], ["Học sinh làm bài TRƯỚC", L.pre], ["Học sinh làm bài SAU", L.post],
  ["(Tuỳ chọn) bài TRÌ HOÃN", L.delayed], ["Game (nhóm G)", L.game], ["Kiểm tra loa + micro khi em báo lỗi", L.check]]));
D.push(sp());
D.push(box("🔑 Mật khẩu trang giáo viên + tên người chấm", [
  "Người nghiên cứu gửi **mật khẩu riêng qua tin nhắn** (không ghi trong file này). Mỗi thầy/cô có **1 tên người chấm cố định**: **GV1**, **GV2** hoặc **GV3** (xem bảng phân công ở mục 6). Luôn gõ đúng tên đó mỗi lần đăng nhập."]));

/* ---------- 2. CHUẨN BỊ ---------- */
D.push(H1("2. Chuẩn bị (khoảng 1 tuần trước)"));
D.push(...steps([
  "**Phiếu đồng ý:** gửi phụ huynh mẫu phiếu đồng ý (người nghiên cứu gửi kèm), chụp ảnh phiếu đã ký gửi lại qua Zalo cũng được. Em nào phụ huynh không đồng ý thì **không tham gia** (vẫn có thể chơi game sau, không lấy dữ liệu).",
  "**Bốc thăm chia nhóm** trong danh sách các em đã đồng ý: viết tên lên giấy, trộn, rút lần lượt – lá thứ nhất nhóm G, lá thứ hai nhóm C, cứ thế xen kẽ. Hai nhóm bằng nhau (lệch tối đa 1 em). **Không tự chọn** em nào vào nhóm nào – bốc thăm là để so sánh công bằng.",
  "**Báo người nghiên cứu:** số em nhóm G, số em nhóm C. Người nghiên cứu tạo mã và gửi lại **danh sách mã** (file Excel, cột `group` = G / C, cột `note` = tên lớp của thầy/cô).",
  "**Ghép tên – mã:** thầy/cô tự điền tên học sinh vào cột `name_ghi_tay` cạnh mã, đúng nhóm đã bốc. **Giữ file này riêng**, không gửi lại tên cho ai, không ghi tên lên trang web.",
  "**Gửi mã riêng cho từng em** (tin nhắn riêng cho em / phụ huynh – tin mẫu 1 ở mục 4). Không đăng cả danh sách mã vào nhóm lớp."]));
D.push(box("Vì sao cả 3 lớp phải làm giống nhau?", [
  "Kết quả gộp 3 lớp. Nếu mỗi lớp làm một kiểu (lớp này ở nhà, lớp kia có video call; lớp này hạn 1 ngày, lớp kia 3 ngày) thì không biết khác biệt do game hay do cách làm. Vì vậy: **cùng lịch, cùng tin nhắn mẫu, cùng hạn 48 giờ** cho mọi lớp, mọi nhóm, cả bài trước lẫn bài sau."]));

/* ---------- 3. LỊCH ---------- */
D.push(H1("3. Lịch (khoảng 10 ngày + 1 lần sau 2 tuần)"));
D.push(P("Người nghiên cứu báo ngày bắt đầu chung cho cả 3 lớp. Số ngày dưới đây tính từ ngày đó."));
D.push(table([14, 33, 27, 26], [["Ngày", "Việc", "Nhóm G", "Nhóm C"],
  ["1–2", "**Bài nói TRƯỚC** (hạn 48 giờ) – tin 2", "Làm bài", "Làm bài"],
  ["3–4", "**Chơi buổi 1**, 35–40 phút – tin 3", "Chơi game", "Học bình thường"],
  ["5–7", "**Chơi buổi 2** tới Lv.5 – tin 4", "Chơi game", "Học bình thường"],
  ["8–9", "**Bài nói SAU** (hạn 48 giờ) – tin 5", "Làm bài + phiếu hỏi 4 phút", "Làm bài"],
  ["+ 2 tuần", "(Tuỳ chọn) **bài TRÌ HOÃN** – tin 6", "Làm bài", "Làm bài → **được mở game**"]]));
D.push(sp());
D.push(...steps([
  "Em nhóm G **chưa làm bài TRƯỚC thì chưa chơi** – nhắc em làm bài trước.",
  "Nhóm G chơi **đúng 2 buổi**, không cần chơi thêm sau khi đạt Lv.5 (game tự ghi số phút chơi thật).",
  "**Không dạy trước / ôn riêng** các từ trong game cho cả lớp trong thời gian này – dạy bình thường theo chương trình."]));

/* ---------- 4. TIN NHẮN MẪU ---------- */
D.push(pb());
D.push(H1("4. Tin nhắn Zalo mẫu (copy – sửa phần [ ] – gửi)"));
D.push(P("Gửi **đúng nguyên văn** cho mọi lớp để cách làm giống nhau. Tin cho nhóm G và nhóm C gửi **riêng** (nhắn riêng hoặc 2 nhóm Zalo)."));
D.push(...msg("Tin 1 · Gửi mã riêng (từng em / phụ huynh, cả 2 nhóm)", [
  "“Chào em và phụ huynh. Đây là **mã riêng** của em trong hoạt động thử nghiệm học tiếng Anh: **[VG-XXXX-XXXX]**. Em giữ mã này, không gửi cho bạn, **không cần nhập tên**. Thầy/cô sẽ gửi link và ngày làm sau. Cảm ơn!”"]));
D.push(...msg("Tin 2 · Bài nói TRƯỚC (cả 2 nhóm, hạn 48 giờ)", [
  "“Các em làm một **bài nói tiếng Anh ngắn (khoảng 8 phút)** trên điện thoại **trước [giờ, ngày]**. Bài **không tính điểm** học tập.",
  "Link: " + L.pre,
  "Trước khi làm: (1) bấm link trong Zalo sẽ hiện nút **“Mở bằng Safari”** (Android: **“Mở bằng Chrome”**) – bấm nút đó; (2) **tắt chế độ im lặng** của điện thoại; (3) máy hỏi micro thì bấm **Cho phép**.",
  "Ngồi **chỗ yên tĩnh, một mình**, **tự làm** – không tra từ điển / Google Dịch, không ai nhắc, không chuyển sang app khác. Câu nào không biết thì bấm “Em không biết”, không sao cả. Gặp lỗi nhắn thầy/cô nhé!”"]));
D.push(...msg("Tin 3 · Chơi game buổi 1 (chỉ nhóm G)", [
  "“Các em nhóm **Voice Guard** bắt đầu chơi game **EnglishVerse**! Buổi 1: chơi khoảng **35–40 phút**, trong **[ngày]**.",
  "Link: " + L.game + " → nhập **mã của em** vào ô mã mời (invite code) → **Start**. Nhớ: mở bằng **Safari / Chrome**, **tắt chế độ im lặng**, **cho phép micro**.",
  "Làm theo **Commander Vy** (ô xanh 🎖️ trên màn hình): học thẻ, ra cổng đánh quái bằng cách **giữ nút chiêu và nói tiếng Anh**. Game tự lưu, thoát ra vào lại vẫn chơi tiếp. iPhone: góc màn hình có **chấm cam** là micro đang bật, bình thường.”"]));
D.push(...msg("Tin 4 · Chơi game buổi 2 (chỉ nhóm G)", [
  "“Buổi 2: các em chơi tiếp khoảng **35–40 phút** (trước **[ngày]**) để lên **Lv.5** và nhận huy hiệu **Voice Guard**. Mở lại link, nhập lại mã là chơi tiếp đúng chỗ cũ: " + L.game + "”"]));
D.push(...msg("Tin 5 · Bài nói SAU (cả 2 nhóm, hạn 48 giờ)", [
  "“Các em làm lại **bài nói 8 phút** (giống lần trước) **trước [giờ, ngày]**. Lần này **chỉ cần nhập mã**. Các em nhóm Voice Guard làm thêm **phiếu hỏi khoảng 4 phút** về game – trả lời thật lòng, khen hay chê đều quý.",
  "Link: " + L.post,
  "Nhớ: Safari / Chrome, tắt chế độ im lặng, cho phép micro, chỗ yên tĩnh, tự làm.”"]));
D.push(...msg("Tin 6 · (Tuỳ chọn) Bài TRÌ HOÃN sau 2 tuần + mở game cho nhóm C", [
  "“Các em làm bài nói lần cuối (8 phút) **trước [giờ, ngày]**: " + L.delayed,
  "Nhóm còn lại: sau bài này các em **được chơi game** bằng chính mã của mình tại " + L.game + ". Cảm ơn các em đã tham gia!”"]));
D.push(...msg("Tin 7 · Nhắc em chưa làm (nhắn riêng)", [
  "“Em ơi, thầy/cô chưa thấy bài của em. Em làm trước **[giờ]** nhé, chỉ khoảng 8 phút. Làm dở thì mở lại link, nhập mã là làm tiếp. Có lỗi gì nhắn thầy/cô.”"]));

/* ---------- 5. THEO DÕI + HỖ TRỢ ---------- */
D.push(H1("5. Theo dõi và hỗ trợ học sinh"));
D.push(H2("Xem ai đã làm"));
D.push(...steps([`Mở ${L.teacher} → nhập **mật khẩu** + **tên người chấm** của thầy/cô → **Kết nối**.`,
  "Tab **👥 Học sinh** → tìm mã lớp mình (cột Ghi chú = tên lớp). Cột **Trước / Sau**: 🎙 18/24 = đã nộp 18 câu, ✓ = xong. Cột **Game**: Lv. và số phút chơi thật. Bấm 🔄 để cập nhật.",
  "Gần hết hạn: gửi tin 7 cho em chưa có ✓."]));
D.push(H2("Học sinh báo lỗi – làm gì"));
D.push(table([36, 64], [["Em báo", "Thầy/cô hướng dẫn"],
  ["Nói mà máy không nhận / không có tiếng / “đang mở trong Zalo”", "Em đang mở trong Zalo (Facebook…). Bấm nút **“Mở bằng Safari / Chrome”** trên màn hình, hoặc bấm **•••** góc trên → **Mở bằng trình duyệt**. Micro và loa chỉ chạy trong Safari / Chrome."],
  ["Không nghe máy đọc (iPhone)", "**Tắt chế độ im lặng** (nút gạt / nút Tác vụ bên hông, hoặc biểu tượng 🔕 trong Trung tâm điều khiển). YouTube vẫn kêu khi im lặng nhưng máy đọc của web thì không."],
  ["“Hãy cho phép micro” / không mở được micro", "iPhone: chạm **aA** cạnh địa chỉ web → Cài đặt trang web → Micrô → Cho phép, tải lại trang. Thêm: Cài đặt → Cài đặt chung → Bàn phím → bật **Đọc chính tả**. Android: chạm ổ khoá / ⓘ cạnh địa chỉ → Quyền → Micrô → Cho phép."],
  ["Lần đầu bấm nút nói không được gì", "Lần đầu máy hỏi quyền micro – bấm Cho phép rồi **giữ nút nói lại**."],
  ["“Mã chưa đúng”", "Gõ lại theo phiếu (dạng VG-XXXX-XXXX). Mã không có chữ O, I, S và số 0, 1, 2, 5, 8."],
  ["Đang chơi tự về quảng trường / mất tiến độ", "Mở lại link, nhập lại mã – game lưu trên máy chủ khoảng 30 giây / lần. Vẫn mất: báo người nghiên cứu mã + giờ."],
  ["Vẫn lỗi sau khi làm các bước trên", `Nhờ em mở ${L.check} **bằng Safari / Chrome**, làm 3 bước, bấm **📋 Chép kết quả** gửi thầy/cô → chuyển cho người nghiên cứu.`],
  ["Em lỡ bấm nhầm / cần làm lại cả bài", "Không tự sửa được. Báo người nghiên cứu mã + lần làm (Trước / Sau)."]]));

/* ---------- 6. CHẤM CHÉO ---------- */
D.push(pb());
D.push(H1("6. Chấm bài nói (chấm chéo, chấm mù)"));
D.push(P("Mỗi bài được **2 người chấm trọn vẹn**, độc lập. Thầy/cô chấm **toàn bộ bài của 2 lớp kia**, **không chấm lớp mình**: nghe giọng là nhận ra học sinh mình và biết em ở nhóm nào → không còn chấm mù. Điểm cuối cùng của mỗi câu = **trung bình 2 người chấm**; độ lệch giữa 2 người cho ra **độ tin cậy giữa người chấm** (bài báo bắt buộc báo cáo)."));
D.push(table([20, 40, 40], [["Người chấm", "Chấm TOÀN BỘ bài của", "Không chấm"],
  ["**GV1** = [tên, lớp]", "lớp của GV2 + lớp của GV3", "lớp mình"],
  ["**GV2** = [tên, lớp]", "lớp của GV1 + lớp của GV3", "lớp mình"],
  ["**GV3** = [tên, lớp]", "lớp của GV1 + lớp của GV2", "lớp mình"]]));
D.push(sp());
D.push(box("Khi nào chấm? Mất bao lâu?", ["**Sau khi cả 3 lớp xong bài SAU** (ngày 10 trở đi). Chấm lẫn lộn bài trước và bài sau cùng lúc – trang ẩn bài nào trước / sau, nhóm nào – nên chấm công bằng. Ước tính **5 phút / bài**: mỗi lớp 20 em có 40 bài (trước + sau) → 2 lớp = 80 bài ≈ **6–7 giờ / người**. Chia thành nhiều phiên 30–40 phút trong khoảng 1 tuần. Có bài trì hoãn thì cộng thêm khoảng một nửa."]));
D.push(H2("Cách chấm trên trang giáo viên"));
D.push(...steps([`Mở ${L.teacher} bằng **máy tính + Chrome**, đeo tai nghe.`,
  "Nhập **mật khẩu**, ô **Người chấm** gõ đúng **GV1 / GV2 / GV3** của mình → **Kết nối** → tab **🎧 Chấm bài nộp**.",
  "Ô **“Mọi lớp (ghi chú)”** → chọn **một trong 2 lớp được phân công** (xong lớp này mới sang lớp kia). Giữ tick **Chấm mù** và **Chỉ bài tôi chưa chấm xong**.",
  "Bấm **🎧 Chấm** → nghe từng câu (▶) → bấm **0 / 1 / 2** (lưu ngay). Muốn thì gõ lại em nói gì vào ô bên dưới.",
  "Câu em bấm “Em không biết” đã tự được 0. Dòng **⏱ ⚠️** (em rời trang / nghĩ quá lâu): **vẫn chấm theo những gì nghe được**; nếu nghe thấy có người nhắc hoặc tiếng máy đọc, ghi chú vào ô.",
  "**Chấm độc lập:** không hỏi, không xem điểm của người kia trước khi chấm xong (cột “Người chấm” chỉ cho biết ai đã chấm, không hiện điểm).",
  "Xong mỗi bài bấm **✓ Xong – về danh sách**. Hết việc thì báo người nghiên cứu."]));
D.push(H2("Quy tắc chung"));
["Chấm **câu trả lời cuối cùng** em nói trong bản ghi.",
 "Chấm **ý nghĩa + từ / mẫu câu mục tiêu**; không trừ điểm giọng. Phát âm lệch nhưng vẫn nhận ra từ → vẫn tính.",
 "Nói tiếng Việt, im lặng, nói từ khác nghĩa → 0.",
 "Phân vân giữa 2 mức → chọn **mức thấp hơn** và ghi chú lại.",
 "Trước khi chấm thật: cả 3 thầy/cô **chấm thử cùng 2–3 bài** rồi gọi nhau 15 phút so điểm, thống nhất cách hiểu thang chấm (người nghiên cứu chọn bài)."].forEach(s => D.push(B(s)));
D.push(H2("Thang chấm từng phần"));
D.push(table([16, 28, 28, 28], [["Phần", "2 điểm", "1 điểm", "0 điểm"]].concat(PILOT_TEST.sections.map(s => [s.id + " · " + s.name, s.rule2, s.rule1, s.rule0]))));

/* ---------- 7. BẢO MẬT ---------- */
D.push(H1("7. Bảo mật và đạo đức"));
["Không chia sẻ mật khẩu; không bấm “Nhớ mật khẩu” trên máy dùng chung.",
 "Không tải ghi âm ra ngoài, không gửi ghi âm / ảnh màn hình chấm qua mạng xã hội.",
 "Không ghi tên học sinh vào bất kỳ ô nào trên trang web. Danh sách tên – mã chỉ thầy/cô giữ.",
 "Trang giáo viên cho xem mọi lớp: chỉ dùng tab **Học sinh** để theo dõi lớp mình và tab **Chấm bài nộp** để chấm.",
 "Em hoặc phụ huynh muốn rút khỏi nghiên cứu lúc nào cũng được – báo người nghiên cứu mã của em để xoá dữ liệu."].forEach(s => D.push(B(s)));

/* ---------- PHỤ LỤC: ĐÁP ÁN ---------- */
D.push(pb());
D.push(H1("Phụ lục · Đáp án 24 câu"));
D.push(P("Thứ tự câu trên điện thoại khác nhau giữa bài trước / sau – tra theo **tên mục**. MT = mục tiêu (có trong game), ĐC = đối chứng (không có trong game) – chấm như nhau, **không nói cho học sinh** mục nào có trong game."));
PILOT_TEST.sections.forEach(s => {
  D.push(H2("Phần " + s.id + " · " + s.name));
  const rows = [["Mục", s.id === "A" ? "Hình" : "Tình huống (học sinh đọc)", "2 điểm", "1 điểm (ví dụ)"]];
  s.items.forEach(it => rows.push([(it.kind === "target" ? "MT" : "ĐC"), s.id === "A" ? (it.photo || it.id.slice(2)) : it.prompt, "**" + it.answer + "**", it.one || ""]));
  D.push(table([7, s.id === "A" ? 20 : 40, s.id === "A" ? 33 : 26, s.id === "A" ? 40 : 27], rows));
});

const nums = [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] }];
for (let i = 1; i <= nref; i++) nums.push({ reference: "n" + i, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 300 } } } }] });
const doc = new Document({ creator: "EnglishVerse", title: TITLE,
  styles: { default: { document: { run: { font: FONT, size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 30, bold: true, color: "12355B" }, paragraph: { spacing: { before: 280, after: 120 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 26, bold: true, color: "0B7285" }, paragraph: { spacing: { before: 180, after: 80 }, keepNext: true, outlineLevel: 1 } }] },
  numbering: { config: nums },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [t(TITLE + " · trang ", { size: 18, color: "667085" }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: "667085" })] })] }) },
    children: D }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(path.join(ROOT, "docs/pilot", OUT), b); console.log("ok", OUT); });
