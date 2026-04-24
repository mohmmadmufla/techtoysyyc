-- TechToys Database Schema
-- Paste this in Supabase SQL Editor and click Run

-- 1. Profiles
create table if not exists profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text not null,
  email text not null,
  phone text,
  created_at timestamptz default now()
);
alter table profiles enable row level security;
create policy "Users manage own profile" on profiles for all using (auth.uid() = id);
create policy "Admin views all profiles" on profiles for select using (auth.jwt() ->> 'email' = 'techtoys.contact@gmail.com');

-- 2. Appointments
create table if not exists appointments (
  id uuid default gen_random_uuid() primary key,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  device_type text not null,
  device_brand text not null,
  device_model text not null,
  issue_description text not null,
  preferred_date date not null,
  preferred_time text not null,
  status text not null default 'pending',
  notes text,
  created_at timestamptz default now()
);
alter table appointments enable row level security;
create policy "Anyone can book" on appointments for insert with check (true);
create policy "Customers view own" on appointments for select using (customer_email = auth.jwt() ->> 'email');
create policy "Admin manages all" on appointments for all using (auth.jwt() ->> 'email' = 'techtoys.contact@gmail.com');

-- 3. Repair Tickets
create table if not exists repair_tickets (
  id uuid default gen_random_uuid() primary key,
  ticket_number text not null unique,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  device_type text not null,
  device_brand text not null,
  device_model text not null,
  issue_description text not null,
  status text not null default 'received',
  estimated_cost numeric(10,2),
  final_cost numeric(10,2),
  technician_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table repair_tickets enable row level security;
create policy "Anyone can view by ticket number" on repair_tickets for select using (true);
create policy "Customers view own tickets" on repair_tickets for select using (customer_email = auth.jwt() ->> 'email');
create policy "Admin manages all tickets" on repair_tickets for all using (auth.jwt() ->> 'email' = 'techtoys.contact@gmail.com');

-- 4. Used Phones for Sale
create table if not exists phones_for_sale (
  id uuid default gen_random_uuid() primary key,
  brand text not null,
  model text not null,
  storage text not null,
  color text not null,
  condition text not null default 'good',
  price numeric(10,2) not null,
  description text,
  sold boolean not null default false,
  created_at timestamptz default now()
);
alter table phones_for_sale enable row level security;
create policy "Anyone can view phones" on phones_for_sale for select using (true);
create policy "Admin manages phones" on phones_for_sale for all using (auth.jwt() ->> 'email' = 'techtoys.contact@gmail.com');
