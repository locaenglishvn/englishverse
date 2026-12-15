-- EnglishVerse – PILOT · CẬP NHẬT 1 (16/12): hỗ trợ học sinh làm bài kiểm tra TỪ XA (ở nhà).
-- Chỉ chạy file này nếu đã cài docs/setup/pilot.sql TRƯỚC ngày 16/12. (Cài mới thì chạy pilot.sql là đủ.)
-- Cách chạy: Supabase → SQL Editor → New query → dán toàn bộ → Run. Không đụng tới mật khẩu và dữ liệu cũ.
/* ================= CẬP NHẬT 1 (16/12): làm bài từ xa ================= */
-- Ghi thêm cho mỗi lượt tự làm: cam kết tự làm, làm ở đâu (lớp / nhà / video call), thời gian từng câu, số lần rời trang.
alter table public.pilot_takes add column if not exists info jsonb not null default '{}'::jsonb;
create or replace function public.pilot_meta(p_code text, p_test text, p_info jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if p_info is null or jsonb_typeof(p_info) <> 'object' or octet_length(p_info::text) > 4000 then return false; end if;
  update pilot_takes set info = info || p_info
  where code = upper(trim(coalesce(p_code, ''))) and test = p_test and mode = 'self' and finished_at is null and octet_length(info::text) < 60000;
  return found;
end $$;
revoke all on function public.pilot_meta(text, text, jsonb) from public;
grant execute on function public.pilot_meta(text, text, jsonb) to anon;
