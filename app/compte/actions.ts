'use server';
import { redirect } from 'next/navigation';
import { supabaseServeur } from '@/lib/supabase/server';

export async function choisirMdp(form: FormData) {
  const mdp = String(form.get('mdp') || '');
  const mdp2 = String(form.get('mdp2') || '');
  if (mdp.length < 8) redirect('/compte?erreur=court');
  if (mdp !== mdp2) redirect('/compte?erreur=different');
  const sb = await supabaseServeur();
  const { data } = await sb.auth.getUser();
  if (!data.user) redirect('/connexion?suite=/compte');
  const { error } = await sb.auth.updateUser({ password: mdp });
  if (error) {
    console.error('Mot de passe', error.message);
    redirect(`/compte?erreur=${/weak|pwned|leaked/i.test(error.message) ? 'faible' : 'echec'}`);
  }
  redirect('/compte?ok=1');
}
