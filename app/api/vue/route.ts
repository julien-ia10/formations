import { NextResponse } from 'next/server';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { aAcces } from '@/lib/acces';
import { noterVue } from '@/lib/vues';

// Le lecteur envoie ici la part de la vidéo regardée (par paliers de 10 %).
export async function POST(req: Request) {
  const user = await utilisateurConnecte();
  if (!user) return new NextResponse(null, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const produit = String(b.produit || '');
  const lecon = String(b.lecon || '');
  const pourcent = Math.max(0, Math.min(100, Number(b.pourcent) || 0));
  if (!produit || !lecon || !(await aAcces(user.id, produit, user.email))) return new NextResponse(null, { status: 403 });
  await noterVue(user.id, produit, lecon, pourcent, false);
  return new NextResponse(null, { status: 204 });
}
