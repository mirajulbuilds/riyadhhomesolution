-- Reviews: up to 5 photos per review, and spam limits (owner 2026-12-08).
--
-- This replaces the "no limits" decision of 2026-10-03: the owner asked for limits after the
-- security check showed that anyone could fill the free 1 GB storage with photo uploads.
--
-- 1. Photos
--      photo_paths  text[]  admin only. The customer's photos in the PRIVATE "reviews" bucket
--                           (pending/<uuid>.webp|jpg), at most 5.
--      photo_urls   text[]  public copies in the "site" bucket, only while the review is approved.
--    The old single columns photo_path / photo_url stay, kept equal to the first photo by a
--    trigger, so the site and admin panel that are live today keep working until the new code
--    is published.
--
-- 2. Upload limit (storage). A visitor may upload into reviews/pending/ only a file that a review
--    sent in the last hour listed in photo_paths, and only once (no overwrite). So there are no
--    uploads without a review, and never more than 5 per review. Each file is at most 1 MB (the
--    form shrinks photos to about 0.2–0.4 MB). And at most 200 visitor photos per 24 hours in
--    total: past that, reviews still arrive, only without photos.
--
-- 3. Review limit (database). Website reviews: at most 10 per connection (IP address) per hour.
--    Generous on purpose: customers sharing a mobile carrier's address are never blocked in
--    practice, but a script cannot send thousands. Admin inserts are never limited.
--
-- Safe to run twice.

-- ---------------------------------------------------------------------------
-- 1. Columns
-- ---------------------------------------------------------------------------

alter table public.reviews add column if not exists photo_paths text[] not null default '{}';
alter table public.reviews add column if not exists photo_urls text[] not null default '{}';

update public.reviews set photo_paths = array[photo_path] where photo_path is not null and photo_paths = '{}';
update public.reviews set photo_urls = array[photo_url] where photo_url is not null and photo_urls = '{}';

alter table public.reviews drop constraint if exists reviews_photo_paths_max;
alter table public.reviews add constraint reviews_photo_paths_max
  check (cardinality(photo_paths) <= 5 and array_position(photo_paths, null) is null);
alter table public.reviews drop constraint if exists reviews_photo_urls_max;
alter table public.reviews add constraint reviews_photo_urls_max
  check (cardinality(photo_urls) <= 5 and array_position(photo_urls, null) is null);
alter table public.reviews drop constraint if exists reviews_public_photos_only_when_approved;
alter table public.reviews add constraint reviews_public_photos_only_when_approved
  check (status = 'approved' or cardinality(photo_urls) = 0);

comment on column public.reviews.photo_paths is 'Admin only. Up to 5 object paths in the private "reviews" bucket.';
comment on column public.reviews.photo_urls is 'Public URLs of the approved copies in the "site" bucket; empty unless approved.';

-- Visitors may send photo_paths (checked by the trigger below) and read photo_urls of approved rows.
grant insert (photo_paths) on public.reviews to anon;
grant select (photo_urls) on public.reviews to anon;

-- ---------------------------------------------------------------------------
-- 2. Insert trigger: clean visitor input, review limit
-- ---------------------------------------------------------------------------

create index if not exists reviews_website_created_idx on public.reviews (created_at desc) where source = 'website';
alter table public.reviews add column if not exists client_hash text;
comment on column public.reviews.client_hash is 'Admin only. Hash of the sender''s connection, for the 10-per-hour limit.';
create index if not exists reviews_client_hash_idx on public.reviews (client_hash, created_at desc) where client_hash is not null;

create or replace function private.reviews_before_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  headers json := nullif(current_setting('request.headers', true), '')::json;
  ip text;
  recent integer;
  wanted text[];
  p text;
  clean text[] := '{}';
begin
  if private.is_admin() then
    return new;
  end if;

  -- Photos: the old form sends one path in photo_url, the new one up to 5 in photo_paths.
  wanted := coalesce(new.photo_paths, '{}');
  if new.photo_url is not null then
    wanted := array_prepend(new.photo_url, wanted);
  end if;
  foreach p in array wanted loop
    if p ~ '^reviews/pending/[A-Za-z0-9-]{1,64}\.(webp|jpg)$' then
      p := substr(p, 9);
    end if;
    if p ~ '^pending/[A-Za-z0-9-]{1,64}\.(webp|jpg)$' and not p = any(clean) and cardinality(clean) < 5 then
      clean := clean || p;
    end if;
  end loop;
  new.photo_paths := clean;
  new.photo_path := clean[1];
  new.photo_urls := '{}';
  new.photo_url := null;
  new.original_body := null;

  -- At most 10 website reviews per connection per hour.
  ip := coalesce(headers ->> 'cf-connecting-ip', headers ->> 'x-real-ip', split_part(headers ->> 'x-forwarded-for', ',', 1));
  new.client_hash := case
    when coalesce(trim(ip), '') = '' then null
    else encode(sha256(convert_to('rhs-review:' || trim(ip), 'UTF8')), 'hex')
  end;
  if new.client_hash is not null then
    select count(*) into recent
    from public.reviews
    where client_hash = new.client_hash and created_at > now() - interval '1 hour';
    if recent >= 10 then
      raise exception 'Too many reviews from this connection. Please try again later.'
        using errcode = 'P0001', hint = 'rate_limited';
    end if;
  end if;

  return new;
end;
$$;

revoke all on function private.reviews_before_insert() from public, anon, authenticated;

-- The old single columns follow the first photo (for the live code until the new one is published).
create or replace function private.reviews_sync_first_photo()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'UPDATE' then
    -- Code that still writes only the old column (the live admin panel today).
    if new.photo_url is distinct from old.photo_url and new.photo_urls is not distinct from old.photo_urls then
      new.photo_urls := case when new.photo_url is null then '{}'::text[] else array[new.photo_url] end;
    end if;
    if new.photo_path is distinct from old.photo_path and new.photo_paths is not distinct from old.photo_paths then
      new.photo_paths := case when new.photo_path is null then '{}'::text[] else array[new.photo_path] end;
    end if;
  else
    if cardinality(new.photo_urls) = 0 and new.photo_url is not null then new.photo_urls := array[new.photo_url]; end if;
    if cardinality(new.photo_paths) = 0 and new.photo_path is not null then new.photo_paths := array[new.photo_path]; end if;
  end if;
  new.photo_url := new.photo_urls[1];
  new.photo_path := new.photo_paths[1];
  return new;
end;
$$;

revoke all on function private.reviews_sync_first_photo() from public, anon, authenticated;

-- Runs after reviews_before_insert (triggers fire in name order: "reviews_b…" < "reviews_s…").
drop trigger if exists reviews_sync_first_photo on public.reviews;
create trigger reviews_sync_first_photo
  before insert or update on public.reviews
  for each row execute function private.reviews_sync_first_photo();

-- ---------------------------------------------------------------------------
-- 3. Storage: visitor uploads only for a review that asked for them
-- ---------------------------------------------------------------------------

update storage.buckets set file_size_limit = 1048576 where id = 'reviews';

create or replace function private.review_photo_upload_allowed(object_name text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select object_name ~ '^pending/[A-Za-z0-9-]{1,64}\.(webp|jpg)$'
     and exists (
       select 1 from public.reviews
       where source = 'website'
         and created_at > now() - interval '1 hour'
         and object_name = any(photo_paths)
     )
     and (
       select count(*) from storage.objects
       where bucket_id = 'reviews' and name like 'pending/%' and created_at > now() - interval '24 hours'
     ) < 200;
$$;

revoke all on function private.review_photo_upload_allowed(text) from public;
grant execute on function private.review_photo_upload_allowed(text) to anon, authenticated;

drop policy if exists "storage: public review photo upload" on storage.objects;
create policy "storage: public review photo upload" on storage.objects
  for insert to anon, authenticated
  with check (bucket_id = 'reviews' and (select private.review_photo_upload_allowed(name)));
