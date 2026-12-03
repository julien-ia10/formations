import Link from 'next/link';

export const PERIODES = [
  ['7', '7 jours'],
  ['30', '30 jours'],
  ['90', '90 jours'],
  ['365', '12 mois'],
] as const;

export function lirePeriode(p?: string) {
  return PERIODES.some(([k]) => k === p) ? Number(p) : 30;
}

export function Periode({ actuelle, base, extra = '' }: { actuelle: number; base: string; extra?: string }) {
  return (
    <div className="segments" role="group" aria-label="Période">
      {PERIODES.map(([k, nom]) => (
        <Link key={k} href={`${base}?p=${k}${extra}`} className={Number(k) === actuelle ? 'actif' : ''}>
          {nom}
        </Link>
      ))}
    </div>
  );
}
