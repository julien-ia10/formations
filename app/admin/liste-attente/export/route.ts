import { NextResponse, type NextRequest } from 'next/server';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { estAdmin } from '@/lib/admin';
import { lireListe, LISTES } from '@/lib/liste-attente';

export const dynamic = 'force-dynamic';

const cellule = (v: string | null | undefined) => {
  let s = v ?? '';
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET(req: NextRequest) {
  const user = await utilisateurConnecte();
  if (!user || !estAdmin(user.email)) return new NextResponse('Non autorisé', { status: 403 });
  const l = req.nextUrl.searchParams.get('l') || '';
  const slug = LISTES[l] ? l : 'chatgpt-360';
  const { inscrits } = await lireListe(slug);
  const contenu = '\uFEFF' + [['prenom', 'email', 'inscrit_le'], ...inscrits.map((i) => [i.prenom, i.email, i.date])].map((x) => x.map(cellule).join(';')).join('\n');
  return new NextResponse(contenu, {
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': `attachment; filename="liste-attente-${slug}-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
