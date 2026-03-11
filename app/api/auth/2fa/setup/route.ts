import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { generateTwoFactorSecret, getTwoFactorAuthUri, generateQrCodeDataUrl } from '@/lib/auth';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const secret = generateTwoFactorSecret();
    const otpAuthUri = getTwoFactorAuthUri(user.email, secret);
    const qrCode = await generateQrCodeDataUrl(otpAuthUri);

    await prisma.user.update({
      where: { id: userId },
      data: { twoFactorSecret: secret },
    });

    return NextResponse.json({ success: true, secret, qrCode });
  } catch (error: any) {
    return NextResponse.json({ error: '2FA setup failed: ' + error.message }, { status: 500 });
  }
}
