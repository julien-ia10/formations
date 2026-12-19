import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { envoyerMailAcces } from '@/lib/acces';

// Outil temporaire : vérifier les accès d'un e-mail et renvoyer le mail d'accès. À retirer après usage.
function autorise(req: Request) {
  const s = process.env.OUTIL_SECRET || '';
  const v = req.headers.get('x-outil') || '';
  return s.length >= 24 && v.length === s.length && timingSafeEqual(Buffer.from(s), Buffer.from(v));
}

export async function POST(req: Request) {
  if (!autorise(req)) return NextResponse.json({ erreur: 'non' }, { status: 404 });
  const b = await req.json();
  const email = String(b.email || '').trim().toLowerCase();
  const { data, error } = await supabaseAdmin().from('achats').select('*').ilike('email', email);
  if (error) return NextResponse.json({ erreur: error.message }, { status: 500 });
  const lignes = (data || []).map((a) => ({ produit: a.produit, statut: a.statut, cree_le: a.cree_le, email: a.email, nom: a.nom ?? null, user: Boolean(a.user_id) }));
  const actifs = [...new Set(lignes.filter((l) => l.statut === 'actif').map((l) => l.produit))].sort((x) => (x === 'claude-360' ? -1 : 1));
  let envoye = false;
  if (b.renvoyer && actifs.length) {
    await envoyerMailAcces(lignes[0].email, actifs, lignes.find((l) => l.nom)?.nom);
    envoye = true;
  }
  return NextResponse.json({ lignes, actifs, envoye });
}
