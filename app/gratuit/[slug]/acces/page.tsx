import { notFound, redirect } from 'next/navigation';
import { miniatureYoutube, ressource, TEXTES_GALERIE } from '@/lib/ressources';
import { cleValable } from '@/lib/lien-ressource';
import { nettoyerHtml, slugifier } from '@/lib/contenu';
import { FichesGalerie } from '../fiches';
import { LecteurDemo } from '../lecteur-demo';
import { TexteRiche } from '@/app/espace/[produit]/[lecon]/texte-riche';

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ cle?: string | string[] }> };

export async function generateMetadata({ params }: Props) {
  return { title: ressource((await params).slug)?.nom };
}

const LECTEURS = {
  loom: { lecteur: 'https://www.loom.com/embed/', page: 'https://www.loom.com/share/' },
  youtube: { lecteur: 'https://www.youtube-nocookie.com/embed/', page: 'https://youtu.be/' },
};

// Donne une ancre à chaque grand titre, pour le sommaire.
function avecSommaire(contenu: string) {
  const titres: { id: string; texte: string }[] = [];
  const html = contenu.replace(/<h2>([^<]*)<\/h2>/g, (_, texte: string) => {
    const id = slugifier(texte);
    titres.push({ id, texte });
    return `<h2 id="${id}">${texte}</h2>`;
  });
  return { html, titres };
}

// La ressource elle-même, ouverte depuis l'e-mail.
export default async function Acces({ params, searchParams }: Props) {
  const r = ressource((await params).slug);
  if (!r) notFound();
  if (!cleValable(r.slug, String((await searchParams).cle ?? ''))) redirect(`/gratuit/${r.slug}`);
  if (r.galerie) return <FichesGalerie nom={r.nom} galerie={r.galerie} textes={r.galerie.textes ?? TEXTES_GALERIE} />;
  const { html, titres } = avecSommaire(nettoyerHtml(r.contenu, { images: true }));
  return (
    <main className={r.vitrine ? 'ressource nuit' : r.ciel ? 'ressource nuit ciel' : 'ressource'}>
      <p className="signature">
        <img src="/claude-360/julien.jpg" alt="" width={40} height={40} />
        Julien Massey
      </p>
      <h1>{r.nom}</h1>
      {r.fichier && <a className="btn ressource-fichier" href={r.fichier.src} download>{r.fichier.texte}</a>}
      {r.pdf && <a className="ressource-pdf" href={r.pdf} download>Télécharger le guide en PDF</a>}
      {r.ciel && <LecteurDemo demo={r.ciel.demo} />}
      {r.videos?.map((v) => (
        <section key={v.id} className="ressource-video">
          <h2>{v.titre}</h2>
          <iframe src={LECTEURS[v.type].lecteur + v.id} title={v.titre} loading="lazy" allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
          <a href={LECTEURS[v.type].page + v.id}>{LECTEURS[v.type].page + v.id}</a>
          {v.note && <p>{v.note}</p>}
        </section>
      ))}
      {r.parcours && (
        <ol className="ressource-parcours">
          {r.parcours.map((v, i) => (
            <li key={v.id}>
              <span className="parcours-etape">{i + 1}. {v.etape} · {v.duree}</span>
              <h2>{v.titre}</h2>
              <a className="parcours-video" href={LECTEURS.youtube.page + v.id} target="_blank" rel="noopener" aria-label={`Regarder sur YouTube : ${v.titre}`}>
                <img src={miniatureYoutube(v.id)} alt="" width={1280} height={720} />
                <span className="parcours-lecture" aria-hidden="true" />
              </a>
              <p>{v.texte}</p>
            </li>
          ))}
        </ol>
      )}
      {titres.length > 3 && (
        <nav className="ressource-sommaire" aria-label="Sommaire">
          <strong>Le guide</strong>
          <ul>{titres.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.texte}</a></li>)}</ul>
        </nav>
      )}
      <TexteRiche html={html} />
    </main>
  );
}
