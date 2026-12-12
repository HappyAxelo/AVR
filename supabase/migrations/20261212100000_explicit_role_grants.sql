-- ============================================================
-- Explicit table grants for the anon and authenticated roles.
--
-- Postgres checks two separate things before a request reads a row:
--   GRANT  — may this role touch the table at all?
--   RLS    — which rows of it may this role see?
-- The earlier migrations only ever set up the second.
--
-- That worked on the original project because Supabase used to grant the
-- anon and authenticated roles blanket privileges on everything in
-- `public`. Newer projects do not, so the same migrations produced a
-- database where every request failed with
--   42501  permission denied for table news_posts
-- even though the policies were correct.
--
-- Spelling the grants out removes the dependency on a platform default
-- and makes the intended access visible in the schema itself.
--
-- Safe to run on a project that already has these privileges: GRANT is
-- idempotent.
-- ============================================================

grant usage on schema public to anon, authenticated;

-- ---------- public reads ----------
-- Which rows are visible is still decided by RLS: published rows only.
grant select on
  public.news_posts,
  public.projects,
  public.site_content
  to anon, authenticated;

-- ---------- public writes ----------
-- Visitors may add an enquiry or a newsletter signup and nothing else.
-- Neither table grants SELECT to anon, so no one can read back what
-- others have submitted. This is why both inserts must be sent with
-- `Prefer: return=minimal` — asking for the new row back would make the
-- whole statement fail.
grant insert on
  public.subscribers,
  public.contact_submissions
  to anon, authenticated;

-- ---------- admin access ----------
-- Granted to every signed-in user, then narrowed by RLS: each policy on
-- these tables requires private.is_admin(), so an authenticated account
-- that is not on the allowlist still reads and writes nothing.
grant select, insert, update, delete on
  public.news_posts,
  public.projects,
  public.site_content,
  public.subscribers,
  public.contact_submissions,
  public.newsletter_campaigns
  to authenticated;

grant select on public.admin_users to authenticated;

-- Anything added later should be granted deliberately, in its own
-- migration, rather than inherited by accident.
