const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      id: 'mock-user-id',
      email: 'test@example.com',
      firstName: 'Test',
      lastName: 'User',
      kycStatus: 'TIER_3',
      bankLinked: true,
      handshakeScore: 85,
    },
  });
  console.log('Seed successful:', user);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
