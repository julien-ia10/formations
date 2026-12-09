'use server';
import { headers } from 'next/headers';
import { produit as trouverProduit } from '@/lib/catalogue';
import { infosVente, prixDuJour } from '@/lib/reglages';
import { MINIMUM_STRIPE, remiseDe, trouverCoupon } from '@/lib/coupons';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { stripe } from '@/lib/stripe';
import { siteUrl } from '@/lib/env';
import { accorderAcces } from '@/lib/acces';
import { lienAcces } from '@/lib/lien-acces';
import { APERCU } from '@/lib/apercu';
import { offresDe } from '@/lib/offres';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type Verif = { ok: true; code: string; remise: number; libelle: string } | { ok: false; message: string };

export async function verifierCode(slug: string, code: string): Promise<Verif> {
  const p = trouverProduit(slug);
  if (!p) return { ok: false, message: 'Produit introuvable.' };
  const r = await trouverCoupon(code, slug);
  if (!r.ok) return { ok: false, message: r.raison };
  const prix = prixDuJour(await infosVente(p));
  let remise = remiseDe(r.coupon, prix);
  if (prix - remise > 0 && prix - remise < MINIMUM_STRIPE) remise = prix - MINIMUM_STRIPE;
  const libelle = r.coupon.type === 'pourcent' ? `-${r.coupon.valeur} %` : `-${(r.coupon.valeur / 100).toLocaleString('fr-FR')} €`;
  return { ok: true, code: r.coupon.code, remise, libelle };
}

export type Resultat = { url: string } | { erreur: string };

export async function commander(slug: string, form: FormData): Promise<Resultat> {
  const p = trouverProduit(slug);
  if (!p) return { erreur: 'Produit introuvable.' };
  const email = String(form.get('email') || '').trim().toLowerCase();
  if (!EMAIL.test(email)) return { erreur: 'Vérifie ton adresse e-mail.' };
  if (form.get('accord') !== 'oui') return { erreur: 'Coche la case pour accepter les conditions de vente.' };

  const infos = await infosVente(p);
  if (!infos.enVente) return { erreur: 'Ce produit n’est pas en vente pour le moment.' };
  const prix = prixDuJour(infos);

  // Tout e-mail saisi ici rejoint l'audience (commande commencée).
  if (!APERCU) {
    await supabaseAdmin()
      .from('contacts')
      .upsert({ email, source: 'commande', produit: p.slug, vu_le: new Date().toISOString() }, { onConflict: 'email', ignoreDuplicates: false })
      .then(({ error }) => error && console.error('Contact', error));
  }

  // Coupon (sur le produit principal).
  let remise = 0;
  let code: string | null = null;
  const saisi = String(form.get('code') || '');
  if (saisi.trim()) {
    const v = await verifierCode(slug, saisi);
    if (!v.ok) return { erreur: v.message };
    remise = v.remise;
    code = v.code;
  }

  const choisies = new Set(form.getAll('offres').map(String));
  const offres = (await offresDe(p.slug)).filter((o) => choisies.has(o.id));
  type Ligne = { slug: string; nom: string; description: string; image?: string; montant: number };
  const lignes: Ligne[] = [
    { slug: p.slug, nom: p.nom + (code ? ` (code ${code})` : ''), description: p.accroche, image: p.image, montant: prix - remise },
    ...offres.map((o) => ({ slug: o.slug, nom: o.nom, description: o.texte, image: o.image, montant: o.prix })),
  ];
  const total = lignes.reduce((t, l) => t + l.montant, 0);

  if (APERCU) return { url: '/connexion?attente=1' };

  // Commande gratuite (coupon à 100 %) : pas de Stripe, accès direct.
  if (total === 0) {
    const h = await headers();
    console.log('Commande gratuite', email, code, h.get('x-forwarded-for'));
    await accorderAcces({
      email,
      session: `gratuit_${crypto.randomUUID()}`,
      lignes: lignes.map((l) => ({ produit: l.slug, nom: l.nom, montant: 0 })),
      coupon: code,
      remise,
    });
    return { url: lienAcces(email, `/espace/${p.slug}`) };
  }

  try {
    const site = siteUrl();
    const s = await stripe().checkout.sessions.create({
      mode: 'payment',
      locale: 'fr',
      customer_email: email,
      line_items: lignes.map((l) => ({
        quantity: 1,
        price_data: {
          currency: 'eur',
          unit_amount: l.montant,
          tax_behavior: 'inclusive',
          product_data: {
            name: l.nom,
            ...(l.description ? { description: l.description.slice(0, 500) } : {}),
            images: l.image ? [l.image.startsWith('http') ? l.image : `${site}${l.image}`] : undefined,
            metadata: { produit: l.slug },
          },
        },
      })),
      automatic_tax: { enabled: process.env.STRIPE_TAX === 'on' },
      billing_address_collection: 'required',
      customer_creation: 'always',
      invoice_creation: {
        enabled: true,
        invoice_data: {
          description: `Formation en ligne : ${lignes.map((l) => l.nom).join(' + ')}`,
          footer: 'Merci pour ta confiance. Une question ? bonjour@julienmassey.com',
          metadata: { produit: p.slug },
        },
      },
      metadata: { produit: p.slug, produits: lignes.map((l) => l.slug).join(',').slice(0, 480), coupon: code ?? '', remise: String(remise) },
      payment_intent_data: { metadata: { produit: p.slug }, description: lignes.map((l) => l.nom).join(' + ') },
      success_url: `${site}/merci?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/commander/${p.slug}`,
    });
    return { url: s.url! };
  } catch (e) {
    console.error('Création du paiement', e);
    const secours = process.env[`SECOURS_${p.slug.replace(/-/g, '_').toUpperCase()}`];
    if (secours) return { url: secours };
    return { erreur: 'Le paiement est momentanément indisponible. Réessaie dans une minute.' };
  }
}
