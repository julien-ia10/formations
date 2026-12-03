import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { stripe } from '@/lib/stripe';
import { envoyerModele } from '@/lib/brevo';
import { siteUrl } from '@/lib/env';
import { APERCU } from '@/lib/apercu';
import { produit as trouverProduit } from '@/lib/catalogue';

async function creerCompte(email: string) {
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

// Enregistre un achat payé (appelé par le webhook Stripe ET par la page merci : sans doublon).
export async function enregistrerAchat(sessionId: string) {
  const s = await stripe().checkout.sessions.retrieve(sessionId);
  if (s.payment_status !== 'paid') return null;
  const email = (s.customer_details?.email || s.customer_email || '').trim().toLowerCase();
  const slug = s.metadata?.produit;
  if (!email || !slug || !trouverProduit(slug)) throw new Error(`Session incomplète : ${sessionId}`);

  const userId = await creerCompte(email);
  const admin = supabaseAdmin();
  const { data: insere, error } = await admin
    .from('achats')
    .upsert(
      {
        user_id: userId,
        email,
        produit: slug,
        stripe_session: s.id,
        stripe_paiement: typeof s.payment_intent === 'string' ? s.payment_intent : s.payment_intent?.id,
        montant: s.amount_total,
        devise: s.currency,
      },
      { onConflict: 'stripe_session', ignoreDuplicates: true },
    )
    .select('id');
  if (error) throw error;
  const nouveau = (insere?.length ?? 0) > 0;

  if (nouveau) {
    const p = trouverProduit(slug)!;
    const prenom = (s.customer_details?.name || '').split(' ')[0];
    const modele = Number(process.env.BREVO_TEMPLATE_BIENVENUE || process.env.BREVO_TEMPLATE_CONNEXION);
    // Pas de jeton dans ce mail (il expirerait) : il mène à la page de connexion, e-mail pré-rempli.
    await envoyerModele({
      a: email,
      nom: s.customer_details?.name || undefined,
      modele,
      params: { prenom, produit: p.nom, lien: `${siteUrl()}/connexion?email=${encodeURIComponent(email)}` },
    }).catch((e) => console.error('Mail de bienvenue', e));
  }
  return { email, userId, produit: slug, creeLe: s.created };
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
