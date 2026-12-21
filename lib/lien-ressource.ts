import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { env, siteUrl } from '@/lib/env';
import { APERCU } from '@/lib/apercu';

// La page d'une ressource s'ouvre avec la clé contenue dans l'e-mail. Sans clé, on revient à la page de capture.
function cle(slug: string) {
  const secret = APERCU ? 'apercu' : process.env.ACCES_SECRET || env('SUPABASE_SERVICE_ROLE_KEY');
  return createHmac('sha256', secret).update(`ressource|${slug}`).digest('base64url').slice(0, 22);
}

export const lienRessource = (slug: string) => `${siteUrl()}/gratuit/${slug}/acces?cle=${cle(slug)}`;

export function cleValable(slug: string, recue: string) {
  const a = Buffer.from(cle(slug));
  const b = Buffer.from(recue);
  return a.length === b.length && timingSafeEqual(a, b);
}
