import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Entete } from '@/app/entete';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { aAcces } from '@/lib/acces';
import { estAdmin } from '@/lib/admin';
import { aTourner, numeroModule, produit, toutesLesLecons, videoDe } from '@/lib/catalogue';
import { formation, nettoyerHtml } from '@/lib/contenu';
import { leconsFaites } from '@/lib/progression';
import { noterVue } from '@/lib/vues';
import { lienVideo } from '@/lib/video';
import { APERCU } from '@/lib/apercu';
import { basculerFait } from './actions';
import { Lecteur } from './lecteur';
import { TexteRiche } from './texte-riche';
import { fr } from '@/lib/typo';

export const dynamic = 'force-dynamic';

export default async function Lecon({ params }: { params: Promise<{ produit: string; lecon: string }> }) {
  const { produit: slug, lecon: ls } = await params;
  const base = produit(slug);
  if (!base) notFound();
  const user = await utilisateurConnecte();
  if (!user) redirect('/connexion');
  if (!(await aAcces(user.id, slug, user.email))) redirect('/espace');

  const p = await formation(base);
  const lecons = toutesLesLecons(p);
  const i = lecons.findIndex((l) => l.slug === ls);
  if (i < 0) notFound();
  const l = lecons[i];
  const video = videoDe(slug, l);
  const admin = estAdmin(user.email);

  const faites = await leconsFaites(user.id, slug);
  noterVue(user.id, slug, l.slug, 0, true);
  const fait = faites.has(l.slug);
  const nbFaites = lecons.filter((x) => faites.has(x.slug)).length;
  const prec = lecons[i - 1];
  const suiv = lecons[i + 1];

  return (
    <>
      <Entete connecte />
      <main className="page">
        <p className="muted fil" style={{ fontSize: 14, margin: '0 0 12px' }}>
          <Link href="/espace">Mes formations</Link> · <Link href={`/espace/${slug}`}>{p.nom}</Link> · {fr(l.module)}
          {admin && <Link className="modifier" href={`/admin/formations/${slug}/${l.slug}`}>✎ Modifier cette leçon</Link>}
        </p>
        <div className="cours">
          <div>
            <div className="lecteur">
              {APERCU ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/claude-360/video-apercu.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span className="lecture" aria-hidden>▶</span>
                </>
              ) : video ? (
                <Lecteur src={lienVideo(video)} titre={l.titre} produit={slug} lecon={l.slug} />
              ) : (
                <div className="vide">La vidéo de cette leçon arrive très bientôt.</div>
              )}
            </div>
            <h1 className="titre-lecon">{admin && aTourner(slug, l) && <span className="a-tourner" title="Vidéo à tourner (visible par toi seul)">❌</span>}{fr(l.titre)}</h1>
            <div className="actions">
              <form action={basculerFait}>
                <input type="hidden" name="produit" value={slug} />
                <input type="hidden" name="lecon" value={l.slug} />
                <input type="hidden" name="fait" value={fait ? '0' : '1'} />
                <button className={`valider${fait ? ' fait' : ''}`} aria-pressed={fait}>
                  <span className="case" aria-hidden>{fait ? '✓' : ''}</span>
                  {fait ? 'Leçon validée' : 'Valider la leçon'}
                </button>
              </form>
              <div className="nav-lecons">
                {prec && <Link className="btn secondaire" href={`/espace/${slug}/${prec.slug}`}>← Précédente</Link>}
                {suiv ? (
                  <Link className="btn" href={`/espace/${slug}/${suiv.slug}`}>Suivante →</Link>
                ) : (
                  <Link className="btn" href={`/espace/${slug}`}>Retour au sommaire</Link>
                )}
              </div>
            </div>
            {l.fichiers && l.fichiers.length > 0 && (
              <div className="fichiers" style={{ marginBottom: 16 }}>
                {l.fichiers.map((f) => (
                  <a key={f.url} href={f.url} target="_blank" rel="noreferrer">⬇ {f.nom}</a>
                ))}
              </div>
            )}
            {l.contenu ? (
              <TexteRiche html={nettoyerHtml(l.contenu)} />
            ) : (
              l.texte && (
                <div className="notes">
                  {l.texte.split(/\n\s*\n/).map((para, k) => <p key={k}>{para}</p>)}
                </div>
              )
            )}
          </div>
          <aside className="sommaire">
            <div className="progression-mini">
              <div className="barre"><span style={{ width: `${Math.round((nbFaites / lecons.length) * 100)}%` }} /></div>
              <small className="muted">{nbFaites} / {lecons.length} leçons validées</small>
            </div>
            {p.modules.map((m, mi) => (
              <div key={mi}>
                <h3><small>{numeroModule(p.modules, mi)}</small>{fr(m.titre)}</h3>
                {m.lecons.map((x) => (
                  <Link key={x.slug} href={`/espace/${slug}/${x.slug}`} className={x.slug === l.slug ? 'actif' : ''}>
                    <span className={`coche${faites.has(x.slug) ? ' fait' : ''}`}>{faites.has(x.slug) ? '✓' : ''}</span>
                    <span>{admin && aTourner(slug, x) && <span className="a-tourner" title="Vidéo à tourner (visible par toi seul)">❌</span>}{fr(x.titre)}</span>
                  </Link>
                ))}
              </div>
            ))}
          </aside>
        </div>
      </main>
    </>
  );
}
