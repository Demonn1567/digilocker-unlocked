-- Hardening after the Supabase security/performance advisor review (see docs/SECURITY.md).

-- 1 · RLS policy evaluates auth.uid() once per query instead of once per row (advisor 0003).
drop policy if exists "owners read own shares" on public.shares;
create policy "owners read own shares" on public.shares for select to authenticated using (owner = (select auth.uid()));

-- 2 · Flood limits (the API is public by design, so every write path is rate-limited server-side).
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
    if (select count(*) from signups where created_at > now() - interval '1 minute') >= 60 then
      raise exception 'busy, try again in a minute';
    end if;
    insert into signups (name, email, college, year, frustration, utm_source, utm_medium, utm_campaign, utm_content)
    values (trim(p_name), lower(trim(p_email)), trim(p_college), trim(p_year), nullif(trim(coalesce(p_frustration, '')), ''),
            left(p_utm->>'utm_source', 80), left(p_utm->>'utm_medium', 80), left(p_utm->>'utm_campaign', 80), left(p_utm->>'utm_content', 80))
    returning id into v_id;
  end if;
  select count(*) into v_position from signups where id <= v_id;
  return json_build_object('position', v_position, 'existing', v_existing, 'founding', v_position <= 500);
end $$;

create or replace function public.create_share(p_code text, p_purpose text, p_recipient text, p_expires_at timestamptz, p_payload jsonb)
returns json language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if (select count(*) from shares where owner = auth.uid() and created_at > now() - interval '1 hour') >= 40 then
    raise exception 'too many links this hour';
  end if;
  if p_expires_at <= now() or p_expires_at > now() + interval '31 days' then raise exception 'invalid expiry'; end if;
  if (p_payload->>'profile') not in ('ananya', 'priyanshu') then raise exception 'invalid profile'; end if;
  if jsonb_typeof(p_payload->'docIds') <> 'array' or jsonb_array_length(p_payload->'docIds') not between 1 and 8 then raise exception 'invalid documents'; end if;
  if exists (select 1 from jsonb_array_elements_text(p_payload->'docIds') d where d !~ '^[a-z0-9-]{2,20}$') then raise exception 'invalid document id'; end if;
  if char_length(p_purpose) > 80 or char_length(coalesce(p_recipient, '')) > 60 then raise exception 'text too long'; end if;
  insert into shares (code, owner, purpose, recipient, expires_at, payload)
  values (p_code, auth.uid(), p_purpose, nullif(trim(coalesce(p_recipient, '')), ''), p_expires_at, p_payload);
  return json_build_object('code', p_code);
end $$;

create or replace function public.submit_session(p_id text, p_round text, p_participant text, p_payload jsonb)
returns json language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from sessions where created_at > now() - interval '1 minute') >= 120 then
    raise exception 'busy, try again in a minute';
  end if;
  insert into sessions (id, round, participant, payload) values (p_id, p_round, upper(p_participant), p_payload)
  on conflict (id) do update set payload = excluded.payload, round = excluded.round, participant = excluded.participant;
  return json_build_object('id', p_id);
end $$;

-- Slow down passcode guessing: each wrong attempt costs a second.
create or replace function public.team_sessions(p_passcode text)
returns setof sessions language plpgsql security definer set search_path = public, extensions as $$
begin
  if not check_team(p_passcode) then perform pg_sleep(1); raise exception 'wrong passcode'; end if;
  return query select * from sessions order by created_at;
end $$;

create or replace function public.team_signups(p_passcode text)
returns setof signups language plpgsql security definer set search_path = public, extensions as $$
begin
  if not check_team(p_passcode) then perform pg_sleep(1); raise exception 'wrong passcode'; end if;
  return query select * from signups order by id;
end $$;

-- Re-assert grants for replaced functions.
revoke all on function public.join_beta(text, text, text, text, text, jsonb), public.create_share(text, text, text, timestamptz, jsonb), public.submit_session(text, text, text, jsonb), public.team_sessions(text), public.team_signups(text) from public;
grant execute on function public.join_beta(text, text, text, text, text, jsonb) to anon, authenticated;
grant execute on function public.create_share(text, text, text, timestamptz, jsonb) to authenticated;
grant execute on function public.submit_session(text, text, text, jsonb) to anon, authenticated;
grant execute on function public.team_sessions(text) to anon, authenticated;
grant execute on function public.team_signups(text) to anon, authenticated;
