-- Move approved apps reviewed for the Commerce and Business tools categories.
-- The type column is text, so no schema change is needed. Only rows still in
-- Other move, preserving any maker or editor changes made since the review.
begin;

update ghanamaxxing.launches
set type = 'fintech'
where status = 'approved'
  and type = 'other'
  and slug in ('quicksedis', 'jetstream');

update ghanamaxxing.launches
set type = 'commerce'
where status = 'approved'
  and type = 'other'
  and slug in (
    'adeton', 'events-in-ghana', 'for-you-commerce', 'gaderin', 'gyima',
    'konzoom', 'meqasa', 'tendo', 'tonaton'
  );

update ghanamaxxing.launches
set type = 'business'
where status = 'approved'
  and type = 'other'
  and slug in (
    'drivedesk', 'kioskmate', 'kudobuzz', 'nakroteck', 'nalo-solutions',
    'payperlez-biz', 'prenota', 'storekeepa', 'syntrastore', 'zend'
  );

commit;
