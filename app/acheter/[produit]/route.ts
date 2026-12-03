import { NextResponse, type NextRequest } from 'next/server';
import { produit, prixActuel } from '@/lib/catalogue';
import { stripe } from '@/lib/stripe';
import { siteUrl } from '@/lib/env';

export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest, ctx: { params: Promise<{ produit: string }> }) {
  const { produit: slug } = await ctx.params;
  const p = produit(slug);
  if (!p) return NextResponse.redirect(`${siteUrl()}/`, 303);
  try {
    const s = await stripe().checkout.sessions.create({
      mode: 'payment',
      locale: 'fr',
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'eur',
            unit_amount: prixActuel(p),
            tax_behavior: 'inclusive',
            product_data: { name: p.nom, description: p.accroche },
          },
        },
      ],
      automatic_tax: { enabled: process.env.STRIPE_TAX === 'on' },
      billing_address_collection: process.env.STRIPE_TAX === 'on' ? 'required' : 'auto',
      customer_creation: 'always',
      allow_promotion_codes: true,
      metadata: { produit: p.slug },
      payment_intent_data: { metadata: { produit: p.slug } },
      success_url: `${siteUrl()}/merci?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl()}${p.pageVente}`,
    });
    return NextResponse.redirect(s.url!, 303);
  } catch (e) {
    console.error('Création du paiement', e);
    // Secours : l'ancien lien de paiement, si défini.
    const secours = process.env[`SECOURS_${p.slug.replace(/-/g, '_').toUpperCase()}`];
    if (secours) return NextResponse.redirect(secours, 303);
    return new NextResponse('Le paiement est momentanément indisponible. Réessaie dans une minute.', { status: 503 });
  }
}
