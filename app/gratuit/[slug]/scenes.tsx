'use client';
import { useState } from 'react';
import type { Vitrine } from '@/lib/ressources';

// Une grande image et la liste des scènes : un clic change l'image.
export function Scenes({ scenes }: { scenes: Vitrine['scenes'] }) {
  const [n, setN] = useState(0);
  return (
    <div className="scenes">
      <div className="scenes-image">
        {scenes.map((s, i) => (
          <img key={s.image} src={s.image} alt={i === n ? s.alt : ''} aria-hidden={i !== n} className={i === n ? 'vue' : undefined} width={1440} height={900} loading={i ? 'lazy' : undefined} />
        ))}
      </div>
      <ul>
        {scenes.map((s, i) => (
          <li key={s.nom}>
            <button type="button" aria-pressed={i === n} onClick={() => setN(i)}>
              <img src={s.image} alt="" width={144} height={90} loading="lazy" />
              <strong>{s.nom}</strong>
            </button>
          </li>
        ))}
      </ul>
      <p className="scenes-texte" aria-live="polite">{scenes[n].texte} <span>Chez moi : {scenes[n].mesure}.</span></p>
    </div>
  );
}
