'use client';
import { useEffect, useRef } from 'react';

// Texte sous la vidéo : ajoute un bouton « Copier » sur chaque bloc de code.
export function TexteRiche({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const zone = ref.current;
    if (!zone) return;
    zone.querySelectorAll('pre').forEach((pre) => {
      if (pre.parentElement?.classList.contains('bloc-code')) return;
      const cadre = document.createElement('div');
      cadre.className = 'bloc-code';
      pre.replaceWith(cadre);
      cadre.appendChild(pre);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'copier-code';
      b.textContent = 'Copier';
      b.addEventListener('click', async () => {
        const texte = pre.innerText;
        try {
          await navigator.clipboard.writeText(texte);
        } catch {
          const t = document.createElement('textarea');
          t.value = texte;
          document.body.appendChild(t);
          t.select();
          document.execCommand('copy');
          t.remove();
        }
        b.textContent = 'Copié ✓';
        b.classList.add('ok');
        setTimeout(() => { b.textContent = 'Copier'; b.classList.remove('ok'); }, 2000);
      });
      cadre.appendChild(b);
    });
  }, [html]);
  return <div ref={ref} className="notes texte-riche" dangerouslySetInnerHTML={{ __html: html }} />;
}
