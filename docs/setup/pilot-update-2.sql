-- EnglishVerse – PILOT · CẬP NHẬT 2: phiếu hỏi ① (trải nghiệm, nhóm G) và ④ (cảm xúc khi nói, cả 2 nhóm) trong trang làm bài.
-- Trang làm bài cần biết học sinh thuộc nhóm nào (chỉ nhóm G mới trả lời phiếu ① về game). File này chỉ sửa 1 hàm cho nó trả thêm nhóm.
-- Chạy file này nếu đã cài pilot.sql TRƯỚC khi có phiếu hỏi (cài mới bằng pilot.sql thì không cần). Cần đã chạy pilot-update-1.sql (hoặc pilot.sql mới).
-- Cách chạy: Supabase → SQL Editor → New query → dán toàn bộ → Run. Không đụng tới mật khẩu và dữ liệu cũ. Chạy lại nhiều lần không sao.
-- Bắt đầu (hoặc làm tiếp) 1 bài kiểm tra tự làm → các câu đã nộp, để làm tiếp chỗ đang dở. Mã sai → null.
create or replace function public.pilot_take(p_code text, p_test text, p_ua text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare c public.pilot_codes%rowtype; tk public.pilot_takes%rowtype;
begin
  select * into c from pilot_codes where code = upper(trim(coalesce(p_code, '')));
  if not found or p_test not in ('pre', 'post', 'delayed') then return null; end if;
  insert into pilot_takes (code, test, mode, ua) values (c.code, p_test, 'self', left(p_ua, 200)) on conflict (code, test) do nothing;
  select * into tk from pilot_takes where code = c.code and test = p_test;
  return jsonb_build_object('code', c.code, 'grp', c.grp, 'profile', c.profile <> '{}'::jsonb, 'mode', tk.mode, 'finished', tk.finished_at is not null,
    'done', coalesce((select jsonb_agg(item) from pilot_answers where code = c.code and test = p_test), '[]'::jsonb));
end $$;

