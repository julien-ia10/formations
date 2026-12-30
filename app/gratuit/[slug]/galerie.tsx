import { questionDe, type Galerie, type Ressource } from '@/lib/ressources';
import { Formulaire } from './formulaire';

// Page de capture d'une galerie : la promesse et le formulaire, un mur d'images qui défile, puis les chapitres.
export function PageGalerie({ r, g }: { r: Ressource; g: Galerie }) {
  const projets = g.chapitres.flatMap((c) => c.projets);
  // Un projet sur trois par rangée : chaque rangée mélange les chapitres.
  const rangees = [0, 1, 2].map((n) => projets.filter((_, i) => i % 3 === n));
  return (
    <main className="galerie-page">
      <div className="capture" id="recevoir">
        <div className="capture-texte">
          <p className="signature">
            <img src="/claude-360/julien.jpg" alt="" width={40} height={40} />
            Offert par Julien Massey
          </p>
          <h1>{r.titre} <span className="surligne">{r.titreSurligne}</span></h1>
          <p className="capture-accroche">{r.accroche}</p>
          <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className="carte capture-carte">
          <Formulaire slug={r.slug} question={questionDe(r)} bouton={r.bouton ?? 'Recevoir la ressource'} />
        </div>
      </div>
      <div className="mur" aria-hidden="true">
        {rangees.map((rangee, n) => (
          <div className="mur-rangee" key={n}>
            {[0, 1].map((copie) => (
              <div className="mur-suite" key={copie}>
                {rangee.map((p) => <img key={p.id} src={p.image} alt="" width={960} height={540} loading="lazy" />)}
              </div>
            ))}
          </div>
        ))}
      </div>
      <section className="galerie-chapitres">
        <h2>Ce que tu vas découvrir</h2>
        <ol>
          {g.chapitres.map((c) => (
            <li key={c.id}>
              <h3>{c.titre}</h3>
              <p>{c.texte}</p>
              <p className="galerie-noms">{c.projets.slice(0, 3).map((p) => p.nom).join(', ')} et {c.projets.length - 3} autre{c.projets.length > 4 ? 's' : ''}</p>
            </li>
          ))}
        </ol>
        <a className="btn" href="#recevoir">{r.bouton ?? 'Recevoir la ressource'}</a>
        <p className="galerie-mention">{g.mention}</p>
      </section>
    </main>
  );
}
