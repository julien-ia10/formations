import type { Demo } from '@/lib/ressources';

// Vidéo de démo hébergée sur le site, avec sous-titres français affichés d'office.
export function LecteurDemo({ demo }: { demo: Demo }) {
  return (
    <figure className="demo">
      <video controls playsInline preload="none" poster={demo.affiche} width={1440} height={810} aria-label={demo.titre}>
        <source src={demo.src} type="video/mp4" />
        <track kind="subtitles" src={demo.soustitres} srcLang="fr" label="Français" default />
      </video>
      <figcaption>{demo.legende}</figcaption>
    </figure>
  );
}
