'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LIENS = [
  ['/admin', 'Vue d’ensemble', '◎'],
  ['/admin/ventes', 'Ventes', '€'],
  ['/admin/audience', 'Audience', '☺'],
  ['/admin/ressources', 'Ressources', '✦'],
  ['/admin/liste-attente', 'Liste d’attente', '⏳'],
  ['/admin/produits', 'Produits', '▣'],
  ['/admin/formations', 'Formations', '▤'],
  ['/admin/coupons', 'Coupons', '%'],
  ['/admin/upsells', 'Upsells', '+'],
  ['/admin/site', 'Site', '⌂'],
] as const;

export function Menu() {
  const chemin = usePathname();
  return (
    <nav className="admin-menu">
      {LIENS.map(([href, nom, icone]) => {
        const actif = href === '/admin' ? chemin === '/admin' : chemin.startsWith(href);
        return (
          <Link key={href} href={href} className={actif ? 'actif' : ''} aria-current={actif ? 'page' : undefined}>
            <span aria-hidden>{icone}</span>
            {nom}
          </Link>
        );
      })}
    </nav>
  );
}
