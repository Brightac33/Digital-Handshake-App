import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const agreement = await prisma.agreement.findUnique({
      where: { id },
      include: {
        milestones: true,
        creator: {
          select: {
            firstName: true,
            lastName: true,
            kycStatus: true,
            handshakeScore: true,
          }
        }
      }
    });

    if (!agreement) {
      return NextResponse.json({ error: 'Agreement not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, agreement });
  } catch (error: any) {
    console.error('Failed to fetch agreement:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required to sign' }, { status: 400 });
    }

    const agreement = await prisma.agreement.update({
      where: { id },
      data: {
        status: 'ACTIVE',
        signatures: {
          create: {
            userId: userId,
          }
        }
      }
    });

    return NextResponse.json({ success: true, status: agreement.status });
  } catch (error: any) {
    console.error('Failed to sign agreement:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
