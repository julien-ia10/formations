'use server';
import { after } from 'next/server';
import { questionDe, ressource } from '@/lib/ressources';
import { inscrireRessource, versSysteme } from '@/lib/ressources-inscrits';

export type Etat = { ok: boolean; message?: string; email?: string; prenom?: string; reponse?: string } | null;

export async function demander(_: Etat, form: FormData): Promise<Etat> {
  const r = ressource(String(form.get('ressource') || ''));
  const prenom = String(form.get('prenom') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  const email = String(form.get('email') || '').trim().toLowerCase().slice(0, 200);
  const reponse = String(form.get('reponse') || '');
  const ko = (message: string): Etat => ({ ok: false, message, email, prenom, reponse });

  if (!r) return ko('Cette ressource n’existe plus.');
  // Champ piège invisible : rempli = robot. On répond « ok » sans rien enregistrer.
  if (String(form.get('site') || '').trim()) return { ok: true, email };
  if (!prenom) return ko('Indique ton prénom.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ko('Vérifie ton adresse e-mail.');
  const q = questionDe(r);
  if (q && !q.choix.includes(reponse)) return ko('Choisis une réponse à la question.');

  try {
    await inscrireRessource(r, prenom, email, q ? reponse : null);
  } catch (e) {
    console.error('Ressource', e);
    return ko('L’e-mail n’est pas parti. Réessaie dans une minute.');
  }
  after(() => versSysteme({ ressource: r.slug, email, prenom, reponse: q ? reponse : null }));
  return { ok: true, email };
}
