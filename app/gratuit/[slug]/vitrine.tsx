import { questionDe, type Ressource, type Vitrine } from '@/lib/ressources';
import { Formulaire } from './formulaire';
import { Scenes } from './scenes';
import { VideoBoucle } from './video-boucle';

// Page de capture sombre, aux couleurs de Claude : le formulaire d'abord, puis le contenu du kit en images.
export function PageVitrine({ r, v }: { r: Ressource; v: Vitrine }) {
  return (
    <main className="nuit vitrine">
      <section className="vitrine-haut">
        <div>
          <img className="vitrine-logo" src={v.logo} alt="Claude" width={64} height={64} />
          <h1>{r.titre} <span>{r.titreSurligne}</span></h1>
          <p className="vitrine-accroche">{r.accroche}</p>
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

      <section className="vitrine-bloc">
        <h2>{v.scenesTitre}</h2>
        <p>{v.scenesTexte}</p>
        <Scenes scenes={v.scenes} />
      </section>

      <section className="vitrine-bloc">
        <h2>{v.stylesTitre}</h2>
        <p>{v.stylesTexte}</p>
        <ul className="vitrine-styles">
          {v.styles.map((s) => (
            <li key={s.nom}>
              <VideoBoucle src={s.video} affiche={s.affiche} titre={s.nom} />
              <h3>{s.nom}</h3>
              <p>{s.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      {v.guide && (
        <section className="vitrine-bloc vitrine-guide">
          <div>
            <h2>{v.guide.titre}</h2>
            <p>{v.guide.texte}</p>
            <ul>{v.guide.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <figure>
            <img src={v.guide.image} alt={v.guide.alt} width={1110} height={434} loading="lazy" />
            <figcaption>{v.guide.legende}</figcaption>
          </figure>
        </section>
      )}

      <section className="vitrine-bloc">
        <h2>{v.plusTitre}</h2>
        <dl className="vitrine-plus">
          {v.plus.map((p) => <div key={p.nom}><dt>{p.nom}</dt><dd>{p.texte}</dd></div>)}
        </dl>
        <a className="btn" href="#recevoir">{r.bouton ?? 'Recevoir la ressource'}</a>
      </section>

      <p className="vitrine-mention">{v.mention}</p>
    </main>
  );
}
