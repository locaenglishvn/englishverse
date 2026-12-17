-- EnglishVerse – PILOT NGHIÊN CỨU: gom MỌI dữ liệu về 1 chỗ (Supabase của dự án).
--   • Tiến độ game của từng học sinh (thoát trình duyệt / đổi máy vẫn chơi tiếp bằng MÃ HỌC SINH).
--   • Dữ liệu nghiên cứu ghi trong game (lượt nói, thẻ, ⭐, thời gian chơi thật…).
--   • Bài kiểm tra nói học sinh tự làm qua link (ghi âm từng câu) + điểm giáo viên chấm (chấm trực tiếp hoặc nghe ghi âm).
--   • Tuổi, giới tính, lớp, số năm học tiếng Anh (học sinh tự điền ở bài pretest, giáo viên sửa được).
--
-- CÁCH CÀI (1 lần, ~3 phút):
--   1. https://supabase.com/dashboard → project EnglishVerse → menu trái "SQL Editor" → "New query".
--   2. Dán TOÀN BỘ file này. Kéo xuống CUỐI FILE, đổi DOI-MAT-KHAU-NAY thành mật khẩu giáo viên của bạn
--      (ít nhất 10 ký tự, ví dụ: VoiceGuard-2026-Lop7A). Bấm "Run". Thấy "Success" là xong.
--   3. Mở trang giáo viên docs/pilot/test.html → nhập mật khẩu → tạo mã học sinh.
--   Đổi mật khẩu sau này: chạy lại 2 dòng cuối (insert … on conflict … where …) với mật khẩu mới. Chạy lại cả file không mất dữ liệu.
--   Đã cài bản trước 16/12: chỉ cần chạy thêm docs/setup/pilot-update-1.sql (làm bài từ xa).
--
-- AN TOÀN: các bảng bật RLS và KHÔNG có quyền đọc trực tiếp. Học sinh chỉ đọc / ghi được dữ liệu của chính MÃ mình qua các hàm bên dưới.
-- Mọi hàm xem / chấm / tải dữ liệu đều đòi mật khẩu giáo viên; sai 10 lần liền → khoá 15 phút.
-- Không lưu tên thật. Ghi âm bài kiểm tra lưu trong bảng (không công khai), chỉ trang giáo viên nghe được.

create table if not exists public.pilot_codes (
  code       text primary key,                 -- mã học sinh, vd. VG-K7M2-Q9XP
  grp        text not null default 'G',        -- G = chơi game · C = đối chứng (chơi sau posttest)
  note       text not null default '',         -- ghi chú của GV (lớp, STT…) – KHÔNG ghi tên thật
  play       boolean not null default true,    -- false = chưa được vào game (nhóm đối chứng trước posttest)
  xp         numeric not null default 1,       -- hệ số EXP trong game (1 = bình thường, 1.5 = lên cấp nhanh hơn)
  profile    jsonb not null default '{}'::jsonb,   -- tuổi, giới tính, lớp, số năm học tiếng Anh…
  created_at timestamptz not null default now()
);
create table if not exists public.pilot_game (
  code       text primary key references public.pilot_codes(code) on delete cascade,
  save       jsonb,                            -- bản sao tiến độ game (các khoá ev_* trên máy)
  save_t     bigint not null default 0,        -- thời điểm bản sao (ms) – máy nào mới hơn thì thắng
  data       jsonb,                            -- dữ liệu nghiên cứu: sự kiện + tóm tắt + 18 mục
  updated_at timestamptz not null default now()
);
create table if not exists public.pilot_takes (   -- 1 lượt kiểm tra (trước / sau / trì hoãn)
  code        text not null references public.pilot_codes(code) on delete cascade,
  test        text not null check (test in ('pre', 'post', 'delayed')),
  mode        text not null default 'self',  -- self = HS tự làm qua link (ghi âm) · live = GV chấm trực tiếp
  started_at  timestamptz not null default now(),
  finished_at timestamptz,
  ua          text,
  primary key (code, test)
);
create table if not exists public.pilot_answers (   -- ghi âm từng câu HS tự làm
  code  text not null, test text not null, item text not null,
  mime  text, audio text,                          -- âm thanh dạng base64
  at    timestamptz not null default now(),
  primary key (code, test, item),
  foreign key (code, test) references public.pilot_takes(code, test) on delete cascade
);
create table if not exists public.pilot_scores (   -- điểm 0/1/2, mỗi người chấm 1 dòng (để tính độ tin cậy giữa 2 người chấm)
  code  text not null references public.pilot_codes(code) on delete cascade,
  test  text not null check (test in ('pre', 'post', 'delayed')),
  item  text not null, rater text not null,
  score smallint not null check (score between 0 and 2),
  said  text not null default '',
  mode  text not null default 'audio',
  at    timestamptz not null default now(),
  primary key (code, test, item, rater)
);
create table if not exists public.pilot_admin (
  id int primary key default 1 check (id = 1),
  key_hash text not null, fails int not null default 0, locked_until timestamptz
);
alter table public.pilot_codes   enable row level security;
alter table public.pilot_game    enable row level security;
alter table public.pilot_takes   enable row level security;
alter table public.pilot_answers enable row level security;
alter table public.pilot_scores  enable row level security;
alter table public.pilot_admin   enable row level security;

/* ================= KIỂM TRA MẬT KHẨU GIÁO VIÊN ================= */
create or replace function public.pilot_is_admin(p_key text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare a public.pilot_admin%rowtype; h text := encode(digest(coalesce(p_key, ''), 'sha256'), 'hex');
begin
  select * into a from pilot_admin where id = 1;
  if not found or a.key_hash = encode(digest('DOI-MAT-KHAU-NAY', 'sha256'), 'hex') then return false; end if;   -- chưa đổi mật khẩu mẫu
  if a.locked_until is not null and a.locked_until > now() then return false; end if;
  if h = a.key_hash then
    if a.fails > 0 then update pilot_admin set fails = 0, locked_until = null where id = 1; end if;
    return true;
  end if;
  update pilot_admin set fails = case when fails + 1 >= 10 then 0 else fails + 1 end,
                         locked_until = case when fails + 1 >= 10 then now() + interval '15 minutes' else null end where id = 1;
  return false;
end $$;

/* ================= PHÍA HỌC SINH (game + trang làm bài) ================= */
-- Đăng nhập bằng mã: trả về nhóm, có được chơi không, hệ số EXP, bản lưu game mới nhất. Mã sai → null.
create or replace function public.pilot_login(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare c public.pilot_codes%rowtype; g public.pilot_game%rowtype;
begin
  select * into c from pilot_codes where code = upper(trim(coalesce(p_code, '')));
  if not found then return null; end if;
  select * into g from pilot_game where code = c.code;
  return jsonb_build_object('code', c.code, 'grp', c.grp, 'play', c.play, 'xp', c.xp, 'profile', c.profile <> '{}'::jsonb,
    'save', g.save, 'save_t', coalesce(g.save_t, 0), 'data', g.data);
end $$;

-- Game gửi bản lưu + dữ liệu (mỗi ~30 giây và khi thoát). → ok | unknown | locked | stale (máy khác đã lưu bản mới hơn) | big
create or replace function public.pilot_sync(p_code text, p_save jsonb, p_save_t bigint, p_data jsonb)
returns text language plpgsql security definer set search_path = public as $$
declare c public.pilot_codes%rowtype; t bigint;
begin
  select * into c from pilot_codes where code = upper(trim(coalesce(p_code, '')));
  if not found then return 'unknown'; end if;
  if not c.play then return 'locked'; end if;
  if octet_length(coalesce(p_save::text, '')) > 1500000 or octet_length(coalesce(p_data::text, '')) > 6000000 then return 'big'; end if;
  select save_t into t from pilot_game where code = c.code;
  if p_save is not null and t is not null and t > coalesce(p_save_t, 0) then return 'stale'; end if;
  insert into pilot_game (code, save, save_t, data, updated_at) values (c.code, p_save, coalesce(p_save_t, 0), p_data, now())
  on conflict (code) do update set
    save   = coalesce(excluded.save, pilot_game.save),
    save_t = case when excluded.save is null then pilot_game.save_t else excluded.save_t end,
    data   = coalesce(excluded.data, pilot_game.data),
    updated_at = now();
  return 'ok';
end $$;

-- Học sinh điền tuổi / giới tính… (gộp vào hồ sơ, tối đa 2 KB)
create or replace function public.pilot_profile(p_code text, p_profile jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if p_profile is null or jsonb_typeof(p_profile) <> 'object' or octet_length(p_profile::text) > 2000 then return false; end if;
  update pilot_codes set profile = profile || p_profile where code = upper(trim(coalesce(p_code, '')));
  return found;
end $$;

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

-- Nộp ghi âm 1 câu (nộp lại thì ghi đè). → ok | unknown | closed | big
create or replace function public.pilot_answer(p_code text, p_test text, p_item text, p_mime text, p_audio text)
returns text language plpgsql security definer set search_path = public as $$
declare tk public.pilot_takes%rowtype;
begin
  select * into tk from pilot_takes where code = upper(trim(coalesce(p_code, ''))) and test = p_test;
  if not found then return 'unknown'; end if;
  if tk.finished_at is not null or tk.mode <> 'self' then return 'closed'; end if;
  if p_item !~ '^[a-z]:[A-Za-z0-9 ,.!?''’-]{1,60}$' or octet_length(coalesce(p_audio, '')) > 2000000 then return 'big'; end if;
  insert into pilot_answers (code, test, item, mime, audio, at) values (tk.code, p_test, p_item, left(p_mime, 60), p_audio, now())
  on conflict (code, test, item) do update set mime = excluded.mime, audio = excluded.audio, at = now();
  return 'ok';
end $$;

create or replace function public.pilot_finish(p_code text, p_test text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  update pilot_takes set finished_at = coalesce(finished_at, now()) where code = upper(trim(coalesce(p_code, ''))) and test = p_test;
  return found;
end $$;

/* ================= PHÍA GIÁO VIÊN (cần mật khẩu) ================= */
create or replace function public.pilot_admin_ok(p_key text)
returns boolean language sql security definer set search_path = public as $$ select pilot_is_admin(p_key) $$;

-- Thêm mã: p_rows = [{code, grp, note, xp, play}]
create or replace function public.pilot_admin_add(p_key text, p_rows jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not pilot_is_admin(p_key) then return jsonb_build_object('error', 'key'); end if;
  insert into pilot_codes (code, grp, note, xp, play)
  select upper(trim(r->>'code')), coalesce(nullif(r->>'grp', ''), 'G'), coalesce(r->>'note', ''), coalesce((r->>'xp')::numeric, 1),
         coalesce((r->>'play')::boolean, coalesce(nullif(r->>'grp', ''), 'G') <> 'C')
  from jsonb_array_elements(p_rows) r where coalesce(r->>'code', '') ~ '^[A-Z0-9-]{4,20}$'
  on conflict (code) do nothing;
  get diagnostics n = row_count;
  return jsonb_build_object('added', n);
end $$;

-- Sửa 1 mã: p_patch có thể gồm grp, note, play, xp, profile (thay cả hồ sơ), delete = true (xoá hẳn mã + mọi dữ liệu của mã)
create or replace function public.pilot_admin_set(p_key text, p_code text, p_patch jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not pilot_is_admin(p_key) then return jsonb_build_object('error', 'key'); end if;
  if coalesce((p_patch->>'delete')::boolean, false) then delete from pilot_codes where code = p_code; return jsonb_build_object('deleted', found); end if;
  update pilot_codes set
    grp = coalesce(p_patch->>'grp', grp), note = coalesce(p_patch->>'note', note),
    play = coalesce((p_patch->>'play')::boolean, play), xp = coalesce((p_patch->>'xp')::numeric, xp),
    profile = coalesce(p_patch->'profile', profile)
  where code = p_code;
  return jsonb_build_object('updated', found);
end $$;

-- Mở / đóng game cho cả 1 nhóm (vd. mở cho nhóm đối chứng C sau khi làm posttest)
create or replace function public.pilot_admin_play(p_key text, p_grp text, p_play boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not pilot_is_admin(p_key) then return jsonb_build_object('error', 'key'); end if;
  update pilot_codes set play = p_play where grp = p_grp; get diagnostics n = row_count;
  return jsonb_build_object('updated', n);
end $$;

-- Tải toàn bộ (không kèm âm thanh). p_events = true thì kèm danh sách sự kiện game (nặng hơn).
create or replace function public.pilot_admin_dump(p_key text, p_events boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not pilot_is_admin(p_key) then return jsonb_build_object('error', 'key'); end if;
  return jsonb_build_object(
    'codes',   coalesce((select jsonb_agg(to_jsonb(c) order by c.code) from pilot_codes c), '[]'::jsonb),
    'game',    coalesce((select jsonb_agg(jsonb_build_object('code', g.code, 'save_t', g.save_t, 'updated_at', g.updated_at,
                 'data', case when p_events then g.data else g.data - 'ev' end)) from pilot_game g), '[]'::jsonb),
    'takes',   coalesce((select jsonb_agg(to_jsonb(t)) from pilot_takes t), '[]'::jsonb),
    'answers', coalesce((select jsonb_agg(jsonb_build_object('code', a.code, 'test', a.test, 'item', a.item, 'at', a.at, 'bytes', octet_length(a.audio))) from pilot_answers a), '[]'::jsonb),
    'scores',  coalesce((select jsonb_agg(to_jsonb(s)) from pilot_scores s), '[]'::jsonb));
end $$;

-- Nghe bài: ghi âm mọi câu của 1 lượt
create or replace function public.pilot_admin_audio(p_key text, p_code text, p_test text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not pilot_is_admin(p_key) then return jsonb_build_object('error', 'key'); end if;
  return coalesce((select jsonb_agg(jsonb_build_object('item', item, 'mime', mime, 'audio', audio, 'at', at)) from pilot_answers where code = p_code and test = p_test), '[]'::jsonb);
end $$;

-- Lưu điểm: p_rows = [{code, test, item, rater, score (null = xoá điểm), said, mode}]
create or replace function public.pilot_admin_score(p_key text, p_rows jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare n int := 0; r jsonb;
begin
  if not pilot_is_admin(p_key) then return jsonb_build_object('error', 'key'); end if;
  for r in select * from jsonb_array_elements(p_rows) loop
    if coalesce(r->>'rater', '') = '' then continue; end if;
    if r->'score' is null or jsonb_typeof(r->'score') = 'null' then
      delete from pilot_scores where code = r->>'code' and test = r->>'test' and item = r->>'item' and rater = r->>'rater';
    else
      insert into pilot_scores (code, test, item, rater, score, said, mode, at)
      values (r->>'code', r->>'test', r->>'item', r->>'rater', (r->>'score')::smallint, coalesce(r->>'said', ''), coalesce(r->>'mode', 'audio'), now())
      on conflict (code, test, item, rater) do update set score = excluded.score, said = excluded.said, mode = excluded.mode, at = now();
    end if;
    n := n + 1;
  end loop;
  return jsonb_build_object('saved', n);
end $$;

-- Lượt GV chấm trực tiếp: ghi bắt đầu / kết thúc
create or replace function public.pilot_admin_take(p_key text, p_code text, p_test text, p_finish boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not pilot_is_admin(p_key) then return jsonb_build_object('error', 'key'); end if;
  insert into pilot_takes (code, test, mode) values (p_code, p_test, 'live') on conflict (code, test) do nothing;
  if p_finish then update pilot_takes set finished_at = now() where code = p_code and test = p_test; end if;
  return jsonb_build_object('ok', true);
end $$;

-- Học sinh làm lại bài tự làm (xoá ghi âm + mở lại)
create or replace function public.pilot_admin_reopen(p_key text, p_code text, p_test text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not pilot_is_admin(p_key) then return jsonb_build_object('error', 'key'); end if;
  delete from pilot_takes where code = p_code and test = p_test;
  delete from pilot_scores where code = p_code and test = p_test;
  return jsonb_build_object('ok', true);
end $$;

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

/* ================= CẬP NHẬT 3 (17/12): 1 link cho học sinh + bắt làm đúng thứ tự TRƯỚC → game → SAU =================
   Chạy 1 lần trong Supabase → SQL Editor → New query → dán cả khối này → Run. Không mất dữ liệu, không đổi mật khẩu.
   (Cũng có riêng ở docs/setup/pilot-update-3.sql cho máy chủ đã cài trước 17/12.)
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

do $$ declare f text; begin
  foreach f in array array['pilot_is_admin(text)', 'pilot_login(text)', 'pilot_sync(text,jsonb,bigint,jsonb)', 'pilot_profile(text,jsonb)',
    'pilot_take(text,text,text)', 'pilot_answer(text,text,text,text,text)', 'pilot_finish(text,text)', 'pilot_admin_ok(text)',
    'pilot_admin_add(text,jsonb)', 'pilot_admin_set(text,text,jsonb)', 'pilot_admin_play(text,text,boolean)', 'pilot_admin_dump(text,boolean)',
    'pilot_admin_audio(text,text,text)', 'pilot_admin_score(text,jsonb)', 'pilot_admin_take(text,text,text,boolean)', 'pilot_admin_reopen(text,text,text)'] loop
    execute 'revoke all on function public.' || f || ' from public';
    execute 'grant execute on function public.' || f || ' to anon';
  end loop;
end $$;
revoke execute on function public.pilot_is_admin(text) from anon;   -- chỉ dùng bên trong các hàm khác

-- ↓↓↓ ĐỔI DOI-MAT-KHAU-NAY THÀNH MẬT KHẨU GIÁO VIÊN (≥ 10 ký tự) TRƯỚC KHI BẤM RUN ↓↓↓
insert into public.pilot_admin (id, key_hash) values (1, encode(extensions.digest('DOI-MAT-KHAU-NAY', 'sha256'), 'hex'))
on conflict (id) do update set key_hash = excluded.key_hash, fails = 0, locked_until = null
  where excluded.key_hash <> encode(extensions.digest('DOI-MAT-KHAU-NAY', 'sha256'), 'hex');   -- chạy lại file mà quên đổi chữ mẫu: giữ mật khẩu cũ
