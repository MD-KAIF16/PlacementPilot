import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import * as Icons from "lucide-react";
import TopicQuestionsClient from "@/components/dsa/TopicQuestionsClient";

export const runtime = "nodejs";

export default async function TopicDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;

  const topic = await prisma.topic.findUnique({
    where: { slug },
    include: {
      questions: {
        orderBy: { priority: 'desc' },
        include: {
          progress: {
            where: { userId }
          }
        }
      }
    }
  });

  if (!topic) {
    redirect("/dsa");
  }

  const IconComponent = (Icons as any)[topic.icon || "Folder"] || Icons.Folder;
  const solvedCount = topic.questions.filter((q: any) => q.progress[0]?.status === "SOLVED").length;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both pb-20">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link href="/dsa" className="p-2 glass-card rounded-xl hover:bg-white/10 transition-colors">
          <Icons.ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <IconComponent size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">{topic.name}</h1>
            <p className="text-muted-foreground text-sm">{solvedCount} / {topic.questions.length} Questions Solved</p>
          </div>
        </div>
      </div>

      <TopicQuestionsClient topic={topic} questions={topic.questions} />
    </div>
  );
}
