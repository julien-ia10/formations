'use client';
import { useRef, useState } from 'react';

type Point = { jour: string; valeur: number };

const L = 800, H = 240, G = 8, D = 72, B = 28;

function formater(v: number, format: 'euros' | 'nombre') {
  return format === 'euros' ? (v / 100).toLocaleString('fr-FR', { maximumFractionDigits: 0 }) + ' €' : v.toLocaleString('fr-FR');
}
function jourLisible(k: string) {
  return new Date(k + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
}
function graduations(max: number, unite = 1) {
  if (max <= 0) return [0];
  // Pas minimum d'une unité (1 € ou 1 vente) : sinon les graduations arrondies se répètent (« 1 €, 1 € »).
  const brut = Math.max(max / 3, unite);
  const p = Math.pow(10, Math.floor(Math.log10(brut)));
  const pas = [1, 2, 2.5, 5, 10].map((m) => m * p).find((x) => x >= brut) ?? brut;
  return [0, pas, pas * 2, pas * 3];
}

// Courbe d'une seule série (aire + ligne), avec survol.
export function Courbe({ points, format, titre }: { points: Point[]; format: 'euros' | 'nombre'; titre: string }) {
  const [survol, setSurvol] = useState<number | null>(null);
  const ref = useRef<SVGSVGElement>(null);
  const max = Math.max(...points.map((p) => p.valeur), 0);
  const ticks = graduations(max, format === 'euros' ? 100 : 1);
  const haut = ticks[ticks.length - 1] || 1;
  const x = (i: number) => D + (points.length <= 1 ? 0 : (i * (L - D - G)) / (points.length - 1));
  const y = (v: number) => G + (1 - v / haut) * (H - G - B);
  const ligne = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.valeur).toFixed(1)}`).join('');
  const aire = `${ligne}L${x(points.length - 1)},${y(0)}L${x(0)},${y(0)}Z`;
  const reperes = [0, Math.floor((points.length - 1) / 2), points.length - 1];

  function bouger(e: React.PointerEvent) {
    const r = ref.current!.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * L;
    const i = Math.round(((px - D) / (L - D - G)) * (points.length - 1));
    setSurvol(Math.max(0, Math.min(points.length - 1, i)));
  }

  const s = survol !== null ? points[survol] : null;
  return (
    <figure className="courbe" aria-label={titre}>
      <svg ref={ref} viewBox={`0 0 ${L} ${H}`} role="img" onPointerMove={bouger} onPointerLeave={() => setSurvol(null)}>
        <title>{titre}</title>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={D} x2={L - G} y1={y(t)} y2={y(t)} className="grille-ligne" />
            <text x={D - 8} y={y(t) + 4} textAnchor="end" className="axe">{formater(t, format)}</text>
          </g>
        ))}
        {reperes.map((i) => (
          <text key={i} x={x(i)} y={H - 6} textAnchor={i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle'} className="axe">
            {jourLisible(points[i].jour)}
          </text>
        ))}
        <path d={aire} className="aire" />
        <path d={ligne} className="trait" />
        {s && survol !== null && (
          <g>
            <line x1={x(survol)} x2={x(survol)} y1={G} y2={y(0)} className="repere" />
            <circle cx={x(survol)} cy={y(s.valeur)} r={5} className="point" />
          </g>
        )}
        <rect x={D} y={0} width={L - D} height={H} fill="transparent" />
      </svg>
      {s && survol !== null && (
        <div className="bulle" style={{ left: `${(x(survol) / L) * 100}%` }}>
          <span>{jourLisible(s.jour)}</span>
          <strong>{formater(s.valeur, format)}</strong>
        </div>
      )}
    </figure>
  );
}
