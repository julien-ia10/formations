import { redirect } from 'next/navigation';
import { ressource, RESSOURCES } from '@/lib/ressources';
import { parMot } from '@/lib/recherche-ressources';

// Raccourci : /ressources/jarvis ouvre la page de capture. Mot inconnu : retour à la recherche.
export default async function Raccourci({ params }: { params: Promise<{ mot: string }> }) {
  let { mot } = await params;
  try { mot = decodeURIComponent(mot); } catch {}
  const r = ressource(mot) ?? parMot(RESSOURCES, mot);
  redirect(r ? `/gratuit/${r.slug}` : `/ressources?mot=${encodeURIComponent(mot)}`);
}
