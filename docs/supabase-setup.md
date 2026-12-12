# Setting up the Supabase backend

The whole backend is defined in this repository and can be rebuilt from
scratch: three migrations under `supabase/migrations/` and five Edge
Functions under `supabase/functions/`. Nothing about it is tied to a
particular Supabase project.

## Why there is a new project

The first AVR project lived on the personal Supabase account
(`muyombanohappy@gmail.com`). The free plan allows **2 active projects per
account**, counted across every organisation, and that account has seven
projects with `ncst-website` and `menya-ai-tutor` holding both slots. AVR
was paused for inactivity and could not be resumed without taking one of
those two offline.

Rebuilding under the company address gives AVR its own allowance, so it
never competes with other work again, and puts the company's data under the
company's account.

The old project stays paused and is restorable for up to a year, so its
rows — news posts, subscribers, enquiries — are recoverable later if a slot
frees up. Only the data was left behind; none of the structure.

---

## Part 1 — what you need to do

### 1. Create the account

Sign up at [supabase.com](https://supabase.com) with
**amperevisionrwanda@gmail.com**. Choose the password yourself and keep it
in your password manager.

### 2. Create the project

- **Name:** `ampere-vision-rwanda`
- **Region:** `eu-central-1` (Frankfurt) — the same as before, and the
  lowest latency to Rwanda of the free regions
- **Plan:** Free

Save the database password it generates. You will rarely need it, but it
cannot be shown again.

### 3. Turn off public sign-ups

**Authentication → Sign In / Providers → Email**, and disable
*Allow new users to sign up*.

This matters. The admin panel checks an allowlist, so a stranger who signed
up would be able to read nothing — but there is no reason to let anyone
create an account on your project at all.

### 4. Set the URLs used in emails

**Authentication → URL Configuration**:

- **Site URL:** your live site, e.g. `https://amperevisionrwanda.netlify.app`
- **Redirect URLs:** add `https://<your-site>/admin` and, for local work,
  `http://localhost:3000/admin`

Password reset links will not work without these.

### 5. Send me two values

From **Project Settings → API**:

- the **Project URL**
- the **publishable** (anon) key

Both are public by design — they are already committed in
`src/lib/supabase-config.ts`, and row-level security is what protects the
data.

> **Never send the `service_role` key.** It bypasses row-level security
> entirely. It belongs only in Edge Function secrets, which Supabase sets
> for you automatically.

### 6. Give me access, or run it yourself

Easiest is to reconnect the Supabase connector in Claude to the new
account, and I will apply the migrations, deploy the functions and verify
everything against the live database.

Failing that, open **SQL Editor** and paste the contents of these three
files, in this order, running each:

1. `supabase/migrations/20260809120000_avr_initial_schema.sql`
2. `supabase/migrations/20260809120100_avr_admin_policies_and_storage.sql`
3. `supabase/migrations/20261212090000_corporate_contact_fields.sql`

### 7. Create your admin login

**Authentication → Users → Add user**, with
`muyombanohappy@gmail.com` or `amperevisionrwanda@gmail.com`. Both are on
the admin allowlist, so either works, and having two means a forgotten
password is an inconvenience rather than a lockout.

Tick *Auto Confirm User* so you can sign in immediately.

### 8. A new Resend key

Generate a **new** key at [resend.com](https://resend.com/api-keys).

The previous one was pasted into a chat and should be treated as exposed —
[revoke it](https://resend.com/api-keys) once the new one works. Paste the
new key straight into Supabase, not into chat.

---

## Part 2 — the rest

Done with the connector, or with the Supabase CLI.

### Edge Function secrets

**Edge Functions → Secrets**:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | the new Resend key |
| `SITE_URL` | the live site URL, no trailing slash |

`SITE_URL` is what builds the confirm and unsubscribe links in every email.
Wrong, and those links go nowhere.

### Deploy the functions

```
supabase functions deploy subscribe confirm-subscription unsubscribe notify-enquiry send-newsletter
```

All five are anonymous endpoints that validate their own input;
`send-newsletter` additionally checks the caller's token against the admin
allowlist.

### Point the site at the new project

Update the two constants in `src/lib/supabase-config.ts`, or set
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` on Netlify.

`npm run build` runs `scripts/check-supabase-config.mjs` first, which
**refuses to build on a deploy host** while the config still names the
retired project. Locally it warns and carries on.

### Keep it awake

Set two repository variables on GitHub, under
**Settings → Secrets and variables → Actions → Variables**:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

`.github/workflows/keep-database-awake.yml` then queries the database every
other day. Without it the project pauses after 7 days of quiet and the site
breaks exactly as the first one did — statically generated pages only touch
Supabase when somebody visits, so a slow week is enough.

> GitHub disables scheduled workflows in a repository with no commits for
> 60 days, and emails you first. Any commit re-enables it.

Run it once by hand from the **Actions** tab to confirm it works.
