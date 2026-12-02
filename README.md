# Celestial Wish — Dynamic Birthday Platform (v3)

## Deploy in 3 Steps (New Repo + Vercel + Existing Supabase DB)

1. **Push to a New GitHub Repo:** Extract this ZIP directly into your new repo root and push to `main`.
2. **Import into Vercel & Add Environment Variables:**
   In Vercel -> Project Settings -> Environment Variables (Production), add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `SUPABASE_SECRET_KEY`
   - `SESSION_SECRET` (any random 32+ character string)
   Then deploy.
3. **Sign In:** Open `https://your-project.vercel.app/admin` and sign in with your existing Super Admin credentials (or run `supabase/schema.sql` if starting on a fresh database).
