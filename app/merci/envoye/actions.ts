'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { envoyerMailAcces } from '@/lib/acces';
import { commande } from './commande';

// « Renvoyer l'e-mail » : au plus un envoi par minute et par navigateur, et seulement pour une commande de moins de 7 jours.
export async function renvoyer(form: FormData) {
  const session = String(form.get('session') || '');
  const base = `/merci/envoye?session=${encodeURIComponent(session)}`;
  const c = await commande(session);
  if (!c || Date.now() - new Date(c.creeLe).getTime() > 7 * 24 * 3600 * 1000) redirect(`${base}&renvoi=ko`);
  const jar = await cookies();
  if (jar.get('renvoi')) redirect(`${base}&renvoi=attends`);
  try {
    await envoyerMailAcces(c.email, c.produits, c.nom);
  } catch (e) {
    console.error('Renvoi du mail', e);
    redirect(`${base}&renvoi=ko`);
  }
  jar.set('renvoi', '1', { maxAge: 60, httpOnly: true, sameSite: 'lax', path: '/merci' });
  redirect(`${base}&renvoi=ok`);
}
