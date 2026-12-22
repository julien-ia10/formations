'use server';
import { questionDe, ressource } from '@/lib/ressources';
import { inscrireRessource } from '@/lib/ressources-inscrits';
import { limiteAtteinte } from '@/lib/limite-envois';

export type Etat = { ok: boolean; message?: string; email?: string; prenom?: string; reponse?: string; accord?: boolean } | null;

export async function demander(_: Etat, form: FormData): Promise<Etat> {
  const r = ressource(String(form.get('ressource') || ''));
  const prenom = String(form.get('prenom') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  const email = String(form.get('email') || '').trim().toLowerCase().slice(0, 200);
  const reponse = String(form.get('reponse') || '');
  const accord = form.get('accord') === 'oui';
  const ko = (message: string): Etat => ({ ok: false, message, email, prenom, reponse, accord });

  if (!r) return ko('Cette ressource n’existe plus.');
  // Champ piège invisible : rempli = robot. On répond « ok » sans rien enregistrer.
  if (String(form.get('site') || '').trim()) return { ok: true, email };
  if (!prenom) return ko('Indique ton prénom.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ko('Vérifie ton adresse e-mail.');
  const q = questionDe(r);
  if (q && !q.choix.includes(reponse)) return ko('Choisis une réponse à la question.');

  if (!accord) return ko('Coche la case « J’accepte » pour recevoir la ressource.');

  const limite = await limiteAtteinte(email);
  if (limite === 'connexion') return ko('Trop de demandes depuis ta connexion. Réessaie dans 10 minutes.');
  if (limite === 'email') return ko('La ressource est déjà partie à cette adresse. Regarde dans les spams et dans l’onglet Promotions, ou réessaie dans 10 minutes.');

  try {
    await inscrireRessource(r, prenom, email, q ? reponse : null);
  } catch (e) {
    console.error('Ressource', e);
    return ko('L’e-mail n’est pas parti. Réessaie dans une minute.');
  }
  return { ok: true, email };
}
