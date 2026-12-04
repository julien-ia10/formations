import { PRODUITS, produit } from '@/lib/catalogue';
import { toutesLesOffres } from '@/lib/offres';
import { lireVentes, euros } from '@/lib/admin/donnees';
import { siteUrl } from '@/lib/env';
import { EnTete } from '../tuile';
import { basculerOffre, creerOffre, supprimerOffre } from '../actions';

export const metadata = { title: 'Upsells' };

export default async function Upsells({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const [offres, ventes] = await Promise.all([toutesLesOffres(), lireVentes()]);
  const ventesDe = (slug: string) => ventes.filter((v) => v.produit === slug && v.statut === 'actif');

  return (
    <>
      <EnTete titre="Upsells" sous="Des offres en plus, à cocher sur la page de commande, juste avant le paiement." />
      <div className="deux-colonnes coupons">
        <section className="admin-bloc">
          <h2>Nouvel upsell</h2>
          {sp.erreur && <p className="code-ko" role="alert">{sp.erreur}</p>}
          {sp.cree && <p className="code-ok" role="status">Upsell créé. Il apparaît déjà sur la page de commande.</p>}
          <form action={creerOffre} className="formulaire-admin">
            <label>Affiché sur la commande de
              <select name="produit" defaultValue={PRODUITS[0].slug}>
                {PRODUITS.map((p) => <option key={p.slug} value={p.slug}>{p.nom}</option>)}
              </select>
            </label>
            <label>Nom
              <input name="nom" required maxLength={120} placeholder="Pack 50 prompts prêts à l’emploi" />
            </label>
            <label>Phrase de vente
              <textarea name="texte" rows={3} maxLength={400} placeholder="Mes 50 meilleurs prompts, classés par métier." />
            </label>
            <fieldset>
              <legend>Prix</legend>
              <div className="ligne-champs">
                <input name="prix" required inputMode="decimal" placeholder="27" aria-label="Prix en euros" />
                <input name="prixBarre" inputMode="decimal" placeholder="Prix barré (optionnel)" aria-label="Prix barré en euros" />
              </div>
            </fieldset>
            <label>Étiquette (optionnel)
              <input name="badge" maxLength={20} placeholder="-40 %" />
            </label>
            <fieldset>
              <legend>Ce que reçoit l’acheteur</legend>
              <label>Une formation
                <select name="donneAcces" defaultValue="">
                  <option value="">Aucune, je donne un lien</option>
                  {PRODUITS.map((p) => <option key={p.slug} value={p.slug}>{p.nom}</option>)}
                </select>
              </label>
              <label>Lien de livraison (dans le mail de bienvenue)
                <input name="lien" type="url" placeholder="https://…" />
              </label>
            </fieldset>
            <label>Image (optionnel, adresse https)
              <input name="image" type="url" placeholder="https://…/image.png" />
            </label>
            <button className="btn">Créer l’upsell</button>
          </form>
        </section>

        <section className="admin-bloc">
          <h2>Tes upsells</h2>
          {offres.length === 0 ? (
            <p className="muted">Aucun upsell pour l’instant.</p>
          ) : (
            <ul className="liste-coupons">
              {offres.map((o) => {
                const slug = o.donne_acces || `offre-${o.id}`;
                const v = o.donne_acces ? [] : ventesDe(slug);
                return (
                  <li key={o.id}>
                    <div className="coupon-haut">
                      <strong>{o.nom}</strong>
                      <span className={`pastille ${o.actif ? 'client' : 'alerte'}`}>{o.actif ? 'en ligne' : 'masqué'}</span>
                    </div>
                    <p>
                      <b>{euros(o.prix, true)}</b>
                      {o.prix_barre ? <s className="muted"> {euros(o.prix_barre, true)}</s> : null}
                      {' sur la commande de '}{produit(o.produit)?.nom ?? o.produit}
                    </p>
                    <p className="muted">
                      {o.donne_acces ? `Débloque ${produit(o.donne_acces)?.nom ?? o.donne_acces}` : 'Livré par lien'}
                      {!o.donne_acces && ` · ${v.length} vente${v.length > 1 ? 's' : ''}`}
                    </p>
                    <div className="coupon-actions">
                      <a className="lien" href={`${siteUrl()}/commander/${o.produit}`} target="_blank" rel="noreferrer">Voir sur la page</a>
                      <form action={basculerOffre}>
                        <input type="hidden" name="id" value={o.id} />
                        <input type="hidden" name="actif" value={o.actif ? '0' : '1'} />
                        <button className="lien">{o.actif ? 'Masquer' : 'Remettre en ligne'}</button>
                      </form>
                      <form action={supprimerOffre}>
                        <input type="hidden" name="id" value={o.id} />
                        <button className="lien danger">Supprimer</button>
                      </form>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
