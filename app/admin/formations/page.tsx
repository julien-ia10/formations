import Link from 'next/link';
import { PRODUITS, toutesLesLecons } from '@/lib/catalogue';
import { formation } from '@/lib/contenu';
import { EnTete } from '../tuile';

export const metadata = { title: 'Formations' };

export default async function Formations() {
  const liste = await Promise.all(PRODUITS.map((p) => formation(p)));
  return (
    <>
      <EnTete titre="Formations" sous="Modules, leçons, vidéos et textes de tes formations. Ce que tu changes ici est en ligne tout de suite." />
      <div className="grille-admin-formations">
        {liste.map((p) => {
          const lecons = toutesLesLecons(p);
          return (
            <Link key={p.slug} href={`/admin/formations/${p.slug}`} className="admin-bloc carte-lien">
              <h2>{p.nom}</h2>
              <p className="muted">{p.modules.length} modules · {lecons.length} leçons</p>
              <span className="lien-fort">Modifier le contenu →</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
