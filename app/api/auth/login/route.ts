import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { comparePassword, verifyTwoFactorToken } from '@/lib/auth';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { email, password, twoFactorToken } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const isPasswordValid = await comparePassword(password, user.passwordHash || '');
    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    // Check if 2FA is required
    if (user.twoFactorSecret) {
      if (!twoFactorToken) {
        return NextResponse.json({ 
          requiresTwoFactor: true, 
          message: '2FA token required' 
        }, { status: 200 });
      }

      const isTokenValid = verifyTwoFactorToken(twoFactorToken, user.twoFactorSecret);
      if (!isTokenValid) {
        return NextResponse.json({ error: 'Invalid 2FA token' }, { status: 401 });
      }
    }

    // In a real app, you would create a JWT or session cookie here
    return NextResponse.json({ 
      success: true, 
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        kycStatus: user.kycStatus,
        bankLinked: user.bankLinked,
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Login failed: ' + error.message }, { status: 500 });
  }
}
