import { fr } from '@/lib/typo';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Entete } from '@/app/entete';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { aAcces } from '@/lib/acces';
import { aTourner, numeroModule, produit, toutesLesLecons } from '@/lib/catalogue';
import { formation } from '@/lib/contenu';
import { estAdmin } from '@/lib/admin';
import { leconsFaites } from '@/lib/progression';

export const dynamic = 'force-dynamic';

export default async function Formation({
  params,
  searchParams,
}: {
  params: Promise<{ produit: string }>;
  searchParams: Promise<Record<string, string>>;
}) {
  const { produit: slug } = await params;
  const sp = await searchParams;
  const base = produit(slug);
  if (!base) notFound();
  const user = await utilisateurConnecte();
  if (!user) redirect('/connexion');
  if (!(await aAcces(user.id, slug, user.email))) redirect('/espace');

  const p = await formation(base);
  const faites = await leconsFaites(user.id, slug);
  const lecons = toutesLesLecons(p);
  const nbFaites = lecons.filter((l) => faites.has(l.slug)).length;
  const admin = estAdmin(user.email);
  const suivante = lecons.find((l) => !faites.has(l.slug)) ?? lecons[0];

  return (
    <>
      <Entete connecte />
      <main className="page">
        {sp.bienvenue && (
          <div className="ok" style={{ marginBottom: 24 }}>
            <strong>Bienvenue dans {p.nom} !</strong> Ton accès est actif. Un e-mail de confirmation t’attend aussi dans ta boîte.{' '}
            <Link href="/compte">Choisis ton mot de passe</Link> pour te reconnecter en 2 secondes.
          </div>
        )}
        <p className="muted fil" style={{ fontSize: 14, margin: '0 0 12px' }}>
          <Link href="/espace">Mes formations</Link> · {p.nom}
          {admin && <Link className="modifier" href={`/admin/formations/${slug}`}>✎ Modifier la formation</Link>}
        </p>
        <h1>{p.nom}</h1>
        <p className="muted" style={{ marginTop: 0 }}>{p.accroche}</p>
        <div className="barre" style={{ maxWidth: 420 }}>
          <span style={{ width: `${Math.round((nbFaites / Math.max(1, lecons.length)) * 100)}%` }} />
        </div>
        <p className="muted" style={{ fontSize: 14 }}>{nbFaites} / {lecons.length} leçons validées</p>
        {suivante && <Link className="btn" href={`/espace/${slug}/${suivante.slug}`} style={{ marginTop: 8 }}>
          {nbFaites === 0 ? 'Commencer la formation' : 'Reprendre la formation'}
        </Link>}

        {p.modules.map((m, i) => (
          <section key={i} className="module">
            <h2><small>{numeroModule(p.modules, i)}</small>{fr(m.titre)}</h2>
            {m.resultat && <p className="muted" style={{ marginTop: 0 }}>Résultat : {m.resultat}</p>}
            <div className="carte liste" style={{ padding: 0 }}>
              {m.lecons.map((l) => (
                <Link key={l.slug} href={`/espace/${slug}/${l.slug}`}>
                  <span className={`coche${faites.has(l.slug) ? ' fait' : ''}`}>{faites.has(l.slug) ? '✓' : ''}</span>
                  <span style={{ flex: 1 }}>{admin && aTourner(slug, l) && <span className="a-tourner" title="Vidéo à tourner (visible par toi seul)">❌</span>}{fr(l.titre)}</span>
                  {l.duree && <span className="muted" style={{ fontSize: 14 }}>{l.duree}</span>}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>
      <footer className="pied">Une question ? bonjour@julienmassey.com</footer>
    </>
  );
}
