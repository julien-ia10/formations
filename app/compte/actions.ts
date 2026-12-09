'use server';
import { redirect } from 'next/navigation';
import { supabaseServeur } from '@/lib/supabase/server';

const sure = (s: string) => (s.startsWith('/') && !s.startsWith('//') ? s : '');

export async function choisirMdp(form: FormData) {
  const mdp = String(form.get('mdp') || '');
  const mdp2 = String(form.get('mdp2') || '');
  const suite = sure(String(form.get('suite') || ''));
  const nouveau = form.get('nouveau') ? '&nouveau=1' : '';
  const retour = (e: string) => `/compte?erreur=${e}${nouveau}${suite ? `&suite=${encodeURIComponent(suite)}` : ''}`;
  if (mdp.length < 8) redirect(retour('court'));
  if (mdp !== mdp2) redirect(retour('different'));
  const sb = await supabaseServeur();
  const { data } = await sb.auth.getUser();
  if (!data.user) redirect('/connexion?suite=/compte');
  const { error } = await sb.auth.updateUser({ password: mdp, data: { mdp: true } });
  // « Identique à l'ancien » : le mot de passe est déjà le bon, on considère que c'est fait.
  if (error && !/different from the old|same_password/i.test(`${error.message} ${error.code ?? ''}`)) {
    console.error('Mot de passe', error.code, error.message);
    const code = /weak|pwned|leaked/i.test(error.message) ? 'faible' : /reauth|recent/i.test(error.message) ? 'reconnexion' : 'echec';
    redirect(retour(code));
  }
  if (error) await sb.auth.updateUser({ data: { mdp: true } });
  redirect(suite || '/compte?ok=1');
}
