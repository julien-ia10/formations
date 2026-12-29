'use client';
import { useState } from 'react';
import { chercher } from '@/lib/recherche-ressources';

type Carte = { slug: string; nom: string; mots: string[]; bouton: string; image?: string };

const Image = ({ r }: { r: Carte }) =>
  r.image ? <img src={r.image} alt="" width={320} height={180} /> : <span className="bio-sans-image" aria-hidden="true">{r.mots[0]}</span>;

export function Recherche({ ressources, depart }: { ressources: Carte[]; depart: string }) {
  const [texte, setTexte] = useState(depart);
  const { exacte, autres } = chercher(ressources, texte);
  const cherche = texte.trim() !== '';
  const rien = cherche && !exacte && autres.length === 0;
  const liste = rien ? ressources : autres;
  const titre = rien ? 'Toutes les ressources' : exacte ? 'Tu cherchais autre chose ?' : cherche ? 'C’est peut-être ici' : 'Toutes les ressources';

  return (
    <>
      <form action="/ressources" className="bio-recherche" role="search">
        <input
          type="search" name="mot" value={texte} onChange={(e) => setTexte(e.target.value)}
          placeholder="Exemple : JARVIS" aria-label="Le mot de la vidéo" maxLength={60}
          autoComplete="off" autoCorrect="off" autoCapitalize="characters" spellCheck={false} enterKeyHint="search"
        />
        {cherche && <button type="button" onClick={() => setTexte('')} aria-label="Effacer">×</button>}
      </form>

      <div role="status">
        {rien && <p className="bio-rien">Aucune ressource pour « {texte.trim()} ». Vérifie le mot, ou choisis dans la liste.</p>}
        {exacte && (
          <a className="bio-exacte" href={`/gratuit/${exacte.slug}`}>
            {exacte.image && <Image r={exacte} />}
            <span className="bio-mot">{exacte.mots[0]}</span>
            <strong>{exacte.nom}</strong>
            <span className="btn">{exacte.bouton}</span>
          </a>
        )}
      </div>

      {liste.length > 0 && (
        <>
          <h2>{titre}</h2>
          <ul className="bio-liste">
            {liste.map((r) => (
              <li key={r.slug}>
                <a href={`/gratuit/${r.slug}`}>
                  <Image r={r} />
                  <span>
                    <span className="bio-mot">{r.mots[0]}</span>
                    <strong>{r.nom}</strong>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
