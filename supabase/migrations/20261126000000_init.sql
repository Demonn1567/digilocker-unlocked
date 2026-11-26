-- DigiLocker, Unlocked · prototype backend (student concept; fictional documents only).
-- Principles: no table is readable or writable directly by the public; every read and write goes
-- through a SECURITY DEFINER function that validates input. The only personal data stored is the
-- beta sign-up (name, email, college, year), never ID numbers, OTPs or credentials.

create extension if not exists pgcrypto;

-- ─── Beta sign-ups (Milestone 10) ──────────────────────────────────────────────────────────
create table public.signups (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  email text not null check (char_length(email) between 5 and 120 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  college text not null check (char_length(college) between 2 and 120),
  year text not null check (char_length(year) between 2 and 40),
  frustration text check (char_length(frustration) <= 500),
  utm_source text check (char_length(utm_source) <= 80),
  utm_medium text check (char_length(utm_medium) <= 80),
  utm_campaign text check (char_length(utm_campaign) <= 80),
  utm_content text check (char_length(utm_content) <= 80)
);
create unique index signups_email_key on public.signups (lower(email));
alter table public.signups enable row level security;

-- Returns the sign-up's position (Founding Tester #N). Re-joining with the same email returns the
-- original position instead of creating a duplicate.
create or replace function public.join_beta(p_name text, p_email text, p_college text, p_year text, p_frustration text default null, p_utm jsonb default '{}'::jsonb)
returns json language plpgsql security definer set search_path = public as $$
declare
  v_id bigint;
  v_position bigint;
  v_existing boolean := false;
begin
  select id into v_id from signups where lower(email) = lower(trim(p_email));
  if v_id is not null then
    v_existing := true;
  else
    insert into signups (name, email, college, year, frustration, utm_source, utm_medium, utm_campaign, utm_content)
    values (trim(p_name), lower(trim(p_email)), trim(p_college), trim(p_year), nullif(trim(coalesce(p_frustration, '')), ''),
            left(p_utm->>'utm_source', 80), left(p_utm->>'utm_medium', 80), left(p_utm->>'utm_campaign', 80), left(p_utm->>'utm_content', 80))
    returning id into v_id;
  end if;
  select count(*) into v_position from signups where id <= v_id;
  return json_build_object('position', v_position, 'existing', v_existing, 'founding', v_position <= 500);
end $$;

-- Public, aggregate-only: how many people have joined (shown on the landing page).
create or replace function public.beta_count()
returns bigint language sql security definer set search_path = public stable as $$
  select count(*) from signups;
$$;

-- ─── Share links (W1, F6, F7) ─────────────────────────────────────────────────────────────
create table public.shares (
  code text primary key check (code ~ '^[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$'),
  owner uuid not null default auth.uid(),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  revoked_at timestamptz,
  purpose text not null check (char_length(purpose) between 2 and 120),
  recipient text check (char_length(recipient) <= 120),
  payload jsonb not null check (pg_column_size(payload) < 4000),
  views integer not null default 0
);
alter table public.shares enable row level security;

create table public.share_views (
  id bigint generated always as identity primary key,
  code text not null references public.shares (code) on delete cascade,
  viewed_at timestamptz not null default now()
);
alter table public.share_views enable row level security;

-- Owners (anonymous per-device users) can read their own shares directly (for the Access centre).
create policy "owners read own shares" on public.shares for select to authenticated using (owner = auth.uid());

create or replace function public.create_share(p_code text, p_purpose text, p_recipient text, p_expires_at timestamptz, p_payload jsonb)
returns json language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if p_expires_at <= now() or p_expires_at > now() + interval '31 days' then raise exception 'invalid expiry'; end if;
  -- Payload holds references only ({profile, docIds, reveal, hidden}); the viewer renders the
  -- prototype's built-in fictional documents, so no one can host arbitrary content on it.
  if (p_payload->>'profile') not in ('ananya', 'priyanshu') then raise exception 'invalid profile'; end if;
  if jsonb_typeof(p_payload->'docIds') <> 'array' or jsonb_array_length(p_payload->'docIds') not between 1 and 8 then raise exception 'invalid documents'; end if;
  if exists (select 1 from jsonb_array_elements_text(p_payload->'docIds') d where d !~ '^[a-z0-9-]{2,20}$') then raise exception 'invalid document id'; end if;
  if char_length(p_purpose) > 80 or char_length(coalesce(p_recipient, '')) > 60 then raise exception 'text too long'; end if;
  insert into shares (code, owner, purpose, recipient, expires_at, payload)
  values (p_code, auth.uid(), p_purpose, nullif(trim(coalesce(p_recipient, '')), ''), p_expires_at, p_payload);
  return json_build_object('code', p_code);
end $$;

-- What a recipient sees. Counts the view only when the link is valid.
create or replace function public.open_share(p_code text)
returns json language plpgsql security definer set search_path = public as $$
declare
  s shares;
begin
  select * into s from shares where code = upper(p_code);
  if not found then return json_build_object('status', 'not_found'); end if;
  if s.revoked_at is not null then return json_build_object('status', 'revoked', 'purpose', s.purpose, 'revoked_at', s.revoked_at); end if;
  if s.expires_at <= now() then return json_build_object('status', 'expired', 'purpose', s.purpose, 'expires_at', s.expires_at); end if;
  update shares set views = views + 1 where code = s.code;
  insert into share_views (code) values (s.code);
  return json_build_object('status', 'ok', 'purpose', s.purpose, 'recipient', s.recipient, 'created_at', s.created_at, 'expires_at', s.expires_at, 'views', s.views + 1, 'payload', s.payload);
end $$;

-- Polled by the recipient's page so a take-back reaches an already-open page within seconds.
create or replace function public.share_status(p_code text)
returns json language sql security definer set search_path = public stable as $$
  select coalesce(
    (select json_build_object('status', case when revoked_at is not null then 'revoked' when expires_at <= now() then 'expired' else 'ok' end, 'expires_at', expires_at)
     from shares where code = upper(p_code)),
    json_build_object('status', 'not_found'));
$$;

create or replace function public.set_share_revoked(p_code text, p_revoked boolean)
returns json language plpgsql security definer set search_path = public as $$
begin
  update shares set revoked_at = case when p_revoked then now() else null end
  where code = upper(p_code) and owner = auth.uid();
  if not found then raise exception 'not your share'; end if;
  return json_build_object('code', upper(p_code), 'revoked', p_revoked);
end $$;

-- ─── Usability-test sessions (Milestones 6 / 8b) ───────────────────────────────────────────
create table public.sessions (
  id text primary key check (char_length(id) <= 80),
  created_at timestamptz not null default now(),
  round text not null check (round in ('Draft 3 Testing', 'Draft 4 Testing', 'Pilot')),
  participant text not null check (participant ~ '^P[0-9]{1,3}$'),
  payload jsonb not null check (pg_column_size(payload) < 400000)
);
alter table public.sessions enable row level security;

create or replace function public.submit_session(p_id text, p_round text, p_participant text, p_payload jsonb)
returns json language plpgsql security definer set search_path = public as $$
begin
  insert into sessions (id, round, participant, payload) values (p_id, p_round, upper(p_participant), p_payload)
  on conflict (id) do update set payload = excluded.payload, round = excluded.round, participant = excluded.participant;
  return json_build_object('id', p_id);
end $$;

-- Team-only reads: a passcode (stored as a bcrypt hash) protects session data and sign-up exports.
create table public.team_secret (id boolean primary key default true check (id), hash text not null);
alter table public.team_secret enable row level security;

create or replace function public.check_team(p_passcode text)
returns boolean language sql security definer set search_path = public, extensions stable as $$
  select exists (select 1 from team_secret where hash = crypt(p_passcode, hash));
$$;

create or replace function public.team_sessions(p_passcode text)
returns setof sessions language plpgsql security definer set search_path = public, extensions as $$
begin
  if not check_team(p_passcode) then raise exception 'wrong passcode'; end if;
  return query select * from sessions order by created_at;
end $$;

create or replace function public.team_signups(p_passcode text)
returns setof signups language plpgsql security definer set search_path = public, extensions as $$
begin
  if not check_team(p_passcode) then raise exception 'wrong passcode'; end if;
  return query select * from signups order by id;
end $$;

-- Lock down: the public may only call these functions.
revoke all on all tables in schema public from anon, authenticated;
grant select on public.shares to authenticated;
revoke all on all functions in schema public from public, anon, authenticated;
grant execute on function public.join_beta(text, text, text, text, text, jsonb) to anon, authenticated;
grant execute on function public.beta_count() to anon, authenticated;
grant execute on function public.create_share(text, text, text, timestamptz, jsonb) to authenticated;
grant execute on function public.open_share(text) to anon, authenticated;
grant execute on function public.share_status(text) to anon, authenticated;
grant execute on function public.set_share_revoked(text, boolean) to authenticated;
grant execute on function public.submit_session(text, text, text, jsonb) to anon, authenticated;
grant execute on function public.team_sessions(text) to anon, authenticated;
grant execute on function public.team_signups(text) to anon, authenticated;
