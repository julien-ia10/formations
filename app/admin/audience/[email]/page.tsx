import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { APERCU } from '@/lib/apercu';
import { mesProduits } from '@/lib/acces';
import { produit, toutesLesLecons } from '@/lib/catalogue';
import { formation } from '@/lib/contenu';
import { historique } from '@/lib/vues';
import { dateHeure, euros, lireVentes } from '@/lib/admin/donnees';
import { EnTete } from '../../tuile';

export const metadata = { title: 'Fiche élève' };

async function compte(email: string): Promise<string | null> {
  if (APERCU) return 'apercu';
  const sb = supabaseAdmin();
  const { data } = await sb.from('achats').select('user_id').eq('email', email).not('user_id', 'is', null).limit(1);
  if (data?.[0]?.user_id) return data[0].user_id as string;
  for (let page = 1; page <= 20; page++) {
    const { data: u } = await sb.auth.admin.listUsers({ page, perPage: 1000 });
    const trouve = u?.users.find((x) => x.email?.toLowerCase() === email);
    if (trouve) return trouve.id;
    if (!u || u.users.length < 1000) break;
  }
  return null;
}

export default async function FicheEleve({ params }: { params: Promise<{ email: string }> }) {
  const email = decodeURIComponent((await params).email).trim().toLowerCase();
  if (!email.includes('@')) notFound();
  const [id, ventes] = await Promise.all([compte(email), lireVentes()]);
  const achats = ventes.filter((v) => v.email === (APERCU ? ventes[0]?.email : email));
  const slugs = id ? await mesProduits(id, APERCU ? null : email) : [];
  const { vues, validations } = id ? await historique(id) : { vues: [], validations: [] };
  const derniere = [...vues.map((v) => v.derniere_vue), ...validations.map((v) => v.fait_le)].sort().pop();

  return (
    <>
      <EnTete titre={email} sous={derniere ? `Dernière activité : ${dateHeure(derniere)}` : 'Pas encore d’activité dans l’espace membre.'} />
      <p className="muted petit-texte"><Link href="/admin/audience">← Audience</Link></p>

      <section className="admin-bloc">
        <h2>Achats</h2>
        {achats.length === 0 ? (
          <p className="muted">Aucun achat.</p>
        ) : (
          <ul className="liste-simple">
            {achats.map((a) => (
              <li key={a.id}>
                <strong>{produit(a.produit)?.nom ?? a.produit}</strong>
                <span className="muted">{dateHeure(a.cree_le)} · {euros(a.montant, true)}{a.statut === 'rembourse' ? ' · remboursé' : ''}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {!id && <p className="muted encadre">Cette personne n’a pas encore de compte élève.</p>}

      {await Promise.all(
        slugs.map(async (s) => {
          const base = produit(s);
          if (!base) return null;
          const p = await formation(base);
          const lecons = toutesLesLecons(p);
          const vu = new Map(vues.filter((v) => v.produit === s).map((v) => [v.lecon, v]));
          const ok = new Map(validations.filter((v) => v.produit === s).map((v) => [v.lecon, v.fait_le]));
          const nb = lecons.filter((l) => ok.has(l.slug)).length;
          return (
            <section key={s} className="admin-bloc">
              <div className="bloc-titre">
                <h2>{p.nom}</h2>
                <span className="muted">{nb} / {lecons.length} leçons validées · {lecons.filter((l) => vu.has(l.slug)).length} ouvertes</span>
              </div>
              <div className="barre"><span style={{ width: `${Math.round((nb / Math.max(1, lecons.length)) * 100)}%` }} /></div>
              <div className="tableau-defile">
                <table className="tableau historique">
                  <thead><tr><th>Leçon</th><th>Ouverte</th><th>Vidéo regardée</th><th>Validée</th></tr></thead>
                  <tbody>
                    {lecons.map((l) => {
                      const v = vu.get(l.slug);
                      const f = ok.get(l.slug);
                      return (
                        <tr key={l.slug} className={v || f ? '' : 'inactif'}>
                          <td>{l.titre}<small>{l.module}</small></td>
                          <td className="nowrap">{v ? <>{dateHeure(v.derniere_vue)}{v.ouvertures > 1 && <small>{v.ouvertures} fois</small>}</> : '—'}</td>
                          <td className="nowrap">
                            {v ? (
                              <span className="jauge"><span><i style={{ width: `${v.pourcent}%` }} /></span>{v.pourcent} %</span>
                            ) : '—'}
                          </td>
                          <td className="nowrap">{f ? <span className="pastille client">✓ {dateHeure(f)}</span> : '—'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          );
        }),
      )}
    </>
  );
}
