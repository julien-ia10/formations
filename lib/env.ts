export function env(nom: string): string {
  const v = process.env[nom];
  if (!v) throw new Error(`Variable d'environnement manquante : ${nom}`);
  return v;
}

// Adresse du site. Sur un aperçu Vercel, on reste sur l'aperçu (sinon les liens des mails partent vers la prod).
export function siteUrl() {
  if (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_BRANCH_URL) return `https://${process.env.VERCEL_BRANCH_URL}`;
  return (process.env.SITE_URL || 'https://julienmassey.com').replace(/\/$/, '');
}
