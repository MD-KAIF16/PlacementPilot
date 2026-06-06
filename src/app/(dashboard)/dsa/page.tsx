import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import * as Icons from "lucide-react";
import TopicRecommendation from "@/components/dsa/TopicRecommendation";

export const runtime = "nodejs"; // Force Node.js runtime for Prisma

export default async function DSADashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }
  const userId = (session.user as any).id;

  // Fetch topics and user's topic progress
  const topics = await prisma.topic.findMany({
    orderBy: { createdAt: 'asc' },
    include: {
      questions: {
        select: { difficulty: true }
      }
    }
  });

  const topicProgress = await prisma.topicProgress.findMany({
    where: { userId },
  });

  // Map progress to topics
  const topicsWithProgress = topics.map((topic: any) => {
    const progress = topicProgress.find((tp: any) => tp.topicId === topic.id);
    return {
      ...topic,
      solvedQuestions: progress?.solvedQuestions || 0,
      progressPercentage: topic.totalQuestions > 0 
        ? Math.round(((progress?.solvedQuestions || 0) / topic.totalQuestions) * 100) 
        : 0
    };
  });

  const totalQuestions = topics.reduce((acc: number, curr: any) => acc + curr.totalQuestions, 0);
  const totalSolved = topicsWithProgress.reduce((acc: number, curr: any) => acc + curr.solvedQuestions, 0);

  const revisionsPending = await prisma.questionProgress.count({
    where: { userId, status: "REVISION_NEEDED" }
  });

  const validTopicsForStats = topicsWithProgress.filter((t: any) => t.totalQuestions > 0 && t.progressPercentage > 0);
  const sortedTopics = [...validTopicsForStats].sort((a, b) => b.progressPercentage - a.progressPercentage);
  
  const strongestTopic = sortedTopics.length > 0 ? sortedTopics[0] : null;
  const weakestTopic = sortedTopics.length > 0 ? sortedTopics[sortedTopics.length - 1] : null;

  const categories = [
    {
      title: "Foundation",
      description: "Master the fundamental building blocks of programming.",
      slugs: ["arrays", "strings", "linked-list", "stack-queue", "recursion", "binary-search", "maths"],
      color: "from-blue-500/20 to-cyan-500/10"
    },
    {
      title: "Intermediate",
      description: "Learn essential algorithms and techniques.",
      slugs: ["searching-sorting", "matrix", "backtracking", "greedy", "bit-manipulation"],
      color: "from-purple-500/20 to-pink-500/10"
    },
    {
      title: "Trees & Graphs",
      description: "Navigate complex non-linear data structures.",
      slugs: ["binary-trees", "bst", "heap-hashing", "graphs", "trie", "dsu"],
      color: "from-green-500/20 to-emerald-500/10"
    },
    {
      title: "Advanced",
      description: "Conquer the hardest algorithmic patterns.",
      slugs: ["dynamic-programming", "segment-trees"],
      color: "from-red-500/20 to-orange-500/10"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both pb-20">
      <div>
        <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
          DSA Tracker
        </h1>
        <p className="text-muted-foreground mt-2">
          Master data structures and algorithms with curated questions.
        </p>
      </div>

      <TopicRecommendation topics={topicsWithProgress} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Questions Card */}
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Total Questions</h3>
            <Icons.Database className="h-4 w-4 text-blue-400" />
          </div>
          <div className="text-3xl font-bold">{totalQuestions}</div>
        </div>

        {/* Solved Questions Card */}
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Solved</h3>
            <Icons.CheckCircle2 className="h-4 w-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold">{totalSolved}</div>
        </div>

        {/* Completion Card */}
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Completion</h3>
            <Icons.TrendingUp className="h-4 w-4 text-purple-400" />
          </div>
          <div className="text-3xl font-bold">
            {totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0}%
          </div>
        </div>

        {/* Revisions Card */}
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Revisions Pending</h3>
            <Icons.History className="h-4 w-4 text-orange-400" />
          </div>
          <div className="text-3xl font-bold text-orange-400">{revisionsPending}</div>
        </div>

        {/* Strongest Topic */}
        {strongestTopic && (
          <div className="glass-card p-6 rounded-2xl relative overflow-hidden group md:col-span-2 lg:col-span-2 border border-emerald-500/10 bg-emerald-500/5">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex flex-row items-center justify-between space-y-0 pb-2">
              <h3 className="tracking-tight text-sm font-medium text-emerald-400">Strongest Topic</h3>
              <Icons.Zap className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="flex items-end justify-between mt-2">
              <div>
                <div className="text-2xl font-bold text-white">{strongestTopic.name}</div>
                <div className="text-sm text-muted-foreground">{strongestTopic.solvedQuestions} / {strongestTopic.totalQuestions} Mastered</div>
              </div>
              <div className="text-2xl font-bold text-emerald-400">{strongestTopic.progressPercentage}%</div>
            </div>
          </div>
        )}

        {/* Weakest Topic */}
        {weakestTopic && strongestTopic?.id !== weakestTopic?.id && (
          <div className="glass-card p-6 rounded-2xl relative overflow-hidden group md:col-span-2 lg:col-span-2 border border-red-500/10 bg-red-500/5">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex flex-row items-center justify-between space-y-0 pb-2">
              <h3 className="tracking-tight text-sm font-medium text-red-400">Focus Required</h3>
              <Icons.Target className="h-4 w-4 text-red-400" />
            </div>
            <div className="flex items-end justify-between mt-2">
              <div>
                <div className="text-2xl font-bold text-white">{weakestTopic.name}</div>
                <div className="text-sm text-muted-foreground">{weakestTopic.solvedQuestions} / {weakestTopic.totalQuestions} Mastered</div>
              </div>
              <div className="text-2xl font-bold text-red-400">{weakestTopic.progressPercentage}%</div>
            </div>
          </div>
        )}
      </div>

      {totalQuestions === 0 ? (
        <div className="glass-card p-12 rounded-3xl flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
            <Icons.FolderOpen className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-semibold">No Questions Found</h2>
          <p className="text-muted-foreground max-w-sm">
            Import your DSA sheets to start tracking progress. Topics have been initialized successfully.
          </p>
        </div>
      ) : null}

      {/* DSA Placement Readiness Engine */}
      {totalQuestions > 0 && (
        <div className="glass-card p-6 rounded-3xl border border-primary/20 bg-primary/5 mt-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Icons.Award className="w-32 h-32 text-primary" />
          </div>
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-lg text-primary">
                <Icons.Target className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-white">Placement Readiness Engine</h2>
            </div>
            
            {(() => {
              const completionWeight = (totalSolved / totalQuestions) * 100;
              const topicsCovered = topicsWithProgress.filter((t: any) => t.solvedQuestions > 0).length;
              const coverageWeight = (topicsCovered / topics.length) * 100;
              
              // 60% weight to completion, 40% weight to broad coverage
              const readinessScore = Math.round((completionWeight * 0.6) + (coverageWeight * 0.4));
              
              let status = "Beginner Phase";
              let color = "text-red-400";
              if (readinessScore > 30) { status = "Building Foundation"; color = "text-orange-400"; }
              if (readinessScore > 60) { status = "Interview Ready"; color = "text-yellow-400"; }
              if (readinessScore > 85) { status = "FAANG Ready"; color = "text-green-400"; }

              return (
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Overall Readiness Score</p>
                    <div className="flex items-end gap-2">
                      <span className={`text-4xl font-bold ${color}`}>{readinessScore}</span>
                      <span className="text-xl text-muted-foreground mb-1">/ 100</span>
                    </div>
                    <p className={`text-sm font-medium ${color}`}>{status}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Topic Coverage</p>
                    <div className="flex items-end gap-2">
                      <span className="text-2xl font-bold text-white">{topicsCovered}</span>
                      <span className="text-sm text-muted-foreground mb-1">/ {topics.length} Topics</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full mt-2">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${coverageWeight}%` }} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Difficulty Coverage</p>
                    <div className="flex items-end gap-2">
                      <span className="text-2xl font-bold text-white">{totalSolved}</span>
                      <span className="text-sm text-muted-foreground mb-1">/ {totalQuestions} Solved</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full mt-2">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: `${completionWeight}%` }} />
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      <div className="mt-16 space-y-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white">Your Learning Journey</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Follow the structured roadmap from fundamental data structures to advanced algorithms. Complete each tier to achieve FAANG readiness.
          </p>
        </div>

        {categories.map((category, idx) => {
          // Get topics for this category in the exact order specified
          const categoryTopics = category.slugs
            .map(slug => topicsWithProgress.find((t: any) => t.slug === slug))
            .filter(Boolean);
            
          if (categoryTopics.length === 0) return null;

          const catTotalQuestions = categoryTopics.reduce((sum: number, t: any) => sum + (t.totalQuestions || 0), 0);
          const catTotalSolved = categoryTopics.reduce((sum: number, t: any) => sum + (t.solvedQuestions || 0), 0);
          const catCompletion = catTotalQuestions > 0 ? Math.round((catTotalSolved / catTotalQuestions) * 100) : 0;

          return (
            <div key={category.title} className="relative">
              {/* Connection Line to next section */}
              {idx < categories.length - 1 && (
                <div className="absolute left-8 top-full h-16 w-0.5 bg-white/10 hidden md:block -mt-4 z-0" />
              )}
              
              <div className="relative z-10 glass-card p-6 md:p-8 rounded-3xl border border-white/5 overflow-hidden">
                <div className={`absolute top-0 right-0 w-full h-full bg-gradient-to-br ${category.color} opacity-30 pointer-events-none`} />
                
                {/* Category Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 relative z-10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-xl shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                      <p className="text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 bg-black/20 p-4 rounded-2xl backdrop-blur-md">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Progress</div>
                      <div className="text-xl font-bold text-white">{catTotalSolved} / {catTotalQuestions}</div>
                    </div>
                    <div className="w-px h-10 bg-white/10" />
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Completion</div>
                      <div className="text-xl font-bold text-primary">{catCompletion}%</div>
                    </div>
                  </div>
                </div>

                {/* Topics Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 relative z-10">
                  {categoryTopics.map((topic: any) => {
                    const IconComponent = (Icons as any)[topic.icon || "Folder"] || Icons.Folder;
                    
                    // Difficulty Mix
                    const easy = topic.questions?.filter((q:any) => q.difficulty === "Easy").length || 0;
                    const medium = topic.questions?.filter((q:any) => q.difficulty === "Medium" || q.difficulty === "Medium-Hard").length || 0;
                    const hard = topic.questions?.filter((q:any) => q.difficulty === "Hard" || q.difficulty === "Very Hard").length || 0;

                    const radius = 28;
                    const circumference = 2 * Math.PI * radius;
                    const strokeDashoffset = circumference - (topic.progressPercentage / 100) * circumference;

                    return (
                      <Link href={`/dsa/topic/${topic.slug}`} key={topic.id} className="block group">
                        <div className="relative h-full bg-white/5 p-6 rounded-[2rem] border border-white/5 hover:border-primary/30 transition-all duration-500 hover:bg-white/[0.07] overflow-hidden">
                          {/* Hover Glow Effect */}
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:via-transparent group-hover:to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none" />
                          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                          
                          <div className="relative z-10 flex flex-col h-full">
                            {/* Header Section */}
                            <div className="flex items-start justify-between mb-6">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-black/40 flex items-center justify-center text-white group-hover:text-primary group-hover:scale-110 transition-all duration-500 shadow-inner border border-white/5 relative">
                                  <IconComponent size={24} strokeWidth={1.5} />
                                  {topic.progressPercentage === 100 && (
                                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(250,204,21,0.6)] border-2 border-background">
                                      <Icons.Check className="w-3 h-3 text-black font-black" strokeWidth={4} />
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              {/* SVG Circular Progress */}
                              <div className="relative w-16 h-16 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-500">
                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 64 64">
                                  <circle
                                    className="text-white/10"
                                    strokeWidth="4"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r={radius}
                                    cx="32"
                                    cy="32"
                                  />
                                  <circle
                                    className="text-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.5)] transition-all duration-1000 ease-out"
                                    strokeWidth="4"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={strokeDashoffset}
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r={radius}
                                    cx="32"
                                    cy="32"
                                  />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                  {topic.progressPercentage === 100 ? (
                                    <Icons.Award className="w-6 h-6 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                                  ) : (
                                    <span className="text-xs font-bold text-white">{topic.progressPercentage}%</span>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Title & Stats */}
                            <div className="flex-1">
                              <h4 className="font-bold text-xl mb-1 text-white/90 group-hover:text-white transition-colors">{topic.name}</h4>
                              <p className="text-sm text-muted-foreground mb-4">
                                {topic.solvedQuestions} of {topic.totalQuestions} Mastered
                              </p>
                            </div>
                            
                            {/* Difficulty Mix Footer */}
                            <div className="pt-4 mt-auto border-t border-white/5 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-3">
                                <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400/80">
                                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> {easy}
                                </span>
                                <span className="flex items-center gap-1.5 text-xs font-medium text-yellow-400/80">
                                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" /> {medium}
                                </span>
                                <span className="flex items-center gap-1.5 text-xs font-medium text-red-400/80">
                                  <div className="w-1.5 h-1.5 rounded-full bg-red-400" /> {hard}
                                </span>
                              </div>
                              <div className="text-[10px] uppercase tracking-wider font-bold text-white/30 group-hover:text-primary/50 transition-colors">
                                Mastery Mix
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
