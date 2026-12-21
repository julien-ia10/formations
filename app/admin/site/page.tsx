import Link from 'next/link';
import { PRODUITS } from '@/lib/catalogue';
import { RESSOURCES } from '@/lib/ressources';
import { siteUrl } from '@/lib/env';
import { EnTete } from '../tuile';
import { Copier } from '../copier';

export const metadata = { title: 'Site' };

export default function Site() {
  const site = siteUrl();
  const pages: { nom: string; chemin: string; acces: 'Public' | 'Acheteurs' | 'Toi seul'; note?: string }[] = [
    { nom: 'Accueil', chemin: '/', acces: 'Public' },
    ...PRODUITS.flatMap((p) => [
      { nom: `Page de vente · ${p.nom}`, chemin: p.pageVente, acces: 'Public' as const },
      { nom: `Commande · ${p.nom}`, chemin: `/commander/${p.slug}`, acces: 'Public' as const, note: 'Ajoute ?code=XXX pour appliquer un coupon' },
      { nom: `Espace membre · ${p.nom}`, chemin: `/espace/${p.slug}`, acces: 'Acheteurs' as const },
    ]),
    ...RESSOURCES.map((r) => ({ nom: `Ressource gratuite · ${r.nom}`, chemin: `/gratuit/${r.slug}`, acces: 'Public' as const })),
    { nom: 'Connexion', chemin: '/connexion', acces: 'Public' },
    { nom: 'Conditions de vente', chemin: '/cgv', acces: 'Public' },
    { nom: 'Confidentialité', chemin: '/confidentialite', acces: 'Public' },
    { nom: 'Mentions légales', chemin: '/mentions-legales', acces: 'Public' },
    { nom: 'Admin', chemin: '/admin', acces: 'Toi seul' },
  ];
  return (
    <>
      <EnTete titre="Site" sous="Toutes les pages de julienmassey.com." />
      <section className="admin-bloc">
        <div className="tableau-defile">
          <table className="tableau">
            <thead><tr><th>Page</th><th>Adresse</th><th>Accès</th><th></th></tr></thead>
            <tbody>
              {pages.map((p) => (
                <tr key={p.chemin}>
                  <td><strong>{p.nom}</strong>{p.note && <small>{p.note}</small>}</td>
                  <td className="nowrap"><code>{p.chemin}</code></td>
                  <td><span className={`pastille ${p.acces === 'Public' ? 'client' : ''}`}>{p.acces}</span></td>
                  <td className="nowrap actions-ligne">
                    <Link href={p.chemin} target="_blank">Ouvrir ↗</Link>
                    <Copier texte={`${site}${p.chemin}`} libelle="Copier" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
