"use client";

import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { Progress } from "@/components/ui/progress";
import { Flame, Target, BookOpen, Brain, Briefcase, FileText, CheckCircle2, Zap, Trophy, TrendingUp, Award, Activity } from "lucide-react";
import { useMemo } from "react";

export default function DashboardClient({ user }: { user: any }) {
  // Heatmap Data Calculation
  const heatmapData = useMemo(() => {
    const days = 84; // 12 weeks * 7 days
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Create a map of YYYY-MM-DD to count
    const activityMap = new Map<string, number>();
    if (user.heatmapData) {
      user.heatmapData.forEach((act: any) => {
        const d = new Date(act.createdAt);
        const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        activityMap.set(dateStr, (activityMap.get(dateStr) || 0) + 1);
      });
    }

    const grid = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const count = activityMap.get(dateStr) || 0;
      grid.push({ date: dateStr, count });
    }
    return grid;
  }, [user.heatmapData]);

  const level = user.profileStats?.level || 1;
  const xp = user.profileStats?.xp || 0;
  const rank = user.profileStats?.rank || "Novice";
  const xpForNextLevel = level * 1000;
  const xpProgress = Math.min((xp / xpForNextLevel) * 100, 100);

  const readinessScore = user.profileStats?.placementScore || 0;
  const readinessRadius = 36;
  const readinessCircumference = 2 * Math.PI * readinessRadius;
  const readinessDashoffset = readinessCircumference - (readinessScore / 100) * readinessCircumference;

  return (
    <PageTransition className="space-y-10 pb-20">
      
      {/* 1. HERO COMMAND CENTER */}
      <section className="relative rounded-[2rem] overflow-hidden glass-panel border border-white/[0.08] p-8 md:p-12">
        {/* Deep ambient glow background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/20 rounded-full blur-[80px] -ml-20 -mb-20 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
          <div className="flex items-center gap-8">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary p-1 shadow-[0_0_40px_rgba(var(--primary),0.3)]">
                <div className="w-full h-full rounded-full bg-background flex items-center justify-center border-[4px] border-background overflow-hidden">
                  <span className="text-3xl font-black bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">
                    {user.name?.charAt(0) || "U"}
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] uppercase font-black tracking-widest py-1 px-3 rounded-full border border-white/20 shadow-xl whitespace-nowrap">
                {rank}
              </div>
            </div>

            <div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2 text-white/95">
                Welcome back, {user.name?.split(" ")[0] || "User"}.
              </h1>
              <p className="text-lg text-muted-foreground font-medium">
                You are on a <span className="text-orange-400 font-bold">{user.profileStats?.currentStreak || 0}-day streak!</span> Keep pushing.
              </p>
              
              {/* XP Bar */}
              <div className="mt-6 flex items-center gap-4 max-w-md">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 shrink-0">
                  <span className="text-sm font-bold text-white">L{level}</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-xs font-bold text-white/70 mb-2 uppercase tracking-wider">
                    <span>{xp} XP</span>
                    <span>{xpForNextLevel} XP</span>
                  </div>
                  <div className="h-2.5 w-full bg-black/40 rounded-full overflow-hidden border border-white/5 shadow-inner">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-cyan-400 rounded-full transition-all duration-1000 ease-out relative"
                      style={{ width: `${xpProgress}%` }}
                    >
                      <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-r from-transparent to-white/30" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Circular Readiness Score */}
          <div className="shrink-0 flex items-center gap-6 bg-black/20 p-6 rounded-3xl border border-white/10 backdrop-blur-md">
            <div className="relative w-32 h-32 flex items-center justify-center group">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
                <circle className="text-white/5" strokeWidth="6" stroke="currentColor" fill="transparent" r={readinessRadius} cx="40" cy="40" />
                <circle
                  className="text-primary drop-shadow-[0_0_12px_rgba(var(--primary),0.6)] transition-all duration-1500 ease-out"
                  strokeWidth="6"
                  strokeDasharray={readinessCircumference}
                  strokeDashoffset={readinessDashoffset}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r={readinessRadius}
                  cx="40"
                  cy="40"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-white tracking-tighter">{readinessScore}</span>
                <span className="text-[10px] uppercase font-bold text-primary/80 tracking-widest">Score</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-emerald-400 font-medium">
                <TrendingUp size={16} /> Top 15%
              </div>
              <div className="text-sm text-muted-foreground max-w-[120px]">
                Target: <span className="text-white font-bold">85+</span> for Tier 1
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROGRESS METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnimatedCard delay={0.2} className="glass-card group p-6">
          <div className="premium-glow from-blue-500/10" />
          <div className="relative z-10 flex flex-col h-full space-y-6">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                <BookOpen size={24} />
              </div>
              <div className="text-3xl font-black text-white">{user.progress?.dsaProgress || 0}%</div>
            </div>
            <div>
              <h3 className="font-bold text-lg text-white mb-1">DSA Journey</h3>
              <p className="text-sm text-muted-foreground">{user.progress?.totalQuestionsSolved || 0} of {user.progress?.totalQuestionsAttempted || 0} active problems solved</p>
            </div>
            <Progress value={user.progress?.dsaProgress || 0} className="h-2 bg-white/5 [&>div]:bg-blue-500" />
          </div>
        </AnimatedCard>

        <AnimatedCard delay={0.3} className="glass-card group p-6">
          <div className="premium-glow from-emerald-500/10" />
          <div className="relative z-10 flex flex-col h-full space-y-6">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                <Brain size={24} />
              </div>
              <div className="text-3xl font-black text-white">{user.progress?.aptitudeProgress || 0}%</div>
            </div>
            <div>
              <h3 className="font-bold text-lg text-white mb-1">Aptitude</h3>
              <p className="text-sm text-muted-foreground">Logical Reasoning & Quantitative mastery</p>
            </div>
            <Progress value={user.progress?.aptitudeProgress || 0} className="h-2 bg-white/5 [&>div]:bg-emerald-500" />
          </div>
        </AnimatedCard>

        <AnimatedCard delay={0.4} className="glass-card group p-6">
          <div className="premium-glow from-purple-500/10" />
          <div className="relative z-10 flex flex-col h-full space-y-6">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20 group-hover:scale-110 transition-transform">
                <Briefcase size={24} />
              </div>
              <div className="text-3xl font-black text-white">{user.progress?.interviewProgress || 0}%</div>
            </div>
            <div>
              <h3 className="font-bold text-lg text-white mb-1">Mock Interviews</h3>
              <p className="text-sm text-muted-foreground">Company specific test performance</p>
            </div>
            <Progress value={user.progress?.interviewProgress || 0} className="h-2 bg-white/5 [&>div]:bg-purple-500" />
          </div>
        </AnimatedCard>
      </div>

      {/* 3. HEATMAP & ACTIVITY */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <AnimatedCard delay={0.5} className="xl:col-span-2 glass-card p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
              <Activity className="text-primary" /> Activity Heatmap
            </h2>
            <div className="text-sm text-muted-foreground bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">Last 12 Weeks</div>
          </div>
          
          <div className="w-full overflow-x-auto pb-4">
            <div className="min-w-[600px] flex gap-2">
              {/* Heatmap Grid (Weeks columns) */}
              {Array.from({ length: 12 }).map((_, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-2">
                  {heatmapData.slice(weekIndex * 7, (weekIndex + 1) * 7).map((day, i) => {
                    // Color mapping based on count
                    let colorClass = "bg-white/5 border border-white/5"; // 0
                    if (day.count === 1) colorClass = "bg-primary/30 border border-primary/20";
                    if (day.count === 2) colorClass = "bg-primary/60 border border-primary/40";
                    if (day.count >= 3) colorClass = "bg-primary border border-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]";

                    return (
                      <div 
                        key={i} 
                        title={`${day.date}: ${day.count} activities`}
                        className={`w-5 h-5 rounded-md transition-all duration-300 hover:scale-125 hover:z-10 cursor-crosshair ${colorClass}`} 
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center justify-end gap-3 text-xs text-muted-foreground font-medium uppercase tracking-wider">
            <span>Less</span>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-sm bg-white/5 border border-white/5" />
              <div className="w-3 h-3 rounded-sm bg-primary/30 border border-primary/20" />
              <div className="w-3 h-3 rounded-sm bg-primary/60 border border-primary/40" />
              <div className="w-3 h-3 rounded-sm bg-primary border border-primary" />
            </div>
            <span>More</span>
          </div>
        </AnimatedCard>

        <AnimatedCard delay={0.6} className="glass-card p-8 flex flex-col">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <Zap className="text-yellow-400 fill-yellow-400" /> Recent Activity
          </h2>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {user.dashboardActivity && user.dashboardActivity.length > 0 ? (
              user.dashboardActivity.map((activity: any) => (
                <div key={activity.id} className="group flex items-start gap-4 p-4 rounded-2xl bg-black/20 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all">
                  <div className="mt-1 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary),0.8)] group-hover:scale-150 transition-transform" />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white/90 leading-tight">{activity.description}</span>
                    <span className="text-[11px] text-muted-foreground mt-1 uppercase tracking-wider font-bold">
                      {new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(new Date(activity.createdAt))}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                <Trophy size={48} className="mb-4 text-white/20" />
                <p className="text-sm text-white">Your journey awaits.</p>
                <p className="text-xs text-muted-foreground">Solve a problem to track activity.</p>
              </div>
            )}
          </div>
        </AnimatedCard>
      </div>

    </PageTransition>
  );
}
