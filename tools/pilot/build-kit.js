// Dựng bộ kit pilot (Word) từ docs/pilot/items.js + voiceguard.js. Cần: npm docx (có sẵn), ảnh PNG: python3 tools/pilot/img.py
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../.."), IMG = path.join(__dirname, "img");   // chạy: node tools/pilot/build-kit.js docs/pilot/Bo-kit-pilot-Voice-Guard.docx (cần ảnh PNG trong tools/pilot/img: python3 tools/pilot/img.py)
const { PILOT_TEST, pilotOrder } = require(ROOT + "/docs/pilot/items.js");
global.window = {}; eval(fs.readFileSync(ROOT + "/voiceguard.js", "utf8") + ";global.VGQ=VG_QUEST;");
const D = require("docx");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, HeadingLevel, ImageRun, PageBreak, LevelFormat, BorderStyle, Footer, PageNumber, TableOfContents } = D;

const FONT = "Times New Roman", W = 9638;   // A4, lề 2 cm → 9638 DXA
const t = (s, o = {}) => new TextRun(Object.assign({ text: s, font: FONT }, o));
const P = (c, o = {}) => new Paragraph(Object.assign({ children: Array.isArray(c) ? c : [typeof c === "string" ? t(c) : c], spacing: { after: 100 } }, o));
const H1 = s => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [t(s)] });
const H2 = s => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [t(s)] });
const B = (c, lvl = 0) => new Paragraph({ numbering: { reference: "b", level: lvl }, children: Array.isArray(c) ? c : [t(c)], spacing: { after: 60 } });
const N = (c, ref = "n") => new Paragraph({ numbering: { reference: ref, level: 0 }, children: Array.isArray(c) ? c : [t(c)], spacing: { after: 60 } });
const rich = s => s.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(x => x.startsWith("**") ? t(x.slice(2, -2), { bold: true }) : t(x));
const border = { style: BorderStyle.SINGLE, size: 4, color: "B7BFCC" };
function table(widths, rows, head = true) {
  const sum = widths.reduce((a, b) => a + b, 0), ws = widths.map(w => Math.round(w / sum * W)); ws[ws.length - 1] += W - ws.reduce((a, b) => a + b, 0);
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: ws,
    rows: rows.map((r, ri) => new TableRow({ tableHeader: head && ri === 0, cantSplit: true, children: r.map((c, ci) => new TableCell({
      width: { size: ws[ci], type: WidthType.DXA }, borders: { top: border, bottom: border, left: border, right: border },
      shading: head && ri === 0 ? { type: ShadingType.CLEAR, fill: "DCEBF5", color: "auto" } : undefined,
      margins: { top: 50, bottom: 50, left: 80, right: 80 },
      children: (Array.isArray(c) ? c : [c]).map(x => x instanceof Paragraph ? x : new Paragraph({ children: typeof x === "string" ? rich(x).map(r => r) : [x], spacing: { after: 0 } })).map(p => { if (head && ri === 0) p.properties; return p; })
    })) }))
  });
}
const hd = s => new Paragraph({ children: [t(s, { bold: true })], spacing: { after: 0 } });
const img = (w, size) => new ImageRun({ type: "png", data: fs.readFileSync(path.join(IMG, w.replace(/ /g, "-") + ".png")), transformation: { width: size, height: size } });
const sp = () => new Paragraph({ children: [], spacing: { after: 60 } });
const pb = () => new Paragraph({ children: [new PageBreak()] });

const LS = VGQ.lessons, SEC = PILOT_TEST.sections, ITEMS = SEC.flatMap(s => s.items.map(i => Object.assign({ sec: s.id }, i)));
const typeName = { v: "📦 Từ vựng", p: "💬 Câu nói", q: "❓ Câu hỏi" };
const out = [];

/* ---------- BÌA ---------- */
out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 1600, after: 200 }, children: [t("BỘ KIT PILOT", { bold: true, size: 40, color: "12355B" })] }));
out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [t("Nhiệm vụ “Trở thành Voice Guard” (Lv.1–5) – EnglishVerse", { bold: true, size: 30 })] }));
out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 600 }, children: [t("2 nhóm (thực nghiệm + chờ) · Kiểm tra nói trước – sau · Thu dữ liệu tập trung · Mẫu phiếu đồng ý", { size: 24, italics: true })] }));
out.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [t("Phiên bản bài kiểm tra: " + PILOT_TEST.version, { size: 22 })] }));
out.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [t("Nội dung bài kiểm tra lấy từ docs/pilot/items.js; 18 mục mục tiêu khớp với voiceguard.js trong game.", { size: 20, color: "667085" })] }));
out.push(pb());

/* ---------- 1. TỔNG QUAN ---------- */
out.push(H1("1. Bộ kit gồm những gì"));
out.push(table([28, 44, 28], [
  [hd("Thành phần"), hd("Ở đâu"), hd("Dùng khi nào")],
  ["Máy chủ thu dữ liệu (cài 1 lần)", "docs/setup/pilot.sql – chạy trong Supabase, đặt mật khẩu giáo viên", "Trước khi tạo mã học sinh"],
  ["Trang giáo viên: tạo mã, chấm, tải dữ liệu", "https://locaenglishvn.github.io/englishverse/docs/pilot/test.html", "Suốt nghiên cứu"],
  ["Trang học sinh tự làm bài nói (ghi âm)", "https://locaenglishvn.github.io/englishverse/docs/pilot/lam-bai.html?t=pre (t=post, t=delayed)", "Kiểm tra trước, sau, trì hoãn"],
  ["Game (học sinh nhập mã vào ô mã mời)", "https://locaenglishvn.github.io/englishverse/", "Buổi chơi 1 và 2"],
  ["Đề kiểm tra in + đáp án + thang chấm", "Mục 6–7 của tài liệu này", "Khi không dùng máy, hoặc để người chấm thứ 2 đối chiếu"],
  ["Phiếu chấm giấy", "Mục 8", "Chấm tay, mỗi học sinh 1 tờ"],
  ["Phiếu hỏi ① trải nghiệm (IMI + SUS) · ④ cảm xúc khi nói (FLCAS + WTC)", "Có sẵn trong trang học sinh làm bài; bản giấy: docs/pilot/Phieu-hoi-pilot.docx", "④: lần Trước + Sau, cả 2 nhóm · ①: lần Sau, nhóm G"],
  ["Mô tả dữ liệu game xuất ra", "Mục 9", "Khi phân tích, khi viết phần Phương pháp"],
  ["Mẫu phiếu đồng ý (phụ huynh) + lời ưng thuận (học sinh)", "Mục 10", "Tuyển người tham gia"]
]));
out.push(sp());
out.push(P(rich("**Lưu ý:** 2 đường link trên chỉ chạy sau khi nhánh code được gộp vào main (GitHub Pages tự đăng). Trước đó, dùng bản thử trên máy của nhóm phát triển.")));

/* ---------- 2. THIẾT KẾ ---------- */
out.push(H1("2. Thiết kế nghiên cứu (gợi ý cho phần Phương pháp)"));
out.push(P(rich("**Kiểu thiết kế khuyến nghị:** bán thực nghiệm **2 nhóm, kiểm tra trước – sau** (pretest–posttest control-group design), nhóm đối chứng **chờ** (waitlist): nhóm C làm pretest và posttest cùng lịch nhưng chưa chơi game, học bình thường ở lớp; sau posttest nhóm C được mở game (công bằng cho các em, và hội đồng đạo đức dễ duyệt). Giữ thêm **6 mục đối chứng trong cùng người học** (within-subject control items) – gần như không tốn thêm gì mà cho thêm một lớp bằng chứng. Tuỳ chọn: kiểm tra trì hoãn sau 1–2 tuần để đo độ ghi nhớ.")));
out.push(P(rich("**Chia nhóm:** tốt nhất là bốc thăm **từng học sinh** vào G / C (thực nghiệm thật). Nếu phải chia theo **lớp** (lớp A chơi, lớp B chờ) thì gọi là bán thực nghiệm, nêu rõ trong phần hạn chế, và dùng điểm pretest làm biến kiểm soát. Trang giáo viên tạo mã theo nhóm; mã nhóm C bị khoá game cho tới khi bấm “Mở game cho nhóm C”.")));
out.push(P(rich("**Can thiệp:** nhiệm vụ “Trở thành Voice Guard” trong game, Lv.1 → Lv.5, 2 buổi × 35–40 phút. Nội dung **tuyến tính**: mọi người chơi nhận cùng 18 thẻ theo cùng thứ tự từ NPC Commander Vy (4 bài, mở ở Lv.1, 2, 3, 4). Giữa các bài, người chơi ra vùng hoang dã đánh quái bằng giọng nói. Đề khi đánh quái lấy từ chính các thẻ đã nhận, thẻ ít ⭐ ra nhiều hơn (lặp lại ngắt quãng đơn giản). Từ Lv.3, muốn lên cấp phải có 70% số thẻ của các bài đã mở đạt ⭐⭐. Trong lúc làm nhiệm vụ, người chơi không nhận được thẻ ở nơi khác.")));
out.push(P(rich("**Công cụ đo:** bài kiểm tra nói 24 mục (18 mục tiêu + 6 đối chứng), chấm 0 / 1 / 2. Điểm tối đa: mục tiêu 36, đối chứng 12. Làm theo 1 trong 2 cách (chọn 1 cách và giữ nguyên cho mọi học sinh, mọi lần): (a) học sinh **tự làm trên điện thoại** qua link, ghi âm từng câu, giáo viên nghe và chấm sau – nên tổ chức tập trung tại lớp có giáo viên trông; (b) **1:1** với giáo viên, chấm ngay trên trang giáo viên.")));
out.push(P(rich("**Phiếu hỏi (đo kèm):** ④ cảm xúc khi nói – 10 câu về nói trong FLCAS (Horwitz và cs., 1986) + 8 câu nói trong thang WTC (MacIntyre và cs., 2001), cả 2 nhóm, lần Trước và Sau, làm **trước** bài nói; ① trải nghiệm – IMI tiểu thang Interest/Enjoyment (7 câu) + SUS (10 câu) + 1 câu có/không, chỉ nhóm G, lần Sau, làm **sau** bài nói. Thang 5 mức; bản dịch tiếng Việt do nhóm nghiên cứu soạn (nên dịch ngược để kiểm tra); báo cáo Cronbach’s α. Trang học sinh tự hỏi và lưu; trang giáo viên tự tính điểm (pre_anx, post_anx, pre_wtc, post_wtc, imi, sus) vào participants.csv. Với cỡ mẫu pilot, báo cáo mô tả và so sánh thận trọng (thăm dò MĐ2).")));
out.push(P(rich("**Thông tin nền:** tuổi, giới tính, lớp, số năm học tiếng Anh, có học thêm hay không, thời gian chơi game mỗi tuần – học sinh tự điền ở đầu bài pretest. Dùng để (1) mô tả mẫu, (2) kiểm tra 2 nhóm có tương đương không, (3) làm biến kiểm soát. Với cỡ mẫu pilot, **không** nên đặt giả thuyết chính về khác biệt nam / nữ hay theo tuổi – chỉ báo cáo mô tả / thăm dò.")));
out.push(P(rich("**Giả thuyết và phân tích:**")));
out.push(B(rich("**H1 (hiệu quả):** nhóm G tiến bộ ở mục tiêu nhiều hơn nhóm C. Phân tích chính: **ANCOVA** điểm mục tiêu lần Sau theo nhóm, kiểm soát điểm Trước (hoặc ANOVA hỗn hợp nhóm × lần, xem tương tác). Báo cáo partial η² và Cohen’s d. Chỉ có 1 nhóm: t-test cặp / Wilcoxon trước – sau.")));
out.push(B(rich("**H2 (đặc hiệu):** trong nhóm G, mức tăng ở mục tiêu > mức tăng ở mục đối chứng (Wilcoxon trên hiệu số gain_target/36 – gain_control/12, hoặc mô hình hỗn hợp điểm ~ lần × loại mục + (1|học sinh) + (1|mục)).")));
out.push(B(rich("**H3 (gắn MĐ3):** ở cấp từng mục, số ⭐ và số lần nói đúng khi đánh quái dự đoán điểm sau, khi đã kiểm soát điểm trước (mô hình thứ bậc hoặc logistic hỗn hợp trên file items_prepost.csv).")));
out.push(P(rich("**Độ tin cậy chấm:** chấm **mù** (trang giáo viên ẩn mã và lần kiểm tra khi nghe ghi âm). Người chấm thứ 2 chấm lại ít nhất 20–30% số bài; trang tự tính % trùng khớp, Cohen’s κ và κ có trọng số – báo cáo κ có trọng số (≥ 0,61 là tốt).")));
out.push(P(rich("**Cỡ mẫu:** 2 nhóm × 25–30 em cho pilot (đủ ước lượng cỡ hiệu ứng, phát hiện được hiệu ứng lớn d ≈ 0,8 với độ mạnh 80%). Muốn phát hiện hiệu ứng vừa (d ≈ 0,5) bằng ANCOVA cần khoảng 50 em / nhóm. Chỉ 1 nhóm: 20–30 em, ghi rõ là nghiên cứu thăm dò.")));

/* ---------- 3. NỘI DUNG 18 + 6 ---------- */
out.push(H1("3. Nội dung học: 18 mục mục tiêu + 6 mục đối chứng"));
const rows = [[hd("Bài · cấp"), hd("Loại"), hd("Mục (thẻ)"), hd("Câu mẫu / ví dụ trong game")]];
LS.forEach((L, i) => L.steps.forEach((s, j) => rows.push([j === 0 ? "Bài " + (i + 1) + " · Lv." + L.lv : "", typeName[s.t], s.t === "v" ? "**" + s.w + "**" : "**" + s.w + "**", s.t === "v" ? s.say + " " + s.ex : s.line])));
out.push(table([14, 15, 26, 45], rows));
out.push(sp());
out.push(P(rich("**Mục đối chứng (không có trong nhiệm vụ, cùng chủ đề đồ bảo hộ / tình huống nhóm, độ dài tương đương):**")));
out.push(table([20, 30, 50], [[hd("Loại"), hd("Mục"), hd("Ghép cặp với")],
  ["📦 Từ vựng", "**dust mask**", "work gloves, first aid kit (đồ bảo hộ, 2 từ)"],
  ["📦 Từ vựng", "**power bank**", "oil lamp, water bottle (đồ dùng, 2 từ)"],
  ["📦 Từ vựng", "**safety boots**", "work gloves, raincoat (đồ mặc)"],
  ["📦 Từ vựng", "**face shield**", "life ring, traffic cone (2 từ, ít gặp)"],
  ["💬 Câu nói", "**Don't touch that button!**", "Mệnh lệnh 4 từ (Stay behind me! / Cover your ears!)"],
  ["❓ Câu hỏi", "**Where should we meet?**", "Wh- + should (Which way should we go?)"]]));
out.push(sp());
out.push(P(rich("**Tránh hiệu ứng trần:** bộ thẻ trộn 3 mức: dễ (raincoat, water bottle), vừa (whistle, padlock, first aid kit, work gloves), khó hơn (binoculars, oil lamp, life ring, traffic cone). Câu nói và câu hỏi là câu chức năng, ít gặp trong sách giáo khoa tiểu học. Nếu chạy thử thấy học sinh đã biết gần hết, nên chọn nhóm lớp 3–6, hoặc thay vài từ dễ trong voiceguard.js (rồi sửa docs/pilot/items.js cho khớp).")));

/* ---------- 4. LỊCH ---------- */
out.push(H1("4. Kịch bản tổ chức"));
out.push(table([22, 18, 60], [[hd("Khi nào"), hd("Thời lượng"), hd("Việc")],
  ["1 tuần trước", "30 phút", "Cài máy chủ (docs/setup/pilot.sql), tạo mã nhóm G và C trên trang giáo viên, in phiếu mã. Giữ riêng bảng “mã ↔ tên” (không đưa lên máy chủ)."],
  ["Trước buổi 1 (1–2 ngày)", "~8 phút (tự làm) · ~5 phút / em (1:1)", "Kiểm tra TRƯỚC cho CẢ 2 nhóm: link lam-bai.html?t=pre, học sinh nhập mã, điền tuổi / giới tính…, thử micro, làm 24 câu. Không cho học sinh xem game trước."],
  ["Buổi 1 – nhóm G", "35–40 phút", "0–5′: mở game, nhập mã vào ô mã mời, cho phép micro. 5–10′: Commander Vy tự chào, học Bài 1 (5 thẻ). 10–38′: ra cổng đánh quái, quay lại học Bài 2 khi lên Lv.2… Tiến độ tự lưu lên máy chủ – thoát ra hay đổi máy vẫn chơi tiếp được."],
  ["Buổi 2 – nhóm G (cách 1–3 ngày)", "35–40 phút", "Mở game, (nhập lại mã nếu máy hỏi), chơi tiếp tới Lv.5, nhận huy hiệu. Ai xong sớm: tự do khám phá thành phố (thời gian vẫn được ghi). Không cần xuất file."],
  ["Nhóm C trong thời gian này", "—", "Học bình thường theo chương trình lớp, không chơi game (mã nhóm C đang khoá game)."],
  ["Ngay sau buổi 2", "~8 phút / em", "Kiểm tra SAU cho CẢ 2 nhóm (link lam-bai.html?t=post), cùng cách làm như lần Trước."],
  ["Sau 1–2 tuần (tuỳ chọn)", "~8 phút / em", "Kiểm tra TRÌ HOÃN (t=delayed), không chơi game giữa chừng. Rất nên làm nếu muốn kiểm định MĐ3 (ghi nhớ). Xong thì bấm “Mở game cho nhóm C”."],
  ["Sau buổi 2", "10–15 phút / em", "Phỏng vấn 6–8 em (chọn đều theo mức tiến bộ và số lượt nói)."]]));
out.push(sp());
out.push(P(rich("**Thời gian để tới Lv.5:** theo đường cong lên cấp trong game, chơi đều tay mất khoảng 50 phút đánh quái, cộng khoảng 12 phút học 4 bài với Vy. Tổng 2 buổi chơi (70–80 phút) là vừa. **Bắt buộc chạy thử với 1 học sinh trước.** Nếu em đó không tới Lv.5 trong 70 phút, đặt EXP ×1,5 khi tạo mã (trang giáo viên), và dùng **cùng một hệ số cho mọi học sinh**. Hệ số được ghi vào dữ liệu (cột xp_mul), nhớ báo cáo trong bài.")));
out.push(H2("Chuẩn bị kỹ thuật"));
[["Thiết bị:", " điện thoại hoặc máy tính bảng, Chrome (Android) hoặc Safari (iPhone/iPad). Nhận dạng giọng nói của trình duyệt **cần internet**."],
 ["Âm thanh:", " tai nghe có micro, hoặc ngồi cách xa nhau. Lớp ồn thì máy dễ nghe nhầm tiếng bạn bên cạnh."],
 ["Mã học sinh:", " mỗi em 1 mã dạng VG-XXXX-XXXX, dùng chung cho game và bài kiểm tra. Nhập vào ô “invite code” khi mở game. Mã không khoá theo máy (đổi máy vẫn được) – dặn các em không đưa mã cho bạn."],
 ["Lưu tự động:", " game gửi tiến độ + dữ liệu lên máy chủ khoảng 30 giây / lần và khi thoát. Mất mạng thì thử lại sau. Thoát trình duyệt, xoá dữ liệu hay đổi máy: nhập lại mã là chơi tiếp đúng chỗ cũ."],
 ["Máy dùng chung:", " cuối buổi bấm 🧪 → 🚪 Đăng xuất để em sau dùng máy (dữ liệu đã nằm trên máy chủ)."],
 ["Bài tự làm:", " cần chỗ yên tĩnh (hoặc tai nghe có micro) và cho phép trình duyệt dùng micro. Mất mạng giữa chừng: mở lại link, nhập mã, làm tiếp câu còn lại. Làm lại cả bài: nút ↺ ở trang giáo viên."]].forEach(([a, b]) => out.push(B([t(a, { bold: true })].concat(rich(b)))));

/* ---------- 5. QUY TẮC CHẤM ---------- */
out.push(H1("5. Cách tiến hành bài kiểm tra"));
[["Lời mở đầu (đọc cho học sinh):", " “Cô/thầy sẽ cho em xem hình và kể vài tình huống. Em nói bằng tiếng Anh nhé. Không biết thì nói ‘I don’t know’, không sao cả. Bài này không tính điểm học tập.”"],
 ["Câu mẫu:", " mỗi phần có 1 câu mẫu không tính điểm (apple · Open the door, please. · What's your name?)."],
 ["Bài tự làm qua link:", " trang tự đọc “What is this?” ở phần A; học sinh bấm 🎙 nói, được nghe lại và nói lại 1 lần, tối đa 12 giây / câu; không biết thì bấm “Em không biết” (tự chấm 0). Giáo viên trông, không gợi ý. Giáo viên nghe ghi âm và chấm ở tab “Chấm bài nộp” theo đúng thang dưới đây."],
 ["Nhắc lại:", " được hỏi lại / đọc lại tình huống 1 lần. Chờ tối đa khoảng 8 giây. Im lặng thì chấm 0 và sang mục sau."],
 ["Không gợi ý, không sửa lỗi,", " không khen “đúng rồi” trong lúc kiểm tra (chỉ nói “Cảm ơn em” sau mỗi mục)."],
 ["Thứ tự:", " phần A → B → C. Trong mỗi phần, thứ tự các mục khác nhau giữa lần Trước / Sau / Trì hoãn (trang test.html tự xáo; bản in ở mục 6 dùng thứ tự lần Trước)."],
 ["Nhiều câu trả lời:", " chấm câu trả lời cuối cùng em chọn."]].forEach(([a, b]) => out.push(B([t(a, { bold: true })].concat(rich(b)))));
out.push(H2("Thang chấm 0 / 1 / 2"));
out.push(table([16, 28, 28, 28], [[hd("Phần"), hd("2 điểm"), hd("1 điểm"), hd("0 điểm")]].concat(SEC.map(s => [s.id + " · " + s.name, s.rule2, s.rule1, s.rule0]))));
out.push(pb());

/* ---------- 6. ĐỀ IN ---------- */
out.push(H1("6. Đề kiểm tra (bản in, thứ tự lần Trước)"));
const A = SEC[0], Bs = SEC[1], C = SEC[2];
out.push(H2("Phần A · " + A.name));
out.push(P(A.ask));
const aItems = pilotOrder(A, 1), cells = aItems.map((it, i) => [new Paragraph({ alignment: AlignmentType.CENTER, children: [img(it.photo || it.id.slice(2), 120)], spacing: { after: 0 } }), new Paragraph({ alignment: AlignmentType.CENTER, children: [t("A" + (i + 1), { bold: true, size: 26 })], spacing: { after: 0 } })]);
const grid = []; for (let i = 0; i < cells.length; i += 4) grid.push(cells.slice(i, i + 4).concat(Array(4 - cells.slice(i, i + 4).length).fill("")));
out.push(table([25, 25, 25, 25], grid, false));
out.push(pb());
out.push(H2("Phần B · " + Bs.name));
out.push(P(Bs.ask));
out.push(table([8, 92], [[hd("Mục"), hd("Tình huống (người chấm đọc)")]].concat(pilotOrder(Bs, 1).map((it, i) => ["B" + (i + 1), it.prompt]))));
out.push(sp());
out.push(H2("Phần C · " + C.name));
out.push(P(C.ask));
out.push(table([8, 92], [[hd("Mục"), hd("Tình huống (người chấm đọc)")]].concat(pilotOrder(C, 1).map((it, i) => ["C" + (i + 1), it.prompt]))));
out.push(pb());

/* ---------- 7. ĐÁP ÁN ---------- */
out.push(H1("7. Đáp án (chỉ người chấm xem)"));
const keyRows = [[hd("Mục"), hd("Loại"), hd("2 điểm"), hd("1 điểm (ví dụ)")]];
SEC.forEach(s => pilotOrder(s, 1).forEach((it, i) => keyRows.push([s.id + (i + 1), it.kind === "target" ? "Mục tiêu" : "**Đối chứng**", "**" + it.answer + "**", it.one || ""])));
out.push(table([8, 14, 34, 44], keyRows));
out.push(P(rich("Thứ tự lần Sau / Trì hoãn khác thứ tự này. Khi chấm giấy cho lần Sau, tra theo **tên mục** (cột “2 điểm”), không tra theo số thứ tự.")));
out.push(pb());

/* ---------- 8. PHIẾU CHẤM GIẤY ---------- */
out.push(H1("8. Phiếu chấm giấy (mỗi học sinh 1 tờ)"));
out.push(P("Mã học sinh: ……………   Người chấm: ……………   Ngày Trước: …………   Ngày Sau: …………   Ngày Trì hoãn: …………"));
const sheet = [[hd("Mục (theo tên)"), hd("Loại"), hd("Trước"), hd("Sau"), hd("Trì hoãn"), hd("Em nói gì / ghi chú")]];
SEC.forEach(s => s.items.forEach(it => sheet.push([s.id + " · " + it.answer, it.kind === "target" ? "MT" : "ĐC", "", "", "", ""])));
sheet.push(["**Tổng mục tiêu (/36)**", "", "", "", "", ""]); sheet.push(["**Tổng đối chứng (/12)**", "", "", "", "", ""]);
out.push(table([30, 7, 9, 9, 10, 35], sheet));
out.push(pb());

/* ---------- 9. DỮ LIỆU GAME ---------- */
out.push(H1("9. Dữ liệu game xuất ra"));
out.push(P(rich("Chế độ pilot chỉ bật khi học sinh vào game bằng **mã học sinh** (không nhập tên). Mọi dữ liệu – tiến độ game, sự kiện trong game, ghi âm bài kiểm tra, điểm chấm, hồ sơ tuổi / giới tính – tự gom về **một máy chủ** (cơ sở dữ liệu Supabase của dự án). Chỉ trang giáo viên (có mật khẩu) đọc được; học sinh chỉ đọc / ghi được dữ liệu của chính mã mình. Người chơi thường (không có mã pilot) **không bị ghi gì**. Thời gian chơi thật chỉ cộng khi màn hình đang mở **và** có chạm / phím trong 60 giây gần nhất. Dự phòng khi chưa cài máy chủ: nút 🧪 trong game xuất file JSON / CSV như cũ.")));
out.push(H2("Các file"));
out.push(P(rich("Tải ở trang giáo viên → tab **Kết quả & dữ liệu** (4 file cuối). 4 file đầu chỉ dùng khi chạy không có máy chủ.")));
out.push(table([30, 70], [[hd("File"), hd("Nội dung")],
  ["EV_<mã>_<giờ>.json", "Đầy đủ: mọi sự kiện, tổng hợp, 18 mục, sao từng thẻ. Trang test.html đọc file này để gộp."],
  ["EV_<mã>_summary.csv", "1 dòng / học sinh (các cột ở bảng dưới)."],
  ["EV_<mã>_items.csv", "1 dòng / mục trong 18 mục: nhận lúc nào, số ⭐ cuối, số lần ra đề khi đánh quái, số lần nói đạt, độ khớp trung bình."],
  ["EV_<mã>_events.csv", "Mọi sự kiện theo thời gian (mỗi lần nói, máy nghe được gì…)."],
  ["participants.csv", "Trang giáo viên: 1 dòng / học sinh – nhóm, tuổi, giới tính, lớp, số năm học tiếng Anh, học thêm, thời gian chơi game; điểm Trước / Sau / Trì hoãn (mục tiêu, đối chứng, từng phần), mức tăng, cách làm bài (self / live) + toàn bộ cột tổng hợp game (tiền tố game_)."],
  ["items_prepost.csv", "Trang giáo viên: học sinh × 24 mục, điểm Trước / Sau / Trì hoãn + số ⭐, số lần luyện của mục đó."],
  ["test_scores.csv", "Trang giáo viên: mọi điểm chấm, mỗi người chấm 1 cột (rater1/score1, rater2/score2…) + score_final = trung bình – dùng tính độ tin cậy."],
  ["game_events.csv", "Trang giáo viên: mọi sự kiện game của mọi học sinh (bảng sự kiện bên dưới)."]]));
out.push(H2("Cột trong bảng tổng hợp (summary)"));
out.push(table([32, 68], [[hd("Cột"), hd("Ý nghĩa")],
  ["active_min · sessions", "Phút chơi thật · số buổi (cách nhau > 30 phút là buổi mới)"],
  ["xp_mul", "Hệ số tăng tốc EXP của link (1 = như game thường)"],
  ["final_level · vg_done · vg_done_min", "Cấp cuối · đã xong nhiệm vụ (1/0) · phút chơi thật lúc xong"],
  ["lv2_min … lv5_min", "Phút chơi thật lúc lên từng cấp"],
  ["speak_total · perfect · good · weak · miss · silent", "Số lượt nói khi đánh quái và mức chấm của máy (Perfect = khớp ≥ 85%, Good ≥ 60%, Weak ≥ 30%, Miss < 30%, silent = máy không nghe thấy gì)"],
  ["speak_good_rate", "(Perfect + Good) / tổng lượt nói"],
  ["n_<dạng> · good_<dạng>", "Số lượt và số lượt đạt theo dạng bài: repeat (đọc nói lại), name (nhìn hình gọi tên), listen (nghe nói lại, không có chữ; mở ở Lv.3)…"],
  ["vg_steps_voice · vg_steps_tap", "Số bước học với Vy hoàn thành bằng giọng nói / bằng cách bấm chọn"],
  ["npc_voice · npc_tap", "Hội thoại với NPC khác: trả lời bằng giọng nói / bấm"],
  ["target_cards · target_2star · target_stars_mean", "Số thẻ mục tiêu đã nhận (/18) · số thẻ đạt ⭐⭐ · số sao trung bình"]]));
out.push(H2("Các loại sự kiện (cột kind trong events)"));
out.push(table([22, 78], [[hd("kind"), hd("Ghi khi")],
  ["start · session · pause · export", "Nhập mã · bắt đầu buổi mới · ẩn màn hình / đóng · xuất dữ liệu"],
  ["vg_lesson · vg_step · vg_choose · vg_lesson_done · vg_done", "Học với Commander Vy: mở bài · xong 1 thẻ (by = voice/tap, tries = số lần nói chưa đạt, heard = máy nghe được gì, sec = số giây) · bấm “Choose instead” · xong bài · nhận huy hiệu"],
  ["cast", "Mỗi lần giữ nút chiêu và nói: task (dạng bài), target (câu đích), card (thẻ), heard / alt2 (máy nghe được), acc (1 / 0,7 / 0,3 / 0), grade"],
  ["card · star · level", "Nhận thẻ · thẻ lên 1 ⭐ (s = số sao mới) · lên cấp"],
  ["npc · npc_say · vocab_say", "Hội thoại NPC (chọn đáp án, nói hay bấm) · NPC nghe được gì · hỏi đồ vật “What is this?”"]]));
out.push(P(rich("**Hạn chế cần nêu:** máy nhận dạng giọng nói của trình duyệt có lúc nghe nhầm (nhất là giọng trẻ em và lớp ồn), nên acc là thước đo **gần đúng** của phát âm. Đây là lý do điểm kiểm tra do người chấm, không lấy điểm máy.")));
out.push(pb());

/* ---------- 10. ĐỒNG Ý ---------- */
out.push(H1("10. Mẫu phiếu đồng ý (chỉnh theo quy định của trường)"));
out.push(H2("Phiếu đồng ý của phụ huynh"));
[
  "Kính gửi Quý phụ huynh,",
  "Tôi là ………………, học viên cao học ngành Ngôn ngữ Anh, trường ………………. Tôi đang thực hiện nghiên cứu thử nghiệm về việc học nói tiếng Anh qua trò chơi EnglishVerse. Con của Quý phụ huynh được mời tham gia.",
  "Con sẽ: (1) làm một bài nói ngắn khoảng 5 phút trước và sau khi chơi; (2) chơi game trên điện thoại / máy tính bảng 2 buổi, mỗi buổi khoảng 40 phút, tại ………………; (3) có thể được phỏng vấn ngắn 10–15 phút.",
  "Học sinh được chia ngẫu nhiên vào 2 nhóm: nhóm chơi game trước, và nhóm chờ (học bình thường, được chơi game sau khi làm xong bài kiểm tra cuối). Hai nhóm làm cùng các bài kiểm tra.",
  "Dữ liệu thu thập: tuổi, giới tính, lớp, số năm học tiếng Anh; điểm bài nói; bản ghi âm bài nói (con nói vào điện thoại khi làm bài); dữ liệu trong game (thời gian chơi, các câu con nói được máy nhận dạng thành chữ, số thẻ, cấp độ). Con chỉ dùng MÃ SỐ, không dùng họ tên trong game và trong dữ liệu. Dữ liệu được lưu trên máy chủ có mật khẩu, chỉ nhóm nghiên cứu truy cập, chỉ dùng cho nghiên cứu và chỉ công bố ở dạng tổng hợp, không nhận diện được cá nhân.",
  "Bản ghi âm chỉ dùng để giáo viên chấm điểm (và người chấm thứ hai chấm lại), không công bố, và được xoá sau khi phân tích xong (dự kiến ………………).",
  "Việc tham gia là tự nguyện. Quý phụ huynh và con có thể dừng bất cứ lúc nào, không cần nêu lý do và không ảnh hưởng tới kết quả học tập.",
  "Liên hệ: ……………… (điện thoại / email)."
].forEach(s => out.push(P(s)));
out.push(P("☐ Tôi đồng ý cho con tham gia, kể cả ghi âm bài nói.        ☐ Tôi không đồng ý."));
out.push(P("Họ tên học sinh: ……………………   Lớp: ……   Họ tên phụ huynh: ……………………   Chữ ký: ……………   Ngày: ……………"));
out.push(H2("Lời ưng thuận của học sinh (đọc cho các em nghe)"));
out.push(P("“Cô/thầy mời em chơi một trò chơi học nói tiếng Anh và làm một bài nói ngắn trước và sau khi chơi (em nói vào điện thoại, máy sẽ ghi âm để thầy cô chấm). Bài này không tính điểm. Em có thể dừng bất cứ lúc nào. Em có muốn tham gia không?”   ☐ Có   ☐ Không"));

/* ---------- 11. HẠN CHẾ ---------- */
out.push(H1("11. Hạn chế và lưu ý khi viết bài"));
["Nếu chia nhóm theo lớp (không bốc thăm từng em) thì là bán thực nghiệm: khác biệt giáo viên / lớp có thể lẫn vào kết quả – kiểm soát bằng điểm pretest, báo cáo sự tương đương 2 nhóm (tuổi, giới tính, số năm học tiếng Anh). Nếu chỉ có 1 nhóm: mục đối chứng chỉ loại trừ một phần ảnh hưởng của việc quen bài kiểm tra.",
 "Bài tự làm qua link: không kiểm soát được việc tra từ / hỏi bạn nếu làm ở nhà – nên tổ chức tập trung có giáo viên trông, và giữ một cách làm cho mọi lần.",
 "Nhóm chờ có thể biết bạn mình được chơi game (hiệu ứng thất vọng / bắt chước) – dặn nhóm G không cho bạn mượn mã.",
 "Phần A dùng cùng ảnh với thẻ trong game, nên có thể học sinh nhớ hình. Nếu muốn đo chuyển giao, in thêm một bộ ảnh khác cho lần Sau và Trì hoãn.",
 "Thời gian tiếp xúc khác nhau giữa các em: báo cáo active_min và đưa vào phân tích làm biến kiểm soát.",
 "Hiệu ứng mới lạ (novelty) của game trong 2 buổi ngắn.",
 "Nhận dạng giọng nói của trình duyệt có sai số: dùng điểm người chấm làm kết quả chính, điểm máy chỉ để mô tả quá trình.",
 "Phạm vi có chủ đích: chỉ tầng L1–L4 qua nhiệm vụ mở đầu, chưa đo Verse Arena, nhiệm vụ danh nhân hay sưu tầm tự do."].forEach(s => out.push(B(s)));

const doc = new Document({
  creator: "EnglishVerse", title: "Bộ kit pilot Voice Guard",
  styles: { default: { document: { run: { font: FONT, size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 30, bold: true, color: "12355B" }, paragraph: { spacing: { before: 300, after: 140 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 26, bold: true, color: "0B7285" }, paragraph: { spacing: { before: 200, after: 100 }, keepNext: true, outlineLevel: 1 } }] },
  numbering: { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] },
    { reference: "n", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [t("EnglishVerse · Bộ kit pilot Voice Guard · trang ", { size: 18, color: "667085" }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: "667085" })] })] }) },
    children: out }]
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log("ok", process.argv[2]); });
