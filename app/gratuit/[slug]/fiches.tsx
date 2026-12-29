'use client';
import { useState } from 'react';
import type { Galerie, Projet } from '@/lib/ressources';

const NIVEAUX = ['Tous', 'Facile', 'Moyen', 'Avancé'] as const;
const sansAccents = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

async function copier(texte: string) {
  try {
    await navigator.clipboard.writeText(texte);
  } catch {
    // Navigateurs intégrés (Instagram) : le presse-papiers moderne peut être refusé.
    const t = document.createElement('textarea');
    t.value = texte;
    document.body.appendChild(t);
    t.select();
    document.execCommand('copy');
    t.remove();
  }
}

function BoutonCopier({ texte, nom }: { texte: string; nom: string }) {
  const [fait, setFait] = useState(false);
  return (
    <button type="button" className="btn fiche-copier" aria-label={`Copier le prompt : ${nom}`} onClick={async () => { await copier(texte); setFait(true); setTimeout(() => setFait(false), 2000); }}>
      <span aria-live="polite">{fait ? 'Copié ✓' : 'Copier le prompt'}</span>
    </button>
  );
}

function Fiche({ p }: { p: Projet }) {
  const github = `https://github.com/${p.depot}`;
  return (
    <li className="fiche" id={p.id}>
      <a className="fiche-image" href={p.site ?? github} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
        <img src={p.image} alt="" width={960} height={540} loading="lazy" />
      </a>
      <div className="fiche-corps">
        <p className="fiche-infos"><span className={`niveau n-${sansAccents(p.niveau)}`}>{p.niveau}</span><span>★ {p.etoiles}</span></p>
        <h3>{p.nom}</h3>
        <p>{p.quoi}</p>
        <p className="fiche-prevoir"><strong>À prévoir</strong> {p.prevoir}</p>
        <details><summary>Voir le prompt</summary><pre>{p.prompt}</pre></details>
        <div className="fiche-actions">
          <BoutonCopier texte={p.prompt} nom={p.nom} />
          {p.site && <a href={p.site} target="_blank" rel="noopener">Ouvrir le site</a>}
          <a href={github} target="_blank" rel="noopener" aria-label={`GitHub : ${p.nom}`}>GitHub</a>
          {p.guide && <a href={`/gratuit/${p.guide}`} target="_blank" rel="noopener" aria-label={`Guide complet : ${p.nom}`}>Guide complet</a>}
        </div>
      </div>
    </li>
  );
}

// Page de la ressource : la méthode, les premiers projets conseillés, puis toutes les fiches avec recherche et niveau.
export function FichesGalerie({ nom, galerie: g }: { nom: string; galerie: Galerie }) {
  const [niveau, setNiveau] = useState<(typeof NIVEAUX)[number]>('Tous');
  const [recherche, setRecherche] = useState('');
  const mots = sansAccents(recherche).split(/\s+/).filter(Boolean);
  const tous = g.chapitres.flatMap((c) => c.projets);
  const debut = g.debut.map((id) => tous.find((p) => p.id === id)).filter((p) => p !== undefined);
  const chapitres = g.chapitres.map((c) => ({
    ...c,
    vus: c.projets.filter((p) => (niveau === 'Tous' || p.niveau === niveau) && mots.every((m) => sansAccents(`${p.nom} ${p.quoi} ${p.prevoir} ${c.titre}`).includes(m))),
  }));
  const nb = chapitres.reduce((n, c) => n + c.vus.length, 0);
  const toutVoir = () => { setNiveau('Tous'); setRecherche(''); };
  return (
    <main className="fiches">
      <p className="signature">
        <img src="/claude-360/julien.jpg" alt="" width={40} height={40} />
        Julien Massey
      </p>
      <h1>{nom}</h1>
      <p className="fiches-intro">Chaque projet a une fiche : ce qu’il fait, ce qu’il faut prévoir, et un prompt pour l’essayer. Choisis-en un seul aujourd’hui.</p>

      <section className="fiches-bloc">
        <h2>Installer sans être développeur</h2>
        <ol className="fiches-etapes">
          <li><h3>Ouvre Claude Code</h3><p>Il est dans l’application Claude, sur ordinateur, onglet Code. Il faut un abonnement Claude, ou <a href="/gratuit/claude-code-gratuit" target="_blank">ce guide pour l’utiliser gratuitement</a>.</p></li>
          <li><h3>Colle le prompt du projet</h3><p>Claude lit la documentation, t’explique, puis attend ton accord avant d’installer.</p></li>
          <li><h3>Fais le premier essai</h3><p>Chaque prompt se termine par une petite tâche, pour voir tout de suite si le projet te sert.</p></li>
        </ol>
        <div className="fiches-verifier">
          <div>
            <h3>Avant d’installer, vérifie</h3>
            <p>Un projet connu n’est pas forcément sans risque. Commence sur un dossier de test, sans mot de passe ni document client. Ce prompt fait une première vérification pour toi.</p>
          </div>
          <BoutonCopier texte={g.verification} nom="vérifier un projet" />
        </div>
      </section>

      <section className="fiches-bloc">
        <h2>Par où commencer</h2>
        <ul className="fiches-debut">
          {debut.map((p) => (
            <li key={p.id}><a href={`#${p.id}`} onClick={toutVoir}><img src={p.image} alt="" width={960} height={540} /><strong>{p.nom}</strong></a></li>
          ))}
        </ul>
      </section>

      <section className="fiches-bloc">
        <h2>Les 50 projets</h2>
        <nav className="fiches-chapitres" aria-label="Chapitres">
          {g.chapitres.map((c) => <a key={c.id} href={`#${c.id}`} onClick={toutVoir}>{c.titre} <span>{c.projets.length}</span></a>)}
        </nav>
        <div className="fiches-filtres">
          <input type="search" value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Rechercher : vidéo, CRM, gratuit…" aria-label="Rechercher un projet" />
          <div role="group" aria-label="Niveau">
            {NIVEAUX.map((n) => <button type="button" key={n} aria-pressed={niveau === n} onClick={() => setNiveau(n)}>{n}</button>)}
          </div>
        </div>
        <p className="fiches-nb" role="status">{nb === tous.length ? '' : nb ? `${nb} projet${nb > 1 ? 's' : ''}` : 'Aucun projet. Essaie un autre mot.'}</p>
        {chapitres.map((c) => c.vus.length > 0 && (
          <section key={c.id} id={c.id} className="fiches-chapitre">
            <h2>{c.titre}</h2>
            <p>{c.texte}</p>
            <ul>{c.vus.map((p) => <Fiche key={p.id} p={p} />)}</ul>
          </section>
        ))}
        <p className="galerie-mention">{g.mention}</p>
      </section>
    </main>
  );
}
