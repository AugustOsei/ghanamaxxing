alter table ghanamaxxing.launch_submissions
  add column screenshot_path text check (screenshot_path is null or screenshot_path = launch_id::text || '.webp'),
  add column video_url text check (video_url is null or (char_length(video_url) <= 2048 and video_url ~* '^https://'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('ghanamaxxing-submissions', 'ghanamaxxing-submissions', false, 2000000, array['image/webp']);
