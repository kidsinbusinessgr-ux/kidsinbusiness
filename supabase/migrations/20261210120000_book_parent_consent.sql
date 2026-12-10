-- Parent confirmation for the book (app.kidsinbusiness.gr/book).
-- The child enters the book code, their first name, age and a parent's email.
-- The book opens at once; the parent gets an email (sent by Buddy's server,
-- /api/book-consent) with a link to /book-consent?t=<token>:
--   «Συμφωνώ»    -> consent_status = 'given'
--   «Δε συμφωνώ» -> the registration is deleted and that device's access ends
-- No answer in 14 days -> the registration is deleted (the book stays open,
-- with no personal data kept). Every registration is deleted after 2 years.

alter table public.book_registrations
  add column if not exists consent_status text not null default 'pending',
  add column if not exists consent_token_hash text unique,
  add column if not exists consent_at timestamptz,
  add column if not exists email_sent_at timestamptz,
  add column if not exists access_token text;

-- Registrations made before this change had no email to the parent.
update public.book_registrations set consent_status = 'legacy'
  where consent_status = 'pending' and access_token is null and email_sent_at is null
    and registered_at < now();

alter table public.book_registrations
  drop constraint if exists book_registrations_consent_status_check;
alter table public.book_registrations
  add constraint book_registrations_consent_status_check
  check (consent_status in ('pending', 'given', 'legacy'));

create index if not exists book_registrations_access_token_idx
  on public.book_registrations (access_token);

-- Deletes what the privacy policy says we no longer keep.
create or replace function public.book_registrations_cleanup()
returns void
language sql
security definer
set search_path = public
as $$
  delete from book_registrations
   where (consent_status = 'pending' and registered_at < now() - interval '14 days')
      or registered_at < now() - interval '2 years';
$$;
revoke all on function public.book_registrations_cleanup() from public, anon, authenticated;

-- Called by the book after a correct code. Needs the access token that
-- redeem_book_code() returned, so only someone with a real book can register.
create or replace function public.register_book_child(
  access_token text, child_name text, child_age integer, parent_email text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  clean_email text := lower(trim(parent_email));
  clean_name text := trim(child_name);
  new_id uuid;
begin
  if access_token is null
     or not exists (select 1 from book_access_tokens t where t.token = register_book_child.access_token) then
    raise exception 'no_access' using errcode = 'P0001';
  end if;
  if clean_name = '' or length(clean_name) > 50
     or child_age is null or child_age < 3 or child_age > 18
     or length(clean_email) > 100 or clean_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'invalid' using errcode = 'P0001';
  end if;
  if (select count(*) from book_registrations r
       where r.access_token = register_book_child.access_token
         and r.registered_at > now() - interval '1 day') >= 5 then
    raise exception 'too_many_attempts' using errcode = 'P0001';
  end if;

  insert into book_registrations (child_name, child_age, parent_email, registered_at, consent_status, access_token)
  values (clean_name, child_age, clean_email, now(), 'pending', register_book_child.access_token)
  returning id into new_id;
  return new_id;
end;
$$;
revoke all on function public.register_book_child(text, text, integer, text) from public;
grant execute on function public.register_book_child(text, text, integer, text) to anon, authenticated;

-- The parent's page: what we keep about the child.
create or replace function public.get_book_consent(p_token text)
returns table (child_name text, child_age integer, consent_status text)
language sql
security definer
set search_path = public
as $$
  select r.child_name, r.child_age, r.consent_status
    from book_registrations r
   where p_token is not null and length(p_token) between 20 and 200
     and r.consent_token_hash = encode(extensions.digest(p_token, 'sha256'), 'hex');
$$;
revoke all on function public.get_book_consent(text) from public;
grant execute on function public.get_book_consent(text) to anon, authenticated;

-- The parent's answer. Returns 'given', 'refused' or 'unknown'.
create or replace function public.decide_book_consent(p_token text, p_agree boolean)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  reg book_registrations%rowtype;
begin
  if p_token is null or length(p_token) not between 20 and 200 then
    return 'unknown';
  end if;
  select * into reg from book_registrations
   where consent_token_hash = encode(extensions.digest(p_token, 'sha256'), 'hex');
  if not found then
    return 'unknown';
  end if;
  if p_agree then
    update book_registrations set consent_status = 'given', consent_at = now() where id = reg.id;
    return 'given';
  end if;
  if reg.access_token is not null then
    delete from book_access_tokens where token = reg.access_token;
  end if;
  delete from book_registrations where id = reg.id;
  return 'refused';
end;
$$;
revoke all on function public.decide_book_consent(text, boolean) from public;
grant execute on function public.decide_book_consent(text, boolean) to anon, authenticated;

-- Daily clean-up at 03:15 UTC.
select cron.unschedule('book-registrations-cleanup')
  where exists (select 1 from cron.job where jobname = 'book-registrations-cleanup');
select cron.schedule('book-registrations-cleanup', '15 3 * * *', 'select public.book_registrations_cleanup()');
