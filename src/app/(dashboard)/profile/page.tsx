import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import ProfileClient from "./ProfileClient";

export const runtime = "nodejs";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: (session.user as any).id },
    include: {
      profileStats: true,
      progress: true,
      achievements: {
        include: { achievement: true }
      },
      dashboardActivity: {
        orderBy: { createdAt: "desc" },
        take: 10
      }
    }
  });

  if (!user) {
    redirect("/login");
  }

  const safeUser = JSON.parse(JSON.stringify(user));

  return <ProfileClient user={safeUser} />;
}
