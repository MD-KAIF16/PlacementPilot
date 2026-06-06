import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import DashboardClient from "./DashboardClient";

export const runtime = "nodejs";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      profileStats: true,
      dashboardActivity: {
        orderBy: { createdAt: "desc" },
        take: 10
      }
    }
  });

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 60);

  const heatmapActivity = await prisma.dashboardActivity.findMany({
    where: { 
      userId,
      createdAt: { gte: thirtyDaysAgo }
    },
    select: { createdAt: true }
  });

  if (!user) {
    redirect("/login");
  }

  // 1. Calculate Live DSA Progress
  const totalDSAQuestions = await prisma.question.count();
  const solvedDSAQuestions = await prisma.questionProgress.count({
    where: { userId, status: "SOLVED" }
  });
  const attemptedDSAQuestions = await prisma.questionProgress.count({
    where: { userId, status: { in: ["ATTEMPTED", "SOLVED", "REVISION_NEEDED"] } }
  });
  
  const dsaProgressPercent = totalDSAQuestions > 0 ? Math.round((solvedDSAQuestions / totalDSAQuestions) * 100) : 0;

  // 2. Calculate Live Aptitude Progress
  const totalAptitudeTopics = await prisma.aptitudeTopic.count();
  const completedAptitudeTopics = await prisma.aptitudeTopicProgress.count({
    where: { userId, status: "COMPLETED" }
  });

  const aptitudeProgressPercent = totalAptitudeTopics > 0 ? Math.round((completedAptitudeTopics / totalAptitudeTopics) * 100) : 0;

  // We map the dynamic values directly into a format DashboardClient expects, 
  // bypassing the broken `user.progress` row entirely.
  const dynamicProgress = {
    dsaProgress: dsaProgressPercent,
    aptitudeProgress: aptitudeProgressPercent,
    interviewProgress: user.profileStats?.interviewProgress || 0,
    totalQuestionsSolved: solvedDSAQuestions,
    totalQuestionsAttempted: attemptedDSAQuestions,
  };

  const safeUser = JSON.parse(JSON.stringify(user));
  safeUser.progress = dynamicProgress;
  safeUser.heatmapData = JSON.parse(JSON.stringify(heatmapActivity));

  return <DashboardClient user={safeUser} />;
}
