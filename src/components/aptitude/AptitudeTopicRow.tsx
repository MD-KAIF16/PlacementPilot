"use client";

import { useState, useTransition } from "react";
import * as Icons from "lucide-react";
import { updateTopicStatus } from "@/actions/aptitude";
import { cn } from "@/lib/utils";

interface AptitudeTopicRowProps {
  topic: {
    id: string;
    name: string;
    slug: string;
    icon: string | null;
    isPriority: boolean;
  };
  initialStatus: string;
}

export default function AptitudeTopicRow({ topic, initialStatus }: AptitudeTopicRowProps) {
  const [status, setStatus] = useState(initialStatus);
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = () => {
    let newStatus = "NOT_STARTED";
    if (status === "NOT_STARTED") newStatus = "IN_PROGRESS";
    else if (status === "IN_PROGRESS") newStatus = "COMPLETED";
    else newStatus = "NOT_STARTED";

    setStatus(newStatus);
    startTransition(() => {
      updateTopicStatus(topic.id, newStatus);
    });
  };

  const IconComponent = (Icons as any)[topic.icon || "Folder"] || Icons.Folder;

  return (
    <div className={cn(
      "group relative flex items-center justify-between p-4 rounded-2xl border transition-all duration-300",
      status === "COMPLETED" ? "bg-emerald-500/10 border-emerald-500/20" :
      status === "IN_PROGRESS" ? "bg-amber-500/10 border-amber-500/20" :
      "bg-white/5 border-white/5 hover:bg-white/10"
    )}>
      <div className="flex items-center gap-4">
        {/* Status Button */}
        <button 
          onClick={handleStatusChange}
          disabled={isPending}
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors border-2",
            status === "COMPLETED" ? "bg-emerald-500 border-emerald-500 text-white" :
            status === "IN_PROGRESS" ? "bg-transparent border-amber-500 text-amber-500" :
            "bg-transparent border-white/20 text-white/20 hover:border-white/40"
          )}
        >
          {status === "COMPLETED" && <Icons.Check className="w-5 h-5" />}
          {status === "IN_PROGRESS" && <Icons.Hourglass className="w-5 h-5" />}
          {status === "NOT_STARTED" && <Icons.Circle className="w-5 h-5" />}
        </button>

        <div>
          <div className="flex items-center gap-2">
            <h4 className={cn(
              "font-medium text-lg",
              status === "COMPLETED" ? "text-emerald-400" :
              status === "IN_PROGRESS" ? "text-amber-400" :
              "text-white"
            )}>
              {topic.name}
            </h4>
            {topic.isPriority && (
              <span className="flex items-center justify-center text-orange-500 text-lg" title="Top Priority Topic">
                🔥
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground capitalize mt-0.5">
            {status.replace("_", " ").toLowerCase()}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-black/20 flex items-center justify-center text-white/50 group-hover:text-primary transition-colors">
          <IconComponent size={20} />
        </div>
      </div>
    </div>
  );
}
