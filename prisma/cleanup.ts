import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function cleanupTopics() {
  console.log("Starting DB Topic Cleanup...");

  const validSlugs = [
    "arrays", "strings", "linked-list", "stack-and-queue", 
    "searching-sorting", "matrix", "backtracking", "greedy", "bit-manipulation",
    "binary-trees", "graphs", "heap-hashing", 
    "dynamic-programming", "segment-trees"
  ];

  const topics = await prisma.topic.findMany();
  
  let deletedCount = 0;

  for (const t of topics) {
    if (!validSlugs.includes(t.slug)) {
      const qCount = await prisma.question.count({ where: { topicId: t.id }});
      if (qCount === 0) {
        console.log(`Deleting duplicate topic: ${t.name} (${t.slug})`);
        
        // Also delete any progress associated with this topic to satisfy FK constraints
        await prisma.topicProgress.deleteMany({
            where: { topicId: t.id }
        });

        await prisma.topic.delete({
          where: { id: t.id }
        });
        deletedCount++;
      } else {
        console.log(`WARNING: Topic ${t.slug} is invalid but has ${qCount} questions! Not deleting.`);
      }
    }
  }

  console.log(`Deleted ${deletedCount} duplicate topics.`);
  
  // Verify 14 topics remain
  const remaining = await prisma.topic.count();
  console.log(`Total topics remaining: ${remaining}`);
}

cleanupTopics().catch(console.error).finally(() => prisma.$disconnect());
