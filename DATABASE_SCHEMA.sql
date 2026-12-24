-- ============================================================================
-- Shri Krishna Jungle Resort, Khajuraho — PostgreSQL Schema for Supabase
-- Project URL: https://exswumtynjdesouadsgo.supabase.co
-- Safe to re-run (uses IF NOT EXISTS and DROP/CREATE TRIGGER guards).
-- ============================================================================

create extension if not exists "pgcrypto";

-- Shared updated_at trigger function
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 0. STAFF ALLOWLIST (Dual-Channel Admin / Developer Access Control)
create table if not exists public.staff_allowlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  phone text not null unique check (phone ~ '^\+[1-9][0-9]{6,14}$'),
  role text not null default 'admin' check (role in ('admin', 'developer')),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_staff_allowlist_updated_at on public.staff_allowlist;
create trigger trg_staff_allowlist_updated_at
  before update on public.staff_allowlist
  for each row execute function public.set_updated_at();

create index if not exists idx_staff_allowlist_email on public.staff_allowlist (lower(email));
create index if not exists idx_staff_allowlist_phone on public.staff_allowlist (phone);
create index if not exists idx_staff_allowlist_active on public.staff_allowlist (is_active);

-- Helper: checks whether the current JWT belongs to an active allowlisted staff member
-- Matches either auth.email() (case-insensitive) OR normalized JWT phone with leading '+'
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.staff_allowlist s
    where s.is_active = true
      and (
        (auth.email() is not null and lower(s.email) = lower(auth.email()))
        or (
          coalesce(auth.jwt() ->> 'phone', '') <> ''
          and s.phone = (
            case
              when (auth.jwt() ->> 'phone') like '+%' then auth.jwt() ->> 'phone'
              else '+' || (auth.jwt() ->> 'phone')
            end
          )
        )
      )
  );
$$;

-- 1. ROOMS
create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  max_guests integer not null default 2 check (max_guests > 0),
  base_rate_inr numeric(10, 2) not null check (base_rate_inr >= 0),
  extra_bed_inr numeric(10, 2) not null default 800 check (extra_bed_inr >= 0),
  meal_plans jsonb not null default '{"EP":0,"CP":450,"MAP":1100,"AP":1650}'::jsonb,
  total_units integer not null default 1 check (total_units >= 0),
  is_active boolean not null default true,
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_rooms_updated_at on public.rooms;
create trigger trg_rooms_updated_at
  before update on public.rooms
  for each row execute function public.set_updated_at();

create index if not exists idx_rooms_slug on public.rooms (slug);
create index if not exists idx_rooms_active on public.rooms (is_active);

-- 2. PACKAGES (Weddings, Events & Festivals)
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  category text not null check (
    category in ('wedding', 'reception', 'birthday', 'anniversary', 'corporate', 'festival')
  ),
  title text not null,
  venue_name text not null,
  min_guests integer not null default 1 check (min_guests > 0),
  max_guests integer not null default 200 check (max_guests >= min_guests),
  base_price_inr numeric(12, 2) not null check (base_price_inr >= 0),
  inclusions jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_packages_updated_at on public.packages;
create trigger trg_packages_updated_at
  before update on public.packages
  for each row execute function public.set_updated_at();

create index if not exists idx_packages_category on public.packages (category);
create index if not exists idx_packages_active on public.packages (is_active);

-- 3. PRICING RULES (Dynamic Pricing Pathway)
create table if not exists public.pricing_rules (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('room', 'package')),
  target_id uuid null,
  rule_name text not null,
  start_date date not null,
  end_date date not null check (end_date >= start_date),
  days_of_week integer[] not null default array[0,1,2,3,4,5,6],
  adjustment_type text not null check (
    adjustment_type in ('multiplier', 'flat_add', 'override_price')
  ),
  adjustment_value numeric(12, 2) not null,
  priority integer not null default 10,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_pricing_rules_updated_at on public.pricing_rules;
create trigger trg_pricing_rules_updated_at
  before update on public.pricing_rules
  for each row execute function public.set_updated_at();

create index if not exists idx_pricing_rules_lookup
  on public.pricing_rules (target_type, target_id, is_active, priority desc);
create index if not exists idx_pricing_rules_dates
  on public.pricing_rules (start_date, end_date);

-- 4. BOOKINGS (Active & Legacy Imported Bookings Ledger)
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_code text not null unique,
  source text not null default 'website' check (
    source in ('website', 'whatsapp', 'phone', 'walkin', 'ota', 'legacy_import')
  ),
  room_id uuid null references public.rooms(id) on delete set null,
  package_id uuid null references public.packages(id) on delete set null,
  guest_name text not null,
  guest_phone text not null,
  guest_email text null,
  check_in date not null,
  check_out date not null check (check_out >= check_in),
  guests_count integer not null default 2 check (guests_count > 0),
  extra_beds integer not null default 0 check (extra_beds >= 0),
  meal_plan text not null default 'CP' check (meal_plan in ('EP', 'CP', 'MAP', 'AP')),
  quoted_total_inr numeric(12, 2) not null default 0 check (quoted_total_inr >= 0),
  status text not null default 'inquiry' check (
    status in ('inquiry', 'tentative', 'confirmed', 'checked_in', 'completed', 'cancelled')
  ),
  notes text null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_bookings_updated_at on public.bookings;
create trigger trg_bookings_updated_at
  before update on public.bookings
  for each row execute function public.set_updated_at();

create index if not exists idx_bookings_status on public.bookings (status);
create index if not exists idx_bookings_source on public.bookings (source);
create index if not exists idx_bookings_dates on public.bookings (check_in, check_out);
create index if not exists idx_bookings_created_at on public.bookings (created_at desc);

-- 5. ENQUIRIES (Pipeline for Room, Wedding, Event, Festival & General)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  enquiry_type text not null check (
    enquiry_type in ('room', 'wedding', 'event', 'festival', 'general')
  ),
  name text not null,
  phone text not null,
  email text null,
  preferred_date date null,
  guest_estimate integer not null default 2 check (guest_estimate > 0),
  message text null,
  status text not null default 'new' check (
    status in ('new', 'quoted', 'follow_up', 'converted', 'closed')
  ),
  assigned_quote_inr numeric(12, 2) null check (assigned_quote_inr is null or assigned_quote_inr >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

create index if not exists idx_enquiries_type_status on public.enquiries (enquiry_type, status);
create index if not exists idx_enquiries_created_at on public.enquiries (created_at desc);
