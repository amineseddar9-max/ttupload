# TTupload — setup from a phone
Phase 1 = upload, share link, download page, My files, EN/FR/AR, dark/light. Phase 2 = Explore, About, FAQ, Contact, Privacy, Terms.

1. supabase.com → New project. SQL Editor → paste supabase.sql → Run.
2. Supabase Settings → API: copy Project URL and the service_role key (secret, never share it). Free plan caps files at 50 MB (Settings → Storage).
3. GitHub: new repo. Add file → Create new file → `.github/workflows/unzip.yml` (paste from this zip). Then Add file → Upload files → ttupload.zip. Actions → unzip runs and unpacks everything.
4. vercel.com → Import the repo. Environment variables: SUPABASE_URL, SUPABASE_SERVICE_KEY, MAX_FILE_MB=50, NEXT_PUBLIC_MAX_FILE_MB=50. Deploy.
5. Test: upload a file, open the link in a private tab, download it.
6. Domain: Vercel → Settings → Domains → add ttupload.com (after buying it) and set the DNS records Vercel shows.
