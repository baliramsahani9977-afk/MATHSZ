-- Apply after the initial supabase/schema.sql migration.
-- Safe for existing users: all new fields are nullable/defaulted.
alter table public.profiles add column if not exists class_level smallint check (class_level between 9 and 12);
alter table public.profiles add column if not exists school_name text check (school_name is null or char_length(school_name) between 1 and 160);
alter table public.profiles add column if not exists bio text check (bio is null or char_length(bio) <= 500);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, class_level, school_name, bio)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)),
    case when (new.raw_user_meta_data->>'class_level') ~ '^(9|10|11|12)$' then (new.raw_user_meta_data->>'class_level')::smallint else null end,
    nullif(left(new.raw_user_meta_data->>'school_name', 160), ''),
    nullif(left(new.raw_user_meta_data->>'bio', 500), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
