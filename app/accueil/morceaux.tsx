import Link from 'next/link';
import type { Video } from '@/lib/youtube';
import { INSTAGRAM, YOUTUBE } from '@/lib/youtube';

export function IconeYouTube() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
      <path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.1V8.9l5.7 3.1-5.7 3.1Z" />
    </svg>
  );
}
export function IconeInstagram() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Videos({ videos }: { videos: Video[] }) {
  return (
    <div className="videos">
      {videos.map((v) => (
        <a key={v.id} href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer" className="video">
          <span className="vignette">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="lire" aria-hidden>▶</span>
          </span>
          <strong>{v.titre}</strong>
          <small>
            {new Date(v.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
            {v.vues ? ` · ${v.vues.toLocaleString('fr-FR')} vues` : ''}
          </small>
        </a>
      ))}
    </div>
  );
}

export function Pied() {
  return (
    <footer className="pied-accueil">
      <div className="reseaux">
        <a href={YOUTUBE} target="_blank" rel="noreferrer" aria-label="YouTube"><IconeYouTube /></a>
        <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><IconeInstagram /></a>
      </div>
      <p>
        © {new Date().getFullYear()} Julien Massey · <Link href="/cgv">CGV</Link> · <Link href="/confidentialite">Confidentialité</Link> ·{' '}
        <Link href="/mentions-legales">Mentions légales</Link>
      </p>
    </footer>
  );
}

export function Haut() {
  return (
    <header className="haut-accueil">
      <Link href="/" className="marque">Julien <em>Massey</em></Link>
      <nav>
        <Link href="/claude-360/">Formations</Link>
        <Link href="/connexion">Espace membre</Link>
      </nav>
    </header>
  );
}
