import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { produit } from '@/lib/catalogue';
import { modulesDe, enregistrerModules } from '@/lib/contenu';

// Outil temporaire (9 déc.) : protéger une vidéo Vimeo et la poser sur une leçon.
// Fermé si OUTIL_SECRET est absent. À retirer après usage.
const DOMAINES = ['julienmassey.com', 'www.julienmassey.com', 'skool.com', 'www.skool.com', 'claude-360-git-plateforme-agencya2.vercel.app'];

function autorise(req: Request) {
  const s = process.env.OUTIL_SECRET || '';
  const v = req.headers.get('x-outil') || '';
  return s.length >= 24 && v.length === s.length && timingSafeEqual(Buffer.from(s), Buffer.from(v));
}

async function vimeo(chemin: string, init: RequestInit = {}) {
  const r = await fetch(`https://api.vimeo.com${chemin}`, {
    ...init,
    headers: { Authorization: `bearer ${process.env.VIMEO_TOKEN}`, 'Content-Type': 'application/json', Accept: 'application/vnd.vimeo.*+json;version=3.4', ...(init.headers || {}) },
  });
  const t = await r.text();
  return { ok: r.ok, status: r.status, data: t ? JSON.parse(t) : null };
}

export async function POST(req: Request) {
  if (!autorise(req)) return NextResponse.json({ erreur: 'non' }, { status: 404 });
  const b = await req.json();
  if (b.action === 'vimeo') {
    const id = String(b.id).replace(/\D/g, '');
    const p = await vimeo(`/videos/${id}`, { method: 'PATCH', body: JSON.stringify({ privacy: { view: 'disable', embed: 'whitelist' } }) });
    const d = [];
    for (const dom of DOMAINES) d.push((await vimeo(`/videos/${id}/privacy/domains/${dom}`, { method: 'PUT', body: JSON.stringify({ allow_hd: true }) })).status);
    const v = await vimeo(`/videos/${id}?fields=link,name,duration,privacy`);
    const liste = await vimeo(`/videos/${id}/privacy/domains?fields=domain`);
    return NextResponse.json({ patch: p.status, domaines: d, video: v.data, liste: liste.data?.data?.map((x: { domain: string }) => x.domain) });
  }
  if (b.action === 'lecon') {
    const p = produit(String(b.produit));
    if (!p) return NextResponse.json({ erreur: 'produit' }, { status: 400 });
    const modules = await modulesDe(p);
    let trouve = false;
    for (const m of modules) for (const l of m.lecons) if (l.slug === b.slug) { l.video = String(b.video); if (b.duree) l.duree = String(b.duree); delete l.sansVideo; trouve = true; }
    if (!trouve) return NextResponse.json({ erreur: 'lecon' }, { status: 400 });
    await enregistrerModules(p.slug, modules);
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ erreur: 'action' }, { status: 400 });
}
