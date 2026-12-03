// Mode aperçu, uniquement en local (jamais sur Vercel) : pour faire des captures sans base de données.
export const APERCU = process.env.APERCU === '1' && !process.env.VERCEL;
export const APERCU_FAITES = ['telecharger-application', 'choisir-abonnement', 'chat-ou-code'];
