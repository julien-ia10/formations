import Link from 'next/link';
import { PRODUITS } from '@/lib/catalogue';
import { modulesDe } from '@/lib/contenu';
import { lireReglages, lireVentes, encaisse, euros } from '@/lib/admin/donnees';
import { prixDuJour } from '@/lib/reglages';
import { videoDe } from '@/lib/catalogue';
import { EnTete, Tuile } from '../tuile';
import { enregistrerProduit, offrirAcces } from '../actions';

export const metadata = { title: 'Produits' };

const pourChamp = (c?: number | null) => (c ? String(c / 100).replace('.', ',') : '');
function dateLocale(iso?: string | null) {
  if (!iso) return '';
  const d = new Date(new Date(iso).getTime() + 3600000); // heure de Paris (hiver)
  return d.toISOString().slice(0, 16);
}

export default async function Produits({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const [ventes, reglages, contenus] = await Promise.all([lireVentes(), lireReglages(), Promise.all(PRODUITS.map((p) => modulesDe(p)))]);

  return (
    <>
      <EnTete titre="Produits" sous="Tes formations, leurs chiffres et leur prix." />
      {sp.erreur && <p className="code-ko" role="alert">{sp.erreur}</p>}
      {sp.offert && <p className="code-ok" role="status">Accès offert à {sp.offert}. Le mail d’accès est parti. Ce n’est pas compté comme une vente.</p>}
      {sp.ok && <p className="code-ok" role="status">Enregistré. Le nouveau prix s’applique tout de suite à la page de commande.</p>}
      {PRODUITS.map((p, i) => {
        const r = reglages.find((x) => x.slug === p.slug);
        const infos = { prix: r?.prix ?? p.prix, prixBarre: r?.prix_barre ?? p.prixBarre, finLancement: r?.fin_lancement ?? p.finLancement, enVente: r?.en_vente ?? p.enVente ?? true };
        const siennes = ventes.filter((v) => v.produit === p.slug);
        const eleves = new Set(siennes.filter((v) => v.statut === 'actif').map((v) => v.email)).size;
        // Contenu édité dans l'admin (sinon catalogue du code).
        const lecons = contenus[i].flatMap((m) => m.lecons);
        const avecVideo = lecons.filter((l) => videoDe(p.slug, l)).length;
        return (
          <section key={p.slug} className="admin-bloc produit-admin">
            <div className="produit-tete">
              {p.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt="" width={64} height={64} />
              )}
              <div>
                <h2>{p.nom}</h2>
                <p className="muted">{p.accroche}</p>
              </div>
              <span className={`pastille ${infos.enVente ? 'client' : 'alerte'}`}>{infos.enVente ? 'En vente' : 'Hors vente'}</span>
            </div>
            <div className="tuiles">
              <Tuile titre="Prix aujourd’hui" valeur={euros(prixDuJour(infos), true)} detail={infos.prixBarre ? `puis ${euros(infos.prixBarre)}` : undefined} />
              <Tuile titre="Revenu total" valeur={euros(encaisse(siennes))} />
              <Tuile titre="Élèves" valeur={String(eleves)} />
              <Tuile titre="Leçons" valeur={String(lecons.length)} detail={`${avecVideo} avec vidéo`} />
            </div>
            <div className="liens-produit">
              {p.pageVente && <Link href={p.pageVente} target="_blank">Page de vente ↗</Link>}
              <Link href={`/commander/${p.slug}`} target="_blank">Page de commande ↗</Link>
              <Link href={`/espace/${p.slug}`} target="_blank">Espace membre ↗</Link>
            </div>
            <details className="reglages">
              <summary>Modifier le prix ou la mise en vente</summary>
              <form action={enregistrerProduit} className="formulaire-admin grille-champs">
                <input type="hidden" name="slug" value={p.slug} />
                <label>Prix de lancement (€)<input name="prix" inputMode="decimal" defaultValue={pourChamp(infos.prix)} required /></label>
                <label>Prix normal (€)<input name="prixBarre" inputMode="decimal" defaultValue={pourChamp(infos.prixBarre)} /></label>
                <label>Fin du lancement (heure de Paris)<input name="finLancement" type="datetime-local" defaultValue={dateLocale(infos.finLancement)} /></label>
                <label className="case"><input type="checkbox" name="enVente" defaultChecked={infos.enVente} /> En vente</label>
                <button className="btn">Enregistrer</button>
              </form>
              <p className="muted petit-texte">Le prix affiché sur la page de vente reste celui du texte de la page : pense à le changer aussi si tu changes le prix ici.</p>
            </details>
            <details className="reglages">
              <summary>Offrir cette formation</summary>
              <form action={offrirAcces} className="formulaire-admin grille-champs">
                <input type="hidden" name="produit" value={p.slug} />
                <label>E-mail de la personne<input name="email" type="email" required /></label>
                <button className="btn">Offrir l’accès</button>
              </form>
              <p className="muted petit-texte">La personne reçoit le mail d’accès habituel (avec les bonus). Ça n’apparaît pas dans les ventes.</p>
            </details>
          </section>
        );
      })}
    </>
  );
}
