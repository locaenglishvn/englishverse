/* ================= CẬP NHẬT 5 (27/12): nhóm C phải CHỜ 2 NGÀY sau bài nói TRƯỚC mới làm được bài nói SAU =================
   Lỗi trước đây: nhóm C xong bài TRƯỚC là làm được bài SAU ngay (chỉ dựa vào giáo viên nhắc) → có em làm 2 bài liền nhau.
   Chạy 1 lần trong Supabase → SQL Editor → New query → dán cả file này → Run. Không mất dữ liệu, không đổi mật khẩu.
   Đổi thời gian chờ: sửa '2 days' trong hàm pilot_c_wait() (vd. '3 days', '36 hours') rồi Run lại riêng hàm đó.
   Mã giáo viên đã "Mở khoá thứ tự" (gate = false) thì không phải chờ. Lượt bài SAU đã bắt đầu từ trước thì vẫn cho làm tiếp. */
create or replace function public.pilot_c_wait() returns interval language sql immutable as $$ select interval '2 days' $$;

-- lúc bài SAU mở cho 1 mã (null = không phải chờ: nhóm G, đã mở khoá, chưa xong bài TRƯỚC)
create or replace function public.pilot_post_open(c public.pilot_codes) returns timestamptz language sql stable set search_path = public as $$
  select case when c.grp = 'C' and c.gate then (select finished_at + pilot_c_wait() from pilot_takes where code = c.code and test = 'pre' and finished_at is not null) end
$$;

create or replace function public.pilot_status(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare c public.pilot_codes%rowtype; s jsonb; po timestamptz;
begin
  select * into c from pilot_codes where code = upper(trim(coalesce(p_code, '')));
  if not found then return null; end if;
  select coalesce(data->'summary', '{}'::jsonb) into s from pilot_game where code = c.code; s := coalesce(s, '{}'::jsonb);
  po := pilot_post_open(c);
  return jsonb_build_object('code', c.code, 'grp', c.grp, 'play', c.play, 'gate', c.gate,
    'consent', coalesce((c.consent->>'ok')::boolean, false),
    'pre',     coalesce((select case when finished_at is not null then 'done' else 'doing' end from pilot_takes where code = c.code and test = 'pre'), 'none'),
    'post',    coalesce((select case when finished_at is not null then 'done' else 'doing' end from pilot_takes where code = c.code and test = 'post'), 'none'),
    'delayed', coalesce((select case when finished_at is not null then 'done' else 'doing' end from pilot_takes where code = c.code and test = 'delayed'), 'none'),
    'post_wait', case when po is null then 0 else greatest(0, ceil(extract(epoch from po - now())))::bigint end,
    'post_open', po,
    'lv', coalesce(s->>'final_level', ''), 'vg_done', coalesce(s->>'vg_done', '0') = '1', 'min', coalesce(s->>'active_min', ''));
end $$;

create or replace function public.pilot_take(p_code text, p_test text, p_ua text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare c public.pilot_codes%rowtype; tk public.pilot_takes%rowtype; po timestamptz;
begin
  select * into c from pilot_codes where code = upper(trim(coalesce(p_code, '')));
  if not found or p_test not in ('pre', 'post', 'delayed') then return null; end if;
  if c.gate and p_test <> 'pre' and not exists (select 1 from pilot_takes where code = c.code and test = p_test) then   -- lượt đã bắt đầu thì cho làm tiếp
    if not exists (select 1 from pilot_takes where code = c.code and test = 'pre' and finished_at is not null) then
      return jsonb_build_object('code', c.code, 'grp', c.grp, 'blocked', 'pre'); end if;
    if p_test = 'post' and c.grp = 'G' and coalesce((select data->'summary'->>'vg_done' from pilot_game where code = c.code), '0') <> '1' then
      return jsonb_build_object('code', c.code, 'grp', c.grp, 'blocked', 'game'); end if;
    po := pilot_post_open(c);
    if p_test = 'post' and po is not null and po > now() then
      return jsonb_build_object('code', c.code, 'grp', c.grp, 'blocked', 'wait', 'open_at', po); end if;
    if p_test = 'delayed' and not exists (select 1 from pilot_takes where code = c.code and test = 'post' and finished_at is not null) then
      return jsonb_build_object('code', c.code, 'grp', c.grp, 'blocked', 'post'); end if;
  end if;
  insert into pilot_takes (code, test, mode, ua) values (c.code, p_test, 'self', left(p_ua, 200)) on conflict (code, test) do nothing;
  select * into tk from pilot_takes where code = c.code and test = p_test;
  return jsonb_build_object('code', c.code, 'grp', c.grp, 'profile', c.profile <> '{}'::jsonb, 'mode', tk.mode, 'finished', tk.finished_at is not null,
    'done', coalesce((select jsonb_agg(item) from pilot_answers where code = c.code and test = p_test), '[]'::jsonb));
end $$;

revoke all on function public.pilot_post_open(public.pilot_codes) from public;
revoke all on function public.pilot_status(text) from public;
grant execute on function public.pilot_status(text) to anon;
revoke all on function public.pilot_take(text, text, text) from public;
grant execute on function public.pilot_take(text, text, text) to anon;
/* ================= hết CẬP NHẬT 5 ================= */
