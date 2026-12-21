import 'server-only';

// Systeme.io (newsletter) : ajoute le contact et lui pose des tags. L'API n'envoie pas d'e-mails.
const API = 'https://api.systeme.io/api';

export const systemeBranche = () => Boolean(process.env.SYSTEME_API_KEY);

async function appel<T>(chemin: string, methode = 'GET', corps?: unknown): Promise<{ statut: number; donnees: T }> {
  const r = await fetch(API + chemin, {
    method: methode,
    headers: { 'X-API-Key': process.env.SYSTEME_API_KEY!, accept: 'application/json', ...(corps ? { 'content-type': 'application/json' } : {}) },
    body: corps ? JSON.stringify(corps) : undefined,
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });
  const texte = await r.text();
  // 422 = la donnée existe déjà : l'appelant décide quoi faire.
  if (!r.ok && r.status !== 422) throw new Error(`Systeme.io ${methode} ${chemin.split('?')[0]} ${r.status}`);
  return { statut: r.status, donnees: (texte ? JSON.parse(texte) : {}) as T };
}

const tags = new Map<string, number>();
async function idTag(nom: string): Promise<number> {
  const deja = tags.get(nom);
  if (deja) return deja;
  const chercher = async () =>
    (await appel<{ items?: { id: number; name: string }[] }>(`/tags?limit=100&query=${encodeURIComponent(nom)}`)).donnees.items?.find((t) => t.name === nom)?.id;
  let id = await chercher();
  if (!id) {
    const cree = await appel<{ id?: number }>('/tags', 'POST', { name: nom });
    id = cree.donnees.id ?? (await chercher());
  }
  if (!id) throw new Error('Systeme.io : tag introuvable');
  tags.set(nom, id);
  return id;
}

export async function ajouterASysteme(c: { email: string; prenom?: string | null; tags: string[] }) {
  const cree = await appel<{ id?: number }>('/contacts', 'POST', {
    email: c.email,
    locale: 'fr',
    fields: c.prenom ? [{ slug: 'first_name', value: c.prenom }] : [],
  });
  let id = cree.donnees.id;
  if (!id) {
    const r = await appel<{ items?: { id: number; email: string }[] }>(`/contacts?limit=10&email=${encodeURIComponent(c.email)}`);
    id = r.donnees.items?.find((x) => x.email.toLowerCase() === c.email)?.id;
  }
  if (!id) throw new Error('Systeme.io : contact refusé');
  for (const nom of c.tags) await appel(`/contacts/${id}/tags`, 'POST', { tagId: await idTag(nom) });
}
