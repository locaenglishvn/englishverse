// Dựng bản giấy phiếu hỏi pilot (nội dung lấy từ docs/pilot/survey.js – sửa câu ở đó rồi chạy lại):
//   docs/pilot/Phieu-hoi-pilot.docx: phiếu ④ (cả 2 nhóm, Trước + Sau), phiếu ① (nhóm G, Sau), phụ lục cách tính điểm + bản gốc tiếng Anh.
// Dùng khi học sinh làm bài 1:1 hoặc không có mạng (bản trên điện thoại nằm sẵn trong lam-bai.html). Chạy: node tools/pilot/build-survey.js
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const { PILOT_SURVEY } = require(ROOT + "/docs/pilot/survey.js");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, HeadingLevel, PageBreak, LevelFormat, BorderStyle, Footer, PageNumber, VerticalAlign } = require("docx");
const FONT = "Times New Roman", W = 9638;
const t = (s, o = {}) => new TextRun(Object.assign({ text: s, font: FONT }, o));
const rich = s => s.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(x => x.startsWith("**") ? t(x.slice(2, -2), { bold: true }) : t(x));
const P = (s, o = {}) => new Paragraph(Object.assign({ children: typeof s === "string" ? rich(s) : s, spacing: { after: 100 } }, o));
const H1 = s => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [t(s)] });
const H2 = s => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [t(s)] });
const B = s => new Paragraph({ numbering: { reference: "b", level: 0 }, children: rich(s), spacing: { after: 60 } });
const pb = () => new Paragraph({ children: [new PageBreak()] });
const border = { style: BorderStyle.SINGLE, size: 4, color: "8A94A6" };
const cellP = (s, o = {}) => new Paragraph({ alignment: o.center ? AlignmentType.CENTER : AlignmentType.LEFT, spacing: { after: 0 }, children: typeof s === "string" ? [t(s, { bold: !!o.bold, size: o.size || 22 })] : s });
function grid(widths, rows, headFill) {
  const sum = widths.reduce((a, b) => a + b, 0), ws = widths.map(w => Math.round(w / sum * W)); ws[ws.length - 1] += W - ws.reduce((a, b) => a + b, 0);
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: ws, rows: rows.map((r, ri) => new TableRow({ tableHeader: ri === 0, cantSplit: true,
    children: r.map((c, ci) => new TableCell({ width: { size: ws[ci], type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER, borders: { top: border, bottom: border, left: border, right: border },
      shading: ri === 0 ? { type: ShadingType.CLEAR, fill: headFill || "DCEBF5", color: "auto" } : undefined, margins: { top: 40, bottom: 40, left: 70, right: 70 },
      children: [cellP(String(c), { center: ci !== 1 || ri === 0, bold: ri === 0, size: ri === 0 ? 18 : c === "☐" ? 28 : 22 })] })) })) });
}
const head = (name, tests) => [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [t("EnglishVerse · Pilot “Trở thành Voice Guard”", { size: 20, color: "667085" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [t(name, { bold: true, size: 30, color: "12355B" })] }),
  P("Mã học sinh: VG-………-………      Lần: " + tests + "      Ngày: ……/……/………"),
  P("Không ghi tên. Không có câu trả lời đúng hay sai – em chọn điều **đúng với em nhất**, đánh dấu ✗ vào **một** ô mỗi câu.")];
function partTable(p, startNo) {
  return grid([6, 49, 9, 9, 9, 9, 9], [["#", "Câu", ...p.scale.map((s, i) => (i + 1) + ". " + s)]].concat(p.items.map((it, i) => [String(startNo + i), it.vi, "☐", "☐", "☐", "☐", "☐"])));
}
const out = [];
const s4 = PILOT_SURVEY.s4, s1 = PILOT_SURVEY.s1;
out.push(...head("Phiếu ④ · Em thấy thế nào khi nói tiếng Anh?", "☐ Trước   ☐ Sau"));
out.push(P("**Phần 1.** " + s4.parts[0].intro));
out.push(partTable(s4.parts[0], 1));
out.push(P("", { spacing: { after: 60 } }));
out.push(P("**Phần 2.** " + s4.parts[1].intro));
out.push(partTable(s4.parts[1], 1));
out.push(new Paragraph({ spacing: { before: 200 }, children: [t("Cảm ơn em! Em đưa phiếu cho thầy/cô rồi làm bài nói.", { italics: true })] }));
out.push(pb());
out.push(...head("Phiếu ① · Em thấy game EnglishVerse thế nào?", "Sau (chỉ nhóm chơi game)"));
out.push(P("**Phần 1.** " + s1.parts[0].intro));
out.push(partTable(s1.parts[0], 1));
out.push(P("", { spacing: { after: 60 } }));
out.push(P("**Phần 2.** " + s1.parts[1].intro));
out.push(partTable(s1.parts[1], 1));
out.push(new Paragraph({ spacing: { before: 200, after: 100 }, children: [t(s1.yesno.vi + "     ☐ Có     ☐ Không", { bold: true })] }));
out.push(pb());

/* ---------- Phụ lục cho người nghiên cứu ---------- */
out.push(H1("Phụ lục (cho người nghiên cứu – không phát cho học sinh)"));
out.push(H2("Dùng khi nào"));
out.push(B("**Phiếu ④:** cả 2 nhóm, ở lần Trước và lần Sau, làm **trước** bài nói (để bài nói không ảnh hưởng cảm xúc khi trả lời)."));
out.push(B("**Phiếu ①:** chỉ nhóm G, lần Sau, làm **sau** bài nói."));
out.push(B("Học sinh tự làm bài nói trên điện thoại (lam-bai.html) **đã có sẵn 2 phiếu này trên máy** – câu trả lời tự lưu lên máy chủ. Bản giấy chỉ dùng cho học sinh làm 1:1 hoặc khi mất mạng; nhập tay vào file survey_items.csv (cùng cột: participant, group, test, form, scale, item, answer)."));
out.push(H2("Cách tính điểm (trang giáo viên tự tính trong participants.csv)"));
out.push(grid([18, 22, 60], [["Cột", "Thang", "Cách tính"],
  ["pre_anx / post_anx", "Lo âu khi nói, 1–5", "Trung bình 10 câu; câu 3, 4, 9 đảo chiều (6 − x). Cao = lo hơn."],
  ["pre_wtc / post_wtc", "Sẵn sàng nói, 1–5", "Trung bình 8 câu. Cao = sẵn sàng hơn."],
  ["imi", "Hứng thú, 1–5", "Trung bình 7 câu; câu 3, 4 đảo chiều."],
  ["sus", "Dễ dùng, 0–100", "Câu lẻ: x − 1; câu chẵn: 5 − x; tổng × 2,5 (cách tính chuẩn của SUS). Khoảng 68 là mức trung bình."],
  ["want_more", "Có / Không", "Câu cuối phiếu ①."]]));
out.push(P(""));
out.push(H2("Nguồn và ghi chú dịch – nêu trong phần Phương pháp"));
out.push(B("**FLCAS:** Horwitz, E. K., Horwitz, M. B., & Cope, J. (1986). Foreign language classroom anxiety. The Modern Language Journal, 70(2), 125–132. Lấy 10 câu về nói (câu gốc 1, 9, 14, 18, 20, 24, 27, 31, 32, 33)."));
out.push(B("**WTC trong lớp – phần nói:** MacIntyre, P. D., Baker, S. C., Clément, R., & Conrod, S. (2001). Willingness to communicate, social support, and language-learning orientations of immersion students. Studies in Second Language Acquisition, 23(3), 369–388. 8 câu; “in French” đổi thành “bằng tiếng Anh”."));
out.push(B("**IMI – Interest/Enjoyment:** Ryan, R. M. (1982); bản công bố tại selfdeterminationtheory.org (dùng tự do cho nghiên cứu). 7 câu, “this activity” = nhiệm vụ Voice Guard."));
out.push(B("**SUS:** Brooke, J. (1996). SUS: A “quick and dirty” usability scale. 10 câu, “system” = game."));
out.push(B("**Điều chỉnh cần báo cáo:** (1) bản dịch tiếng Việt do nhóm nghiên cứu soạn, đơn giản hoá cho học sinh – nên nhờ một người thứ hai **dịch ngược** sang tiếng Anh để kiểm tra trước khi dùng; (2) mọi phần dùng thang 5 mức (IMI gốc 7 mức); (3) chỉ dùng các câu về nói, không dùng trọn thang gốc. Báo cáo Cronbach’s α của từng phần trên mẫu của bạn."));
out.push(B("**Kiểm tra lại từng câu tiếng Anh với bài gốc** trước khi đưa vào phụ lục bài báo."));
out.push(H2("Bản gốc tiếng Anh (đối chiếu)"));
[s4, s1].forEach(sv => sv.parts.forEach(p => {
  out.push(P("**" + p.name + "**"));
  out.push(grid([6, 47, 47], [["#", "Tiếng Việt (phiếu)", "Tiếng Anh (gốc)"]].concat(p.items.map((it, i) => [String(i + 1) + (it.r ? " (R)" : ""), it.vi, it.en]))));
  out.push(P(""));
}));

const doc = new Document({ creator: "EnglishVerse", title: "Phiếu hỏi pilot",
  styles: { default: { document: { run: { font: FONT, size: 24 } } }, paragraphStyles: [
    { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 30, bold: true, color: "12355B" }, paragraph: { spacing: { before: 240, after: 120 }, keepNext: true, outlineLevel: 0 } },
    { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 26, bold: true, color: "0B7285" }, paragraph: { spacing: { before: 180, after: 80 }, keepNext: true, outlineLevel: 1 } }] },
  numbering: { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 850, bottom: 850, left: 1134, right: 1134 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [t("Phiếu hỏi pilot · trang ", { size: 18, color: "667085" }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: "667085" })] })] }) },
    children: out.filter(Boolean) }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(path.join(ROOT, "docs/pilot/Phieu-hoi-pilot.docx"), b); console.log("ok Phieu-hoi-pilot.docx"); });
