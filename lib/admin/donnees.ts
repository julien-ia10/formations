import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { APERCU } from '@/lib/apercu';
import type { Coupon } from '@/lib/coupons';

export type Vente = {
  id: string;
  email: string;
  nom: string | null;
  pays: string | null;
  produit: string;
  statut: 'actif' | 'rembourse';
  montant: number;
  remise: number;
  coupon: string | null;
  stripe_session: string | null;
  stripe_paiement: string | null;
  facture: string | null;
  cree_le: string;
};
export type Contact = { email: string; prenom: string | null; source: string; produit: string | null; cree_le: string };
export type Reglage = { slug: string; prix: number | null; prix_barre: number | null; fin_lancement: string | null; en_vente: boolean };

// ---------- Données d'aperçu (local uniquement, jamais en ligne) ----------
function hasard(graine: number) {
  let s = graine;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}
const PRENOMS = ['lea', 'thomas', 'sarah', 'karim', 'julie', 'antoine', 'ines', 'maxime', 'camille', 'yanis', 'clara', 'hugo', 'nora', 'lucas', 'emma', 'samir'];
const DOMAINES = ['gmail.com', 'outlook.fr', 'hotmail.com', 'icloud.com', 'yahoo.fr', 'orange.fr'];
function apercu() {
  const r = hasard(42);
  const maintenant = Date.now();
  const contacts: Contact[] = [];
  const ventes: Vente[] = [];
  for (let i = 0; i < 520; i++) {
    const jours = Math.floor(Math.pow(r(), 1.15) * 60);
    const date = new Date(maintenant - jours * 86400000 - r() * 86400000).toISOString();
    const p = PRENOMS[Math.floor(r() * PRENOMS.length)];
    const email = `${p}.${Math.floor(r() * 900 + 100)}@${DOMAINES[Math.floor(r() * DOMAINES.length)]}`;
    contacts.push({ email, prenom: p[0].toUpperCase() + p.slice(1), source: 'commande', produit: 'claude-360', cree_le: date });
    if (r() < 0.31) {
      const coupon = r() < 0.15 ? 'NEWSLETTER20' : null;
      const montant = coupon ? 11760 : 14700;
      contacts[i].source = 'achat';
      ventes.push({
        id: `a${i}`, email, nom: contacts[i].prenom, pays: r() < 0.8 ? 'FR' : r() < 0.5 ? 'BE' : 'CH', produit: 'claude-360',
        statut: r() < 0.03 ? 'rembourse' : 'actif', montant, remise: coupon ? 2940 : 0, coupon,
        stripe_session: `cs_apercu_${i}`, stripe_paiement: `pi_apercu_${i}`, facture: null, cree_le: date,
      });
    }
  }
  contacts.sort((a, b) => b.cree_le.localeCompare(a.cree_le));
  ventes.sort((a, b) => b.cree_le.localeCompare(a.cree_le));
  const coupons: Coupon[] = [
    { code: 'NEWSLETTER20', produit: 'claude-360', type: 'pourcent', valeur: 20, limite: 100, utilises: ventes.filter((v) => v.coupon).length, expire_le: new Date(maintenant + 9 * 86400000).toISOString(), actif: true, cree_le: new Date(maintenant - 20 * 86400000).toISOString() },
    { code: 'SKOOL30', produit: null, type: 'euros', valeur: 3000, limite: null, utilises: 0, expire_le: null, actif: true, cree_le: new Date(maintenant - 2 * 86400000).toISOString() },
    { code: 'BLACKFRIDAY', produit: 'claude-360', type: 'pourcent', valeur: 40, limite: 50, utilises: 50, expire_le: new Date(maintenant - 5 * 86400000).toISOString(), actif: true, cree_le: new Date(maintenant - 12 * 86400000).toISOString() },
  ];
  return { contacts, ventes, coupons };
}
let cache: ReturnType<typeof apercu> | null = null;
const demo = () => (cache ??= apercu());

// ---------- Lecture ----------
async function toutLire<T>(table: string, colonnes = '*', ordre = 'cree_le'): Promise<T[]> {
  const sb = supabaseAdmin();
  const lignes: T[] = [];
  for (let de = 0; ; de += 1000) {
    const { data, error } = await sb.from(table).select(colonnes).order(ordre, { ascending: false }).range(de, de + 999);
    if (error) throw error;
    lignes.push(...((data ?? []) as T[]));
    if (!data || data.length < 1000) break;
  }
  return lignes;
}

export async function lireVentes(): Promise<Vente[]> {
  if (APERCU) return demo().ventes;
  // Accès offerts depuis l'admin (session « offert_… ») : ce ne sont pas des ventes.
  return (await toutLire<Vente>('achats')).filter((v) => !v.stripe_session?.startsWith('offert_'));
}
export async function lireContacts(): Promise<Contact[]> {
  if (APERCU) return demo().contacts;
  return toutLire<Contact>('contacts');
}
export async function lireCoupons(): Promise<Coupon[]> {
  if (APERCU) return demo().coupons;
  return toutLire<Coupon>('coupons');
}
export async function lireReglages(): Promise<Reglage[]> {
  if (APERCU) return [];
  const { data } = await supabaseAdmin().from('produits_reglages').select('*');
  return (data ?? []) as Reglage[];
}

// ---------- Calculs ----------
export const JOUR = 86400000;
export function euros(c: number, decimales = false) {
  return (c / 100).toLocaleString('fr-FR', {
    minimumFractionDigits: decimales && c % 100 ? 2 : 0,
    maximumFractionDigits: decimales ? 2 : 0,
  }) + ' €';
}
export function dateCourte(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'Europe/Paris' });
}
export function dateHeure(iso: string) {
  return new Date(iso).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' });
}
export const encaisse = (v: Vente[]) => v.filter((x) => x.statut === 'actif').reduce((t, x) => t + (x.montant || 0), 0);
export function depuis<T extends { cree_le: string }>(l: T[], jours: number) {
  const limite = Date.now() - jours * JOUR;
  return l.filter((x) => new Date(x.cree_le).getTime() >= limite);
}
export function entre<T extends { cree_le: string }>(l: T[], deJours: number, aJours: number) {
  const a = Date.now() - deJours * JOUR, b = Date.now() - aJours * JOUR;
  return l.filter((x) => { const t = new Date(x.cree_le).getTime(); return t >= a && t < b; });
}
// Une valeur par jour (heure de Paris), du plus ancien au plus récent.
export function parJour<T extends { cree_le: string }>(l: T[], jours: number, valeur: (x: T) => number) {
  const cle = (d: Date) => d.toLocaleDateString('fr-CA', { timeZone: 'Europe/Paris' });
  const points: { jour: string; valeur: number }[] = [];
  const index = new Map<string, number>();
  for (let i = jours - 1; i >= 0; i--) {
    const k = cle(new Date(Date.now() - i * JOUR));
    index.set(k, points.length);
    points.push({ jour: k, valeur: 0 });
  }
  for (const x of l) {
    const i = index.get(cle(new Date(x.cree_le)));
    if (i !== undefined) points[i].valeur += valeur(x);
  }
  return points;
}
export function variation(actuel: number, avant: number) {
  if (!avant) return null;
  return Math.round(((actuel - avant) / avant) * 100);
}
