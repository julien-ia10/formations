'use client';
import { useEffect, useRef, useState } from 'react';

// Vidéo muette en boucle : elle joue quand elle est à l'écran. Un clic la met en pause.
export function VideoBoucle({ src, affiche, titre }: { src: string; affiche: string; titre: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const voulu = useRef(true);
  const [joue, setJoue] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    voulu.current = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && voulu.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    o.observe(v);
    return () => o.disconnect();
  }, []);
  function basculer() {
    const v = ref.current;
    if (!v) return;
    voulu.current = v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }
  return (
    <button type="button" className="video-boucle" onClick={basculer} aria-label={`${joue ? 'Mettre en pause' : 'Lire'} l’exemple « ${titre} »`}>
      <video ref={ref} src={src} poster={affiche} width={540} height={960} muted loop playsInline preload="none" onPlay={() => setJoue(true)} onPause={() => setJoue(false)} />
      {!joue && <span aria-hidden="true">Lire</span>}
    </button>
  );
}
