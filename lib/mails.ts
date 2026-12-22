// Mails transactionnels : sobres, presque du texte, un seul lien. Couleur : bleu-violet #544AE6.
const BLEU = '#544AE6';

function echapper(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function gabarit(lignes: string[], bouton: { texte: string; lien: string }, apres: string[]) {
  const p = (t: string) => `<p style="margin:0 0 16px">${t}</p>`;
  const l = echapper(bouton.lien);
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="max-width:520px;margin:0 auto;padding:32px 20px;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#1a1a1a">
${lignes.map(p).join('\n')}
<p style="margin:24px 0"><a href="${l}" style="display:inline-block;background:${BLEU};color:#ffffff;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:8px">${echapper(bouton.texte)}</a></p>
${apres.map(p).join('\n')}
<p style="margin:0 0 16px;font-size:14px;color:#6b6b7b">Le bouton ne marche pas ? Copie ce lien :<br><a href="${l}" style="color:${BLEU};word-break:break-all">${l}</a></p>
<p style="margin:24px 0 0">Julien</p>
</div>
</body></html>`;
}

export function mailConnexion(lien: string) {
  const sujet = 'Ton lien de connexion';
  const html = gabarit(
    ['Salut,', 'Voici ton lien pour te connecter à ta formation. Pas de mot de passe à retenir.'],
    { texte: 'Me connecter', lien },
    ['Ce lien est valable 1 heure et ne marche qu’une fois. Tu n’as rien demandé ? Ignore ce mail.'],
  );
  const texte = `Salut,

Voici ton lien pour te connecter à ta formation. Pas de mot de passe à retenir.

${lien}

Ce lien est valable 1 heure et ne marche qu’une fois. Tu n’as rien demandé ? Ignore ce mail.

Julien`;
  return { sujet, html, texte };
}

export function mailBienvenue(opts: { prenom?: string; produit: string; lien: string; bonus?: { nom: string; lien: string }[] }) {
  const bonus = opts.bonus ?? [];
  const prenom = (opts.prenom || '').trim();
  const sujet = prenom ? `Merci ${prenom}, voici l’accès à ta formation` : 'Merci, voici l’accès à ta formation';
  const html = gabarit(
    [
      prenom ? `Merci ${echapper(prenom)} !` : 'Merci !',
      `Ton accès à <strong>${echapper(opts.produit)}</strong> est prêt. Clique sur le bouton pour l’ouvrir :`,
    ],
    { texte: 'Accéder à la formation', lien: opts.lien },
    [
      'Pas encore de compte chez moi ? On te demandera simplement de créer ton mot de passe, pour te reconnecter la prochaine fois. Ensuite, ta formation s’ouvre directement.',
      'Ce bouton marche pendant 14 jours. Après, connecte-toi sur julienmassey.com/connexion avec ton e-mail et ton mot de passe.',
      ...bonus.map((b) => `${echapper(b.nom)} : <a href="${echapper(b.lien)}" style="color:${BLEU}">${echapper(b.lien)}</a>`),
      'Si tu as payé, ta facture arrive dans un mail séparé. Une question ? Réponds simplement à ce mail.',
    ],
  );
  const texte = `${prenom ? `Merci ${prenom} !` : 'Merci !'}

Ton accès à ${opts.produit} est prêt. Ouvre-le ici :
${opts.lien}

Pas encore de compte chez moi ? On te demandera simplement de créer ton mot de passe, pour te reconnecter la prochaine fois. Ensuite, ta formation s’ouvre directement.

Ce lien marche pendant 14 jours. Après, connecte-toi sur julienmassey.com/connexion avec ton e-mail et ton mot de passe.
${bonus.map((b) => `\n${b.nom} : ${b.lien}\n`).join('')}
Si tu as payé, ta facture arrive dans un mail séparé. Une question ? Réponds simplement à ce mail.

Julien`;
  return { sujet, html, texte };
}

// Alerte interne à chaque vente (pour Julien) : texte simple, lien vers Stripe.
export function mailAlerteVente(v: {
  email: string;
  nom?: string | null;
  pays?: string | null;
  lignes: { nom: string; montant: number }[];
  total: number;
  coupon?: string | null;
  lienStripe?: string | null;
}) {
  const e = (c: number) => (c / 100).toLocaleString('fr-FR', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';
  const produits = v.lignes.map((l) => l.nom).join(' + ');
  const sujet = `Nouvelle vente : ${produits} (${e(v.total)})`;
  const infos = [
    `Client : ${v.nom ? `${v.nom} · ` : ''}${v.email}${v.pays ? ` (${v.pays})` : ''}`,
    ...v.lignes.map((l) => `${l.nom} : ${e(l.montant)}`),
    `Total : ${e(v.total)}${v.coupon ? ` (code ${v.coupon})` : ''}`,
  ];
  const lien = v.lienStripe || 'https://julienmassey.com/admin/ventes';
  const html = gabarit(
    ['Nouvelle vente 🎉', ...infos.map(echapper)],
    { texte: v.lienStripe ? 'Voir le paiement dans Stripe' : 'Voir les ventes', lien },
    [`Toutes les ventes : <a href="https://julienmassey.com/admin/ventes" style="color:${BLEU}">julienmassey.com/admin/ventes</a>`],
  );
  const texte = `Nouvelle vente

${infos.join('\n')}

${lien}

Toutes les ventes : https://julienmassey.com/admin/ventes`;
  return { sujet, html, texte };
}

// Confirmation d'inscription à une liste d'attente (pas de bouton : rien à faire).
export function mailListeAttente(opts: { prenom?: string; produit: string }) {
  const prenom = (opts.prenom || '').trim();
  const sujet = `C’est noté : tu es sur la liste d’attente ${opts.produit}`;
  const lignes = [
    prenom ? `Salut ${prenom},` : 'Salut,',
    `C’est noté : tu es sur la liste d’attente de ${opts.produit}.`,
    'Le jour de l’ouverture, tu seras prévenu en premier, avec le prix de lancement.',
    'D’ici là, une question ou une fonctionnalité que tu veux absolument voir dans la formation ? Réponds simplement à ce mail, je lis tout.',
    'Julien',
  ];
  const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="max-width:520px;margin:0 auto;padding:32px 20px;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#1a1a1a">
${lignes.map((t) => `<p style="margin:0 0 16px">${echapper(t)}</p>`).join('\n')}
</div>
</body></html>`;
  return { sujet, html, texte: lignes.join('\n\n') };
}

// Envoi d'une ressource gratuite demandée sur /gratuit/….
export function mailRessource(opts: { prenom: string; nom: string; lien: string }) {
  const sujet = `Voici ta ressource : ${opts.nom}`;
  const avant = [`Salut ${opts.prenom},`, `Comme promis, voici ta ressource : ${opts.nom}.`];
  const apres = [
    'Garde ce mail : le lien reste valable, tu pourras y revenir quand tu veux.',
    'Une question, ou un résultat à me montrer ? Réponds simplement à ce mail.',
  ];
  const html = gabarit(avant.map(echapper), { texte: 'Ouvrir ma ressource', lien: opts.lien }, apres);
  const texte = [...avant, opts.lien, ...apres, 'Julien'].join('\n\n');
  return { sujet, html, texte };
}

// Mail interne à Julien : une des premières personnes vient de recevoir une ressource.
export function mailAlerteInscrit(opts: { ressource: string; prenom: string; email: string; reponse: string | null; rang: number; sur: number }) {
  const sujet = `Inscrit ${opts.rang} sur ${opts.sur} : ${opts.prenom} a demandé le ${opts.ressource}`;
  const avant = [`${opts.prenom} (${opts.email}) vient de s’inscrire. Le mail avec le lien est parti.`, ...(opts.reponse ? [`Profil : ${opts.reponse}`] : [])];
  const apres = [opts.rang >= opts.sur ? 'C’était la dernière alerte.' : `Tu seras prévenu jusqu’à la ${opts.sur}e personne.`];
  const lien = 'https://systeme.io/dashboard/contacts';
  const html = gabarit(avant.map(echapper), { texte: 'Voir mes contacts', lien }, apres);
  return { sujet, html, texte: [...avant, lien, ...apres].join('\n\n') };
}
