# Bàn giao phiên – 18/12/2026

Phiên trước: pilot nghiên cứu (pre-test → game → post-test). Chủ dự án xác nhận **pre-test, game, post-test đã ổn**. Phiên mới: **hoàn thiện nhân vật và quái**.
Đọc file này cùng CLAUDE.md, docs/TEAM.md, docs/ROADMAP.md (mục 17/12 và 18/12).

## 1. Pilot – trạng thái hiện tại (main = 6644f59, đã deploy)

| Phần | File | Ghi chú |
|---|---|---|
| Link duy nhất cho học sinh | docs/pilot/hoc-sinh.html?c=MÃ | Nhập mã 1 lần, ép thứ tự: bài nói trước → game → bài nói sau (nhóm C chờ, chơi khi GV mở play) |
| Học sinh tự làm bài nói + phiếu hỏi | docs/pilot/lam-bai.html, survey.js | Ghi âm mới mỗi lần trên iPhone; bỏ file < 1,5 KB; tải sẵn ảnh, tự tải lại 3 lần |
| Trang giáo viên | docs/pilot/test.html | Mã VG-…, chấm mù 2 người, κ; nút 🔗 copy link hub; ✏️ → "Thứ tự làm bài" (cột gate) |
| Máy chủ | Supabase; docs/setup/pilot.sql + pilot-update-2.sql + pilot-update-3.sql | update-3: cột gate, pilot_status, khoá thứ tự |
| Trong game | parts/ui/pilot.js, parts/quests/voiceguard.js, voiceguard.js | Pilot: NPC từ chối nói chuyện (chống cày XP), mua đồ vẫn được; hệ số EXP đề xuất ×1,5 |
| Kiểm tra loa / micro | docs/pilot/kiem-tra-am-thanh.html | Kiểu D (giữ luồng micro + nói xong tự dừng) chạy ổn trên iPhone |
| Tài liệu GV / phụ huynh | docs/pilot/Huong-dan-GV-cong-tac.docx (tools/pilot/build-partner.js), phiếu đồng ý | 3 GV chấm chéo, dùng chung 1 mật khẩu, mỗi GV ghi tên "Người chấm" riêng |

Việc chủ dự án cần tự làm (nếu chưa): chạy `docs/setup/pilot-update-3.sql` trong Supabase; mở khoá các mã thử (✏️ → Thứ tự làm bài → Mở khoá).

## 2. Đã sửa trong đợt thử iPhone 17–18/12
- **Tự tải lại trang / màn hình đen "A problem repeatedly occurred"**: Safari hết bộ nhớ. `parts/ui/gpudiet.js`: dùng chung ảnh trùng, điện thoại thu ảnh về 1024 px (~730 → ~500 MB bộ nhớ đồ hoạ; tắt bằng `?gpudiet=0`).
  **Còn nặng:** ~27.000 vật thể, 11.400 hình khối (~175 MB), mọi nội thất dựng ngay lúc vào game. Nếu iPhone còn tắt → dựng nội thất / khu theo vùng (lazy), gộp hình.
- **Micro**: iPhone/Android dùng `continuous = false` (`SR_CONT` trong index.html); luồng micro bị câm sau khi máy đọc thì mở lại (`micKeep`).
- **Chiêu REPEAT / READ** (parts/combat/engine.js): REPEAT = nghe hết rồi nói, READ = đọc to ngay; đổi qua lại theo 2 lần gần nhất (`rrSet`, `rrNote`, lưu `save.combat.rr`).
  Bài nghe trước (REPEAT, LISTEN) nói bằng **nút 🎤 trên hộp đề** (`cardMic`); bài nói ngay giữ nút chiêu. Lõi ghi âm chung `castRec`. Micro treo → hết giờ 4 s tự dừng, 8 s đóng hộp.

## 3. Bài học kỹ thuật (tránh lặp lỗi)
- Sửa code dạng 1 dòng dài: **đừng chèn chú thích `//` giữa dòng** – lần trước làm mất khai báo biến, QA không bắt được (lỗi chỉ hiện khi chạy).
- Hàm toàn cục mới: grep trùng tên trước (`holdRec` đã có trong index.html → trang trắng).
- Playwright giả lập iPhone chạy game rất chậm → hẹn giờ trong bài thử phải rộng (giữ nút ≥ 3 s).
- Thử nghiệm cục bộ: `python3 -m http.server 8765`; Supabase giả (PostgREST mock + Postgres 16 cổng 5433) chỉ cần khi thử pilot.
- Không thử được trên iPhone thật ở đây → luôn nhờ chủ dự án thử lại, xin ảnh chụp (hộp thoại micro có hiện mã lỗi nhỏ).

## 4. Phiên mới: nhân vật và quái – điểm bắt đầu
- Nhân vật chính Tripo + lắp ghép (tóc, bàn tay nắm, da): `parts/characters/assemble.js`; quy trình Tripo API: `tools/tripo/README.md` (api.tripo3d.ai đã kết nối sẵn qua proxy). Ảnh mẫu: `assets/characters/`, `assets/concept/`.
- Chuẩn phong cách đã chốt: ROADMAP mục "🎨 CHUẨN PHONG CÁCH NHÂN VẬT (18/11)", "🧍 THÂN GỐC & TRANG BỊ (23/11)", "Bàn tay nắm (25/11)", "Động tác chiến đấu bằng code (25/11)".
- Quái: `parts/combat/models.js` (`MONSTER_MODELS.make(type, season, lv)`, 9 loại: ghost, bug, worm, crab, bat, turtle, slime, parrot, owl; vẽ bằng code, low-poly). Tài nguyên: `assets/monsters/`. Hiệu ứng: `fx3d.js`, `feel.js`. Thiết kế: `docs/design/voice-combat.html` mục 5.
- Chú ý bộ nhớ iPhone: mô hình / ảnh mới phải nhẹ (ảnh ≤ 1024 px, dùng chung chất liệu), thử lại bằng iPhone giả lập + `GPU_DIET`.
- Trước khi làm: hỏi chủ dự án muốn hoàn thiện gì cụ thể (ngoại hình nhân vật, trang phục, động tác, quái mới / quái đẹp hơn, trùm…), xin ảnh tham khảo.

## 5. Phiên 18/12 (chiều) – nhẹ máy: dựng theo phòng
- **NPC trong nhà dựng khi vào phòng** (`makeChar(…, lazy)`, `charWake` / `charSleep`, `roomNPCs` trong index.html): 205 NPC trong nhà trước đây dựng hết lúc vào game. Đo: **27.300 → 12.200 vật thể** lúc khởi động. Ra khỏi phòng: bỏ thân 3D, trả ảnh xương (`skeleton.dispose`).
- **Ra khỏi phòng trả bộ nhớ đồ hoạ của phòng** (`roomFree`): vào lại thì three.js tự nạp lại. Đo: vào ra 5 nhà lớn, ảnh trên GPU về lại ~190–250 thay vì cộng dồn.
- **Việc tiếp (nếu iPhone còn tắt):** dựng cả *đồ nội thất* khi vào phòng lần đầu (còn ~6.000 vật thể, ~73 MB hình khối, phần lớn ảnh). Cần làm cẩn thận vì nội thất đặt sẵn `P.anchors`, `STATIONS`, `P.room.spots`, `TICKS` mà nhiệm vụ dùng khi ở ngoài → chạy lại `node tools/qa/quests.js`.
- Tripo: số dư 18/12 = 460 credit (~3 nhân vật đủ xương + 5 động tác, 125 credit/nhân vật). Trang nạp: platform.tripo3d.ai (nay chuyển về developers.tripo3d.ai).

## 6. Nhân vật + quái 3D (18/12, Tripo, chưa gắn xương)
- **NPC tĩnh:** Commander Vy (`assets/characters/commander.glb`, parts/quests/voiceguard.js) và Mr. Huy (`huy.glb`, lessons.js `model: "huy"`). `NPC_GLB` nhận `{ yaw }` = mô hình tĩnh; đứng thở bằng code (`u.still` trong animateChars). Oracle chưa dựng (chưa có trong game).
- **7 quái Việt vòng 1** (`assets/monsters/`, `GLB` trong models.js, cử động bằng code): tropic:crab Hermit Crab · desert:crab Shrimp-Tail Rooster · desert:worm Elephant-Head Mousetail · autumn:bug Mud Buffalo · autumn:bat Bu Nhin · winter:ghost Roi Nuoc · winter:crab Swan-Craving Toad (+ To He, Tacke Gecko có từ trước). Còn quái khối cũ: tropic:worm, tropic:bug, desert:bat, autumn:ghost, winter:bat (ứng viên: mudskipper, puffer-pop, lucky-dog / market-mouse, well-frog, tempted-cat).
- Quái 3D giờ chỉ tải khi bước vào vùng hoang dã của mùa đó (`MONSTER_MODELS.preload(season)`), không tải hết lúc mở game.
- Tripo còn **10 credit** – cần nạp để làm tiếp (5 quái còn lại = 250 credit; gắn xương + động tác thêm 75 credit/con).
