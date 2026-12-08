-- 2026-12-08: the "Mounting & fitting" category gets its drawn illustration
-- (design/illustrations/handyman.svg → public/illustrations/handyman.png). Safe to run twice.
update public.categories set image_url = '/illustrations/handyman.png'
where slug = 'handyman' and image_url is null;
