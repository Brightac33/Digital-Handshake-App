import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      title, 
      description, 
      value, 
      deadline, 
      recipientEmail, 
      milestones, 
      creatorId 
    } = body;

    if (!title || !creatorId || !recipientEmail) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const agreement = await prisma.agreement.create({
      data: {
        title,
        description,
        value: value ? parseFloat(value) : 0,
        deadline: deadline ? new Date(deadline) : null,
        creatorId,
        milestones: {
          create: milestones.map((m: any) => ({
            title: m.title,
            amount: parseFloat(m.amount) || 0,
          })),
        },
      },
      include: {
        milestones: true,
      },
    });

    const signingUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3002'}/handshake/${agreement.id}`;

    return NextResponse.json({ 
      success: true, 
      agreementId: agreement.id,
      signingUrl 
    });
  } catch (error: any) {
    console.error('Handshake creation failed:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    const userEmail = user?.email || '';

    const agreements = await prisma.agreement.findMany({
      where: {
        OR: [
          { creatorId: userId },
          { recipientEmail: userEmail }
        ]
      },
      include: {
        milestones: true,
        creator: {
          select: { firstName: true, lastName: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ success: true, agreements });
  } catch (error: any) {
    console.error('Failed to fetch handshakes:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
