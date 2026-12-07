-- Ads readiness (2026-12-05/07), owner's answers: work during shop hours (after hours only for
-- serious emergencies, so no "24/7") and a 7-day workmanship guarantee. The technician count
-- stays "more than 10" (owner 2026-12-07). Rewrites the live wording in categories, services
-- and settings, and adds a guarantee FAQ. Safe to run twice. Same text as src/content/seed.
do $$
declare p record;
begin
  for p in select * from (values
    ('السعر عبر واتساب وطوارئ 24/7.', 'السعر عبر واتساب قبل البدء.'),
    ('Price on WhatsApp, 24/7 emergency.', 'Price confirmed on WhatsApp first.'),
    ('Price on WhatsApp, 24/7.', 'Price confirmed on WhatsApp first.'),
    ('بالرياض. خدمة الطوارئ على مدار الساعة.', 'بالرياض.'),
    ('Ghirnatah, Riyadh. Emergency service around the clock.', 'Ghirnatah, Riyadh.'),
    ('، وخدمة الطوارئ متاحة على مدار الساعة.', '، وفي الطوارئ الكبيرة نخدمك بعد إغلاق المحل أيضًا.'),
    (', and emergency service is available 24/7.', ', and for serious emergencies we can also come after shop hours.'),
    ('السعر عبر واتساب وخدمة طوارئ 24/7.', 'السعر عبر واتساب قبل البدء.'),
    ('نرسل فنيًا في أقرب وقت على مدار الساعة.', 'نرسل فنيًا في أقرب وقت، وبعد إغلاق المحل أيضًا عند الضرورة.'),
    ('we send a technician as soon as possible, day or night.', 'we send a technician as soon as possible, after shop hours too if needed.'),
    ('اتصل بنا مباشرة، فخدمة الطوارئ متاحة على مدار الساعة.', 'اتصل بنا مباشرة.'),
    ('call us straight away — emergency service is available 24/7.', 'call us straight away.'),
    ('وتواصل معنا. خدمة الطوارئ متاحة على مدار الساعة.', 'وتواصل معنا فورًا.'),
    ('contact us. Emergency service is available 24/7.', 'contact us straight away.'),
    ('خدمة طوارئ على مدار الساعة', 'طوارئ بعد ساعات العمل عند الضرورة'),
    ('Emergency service 24/7', 'After-hours emergencies when needed'),
    ('والفني من فريقنا — وخدمة الطوارئ متاحة على مدار الساعة.', 'والفني من فريقنا.'),
    (' — with emergency service available around the clock.', '.'),
    ('نعم، خدمة الطوارئ متاحة على مدار الساعة طوال أيام الأسبوع بما فيها الجمعة، ومواعيد المحل موضحة أسفل الصفحة.', 'نعم، نعمل طوال أيام الأسبوع بما فيها الجمعة خلال مواعيد المحل الموضحة أسفل الصفحة، وفي الطوارئ الكبيرة نخدمك بعد إغلاق المحل أيضًا.'),
    ('Yes. Emergency service is available 24/7, Fridays included. The shop opening hours are at the bottom of the page.', 'Yes. We work every day, Fridays included, during the shop hours shown at the bottom of the page — and for serious emergencies we can also come after hours.')
  ) as t(old_text, new_text) loop
    update public.categories set
      intro_ar = replace(intro_ar, p.old_text, p.new_text),
      intro_en = replace(intro_en, p.old_text, p.new_text),
      meta_description_ar = replace(meta_description_ar, p.old_text, p.new_text),
      meta_description_en = replace(meta_description_en, p.old_text, p.new_text),
      faq = replace(faq::text, p.old_text, p.new_text)::jsonb
    where concat(intro_ar, intro_en, meta_description_ar, meta_description_en, faq::text) like '%' || p.old_text || '%';
    update public.services set
      body_ar = replace(body_ar, p.old_text, p.new_text),
      body_en = replace(body_en, p.old_text, p.new_text),
      faq = replace(faq::text, p.old_text, p.new_text)::jsonb
    where concat(body_ar, body_en, faq::text) like '%' || p.old_text || '%';
    update public.settings set value = replace(value::text, p.old_text, p.new_text)::jsonb
    where key in ('emergency', 'story', 'home_faq') and value::text like '%' || p.old_text || '%';
  end loop;

  update public.settings set value = jsonb_insert(value, '{2}', '{"q_ar":"هل يوجد ضمان على الشغل؟","a_ar":"نعم، ضمان 7 أيام على شغل اليد: إذا ظهرت مشكلة في شغلنا خلال أسبوع من التركيب، نرجع ونصلحها بدون أجرة.","q_en":"Is your work guaranteed?","a_en":"Yes. Our workmanship has a 7-day guarantee: if a problem with our work shows up within a week, we come back and fix it free of labour charge."}'::jsonb)
  where key = 'home_faq' and value::text not like '%هل يوجد ضمان%';
end $$;
