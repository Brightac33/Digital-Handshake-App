import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { userId, institutionName, accountLast4 } = await request.json();

    if (!userId || !institutionName || !accountLast4) {
      return NextResponse.json({ error: 'Missing bank details' }, { status: 400 });
    }

    // Mock successful bank linking
    await prisma.user.update({
      where: { id: userId },
      data: { 
        bankLinked: true,
        kycStatus: 'TIER_3', // Full trust unlocked after bank linking
      },
    });

    return NextResponse.json({ success: true, message: `Linked to ${institutionName} (****${accountLast4})` });
  } catch (error: any) {
    return NextResponse.json({ error: 'Bank linking failed: ' + error.message }, { status: 500 });
  }
}
