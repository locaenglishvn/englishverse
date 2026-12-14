# Bộ kit pilot "Trở thành Voice Guard" (Lv.1–5)

| File | Dùng để |
|---|---|
| `Bo-kit-pilot-Voice-Guard.docx` | Hướng dẫn trọn bộ (Word): thiết kế, 18 + 6 mục, lịch 2 buổi, đề in, đáp án, phiếu chấm giấy, mô tả dữ liệu, mẫu phiếu đồng ý, hạn chế |
| `test.html` | Trang chấm bài nói 1:1 trên máy tính bảng / điện thoại (Trước / Sau / Trì hoãn), ghi âm tuỳ chọn, xuất CSV, **gộp file game** |
| `items.js` | Nội dung bài kiểm tra (nguồn chung cho test.html và file Word) |

Game ở chế độ pilot: `index.html?pilot=1` (tuỳ chọn `&xp=1.5`). Nội dung nhiệm vụ: `voiceguard.js` · code: `parts/quests/voiceguard.js` · ghi nhận/xuất: `parts/ui/pilot.js`.

**Đổi thẻ trong `voiceguard.js` thì phải sửa `items.js` cho khớp**, rồi dựng lại file Word:
```
python3 tools/pilot/img.py
node tools/pilot/build-kit.js docs/pilot/Bo-kit-pilot-Voice-Guard.docx
```
