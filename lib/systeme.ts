import 'server-only';

// Systeme.io (newsletter) : ajoute le contact, lui pose des tags et lui fait envoyer sa ressource.
// L'API n'envoie pas d'e-mails elle-même. Dans Systeme.io, une règle le fait : tag « Ressource demandée » ajouté
// -> e-mail « Voici ta ressource : {ressource_nom} », dont le bouton pointe vers {ressource_lien}.
// Une seule règle et un seul e-mail servent donc à toutes les ressources.
const API = 'https://api.systeme.io/api';
const TAG_ENVOI = 'Ressource demandée';

export const systemeBranche = () => Boolean(process.env.SYSTEME_API_KEY);

async function appel<T>(chemin: string, methode = 'GET', corps?: unknown): Promise<{ statut: number; donnees: T }> {
  const r = await fetch(API + chemin, {
    method: methode,
    headers: { 'X-API-Key': process.env.SYSTEME_API_KEY!, accept: 'application/json', ...(corps ? { 'content-type': methode === 'PATCH' ? 'application/merge-patch+json' : 'application/json' } : {}) },
    body: corps ? JSON.stringify(corps) : undefined,
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });
  const texte = await r.text();
  // 422 = la donnée existe déjà ; 404 au retrait d'un tag = il n'y était pas.
  if (!r.ok && r.status !== 422 && !(methode === 'DELETE' && r.status === 404)) throw new Error(`Systeme.io ${methode} ${chemin.split('?')[0]} ${r.status}`);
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

type Fiche = { unsubscribed?: boolean; bounced?: boolean; tags?: { id: number; name: string }[] };

// Avec `envoi`, Systeme.io envoie aussi la ressource (à chaque demande, même répétée).
// `envoye` : Systeme.io se charge de l'e-mail. `deja` : le contact avait déjà le premier tag de `tags`.
export async function ajouterASysteme(c: { email: string; prenom?: string | null; tags: string[]; envoi?: { nom: string; lien: string } }): Promise<{ envoye: boolean; deja: boolean }> {
  const champs = [
    ...(c.prenom ? [{ slug: 'first_name', value: c.prenom }] : []),
    ...(c.envoi ? [{ slug: 'ressource_nom', value: c.envoi.nom }, { slug: 'ressource_lien', value: c.envoi.lien }] : []),
  ];
  const cree = await appel<{ id?: number }>('/contacts', 'POST', {
    email: c.email,
    locale: 'fr',
    fields: champs,
  });
  let id = cree.donnees.id;
  let fiche: Fiche = {};
  if (!id) {
    const r = await appel<{ items?: { id: number; email: string }[] }>(`/contacts?limit=10&email=${encodeURIComponent(c.email)}`);
    id = r.donnees.items?.find((x) => x.email.toLowerCase() === c.email)?.id;
    if (!id) throw new Error('Systeme.io : contact refusé');
    // La liste ne dit pas si le contact est désinscrit : seule sa fiche le dit.
    fiche = (await appel<Fiche>(`/contacts/${id}`)).donnees;
  }
  const deja = Boolean(fiche.tags?.some((t) => t.name === c.tags[0]));
  for (const nom of c.tags) await appel(`/contacts/${id}/tags`, 'POST', { tagId: await idTag(nom) });
  // Désinscrit ou adresse en erreur : Systeme.io accepterait le tag d'envoi mais n'enverrait rien. L'appelant passe par Brevo.
  if (!c.envoi || fiche.unsubscribed || fiche.bounced) return { envoye: false, deja };

  if (!cree.donnees.id) {
    const maj = await appel(`/contacts/${id}`, 'PATCH', { fields: champs });
    if (maj.statut === 422) throw new Error('Systeme.io : contact non mis à jour');
  }
  // La règle se déclenche à l'ajout du tag : on le retire d'abord s'il y est déjà.
  const tagId = await idTag(TAG_ENVOI);
  await appel(`/contacts/${id}/tags/${tagId}`, 'DELETE');
  const pose = await appel(`/contacts/${id}/tags`, 'POST', { tagId });
  if (pose.statut === 422) throw new Error('Systeme.io : tag d’envoi refusé');
  return { envoye: true, deja };
}

// Adresses des contacts qui portent un tag (100 au plus).
export async function contactsAvecTag(nom: string): Promise<string[]> {
  const r = await appel<{ items?: { email: string }[] }>(`/contacts?limit=100&tags=${await idTag(nom)}`);
  return (r.donnees.items ?? []).map((x) => x.email.toLowerCase());
}
