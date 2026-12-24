# Think Trek Academy — PWA + Supabase starter

A responsive learning-platform frontend with a Supabase-ready authentication and database layer.

## Quick start
1. Your Supabase Project URL and Publishable Key are already filled in `supabase-config.js`. Follow `SETUP-SUPABASE.md` and run `supabase/schema.sql` in the Supabase SQL Editor to create the database tables and security policies.
2. Start a local server: `python -m http.server 8000`
3. Open http://localhost:8000.

## Included
- Responsive dashboard and navigation; Class 9/10 sample course catalogue
- Login / email-password registration / logout using Supabase Auth
- Private student profiles and role-based admin overview
- RLS-protected learning progress, quiz attempts and student notebook tables
- Local notebook demo, flashcards, study planner, AI Teacher placeholder, Study Room demo
- PWA manifest, icon, service-worker offline shell

## Not yet production-complete
Real-time moderated Study Rooms, AI server endpoint, parent consent/dashboard, private PDF Storage, live quizzes/content management, push notifications, and complete admin workflows still need implementation and security testing. Read `SETUP-SUPABASE.md` before launch.
