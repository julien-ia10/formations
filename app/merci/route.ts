import { NextResponse, type NextRequest } from 'next/server';
import { enregistrerAchat } from '@/lib/acces';

export const dynamic = 'force-dynamic';

// Retour de Stripe : on enregistre l'achat (le mail d'accès part tout seul),
// puis on envoie l'acheteur sur « Va voir ta boîte mail ».
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('session_id') || '';
  if (!id.startsWith('cs_')) return NextResponse.redirect(new URL('/connexion', req.url), 303);
  try {
    const achat = await enregistrerAchat(id);
    if (!achat) return NextResponse.redirect(new URL('/connexion?attente=1', req.url), 303);
    return NextResponse.redirect(new URL(`/merci/envoye?session=${encodeURIComponent(id)}`, req.url), 303);
  } catch (e) {
    console.error('Page merci', e);
    return NextResponse.redirect(new URL('/connexion?attente=1', req.url), 303);
  }
}
