export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { supabase } from '@/lib/supabase';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

export async function POST(req) {
  try {
    const { productId, userId, email } = await req.json();

    // 1. Check if product exists and belongs to user
    const { data: product } = await supabase
      .from('products')
      .select('*')
      .eq('id', productId)
      .single();

    if (!product) throw new Error('Product not found');

    // 2. Create Stripe session for $4.99
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Certification Fee: ${product.name}`,
              description: 'Non-refundable product certification and review fee.'
            },
            unit_amount: 499, // $4.99 in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/vendor/dashboard?certification=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/vendor/product/${productId}`,
      metadata: {
        productId: productId,
        userId: userId,
        type: 'certification'
      }
    });

    // 3. Create pending certification payment record
    await supabase
      .from('certification_payments')
      .insert({
        product_id: productId,
        vendor_id: userId,
        stripe_session_id: session.id,
        amount: 4.99,
        status: 'pending'
      });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Certification fee error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
