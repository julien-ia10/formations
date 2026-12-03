-- À exécuter une fois dans Supabase (SQL Editor).

create table if not exists public.achats (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null,
  produit text not null,
  statut text not null default 'actif' check (statut in ('actif', 'rembourse')),
  stripe_session text unique,
  stripe_paiement text,
  montant integer,
  devise text,
  cree_le timestamptz not null default now()
);
create index if not exists achats_user on public.achats(user_id);
create index if not exists achats_email on public.achats(lower(email));
create index if not exists achats_paiement on public.achats(stripe_paiement);

create table if not exists public.progression (
  user_id uuid not null references auth.users(id) on delete cascade,
  produit text not null,
  lecon text not null,
  fait_le timestamptz not null default now(),
  primary key (user_id, produit, lecon)
);

alter table public.achats enable row level security;
alter table public.progression enable row level security;

drop policy if exists "achats: lecture des siens" on public.achats;
create policy "achats: lecture des siens" on public.achats for select using (auth.uid() = user_id);

drop policy if exists "progression: les siens" on public.progression;
create policy "progression: les siens" on public.progression for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
