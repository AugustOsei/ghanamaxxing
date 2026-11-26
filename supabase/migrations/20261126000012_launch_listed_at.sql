alter table ghanamaxxing.launches add column listed_at timestamptz;

-- Form submissions historically received launched_at on approval. Imports may supply
-- an older launch date, so use their insertion date as the directory listing date.
update ghanamaxxing.launches as l
set listed_at = case
  when exists (select 1 from ghanamaxxing.launch_submissions s where s.launch_id = l.id)
    then coalesce(l.launched_at, l.created_at)
  else l.created_at
end
where l.status = 'approved';

create function ghanamaxxing.stamp_listed_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    new.listed_at := null;
  else
    new.listed_at := old.listed_at;
  end if;
  if new.status = 'approved' and new.listed_at is null then
    new.listed_at := now();
  end if;
  return new;
end;
$$;

create trigger launches_stamp_listed_at
  before insert or update on ghanamaxxing.launches
  for each row execute function ghanamaxxing.stamp_listed_at();
