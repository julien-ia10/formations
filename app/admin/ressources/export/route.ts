import { NextResponse, type NextRequest } from 'next/server';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { estAdmin } from '@/lib/admin';
import { ressource } from '@/lib/ressources';
import { lireInscrits } from '@/lib/ressources-inscrits';

export const dynamic = 'force-dynamic';

const cellule = (v: string | null) => {
  let s = v ?? '';
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET(req: NextRequest) {
  const user = await utilisateurConnecte();
  if (!user || !estAdmin(user.email)) return new NextResponse('Non autorisé', { status: 403 });
  const r = ressource(req.nextUrl.searchParams.get('r') || '');
  const { inscrits, erreur } = await lireInscrits(r?.slug);
  if (erreur) return new NextResponse(erreur, { status: 503 });
  const lignes = [['prenom', 'email', 'profil', 'ressource', 'inscrit_le'], ...inscrits.map((i) => [i.prenom, i.email, i.reponse, i.ressource, i.cree_le])];
  return new NextResponse('\uFEFF' + lignes.map((l) => l.map(cellule).join(';')).join('\n'), {
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': `attachment; filename="ressources-${r?.slug ?? 'toutes'}-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
