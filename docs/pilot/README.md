# Bộ kit pilot "Trở thành Voice Guard" (Lv.1–5)

| File | Dùng để |
|---|---|
| `../setup/pilot.sql` | **Cài máy chủ 1 lần** (đã cài bản cũ: chỉ chạy thêm `pilot-update-1.sql` rồi `pilot-update-2.sql`, `pilot-update-3.sql`) (Supabase → SQL Editor → dán → đổi mật khẩu giáo viên ở dòng cuối → Run). Gom tiến độ game, dữ liệu, ghi âm bài kiểm tra, điểm, hồ sơ HS về 1 chỗ |
| `test.html` | **Trang giáo viên**: tạo mã học sinh (nhóm G chơi / C đối chứng chờ), in phiếu mã, mở game cho nhóm C, chấm bài nộp (nghe ghi âm, chấm mù), chấm trực tiếp 1:1, độ tin cậy 2 người chấm, tải CSV |
| `hoc-sinh.html` | **1 link cho học sinh (17/12)**: nhập mã 1 lần → 3 bước bài nói TRƯỚC → chơi game tới Lv.5 → bài nói SAU, bước chưa tới bị khoá (cần `../setup/pilot-update-3.sql`). Link riêng kèm mã: `hoc-sinh.html?c=VG-…` (nút 🔗 ở trang giáo viên). Giáo viên mở khoá 1 mã: ✏️ → Thứ tự làm bài |
| `lam-bai.html?t=pre` | **Trang học sinh tự làm bài nói** (`t=post`, `t=delayed`): nhập mã → tuổi / giới tính… → thử micro → 24 câu ghi âm, tự gửi lên máy chủ, mất mạng làm tiếp được |
| `Bo-kit-pilot-Voice-Guard.docx` | Hướng dẫn trọn bộ (Word): thiết kế 2 nhóm, 18 + 6 mục, lịch, đề in, đáp án, phiếu chấm giấy, mô tả dữ liệu, mẫu phiếu đồng ý, hạn chế |
| `Huong-dan-chay-pilot.docx` | Hướng dẫn từng bước cho người nghiên cứu (cài máy chủ, mật khẩu, tạo mã, lịch, chấm, tải dữ liệu) |
| `Huong-dan-giao-vien-kiem-tra.docx` | Cho giáo viên hỗ trợ: tổ chức pretest / posttest, lời dặn học sinh, xử lý sự cố, chấm 0/1/2, đáp án 24 câu |
| `Phieu-dong-y-phu-huynh.docx` | Phiếu đồng ý **1 trang, bản làm từ xa** (bài nói 8 phút ở nhà, nhóm chơi trước / chơi sau, ghi âm, rút lúc nào cũng được) – GV cộng tác gửi phụ huynh, ký rồi chụp ảnh gửi lại. Điền tên người nghiên cứu, trường, GV, liên hệ, ngày xoá ghi âm. Dựng: `node tools/pilot/build-consent.js` |
| `Huong-dan-GV-cong-tac.docx` | **2 trang** cho giáo viên cộng tác (làm từ xa với học sinh của họ – không cần cùng lớp – và chấm): bốc thăm G/C trong số học sinh của từng GV (ghi chú mã = tên GV), lịch, tin nhắn mẫu, xử lý lỗi, **chấm chéo**: mỗi GV chấm toàn bộ bài học sinh của 2 GV kia, không chấm học sinh mình. Dựng: `node tools/pilot/build-partner.js` |
| `Phieu-hoi-pilot.docx` | Bản giấy phiếu hỏi trải nghiệm game (hứng thú IMI + dễ dùng SUS, nhóm G, lần Sau) + cách tính điểm, bản gốc tiếng Anh. Bản điện thoại nằm sẵn trong `lam-bai.html` |
| `survey.js` | Nội dung phiếu hỏi + cách tính điểm (nguồn chung cho trang học sinh, trang giáo viên, bản giấy) |
| `items.js` | Nội dung bài kiểm tra (nguồn chung cho 2 trang + file Word) |
| `api.js` | Kết nối máy chủ + câu hỏi hồ sơ (tuổi, giới tính, lớp…) |

Game: học sinh nhập **mã học sinh** (VG-XXXX-XXXX) vào ô mã mời → chế độ pilot, tiến độ lưu theo mã trên máy chủ (đổi máy / thoát trình duyệt vẫn chơi tiếp). Code: `parts/ui/pilot.js` (+ 1 nhánh trong `parts/ui/invite.js`). Chưa cài máy chủ thì `index.html?pilot=1` chạy kiểu cũ (dữ liệu trên máy, xuất bằng nút 🧪).

**Đổi thẻ trong `voiceguard.js` thì phải sửa `items.js` cho khớp**, rồi dựng lại file Word:
```
python3 tools/pilot/img.py
node tools/pilot/build-kit.js docs/pilot/Bo-kit-pilot-Voice-Guard.docx
node tools/pilot/build-guides.js
node tools/pilot/build-survey.js      # sửa câu hỏi ở survey.js
node tools/pilot/build-partner.js     # hướng dẫn GV cộng tác
```
