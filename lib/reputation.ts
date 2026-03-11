import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface ReputationBreakdown {
  score: number;
  factors: {
    label: string;
    points: number;
    description: string;
    verified: boolean;
  }[];
}

export async function calculateHandshakeScore(userId: string): Promise<ReputationBreakdown> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      licenses: true,
      createdAgreements: {
        where: { status: 'COMPLETED' }
      },
      signedAgreements: {
        where: { agreement: { status: 'COMPLETED' } }
      }
    }
  });

  if (!user) {
    return {
      score: 75,
      factors: [{
        label: 'New Profile',
        points: 0,
        description: 'Complete onboarding to build your score.',
        verified: false
      }]
    };
  }

  let score = 75; // Initial Neutral Trust
  const factors = [];

  // KYC Factor (Max +10)
  const kycWeight = user.kycStatus === 'TIER_3' ? 10 : user.kycStatus === 'TIER_2' ? 5 : 0;
  score += kycWeight;
  factors.push({
    label: 'Identity Verification',
    points: kycWeight,
    description: user.kycStatus === 'TIER_3' ? 'ID Verified + Bank Linked' : 'Basic Verification',
    verified: user.kycStatus === 'TIER_3'
  });

  // Banking Factor (Max +5)
  const bankingWeight = user.bankLinked ? 5 : 0;
  score += bankingWeight;
  factors.push({
    label: 'Escrow Ready',
    points: bankingWeight,
    description: user.bankLinked ? 'Secure Payments Enabled' : 'Bank not yet linked',
    verified: user.bankLinked
  });

  // Professional Licenses (Max +15)
  const licenseWeight = Math.min(user.licenses.length * 5, 15);
  score += licenseWeight;
  factors.push({
    label: 'Professional Licensing',
    points: licenseWeight,
    description: `${user.licenses.length} Verified Licenses on file`,
    verified: user.licenses.length > 0
  });

  // Completion Factor (Max +30, -50 for disputes)
  const totalCompletions = user.createdAgreements.length + user.signedAgreements.length;
  const completionWeight = Math.min(totalCompletions * 2, 30);
  score += completionWeight;
  factors.push({
    label: 'Transaction History',
    points: completionWeight,
    description: `${totalCompletions} successful digital handshakes`,
    verified: totalCompletions > 0
  });

  // Clamp score between 0 and 100
  score = Math.min(Math.max(score, 0), 100);

  return { score: Math.round(score), factors };
}
