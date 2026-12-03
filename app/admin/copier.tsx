'use client';
import { useState } from 'react';

export function Copier({ texte, libelle = 'Copier' }: { texte: string; libelle?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="lien"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texte);
          setOk(true);
          setTimeout(() => setOk(false), 1800);
        } catch {
          window.prompt('Copie ce lien :', texte);
        }
      }}
    >
      {ok ? 'Copié ✓' : libelle}
    </button>
  );
}
