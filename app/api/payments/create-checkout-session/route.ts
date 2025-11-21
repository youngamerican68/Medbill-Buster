/**
 * POST /api/payments/create-checkout-session
 *
 * Creates a Stripe Checkout session for payment
 */

import { NextRequest, NextResponse } from 'next/server';
import { getBill, createPayment, updateBill } from '@/lib/db';
import Stripe from 'stripe';

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
});

const PACKET_PRICE = 99_00; // $99.00 in cents

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { billId } = body;

    if (!billId) {
      return NextResponse.json(
        { error: 'billId is required' },
        { status: 400 }
      );
    }

    // Load bill to verify it exists and is analyzed
    const bill = await getBill(billId);
    if (!bill) {
      return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
    }

    if (bill.status !== 'analyzed' && bill.status !== 'payment_pending') {
      return NextResponse.json(
        { error: 'Bill must be analyzed before payment' },
        { status: 400 }
      );
    }

    // Check if already paid
    if (bill.status === 'paid' || bill.status === 'packet_generated') {
      return NextResponse.json(
        { error: 'Bill has already been paid' },
        { status: 400 }
      );
    }

    // Create Stripe Checkout session
    // TODO: Set your actual domain in environment variables
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Medical Bill Negotiation Packet',
              description:
                'Complete analysis, negotiation letter, and phone script',
            },
            unit_amount: PACKET_PRICE,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${baseUrl}/packet/${billId}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/analysis/${billId}?canceled=true`,
      client_reference_id: billId, // Store billId to retrieve in webhook
      metadata: {
        billId, // Also in metadata for redundancy
      },
    });

    // Create payment record
    await createPayment(billId, session.id, PACKET_PRICE / 100);

    // Update bill status
    await updateBill(billId, { status: 'payment_pending' });

    return NextResponse.json({
      url: session.url,
      sessionId: session.id,
    });
  } catch (error) {
    console.error('Create checkout session error:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Failed to create checkout session',
      },
      { status: 500 }
    );
  }
}
