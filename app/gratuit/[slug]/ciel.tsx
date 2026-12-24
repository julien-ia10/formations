import { questionDe, type Ciel, type Ressource } from '@/lib/ressources';
import { Formulaire } from './formulaire';
import { LecteurDemo } from './lecteur-demo';

// Petite page de capture bleu nuit : la promesse et le formulaire, puis la démo et trois captures de l'application.
export function PageCiel({ r, c }: { r: Ressource; c: Ciel }) {
  return (
    <main className="nuit ciel ciel-page" style={{ backgroundImage: `linear-gradient(rgba(6, 14, 42, .5), #060E2A), url(${c.fond})` }}>
      <div className="ciel-contenu">
        <section className="ciel-haut">
          <div>
            <img className="ciel-logo" src={c.logo} alt="Opensky" width={72} height={72} />
            <h1>{r.titre} <span>{r.titreSurligne}</span></h1>
            <p className="ciel-accroche">{r.accroche}</p>
            <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <p className="signature">
              <img src="/claude-360/julien.jpg" alt="" width={40} height={40} />
              Offert par Julien Massey
            </p>
          </div>
          <div className="carte capture-carte" id="recevoir">
            <Formulaire slug={r.slug} question={questionDe(r)} bouton={r.bouton ?? 'Recevoir la ressource'} />
          </div>
        </section>
        <section className="ciel-bloc">
          <h2>{c.demo.titre}</h2>
          <LecteurDemo demo={c.demo} />
        </section>
        {c.projet && (
          <section className="ciel-bloc">
            <h2>{c.projet.titre}</h2>
            <figure className="ciel-projet">
              <img src={c.projet.src} alt={c.projet.alt} width={c.projet.largeur} height={c.projet.hauteur} loading="lazy" />
              <figcaption>{c.projet.legende}</figcaption>
            </figure>
          </section>
        )}
        <section className="ciel-bloc">
          <h2>À quoi ça ressemble</h2>
          <ul className="ciel-images">
            {c.images.map((i) => (
              <li key={i.src}>
                <img src={i.src} alt={i.alt} width={i.largeur} height={i.hauteur} loading="lazy" />
                <p>{i.texte}</p>
              </li>
            ))}
          </ul>
          <a className="btn" href="#recevoir">{r.bouton ?? 'Recevoir la ressource'}</a>
        </section>
        <p className="ciel-mention">{c.mention}</p>
      </div>
    </main>
  );
}
