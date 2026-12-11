import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { stripe } from '@/lib/stripe';
import { envoyerMail } from '@/lib/brevo';
import { mailAlerteVente, mailBienvenue } from '@/lib/mails';
import { siteUrl } from '@/lib/env';
import { APERCU } from '@/lib/apercu';
import { produit as trouverProduit, PRODUITS, toutesLesLecons } from '@/lib/catalogue';
import { formation } from '@/lib/contenu';
import { estAdmin } from '@/lib/admin';
import { infosVente } from '@/lib/reglages';
import { lienAcces } from '@/lib/lien-acces';

export async function creerCompte(email: string) {
  const admin = supabaseAdmin();
  const { error } = await admin.auth.admin.createUser({ email, email_confirm: true });
  if (error && error.code !== 'email_exists' && !/already/i.test(error.message)) throw error;
  const { data, error: e2 } = await admin.auth.admin.generateLink({ type: 'magiclink', email });
  if (e2 || !data.user) throw e2 ?? new Error('Compte introuvable');
  return data.user.id;
}

// Jeton de connexion à usage unique (un nouveau jeton annule le précédent).
export async function jetonConnexion(email: string) {
  const admin = supabaseAdmin();
  const { data, error: e2 } = await admin.auth.admin.generateLink({ type: 'magiclink', email });
  if (e2 || !data.user) throw e2 ?? new Error('Lien impossible à générer');
  return { userId: data.user.id, tokenHash: data.properties.hashed_token };
}

export function lienConnexion(tokenHash: string, suite = '/espace') {
  const p = new URLSearchParams({ t: tokenHash, suite });
  return `${siteUrl()}/auth/confirmer?${p.toString()}`;
}

// Donne accès à un ou plusieurs produits (achat Stripe, ou commande gratuite avec un coupon à 100 %).
// Sans doublon : la clé (session, produit) est unique.
export async function accorderAcces(a: {
  email: string;
  nom?: string | null;
  pays?: string | null;
  session: string;
  paiement?: string | null;
  lignes: { produit: string; nom?: string; montant: number }[];
  devise?: string | null;
  coupon?: string | null;
  remise?: number;
  facture?: string | null;
}) {
  const email = a.email.trim().toLowerCase();
  const userId = await creerCompte(email);
  const admin = supabaseAdmin();
  const lignes = a.lignes.filter((l) => trouverProduit(l.produit));
  const { data: insere, error } = await admin
    .from('achats')
    .upsert(
      lignes.map((l, i) => ({
        user_id: userId,
        email,
        produit: l.produit,
        stripe_session: a.session,
        stripe_paiement: a.paiement ?? null,
        montant: l.montant,
        devise: a.devise ?? 'eur',
        nom: a.nom ?? null,
        pays: a.pays ?? null,
        coupon: i === 0 ? (a.coupon ?? null) : null,
        remise: i === 0 ? (a.remise ?? 0) : 0,
        facture: a.facture ?? null,
      })),
      { onConflict: 'stripe_session,produit', ignoreDuplicates: true },
    )
    .select('id');
  if (error) throw error;
  const nouveau = (insere?.length ?? 0) > 0;

  // Audience : l'acheteur est (ou reste) dans les contacts.
  await admin
    .from('contacts')
    .upsert({ email, prenom: (a.nom || '').split(' ')[0] || null, source: 'achat', produit: lignes[0]?.produit, vu_le: new Date().toISOString() }, { onConflict: 'email' })
    .then(({ error: e }) => e && console.error('Contact', e));

  if (nouveau) {
    if (a.coupon) await admin.rpc('utiliser_coupon', { c: a.coupon }).then(({ error: e }) => e && console.error('Coupon', e));
    await envoyerMailAcces(email, lignes.map((l) => l.produit), a.nom).catch((e) => console.error('Mail de bienvenue', e));
    if (!a.session.startsWith('offert_')) await envoyerAlerteVente({ ...a, email, lignes }).catch((e) => console.error('Alerte vente', e));
  }
  return { email, userId, produit: lignes[0]?.produit, nouveau };
}

// Mail interne à Julien à chaque nouvelle vente. Destinataires : ALERTE_VENTES, sinon ADMIN_EMAILS (variables Vercel).
async function envoyerAlerteVente(a: { email: string; nom?: string | null; pays?: string | null; paiement?: string | null; lignes: { produit: string; nom?: string; montant: number }[]; coupon?: string | null }) {
  const dest = (process.env.ALERTE_VENTES || process.env.ADMIN_EMAILS || '').split(',').map((x) => x.trim()).filter(Boolean);
  if (dest.length === 0) return;
  const lignes = a.lignes.map((l) => ({ nom: trouverProduit(l.produit)?.nom ?? l.nom ?? l.produit, montant: l.montant }));
  const m = mailAlerteVente({
    email: a.email,
    nom: a.nom,
    pays: a.pays,
    lignes,
    total: lignes.reduce((t, l) => t + l.montant, 0),
    coupon: a.coupon,
    lienStripe: a.paiement ? `https://dashboard.stripe.com/payments/${a.paiement}` : null,
  });
  for (const d of dest) await envoyerMail({ a: d, sujet: m.sujet, html: m.html, texte: m.texte });
}

// Première leçon d'une formation (« Bienvenue ») : c'est là qu'arrive un nouvel acheteur.
export async function premiereLecon(slug: string) {
  const p = trouverProduit(slug);
  if (!p) return `/espace`;
  try {
    const l = toutesLesLecons(await formation(p))[0];
    return l ? `/espace/${slug}/${l.slug}` : `/espace/${slug}`;
  } catch {
    return `/espace/${slug}`;
  }
}

// Mail d'accès (après l'achat, ou renvoyé depuis la page de remerciement).
export async function envoyerMailAcces(email: string, produits: string[], nom?: string | null) {
  const noms = produits.map((s) => trouverProduit(s)?.nom ?? 'Offre').join(' + ');
  const prenom = (nom || '').split(' ')[0];
  const m = mailBienvenue({ prenom, produit: noms, lien: lienAcces(email, await premiereLecon(produits[0])) });
  await envoyerMail({ a: email, nom: nom || undefined, sujet: m.sujet, html: m.html, texte: m.texte });
}

// Le compte a-t-il choisi un mot de passe ? (drapeau posé quand il le crée ou s'en sert)
export function aUnMdp(user: { user_metadata?: Record<string, unknown> } | null | undefined) {
  return Boolean(user?.user_metadata?.mdp);
}

// Enregistre un achat payé (appelé par le webhook Stripe ET par la page merci : sans doublon).
export async function enregistrerAchat(sessionId: string) {
  const s = await stripe().checkout.sessions.retrieve(sessionId, { expand: ['line_items.data.price.product'] });
  if (s.payment_status !== 'paid') return null;
  const email = (s.customer_details?.email || s.customer_email || '').trim().toLowerCase();
  const principal = s.metadata?.produit;
  if (!email || !principal || !trouverProduit(principal)) throw new Error(`Session incomplète : ${sessionId}`);

  const lignes: { produit: string; nom?: string; montant: number }[] = [];
  for (const li of s.line_items?.data ?? []) {
    const prod = li.price?.product;
    const objet = prod && typeof prod === 'object' && !('deleted' in prod && prod.deleted) ? (prod as { name?: string; metadata?: Record<string, string> }) : undefined;
    const slug = objet?.metadata?.produit;
    if (slug) lignes.push({ produit: slug, nom: objet?.name, montant: li.amount_total });
  }
  if (lignes.length === 0) lignes.push({ produit: principal, montant: s.amount_total ?? 0 });
  lignes.sort((a, b) => (a.produit === principal ? -1 : b.produit === principal ? 1 : 0));

  const r = await accorderAcces({
    email,
    nom: s.customer_details?.name,
    pays: s.customer_details?.address?.country,
    session: s.id,
    paiement: typeof s.payment_intent === 'string' ? s.payment_intent : s.payment_intent?.id,
    lignes,
    devise: s.currency,
    coupon: s.metadata?.coupon || null,
    remise: Number(s.metadata?.remise || 0),
    facture: typeof s.invoice === 'string' ? s.invoice : s.invoice?.id,
  });
  return { ...r, creeLe: s.created };
}

// Formations ouvertes à un compte : ses achats, les bonus qui vont avec,
// et tout le catalogue pour l'admin (ADMIN_EMAILS).
export async function mesProduits(userId: string, email?: string | null): Promise<string[]> {
  if (APERCU) return ['claude-360', 'fondamentaux-ia'];
  if (estAdmin(email)) return PRODUITS.map((p) => p.slug);
  const { data } = await supabaseAdmin().from('achats').select('produit, cree_le').eq('user_id', userId).eq('statut', 'actif');
  const achats = (data ?? []) as { produit: string; cree_le: string }[];
  const slugs = new Set(achats.map((a) => a.produit));
  for (const a of achats) {
    const p = trouverProduit(a.produit);
    for (const b of p?.bonus ?? []) {
      if (b.pendantLancement) {
        const fin = (await infosVente(p!)).finLancement;
        if (fin && new Date(a.cree_le) >= new Date(fin)) continue;
      }
      slugs.add(b.produit);
    }
  }
  return PRODUITS.map((p) => p.slug).filter((s) => slugs.has(s));
}

export async function aAcces(userId: string, slug: string, email?: string | null) {
  return (await mesProduits(userId, email)).includes(slug);
}
