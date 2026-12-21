import Link from 'next/link';
import { lireContacts, lireVentes, encaisse, depuis, entre, parJour, variation, euros, dateHeure } from '@/lib/admin/donnees';
import { produit } from '@/lib/catalogue';
import { Courbe } from './courbe';
import { EnTete, Tuile } from './tuile';

export const metadata = { title: 'Vue d’ensemble' };

export default async function VueEnsemble() {
  const [ventes, contacts] = await Promise.all([lireVentes(), lireContacts()]);
  const v30 = depuis(ventes, 30), avant = entre(ventes, 60, 30);
  const c30 = depuis(contacts, 30), cAvant = entre(contacts, 60, 30);
  const actives30 = v30.filter((v) => v.statut === 'actif');
  const aujourdhui = parJour(ventes.filter((v) => v.statut === 'actif'), 1, (v) => v.montant)[0].valeur;
  const conversion = c30.length ? Math.round((actives30.length / c30.length) * 100) : 0;

  return (
    <>
      <EnTete titre="Vue d’ensemble" sous="Les 30 derniers jours, comparés aux 30 jours d’avant." />
      <div className="tuiles">
        <Tuile titre="Revenu" valeur={euros(encaisse(v30))} evolution={variation(encaisse(v30), encaisse(avant))} detail={`dont ${euros(aujourdhui)} aujourd’hui`} />
        <Tuile titre="Ventes" valeur={String(actives30.length)} evolution={variation(actives30.length, avant.filter((v) => v.statut === 'actif').length)} />
        <Tuile titre="Nouveaux contacts" valeur={String(c30.length)} evolution={variation(c30.length, cAvant.length)} />
        <Tuile titre="Conversion" valeur={`${conversion} %`} detail="des contacts ont acheté" />
      </div>

      <section className="admin-bloc">
        <div className="bloc-titre">
          <h2>Revenu par jour</h2>
          <Link href="/admin/ventes">Voir les ventes →</Link>
        </div>
        <Courbe titre="Revenu par jour, 30 derniers jours" format="euros" points={parJour(ventes.filter((v) => v.statut === 'actif'), 30, (v) => v.montant)} />
      </section>

      <div className="deux-colonnes">
        <section className="admin-bloc">
          <div className="bloc-titre">
            <h2>Dernières ventes</h2>
            <Link href="/admin/ventes">Tout voir →</Link>
          </div>
          {ventes.length === 0 ? (
            <p className="muted">Pas encore de vente. Elles apparaîtront ici en direct.</p>
          ) : (
            <ul className="liste-simple">
              {ventes.slice(0, 6).map((v) => (
                <li key={v.id}>
                  <span>
                    <strong>{v.nom || v.email.split('@')[0]}</strong>
                    <small>{produit(v.produit)?.nom ?? (v.produit.startsWith('offre-') ? 'Upsell' : v.produit)} · {dateHeure(v.cree_le)}</small>
                  </span>
                  <span className={v.statut === 'rembourse' ? 'barre-texte' : ''}>{euros(v.montant, true)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="admin-bloc">
          <div className="bloc-titre">
            <h2>Derniers contacts</h2>
            <Link href="/admin/audience">Tout voir →</Link>
          </div>
          {contacts.length === 0 ? (
            <p className="muted">Personne pour l’instant. Chaque e-mail saisi sur la page de commande arrive ici.</p>
          ) : (
            <ul className="liste-simple">
              {contacts.slice(0, 6).map((c) => (
                <li key={c.email}>
                  <span>
                    <strong>{c.email}</strong>
                    <small>{dateHeure(c.cree_le)}</small>
                  </span>
                  <span className={`pastille ${c.source === 'achat' ? 'client' : ''}`}>{c.source === 'achat' ? 'Client' : c.source === 'ressource' ? 'Ressource gratuite' : c.source === 'liste-attente' ? 'Liste d’attente' : 'Commande commencée'}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
