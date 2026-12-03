import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Entete } from '@/app/entete';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { aAcces } from '@/lib/acces';
import { produit, toutesLesLecons } from '@/lib/catalogue';
import { supabaseAdmin } from '@/lib/supabase/admin';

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
  const p = produit(slug);
  if (!p) notFound();
  const user = await utilisateurConnecte();
  if (!user) redirect('/connexion');
  if (!(await aAcces(user.id, slug))) redirect('/espace');

  const { data: prog } = await supabaseAdmin().from('progression').select('lecon').eq('user_id', user.id).eq('produit', slug);
  const faites = new Set((prog ?? []).map((x) => x.lecon as string));
  const lecons = toutesLesLecons(p);
  const suivante = lecons.find((l) => !faites.has(l.slug)) ?? lecons[0];

  return (
    <>
      <Entete connecte />
      <main className="page">
        {sp.bienvenue && (
          <div className="ok" style={{ marginBottom: 24 }}>
            <strong>Bienvenue dans {p.nom} !</strong> Ton accès est actif. Un e-mail de confirmation t’attend aussi dans ta boîte.
          </div>
        )}
        <h1>{p.nom}</h1>
        <p className="muted" style={{ marginTop: 0 }}>{p.accroche}</p>
        <div className="barre" style={{ maxWidth: 420 }}>
          <span style={{ width: `${Math.round((faites.size / lecons.length) * 100)}%` }} />
        </div>
        <p className="muted" style={{ fontSize: 14 }}>{faites.size} / {lecons.length} leçons terminées</p>
        <Link className="btn" href={`/espace/${slug}/${suivante.slug}`} style={{ marginTop: 8 }}>
          {faites.size === 0 ? 'Commencer' : 'Reprendre'} : {suivante.titre}
        </Link>

        {p.modules.map((m, i) => (
          <section key={m.titre} className="module">
            <h2><small>{String(i + 1).padStart(2, '0')}</small>{m.titre}</h2>
            {m.resultat && <p className="muted" style={{ marginTop: 0 }}>Résultat : {m.resultat}</p>}
            <div className="carte liste" style={{ padding: 0 }}>
              {m.lecons.map((l) => (
                <Link key={l.slug} href={`/espace/${slug}/${l.slug}`}>
                  <span className={`coche${faites.has(l.slug) ? ' fait' : ''}`}>{faites.has(l.slug) ? '✓' : ''}</span>
                  <span style={{ flex: 1 }}>{l.titre}</span>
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
