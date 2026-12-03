-- Daily refresh of the Google rating and reviews (Phase 5).
--
-- The database scheduler calls the refresh-google-reviews Edge Function once a day. The function
-- needs no key (it takes no input and throttles itself: see its handler.ts), so no secret is
-- stored here. 00:10 UTC = 03:10 in Riyadh.
--
-- The address below is this project's public API address (the same one every visitor's browser
-- already uses). For another project, change it and run this file again: cron.schedule replaces
-- the job of the same name.

create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net with schema extensions;

select cron.schedule(
  'refresh-google-reviews',
  '10 0 * * *',
  $job$
    select net.http_post(
      url := 'https://ogwjdqyahbqlfealtdzq.supabase.co/functions/v1/refresh-google-reviews',
      headers := '{"Content-Type": "application/json"}'::jsonb,
      body := '{}'::jsonb,
      timeout_milliseconds := 15000
    );
  $job$
);
