/**
 * POST /api/payments/webhook
 *
 * Stripe webhook handler for payment events
 */

import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import Stripe from 'stripe';
import { getPaymentBySessionId, updatePayment, updateBill } from '@/lib/db';
import { generatePacketForBill } from '@/lib/packetGenerator';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = headers();
    const signature = headersList.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'No signature provided' },
        { status: 400 }
      );
    }

    // Verify webhook signature
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      );
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;

        // Get billId from session
        const billId =
          session.client_reference_id || session.metadata?.billId;

        if (!billId) {
          console.error('No billId found in session');
          return NextResponse.json(
            { error: 'No billId found' },
            { status: 400 }
          );
        }

        // Find payment record
        const payment = await getPaymentBySessionId(session.id);

        if (!payment) {
          console.error('Payment record not found for session:', session.id);
          return NextResponse.json(
            { error: 'Payment not found' },
            { status: 404 }
          );
        }

        // Update payment status
        await updatePayment(payment.id, 'succeeded');

        // Update bill status
        await updateBill(billId, { status: 'paid' });

        // Generate packet asynchronously
        // Don't await - let it run in background
        generatePacketForBill(billId)
          .then(() => {
            console.log(`✓ Packet generated for bill ${billId}`);
          })
          .catch((error) => {
            console.error(`Failed to generate packet for bill ${billId}:`, error);
          });

        break;
      }

      case 'checkout.session.expired':
      case 'checkout.session.async_payment_failed': {
        const session = event.data.object as Stripe.Checkout.Session;

        const payment = await getPaymentBySessionId(session.id);

        if (payment) {
          await updatePayment(payment.id, 'failed');

          // Optionally update bill status back to analyzed
          await updateBill(payment.bill_id, { status: 'analyzed' });
        }

        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
