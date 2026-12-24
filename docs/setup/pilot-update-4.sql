/* ================= CẬP NHẬT 4 (24/12): trang ĐỒNG Ý THAM GIA (informed consent) trước bài nói TRƯỚC =================
   Chạy 1 lần trong Supabase → SQL Editor → New query → dán cả file này → Run. Không mất dữ liệu, không đổi mật khẩu.
   - pilot_codes.consent: lần đồng ý của mã đó { v: bản nội dung, who: adult | minor, guardian: tên người giám hộ, ok: true/false, at: lúc đồng ý }
   - pilot_consent: trang hoc-sinh.html gửi lần đồng ý (chỉ ghi được khi mã chưa đồng ý; đã đồng ý thì giữ nguyên bản đầu)
   - pilot_status: báo thêm mã đã đồng ý chưa
   Trang giáo viên (pilot_admin_dump) tự có cột consent vì đọc cả dòng pilot_codes. */
alter table public.pilot_codes add column if not exists consent jsonb;

create or replace function public.pilot_consent(p_code text, p_consent jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if p_consent is null or jsonb_typeof(p_consent) <> 'object' or octet_length(p_consent::text) > 2000 then return false; end if;
  update pilot_codes set consent = p_consent || jsonb_build_object('at', now())
  where code = upper(trim(coalesce(p_code, ''))) and (consent is null or coalesce((consent->>'ok')::boolean, false) = false);
  return found;
end $$;

create or replace function public.pilot_status(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare c public.pilot_codes%rowtype; s jsonb;
begin
  select * into c from pilot_codes where code = upper(trim(coalesce(p_code, '')));
  if not found then return null; end if;
  select coalesce(data->'summary', '{}'::jsonb) into s from pilot_game where code = c.code; s := coalesce(s, '{}'::jsonb);
  return jsonb_build_object('code', c.code, 'grp', c.grp, 'play', c.play, 'gate', c.gate,
    'consent', coalesce((c.consent->>'ok')::boolean, false),
    'pre',     coalesce((select case when finished_at is not null then 'done' else 'doing' end from pilot_takes where code = c.code and test = 'pre'), 'none'),
    'post',    coalesce((select case when finished_at is not null then 'done' else 'doing' end from pilot_takes where code = c.code and test = 'post'), 'none'),
    'delayed', coalesce((select case when finished_at is not null then 'done' else 'doing' end from pilot_takes where code = c.code and test = 'delayed'), 'none'),
    'lv', coalesce(s->>'final_level', ''), 'vg_done', coalesce(s->>'vg_done', '0') = '1', 'min', coalesce(s->>'active_min', ''));
end $$;

revoke all on function public.pilot_consent(text, jsonb) from public;
grant execute on function public.pilot_consent(text, jsonb) to anon;
revoke all on function public.pilot_status(text) from public;
grant execute on function public.pilot_status(text) to anon;
/* ================= hết CẬP NHẬT 4 ================= */
