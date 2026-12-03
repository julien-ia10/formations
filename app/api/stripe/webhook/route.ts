import { NextResponse, type NextRequest } from 'next/server';
import type Stripe from 'stripe';
import { stripe } from '@/lib/stripe';
import { env } from '@/lib/env';
import { enregistrerAchat } from '@/lib/acces';
import { supabaseAdmin } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const corps = await req.text();
  let evt: Stripe.Event;
  try {
    evt = stripe().webhooks.constructEvent(corps, req.headers.get('stripe-signature') || '', env('STRIPE_WEBHOOK_SECRET'));
  } catch {
    return new NextResponse('Signature invalide', { status: 400 });
  }

  try {
    switch (evt.type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded':
        await enregistrerAchat(evt.data.object.id);
        break;
      case 'charge.refunded': {
        // Remboursement (garantie 14 jours) : l'accès est coupé.
        const charge = evt.data.object;
        const pi = typeof charge.payment_intent === 'string' ? charge.payment_intent : charge.payment_intent?.id;
        if (pi && charge.refunded) {
          await supabaseAdmin().from('achats').update({ statut: 'rembourse' }).eq('stripe_paiement', pi);
        }
        break;
      }
    }
  } catch (e) {
    console.error('Webhook Stripe', evt.type, e);
    return new NextResponse('Erreur', { status: 500 });
  }
  return NextResponse.json({ recu: true });
}
