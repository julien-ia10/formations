'use server';
import { redirect } from 'next/navigation';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { aUnMdp, creerCompte, jetonConnexion, lienConnexion, mesProduits } from '@/lib/acces';
import { envoyerMail } from '@/lib/brevo';
import { mailConnexion } from '@/lib/mails';
import { estAdmin } from '@/lib/admin';
import { supabaseServeur } from '@/lib/supabase/server';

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
      const m = mailConnexion(lienConnexion(tokenHash, suite));
      await envoyerMail({ a: email, sujet: m.sujet, html: m.html, texte: m.texte });
    } catch (e) {
      console.error('Lien de connexion', e);
      redirect('/connexion?erreur=envoi');
    }
  }
  // Même réponse dans tous les cas : on ne révèle pas qui est client.
  redirect(`/connexion?envoye=${encodeURIComponent(email)}`);
}

// Connexion par mot de passe (le mot de passe se choisit dans « Mon compte »).
export async function seConnecterMdp(form: FormData) {
  const email = String(form.get('email') || '').trim().toLowerCase();
  const mdp = String(form.get('mdp') || '');
  let suite = String(form.get('suite') || '/espace');
  if (!suite.startsWith('/') || suite.startsWith('//')) suite = '/espace';
  const q = (e: string) => `/connexion?erreur=${e}&email=${encodeURIComponent(email)}${suite !== '/espace' ? `&suite=${encodeURIComponent(suite)}` : ''}`;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !mdp) redirect(q('mdp'));
  const sb = await supabaseServeur();
  const { data, error } = await sb.auth.signInWithPassword({ email, password: mdp });
  if (error) redirect(q('mdp'));
  if (!aUnMdp(data.user)) await sb.auth.updateUser({ data: { mdp: true } });
  if (estAdmin(email) && suite === '/espace') redirect('/admin');
  // Par défaut, on atterrit directement sur sa formation (la première achetée du catalogue).
  if (suite === '/espace') {
    const mes = await mesProduits(data.user.id, email);
    if (mes.length > 0) redirect(`/espace/${mes[0]}`);
  }
  redirect(suite);
}
