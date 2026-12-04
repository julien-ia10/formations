'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { aAcces } from '@/lib/acces';
import { produit, toutesLesLecons } from '@/lib/catalogue';
import { formation } from '@/lib/contenu';
import { APERCU, APERCU_FAITES } from '@/lib/apercu';

// Coche « Valider » : marque (ou démarque) la leçon, sans changer de page.
export async function basculerFait(form: FormData) {
  const slug = String(form.get('produit'));
  const lecon = String(form.get('lecon'));
  const fait = form.get('fait') === '1';
  const user = await utilisateurConnecte();
  const base = produit(slug);
  if (!user || !base || !(await aAcces(user.id, slug, user.email))) redirect('/connexion');
  const lecons = toutesLesLecons(await formation(base));
  if (!lecons.some((l) => l.slug === lecon)) return;
  if (APERCU) {
    const k = APERCU_FAITES.indexOf(lecon);
    if (fait && k < 0) APERCU_FAITES.push(lecon);
    if (!fait && k >= 0) APERCU_FAITES.splice(k, 1);
  } else if (fait) {
    await supabaseAdmin().from('progression').upsert({ user_id: user.id, produit: slug, lecon });
  } else {
    await supabaseAdmin().from('progression').delete().match({ user_id: user.id, produit: slug, lecon });
  }
  revalidatePath(`/espace/${slug}`, 'layout');
}
