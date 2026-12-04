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

-- ===== v2 : admin, audience, coupons, réglages produits =====

-- Plusieurs produits par paiement (offres complémentaires) : unicité par (session, produit).
alter table public.achats drop constraint if exists achats_stripe_session_key;
create unique index if not exists achats_session_produit on public.achats(stripe_session, produit);
alter table public.achats add column if not exists nom text;
alter table public.achats add column if not exists pays text;
alter table public.achats add column if not exists coupon text;
alter table public.achats add column if not exists remise integer not null default 0;
alter table public.achats add column if not exists facture text;
create index if not exists achats_date on public.achats(cree_le);

-- Audience : toute personne qui a laissé son e-mail (commande commencée, achat, import).
create table if not exists public.contacts (
  email text primary key,
  prenom text,
  source text not null default 'commande',
  produit text,
  cree_le timestamptz not null default now(),
  vu_le timestamptz not null default now()
);
create index if not exists contacts_date on public.contacts(cree_le);

-- Coupons.
create table if not exists public.coupons (
  code text primary key,
  produit text,                -- null = tous les produits
  type text not null check (type in ('pourcent', 'euros')),
  valeur integer not null check (valeur > 0), -- pourcent : 1-100 ; euros : en centimes
  limite integer,              -- null = illimité
  utilises integer not null default 0,
  expire_le timestamptz,       -- null = n'expire pas
  actif boolean not null default true,
  cree_le timestamptz not null default now()
);

create or replace function public.utiliser_coupon(c text) returns void
language sql security definer set search_path = public as $$
  update public.coupons set utilises = utilises + 1 where code = upper(c);
$$;
revoke all on function public.utiliser_coupon(text) from public, anon, authenticated;

-- Réglages modifiables depuis l'admin (prix, mise en vente). Sans ligne : valeurs du catalogue.
create table if not exists public.produits_reglages (
  slug text primary key,
  prix integer,
  prix_barre integer,
  fin_lancement timestamptz,
  en_vente boolean not null default true,
  modifie_le timestamptz not null default now()
);

alter table public.contacts enable row level security;
alter table public.coupons enable row level security;
alter table public.produits_reglages enable row level security;
-- Aucune politique : seul le serveur (clé secrète) lit et écrit ces tables.

-- ===== v3 : upsells (offres complémentaires cochables sur la page de commande) =====
create table if not exists public.offres (
  id uuid primary key default gen_random_uuid(),
  produit text not null,        -- page de commande où l'offre apparaît (ex. claude-360)
  nom text not null,
  texte text not null default '',
  prix integer not null check (prix >= 50),   -- en centimes
  prix_barre integer,           -- prix normal affiché barré (optionnel)
  badge text,                   -- ex. « -50 % »
  image text,                   -- adresse d'une image (optionnel)
  donne_acces text,             -- formation débloquée (slug) ; vide = livraison par lien
  lien text,                    -- lien de livraison envoyé dans le mail de bienvenue (optionnel)
  actif boolean not null default true,
  ordre integer not null default 0,
  cree_le timestamptz not null default now()
);
alter table public.offres enable row level security;
-- Aucune politique : seul le serveur lit et écrit.
