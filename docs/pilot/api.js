/* EnglishVerse Pilot – kết nối máy chủ (Supabase của dự án, cài bằng docs/setup/pilot.sql). Dùng chung cho lam-bai.html + test.html.
   Khoá dưới đây là khoá CÔNG KHAI (giống index.html); dữ liệu được bảo vệ bằng mã học sinh và mật khẩu giáo viên trong các hàm SQL. */
const PILOT_SB = { url: "https://jwwpemeeittjyvnalvbd.supabase.co", key: "sb_publishable_iW3VXS-TVb9rBiZqr5_qvw_6Bw7OHJK" };
async function pilotRpc(fn, args) {   // → { ok, val } · { err: "noserver" | "offline", msg }
  try {
    const r = await fetch(PILOT_SB.url + "/rest/v1/rpc/" + fn, { method: "POST",
      headers: { apikey: PILOT_SB.key, Authorization: "Bearer " + PILOT_SB.key, "Content-Type": "application/json" }, body: JSON.stringify(args || {}) });
    if (r.status === 404) return { err: "noserver", msg: "Máy chủ pilot chưa được cài (chạy docs/setup/pilot.sql trong Supabase)." };
    if (!r.ok) return { err: "offline", msg: "Máy chủ báo lỗi " + r.status + ": " + (await r.text()).slice(0, 200) };
    return { ok: true, val: await r.json() };
  } catch (e) { return { err: "offline", msg: "Không kết nối được máy chủ – kiểm tra mạng rồi thử lại." }; }
}
const PILOT_TESTS = { pre: "Trước (pretest)", post: "Sau (posttest)", delayed: "Trì hoãn (delayed)" };
/* Hồ sơ người tham gia (học sinh tự điền ở bài pretest; giáo viên sửa ở trang giáo viên) */
const PILOT_PROFILE = [
  { k: "age", label: "Em bao nhiêu tuổi?", type: "num", min: 6, max: 99 },
  { k: "gender", label: "Giới tính", type: "pick", opts: [["F", "Nữ"], ["M", "Nam"], ["O", "Khác"], ["N", "Không muốn trả lời"]] },
  { k: "grade", label: "Em đang học lớp mấy? (đã đi làm / không đi học: ghi 0)", type: "num", min: 0, max: 12 },
  { k: "years", label: "Em đã học tiếng Anh được mấy năm?", type: "num", min: 0, max: 15 },
  { k: "extra", label: "Em có học tiếng Anh thêm ngoài giờ ở trường không (trung tâm, gia sư, app…)?", type: "pick", opts: [["Y", "Có"], ["N", "Không"]] },
  { k: "games", label: "Em chơi game trên điện thoại bao lâu mỗi tuần?", type: "pick", opts: [["0", "Hầu như không"], ["1", "Dưới 2 giờ"], ["2", "2–5 giờ"], ["3", "Trên 5 giờ"]] }
];
