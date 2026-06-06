"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { signOut } from "next-auth/react";
import { 
  LayoutDashboard, 
  Code2, 
  LineChart,
  Brain, 
  Briefcase, 
  FileText, 
  Bell, 
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Target,
  BookOpen
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Code2, label: "DSA Tracker", href: "/dsa" },
  { icon: LineChart, label: "DSA Analytics", href: "/dsa/analytics" },
  { icon: Target, label: "Aptitude", href: "/aptitude" },
  { icon: BookOpen, label: "Interview Prep", href: "/interview" },
  { icon: FileText, label: "Resume Builder", href: "/resume" },
  { icon: Bell, label: "Notifications", href: "/notifications" },
  { icon: User, label: "Profile", href: "/profile" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ width: 260 }}
      animate={{ width: collapsed ? 80 : 260 }}
      className="h-screen sticky top-0 bg-background/50 backdrop-blur-xl border-r border-border/50 flex flex-col z-50 transition-all duration-300"
    >
      <div className="flex items-center justify-between p-6 h-20">
        {!collapsed && (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent"
          >
            PlacementPilot
          </motion.span>
        )}
        {collapsed && (
          <div className="w-full flex justify-center font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            P
          </div>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative",
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary/10 rounded-xl border border-primary/20"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className={cn("w-5 h-5 relative z-10", isActive ? "text-primary" : "group-hover:text-foreground transition-colors")} />
                {!collapsed && (
                  <span className="font-medium relative z-10">{item.label}</span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/50 space-y-2">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className={cn(
            "flex items-center gap-3 w-full p-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-destructive transition-colors group",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="w-5 h-5 group-hover:text-destructive transition-colors" />
          {!collapsed && <span className="font-medium">Logout</span>}
        </button>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full p-2 rounded-xl text-muted-foreground hover:bg-white/5 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </motion.aside>
  );
}
