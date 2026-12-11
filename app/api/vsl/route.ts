import { NextResponse } from 'next/server';

// VSL de la page de vente, servie hors du lecteur Vimeo (le lecteur embarqué renvoie une erreur 500 le 11 déc.).
// Demande à l'API Vimeo un lien MP4 frais (les liens expirent) et redirige dessus. Uniquement cette vidéo publique.
const VSL = '1253870540';
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const qualite = new URL(req.url).searchParams.get('q') === '1080p' ? '1080p' : '720p';
  try {
    const r = await fetch(`https://api.vimeo.com/videos/${VSL}?fields=play.progressive,download`, {
      headers: { Authorization: `bearer ${process.env.VIMEO_TOKEN}`, Accept: 'application/vnd.vimeo.*+json;version=3.4' },
      cache: 'no-store',
    });
    if (!r.ok) throw new Error(`Vimeo ${r.status} ${await r.text()}`);
    const d = (await r.json()) as { play?: { progressive?: { rendition: string; link: string }[] }; download?: { rendition: string; link: string }[] };
    const liste = d.play?.progressive?.length ? d.play.progressive : (d.download ?? []);
    const f = liste.find((x) => x.rendition === qualite) ?? liste.find((x) => x.rendition === '720p') ?? liste[0];
    if (!f) throw new Error('Aucun fichier');
    const res = NextResponse.redirect(f.link, 302);
    res.headers.set('Cache-Control', 'public, s-maxage=1800, max-age=600');
    return res;
  } catch (e) {
    console.error('VSL', e);
    return new NextResponse('Vidéo indisponible', { status: 503 });
  }
}
