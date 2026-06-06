"use client";

import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { PieChart, Pie, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import { PieChart as PieChartIcon, Activity, CalendarDays, Brain } from "lucide-react";
import { useMemo } from "react";

export default function AnalyticsClient({ topicProgress, questionProgress }: { topicProgress: any[], questionProgress: any[] }) {
  
  // Data processing for Radar Chart (Topic Mastery)
  const radarData = useMemo(() => {
    // Group by topic name and calculate mastery %
    // We'll take the top 6 topics for the radar chart to keep it clean
    const sortedTopics = [...topicProgress].sort((a, b) => b.solvedQuestions - a.solvedQuestions).slice(0, 6);
    
    if (sortedTopics.length < 3) {
      // Return placeholder if not enough data
      return [
        { subject: "Arrays", A: 20, fullMark: 100 },
        { subject: "Strings", A: 15, fullMark: 100 },
        { subject: "Linked List", A: 10, fullMark: 100 },
        { subject: "Trees", A: 5, fullMark: 100 },
        { subject: "Graphs", A: 0, fullMark: 100 },
        { subject: "DP", A: 0, fullMark: 100 },
      ];
    }

    return sortedTopics.map(t => ({
      subject: t.topic?.name || "Unknown",
      A: t.progressPercentage || 0,
      fullMark: 100,
    }));
  }, [topicProgress]);

  // Data processing for Difficulty Bar Chart
  const difficultyData = useMemo(() => {
    let easy = 0, medium = 0, hard = 0;
    
    questionProgress.forEach(qp => {
      if (qp.status === "SOLVED") {
        const diff = qp.question?.difficulty;
        if (diff === "Easy") easy++;
        else if (diff === "Medium" || diff === "Medium-Hard") medium++;
        else if (diff === "Hard" || diff === "Very Hard") hard++;
      }
    });

    return [
      { name: "Easy", Solved: easy, fill: "oklch(0.75 0.15 160)" }, // Emerald
      { name: "Medium", Solved: medium, fill: "oklch(0.85 0.15 90)" }, // Yellow
      { name: "Hard", Solved: hard, fill: "oklch(0.65 0.25 15)" }, // Red
    ];
  }, [questionProgress]);

  return (
    <PageTransition className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-white mb-2">
          Analytics
        </h1>
        <p className="text-muted-foreground font-medium">
          Track your algorithmic proficiency, consistency, and weaknesses.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        
        {/* Topic Mastery Radar Chart */}
        <AnimatedCard delay={0.1} className="glass-card p-6 h-[400px] flex flex-col relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
            <Brain className="w-5 h-5 text-primary" />
            Topic Mastery Radar
          </h3>
          <div className="flex-1 w-full h-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Mastery"
                  dataKey="A"
                  stroke="oklch(0.75 0.15 250)" // Primary Cyan
                  strokeWidth={2}
                  fill="oklch(0.75 0.15 250)"
                  fillOpacity={0.3}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </AnimatedCard>

        {/* Difficulty Distribution Bar Chart */}
        <AnimatedCard delay={0.2} className="glass-card p-6 h-[400px] flex flex-col relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-bl from-purple-500/5 to-transparent pointer-events-none" />
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
            <Activity className="w-5 h-5 text-purple-400" />
            Difficulty Distribution
          </h3>
          <div className="flex-1 w-full h-full relative z-10 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={difficultyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.4)" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Bar dataKey="Solved" radius={[6, 6, 0, 0]}>
                  {difficultyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AnimatedCard>
      </div>
    </PageTransition>
  );
}
