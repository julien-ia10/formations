import { lireListe, LISTES } from '@/lib/liste-attente';
import { dateHeure, depuis } from '@/lib/admin/donnees';
import { EnTete, Tuile } from '../tuile';

export const metadata = { title: 'Liste d’attente' };

export default async function ListeAttente({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const slug = LISTES[sp.l] ? sp.l : 'chatgpt-360';
  const liste = LISTES[slug];
  const { inscrits, erreur } = await lireListe(slug);
  const avecDate = inscrits.filter((i) => i.date).map((i) => ({ ...i, cree_le: i.date }));
  return (
    <>
      <EnTete titre={`Liste d’attente ${liste.nom}`} sous={`Les inscrits de la page julienmassey.com/${slug}. Ils sont aussi dans la liste Brevo « ${liste.listeBrevo} », prête pour le mail d’ouverture.`}>
        <a className="btn secondaire petit" href={`/admin/liste-attente/export?l=${slug}`}>Exporter (CSV)</a>
        <a className="btn secondaire petit" href={`/${slug}/`} target="_blank" rel="noopener">Voir la page</a>
      </EnTete>
      <div className="tuiles">
        <Tuile titre="Inscrits" valeur={inscrits.length.toLocaleString('fr-FR')} />
        <Tuile titre="Dernières 24 h" valeur={depuis(avecDate, 1).length.toLocaleString('fr-FR')} />
        <Tuile titre="7 derniers jours" valeur={depuis(avecDate, 7).length.toLocaleString('fr-FR')} />
      </div>
      <section className="admin-bloc">
        {erreur && <p className="code-ko">{erreur}</p>}
        {inscrits.length === 0 ? (
          <p className="muted">Personne pour l’instant. Partage la page dans ta vidéo !</p>
        ) : (
          <div className="tableau-defile">
            <table className="tableau">
              <thead><tr><th>Prénom</th><th>E-mail</th><th>Inscrit le</th></tr></thead>
              <tbody>
                {inscrits.slice(0, 1000).map((i) => (
                  <tr key={i.email}>
                    <td>{i.prenom || <span className="muted">—</span>}</td>
                    <td><strong>{i.email}</strong></td>
                    <td className="nowrap">{i.date ? dateHeure(i.date) : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {inscrits.length > 1000 && <p className="muted petit-texte">{inscrits.length} inscrits : les 1 000 plus récents sont affichés, tout est dans l’export.</p>}
      </section>
    </>
  );
}
