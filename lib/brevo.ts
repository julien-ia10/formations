import { env } from '@/lib/env';

export async function envoyerModele(opts: {
  a: string;
  nom?: string;
  modele: number;
  params: Record<string, string>;
}) {
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env('BREVO_API_KEY'), 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      templateId: opts.modele,
      to: [{ email: opts.a, ...(opts.nom ? { name: opts.nom } : {}) }],
      params: opts.params,
    }),
  });
  if (!r.ok) throw new Error(`Brevo ${r.status} : ${await r.text()}`);
}
