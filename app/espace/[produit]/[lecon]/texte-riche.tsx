'use client';
import { useEffect, useRef } from 'react';

// Texte sous la vidéo : ajoute un bouton « Copier » sur chaque bloc de code,
// et transforme les longues listes (annuaires de skills, connecteurs) en catégories repliables avec recherche.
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
    annuaire(zone);
  }, [html]);
  return <div ref={ref} className="notes texte-riche" dangerouslySetInnerHTML={{ __html: html }} />;
}

const sansAccents = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Annuaire : texte avec au moins 5 grands titres et 60 éléments de liste.
// Chaque grand titre devient une catégorie repliable ; une barre de recherche filtre tous les éléments.
function annuaire(zone: HTMLElement) {
  if (zone.dataset.annuaire) return;
  const titres = Array.from(zone.querySelectorAll(':scope > h2'));
  if (titres.length < 5 || zone.querySelectorAll('li').length < 60) return;
  zone.dataset.annuaire = '1';
  zone.classList.add('annuaire');

  const cats: { el: HTMLDetailsElement; items: { li: HTMLLIElement; texte: string }[]; nb: HTMLSpanElement }[] = [];
  titres.forEach((h, i) => {
    const d = document.createElement('details');
    d.className = 'annu-cat';
    if (i === 0) d.open = true;
    const s = document.createElement('summary');
    const t = document.createElement('span');
    t.className = 'annu-titre';
    t.textContent = h.textContent ?? '';
    const nb = document.createElement('span');
    nb.className = 'annu-nb';
    s.append(t, nb);
    d.appendChild(s);
    const corps = document.createElement('div');
    corps.className = 'annu-corps';
    let n = h.nextElementSibling;
    while (n && n.tagName !== 'H2') {
      const suiv = n.nextElementSibling;
      corps.appendChild(n);
      n = suiv;
    }
    d.appendChild(corps);
    h.replaceWith(d);
    const items = Array.from(corps.querySelectorAll('li')).map((li) => ({ li, texte: sansAccents(li.textContent ?? '') + ' ' + sansAccents(t.textContent ?? '') }));
    nb.textContent = String(items.length);
    cats.push({ el: d, items, nb });
  });

  const barre = document.createElement('div');
  barre.className = 'annu-barre';
  const champ = document.createElement('input');
  champ.type = 'search';
  champ.placeholder = 'Rechercher…';
  champ.setAttribute('aria-label', 'Rechercher');
  const tout = document.createElement('button');
  tout.type = 'button';
  tout.className = 'annu-tout';
  tout.textContent = 'Tout ouvrir';
  const info = document.createElement('div');
  info.className = 'annu-info';
  info.setAttribute('aria-live', 'polite');
  barre.append(champ, tout);
  cats[0].el.before(barre, info);

  const majBouton = () => { tout.textContent = cats.every((c) => c.el.open) ? 'Tout fermer' : 'Tout ouvrir'; };
  tout.addEventListener('click', () => {
    const ouvrir = !cats.every((c) => c.el.open);
    cats.forEach((c) => { if (!c.el.hidden) c.el.open = ouvrir; });
    majBouton();
  });
  cats.forEach((c) => c.el.addEventListener('toggle', majBouton));

  champ.addEventListener('input', () => {
    const mots = sansAccents(champ.value).split(/\s+/).filter(Boolean);
    let trouves = 0;
    cats.forEach((c, i) => {
      let vus = 0;
      c.items.forEach(({ li, texte }) => {
        const ok = mots.every((m) => texte.includes(m));
        li.hidden = !ok;
        if (ok) vus++;
      });
      trouves += vus;
      c.nb.textContent = mots.length ? `${vus} / ${c.items.length}` : String(c.items.length);
      c.el.hidden = mots.length > 0 && vus === 0;
      c.el.open = mots.length ? vus > 0 : i === 0;
    });
    info.textContent = mots.length ? (trouves ? `${trouves} résultat${trouves > 1 ? 's' : ''}` : 'Aucun résultat. Essaie un autre mot.') : '';
    majBouton();
  });
}
