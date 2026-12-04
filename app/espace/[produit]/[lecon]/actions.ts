'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { aAcces } from '@/lib/acces';
import { produit, toutesLesLecons } from '@/lib/catalogue';

export async function basculerFait(form: FormData) {
  const slug = String(form.get('produit'));
  const lecon = String(form.get('lecon'));
  const fait = form.get('fait') === '1';
  const user = await utilisateurConnecte();
  const p = produit(slug);
  if (!user || !p || !(await aAcces(user.id, slug, user.email))) redirect('/connexion');
  const lecons = toutesLesLecons(p);
  if (!lecons.some((l) => l.slug === lecon)) return;
  const admin = supabaseAdmin();
  if (fait) {
    await admin.from('progression').upsert({ user_id: user.id, produit: slug, lecon });
    const i = lecons.findIndex((l) => l.slug === lecon);
    revalidatePath(`/espace/${slug}`);
    if (lecons[i + 1]) redirect(`/espace/${slug}/${lecons[i + 1].slug}`);
  } else {
    await admin.from('progression').delete().match({ user_id: user.id, produit: slug, lecon });
  }
  revalidatePath(`/espace/${slug}/${lecon}`);
}
