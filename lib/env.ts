export function env(nom: string): string {
  const v = process.env[nom];
  if (!v) throw new Error(`Variable d'environnement manquante : ${nom}`);
  return v;
}

export function siteUrl() {
  return (process.env.SITE_URL || 'https://julienmassey.com').replace(/\/$/, '');
}
