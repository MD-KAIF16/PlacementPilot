import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function checkTopics() {
  const topics = await prisma.topic.findMany();
  console.log("TOPICS:");
  for (const t of topics) {
    const qCount = await prisma.question.count({ where: { topicId: t.id }});
    console.log(`- ${t.name} (${t.slug}): ${qCount} questions`);
  }
}

checkTopics().catch(console.error).finally(() => prisma.$disconnect());
