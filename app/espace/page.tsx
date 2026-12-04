import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Entete } from '@/app/entete';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { mesProduits } from '@/lib/acces';
import { produit, toutesLesLecons } from '@/lib/catalogue';
import { formation } from '@/lib/contenu';
import { leconsFaites } from '@/lib/progression';

export const metadata = { title: 'Mes formations' };
export const dynamic = 'force-dynamic';

export default async function Espace() {
  const user = await utilisateurConnecte();
  if (!user) redirect('/connexion');
  const slugs = await mesProduits(user.id, user.email);
  const cartes = await Promise.all(
    slugs.map(async (s) => {
      const base = produit(s);
      if (!base) return null;
      const p = await formation(base);
      const lecons = toutesLesLecons(p);
      const faites = await leconsFaites(user.id, s);
      const n = lecons.filter((l) => faites.has(l.slug)).length;
      return { p, total: lecons.length, n };
    }),
  );

  return (
    <>
      <Entete connecte />
      <main className="page">
        <h1>Mes formations</h1>
        {slugs.length === 0 ? (
          <div className="carte">
            <p style={{ marginTop: 0 }}>Aucune formation active sur <strong>{user.email}</strong>.</p>
            <p className="muted" style={{ marginBottom: 0 }}>
              Tu as acheté avec une autre adresse ? Déconnecte-toi et reconnecte-toi avec celle-ci. Sinon, écris à
              bonjour@julienmassey.com.
            </p>
          </div>
        ) : (
          <div className="grille-formations">
            {cartes.map((c) => {
              if (!c) return null;
              const { p, total, n } = c;
              const pc = Math.round((n / Math.max(1, total)) * 100);
              return (
                <Link key={p.slug} href={`/espace/${p.slug}`} className="carte-formation">
                  <div className="visuel">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt="" />
                    ) : (
                      <span className="initiales" aria-hidden>{p.nom.replace(/^Les? /, '').slice(0, 1).toUpperCase()}</span>
                    )}
                  </div>
                  <div className="corps">
                    <h2>{p.nom}</h2>
                    <p className="muted">{p.accroche}</p>
                    <div className="barre"><span style={{ width: `${pc}%` }} /></div>
                    <small className="muted">{n} / {total} leçons · {pc} %</small>
                    <span className="btn">{n === 0 ? 'Commencer' : n === total ? 'Revoir' : 'Continuer'}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
      <footer className="pied">Une question ? bonjour@julienmassey.com</footer>
    </>
  );
}
