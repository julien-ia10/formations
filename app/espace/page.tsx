import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Entete } from '@/app/entete';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { mesProduits } from '@/lib/acces';
import { produit, toutesLesLecons } from '@/lib/catalogue';
import { supabaseAdmin } from '@/lib/supabase/admin';

export const metadata = { title: 'Mes formations' };
export const dynamic = 'force-dynamic';

export default async function Espace() {
  const user = await utilisateurConnecte();
  if (!user) redirect('/connexion');
  const slugs = await mesProduits(user.id, user.email);
  if (slugs.length === 1) redirect(`/espace/${slugs[0]}`);
  const { data: prog } = await supabaseAdmin().from('progression').select('produit').eq('user_id', user.id);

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
          <div className="grille">
            {slugs.map((s) => {
              const p = produit(s);
              if (!p) return null;
              const total = toutesLesLecons(p).length;
              const faits = (prog ?? []).filter((x) => x.produit === s).length;
              return (
                <Link key={s} href={`/espace/${s}`} className="carte" style={{ textDecoration: 'none' }}>
                  <h2 style={{ fontSize: 24 }}>{p.nom}</h2>
                  <p className="muted" style={{ marginTop: 0 }}>{p.accroche}</p>
                  <div className="barre"><span style={{ width: `${Math.round((faits / total) * 100)}%` }} /></div>
                  <small className="muted">{faits} / {total} leçons</small>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </>
  );
}
