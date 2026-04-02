export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { supabase } from '@/lib/supabase';
import { calculatePrice } from '@/lib/pricing';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

export async function POST(req) {
  try {
    const { email, name, vatNumber, taxId, affiliateCode, productId, userId } = await req.json();

    // 1. Fetch Product Details
    const { data: product, error: productError } = await supabase
      .from('products')
      .select('*')
      .eq('id', productId)
      .single();

    if (productError || !product) throw new Error('Product not found');

    // 2. Fetch User Profile (if logged in)
    let userProfile = null;
    if (userId) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      userProfile = profile;
    }

    // 3. Calculate Dynamic Price
    const finalPrice = calculatePrice(userProfile, product);

    // 4. Create a partial order record in Supabase (Pending status)
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        customer_email: email,
        customer_name: name,
        product_id: productId,
        amount: finalPrice,
        currency: 'USD',
        status: 'pending',
        vat_number: vatNumber,
        tax_id: taxId,
        user_id: userId
      })
      .select()
      .single();

    if (orderError) throw orderError;

    // 5. Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: product.name,
              metadata: {
                productId: productId,
                orderId: order.id
              }
            },
            unit_amount: Math.round(finalPrice * 100), // Stripe uses cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/order-success/${order.id}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout`,
      metadata: {
        orderId: order.id,
        affiliateCode: affiliateCode
      }
    });

    // 6. Update order with Stripe session ID
    await supabase
      .from('orders')
      .update({ stripe_session_id: session.id })
      .eq('id', order.id);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
