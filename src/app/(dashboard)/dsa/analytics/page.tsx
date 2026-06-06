import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AnalyticsClient from "./AnalyticsClient";

export default async function DSAAnalyticsPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;

  const topicProgress = await prisma.topicProgress.findMany({
    where: { userId },
    include: { topic: true }
  });

  const questionProgress = await prisma.questionProgress.findMany({
    where: { userId },
    include: { question: true }
  });

  return <AnalyticsClient topicProgress={topicProgress} questionProgress={questionProgress} />;
}
