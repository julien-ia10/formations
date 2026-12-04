import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { APERCU } from '@/lib/apercu';
import type { Produit } from '@/lib/catalogue';

export type InfosVente = { prix: number; prixBarre?: number; finLancement?: string; enVente: boolean };

// Prix et mise en vente : réglages de l'admin s'ils existent, sinon ceux du catalogue.
export async function infosVente(p: Produit): Promise<InfosVente> {
  const base: InfosVente = { prix: p.prix, prixBarre: p.prixBarre, finLancement: p.finLancement, enVente: p.enVente ?? true };
  if (APERCU) return base;
  try {
    const { data } = await supabaseAdmin().from('produits_reglages').select('*').eq('slug', p.slug).maybeSingle();
    if (!data) return base;
    return {
      prix: data.prix ?? base.prix,
      prixBarre: data.prix_barre ?? base.prixBarre,
      finLancement: data.fin_lancement ?? base.finLancement,
      enVente: data.en_vente,
    };
  } catch {
    return base;
  }
}

export function prixDuJour(i: InfosVente, maintenant = new Date()) {
  if (i.finLancement && i.prixBarre && maintenant >= new Date(i.finLancement)) return i.prixBarre;
  return i.prix;
}
