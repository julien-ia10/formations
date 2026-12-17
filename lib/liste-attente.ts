import 'server-only';
import { env } from '@/lib/env';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { envoyerMail } from '@/lib/brevo';
import { mailListeAttente } from '@/lib/mails';

// Listes d'attente des futurs produits. Chaque liste = une liste Brevo (créée toute seule au premier inscrit),
// plus une copie dans `contacts` (Supabase) pour l'audience de l'admin.
export const LISTES: Record<string, { nom: string; listeBrevo: string }> = {
  'chatgpt-360': { nom: 'ChatGPT 360', listeBrevo: 'Liste d’attente ChatGPT 360' },
};

const BREVO = 'https://api.brevo.com/v3';

async function brevo<T>(chemin: string, init?: RequestInit): Promise<T> {
  const r = await fetch(BREVO + chemin, {
    ...init,
    headers: { 'api-key': env('BREVO_API_KEY'), 'content-type': 'application/json', accept: 'application/json' },
    cache: 'no-store',
  });
  const texte = await r.text();
  if (!r.ok) throw new Error(`Brevo ${chemin} ${r.status} : ${texte}`);
  return (texte ? JSON.parse(texte) : {}) as T;
}

const cacheListes = new Map<string, number>();

// Id de la liste Brevo (la crée si elle n'existe pas encore).
export async function idListeBrevo(nom: string, creer = true): Promise<number | null> {
  const deja = cacheListes.get(nom);
  if (deja) return deja;
  for (let offset = 0; offset < 1000; offset += 50) {
    const r = await brevo<{ lists?: { id: number; name: string }[] }>(`/contacts/lists?limit=50&offset=${offset}`);
    const l = (r.lists ?? []).find((x) => x.name === nom);
    if (l) {
      cacheListes.set(nom, l.id);
      return l.id;
    }
    if ((r.lists ?? []).length < 50) break;
  }
  if (!creer) return null;
  const dossiers = await brevo<{ folders?: { id: number }[] }>('/contacts/folders?limit=10&offset=0');
  let dossier = dossiers.folders?.[0]?.id;
  if (!dossier) dossier = (await brevo<{ id: number }>('/contacts/folders', { method: 'POST', body: JSON.stringify({ name: 'Plateforme' }) })).id;
  const cree = await brevo<{ id: number }>('/contacts/lists', { method: 'POST', body: JSON.stringify({ name: nom, folderId: dossier }) });
  cacheListes.set(nom, cree.id);
  return cree.id;
}

// Nom de l'attribut « prénom » du compte Brevo (PRENOM en français, FIRSTNAME en anglais).
let attributPrenom: string | null | undefined;
async function nomAttributPrenom() {
  if (attributPrenom !== undefined) return attributPrenom;
  try {
    const r = await brevo<{ attributes?: { name: string; category: string }[] }>('/contacts/attributes');
    const noms = (r.attributes ?? []).filter((a) => a.category === 'normal').map((a) => a.name);
    attributPrenom = ['PRENOM', 'FIRSTNAME'].find((n) => noms.includes(n)) ?? null;
  } catch {
    attributPrenom = null;
  }
  return attributPrenom;
}

export async function inscrireListe(slug: string, prenom: string, email: string) {
  const liste = LISTES[slug];
  if (!liste) throw new Error('Liste inconnue');
  let ok = false;

  // 1. Brevo (la liste qui servira à prévenir les inscrits).
  try {
    const id = await idListeBrevo(liste.listeBrevo);
    const attr = await nomAttributPrenom();
    await brevo('/contacts', {
      method: 'POST',
      body: JSON.stringify({ email, listIds: [id], updateEnabled: true, ...(attr && prenom ? { attributes: { [attr]: prenom } } : {}) }),
    });
    ok = true;
  } catch (e) {
    console.error('Liste d’attente (Brevo)', e);
  }

  // 2. Supabase : audience de l'admin. Un contact existant (client par ex.) garde sa source.
  try {
    const sb = supabaseAdmin();
    const { error } = await sb
      .from('contacts')
      .upsert({ email, prenom: prenom || null, source: 'liste-attente', produit: slug, vu_le: new Date().toISOString() }, { onConflict: 'email', ignoreDuplicates: true });
    if (error) throw error;
    if (prenom) await sb.from('contacts').update({ prenom }).eq('email', email).is('prenom', null);
    ok = true;
  } catch (e) {
    console.error('Liste d’attente (contacts)', e);
  }

  if (!ok) throw new Error('Inscription impossible');

  const m = mailListeAttente({ prenom, produit: liste.nom });
  await envoyerMail({ a: email, nom: prenom || undefined, sujet: m.sujet, html: m.html, texte: m.texte }).catch((e) => console.error('Mail liste d’attente', e));
}

export type Inscrit = { email: string; prenom: string | null; date: string };

// Inscrits d'une liste, les plus récents d'abord (Brevo + contacts Supabase venus de la page).
export async function lireListe(slug: string): Promise<{ inscrits: Inscrit[]; erreur?: string }> {
  const liste = LISTES[slug];
  if (!liste) return { inscrits: [] };
  const parEmail = new Map<string, Inscrit>();
  let erreur: string | undefined;
  try {
    const id = await idListeBrevo(liste.listeBrevo, false);
    if (id) {
      for (let offset = 0; offset < 50000; offset += 500) {
        const r = await brevo<{ contacts?: { email: string; attributes?: Record<string, unknown>; createdAt?: string; modifiedAt?: string }[] }>(
          `/contacts/lists/${id}/contacts?limit=500&offset=${offset}&sort=desc`,
        );
        for (const c of r.contacts ?? []) {
          const p = (c.attributes?.PRENOM ?? c.attributes?.FIRSTNAME ?? null) as string | null;
          parEmail.set(c.email.toLowerCase(), { email: c.email.toLowerCase(), prenom: p, date: c.createdAt ?? c.modifiedAt ?? '' });
        }
        if ((r.contacts ?? []).length < 500) break;
      }
    }
  } catch (e) {
    erreur = 'Brevo ne répond pas : seuls les inscrits enregistrés dans la base sont affichés.';
    console.error('Lecture liste Brevo', e);
  }
  try {
    const { data } = await supabaseAdmin().from('contacts').select('email, prenom, cree_le').eq('source', 'liste-attente').eq('produit', slug);
    for (const c of data ?? []) {
      const d = parEmail.get(c.email);
      if (!d) parEmail.set(c.email, { email: c.email, prenom: c.prenom, date: c.cree_le });
      else if (!d.prenom && c.prenom) d.prenom = c.prenom;
    }
  } catch (e) {
    console.error('Lecture liste contacts', e);
  }
  const inscrits = [...parEmail.values()].sort((a, b) => b.date.localeCompare(a.date));
  return { inscrits, erreur };
}
