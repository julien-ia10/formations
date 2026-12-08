import Link from 'next/link';
import { notFound } from 'next/navigation';
import { numeroModule, produit, videoDe } from '@/lib/catalogue';
import { formation, nettoyerHtml } from '@/lib/contenu';
import { lienVideo } from '@/lib/video';
import { EnTete } from '../../../tuile';
import { enregistrerLecon } from '../../actions';
import { Editeur } from './editeur';

export const metadata = { title: 'Modifier la leçon' };

const echapper = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default async function EditeurLecon({ params, searchParams }: { params: Promise<{ produit: string; lecon: string }>; searchParams: Promise<Record<string, string>> }) {
  const { produit: slug, lecon: ls } = await params;
  const sp = await searchParams;
  const base = produit(slug);
  if (!base) notFound();
  const p = await formation(base);
  const mi = p.modules.findIndex((m) => m.lecons.some((l) => l.slug === ls));
  if (mi < 0) notFound();
  const l = p.modules[mi].lecons.find((x) => x.slug === ls)!;
  const video = videoDe(slug, l);
  const [id, hash] = (video ?? '').split(':');
  const lienVimeo = video ? `https://vimeo.com/${id}${hash ? `/${hash}` : ''}` : '';
  const initial = l.contenu
    ? nettoyerHtml(l.contenu)
    : (l.texte ?? '').split(/\n\s*\n/).filter(Boolean).map((t) => `<p>${echapper(t)}</p>`).join('');

  return (
    <>
      <EnTete titre={l.titre} sous={`${p.nom} · module ${mi + 1}`}>
        <Link className="btn secondaire petit" href={`/espace/${slug}/${ls}`} target="_blank">Voir la leçon ↗</Link>
      </EnTete>
      <p className="muted petit-texte"><Link href={`/admin/formations/${slug}`}>← Retour au programme</Link></p>
      {sp.erreur && <p className="code-ko" role="alert">{sp.erreur}</p>}
      {sp.ok && <p className="code-ok" role="status">Enregistré. C’est déjà en ligne pour tes élèves.</p>}
      {sp.nouvelle && <p className="code-ok" role="status">Leçon créée. Ajoute sa vidéo et son texte, puis enregistre.</p>}

      <form action={enregistrerLecon} className="admin-bloc formulaire-admin edition-lecon">
        <input type="hidden" name="produit" value={slug} />
        <input type="hidden" name="lecon" value={ls} />
        <div className="ligne-2">
          <label>Titre de la leçon
            <input name="titre" defaultValue={l.titre} required />
          </label>
          <label>Durée (optionnel)
            <input name="duree" defaultValue={l.duree ?? ''} placeholder="12 min" />
          </label>
        </div>
        <label>Module
          <select name="module" defaultValue={mi}>
            {p.modules.map((m, i) => <option key={i} value={i}>{numeroModule(p.modules, i)} · {m.titre}</option>)}
          </select>
        </label>
        <label>Vidéo Vimeo
          <input name="video" defaultValue={lienVimeo} placeholder="Colle le lien Vimeo de la vidéo" />
          <small className="muted">Le lien de la page Vimeo de la vidéo, par exemple vimeo.com/123456789/abc123. Laisse vide si pas encore de vidéo.</small>
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input type="checkbox" name="sansVideo" defaultChecked={!!l.sansVideo} style={{ width: 'auto' }} />
          Leçon terminée sans vidéo (retire la croix rouge « à tourner »)
        </label>
        {video && (
          <div className="apercu-video">
            <iframe src={lienVideo(video)} title="Aperçu de la vidéo" allow="fullscreen; picture-in-picture" />
          </div>
        )}
        <div>
          <span className="titre-champ">Texte sous la vidéo</span>
          <small className="muted aide-editeur">Ressources, liens, résumé… Astuce : tape « ## » pour un titre, « - » pour une liste.</small>
          <Editeur nom="contenu" initial={initial} />
        </div>
        <button className="btn">Enregistrer la leçon</button>
      </form>
    </>
  );
}
