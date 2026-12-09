-- Wording cleanup after the site audit (owner 2026-12-09): no technicians' schedule, how the price
-- is given (photo/video on WhatsApp, or after seeing the job), heater element name. Safe to run
-- twice. Same text as src/content/seed.
do $$
declare p record;
begin
  for p in select * from (values
    ('نحدد الموعد معك عبر واتساب حسب جدول الفنيين، وفي', 'نتفق معك عبر واتساب على الوقت المناسب لك، وفي'),
    ('We agree the time with you on WhatsApp based on the technicians’ schedule.', 'We agree a time that suits you on WhatsApp.'),
    ('تغيير قلب (سخّان) السخان', 'تغيير قلب السخان (المقاومة)'),
    ('أرسل لنا الخدمة المطلوبة عبر واتساب، ويُفضّل مع صورة، ونؤكد لك السعر والموعد قبل أن يبدأ الفني.', 'أرسل صورة أو فيديو للعمل على واتساب ونخبرك بالسعر، أو نعاين العمل عندك ونخبرك بالسعر قبل البدء.'),
    ('Send us the service you need on WhatsApp, ideally with a photo, and we confirm the price and time before the technician starts.', 'Send a photo or video of the job on WhatsApp and we tell you the price, or we look at the job at your place and tell you the price before we start.')
  ) as t(old_text, new_text) loop
    update public.categories set faq = replace(faq::text, p.old_text, p.new_text)::jsonb
    where faq::text like '%' || p.old_text || '%';
    update public.services set name_ar = replace(name_ar, p.old_text, p.new_text)
    where name_ar like '%' || p.old_text || '%';
    update public.settings set value = replace(value::text, p.old_text, p.new_text)::jsonb
    where key = 'home_faq' and value::text like '%' || p.old_text || '%';
  end loop;
end $$;
