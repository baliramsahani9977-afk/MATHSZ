-- Adds private student profile photos. Run after the existing MATHSZ schema migrations.
alter table public.profiles add column if not exists avatar_path text check (avatar_path is null or char_length(avatar_path) <= 300);
insert into storage.buckets (id,name,public) values ('student-avatars','student-avatars',false) on conflict (id) do nothing;
drop policy if exists student_avatar_select on storage.objects;
drop policy if exists student_avatar_insert on storage.objects;
drop policy if exists student_avatar_update on storage.objects;
drop policy if exists student_avatar_delete on storage.objects;
create policy student_avatar_select on storage.objects for select to authenticated using (bucket_id='student-avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy student_avatar_insert on storage.objects for insert to authenticated with check (bucket_id='student-avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy student_avatar_update on storage.objects for update to authenticated using (bucket_id='student-avatars' and (storage.foldername(name))[1]=auth.uid()::text) with check (bucket_id='student-avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy student_avatar_delete on storage.objects for delete to authenticated using (bucket_id='student-avatars' and (storage.foldername(name))[1]=auth.uid()::text);
