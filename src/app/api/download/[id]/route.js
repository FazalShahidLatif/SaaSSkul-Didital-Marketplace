export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(req, { params }) {
  const { id } = await params; // Product ID or Order ID

  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Authentication required');

    // 1. Verify that the user has a COMPLETED order for this product
    // Note: In a real app, you'd check based on order_id and product_id
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('*, products(file_path, name)')
      .eq('user_id', user.id)
      .eq('product_id', id)
      .eq('status', 'completed')
      .single();

    if (orderError || !order) {
      throw new Error('No valid purchase found for this asset.');
    }

    const filePath = order.products.file_path;

    // 2. Generate secure access (Signed URL if using Supabase Storage)
    // If it's an external link, we redirect safely
    if (filePath.startsWith('http')) {
       return NextResponse.redirect(filePath);
    }

    // If it's a internal storage path, generate a signed URL
    const { data: signedUrlData, error: signedUrlError } = await supabase.storage
      .from('products')
      .createSignedUrl(filePath, 3600); // 1 hour expiry

    if (signedUrlError) throw signedUrlError;

    return NextResponse.json({ url: signedUrlData.signedUrl });
  } catch (error) {
    console.error('Download error:', error);
    return NextResponse.json({ error: error.message }, { status: 403 });
  }
}
