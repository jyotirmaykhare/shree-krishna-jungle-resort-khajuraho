-- ============================================================================
-- Shri Krishna Jungle Resort, Khajuraho — RLS Policies & Idempotent Seed Data
-- Run AFTER DATABASE_SCHEMA.sql in Supabase SQL Editor:
-- https://supabase.com/dashboard/project/exswumtynjdesouadsgo/sql
-- ============================================================================

-- Allow multiple staff emails to share a contact phone or omit it
alter table public.staff_allowlist alter column phone drop not null;
alter table public.staff_allowlist drop constraint if exists staff_allowlist_phone_key;

-- Seed primary owner/developer/resort accounts first so public.is_staff() passes immediately
insert into public.staff_allowlist (email, phone, role, is_active)
values
  ('jyotirmaykhare@gmail.com', '+919685032985', 'developer', true),
  ('kharejyotirmay3@gmail.com', null, 'admin', true),
  ('shrikrishnajungleresort111111@gmail.com', '+916232781184', 'admin', true)
on conflict (email) do update
  set phone = coalesce(excluded.phone, public.staff_allowlist.phone),
      role = excluded.role,
      is_active = true;

-- Enable Row Level Security on all tables
alter table public.staff_allowlist enable row level security;
alter table public.rooms enable row level security;
alter table public.packages enable row level security;
alter table public.pricing_rules enable row level security;
alter table public.bookings enable row level security;
alter table public.enquiries enable row level security;

-- Drop existing policies so script is safely idempotent
drop policy if exists "staff_all_allowlist" on public.staff_allowlist;
drop policy if exists "anon_read_active_rooms" on public.rooms;
drop policy if exists "auth_all_rooms" on public.rooms;
drop policy if exists "staff_all_rooms" on public.rooms;
drop policy if exists "anon_read_active_packages" on public.packages;
drop policy if exists "auth_all_packages" on public.packages;
drop policy if exists "staff_all_packages" on public.packages;
drop policy if exists "anon_read_active_pricing_rules" on public.pricing_rules;
drop policy if exists "auth_all_pricing_rules" on public.pricing_rules;
drop policy if exists "staff_all_pricing_rules" on public.pricing_rules;
drop policy if exists "anon_insert_inquiry_bookings" on public.bookings;
drop policy if exists "auth_all_bookings" on public.bookings;
drop policy if exists "staff_all_bookings" on public.bookings;
drop policy if exists "anon_insert_enquiries" on public.enquiries;
drop policy if exists "auth_all_enquiries" on public.enquiries;
drop policy if exists "staff_all_enquiries" on public.enquiries;

-- STAFF ALLOWLIST: full CRUD exclusively for authenticated users passing public.is_staff()
create policy "staff_all_allowlist"
  on public.staff_allowlist for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ROOMS: public read active, staff full CRUD
create policy "anon_read_active_rooms"
  on public.rooms for select
  to anon, authenticated
  using (is_active = true);

create policy "staff_all_rooms"
  on public.rooms for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- PACKAGES: public read active, staff full CRUD
create policy "anon_read_active_packages"
  on public.packages for select
  to anon, authenticated
  using (is_active = true);

create policy "staff_all_packages"
  on public.packages for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- PRICING RULES: public read active, staff full CRUD
create policy "anon_read_active_pricing_rules"
  on public.pricing_rules for select
  to anon, authenticated
  using (is_active = true);

create policy "staff_all_pricing_rules"
  on public.pricing_rules for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- BOOKINGS: public insert ONLY as status='inquiry', staff full CRUD
create policy "anon_insert_inquiry_bookings"
  on public.bookings for insert
  to anon
  with check (status = 'inquiry' and source in ('website', 'whatsapp'));

create policy "staff_all_bookings"
  on public.bookings for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ENQUIRIES: public insert ONLY as status='new', staff full CRUD
create policy "anon_insert_enquiries"
  on public.enquiries for insert
  to anon
  with check (status = 'new');

create policy "staff_all_enquiries"
  on public.enquiries for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ============================================================================
-- IDEMPOTENT SEED DATA — Shri Krishna Jungle Resort, Khajuraho
-- ============================================================================

insert into public.rooms (slug, name, max_guests, base_rate_inr, extra_bed_inr, meal_plans, total_units, is_active)
values
  ('cottage-duplex-non-standard', 'Cottage Duplex Non-Standard Room', 2, 2000, 700, '{"EP":0,"CP":450,"MAP":1100,"AP":1650}'::jsonb, 6, true),
  ('cottage-duplex-room', 'Cottage Duplex Room', 2, 2500, 800, '{"EP":0,"CP":450,"MAP":1100,"AP":1650}'::jsonb, 10, true),
  ('cottage-duplex-non-standard-suite', 'Cottage Duplex Non-Standard Suite Room', 3, 5500, 1000, '{"EP":0,"CP":450,"MAP":1100,"AP":1650}'::jsonb, 4, true),
  ('cottage-duplex-suite', 'Cottage Duplex Suite Room', 4, 6000, 1100, '{"EP":0,"CP":450,"MAP":1100,"AP":1650}'::jsonb, 4, true)
on conflict (slug) do update set
  name = excluded.name,
  max_guests = excluded.max_guests,
  base_rate_inr = excluded.base_rate_inr,
  extra_bed_inr = excluded.extra_bed_inr,
  total_units = excluded.total_units;

insert into public.packages (category, title, venue_name, min_guests, max_guests, base_price_inr, inclusions, is_active)
select * from (values
  ('wedding', 'Royal Full-Resort Wedding', 'Grand Celebration Lawn & Courtyard', 150, 450, 450000::numeric,
    '["Floral mandap & marigold arch","All guestrooms buyout","Lantern walkway & lighting","Stage & seating decor"]'::jsonb, true),
  ('reception', 'Lantern-Lit Grand Reception', 'Grand Celebration Lawn', 100, 400, 195000::numeric,
    '["Warm fairy-light balcony draping","Custom reception stage","Banquet table setup","Sound & welcome arch"]'::jsonb, true),
  ('birthday', 'Garden Milestone Celebration', 'Heritage Courtyard', 30, 150, 55000::numeric,
    '["Themed garden backdrop","Cake staging & lighting","Courtyard lounge seating","Curated dinner menu"]'::jsonb, true),
  ('anniversary', 'Twilight Anniversary Dinner', 'Private Lawn Corner', 2, 60, 28000::numeric,
    '["Brass lantern aisle","Fresh floral table centerpiece","Acoustic ambiance option","Multi-course feast"]'::jsonb, true),
  ('corporate', 'Khajuraho Offsite Retreat', 'Indoor Banquet Hall & Lawn', 20, 150, 85000::numeric,
    '["Conference hall seating","Audio-visual setup","Working lunch & evening tea","Optional Panna excursion coordination"]'::jsonb, true),
  ('festival', 'New Year Eve Courtyard Gala', 'Grand Celebration Lawn', 2, 300, 3500::numeric,
    '["Gala buffet dinner","Live DJ & open-air dance floor","Bonfire lounge","Midnight countdown celebration"]'::jsonb, true)
) as v(category, title, venue_name, min_guests, max_guests, base_price_inr, inclusions, is_active)
where not exists (select 1 from public.packages);

insert into public.pricing_rules (target_type, target_id, rule_name, start_date, end_date, days_of_week, adjustment_type, adjustment_value, priority, is_active)
select * from (values
  ('room', null::uuid, 'Weekend Escape Surge (Fri–Sun)', '2026-10-01'::date, '2027-03-31'::date, array[5,6,0], 'multiplier', 1.15::numeric, 20, true),
  ('room', null::uuid, 'Peak Winter & Khajuraho Dance Festival', '2026-12-20'::date, '2027-01-05'::date, array[0,1,2,3,4,5,6], 'multiplier', 1.35::numeric, 50, true),
  ('room', null::uuid, 'Monsoon Weekday Saver', '2027-07-01'::date, '2027-09-15'::date, array[1,2,3,4], 'flat_add', -400::numeric, 15, true),
  ('package', null::uuid, 'Prime Wedding Muhurat Season', '2026-11-15'::date, '2027-02-28'::date, array[0,1,2,3,4,5,6], 'multiplier', 1.20::numeric, 40, true)
) as r(target_type, target_id, rule_name, start_date, end_date, days_of_week, adjustment_type, adjustment_value, priority, is_active)
where not exists (select 1 from public.pricing_rules);

-- ============================================================================
-- NEW YEAR 2027 OFFER EXPIRY CHECK (1 Jan 2027, 11:59:59 PM IST)
-- ============================================================================
create or replace function public.is_newyear2027_offer_active()
returns boolean
language sql
stable
as $$
  select now() <= '2027-01-01 23:59:59+05:30'::timestamptz;
$$;

-- ============================================================================
-- CLERK THIRD-PARTY AUTH SUPPORT & LIVE FRONT DESK REALTIME SYNC
-- Run after enabling Supabase Dashboard -> Authentication -> Third-Party Auth -> Clerk
-- ============================================================================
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
        (
          coalesce(auth.email(), auth.jwt() ->> 'email', '') <> ''
          and lower(s.email) = lower(coalesce(auth.email(), auth.jwt() ->> 'email'))
        )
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

-- Ensure upcoming website entries stream live into /admin (Front Desk)
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'bookings'
  ) then
    alter publication supabase_realtime add table public.bookings;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'enquiries'
  ) then
    alter publication supabase_realtime add table public.enquiries;
  end if;
end $$;
