import { lireVentes, encaisse, depuis, entre, parJour, variation, euros, dateHeure } from '@/lib/admin/donnees';
import { produit } from '@/lib/catalogue';
import { Courbe } from '../courbe';
import { EnTete, Tuile } from '../tuile';
import { Periode, lirePeriode } from '../periode';

export const metadata = { title: 'Ventes' };

export default async function Ventes({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const jours = lirePeriode(sp.p);
  const toutes = await lireVentes();
  const v = depuis(toutes, jours), avant = entre(toutes, jours * 2, jours);
  const actives = v.filter((x) => x.statut === 'actif');
  const rembourses = v.filter((x) => x.statut === 'rembourse');
  const moyen = actives.length ? Math.round(encaisse(v) / actives.length) : 0;
  const points = parJour(toutes.filter((x) => x.statut === 'actif'), jours, (x) => x.montant);
  const affichees = v.slice(0, 300);

  return (
    <>
      <EnTete titre="Ventes" sous="Montants TTC encaissés, remboursements déduits.">
        <Periode actuelle={jours} base="/admin/ventes" />
        <a className="btn secondaire petit" href={`/admin/export?type=ventes&p=${jours}`}>Exporter (CSV)</a>
      </EnTete>
      <div className="tuiles">
        <Tuile titre="Revenu" valeur={euros(encaisse(v))} evolution={variation(encaisse(v), encaisse(avant))} />
        <Tuile titre="Ventes" valeur={String(actives.length)} evolution={variation(actives.length, avant.filter((x) => x.statut === 'actif').length)} />
        <Tuile titre="Panier moyen" valeur={euros(moyen, true)} />
        <Tuile titre="Remboursements" valeur={String(rembourses.length)} detail={rembourses.length ? euros(rembourses.reduce((t, x) => t + x.montant, 0)) : 'aucun'} />
      </div>
      <section className="admin-bloc">
        <div className="bloc-titre"><h2>Revenu par jour</h2></div>
        <Courbe titre={`Revenu par jour, ${jours} derniers jours`} format="euros" points={points} />
      </section>
      <section className="admin-bloc">
        <div className="bloc-titre">
          <h2>{v.length} vente{v.length > 1 ? 's' : ''}</h2>
          {v.length > affichees.length && <span className="muted">300 plus récentes affichées, tout est dans l’export</span>}
        </div>
        {v.length === 0 ? (
          <p className="muted">Aucune vente sur cette période.</p>
        ) : (
          <div className="tableau-defile">
            <table className="tableau">
              <thead>
                <tr><th>Date</th><th>Client</th><th>Produit</th><th>Code</th><th className="d">Montant</th><th>Statut</th><th></th></tr>
              </thead>
              <tbody>
                {affichees.map((x) => (
                  <tr key={x.id}>
                    <td className="nowrap">{dateHeure(x.cree_le)}</td>
                    <td><strong>{x.nom || '—'}</strong><small>{x.email}</small></td>
                    <td>{produit(x.produit)?.nom ?? (x.produit.startsWith('offre-') ? 'Upsell' : x.produit)}</td>
                    <td>{x.coupon ? <span className="pastille">{x.coupon}</span> : <span className="muted">—</span>}</td>
                    <td className="d nowrap">{euros(x.montant, true)}</td>
                    <td><span className={`pastille ${x.statut === 'actif' ? 'client' : 'alerte'}`}>{x.statut === 'actif' ? 'Payé' : 'Remboursé'}</span></td>
                    <td className="nowrap">
                      {x.stripe_paiement && !x.stripe_paiement.includes('apercu') && (
                        <a href={`https://dashboard.stripe.com/payments/${x.stripe_paiement}`} target="_blank" rel="noreferrer">Stripe ↗</a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="muted petit-texte">Pour rembourser : ouvre la vente dans Stripe et clique sur « Rembourser ». L’accès est coupé automatiquement.</p>
      </section>
    </>
  );
}
