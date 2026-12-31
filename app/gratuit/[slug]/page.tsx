import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { imageDe, miniatureYoutube, questionDe, ressource, RESSOURCES } from '@/lib/ressources';
import { parMot } from '@/lib/recherche-ressources';
import { PageVitrine } from './vitrine';
import { PageCiel } from './ciel';
import { PageGalerie } from './galerie';
import { Formulaire } from './formulaire';
import { VideoBoucle } from './video-boucle';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = ressource((await params).slug);
  if (!r) return {};
  return { title: r.nom, description: r.accroche, openGraph: { title: r.nom, description: r.accroche, images: imageDe(r) } };
}

// Page de capture d'une ressource gratuite (lien envoyé en message privé Instagram).
export default async function Capture({ params }: Props) {
  const { slug } = await params;
  const r = ressource(slug);
  if (!r) {
    // Adresse tapée avec le mot-clé de la vidéo : /gratuit/jarvis
    const trouvee = parMot(RESSOURCES, slug);
    if (trouvee) redirect(`/gratuit/${trouvee.slug}`);
    notFound();
  }
  if (r.vitrine) return <PageVitrine r={r} v={r.vitrine} />;
  if (r.galerie) return <PageGalerie r={r} g={r.galerie} />;
  if (r.ciel) return <PageCiel r={r} c={r.ciel} />;
  return (
    <main className="capture">
      <div className="capture-texte">
        <p className="signature">
          <img src="/claude-360/julien.jpg" alt="" width={40} height={40} />
          Julien Massey
        </p>
        <h1>{r.titre} <span className="surligne">{r.titreSurligne}</span></h1>
        <p className="capture-accroche">{r.accroche}</p>
        {r.mosaique && (
          <figure className="capture-mosaique">
            <div>{r.mosaique.images.map((i) => <img key={i.src} src={i.src} alt={i.alt} width={912} height={1200} />)}</div>
            <figcaption>{r.mosaique.legende}</figcaption>
          </figure>
        )}
        {r.miniature && !r.mosaique && (
          <figure className="capture-miniature">
            {r.miniature.video
              ? <VideoBoucle src={r.miniature.video} affiche={r.miniature.src} titre={r.nom} />
              : <img src={r.miniature.src} alt={r.miniature.alt} width={1280} height={720} />}
            {r.miniature.legende && <figcaption>{r.miniature.legende}</figcaption>}
          </figure>
        )}
        {r.pointsTitre && <h2>{r.pointsTitre}</h2>}
        {r.points.length > 0 && <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>}
        {r.parcours && (
          <ol className="capture-parcours">
            {r.parcours.map((v, i) => (
              <li key={v.id}>
                <img src={miniatureYoutube(v.id)} alt="" width={1280} height={720} />
                <div>
                  <span className="parcours-etape">{i + 1}. {v.etape} · {v.duree}</span>
                  <strong>{v.titre}</strong>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="carte capture-carte">
        <Formulaire slug={r.slug} question={questionDe(r)} bouton={r.bouton ?? 'Recevoir la ressource'} />
      </div>
    </main>
  );
}
