import Link from 'next/link';
import { lireContacts, lireVentes, depuis, parJour, dateHeure, euros } from '@/lib/admin/donnees';
import { produit } from '@/lib/catalogue';
import { LISTES } from '@/lib/liste-attente';
import { Courbe } from '../courbe';
import { EnTete, Tuile } from '../tuile';

export const metadata = { title: 'Audience' };

const FILTRES = [
  ['tous', 'Tout le monde'],
  ['clients', 'Clients'],
  ['prospects', 'Pas encore clients'],
] as const;

export default async function Audience({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const f = FILTRES.some(([k]) => k === sp.f) ? sp.f : 'tous';
  const q = (sp.q || '').trim().toLowerCase();
  const [contacts, ventes] = await Promise.all([lireContacts(), lireVentes()]);

  const depense = new Map<string, number>();
  for (const v of ventes) if (v.statut === 'actif') depense.set(v.email, (depense.get(v.email) ?? 0) + v.montant);
  const estClient = (e: string) => depense.has(e);

  const clients = contacts.filter((c) => estClient(c.email)).length;
  let liste = contacts;
  if (f === 'clients') liste = liste.filter((c) => estClient(c.email));
  if (f === 'prospects') liste = liste.filter((c) => !estClient(c.email));
  if (q) liste = liste.filter((c) => c.email.includes(q) || (c.prenom ?? '').toLowerCase().includes(q));
  const affiches = liste.slice(0, 300);

  return (
    <>
      <EnTete titre="Audience" sous="Toute personne qui a laissé son e-mail sur la page de commande ou une liste d’attente. Clique sur un e-mail pour voir ce que la personne a regardé.">
        <a className="btn secondaire petit" href={`/admin/export?type=audience&f=${f}`}>Exporter (CSV)</a>
      </EnTete>
      <div className="tuiles">
        <Tuile titre="Contacts" valeur={contacts.length.toLocaleString('fr-FR')} />
        <Tuile titre="Clients" valeur={clients.toLocaleString('fr-FR')} />
        <Tuile titre="Pas encore clients" valeur={(contacts.length - clients).toLocaleString('fr-FR')} detail="à relancer" />
        <Tuile titre="Nouveaux (7 jours)" valeur={depuis(contacts, 7).length.toLocaleString('fr-FR')} />
      </div>
      <section className="admin-bloc">
        <div className="bloc-titre"><h2>Nouveaux contacts par jour</h2></div>
        <Courbe titre="Nouveaux contacts par jour, 30 derniers jours" format="nombre" points={parJour(contacts, 30, () => 1)} />
      </section>
      <section className="admin-bloc">
        <form className="filtres" action="/admin/audience">
          <div className="segments" role="group" aria-label="Filtre">
            {FILTRES.map(([k, nom]) => (
              <Link key={k} href={`/admin/audience?f=${k}${q ? `&q=${encodeURIComponent(q)}` : ''}`} className={k === f ? 'actif' : ''}>{nom}</Link>
            ))}
          </div>
          <input type="hidden" name="f" value={f} />
          <input type="search" name="q" defaultValue={q} placeholder="Chercher un e-mail ou un prénom" aria-label="Chercher" />
        </form>
        {affiches.length === 0 ? (
          <p className="muted">Personne ici pour l’instant.</p>
        ) : (
          <div className="tableau-defile">
            <table className="tableau">
              <thead><tr><th>Contact</th><th>Inscrit le</th><th>Statut</th><th>Produit</th><th className="d">Dépensé</th></tr></thead>
              <tbody>
                {affiches.map((c) => (
                  <tr key={c.email}>
                    <td><Link href={`/admin/audience/${encodeURIComponent(c.email)}`} className="lien-contact"><strong>{c.email}</strong></Link>{c.prenom && <small>{c.prenom}</small>}</td>
                    <td className="nowrap">{dateHeure(c.cree_le)}</td>
                    <td>
                      <span className={`pastille ${estClient(c.email) ? 'client' : ''}`}>{estClient(c.email) ? 'Client' : c.source === 'ressource' ? 'Ressource gratuite' : c.source === 'liste-attente' ? 'Liste d’attente' : 'Commande commencée'}</span>
                    </td>
                    <td>{c.produit ? produit(c.produit)?.nom ?? LISTES[c.produit]?.nom ?? c.produit : '—'}</td>
                    <td className="d nowrap">{depense.has(c.email) ? euros(depense.get(c.email)!) : <span className="muted">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {liste.length > affiches.length && <p className="muted petit-texte">{liste.length} contacts : les 300 plus récents sont affichés, tout est dans l’export.</p>}
      </section>
    </>
  );
}
