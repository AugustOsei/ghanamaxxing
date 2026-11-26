create table ghanamaxxing.gmax_notes (
  launch_id uuid primary key references ghanamaxxing.launches(id) on delete cascade,
  note jsonb,
  researched_at timestamptz not null default now(),
  check (note is null or jsonb_typeof(note) = 'object')
);

alter table ghanamaxxing.gmax_notes enable row level security;
revoke all on ghanamaxxing.gmax_notes from public, anon, authenticated;
grant select on ghanamaxxing.gmax_notes to anon, authenticated;
grant select, insert, update, delete on ghanamaxxing.gmax_notes to service_role;

create policy "read published notes for approved apps"
  on ghanamaxxing.gmax_notes for select to anon, authenticated
  using (
    note is not null and exists (
      select 1 from ghanamaxxing.launches
      where launches.id = gmax_notes.launch_id and launches.status = 'approved'
    )
  );

create function ghanamaxxing.approve_launch_with_gmax(target_slug text, reviewed_note jsonb)
returns text
language plpgsql
set search_path = ''
as $$
declare
  approved_id uuid;
begin
  update ghanamaxxing.launches
  set status = 'approved'
  where slug = target_slug and status = 'pending'
  returning id into approved_id;

  if approved_id is null then
    raise exception 'Expected a pending app with this slug';
  end if;

  insert into ghanamaxxing.gmax_notes (launch_id, note)
  values (approved_id, reviewed_note)
  on conflict (launch_id) do update
    set note = excluded.note, researched_at = now();

  return target_slug;
end;
$$;

revoke all on function ghanamaxxing.approve_launch_with_gmax(text, jsonb) from public, anon, authenticated;
grant execute on function ghanamaxxing.approve_launch_with_gmax(text, jsonb) to service_role;
