import 'server-only';
import { headers } from 'next/headers';
import { checkRateLimit } from '@vercel/firewall';

// Limites d'envoi, comptées par le pare-feu Vercel sur 10 minutes. L'offre Vercel actuelle n'autorise qu'une règle :
// « ressources », 20 passages par clé. Les deux limites s'en servent avec un poids différent :
// - par connexion : 1 passage par demande, donc 20 demandes, car une même IP peut servir à beaucoup de monde (4G, bureau) ;
// - par boîte mail : 5 passages par demande, donc 4 demandes.
// Dans la règle, la clé de comptage doit être « header:x-vercel-rate-limit-key ». Avec « ip », tous les visiteurs partageraient un seul compteur.
const REGLE = 'ressources';
const POIDS_EMAIL = 5;
export type Limite = 'connexion' | 'email' | null;

// Une box ou un téléphone en IPv6 dispose de tout un bloc /64 : on compte le bloc, pas l'adresse.
function cleIp(ip: string) {
  if (!ip.includes(':') || ip.includes('.')) return ip;
  const [debut, fin] = ip.split('::');
  const a = debut ? debut.split(':') : [];
  const b = fin ? fin.split(':') : [];
  const tout = fin === undefined ? a : [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b];
  return tout.slice(0, 4).map((g) => g.toLowerCase().replace(/^0+(?=.)/, '')).join(':');
}

// nom+test@gmail.com et n.o.m@gmail.com arrivent dans la même boîte que nom@gmail.com.
function cleEmail(email: string) {
  const at = email.lastIndexOf('@');
  const domaine = email.slice(at + 1);
  const nom = email.slice(0, at).split('+')[0];
  return `${/^(gmail|googlemail)\.com$/.test(domaine) ? nom.replaceAll('.', '') : nom}@${domaine}`;
}

// Si le compteur ne répond pas, on laisse passer : mieux vaut un e-mail de trop qu'un inscrit perdu.
async function depasse(cle: string, h: Headers, poids = 1) {
  try {
    const passages = await Promise.all(Array.from({ length: poids }, () => checkRateLimit(REGLE, { headers: h, rateLimitKey: cle, timeout: 1500 })));
    const erreur = passages.find((p) => p.error)?.error;
    if (erreur) console.error('Limite d’envoi', erreur);
    return !erreur && passages.some((p) => p.rateLimited);
  } catch (e) {
    console.error('Limite d’envoi', e);
    return false;
  }
}

export async function limiteAtteinte(email: string): Promise<Limite> {
  if (process.env.NODE_ENV !== 'production') return null;
  const h = new Headers(await headers());
  const ip = h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0].trim();
  if (ip && (await depasse(`ip ${cleIp(ip)}`, h))) return 'connexion';
  return (await depasse(`email ${cleEmail(email)}`, h, POIDS_EMAIL)) ? 'email' : null;
}
