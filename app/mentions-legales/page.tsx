import { PageLegale } from '@/app/page-legale';
import { SOCIETE } from '@/lib/societe';

export const metadata = { title: 'Mentions légales' };

export default function Mentions() {
  return (
    <PageLegale titre="Mentions légales" maj="3 décembre 2026">
      <h2>Éditeur</h2>
      <p>
        {SOCIETE.nom}
        {SOCIETE.adresse ? <><br />{SOCIETE.adresse}</> : null}
        <br />
        Marque : {SOCIETE.marque}
        <br />
        Contact : {SOCIETE.email}
      </p>
      <h2>Hébergement</h2>
      <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
      <h2>Marques</h2>
      <p>Claude est une marque d’Anthropic. Les formations sont indépendantes et non affiliées à Anthropic.</p>
    </PageLegale>
  );
}
