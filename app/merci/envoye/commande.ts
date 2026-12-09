import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';

// Retrouve la commande (Stripe « cs_… » ou gratuite « gratuit_… ») d'après son identifiant.
export async function commande(session: string) {
  if (!/^(cs_|gratuit_)[\w-]{8,}$/.test(session)) return null;
  const { data } = await supabaseAdmin()
    .from('achats')
    .select('email, produit, nom, cree_le')
    .eq('stripe_session', session)
    .order('cree_le', { ascending: true });
  if (!data || data.length === 0) return null;
  return { email: data[0].email as string, nom: data[0].nom as string | null, produits: data.map((d) => d.produit as string), creeLe: data[0].cree_le as string };
}
