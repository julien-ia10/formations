'use server';
import { redirect } from 'next/navigation';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { creerCompte, jetonConnexion, lienConnexion } from '@/lib/acces';
import { envoyerModele } from '@/lib/brevo';
import { estAdmin } from '@/lib/admin';

export async function demanderLien(form: FormData) {
  const email = String(form.get('email') || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect('/connexion?erreur=email');

  const { data } = await supabaseAdmin()
    .from('achats')
    .select('user_id')
    .eq('email', email)
    .eq('statut', 'actif')
    .limit(1);

  let suite = String(form.get('suite') || '/espace');
  if (!suite.startsWith('/') || suite.startsWith('//')) suite = '/espace';
  const admin = estAdmin(email);
  if (admin && suite === '/espace' && !(data && data.length > 0)) suite = '/admin';

  if ((data && data.length > 0) || admin) {
    try {
      if (admin) await creerCompte(email);
      const { tokenHash } = await jetonConnexion(email);
      await envoyerModele({
        a: email,
        modele: Number(process.env.BREVO_TEMPLATE_CONNEXION || 2),
        params: { lien: lienConnexion(tokenHash, suite) },
      });
    } catch (e) {
      console.error('Lien de connexion', e);
      redirect('/connexion?erreur=envoi');
    }
  }
  // Même réponse dans tous les cas : on ne révèle pas qui est client.
  redirect(`/connexion?envoye=${encodeURIComponent(email)}`);
}
