"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateTopicStatus(topicId: string, status: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");
  
  const userId = (session.user as any).id;

  await prisma.aptitudeTopicProgress.upsert({
    where: {
      userId_topicId: {
        userId,
        topicId
      }
    },
    update: {
      status
    },
    create: {
      userId,
      topicId,
      status
    }
  });

  revalidatePath("/", "layout");
  return { success: true };
}
