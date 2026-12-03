import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { siteUrl } from '@/lib/env';

// Lien d'accès direct envoyé après l'achat : un clic et on est dans la formation.
// Signé côté serveur, valable 14 jours, réutilisable pendant ce délai.
const DUREE = 14 * 24 * 3600;

function cle() {
  const k = process.env.ACCES_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!k) throw new Error('ACCES_SECRET manquant');
  return k;
}

function signer(email: string, exp: number) {
  return createHmac('sha256', cle()).update(`acces|${email}|${exp}`).digest('base64url');
}

export function lienAcces(email: string, suite = '/espace') {
  const exp = Math.floor(Date.now() / 1000) + DUREE;
  const p = new URLSearchParams({ e: email, x: String(exp), s: signer(email, exp), suite });
  return `${siteUrl()}/acces?${p.toString()}`;
}

export function verifierLien(email: string, exp: string, sig: string): 'ok' | 'expire' | 'invalide' {
  const x = Number(exp);
  if (!email || !Number.isFinite(x) || !sig) return 'invalide';
  const attendu = Buffer.from(signer(email, x));
  const recu = Buffer.from(sig);
  if (attendu.length !== recu.length || !timingSafeEqual(attendu, recu)) return 'invalide';
  if (x < Date.now() / 1000) return 'expire';
  return 'ok';
}
