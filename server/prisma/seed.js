const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding data...');

  // Posts
  await prisma.post.createMany({
    data: [
      { content: 'Garage sale announcement - This Saturday at 123 Maple St!' },
      { content: 'Lost dog notice - Golden Retriever named "Buddy" last seen near the park.' },
      { content: 'Community meeting - Tuesday at 7 PM in the community center.' },
    ],
  });

  // Issues
  await prisma.issue.createMany({
    data: [
      { title: 'Broken streetlight', description: 'Corner of 4th and Oak is Pitch black.' },
      { title: 'Garbage overflow', description: 'Park bins haven\'t been emptied in a week.' },
    ],
  });

  // Tasks (Misaligned features)
  await prisma.task.createMany({
    data: [
      { title: 'Clean neighborhood park', assignedTo: 'John Doe', status: 'PENDING' },
      { title: 'Organize community meeting', assignedTo: 'Jane Smith', status: 'COMPLETED' },
    ],
  });

  await prisma.event.createMany({
    data: [
      { title: 'Saturday Park Cleanup', description: 'Bring gloves and help tidy the playground and walking path.', date: new Date('2026-09-05T09:00:00Z'), location: 'Maple Street Park' },
      { title: 'Community Potluck', description: 'Meet neighbors and bring a dish to share.', date: new Date('2026-09-12T18:30:00Z'), location: 'Community Center Hall' },
    ],
  });
  await prisma.recommendation.createMany({
    data: [
      { name: 'Oak Street Bicycle Repair', category: 'Repairs', description: 'Friendly local repair shop that handled a same-day flat-tire fix.' },
      { name: 'Green Basket Grocers', category: 'Groceries', description: 'A convenient independent grocer with fresh produce and refill staples.' },
    ],
  });

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
