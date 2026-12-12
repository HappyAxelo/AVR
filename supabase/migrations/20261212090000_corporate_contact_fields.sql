-- ============================================================
-- Corporate contact form fields.
--
-- The first schema was written for the drone-spraying site, whose form
-- asked about location, crop and hectares. The corporate site asks an
-- organisation, a subject and a type of enquiry instead.
--
-- The old columns are deliberately kept rather than dropped: enquiries
-- already received carry them, and the admin panel still displays them
-- where a row has them.
-- ============================================================

alter table public.contact_submissions
  add column if not exists organisation text,
  add column if not exists subject      text,
  add column if not exists enquiry_type text;

-- Left as free text rather than a check constraint. The list of enquiry
-- types lives in src/lib/site.ts and will change as the business does;
-- a constraint here would turn an ordinary copy edit into a migration.

-- An enquiry should never be refused for a missing phone number. Losing a
-- prospective client to a not-null violation costs more than a null column.
alter table public.contact_submissions
  alter column phone drop not null;

-- Enquiries are read newest-first and filtered by type in the admin panel.
create index if not exists contact_submissions_type_idx
  on public.contact_submissions (enquiry_type, created_at desc);

-- ---------- admin allowlist ----------
-- The company address owns the Supabase account, so it is allowed to
-- administer the site as well. The personal address stays on the list: it
-- is the one actually used day to day, and having a second admin means a
-- forgotten password is an inconvenience rather than a lockout.
--
-- This is an allowlist, not a role. An address not listed here can create
-- an account and sign in and still read nothing: every policy checks
-- private.is_admin(). Remove an address with
--   delete from public.admin_users where email = '...';
insert into public.admin_users (email)
values ('amperevisionrwanda@gmail.com')
on conflict (email) do nothing;
