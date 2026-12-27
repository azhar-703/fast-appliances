-- Run once in Supabase (SQL Editor), before the engineer diary is switched on.
-- Holds each engineer's coming visits for the private page at /engineer. The office software
-- replaces them every minute and removes a visit once it is finished.
-- Only the website's server can read or write these tables.
CREATE TABLE IF NOT EXISTS public.engineer_logins (
  engineer_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  salt TEXT NOT NULL,
  hash TEXT NOT NULL,
  wrong INTEGER NOT NULL DEFAULT 0,
  locked_until TIMESTAMPTZ,
  synced_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.engineer_sessions (
  token_hash TEXT PRIMARY KEY,
  engineer_id INTEGER NOT NULL REFERENCES public.engineer_logins(engineer_id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE TABLE IF NOT EXISTS public.engineer_visits (
  ref TEXT PRIMARY KEY,
  engineer_id INTEGER NOT NULL,
  visit JSONB NOT NULL
);
CREATE TABLE IF NOT EXISTS public.engineer_updates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ref TEXT NOT NULL,
  engineer_id INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('way','finish','part')),
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Report photos stay here only until the office software has saved them.
CREATE TABLE IF NOT EXISTS public.engineer_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ref TEXT NOT NULL,
  engineer_id INTEGER NOT NULL,
  jpeg TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- One of each kind can wait for the office at a time, so a double tap can't record a payment twice.
CREATE UNIQUE INDEX IF NOT EXISTS engineer_updates_once ON public.engineer_updates (ref, kind);
ALTER TABLE public.engineer_logins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.engineer_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.engineer_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.engineer_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.engineer_photos ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.engineer_logins, public.engineer_sessions, public.engineer_visits, public.engineer_updates, public.engineer_photos FROM anon, authenticated;
GRANT ALL ON public.engineer_logins, public.engineer_sessions, public.engineer_visits, public.engineer_updates, public.engineer_photos TO service_role;
