import { NextResponse, type NextRequest } from 'next/server';
import { inscrireListe, LISTES } from '@/lib/liste-attente';

export const dynamic = 'force-dynamic';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Inscription à une liste d'attente depuis une page statique (ex. /chatgpt-360/).
export async function POST(req: NextRequest) {
  let corps: Record<string, unknown> = {};
  try {
    corps = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Requête invalide.' }, { status: 400 });
  }
  // Champ piège invisible : rempli = robot. On répond « ok » sans rien enregistrer.
  if (String(corps.site || '').trim()) return NextResponse.json({ ok: true });

  const liste = String(corps.liste || '');
  const prenom = String(corps.prenom || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  const email = String(corps.email || '').trim().toLowerCase().slice(0, 200);
  if (!LISTES[liste]) return NextResponse.json({ ok: false, message: 'Liste inconnue.' }, { status: 400 });
  if (!prenom) return NextResponse.json({ ok: false, message: 'Indique ton prénom.' }, { status: 400 });
  if (!EMAIL.test(email)) return NextResponse.json({ ok: false, message: 'Vérifie ton adresse e-mail.' }, { status: 400 });

  try {
    await inscrireListe(liste, prenom, email);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, message: 'Oups, réessaie dans une minute.' }, { status: 500 });
  }
}
