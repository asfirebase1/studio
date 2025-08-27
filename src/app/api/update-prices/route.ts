// src/app/api/update-prices/route.ts
import { NextResponse } from 'next/server';
import { fetchAndCacheDieselPrices } from '@/lib/price-service';

// It is recommended to secure this endpoint with a secret, 
// so that only authorized services can trigger it.
// For example, by checking a secret in the request headers:
// const secret = request.headers.get('x-update-secret');
// if (secret !== process.env.UPDATE_SECRET) {
//   return new NextResponse('Unauthorized', { status: 401 });
// }

export async function POST() {
  try {
    await fetchAndCacheDieselPrices();
    return NextResponse.json({ success: true, message: 'Diesel prices updated successfully.' });
  } catch (error) {
    console.error('Failed to update diesel prices:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return new NextResponse(JSON.stringify({ success: false, message: errorMessage }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
