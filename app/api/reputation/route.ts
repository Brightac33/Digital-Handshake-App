import { NextResponse } from 'next/server';
import { calculateHandshakeScore } from '@/lib/reputation';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const breakdown = await calculateHandshakeScore(userId);
    return NextResponse.json({ success: true, ...breakdown });
  } catch (error: any) {
    console.error('Reputation calculation failed:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
