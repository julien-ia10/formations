import Link from 'next/link';
import { RESSOURCES, ressource } from '@/lib/ressources';
import { lireInscrits } from '@/lib/ressources-inscrits';
import { lienRessource } from '@/lib/lien-ressource';
import { systemeBranche } from '@/lib/systeme';
import { siteUrl } from '@/lib/env';
import { dateHeure, depuis } from '@/lib/admin/donnees';
import { EnTete, Tuile } from '../tuile';
import { Copier } from '../copier';
import { rattraperSysteme } from './actions';

export const metadata = { title: 'Ressources gratuites' };
export const maxDuration = 60;

export default async function Ressources({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const choisie = ressource((await searchParams).r);
  const { inscrits: tous, erreur } = await lireInscrits();
  const inscrits = choisie ? tous.filter((i) => i.ressource === choisie.slug) : tous;
  const enAttente = tous.filter((i) => !i.systeme_le).length;
  const profils = new Map<string, number>();
  for (const i of inscrits) if (i.reponse) profils.set(i.reponse, (profils.get(i.reponse) ?? 0) + 1);
  const n = (x: number) => x.toLocaleString('fr-FR');

  return (
    <>
      <EnTete titre="Ressources gratuites" sous="Tes pages de capture pour Instagram, et les personnes qui s’y sont inscrites.">
        <a className="btn secondaire petit" href={`/admin/ressources/export${choisie ? `?r=${choisie.slug}` : ''}`}>Exporter (CSV)</a>
      </EnTete>
      {erreur && <p className="code-ko" role="alert">{erreur}</p>}

      <section className="admin-bloc">
        <h2>Tes pages</h2>
        <ul className="liste-ressources">
          {RESSOURCES.map((r) => {
            const siens = tous.filter((i) => i.ressource === r.slug);
            const page = `${siteUrl()}/gratuit/${r.slug}`;
            return (
              <li key={r.slug}>
                <div>
                  <strong>{r.nom}</strong>
                  <small className="muted">{page.replace('https://', '')}</small>
                </div>
                <span className="ressource-nb">{n(siens.length)} <small className="muted">inscrit{siens.length > 1 ? 's' : ''}, dont {n(depuis(siens, 7).length)} sur 7 jours</small></span>
                <div className="coupon-actions">
                  <Copier texte={page} libelle="Copier le lien Instagram" />
                  <a className="lien" href={page} target="_blank" rel="noopener">Page de capture ↗</a>
                  <a className="lien" href={lienRessource(r.slug)} target="_blank" rel="noopener">Ressource ↗</a>
                  <Link className="lien" href={`/admin/ressources?r=${r.slug}`}>Voir les inscrits</Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {!systemeBranche() ? (
        <p className="muted encadre">Systeme.io n’est pas encore branché. Les inscrits sont gardés ici, et tu pourras les envoyer dans ta newsletter ensuite.</p>
      ) : enAttente > 0 && (
        <form action={rattraperSysteme} className="encadre">
          {n(enAttente)} inscrit{enAttente > 1 ? 's' : ''} pas encore dans Systeme.io.{' '}
          <button className="lien">Envoyer maintenant</button>
        </form>
      )}

      <section className="admin-bloc">
        <div className="bloc-titre">
          <h2>{choisie ? `Inscrits : ${choisie.nom}` : 'Tous les inscrits'}</h2>
          {choisie && <Link href="/admin/ressources">Voir toutes les ressources</Link>}
        </div>
        <div className="tuiles">
          <Tuile titre="Inscrits" valeur={n(inscrits.length)} />
          <Tuile titre="Dernières 24 h" valeur={n(depuis(inscrits, 1).length)} />
          <Tuile titre="7 derniers jours" valeur={n(depuis(inscrits, 7).length)} />
        </div>
        {profils.size > 0 && (
          <p className="profils">
            {[...profils].sort((a, b) => b[1] - a[1]).map(([nom, nb]) => <span key={nom} className="pastille">{nom} : {n(nb)}</span>)}
          </p>
        )}
        {inscrits.length === 0 ? (
          <p className="muted">Personne pour l’instant. Envoie le lien en message privé !</p>
        ) : (
          <div className="tableau-defile">
            <table className="tableau">
              <thead><tr><th>Prénom</th><th>E-mail</th><th>Profil</th>{!choisie && <th>Ressource</th>}<th>Inscrit le</th><th>E-mail envoyé</th><th>Systeme.io</th></tr></thead>
              <tbody>
                {inscrits.slice(0, 500).map((i) => (
                  <tr key={`${i.ressource} ${i.email}`}>
                    <td>{i.prenom || '—'}</td>
                    <td><strong>{i.email}</strong></td>
                    <td className="nowrap">{i.reponse || '—'}</td>
                    {!choisie && <td>{ressource(i.ressource)?.nom ?? i.ressource}</td>}
                    <td className="nowrap">{dateHeure(i.cree_le)}</td>
                    <td><span className={`pastille ${i.envoye_le ? 'client' : 'alerte'}`}>{i.envoye_le ? 'oui' : 'non'}</span></td>
                    <td><span className={`pastille ${i.systeme_le ? 'client' : ''}`}>{i.systeme_le ? 'oui' : 'en attente'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {inscrits.length > 500 && <p className="muted petit-texte">Les 500 plus récents sont affichés, tout est dans l’export.</p>}
      </section>
    </>
  );
}
