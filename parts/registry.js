/* EnglishVerse – danh bạ các phần tách file (nạp TRƯỚC script chính của index.html).
   Mỗi file trong parts/interiors/ tự đăng ký: INTERIORS["<layout>"] = { furnish, wall?, customWalls?, bright? }
     furnish(P, g, cx, cz, W, D, fur): dựng nội thất, PHẢI đặt P.anchors (chỗ bày từ vựng) và P.vgroup
     wall(len, h, { x, z }): (tuỳ chọn) chất liệu cho 4 bức tường mặc định
     customWalls: true  → không dựng 4 tường/cửa/bảng tên mặc định (nơi tự dựng tường riêng)
     bright: true       → trong phòng sáng hơn, nền trời (nơi có mái kính / giếng trời)
   Mỗi file trong parts/exteriors/ tự đăng ký: EXTERIORS_EXTRA["<tên>"] = function (g, P) { … return { solids, door, map }; }
     rồi ghi exterior: "<tên>" vào nơi đó trong places.js → CITY.
   Thêm file mới: thêm 1 dòng <script src="parts/…"> trong index.html (ngay sau dòng nạp registry.js). */
const INTERIORS = {};
const EXTERIORS_EXTRA = {};
/* TICKS: hàm chạy mỗi khung (dt, t) cho vật chuyển động của các nơi (mái vòm xoay, mô hình hành tinh…). Vật chuyển động nhớ đặt userData.flag = true (không bị gộp khối). */
const TICKS = [];
/* STATIONS: trạm thí nghiệm nhiệm vụ danh nhân theo nơi – nội thất đặt STATIONS["<id nơi>"] = { x, z } (toạ độ tuyệt đối, chỗ đứng trống). Nhiệm vụ chọn nơi bằng make.at (quests.js), mặc định Grand Archive. */
const STATIONS = {};
