'use client';
import { useEffect, useRef } from 'react';

// Lecteur Vimeo qui note la part regardée (protocole postMessage de Vimeo, sans bibliothèque).
export function Lecteur({ src, titre, produit, lecon }: { src: string; titre: string; produit: string; lecon: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    let envoye = 0;
    const envoyer = (pc: number) => {
      const palier = pc >= 98 ? 100 : Math.floor(pc / 10) * 10;
      if (palier <= envoye) return;
      envoye = palier;
      fetch('/api/vue', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ produit, lecon, pourcent: palier }), keepalive: true }).catch(() => {});
    };
    const abonner = () => {
      const w = ref.current?.contentWindow;
      if (!w) return;
      for (const ev of ['timeupdate', 'ended']) w.postMessage(JSON.stringify({ method: 'addEventListener', value: ev }), 'https://player.vimeo.com');
    };
    const recevoir = (e: MessageEvent) => {
      if (e.origin !== 'https://player.vimeo.com') return;
      let d: { event?: string; data?: { percent?: number } };
      try {
        d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (d.event === 'ready') abonner();
      if (d.event === 'timeupdate' && d.data?.percent != null) envoyer(d.data.percent * 100);
      if (d.event === 'ended') envoyer(100);
    };
    window.addEventListener('message', recevoir);
    return () => window.removeEventListener('message', recevoir);
  }, [produit, lecon]);
  return (
    <iframe
      ref={ref}
      src={src}
      allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
      allowFullScreen
      title={titre}
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
