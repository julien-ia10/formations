import { NextResponse, type NextRequest } from 'next/server';
import { verifierLien } from '@/lib/lien-acces';
import { aUnMdp, jetonConnexion } from '@/lib/acces';
import { supabaseServeur } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

// Lien du mail de bienvenue : connecte directement l'acheteur.
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const email = (q.get('e') || '').toLowerCase();
  let suite = q.get('suite') || '/espace';
  if (!suite.startsWith('/') || suite.startsWith('//')) suite = '/espace';
  const etat = verifierLien(email, q.get('x') || '', q.get('s') || '');
  const versConnexion = (motif: string) =>
    NextResponse.redirect(new URL(`/connexion?email=${encodeURIComponent(email)}&erreur=${motif}`, req.url), 303);
  if (etat !== 'ok') return versConnexion(etat === 'expire' ? 'expire' : 'lien');
  try {
    const { tokenHash } = await jetonConnexion(email);
    const sb = await supabaseServeur();
    const { data, error } = await sb.auth.verifyOtp({ type: 'email', token_hash: tokenHash });
    if (error) throw error;
    // Pas encore de mot de passe : on le crée d'abord, puis on arrive sur la formation.
    if (!aUnMdp(data.user)) return NextResponse.redirect(new URL(`/compte?nouveau=1&suite=${encodeURIComponent(suite)}`, req.url), 303);
    return NextResponse.redirect(new URL(suite, req.url), 303);
  } catch (e) {
    console.error('Lien d’accès', e);
    return versConnexion('lien');
  }
}
