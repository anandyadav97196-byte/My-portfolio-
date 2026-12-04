-- Row Level Security (RLS) Policies for Anand Yadav Portfolio

alter table public.projects enable row level security;
alter table public.certificates enable row level security;
alter table public.contact_messages enable row level security;

-- Public read access for projects and certificates
create policy "Public read projects"
  on public.projects for select
  using (true);

create policy "Public read certificates"
  on public.certificates for select
  using (true);

-- Allow visitors to submit contact messages
create policy "Public insert contact messages"
  on public.contact_messages for insert
  with check (true);