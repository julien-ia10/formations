import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { APERCU } from '@/lib/apercu';

export type Coupon = {
  code: string;
  produit: string | null;
  type: 'pourcent' | 'euros';
  valeur: number;
  limite: number | null;
  utilises: number;
  expire_le: string | null;
  actif: boolean;
  cree_le?: string;
};

export const MINIMUM_STRIPE = 50; // 0,50 € : en dessous, Stripe refuse le paiement

export function normaliserCode(c: string) {
  return c.trim().toUpperCase().replace(/\s+/g, '');
}

export function remiseDe(c: Coupon, prix: number) {
  const r = c.type === 'pourcent' ? Math.round((prix * Math.min(c.valeur, 100)) / 100) : c.valeur;
  return Math.min(r, prix);
}

export function etatCoupon(c: Coupon, maintenant = new Date()) {
  if (!c.actif) return 'désactivé';
  if (c.expire_le && new Date(c.expire_le) < maintenant) return 'expiré';
  if (c.limite !== null && c.utilises >= c.limite) return 'épuisé';
  return 'actif';
}

export async function trouverCoupon(code: string, produit: string): Promise<{ ok: true; coupon: Coupon } | { ok: false; raison: string }> {
  const c = normaliserCode(code);
  if (!c) return { ok: false, raison: 'Entre un code.' };
  let coupon: Coupon | null = null;
  if (APERCU) {
    if (c === 'BIENVENUE') coupon = { code: c, produit: null, type: 'pourcent', valeur: 20, limite: null, utilises: 0, expire_le: null, actif: true };
  } else {
    const { data } = await supabaseAdmin().from('coupons').select('*').eq('code', c).maybeSingle();
    coupon = (data as Coupon) ?? null;
  }
  if (!coupon) return { ok: false, raison: 'Ce code n’existe pas.' };
  const etat = etatCoupon(coupon);
  if (etat === 'expiré') return { ok: false, raison: 'Ce code a expiré.' };
  if (etat !== 'actif') return { ok: false, raison: 'Ce code n’est plus valable.' };
  if (coupon.produit && coupon.produit !== produit) return { ok: false, raison: 'Ce code ne marche pas sur ce produit.' };
  return { ok: true, coupon };
}
