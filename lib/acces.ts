import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { stripe } from '@/lib/stripe';
import { envoyerMail } from '@/lib/brevo';
import { mailBienvenue } from '@/lib/mails';
import { siteUrl } from '@/lib/env';
import { APERCU } from '@/lib/apercu';
import { produit as trouverProduit } from '@/lib/catalogue';
import { lienAcces } from '@/lib/lien-acces';
import { offresParId } from '@/lib/offres';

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
  const lignes = a.lignes.filter((l) => trouverProduit(l.produit) || l.produit.startsWith('offre-'));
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
    const noms = lignes.map((l) => trouverProduit(l.produit)?.nom ?? l.nom ?? 'Offre').join(' + ');
    const prenom = (a.nom || '').split(' ')[0];
    // Offres livrées par lien (pas de formation à débloquer).
    const ids = lignes.filter((l) => l.produit.startsWith('offre-')).map((l) => l.produit.slice(6));
    const bonus = (await offresParId(ids)).filter((o) => o.lien).map((o) => ({ nom: o.nom, lien: o.lien! }));
    const m = mailBienvenue({ prenom, produit: noms, lien: lienAcces(email, `/espace/${lignes[0].produit}`), bonus });
    await envoyerMail({
      a: email,
      nom: a.nom || undefined,
      sujet: m.sujet,
      html: m.html,
      texte: m.texte,
    }).catch((e) => console.error('Mail de bienvenue', e));
  }
  return { email, userId, produit: lignes[0]?.produit, nouveau };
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

export async function aAcces(userId: string, slug: string) {
  if (APERCU) return true;
  const { data } = await supabaseAdmin()
    .from('achats')
    .select('id')
    .eq('user_id', userId)
    .eq('produit', slug)
    .eq('statut', 'actif')
    .limit(1);
  return (data?.length ?? 0) > 0;
}

export async function mesProduits(userId: string) {
  if (APERCU) return ['claude-360'];
  const { data } = await supabaseAdmin().from('achats').select('produit').eq('user_id', userId).eq('statut', 'actif');
  return [...new Set((data ?? []).map((a) => a.produit as string))];
}
