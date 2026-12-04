-- Supabase / PostgreSQL Schema for Anand Yadav Portfolio

create table if not exists public.projects (
  id text primary key,
  title text not null,
  problem text not null,
  solution text not null,
  tags text[] default '{}',
  link text,
  image text,
  custom boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.certificates (
  id text primary key,
  title text not null,
  issuer text not null,
  date text not null,
  image text,
  custom boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.contact_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz default now()
);