import { PRODUITS } from '@/lib/catalogue';
import { candidats, libelleReduction, MAX_UPSELLS, nomUpsell, offresDe, upsellsDe } from '@/lib/offres';
import { euros } from '@/lib/admin/donnees';
import { EnTete } from '../tuile';
import { ajouterUpsell, basculerUpsell, supprimerUpsell } from '../actions';

export const metadata = { title: 'Upsells' };

export default async function Upsells({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const tous = await upsellsDe();

  return (
    <>
      <EnTete titre="Upsells" sous="Propose tes autres formations à prix réduit, en une case à cocher sur la page de commande." />
      {sp.erreur && <p className="code-ko" role="alert">{sp.erreur}</p>}
      {sp.ok && <p className="code-ok" role="status">Upsell ajouté. Il apparaît déjà sur la page de commande.</p>}
      {await Promise.all(
        PRODUITS.map(async (p) => {
          const siens = tous.filter((u) => u.produit === p.slug);
          const prix = new Map((await offresDe(p.slug)).map((o) => [o.id, o]));
          const dispo = candidats(p.slug).filter((c) => !siens.some((u) => u.upsell === c.slug));
          return (
            <section key={p.slug} className="admin-bloc">
              <h2>Sur la commande de {p.nom}</h2>
              {siens.length === 0 ? (
                <p className="muted">Aucun upsell pour l’instant.</p>
              ) : (
                <ul className="liste-upsells">
                  {siens.map((u) => {
                    const o = prix.get(u.id);
                    return (
                      <li key={u.id}>
                        <div>
                          <strong>{nomUpsell(u.upsell)}</strong>
                          <small className="muted">
                            {libelleReduction(u) ?? 'Sans réduction'}
                            {o && <> · {euros(o.prix, true)} au lieu de {euros(o.prixNormal, true)}</>}
                            {u.phrase && <> · « {u.phrase} »</>}
                          </small>
                        </div>
                        <span className={`pastille ${u.actif ? 'client' : 'alerte'}`}>{u.actif ? 'en ligne' : 'masqué'}</span>
                        <div className="coupon-actions">
                          <form action={basculerUpsell}>
                            <input type="hidden" name="id" value={u.id} />
                            <input type="hidden" name="actif" value={u.actif ? '0' : '1'} />
                            <button className="lien">{u.actif ? 'Masquer' : 'Remettre'}</button>
                          </form>
                          <form action={supprimerUpsell}>
                            <input type="hidden" name="id" value={u.id} />
                            <button className="lien danger">Supprimer</button>
                          </form>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {siens.length >= MAX_UPSELLS ? (
                <p className="muted">5 upsells maximum : supprimes-en un pour en ajouter un autre.</p>
              ) : dispo.length === 0 ? (
                <p className="muted encadre">
                  Tu n’as pas encore d’autre formation à proposer. Dès que tu en ajoutes une, tu pourras la choisir ici (jusqu’à 5).
                </p>
              ) : (
                <form action={ajouterUpsell} className="formulaire-admin ajout-upsell">
                  <input type="hidden" name="produit" value={p.slug} />
                  <label>Formation proposée
                    <select name="upsell" required>
                      {dispo.map((c) => <option key={c.slug} value={c.slug}>{c.nom}</option>)}
                    </select>
                  </label>
                  <fieldset>
                    <legend>Réduction</legend>
                    <div className="ligne-champs">
                      <input name="valeur" inputMode="decimal" placeholder="50" defaultValue="" aria-label="Réduction" />
                      <div className="choix">
                        <label><input type="radio" name="type" value="pourcent" defaultChecked /> %</label>
                        <label><input type="radio" name="type" value="euros" /> €</label>
                      </div>
                    </div>
                  </fieldset>
                  <label>Phrase d’accroche (optionnel)
                    <input name="phrase" maxLength={200} placeholder="Ajoute-la maintenant, tu ne la reverras plus à ce prix." />
                  </label>
                  <button className="btn">Ajouter l’upsell</button>
                </form>
              )}
            </section>
          );
        }),
      )}
    </>
  );
}
