import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, type, identifier, state, expiry } = body;

    if (!userId || !type || !identifier) {
      return NextResponse.json({ error: 'Missing license details' }, { status: 400 });
    }

    const license = await prisma.license.create({
      data: {
        userId,
        type,
        identifier,
        state,
        expiry: expiry ? new Date(expiry) : null,
      },
    });

    // Update KYC status if professional info is provided
    await prisma.user.update({
      where: { id: userId },
      data: { kycStatus: 'TIER_2' },
    });

    return NextResponse.json({ success: true, licenseId: license.id });
  } catch (error: any) {
    return NextResponse.json({ error: 'Licensing failed: ' + error.message }, { status: 500 });
  }
}
