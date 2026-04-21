CREATE OR REPLACE VIEW public.leaderboard
WITH (security_invoker=on) AS
SELECT
  id,
  COALESCE(full_name, 'Anonymous') AS full_name,
  total_score,
  total_attempts,
  skill_level
FROM public.profiles
WHERE total_attempts > 0
ORDER BY total_score DESC
LIMIT 100;

GRANT SELECT ON public.leaderboard TO authenticated;

CREATE POLICY "Authenticated users view leaderboard names"
ON public.profiles FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "Users view own profile" ON public.profiles;