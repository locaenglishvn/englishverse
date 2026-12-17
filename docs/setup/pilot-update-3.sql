/* ================= CẬP NHẬT 3 (17/12): 1 link cho học sinh + bắt làm đúng thứ tự TRƯỚC → game → SAU =================
   Chạy 1 lần trong Supabase → SQL Editor → New query → dán cả khối này → Run. Không mất dữ liệu, không đổi mật khẩu.
   (Đã có sẵn ở cuối docs/setup/pilot.sql – ai cài mới bằng pilot.sql thì không cần chạy file này.)
   - pilot_codes.gate: true = bắt đúng thứ tự (mặc định) · false = giáo viên mở khoá cho mã này (ngoại lệ, chấm trực tiếp…)
   - pilot_status: trang hoc-sinh.html hỏi trạng thái 1 mã (không ghi gì)
   - pilot_login: báo thêm đã làm bài TRƯỚC chưa → game khoá tới khi xong bài TRƯỚC
   - pilot_take: chặn bài SAU khi chưa xong bài TRƯỚC, hoặc (nhóm G) chưa nhận huy hiệu Voice Guard; chặn bài TRÌ HOÃN khi chưa xong bài SAU
   - pilot_admin_set: sửa được gate */
alter table public.pilot_codes add column if not exists gate boolean not null default true;

create or replace function public.pilot_status(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare c public.pilot_codes%rowtype; s jsonb;
begin
  select * into c from pilot_codes where code = upper(trim(coalesce(p_code, '')));
  if not found then return null; end if;
  select coalesce(data->'summary', '{}'::jsonb) into s from pilot_game where code = c.code; s := coalesce(s, '{}'::jsonb);
  return jsonb_build_object('code', c.code, 'grp', c.grp, 'play', c.play, 'gate', c.gate,
    'pre',     coalesce((select case when finished_at is not null then 'done' else 'doing' end from pilot_takes where code = c.code and test = 'pre'), 'none'),
    'post',    coalesce((select case when finished_at is not null then 'done' else 'doing' end from pilot_takes where code = c.code and test = 'post'), 'none'),
    'delayed', coalesce((select case when finished_at is not null then 'done' else 'doing' end from pilot_takes where code = c.code and test = 'delayed'), 'none'),
    'lv', coalesce(s->>'final_level', ''), 'vg_done', coalesce(s->>'vg_done', '0') = '1', 'min', coalesce(s->>'active_min', ''));
end $$;

create or replace function public.pilot_login(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare c public.pilot_codes%rowtype; g public.pilot_game%rowtype;
begin
  select * into c from pilot_codes where code = upper(trim(coalesce(p_code, '')));
  if not found then return null; end if;
  select * into g from pilot_game where code = c.code;
  return jsonb_build_object('code', c.code, 'grp', c.grp, 'play', c.play, 'xp', c.xp, 'profile', c.profile <> '{}'::jsonb,
    'save', g.save, 'save_t', coalesce(g.save_t, 0), 'data', g.data, 'gate', c.gate,
    'pre_done', exists (select 1 from pilot_takes where code = c.code and test = 'pre' and finished_at is not null));
end $$;

create or replace function public.pilot_take(p_code text, p_test text, p_ua text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare c public.pilot_codes%rowtype; tk public.pilot_takes%rowtype;
begin
  select * into c from pilot_codes where code = upper(trim(coalesce(p_code, '')));
  if not found or p_test not in ('pre', 'post', 'delayed') then return null; end if;
  if c.gate and p_test <> 'pre' and not exists (select 1 from pilot_takes where code = c.code and test = p_test) then   -- lượt đã bắt đầu thì cho làm tiếp
    if not exists (select 1 from pilot_takes where code = c.code and test = 'pre' and finished_at is not null) then
      return jsonb_build_object('code', c.code, 'grp', c.grp, 'blocked', 'pre'); end if;
    if p_test = 'post' and c.grp = 'G' and coalesce((select data->'summary'->>'vg_done' from pilot_game where code = c.code), '0') <> '1' then
      return jsonb_build_object('code', c.code, 'grp', c.grp, 'blocked', 'game'); end if;
    if p_test = 'delayed' and not exists (select 1 from pilot_takes where code = c.code and test = 'post' and finished_at is not null) then
      return jsonb_build_object('code', c.code, 'grp', c.grp, 'blocked', 'post'); end if;
  end if;
  insert into pilot_takes (code, test, mode, ua) values (c.code, p_test, 'self', left(p_ua, 200)) on conflict (code, test) do nothing;
  select * into tk from pilot_takes where code = c.code and test = p_test;
  return jsonb_build_object('code', c.code, 'grp', c.grp, 'profile', c.profile <> '{}'::jsonb, 'mode', tk.mode, 'finished', tk.finished_at is not null,
    'done', coalesce((select jsonb_agg(item) from pilot_answers where code = c.code and test = p_test), '[]'::jsonb));
end $$;

create or replace function public.pilot_admin_set(p_key text, p_code text, p_patch jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not pilot_is_admin(p_key) then return jsonb_build_object('error', 'key'); end if;
  if coalesce((p_patch->>'delete')::boolean, false) then delete from pilot_codes where code = p_code; return jsonb_build_object('deleted', found); end if;
  update pilot_codes set
    grp = coalesce(p_patch->>'grp', grp), note = coalesce(p_patch->>'note', note),
    play = coalesce((p_patch->>'play')::boolean, play), xp = coalesce((p_patch->>'xp')::numeric, xp),
    gate = coalesce((p_patch->>'gate')::boolean, gate),
    profile = coalesce(p_patch->'profile', profile)
  where code = p_code;
  return jsonb_build_object('updated', found);
end $$;

revoke all on function public.pilot_status(text) from public;
grant execute on function public.pilot_status(text) to anon;
/* ================= hết CẬP NHẬT 3 ================= */
