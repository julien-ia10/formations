import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { APERCU } from '@/lib/apercu';

// Historique de visionnage : ouvertures de leçon et part de la vidéo regardée.
export async function noterVue(userId: string, produit: string, lecon: string, pourcent: number, ouverture: boolean) {
  if (APERCU) return;
  const { error } = await supabaseAdmin().rpc('noter_vue', { u: userId, p: produit, l: lecon, pc: Math.round(pourcent), ouverture });
  if (error) console.error('Vue', error);
}

export type Vue = { produit: string; lecon: string; premiere_vue: string; derniere_vue: string; ouvertures: number; pourcent: number };
export type Validation = { produit: string; lecon: string; fait_le: string };

export async function historique(userId: string): Promise<{ vues: Vue[]; validations: Validation[] }> {
  if (APERCU) {
    const il = (h: number) => new Date(Date.now() - h * 3600e3).toISOString();
    return {
      vues: [
        { produit: 'claude-360', lecon: 'telecharger-application', premiere_vue: il(50), derniere_vue: il(50), ouvertures: 1, pourcent: 100 },
        { produit: 'claude-360', lecon: 'choisir-abonnement', premiere_vue: il(49), derniere_vue: il(26), ouvertures: 2, pourcent: 100 },
        { produit: 'claude-360', lecon: 'chat-ou-code', premiere_vue: il(25), derniere_vue: il(25), ouvertures: 1, pourcent: 92 },
        { produit: 'claude-360', lecon: 'parametrages', premiere_vue: il(3), derniere_vue: il(3), ouvertures: 1, pourcent: 38 },
      ],
      validations: [
        { produit: 'claude-360', lecon: 'telecharger-application', fait_le: il(50) },
        { produit: 'claude-360', lecon: 'choisir-abonnement', fait_le: il(26) },
        { produit: 'claude-360', lecon: 'chat-ou-code', fait_le: il(25) },
      ],
    };
  }
  const db = supabaseAdmin();
  const [v, p] = await Promise.all([
    db.from('vues').select('produit, lecon, premiere_vue, derniere_vue, ouvertures, pourcent').eq('user_id', userId),
    db.from('progression').select('produit, lecon, fait_le').eq('user_id', userId),
  ]);
  return { vues: (v.data ?? []) as Vue[], validations: (p.data ?? []) as Validation[] };
}
