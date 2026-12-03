import 'server-only';
import { notFound, redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { APERCU } from '@/lib/apercu';

// Adresses autorisées dans l'admin : variable ADMIN_EMAILS (séparées par des virgules), jamais dans le dépôt.
export function estAdmin(email?: string | null) {
  if (APERCU) return true;
  if (!email) return false;
  const liste = (process.env.ADMIN_EMAILS || '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
  return liste.includes(email.toLowerCase());
}

export async function exigerAdmin() {
  const user = await utilisateurConnecte();
  if (!user) redirect('/connexion?suite=/admin');
  if (!estAdmin(user.email)) notFound();
  return user;
}
