'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { commander, verifierCode, type Verif } from './actions';

export type OffreAffichee = { id: string; nom: string; texte: string; prix: number; prixNormal?: number; badge?: string; image?: string };

const euros = (c: number) =>
  (c / 100).toLocaleString('fr-FR', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';

export function Formulaire(props: {
  slug: string;
  nom: string;
  image?: string;
  prix: number;
  prixBarre?: number;
  offres: OffreAffichee[];
  codeInitial: string;
}) {
  const [choisies, setChoisies] = useState<string[]>([]);
  // Le code promo n'a pas de champ : il arrive par le lien (…?code=XXX) et s'applique tout seul.
  const [verif, setVerif] = useState<Verif | null>(null);
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const remise = verif?.ok ? verif.remise : 0;
  const total = useMemo(
    () => props.prix - remise + props.offres.filter((o) => choisies.includes(o.id)).reduce((t, o) => t + o.prix, 0),
    [props.prix, props.offres, choisies, remise],
  );

  useEffect(() => {
    if (props.codeInitial) verifierCode(props.slug, props.codeInitial).then(setVerif);
  }, [props.slug, props.codeInitial]);

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setErreur('');
    if (verif?.ok) form.set('code', verif.code);
    else form.delete('code');
    setChargement(true);
    const debut = Date.now();
    const r = await commander(props.slug, form);
    if ('erreur' in r) {
      setChargement(false);
      setErreur(r.erreur);
      return;
    }
    // L'animation reste au moins 1,2 s : on voit qu'il se passe quelque chose.
    await new Promise((ok) => setTimeout(ok, Math.max(0, 1200 - (Date.now() - debut))));
    window.location.href = r.url;
  }

  return (
    <>
      <form onSubmit={envoyer} className="commande-carte" aria-hidden={chargement}>
        <h1>Passer commande</h1>

        <div className="ligne-produit">
          {props.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={props.image} alt="" width={56} height={56} />
          )}
          <strong>{props.nom}</strong>
          <span className="prix">
            {props.prixBarre && <s>{euros(props.prixBarre)}</s>}
            {euros(props.prix)}
          </span>
        </div>
        {props.offres
          .filter((o) => choisies.includes(o.id))
          .map((o) => (
            <div key={o.id} className="ligne-produit secondaire">
              <span>+ {o.nom}</span>
              <span className="prix">{euros(o.prix)}</span>
            </div>
          ))}
        {verif && !verif.ok && <p className="code-ko">Code {props.codeInitial} : {verif.message}</p>}
        {remise > 0 && verif?.ok && (
          <div className="ligne-produit secondaire remise">
            <span>Code {verif.code} ({verif.libelle})</span>
            <span className="prix">−{euros(remise)}</span>
          </div>
        )}
        <div className="total">
          <span>Total</span>
          <strong>{euros(total)}</strong>
        </div>

        <label htmlFor="email">Ton adresse e-mail</label>
        <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder="toi@exemple.com" />
        <p className="aide">Ton accès arrive sur cette adresse. Déjà client ? Mets la même.</p>

        {props.offres.length > 0 && (
          <>
            <p className="surtitre">Offre valable seulement maintenant</p>
            {props.offres.map((o) => {
              const coche = choisies.includes(o.id);
              return (
                <label key={o.id} className={`offre${coche ? ' cochee' : ''}`}>
                  <input
                    type="checkbox"
                    name="offres"
                    value={o.id}
                    checked={coche}
                    onChange={(e) =>
                      setChoisies((c) => (e.target.checked ? [...c, o.id] : c.filter((x) => x !== o.id)))
                    }
                  />
                  {o.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={o.image} alt="" width={64} height={64} />
                  )}
                  <span>
                    {o.badge && <em className="badge">{o.badge}</em>}
                    <strong>{o.nom}</strong>
                    <small>{o.texte}</small>
                    <span className="prix">
                      {o.prixNormal && o.prixNormal > o.prix && <s>{euros(o.prixNormal)}</s>}
                      {euros(o.prix)}
                    </span>
                  </span>
                </label>
              );
            })}
          </>
        )}

        <label className="accord">
          <input type="checkbox" name="accord" value="oui" required />
          <span>
            J’accepte les <Link href="/cgv" target="_blank">conditions de vente</Link> et je demande l’accès immédiat à la
            formation. Je reconnais perdre mon droit de rétractation de 14 jours (la garantie de remboursement reste valable).
          </span>
        </label>

        {erreur && <p className="code-ko" role="alert">{erreur}</p>}

        <button className="btn payer" disabled={chargement}>
          Continuer vers le paiement
        </button>
      </form>

      {chargement && (
        <div className="chargement" role="status" aria-live="polite">
          <div className="commande-carte">
            <p className="titre">Chargement de la page de paiement</p>
            <div className="piste"><span /></div>
          </div>
        </div>
      )}
    </>
  );
}
