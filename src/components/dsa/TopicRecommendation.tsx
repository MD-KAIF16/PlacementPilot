"use client";

import * as Icons from "lucide-react";
import Link from "next/link";

type TopicProgress = {
  id: string;
  name: string;
  slug: string;
  solvedQuestions: number;
  totalQuestions: number;
  progressPercentage: number;
  icon: string;
};

export default function TopicRecommendation({ topics }: { topics: TopicProgress[] }) {
  if (topics.length === 0) return null;

  // Calculate average completion
  const activeTopics = topics.filter(t => t.totalQuestions > 0);
  if (activeTopics.length === 0) return null;

  const avgCompletion = activeTopics.reduce((acc, curr) => acc + curr.progressPercentage, 0) / activeTopics.length;

  // Identify Weak Topics (below average, but above 0 to show they started)
  // Or just below average.
  const weakTopics = activeTopics.filter(t => t.progressPercentage < avgCompletion).sort((a, b) => a.progressPercentage - b.progressPercentage);
  const strongestTopics = activeTopics.filter(t => t.progressPercentage > 0).sort((a, b) => b.progressPercentage - a.progressPercentage);

  // Recommendations Logic
  let focusTopic = null;
  let focusMessage = "";

  // Priority 1: Binary Trees below 30%
  const binaryTrees = activeTopics.find(t => t.slug === "binary-trees");
  if (binaryTrees && binaryTrees.progressPercentage < 30) {
    focusTopic = binaryTrees;
    focusMessage = "Binary Trees form the foundation of many advanced interviews. Let's get this above 30%.";
  } 
  // Priority 2: Lowest progress topic that has been started
  else if (weakTopics.length > 0) {
    focusTopic = weakTopics[0];
    focusMessage = `Your ${focusTopic.name} completion is below your average (${Math.round(avgCompletion)}%). Time to strengthen it!`;
  } 
  // Priority 3: Any topic not started
  else {
    const notStarted = activeTopics.find(t => t.progressPercentage === 0);
    if (notStarted) {
      focusTopic = notStarted;
      focusMessage = `You haven't touched ${focusTopic.name} yet. A great time to start!`;
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Today's Focus */}
      {focusTopic && (
        <div className="md:col-span-2 glass-card p-6 rounded-3xl border border-primary/20 relative overflow-hidden bg-gradient-to-r from-primary/10 to-transparent">
          <div className="flex items-start gap-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
              <Icons.Target className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white mb-1">Today's Focus: {focusTopic.name}</h2>
              <p className="text-muted-foreground text-sm mb-4">{focusMessage}</p>
              <Link 
                href={`/dsa/topic/${focusTopic.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Jump to {focusTopic.name} <Icons.ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard / Stats */}
      <div className="glass-card p-6 rounded-3xl border border-white/5 flex flex-col justify-center">
        <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-4">
          <Icons.Trophy className="w-4 h-4 text-yellow-500" /> Topic Leaderboard
        </h3>
        <div className="space-y-3">
          {strongestTopics.slice(0, 3).map((t, idx) => (
            <div key={t.id} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold w-4 ${idx === 0 ? 'text-yellow-500' : idx === 1 ? 'text-gray-400' : 'text-amber-600'}`}>
                  #{idx + 1}
                </span>
                <span className="text-sm text-white/90">{t.name}</span>
              </div>
              <span className="text-sm font-medium text-white">{t.progressPercentage}%</span>
            </div>
          ))}
          {strongestTopics.length === 0 && (
            <p className="text-sm text-muted-foreground">Solve questions to rank up!</p>
          )}
        </div>
      </div>
    </div>
  );
}
