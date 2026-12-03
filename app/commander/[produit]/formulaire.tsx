'use client';
import { useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import { commander, verifierCode, type Verif } from './actions';

export type OffreAffichee = { produit: string; nom: string; texte: string; prix: number; prixNormal?: number; badge?: string; image?: string };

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
  const [codeOuvert, setCodeOuvert] = useState(!!props.codeInitial);
  const [code, setCode] = useState(props.codeInitial);
  const [verif, setVerif] = useState<Verif | null>(null);
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);
  const [enCours, demarrer] = useTransition();

  const remise = verif?.ok ? verif.remise : 0;
  const total = useMemo(
    () => props.prix - remise + props.offres.filter((o) => choisies.includes(o.produit)).reduce((t, o) => t + o.prix, 0),
    [props.prix, props.offres, choisies, remise],
  );

  function appliquer() {
    demarrer(async () => setVerif(await verifierCode(props.slug, code)));
  }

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
          .filter((o) => choisies.includes(o.produit))
          .map((o) => (
            <div key={o.produit} className="ligne-produit secondaire">
              <span>+ {o.nom}</span>
              <span className="prix">{euros(o.prix)}</span>
            </div>
          ))}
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
              const coche = choisies.includes(o.produit);
              return (
                <label key={o.produit} className={`offre${coche ? ' cochee' : ''}`}>
                  <input
                    type="checkbox"
                    name="offres"
                    value={o.produit}
                    checked={coche}
                    onChange={(e) =>
                      setChoisies((c) => (e.target.checked ? [...c, o.produit] : c.filter((x) => x !== o.produit)))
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

        {codeOuvert ? (
          <div className="code">
            <input
              name="code"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setVerif(null);
              }}
              placeholder="Code promo"
              autoCapitalize="characters"
              aria-label="Code promo"
            />
            <button type="button" className="btn secondaire" onClick={appliquer} disabled={!code.trim() || enCours}>
              {enCours ? '…' : 'Appliquer'}
            </button>
          </div>
        ) : (
          <button type="button" className="lien-code" onClick={() => setCodeOuvert(true)}>
            Tu as un code promo ?
          </button>
        )}
        {verif && (
          <p className={verif.ok ? 'code-ok' : 'code-ko'} role="status">
            {verif.ok ? `Code ${verif.code} appliqué : ${verif.libelle}` : verif.message}
          </p>
        )}

        <label className="cgv">
          <input type="checkbox" name="cgv" required />
          <span>
            J’accepte les <Link href="/cgv" target="_blank">conditions de vente</Link>. Je veux accéder tout de suite à la formation : la
            garantie de 14 jours s’applique comme décrit dans les conditions.
          </span>
        </label>

        {erreur && <p className="code-ko" role="alert">{erreur}</p>}

        <button className="btn payer" disabled={chargement}>
          Continuer vers le paiement
        </button>
        <ul className="confiance">
          <li>🔒 Paiement sécurisé par Stripe</li>
          <li>Carte, Apple Pay, Google Pay</li>
          <li>Accès immédiat</li>
          <li>Garantie 14 jours</li>
        </ul>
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
