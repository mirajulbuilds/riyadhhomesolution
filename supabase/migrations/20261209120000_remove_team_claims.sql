-- Remove the "our own team / more than 10 technicians" wording (owner 2026-12-09) from the live
-- category and settings text. Safe to run twice. Same text as src/content/seed.
do $$
declare p record;
begin
  for p in select * from (values
    (' ينفذها فنيون من فريقنا، ومعهم القطع', '، والقطع'),
    (' by our own technicians, with parts', ', with parts'),
    (' في الرياض من فريقنا:', ' في الرياض:'),
    (' in Riyadh from our own team:', ' in Riyadh:'),
    (' بأيدي فنيين من فريقنا', ''),
    (' by our own technicians', ''),
    ('، فكوّنّا فريقًا من أكثر من 10 فنيين يعملون معنا يوميًا.', '، فصرنا نوفّر التركيب والصيانة أيضًا.'),
    (', so we built a team of more than 10 technicians who work with us every day.', ', so we added installation and maintenance.'),
    ('القطعة من محلنا، والفني من فريقنا.', 'القطعة من محلنا، وتركيبها في بيتك.'),
    ('the part from our shop and the technician from our team.', 'the part from our shop and the fitting at your home.'),
    ('هل الفنيون من فريقكم أم من جهات خارجية؟', 'هل يتوفر سباك وكهربائي؟'),
    ('جميع الفنيين من فريقنا ويعملون معنا يوميًا، وعددهم أكثر من 10 فنيين.', 'نعم، يتوفر سباك وكهربائي. أرسل صورة على واتساب ونؤكد لك السعر والموعد قبل البدء.'),
    ('Are the technicians your own staff?', 'Are a plumber and an electrician available?'),
    ('Yes. Every technician is part of our own team — more than 10 of them work with us every day.', 'Yes, both are available. Send a photo on WhatsApp and we confirm the price and time before work starts.')
  ) as t(old_text, new_text) loop
    update public.categories set
      intro_ar = replace(intro_ar, p.old_text, p.new_text),
      intro_en = replace(intro_en, p.old_text, p.new_text),
      meta_description_ar = replace(meta_description_ar, p.old_text, p.new_text),
      meta_description_en = replace(meta_description_en, p.old_text, p.new_text)
    where concat(intro_ar, intro_en, meta_description_ar, meta_description_en) like '%' || p.old_text || '%';
    update public.settings set value = replace(value::text, p.old_text, p.new_text)::jsonb
    where key in ('story', 'home_faq') and value::text like '%' || p.old_text || '%';
  end loop;
end $$;
