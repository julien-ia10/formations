import { env } from '@/lib/env';

// Envoi d'un mail transactionnel : HTML très léger + version texte brut (meilleure délivrabilité).
export async function envoyerMail(opts: { a: string; nom?: string; sujet: string; html: string; texte: string }) {
  const expediteur = process.env.MAIL_EXPEDITEUR || 'bonjour@julienmassey.com';
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env('BREVO_API_KEY'), 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: 'Julien Massey', email: expediteur },
      replyTo: { name: 'Julien Massey', email: expediteur },
      to: [{ email: opts.a, ...(opts.nom ? { name: opts.nom } : {}) }],
      subject: opts.sujet,
      htmlContent: opts.html,
      textContent: opts.texte,
      tags: ['transactionnel'],
    }),
  });
  if (!r.ok) throw new Error(`Brevo ${r.status} : ${await r.text()}`);
}
