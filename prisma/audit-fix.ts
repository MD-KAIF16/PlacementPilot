import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function runAudit() {
  console.log("Starting DB Audit & Fix...");

  const users = await prisma.user.findMany();
  
  for (const user of users) {
    const userId = user.id;
    console.log(`Auditing User: ${user.email} (${userId})`);

    // 1. Recalculate TopicProgress
    const topicProgresses = await prisma.topicProgress.findMany({
      where: { userId }
    });

    for (const tp of topicProgresses) {
      const topicId = tp.topicId;

      const solvedCount = await prisma.questionProgress.count({
        where: {
          userId,
          question: { topicId },
          status: "SOLVED"
        }
      });

      const attemptedCount = await prisma.questionProgress.count({
        where: {
          userId,
          question: { topicId },
          status: { in: ["ATTEMPTED", "SOLVED", "REVISION_NEEDED"] }
        }
      });

      if (tp.solvedQuestions !== solvedCount || tp.totalAttempted !== attemptedCount) {
        console.log(`Fixing TopicProgress ${topicId}: Solved ${tp.solvedQuestions} -> ${solvedCount}, Attempted ${tp.totalAttempted} -> ${attemptedCount}`);
        await prisma.topicProgress.update({
          where: { id: tp.id },
          data: {
            solvedQuestions: solvedCount,
            totalAttempted: attemptedCount
          }
        });
      }
    }

    // 2. Recalculate ProfileStats
    const totalSolved = await prisma.questionProgress.count({
      where: {
        userId,
        status: "SOLVED"
      }
    });

    const profileStats = await prisma.profileStats.findUnique({
      where: { userId }
    });

    if (profileStats && profileStats.totalSolved !== totalSolved) {
      console.log(`Fixing ProfileStats for User: Solved ${profileStats.totalSolved} -> ${totalSolved}`);
      await prisma.profileStats.update({
        where: { userId },
        data: { totalSolved }
      });
    }

    // 3. Delete orphaned revisions
    const allPendingRevisions = await prisma.revisionSchedule.findMany({
      where: { userId, completed: false }
    });

    let deletedRevisions = 0;
    for (const rev of allPendingRevisions) {
      const qp = await prisma.questionProgress.findUnique({
        where: { userId_questionId: { userId, questionId: rev.questionId } }
      });

      if (!qp || qp.status !== "SOLVED") {
        await prisma.revisionSchedule.delete({ where: { id: rev.id } });
        deletedRevisions++;
      }
    }
    
    // Deduplicate revisions: if a user has multiple uncompleted revisions for the same stage
    const revs = await prisma.revisionSchedule.findMany({
      where: { userId, completed: false }
    });
    const seen = new Set();
    for (const rev of revs) {
      const key = `${rev.questionId}_${rev.stage}`;
      if (seen.has(key)) {
        await prisma.revisionSchedule.delete({ where: { id: rev.id } });
        deletedRevisions++;
      } else {
        seen.add(key);
      }
    }

    if (deletedRevisions > 0) {
      console.log(`Deleted ${deletedRevisions} invalid or duplicate pending revisions.`);
    }
  }

  console.log("Audit & Fix Complete!");
}

runAudit()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
