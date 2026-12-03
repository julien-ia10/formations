import { NextResponse, type NextRequest } from 'next/server';
import { enregistrerAchat, jetonConnexion } from '@/lib/acces';
import { supabaseServeur } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

// Retour de Stripe : on enregistre l'achat et on connecte l'acheteur directement.
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('session_id') || '';
  if (!id.startsWith('cs_')) return NextResponse.redirect(new URL('/connexion', req.url), 303);
  try {
    const achat = await enregistrerAchat(id);
    if (!achat) return NextResponse.redirect(new URL('/connexion?attente=1', req.url), 303);
    const recent = Date.now() / 1000 - achat.creeLe < 2 * 3600;
    if (!recent) return NextResponse.redirect(new URL(`/connexion?email=${encodeURIComponent(achat.email)}`, req.url), 303);
    const { tokenHash } = await jetonConnexion(achat.email);
    const sb = await supabaseServeur();
    const { error } = await sb.auth.verifyOtp({ type: 'email', token_hash: tokenHash });
    if (error) throw error;
    return NextResponse.redirect(new URL(`/espace/${achat.produit}?bienvenue=1`, req.url), 303);
  } catch (e) {
    console.error('Page merci', e);
    return NextResponse.redirect(new URL('/connexion?attente=1', req.url), 303);
  }
}
