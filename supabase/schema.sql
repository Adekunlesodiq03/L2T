-- Enable UUID extension if not already enabled
create extension if not exists "uuid-ossp";

-- 1. Users Table (Extends the Supabase auth.users)
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text unique not null,
  role text check (role in ('LANDLORD', 'TENANT', 'ADMIN')) not null default 'TENANT',
  is_mfa_enabled boolean default false,
  is_identity_verified boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for Profiles
alter table public.profiles enable row level security;

drop policy if exists "Public profiles are viewable by everyone." on public.profiles;

create policy "Users can view own profile."
  on public.profiles for select
  using ( auth.uid() = id );

create policy "Users can insert their own profile."
  on public.profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile except role."
  on public.profiles for update
  using ( auth.uid() = id )
  with check ( auth.uid() = id and role = (select p.role from public.profiles p where p.id = auth.uid()) );

-- Function to handle new user sign-up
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

-- Trigger for new user sign-up
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Properties Table
create table public.properties (
  id uuid default uuid_generate_v4() primary key,
  landlord_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text,
  price numeric(10,2) not null,
  address text not null,
  city text not null,
  state text not null,
  zip text not null,
  beds integer not null default 0,
  baths numeric(3,1) not null default 1,
  sqft integer not null default 0,
  is_pet_friendly boolean default false,
  security_score integer default 100,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.properties enable row level security;

create policy "Properties are viewable by everyone."
  on public.properties for select
  using ( true );

create policy "Landlords can insert properties"
  on public.properties for insert
  with check ( auth.uid() = landlord_id and exists (select 1 from profiles where id = auth.uid() and role = 'LANDLORD') );

create policy "Landlords can update own properties"
  on public.properties for update
  using ( auth.uid() = landlord_id );

create policy "Landlords can delete own properties"
  on public.properties for delete
  using ( auth.uid() = landlord_id );
