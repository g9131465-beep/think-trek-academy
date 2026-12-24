# Think Trek Academy — v2 UI refresh

A mobile-first UP Board learning PWA prototype with a reference-inspired purple/pink visual system, student dashboard, class/subject/chapter navigation, tests, AI-teacher placeholder, study room demo, digital notebook, mind maps/flashcards, planner, books, learning games, parent access placeholder, and restricted admin entry point.

## Deploy

Serve the project root over HTTPS (for example, Vercel). Keep `index.html`, `auth.js`, `supabase-config.js`, `sw.js`, `manifest.webmanifest`, and `icon.svg` in the repository root. The database schema is in `supabase/schema.sql`.

## Supabase

`supabase-config.js` contains the browser project URL and publishable key. Never put a Supabase service-role/secret key in browser code. Authentication uses Supabase Auth and `auth.js`. Database-backed progress, quiz content, live chat, parent linking, and admin content management still require their corresponding data workflows and verified RLS policies.

## Current implementation status

- Implemented in this build: responsive UI navigation, class/subject/chapter demo navigation, local notebook storage/export, flashcards, sample practice questions, PWA install prompt/service worker registration, Supabase email/password authentication wiring.
- Not yet connected: hosted AI answers, YouTube chapter catalog, downloadable book/PDF library, real-time study-room chat, full online test engine/results persistence, parent-student linking, full admin content-management screens, server-synced notes/progress.

Do not treat sample counts, sample progress bars, room member counts, or sample quiz results as live student data.
