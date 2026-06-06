"use client";

import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { Bell, Briefcase, Code2, TrendingUp, Calendar, CheckCircle2 } from "lucide-react";

export default function NotificationsPage() {
  const notifications = [
    {
      id: 1,
      title: "Google Mock Interview Scheduled",
      message: "Your AI mock interview for the SWE role is scheduled for tomorrow at 10:00 AM.",
      time: "2 hours ago",
      icon: Briefcase,
      color: "text-blue-400",
      bg: "bg-blue-400/20",
      read: false,
    },
    {
      id: 2,
      title: "Daily DSA Target Reached",
      message: "Great job! You solved 5/5 targeted questions for today. Keep the streak alive.",
      time: "5 hours ago",
      icon: Code2,
      color: "text-emerald-400",
      bg: "bg-emerald-400/20",
      read: false,
    },
    {
      id: 3,
      title: "Placement Readiness Score Improved",
      message: "Your score jumped from 72 to 78. You are now in the top 15% of your cohort.",
      time: "1 day ago",
      icon: TrendingUp,
      color: "text-purple-400",
      bg: "bg-purple-400/20",
      read: true,
    },
    {
      id: 4,
      title: "Upcoming Amazon OA",
      message: "Don't forget to practice Amazon specific questions before the online assessment next week.",
      time: "2 days ago",
      icon: Calendar,
      color: "text-amber-400",
      bg: "bg-amber-400/20",
      read: true,
    },
  ];

  return (
    <PageTransition className="space-y-8 pb-12 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground mt-1">Stay updated with your preparation journey.</p>
        </div>
        <button className="text-sm text-primary hover:underline flex items-center gap-2">
          <CheckCircle2 size={16} /> Mark all as read
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((notif, index) => (
          <AnimatedCard 
            key={notif.id} 
            delay={index * 0.1} 
            className={`flex items-start gap-4 p-5 ${notif.read ? 'opacity-70 bg-transparent' : 'bg-white/5 border-l-4 border-l-primary'}`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${notif.bg} ${notif.color}`}>
              <notif.icon size={24} />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-start">
                <h3 className={`font-semibold ${notif.read ? 'text-white/80' : 'text-white'}`}>{notif.title}</h3>
                <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">{notif.time}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{notif.message}</p>
            </div>
          </AnimatedCard>
        ))}
      </div>
    </PageTransition>
  );
}
