-- Removes the limit of one booking per date and time, so any number of jobs can share a window.
-- Run once in the Supabase SQL editor. Safe to run again. No bookings are changed.
alter table public.bookings drop constraint if exists bookings_slot_unique;
