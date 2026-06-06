"use client";

import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Trophy, Code2, GraduationCap, MapPin, Edit3, Flame, Target, Star, History, Hexagon, Zap } from "lucide-react";

export default function ProfileClient({ user }: { user: any }) {
  const level = user.profileStats?.level || 1;
  const xp = user.profileStats?.xp || 0;
  const rank = user.profileStats?.rank || "Novice";
  const xpForNextLevel = level * 1000;
  const xpProgress = Math.min((xp / xpForNextLevel) * 100, 100);

  const achievements = user.achievements || [];
  const recentActivity = user.dashboardActivity || [];

  return (
    <PageTransition className="space-y-8 pb-12">
      {/* HEADER BANNER */}
      <div className="relative w-full h-64 rounded-[2rem] overflow-hidden glass-panel border border-white/5 mb-24">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-purple-500/30 to-blue-500/40" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay" />
        
        {/* Profile Picture overlapping banner */}
        <div className="absolute -bottom-16 left-12 flex items-end gap-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-3xl bg-background p-1.5 shadow-2xl z-10 rotate-3 transition-transform hover:rotate-0 duration-300">
              <Avatar className="w-full h-full rounded-[1.2rem] border border-white/10">
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name || "User"}`} />
                <AvatarFallback>{user.name?.substring(0, 2).toUpperCase() || "US"}</AvatarFallback>
              </Avatar>
            </div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-background rotate-[-10deg] shadow-[0_0_20px_rgba(var(--primary),0.6)] border-2 border-background z-20">
              <span className="font-black text-lg">L{level}</span>
            </div>
          </div>
          <div className="mb-16">
            <h1 className="text-4xl font-black text-white drop-shadow-lg">{user.name || "User"}</h1>
            <p className="text-white/80 font-medium text-lg flex items-center gap-2">
              <MapPin size={16} /> Remote, India
            </p>
          </div>
        </div>
        
        <div className="absolute top-6 right-6">
          <Button variant="outline" className="gap-2 bg-black/40 border-white/20 hover:bg-white/10 text-white backdrop-blur-md rounded-full px-6">
            <Edit3 size={16} /> Edit Profile
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-8">
        
        {/* LEFT COLUMN: STATS & PROGRESS */}
        <div className="space-y-6">
          <AnimatedCard delay={0.1} className="glass-card p-6">
            <div className="text-center mb-6">
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">Current Rank</div>
              <div className="text-3xl font-black bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent drop-shadow-sm">
                {rank}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-white/70 uppercase tracking-wider">
                <span>{xp} XP</span>
                <span>{xpForNextLevel} XP</span>
              </div>
              <div className="h-3 w-full bg-black/40 rounded-full overflow-hidden border border-white/5 shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-cyan-400 rounded-full transition-all duration-1000 ease-out relative"
                  style={{ width: `${xpProgress}%` }}
                >
                  <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-r from-transparent to-white/30" />
                </div>
              </div>
              <p className="text-center text-xs text-muted-foreground mt-2 font-medium">
                {xpForNextLevel - xp} XP needed for Level {level + 1}
              </p>
            </div>
          </AnimatedCard>

          <AnimatedCard delay={0.2} className="glass-card p-6 space-y-4">
            <h3 className="font-bold text-white/90 text-lg flex items-center gap-2">
              <GraduationCap className="text-primary" size={20} /> Academics
            </h3>
            <div className="space-y-3">
              <div className="bg-white/5 border border-white/5 p-3 rounded-xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-black/30 flex items-center justify-center text-muted-foreground">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">College</div>
                  <div className="text-sm font-medium text-white/90">{user.college || "Not specified"}</div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/5 p-3 rounded-xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-black/30 flex items-center justify-center text-muted-foreground">
                  <Code2 size={16} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Branch</div>
                  <div className="text-sm font-medium text-white/90">{user.branch || "Not specified"}</div>
                </div>
              </div>
            </div>
          </AnimatedCard>
          
          <AnimatedCard delay={0.3} className="glass-card p-6 space-y-4">
            <h3 className="font-bold text-white/90 text-lg flex items-center gap-2">
              <Target className="text-primary" size={20} /> Career Metrics
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
                <Flame className="w-6 h-6 mx-auto text-orange-500 mb-2" />
                <div className="text-2xl font-black text-white">{user.profileStats?.currentStreak || 0}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Day Streak</div>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
                <Target className="w-6 h-6 mx-auto text-emerald-400 mb-2" />
                <div className="text-2xl font-black text-white">{user.profileStats?.placementScore || 0}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Readiness</div>
              </div>
            </div>
          </AnimatedCard>
        </div>

        {/* RIGHT COLUMN: ACHIEVEMENTS & ACTIVITY */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatedCard delay={0.4} className="glass-card p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <Trophy className="text-yellow-400" /> Unlocked Achievements
              </h3>
              <span className="text-sm font-bold text-muted-foreground bg-white/5 px-3 py-1 rounded-lg">
                {achievements.length} Earned
              </span>
            </div>
            
            {achievements.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {achievements.map((ua: any) => (
                  <div key={ua.id} className="relative group p-4 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-primary/40 transition-colors text-center overflow-hidden">
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-12 h-12 mx-auto rounded-full bg-black/40 flex items-center justify-center border border-white/10 shadow-inner mb-3 group-hover:scale-110 transition-transform">
                      <Star className="text-yellow-400 w-6 h-6 fill-yellow-400/20" />
                    </div>
                    <div className="relative z-10">
                      <div className="font-bold text-white text-sm mb-1">{ua.achievement.title}</div>
                      <div className="text-xs text-muted-foreground line-clamp-2">{ua.achievement.description}</div>
                    </div>
                    <div className="absolute -top-6 -right-6 w-16 h-16 bg-yellow-400/20 blur-xl rounded-full" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center opacity-60">
                <Hexagon size={48} strokeWidth={1} className="text-white mb-4" />
                <p className="text-white font-medium">No achievements yet.</p>
                <p className="text-sm text-muted-foreground">Keep solving problems to earn badges.</p>
              </div>
            )}
          </AnimatedCard>

          <AnimatedCard delay={0.5} className="glass-card p-8">
            <h3 className="font-bold text-xl text-white mb-6 flex items-center gap-2">
              <History className="text-blue-400" /> Activity Timeline
            </h3>
            
            <div className="space-y-0 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity: any, i: number) => (
                  <div key={activity.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active py-4">
                    {/* Icon Marker */}
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-background text-primary shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:scale-125 transition-transform group-hover:border-primary group-hover:bg-primary/20">
                      <Zap size={16} />
                    </div>
                    {/* Card */}
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl glass border border-white/5 group-hover:border-white/20 transition-colors shadow-lg">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary/80 mb-1">
                          {new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(new Date(activity.createdAt))}
                        </span>
                        <h4 className="text-sm font-medium text-white leading-snug">{activity.description}</h4>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">No recent activity found.</div>
              )}
            </div>
          </AnimatedCard>
        </div>
      </div>
    </PageTransition>
  );
}
