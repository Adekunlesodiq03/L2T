-- Apply on existing Supabase projects (SQL editor or CLI).
-- Safe to re-run.

drop policy if exists "Public profiles are viewable by everyone." on public.profiles;
drop policy if exists "Users can view own profile." on public.profiles;
drop policy if exists "Users can update own profile." on public.profiles;
drop policy if exists "Users can update own profile except role." on public.profiles;

create policy "Users can view own profile."
  on public.profiles for select
  using ( auth.uid() = id );

create policy "Users can update own profile except role."
  on public.profiles for update
  using ( auth.uid() = id )
  with check ( auth.uid() = id and role = (select p.role from public.profiles p where p.id = auth.uid()) );

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  requested_role text;
begin
  requested_role := upper(coalesce(new.raw_user_meta_data->>'role', 'TENANT'));
  if requested_role not in ('TENANT', 'LANDLORD') then
    requested_role := 'TENANT';
  end if;

  insert into public.profiles (id, email, role)
  values (new.id, new.email, requested_role);
  return new;
end;
$$;
