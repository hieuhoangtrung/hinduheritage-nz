-- ============================================================
-- Hindu Heritage Research Foundation NZ — Supabase Schema
-- Run this in your Supabase SQL Editor at supabase.com
-- ============================================================

-- News articles
create table if not exists news_articles (
  id uuid default gen_random_uuid() primary key,
  slug text not null unique,
  title text not null,
  date text not null,
  category text not null default 'Festival',
  excerpt text,
  content text,
  img text default '/images/diyas.jpg',
  featured boolean default false,
  active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Community organisations
create table if not exists community_orgs (
  id text primary key,
  name text not null,
  icon text default '🏛️',
  description text,
  display_order int default 0,
  active boolean default true
);

-- Donors
create table if not exists donors (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  year text,
  created_at timestamptz default now()
);

-- Site content key-value
create table if not exists site_content (
  id uuid default gen_random_uuid() primary key,
  key text not null unique,
  value text,
  updated_at timestamptz default now()
);

-- Contact info
create table if not exists contact_info (
  id uuid default gen_random_uuid() primary key,
  key text not null unique,
  value text
);

-- Enable Row Level Security
alter table news_articles enable row level security;
alter table community_orgs enable row level security;
alter table donors enable row level security;
alter table site_content enable row level security;
alter table contact_info enable row level security;

-- Public read access
create policy "Public read news" on news_articles for select using (true);
create policy "Public read orgs" on community_orgs for select using (true);
create policy "Public read donors" on donors for select using (true);
create policy "Public read site_content" on site_content for select using (true);
create policy "Public read contact" on contact_info for select using (true);

-- Service role write
create policy "Service write news" on news_articles for all using (auth.role() = 'service_role');
create policy "Service write orgs" on community_orgs for all using (auth.role() = 'service_role');
create policy "Service write donors" on donors for all using (auth.role() = 'service_role');
create policy "Service write content" on site_content for all using (auth.role() = 'service_role');
create policy "Service write contact" on contact_info for all using (auth.role() = 'service_role');

-- Seed: News articles
insert into news_articles (slug, title, date, category, excerpt, img, featured, active) values
  ('deepavali-2024', 'Papatoetoe Deepavali Festival of Lights 2024', 'October 2024', 'Festival', 'The 2024 Deepavali celebrations in Papatoetoe brought together hundreds of community members for a spectacular evening of lights, culture, music and traditional food. Hunters Corner received $15,000 in funding to support the festivities.', '/images/fireworks.jpg', true, true),
  ('auckland-diwali-2024', 'BNZ Auckland Diwali Festival 2024 — 65,000+ Attendees', 'October 19-20, 2024', 'Community News', 'The BNZ Auckland Diwali Festival 2024 attracted over 65,000 attendees and featured 250+ cultural performances over two days at Aotea Square.', '/images/diyas.jpg', false, true),
  ('community-union-2025', 'Indian Community Union NZ Formed — 14 Groups Unite', 'March 2025', 'Community News', 'Fourteen Indian community groups united under Indian Community Union (ICU) NZ in March 2025, with secretariat based in South Auckland.', '/images/community-support.jpg', false, true),
  ('deepavali-2016', 'Papatoetoe Deepavali Festival of Lights 2016', 'November 2016', 'Festival', 'Annual Deepavali celebration in Papatoetoe bringing together hundreds of families.', '/images/diyas.jpg', false, true),
  ('deepavali-2015', 'Papatoetoe Deepawali Festival of Lights 2015', 'November 2015', 'Festival', 'The Festival of Lights 2015 drew large crowds from across Auckland.', '/images/fireworks.jpg', false, true),
  ('deepavali-2014', 'Papatoetoe Deepavali Festival of Lights 2014', 'November 2014', 'Festival', '2014 Deepavali celebration showcasing rich Indian heritage in Auckland.', '/images/diyas.jpg', false, true)
on conflict (slug) do nothing;

-- Seed: Community organisations
insert into community_orgs (id, name, icon, description, display_order) values
  ('budgeting', 'Papatoetoe Community Budgeting & Family Services', '💰', 'Free budgeting advice and family financial support services to Papatoetoe and Otara community.', 1),
  ('swar', 'Swar Jhankaar Sangeet Vidhyalay', '🎵', 'Classical Indian music school preserving and teaching traditional music and cultural arts.', 2),
  ('shivshakti', 'Shiv Shakti Mothers Club', '👩‍👧', 'Supports mothers through cultural activities, social gatherings and mutual support networks.', 3),
  ('ramayan', 'Shiv Omkaar Ramayan Sansthaa', '📖', 'Promotes the reading and recitation of the Ramayan, connecting community with Hindu traditions.', 4),
  ('seniors', 'Papatoetoe Senior Citizens – Fiji Indian', '👴', 'Supports elderly Fiji Indian community through social activities and welfare services.', 5),
  ('youth', 'Papatoetoe Fiji Indian Youth Group', '🌟', 'Engages young Fiji Indian New Zealanders in cultural, sporting and leadership development.', 6),
  ('esol', 'Papatoetoe ESOL Facilitation', '📚', 'English language support to new migrants and refugees.', 7),
  ('migrant', 'Papatoetoe Migrant Settlement Service', '🏠', 'Assists new migrants with settlement needs including housing, employment, health.', 8),
  ('career', 'Papatoetoe Career Development Service', '💼', 'Career guidance, job readiness training and professional development.', 9)
on conflict (id) do nothing;

-- Seed: Site content
insert into site_content (key, value) values
  ('tagline', 'To promote peace and harmony in the community, bridging gaps to oneness...'),
  ('intro', 'The Hindu Heritage Research Foundation (NZ) is a non-profit organisation dedicated to promoting peace, harmony, and cultural awareness in New Zealand.')
on conflict (key) do update set value = excluded.value;

-- Seed: Contact info
insert into contact_info (key, value) values
  ('address', '79 Cambridge Terrace, Papatoetoe, Auckland 2025'),
  ('phone', '(09) 277 5606'),
  ('fax', '(09) 277 5602'),
  ('email', 'hhresearch.foundation@gmail.com'),
  ('facebook', 'https://www.facebook.com/pages/Hindu-Heritage-Research-FoundationNZ/190097871099918')
on conflict (key) do update set value = excluded.value;
