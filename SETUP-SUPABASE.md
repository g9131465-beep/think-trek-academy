# Connect Think Trek Academy to Supabase

This build includes Supabase email/password authentication, private student profiles, a starter learning-progress/quiz/notebook database, row-level security (RLS), and an admin overview that is visible only to an account whose database role is `admin`.

## 1) Create a Supabase project
1. Go to https://supabase.com and create a free project.
2. In **Project Settings → API**, copy the **Project URL** and the **anon / publishable key**.
3. In **Authentication → URL Configuration**, add your website URL to Site URL and Redirect URLs. For local testing add `http://localhost:8000/**`.

## 2) Add browser config
1. Your supplied Project URL and Publishable Key are already configured in `supabase-config.js`.
2. Do not replace them with a secret or service_role key. The publishable key is designed for browser use when RLS is enabled.
3. If you rotate the publishable key later, update `supabase-config.js` with the new publishable key.

## 3) Create database tables and security rules
1. Open **SQL Editor** in Supabase.
2. Open `supabase/schema.sql`, copy all SQL, and run it.
3. This creates `profiles`, `learning_progress`, `quiz_attempts`, and `student_notes`, with RLS policies.

## 4) Promote your own account to Admin
1. Register your own account in the website and confirm your email if confirmation is enabled.
2. In Supabase **Authentication → Users**, copy your user UUID.
3. In SQL Editor run this, replacing the UUID:

```sql
update public.profiles
set role = 'admin'
where id = 'YOUR_AUTH_USER_UUID';
```

Only do this for your own trusted account. Do not let users choose their role during signup. The database, not the browser UI, enforces access.

## 5) Run locally
From this folder run:

```bash
python -m http.server 8000
```

Open http://localhost:8000. Use the Login / Sign up button. Service workers and installability require localhost or HTTPS.

## Important production work still required
- Add CAPTCHA / rate limits and email verification policy before public launch.
- Add admin-only server-side functions for moderation and account management; do not expose privileged keys.
- Build parent-child consent and access model before any parent dashboard.
- Use private Storage buckets and signed URLs for private PDFs.
- Realtime Study Rooms need moderation, reporting, blocking, age-appropriate safety controls, and privacy review.
- AI teacher needs a server-side API route and usage limits; never put an AI secret key in browser code.
- Do not provide downloadable copies of third-party textbook PDFs or YouTube videos unless you have distribution rights.
- For a public launch aimed at school-age children, add appropriate child privacy, consent, and data-retention safeguards.

This is a backend-connected starter once your Supabase credentials and SQL are configured; it is not yet a fully audited production service.
