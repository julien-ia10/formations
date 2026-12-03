import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { APERCU, APERCU_FAITES } from '@/lib/apercu';

export async function leconsFaites(userId: string, produit: string) {
  if (APERCU) return new Set(APERCU_FAITES);
  const { data } = await supabaseAdmin().from('progression').select('lecon').eq('user_id', userId).eq('produit', produit);
  return new Set((data ?? []).map((x) => x.lecon as string));
}
