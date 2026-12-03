import { lireCoupons, euros, dateCourte } from '@/lib/admin/donnees';
import { etatCoupon } from '@/lib/coupons';
import { PRODUITS, produit } from '@/lib/catalogue';
import { siteUrl } from '@/lib/env';
import { EnTete } from '../tuile';
import { basculerCoupon, creerCoupon, supprimerCoupon } from '../actions';
import { Copier } from '../copier';

export const metadata = { title: 'Coupons' };

export default async function Coupons({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const coupons = await lireCoupons();
  const dans30 = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);

  return (
    <>
      <EnTete titre="Coupons" sous="Crée un code, partage-le. Il s’applique sur la page de commande." />
      <div className="deux-colonnes coupons">
        <section className="admin-bloc">
          <h2>Nouveau coupon</h2>
          {sp.erreur && <p className="code-ko" role="alert">{sp.erreur}</p>}
          {sp.cree && <p className="code-ok" role="status">Coupon {sp.cree} créé.</p>}
          <form action={creerCoupon} className="formulaire-admin">
            <label>Nom du code
              <input name="code" required placeholder="NEWSLETTER20" pattern="[A-Za-z0-9_\-]{3,30}" autoCapitalize="characters" />
            </label>
            <label>Produit
              <select name="produit" defaultValue="">
                <option value="">Tous les produits</option>
                {PRODUITS.map((p) => <option key={p.slug} value={p.slug}>{p.nom}</option>)}
              </select>
            </label>
            <fieldset>
              <legend>Réduction</legend>
              <div className="ligne-champs">
                <input name="valeur" required inputMode="decimal" placeholder="20" aria-label="Valeur de la réduction" />
                <div className="choix">
                  <label><input type="radio" name="type" value="pourcent" defaultChecked /> %</label>
                  <label><input type="radio" name="type" value="euros" /> €</label>
                </div>
              </div>
            </fieldset>
            <fieldset>
              <legend>Nombre d’utilisations</legend>
              <div className="ligne-champs">
                <input name="limite" type="number" min={1} placeholder="100" aria-label="Limite d’utilisations" />
                <label className="case"><input type="checkbox" name="illimite" defaultChecked /> Pas de limite</label>
              </div>
            </fieldset>
            <fieldset>
              <legend>Expiration</legend>
              <div className="ligne-champs">
                <input name="expire" type="date" defaultValue={dans30} aria-label="Date d’expiration" />
                <label className="case"><input type="checkbox" name="sansFin" /> N’expire pas</label>
              </div>
              <small className="muted">Valable jusqu’à 23 h 59 (heure de Paris) ce jour-là.</small>
            </fieldset>
            <button className="btn">Créer le coupon</button>
          </form>
        </section>

        <section className="admin-bloc">
          <h2>Tes coupons</h2>
          {coupons.length === 0 ? (
            <p className="muted">Aucun coupon pour l’instant.</p>
          ) : (
            <ul className="liste-coupons">
              {coupons.map((c) => {
                const etat = etatCoupon(c);
                const lien = `${siteUrl()}/commander/${c.produit ?? 'claude-360'}?code=${c.code}`;
                return (
                  <li key={c.code}>
                    <div className="coupon-haut">
                      <strong className="coupon-code">{c.code}</strong>
                      <span className={`pastille ${etat === 'actif' ? 'client' : 'alerte'}`}>{etat}</span>
                    </div>
                    <p>
                      <b>{c.type === 'pourcent' ? `-${c.valeur} %` : `-${euros(c.valeur, true)}`}</b> sur {c.produit ? produit(c.produit)?.nom ?? c.produit : 'tous les produits'}
                    </p>
                    <p className="muted">
                      {c.utilises} utilisation{c.utilises > 1 ? 's' : ''}{c.limite !== null ? ` sur ${c.limite}` : ', sans limite'}
                      {' · '}
                      {c.expire_le ? `${new Date(c.expire_le) < new Date() ? 'a expiré le' : 'expire le'} ${dateCourte(c.expire_le)}` : 'n’expire pas'}
                    </p>
                    <div className="coupon-actions">
                      <Copier texte={lien} libelle="Copier le lien avec le code" />
                      <form action={basculerCoupon}>
                        <input type="hidden" name="code" value={c.code} />
                        <input type="hidden" name="actif" value={c.actif ? '0' : '1'} />
                        <button className="lien">{c.actif ? 'Désactiver' : 'Réactiver'}</button>
                      </form>
                      {c.utilises === 0 && (
                        <form action={supprimerCoupon}>
                          <input type="hidden" name="code" value={c.code} />
                          <button className="lien danger">Supprimer</button>
                        </form>
                      )}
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
