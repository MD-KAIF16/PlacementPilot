import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import * as Icons from "lucide-react";
import AptitudeTopicRow from "@/components/aptitude/AptitudeTopicRow";

export const runtime = "nodejs";

export default async function AptitudeRoadmapPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }
  const userId = (session.user as any).id;

  const categories = await prisma.aptitudeCategory.findMany({
    include: {
      topics: {
        orderBy: { createdAt: 'asc' }
      }
    },
    orderBy: { order: 'asc' }
  });

  const topicProgress = await prisma.aptitudeTopicProgress.findMany({
    where: { userId }
  });

  const categoriesWithProgress = categories.map((category: any) => {
    let completedTopics = 0;

    const topicsWithProg = category.topics.map((topic: any) => {
      const prog = topicProgress.find((tp: any) => tp.topicId === topic.id);
      const status = prog?.status || "NOT_STARTED";
      if (status === "COMPLETED") completedTopics++;
      
      return {
        ...topic,
        status
      };
    });

    return {
      ...category,
      topics: topicsWithProg,
      totalTopics: category.topics.length,
      completedTopics,
      progressPercentage: category.topics.length > 0 ? Math.round((completedTopics / category.topics.length) * 100) : 0
    };
  });

  const totalTopics = categoriesWithProgress.reduce((acc: number, cat: any) => acc + cat.totalTopics, 0);
  const totalCompleted = categoriesWithProgress.reduce((acc: number, cat: any) => acc + cat.completedTopics, 0);
  
  // Calculate specific scores
  const quantCat = categoriesWithProgress.find((c: any) => c.slug === 'quant');
  const reasoningCat = categoriesWithProgress.find((c: any) => c.slug === 'reasoning');
  const verbalCat = categoriesWithProgress.find((c: any) => c.slug === 'verbal');

  const quantScore = quantCat?.progressPercentage || 0;
  const reasoningScore = reasoningCat?.progressPercentage || 0;
  const verbalScore = verbalCat?.progressPercentage || 0;
  const overallScore = totalTopics > 0 ? Math.round((totalCompleted / totalTopics) * 100) : 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both pb-20 max-w-5xl mx-auto">
      <div className="text-center space-y-4 pt-8">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
          Aptitude <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-400">Roadmap</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Master quantitative, logical, and verbal skills to clear initial screening rounds. Track your complete journey below.
        </p>
      </div>

      {/* Main Scoreboard */}
      <div className="grid gap-4 md:grid-cols-4 mt-8">
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden group border border-white/5 bg-gradient-to-br from-white/10 to-transparent">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Overall Progress</h3>
            <Icons.Trophy className="h-4 w-4 text-yellow-400" />
          </div>
          <div className="flex items-end gap-2 mt-2">
            <span className="text-4xl font-bold text-white">{totalCompleted}</span>
            <span className="text-xl text-muted-foreground mb-1">/ {totalTopics}</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full mt-4">
            <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${overallScore}%` }} />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl relative overflow-hidden border border-white/5">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Quantitative</h3>
            <Icons.Calculator className="h-4 w-4 text-blue-400" />
          </div>
          <div className="flex items-end gap-2 mt-2">
            <span className="text-3xl font-bold text-blue-400">{quantCat?.completedTopics || 0}</span>
            <span className="text-lg text-muted-foreground mb-1">/ {quantCat?.totalTopics || 0}</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full mt-4">
            <div className="h-full bg-blue-400 rounded-full" style={{ width: `${quantScore}%` }} />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl relative overflow-hidden border border-white/5">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Logical Reasoning</h3>
            <Icons.Brain className="h-4 w-4 text-purple-400" />
          </div>
          <div className="flex items-end gap-2 mt-2">
            <span className="text-3xl font-bold text-purple-400">{reasoningCat?.completedTopics || 0}</span>
            <span className="text-lg text-muted-foreground mb-1">/ {reasoningCat?.totalTopics || 0}</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full mt-4">
            <div className="h-full bg-purple-400 rounded-full" style={{ width: `${reasoningScore}%` }} />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl relative overflow-hidden border border-white/5">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Verbal Ability</h3>
            <Icons.BookA className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="flex items-end gap-2 mt-2">
            <span className="text-3xl font-bold text-emerald-400">{verbalCat?.completedTopics || 0}</span>
            <span className="text-lg text-muted-foreground mb-1">/ {verbalCat?.totalTopics || 0}</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full mt-4">
            <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${verbalScore}%` }} />
          </div>
        </div>
      </div>

      {/* Learning Journey Roadmap */}
      <div className="mt-16 space-y-16 pl-2 md:pl-6">
        {categoriesWithProgress.map((category: any, idx: number) => {
          const catColors = [
            "bg-blue-500",
            "bg-purple-500",
            "bg-emerald-500",
          ];
          const color = catColors[idx % catColors.length];

          return (
            <div key={category.id} className="relative">
              {idx < categoriesWithProgress.length - 1 && (
                <div className="absolute left-6 top-16 bottom-[-4rem] w-1 bg-white/10 rounded-full z-0" />
              )}
              
              <div className="relative z-10 flex items-start gap-6">
                <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center text-white font-bold text-xl shadow-[0_0_20px_rgba(0,0,0,0.5)] shadow-${color.replace('bg-', '')}/50 shrink-0 mt-2`}>
                  {idx + 1}
                </div>
                
                <div className="flex-1 space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-white">{category.name}</h2>
                    <p className="text-muted-foreground mt-1">
                      {category.completedTopics} of {category.totalTopics} completed
                    </p>
                  </div>
                  
                  <div className="grid gap-3 md:grid-cols-2">
                    {category.topics.map((topic: any) => (
                      <AptitudeTopicRow key={topic.id} topic={topic} initialStatus={topic.status} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
