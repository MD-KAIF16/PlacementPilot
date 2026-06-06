"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateQuestionStatus(questionId: string, newStatus: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { error: "Not authenticated" };
  const userId = (session.user as any).id;

  try {
    await prisma.$transaction(async (tx: any) => {
      // 1. Find existing progress
      const existingProgress = await tx.questionProgress.findUnique({
        where: { userId_questionId: { userId, questionId } }
      });
      const oldStatus = existingProgress?.status || "NOT_STARTED";

      if (oldStatus === newStatus && newStatus !== "TODO") {
        return; // No change
      }

      // 2. Upsert the new status
      await tx.questionProgress.upsert({
        where: { userId_questionId: { userId, questionId } },
        update: { 
          status: newStatus,
          completedAt: newStatus === "SOLVED" ? new Date() : null
        },
        create: {
          userId,
          questionId,
          status: newStatus,
          completedAt: newStatus === "SOLVED" ? new Date() : null
        },
      });

      // 3. Get Question to find Topic
      const question = await tx.question.findUnique({
        where: { id: questionId },
        select: { topicId: true }
      });

      if (!question) throw new Error("Question not found");

      // 4. Calculate diffs
      const wasSolved = oldStatus === "SOLVED";
      const isSolved = newStatus === "SOLVED";
      
      const wasAttempted = oldStatus !== "NOT_STARTED" && oldStatus !== "TODO";
      const isAttempted = newStatus !== "TODO" && newStatus !== "NOT_STARTED";

      let solvedDiff = 0;
      if (!wasSolved && isSolved) solvedDiff = 1;
      if (wasSolved && !isSolved) solvedDiff = -1;

      let attemptedDiff = 0;
      if (!wasAttempted && isAttempted) attemptedDiff = 1;
      if (wasAttempted && !isAttempted) attemptedDiff = -1;

      // 5. Update TopicProgress
      if (solvedDiff !== 0 || attemptedDiff !== 0) {
        await tx.topicProgress.upsert({
          where: { userId_topicId: { userId, topicId: question.topicId } },
          update: { 
            solvedQuestions: { increment: solvedDiff },
            totalAttempted: { increment: attemptedDiff }
          },
          create: {
            userId,
            topicId: question.topicId,
            solvedQuestions: Math.max(0, solvedDiff),
            totalAttempted: Math.max(0, attemptedDiff),
          }
        });
      }

      // 6. Update ProfileStats
      if (solvedDiff !== 0) {
        // Ensure ProfileStats exists
        await tx.profileStats.upsert({
          where: { userId },
          update: { totalSolved: { increment: solvedDiff } },
          create: {
            userId,
            totalSolved: Math.max(0, solvedDiff),
            rank: "Beginner",
            streak: 0
          }
        });
      }

      // 7. Track Activity
      if (newStatus !== "TODO") {
        await tx.dSAActivity.create({
          data: {
            userId,
            activityType: newStatus,
            questionId,
          }
        });
      }

      // 8. Handle Revision Schedules
      if (!wasSolved && isSolved) {
        // Create 5 revision stages
        const revisionDays = [1, 3, 7, 15, 30];
        for (let i = 0; i < revisionDays.length; i++) {
          const nextRevision = new Date();
          nextRevision.setDate(nextRevision.getDate() + revisionDays[i]);
          
          // Upsert to prevent unique constraint failures if it somehow existed
          const existing = await tx.revisionSchedule.findFirst({
            where: { userId, questionId, stage: i + 1 }
          });
          
          if (existing) {
            await tx.revisionSchedule.update({
              where: { id: existing.id },
              data: { nextRevision, completed: false }
            });
          } else {
            await tx.revisionSchedule.create({
              data: {
                userId,
                questionId,
                stage: i + 1,
                nextRevision
              }
            });
          }
        }
      } else if (wasSolved && !isSolved) {
        // If un-solved, delete pending revisions
        await tx.revisionSchedule.deleteMany({
          where: {
            userId,
            questionId,
            completed: false
          }
        });
      }
    });

    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    console.error("Failed to update question status:", error);
    return { error: "Failed to update question status" };
  }
}

export async function scheduleRevision(questionId: string, stage: number) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { error: "Not authenticated" };
  const userId = (session.user as any).id;

  const daysToAdd = stage === 1 ? 1 : stage === 2 ? 3 : stage === 3 ? 7 : stage === 4 ? 15 : 30;
  const nextRevision = new Date();
  nextRevision.setDate(nextRevision.getDate() + daysToAdd);

  try {
    const existing = await prisma.revisionSchedule.findFirst({
        where: { userId, questionId, stage }
    });
    
    if (existing) {
        await prisma.revisionSchedule.update({
            where: { id: existing.id },
            data: { nextRevision, completed: false }
        });
    } else {
        await prisma.revisionSchedule.create({
            data: {
                userId,
                questionId,
                stage,
                nextRevision,
            }
        });
    }
    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    console.error("Failed to schedule revision:", error);
    return { error: "Failed to schedule revision" };
  }
}

export async function updateQuestionNotes(questionId: string, notes: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { error: "Not authenticated" };
  const userId = (session.user as any).id;

  try {
    await prisma.questionProgress.upsert({
      where: { userId_questionId: { userId, questionId } },
      update: { notes },
      create: {
        userId,
        questionId,
        status: "TODO",
        notes,
      },
    });
    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    console.error("Failed to update notes:", error);
    return { error: "Failed to update notes" };
  }
}

export async function updateQuestionTags(questionId: string, tags: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { error: "Not authenticated" };
  const userId = (session.user as any).id;

  try {
    await prisma.questionProgress.upsert({
      where: { userId_questionId: { userId, questionId } },
      update: { tags },
      create: {
        userId,
        questionId,
        status: "TODO",
        tags,
      },
    });
    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    console.error("Failed to update tags:", error);
    return { error: "Failed to update tags" };
  }
}
