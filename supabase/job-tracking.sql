-- Run once in Supabase (SQL Editor). Holds only what the "Track your repair" page shows:
-- no names, addresses or phone numbers. Only the website's server can read or write it.
CREATE TABLE IF NOT EXISTS public.job_tracking (
  ref TEXT PRIMARY KEY,
  postcode TEXT NOT NULL,
  appliance TEXT NOT NULL DEFAULT '',
  stage TEXT NOT NULL CHECK (stage IN ('received','booked','on_the_way','waiting_part','part_here','finished','cancelled')),
  visit_date DATE,
  visit_time TIME,
  part_due DATE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.job_tracking ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.job_tracking FROM anon, authenticated;
GRANT ALL ON public.job_tracking TO service_role;
