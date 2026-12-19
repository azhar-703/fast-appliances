-- Adds the job reference and the extra booking details to the bookings table.
-- Run once in the Supabase SQL editor. Safe to run again.
alter table public.bookings
  add column if not exists job_ref text,
  add column if not exists address text,
  add column if not exists town text,
  add column if not exists model text,
  add column if not exists fault text;

-- Every job reference must be different.
create unique index if not exists bookings_job_ref_key on public.bookings (job_ref);
