import 'server-only';

export const YOUTUBE = 'https://www.youtube.com/@julien-massey';
export const INSTAGRAM = 'https://www.instagram.com/julien.massey';
const CHAINE = 'UC2R8m4VdylpissDeVEaeXYw';

export type Video = { id: string; titre: string; date: string; vues?: number };

// Secours si YouTube ne répond pas (dernières vidéos au 3 déc. 2026).
const SECOURS: Video[] = [
  { id: 'wdOwuN_Ecvs', titre: 'Amazon Ergo : L’IA gratuite qui rivalise Claude ? (Ce que Bezos ne dit pas)', date: '2026-12-02T18:29:20Z' },
  { id: 'mwWtuLh3qZU', titre: 'Nod : L’agent IA gratuit qui humilie ChatGPT et Claude (Vraiment.)', date: '2026-11-27T15:35:46Z' },
  { id: 'by9jJmChQKI', titre: 'Gemini 4 Neon : L’IA qui humilie GPT-6.2 (Vraiment.)', date: '2026-11-19T18:33:11Z' },
  { id: 'nHqCp7AQkE0', titre: 'Utilise DeepSeek Agent MIEUX que 99 % des Gens (Guide Complet)', date: '2026-11-17T13:47:34Z' },
  { id: 'dwpAU8B0K24', titre: 'Claude Fable 5.2 : L’IA qui humilie GPT-6 Astra ? (Test Complet)', date: '2026-11-10T18:06:21Z' },
  { id: 'MyqW_SqbjKc', titre: 'DeepSeek vient de TUER Claude Code. (Vraiment.)', date: '2026-11-07T16:01:31Z' },
];

const decoder = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, '’').replace(/&apos;/g, '’').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// Flux public de la chaîne, rafraîchi toutes les heures.
export async function dernieresVideos(n = 6): Promise<Video[]> {
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHAINE}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!r.ok) throw new Error(String(r.status));
    const xml = await r.text();
    const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
      id: e.match(/<yt:videoId>([^<]+)/)?.[1] ?? '',
      titre: decoder(e.match(/<title>([^<]+)/)?.[1] ?? ''),
      date: e.match(/<published>([^<]+)/)?.[1] ?? '',
      vues: Number(e.match(/views="(\d+)"/)?.[1] ?? 0) || undefined,
    }));
    // Pas de Shorts : ils ne s'affichent pas bien en vignette 16:9.
    const longues = videos.filter((v) => v.id && !/#shorts/i.test(v.titre));
    return longues.length ? longues.slice(0, n) : SECOURS.slice(0, n);
  } catch {
    return SECOURS.slice(0, n);
  }
}
