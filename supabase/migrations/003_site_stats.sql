-- Site stats for dashboard (visits, etc.). Edge functions or API can update these.
CREATE TABLE IF NOT EXISTS public.site_stats (
  key TEXT PRIMARY KEY,
  value BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Allow anyone to read (for public stats on homepage)
ALTER TABLE public.site_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read site_stats"
  ON public.site_stats FOR SELECT
  TO public
  USING (true);

-- Only service role / edge functions should update (use service role key in edge function)
CREATE POLICY "Service role can manage site_stats"
  ON public.site_stats FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Insert initial row for visits (edge function can increment this)
INSERT INTO public.site_stats (key, value)
VALUES ('visits', 0)
ON CONFLICT (key) DO NOTHING;

-- Atomic increment for edge function (avoids race conditions)
CREATE OR REPLACE FUNCTION public.increment_site_stat(stat_key TEXT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.site_stats
  SET value = value + 1, updated_at = TIMEZONE('utc'::text, NOW())
  WHERE key = stat_key;
  IF NOT FOUND THEN
    INSERT INTO public.site_stats (key, value)
    VALUES (stat_key, 1)
    ON CONFLICT (key) DO UPDATE SET value = public.site_stats.value + 1, updated_at = TIMEZONE('utc'::text, NOW());
  END IF;
END;
$$;
