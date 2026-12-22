import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { envoyerMail } from '@/lib/brevo';
import { mailRessource } from '@/lib/mails';
import { lienRessource } from '@/lib/lien-ressource';
import { ajouterASysteme, systemeBranche } from '@/lib/systeme';
import { ressource, type Ressource } from '@/lib/ressources';
import { APERCU } from '@/lib/apercu';

export type InscritRessource = {
  ressource: string;
  email: string;
  prenom: string | null;
  reponse: string | null;
  cree_le: string;
  envoye_le: string | null;
  systeme_le: string | null;
};

// Supabase sert au suivi dans l'admin. S'il est en panne ou trop lent, on le note dans les journaux et l'inscription continue.
async function suivi<T>(etape: string, requete: (sb: ReturnType<typeof supabaseAdmin>, delai: AbortSignal) => PromiseLike<{ data: T; error: unknown }>): Promise<T | null> {
  try {
    const { data, error } = await requete(supabaseAdmin(), AbortSignal.timeout(4000));
    if (!error) return data;
    console.error(`Ressource (${etape})`, error);
  } catch (e) {
    console.error(`Ressource (${etape})`, e);
  }
  return null;
}

// Garde l'adresse puis envoie la ressource. L'adresse reste dans Systeme.io et dans l'audience de l'admin (Supabase) :
// l'un des deux suffit. Si Systeme.io échoue, l'e-mail part par Brevo, qui garde l'envoi dans son historique.
// Lève une erreur si l'e-mail n'est pas parti.
export async function inscrireRessource(r: Ressource, prenom: string, email: string, reponse: string | null) {
  if (APERCU) return;
  const maintenant = new Date().toISOString();

  // Audience de l'admin : un contact déjà connu garde sa source d'origine.
  const [, avant] = await Promise.all([
    suivi('contacts', (sb, delai) => sb
      .from('contacts')
      .upsert({ email, prenom, source: 'ressource', produit: r.slug, vu_le: maintenant }, { onConflict: 'email', ignoreDuplicates: true })
      .abortSignal(delai)),
    suivi('inscrits, lecture', (sb, delai) => sb.from('ressources_inscrits').select('envoye_le').eq('ressource', r.slug).eq('email', email).abortSignal(delai).maybeSingle()),
  ]);
  await suivi('inscrits', (sb, delai) => sb.from('ressources_inscrits').upsert({ ressource: r.slug, email, prenom, reponse }, { onConflict: 'ressource,email' }).abortSignal(delai));

  // Double clic : pas deux e-mails dans la même minute.
  if (avant?.envoye_le && Date.now() - new Date(avant.envoye_le).getTime() < 60000) return;

  const lien = lienRessource(r.slug);
  if (!(await versSysteme({ ressource: r.slug, email, prenom, reponse }, { nom: r.nom, lien }))) {
    const m = mailRessource({ prenom, nom: r.nom, lien });
    await envoyerMail({ a: email, nom: prenom, sujet: m.sujet, html: m.html, texte: m.texte });
  }
  await suivi('envoi', (sb, delai) => sb.from('ressources_inscrits').update({ envoye_le: new Date().toISOString() }).eq('ressource', r.slug).eq('email', email).abortSignal(delai));
}

// Newsletter : contact + tags dans Systeme.io, et envoi de la ressource si `envoi` est donné. En cas d'échec, la personne reste « à envoyer » dans l'admin.
export async function versSysteme(i: Pick<InscritRessource, 'ressource' | 'email' | 'prenom' | 'reponse'>, envoi?: { nom: string; lien: string }): Promise<boolean> {
  if (APERCU || !systemeBranche()) return false;
  const nom = ressource(i.ressource)?.nom ?? i.ressource;
  try {
    await ajouterASysteme({ email: i.email, prenom: i.prenom, tags: [`Ressource : ${nom}`, ...(i.reponse ? [`Profil : ${i.reponse}`] : [])], envoi });
  } catch (e) {
    console.error('Systeme.io', e);
    return false;
  }
  await suivi('Systeme.io', (sb, delai) => sb.from('ressources_inscrits').update({ systeme_le: new Date().toISOString() }).eq('ressource', i.ressource).eq('email', i.email).abortSignal(delai));
  return true;
}

export async function lireInscrits(slug?: string): Promise<{ inscrits: InscritRessource[]; erreur?: string }> {
  if (APERCU) return { inscrits: demo().filter((i) => !slug || i.ressource === slug) };
  const inscrits: InscritRessource[] = [];
  for (let de = 0; ; de += 1000) {
    let q = supabaseAdmin().from('ressources_inscrits').select('*').order('cree_le', { ascending: false }).order('email').range(de, de + 999);
    if (slug) q = q.eq('ressource', slug);
    const { data, error } = await q;
    if (error) {
      console.error('Lecture ressources', error);
      return { inscrits, erreur: 'La liste des inscrits ne répond pas. Réessaie dans une minute.' };
    }
    inscrits.push(...(data as InscritRessource[]));
    if (data.length < 1000) return { inscrits };
  }
}

// Aperçu local uniquement (captures).
function demo(): InscritRessource[] {
  const profils = ['Dirigeant', 'Indépendant', 'Salarié', 'Salarié', 'Indépendant', 'Autre'];
  return ['Léa', 'Thomas', 'Sarah', 'Karim', 'Julie', 'Antoine', 'Inès', 'Maxime', 'Camille', 'Yanis', 'Clara', 'Hugo'].map((prenom, n) => {
    const d = new Date(Date.now() - n * n * 3600000 * 2.1).toISOString();
    return { ressource: 'anti-complaisance', email: `exemple${n + 1}@example.com`, prenom, reponse: profils[n % 6], cree_le: d, envoye_le: d, systeme_le: n > 1 ? d : null };
  });
}
