import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Entete } from '@/app/entete';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { aAcces } from '@/lib/acces';
import { produit, toutesLesLecons, videoDe } from '@/lib/catalogue';
import { leconsFaites } from '@/lib/progression';
import { lienVideo } from '@/lib/video';
import { APERCU } from '@/lib/apercu';
import { basculerFait } from './actions';
import { fr } from '@/lib/typo';

export const dynamic = 'force-dynamic';

export default async function Lecon({ params }: { params: Promise<{ produit: string; lecon: string }> }) {
  const { produit: slug, lecon: ls } = await params;
  const p = produit(slug);
  if (!p) notFound();
  const lecons = toutesLesLecons(p);
  const i = lecons.findIndex((l) => l.slug === ls);
  if (i < 0) notFound();
  const l = lecons[i];
  const video = videoDe(slug, l);

  const user = await utilisateurConnecte();
  if (!user) redirect('/connexion');
  if (!(await aAcces(user.id, slug, user.email))) redirect('/espace');

  const faites = await leconsFaites(user.id, slug);
  const fait = faites.has(l.slug);
  const prec = lecons[i - 1];
  const suiv = lecons[i + 1];

  return (
    <>
      <Entete connecte />
      <main className="page">
        <p className="muted" style={{ fontSize: 14, margin: '0 0 12px' }}>
          <Link href={`/espace/${slug}`}>{p.nom}</Link> · {l.module}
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
                <iframe
                  src={lienVideo(video)}
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                  allowFullScreen
                  title={l.titre}
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <div className="vide">La vidéo de cette leçon arrive très bientôt.</div>
              )}
            </div>
            <h1 className="titre-lecon">{fr(l.titre)}</h1>
            <div className="actions">
              <form action={basculerFait}>
                <input type="hidden" name="produit" value={slug} />
                <input type="hidden" name="lecon" value={l.slug} />
                <input type="hidden" name="fait" value={fait ? '0' : '1'} />
                <button className={fait ? 'btn secondaire' : 'btn'}>
                  {fait ? '✓ Terminée' : suiv ? 'Terminer et passer à la suite' : 'Marquer comme terminée'}
                </button>
              </form>
              <div className="nav-lecons">
                {prec && <Link className="btn secondaire" href={`/espace/${slug}/${prec.slug}`}>← Précédente</Link>}
                {suiv && <Link className="btn secondaire" href={`/espace/${slug}/${suiv.slug}`}>Suivante →</Link>}
              </div>
            </div>
            {l.fichiers && l.fichiers.length > 0 && (
              <div className="fichiers" style={{ marginBottom: 16 }}>
                {l.fichiers.map((f) => (
                  <a key={f.url} href={f.url} target="_blank" rel="noreferrer">⬇ {f.nom}</a>
                ))}
              </div>
            )}
            {l.texte && (
              <div className="notes">
                {l.texte.split(/\n\s*\n/).map((para, k) => <p key={k}>{para}</p>)}
              </div>
            )}
          </div>
          <aside className="sommaire">
            {p.modules.map((m, mi) => (
              <div key={m.titre}>
                <h3><small>{String(mi + 1).padStart(2, '0')}</small>{fr(m.titre)}</h3>
                {m.lecons.map((x) => (
                  <Link key={x.slug} href={`/espace/${slug}/${x.slug}`} className={x.slug === l.slug ? 'actif' : ''}>
                    <span className={`coche${faites.has(x.slug) ? ' fait' : ''}`}>{faites.has(x.slug) ? '✓' : ''}</span>
                    <span>{fr(x.titre)}</span>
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
