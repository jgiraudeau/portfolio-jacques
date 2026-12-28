-- Console Formateurs Livrets BTS NDRC (Option T2 v2)
-- Tables isolées et préfixées livrets_* avec RLS activé et aucune policy publique :
-- accès strictement réservé au serveur Next.js via la clé service_role.

create table if not exists public.livrets_formateurs (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text not null,
  organization text not null,
  years text not null default '1re et 2e année',
  wants_docx boolean not null default false,
  message text not null default '',
  status text not null default 'pending' check (status in ('pending', 'active', 'revoked')),
  max_devices integer not null default 3 check (max_devices between 1 and 20),
  requested_at timestamptz not null default now(),
  approved_at timestamptz,
  revoked_at timestamptz,
  last_seen_at timestamptz,
  notes text not null default ''
);

create table if not exists public.livrets_events (
  id bigint generated always as identity primary key,
  formateur_id uuid references public.livrets_formateurs(id) on delete cascade,
  email text not null,
  event_type text not null check (
    event_type in (
      'request',
      'approved',
      'session_open',
      'livret_view',
      'device_blocked',
      'revoked',
      'reactivated'
    )
  ),
  livret_slug text,
  device_hash text,
  device_label text,
  location_label text,
  created_at timestamptz not null default now()
);

create index if not exists idx_livrets_formateurs_status on public.livrets_formateurs (status);
create index if not exists idx_livrets_formateurs_last_seen on public.livrets_formateurs (last_seen_at desc nulls last);
create index if not exists idx_livrets_events_formateur_created on public.livrets_events (formateur_id, created_at desc);
create index if not exists idx_livrets_events_created on public.livrets_events (created_at desc);
create index if not exists idx_livrets_events_device on public.livrets_events (formateur_id, device_hash, created_at desc);

-- RGPD & sécurité : aucune lecture ni écriture publique/anon via PostgREST
alter table public.livrets_formateurs enable row level security;
alter table public.livrets_events enable row level security;
revoke all on public.livrets_formateurs from anon, authenticated;
revoke all on public.livrets_events from anon, authenticated;
