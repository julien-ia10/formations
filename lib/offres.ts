import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { APERCU } from '@/lib/apercu';
import { PRODUITS, produit as trouverProduit } from '@/lib/catalogue';
import { infosVente, prixDuJour } from '@/lib/reglages';
import { MINIMUM_STRIPE } from '@/lib/coupons';

// Upsell = une autre formation du catalogue, proposée à prix réduit sur la commande d'un produit.
export type Upsell = {
  id: string;
  produit: string;
  upsell: string;
  type: 'pourcent' | 'euros';
  valeur: number; // pourcent : 0-90 ; euros : centimes
  phrase: string | null;
  actif: boolean;
  ordre: number;
  cree_le: string;
};

// Ce qu'affiche la page de commande.
export type OffreCalculee = {
  id: string;
  slug: string;
  nom: string;
  texte: string;
  prix: number;
  prixNormal: number;
  badge?: string;
  image?: string;
};

export const MAX_UPSELLS = 5;

// Aperçu local : une formation d'exemple pour voir le rendu.
const EXEMPLE = { slug: 'exemple-formation', nom: 'Ta prochaine formation', accroche: 'Ici, une autre de tes formations, proposée à prix réduit.', prix: 9700, image: '/claude-360/claude-logo.png' };
const DEMO: Upsell[] = [
  { id: '00000000-0000-4000-8000-000000000001', produit: 'claude-360', upsell: EXEMPLE.slug, type: 'pourcent', valeur: 50, phrase: null, actif: true, ordre: 0, cree_le: new Date().toISOString() },
];

export function libelleReduction(u: Pick<Upsell, 'type' | 'valeur'>) {
  if (!u.valeur) return undefined;
  return u.type === 'pourcent' ? `-${u.valeur} %` : `-${(u.valeur / 100).toLocaleString('fr-FR')} €`;
}

export function prixReduit(normal: number, u: Pick<Upsell, 'type' | 'valeur'>) {
  const remise = u.type === 'pourcent' ? Math.round((normal * Math.min(u.valeur, 90)) / 100) : u.valeur;
  return Math.max(MINIMUM_STRIPE, normal - remise);
}

export async function upsellsDe(produit?: string): Promise<Upsell[]> {
  if (APERCU) return DEMO.filter((u) => !produit || u.produit === produit);
  let q = supabaseAdmin().from('upsells').select('*').order('ordre').order('cree_le');
  if (produit) q = q.eq('produit', produit);
  const { data, error } = await q;
  if (error) {
    console.error('Upsells', error);
    return [];
  }
  return (data ?? []) as Upsell[];
}

// Upsells actifs d'un produit, avec leur prix du jour réduit.
export async function offresDe(produit: string): Promise<OffreCalculee[]> {
  const liste = (await upsellsDe(produit)).filter((u) => u.actif).slice(0, MAX_UPSELLS);
  const offres: OffreCalculee[] = [];
  for (const u of liste) {
    const p = APERCU && u.upsell === EXEMPLE.slug ? null : trouverProduit(u.upsell);
    if (p) {
      const infos = await infosVente(p);
      if (!infos.enVente) continue;
      const normal = prixDuJour(infos);
      offres.push({ id: u.id, slug: p.slug, nom: p.nom, texte: u.phrase || p.accroche, prix: prixReduit(normal, u), prixNormal: normal, badge: libelleReduction(u), image: p.image });
    } else if (APERCU && u.upsell === EXEMPLE.slug) {
      offres.push({ id: u.id, slug: EXEMPLE.slug, nom: EXEMPLE.nom, texte: EXEMPLE.accroche, prix: prixReduit(EXEMPLE.prix, u), prixNormal: EXEMPLE.prix, badge: libelleReduction(u), image: EXEMPLE.image });
    }
  }
  return offres;
}

// Formations qu'on peut proposer en upsell d'un produit (toutes les autres).
export function candidats(produit: string): { slug: string; nom: string }[] {
  const liste = PRODUITS.filter((p) => p.slug !== produit).map((p) => ({ slug: p.slug, nom: p.nom }));
  if (APERCU) liste.push({ slug: EXEMPLE.slug, nom: EXEMPLE.nom }, { slug: 'autre-exemple', nom: 'Une autre formation (exemple)' });
  return liste;
}

export const nomUpsell = (slug: string) => trouverProduit(slug)?.nom ?? (APERCU && slug === EXEMPLE.slug ? EXEMPLE.nom : slug);
