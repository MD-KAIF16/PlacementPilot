"use client";

import { useState, useMemo, useTransition } from "react";
import * as Icons from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  updateQuestionStatus, 
  updateQuestionNotes, 
  updateQuestionTags 
} from "@/app/actions/dsa";

type Question = {
  id: string;
  title: string;
  difficulty: string;
  pattern: string | null;
  mainConcept: string | null;
  priority: number;
  platform: string | null;
  externalLink: string | null;
  progress: {
    status: string;
    notes: string | null;
    tags: string | null;
  }[];
};

type TopicQuestionsClientProps = {
  topic: any;
  questions: Question[];
};

export default function TopicQuestionsClient({ topic, questions }: TopicQuestionsClientProps) {
  const [search, setSearch] = useState("");
  const [filterDifficulty, setFilterDifficulty] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  const [filterPlatform, setFilterPlatform] = useState("All");
  const [filterPattern, setFilterPattern] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");

  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const uniquePlatforms = useMemo(() => Array.from(new Set(questions.map(q => q.platform).filter(Boolean))), [questions]);
  const uniquePatterns = useMemo(() => Array.from(new Set(questions.map(q => q.pattern).filter(Boolean))), [questions]);

  const cycleStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case "TODO": return "ATTEMPTED";
      case "ATTEMPTED": return "SOLVED";
      case "SOLVED": return "REVISION_NEEDED";
      case "REVISION_NEEDED": return "TODO";
      default: return "TODO";
    }
  };

  const handleStatusUpdate = async (questionId: string, action: string) => {
    setLoadingAction(questionId);
    try {
      await updateQuestionStatus(questionId, action);
      startTransition(() => {
        router.refresh();
      });
    } catch (e) {
      console.error(e);
    }
    setLoadingAction(null);
  };

  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      // Search
      const searchLower = search.toLowerCase();
      const matchesSearch = 
        q.title.toLowerCase().includes(searchLower) ||
        (q.pattern?.toLowerCase() || "").includes(searchLower) ||
        (q.mainConcept?.toLowerCase() || "").includes(searchLower);

      // Difficulty
      const matchesDifficulty = filterDifficulty === "All" || q.difficulty === filterDifficulty;

      // Status
      const status = q.progress[0]?.status || "TODO";
      const matchesStatus = filterStatus === "All" || status === filterStatus;

      // Platform
      const matchesPlatform = filterPlatform === "All" || q.platform === filterPlatform;

      // Pattern
      const matchesPattern = filterPattern === "All" || q.pattern === filterPattern;

      // Priority
      const matchesPriority = filterPriority === "All" || q.priority.toString() === filterPriority;

      return matchesSearch && matchesDifficulty && matchesStatus && matchesPlatform && matchesPattern && matchesPriority;
    });
  }, [questions, search, filterDifficulty, filterStatus, filterPlatform, filterPattern, filterPriority]);

  // Topic Specific Analytics
  const renderAnalytics = () => {
    let conceptsToTrack: string[] = [];
    if (topic.slug === "strings") conceptsToTrack = ["Sliding Window", "Hashing", "Expand Around Center", "Dynamic Programming", "KMP"];
    if (topic.slug === "matrix") conceptsToTrack = ["DFS", "BFS", "Matrix Traversal", "Matrix Manipulation", "Binary Search"];
    if (topic.slug === "greedy") conceptsToTrack = ["Sorting", "Stack", "Heap", "Interval", "Graph"];
    if (topic.slug === "binary-trees") conceptsToTrack = ["DFS", "BFS", "LCA", "Recursion", "View", "Path"];

    // Phase 3.7 - Heap & Hashing Bonus Features
    if (topic.slug === "heap-hashing") {
      const heapQs = questions.filter(q => (q.pattern || "").toLowerCase().includes("heap") || (q.mainConcept || "").toLowerCase().includes("heap") || (q.pattern || "").toLowerCase().includes("queue"));
      const hashingQs = questions.filter(q => (q.pattern || "").toLowerCase().includes("hash") || (q.mainConcept || "").toLowerCase().includes("hash"));
      const windowQs = questions.filter(q => (q.pattern || "").toLowerCase().includes("window"));
      const prefixQs = questions.filter(q => (q.pattern || "").toLowerCase().includes("prefix"));

      const getMastery = (qs: any[]) => qs.length > 0 ? Math.round((qs.filter(q => q.progress[0]?.status === "SOLVED").length / qs.length) * 100) : 0;
      
      const heapM = getMastery(heapQs);
      const hashM = getMastery(hashingQs);
      const windowM = getMastery(windowQs);
      const prefixM = getMastery(prefixQs);

      return (
        <div className="space-y-6">
          {/* Smart Insights Generator */}
          <div className="glass-card p-4 rounded-2xl border border-primary/20 bg-primary/5 flex items-start gap-4">
            <Icons.Lightbulb className="w-6 h-6 text-yellow-400 shrink-0 mt-1" />
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Smart Insights</h4>
              <p className="text-sm text-muted-foreground">
                {heapM > windowM && heapM > 50 ? "You are strong in Heap problems but consider revising Sliding Window." : 
                 hashM > 70 ? `Hashing mastery is strong at ${hashM}%.` :
                 "Priority Queue problems might need revision to build a strong foundation."}
              </p>
            </div>
          </div>

          {/* Concept Mastery Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Heap Mastery", percent: heapM },
              { name: "Hashing Mastery", percent: hashM },
              { name: "Sliding Window", percent: windowM },
              { name: "Prefix Sum", percent: prefixM }
            ].map(concept => (
              <div key={concept.name} className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5" style={{ width: `${concept.percent}%` }} />
                <p className="text-sm font-medium text-white/70 relative z-10">{concept.name}</p>
                <div className="flex items-baseline space-x-1 relative z-10">
                  <span className="text-2xl font-bold text-white">{concept.percent}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Phase 3.8 - Graphs Custom Roadmap and Analytics
    if (topic.slug === "graphs") {
      const beginner = questions.filter(q => q.difficulty === "Easy" || q.mainConcept?.includes("Search"));
      const intermediate = questions.filter(q => q.difficulty === "Medium" && !q.mainConcept?.includes("Search"));
      const advanced = questions.filter(q => q.difficulty === "Hard");

      const getMastery = (qs: any[]) => qs.length > 0 ? Math.round((qs.filter(q => q.progress[0]?.status === "SOLVED").length / qs.length) * 100) : 0;

      const begM = getMastery(beginner);
      const intM = getMastery(intermediate);
      const advM = getMastery(advanced);

      const traversalQs = questions.filter(q => q.pattern?.includes("BFS") || q.pattern?.includes("DFS") || q.pattern?.includes("Traversal"));
      const shortestPathQs = questions.filter(q => q.pattern?.includes("Shortest Path") || q.pattern?.includes("Dijkstra") || q.pattern?.includes("Bellman"));

      const travM = getMastery(traversalQs);
      const spM = getMastery(shortestPathQs);

      return (
        <div className="space-y-6">
          {/* Smart Insights */}
          <div className="glass-card p-4 rounded-2xl border border-primary/20 bg-primary/5 flex items-start gap-4">
            <Icons.LineChart className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Graph Insights</h4>
              <p className="text-sm text-muted-foreground">
                Traversal mastery: {travM}%. Shortest Path mastery: {spM}%. 
                {spM < 50 ? " You should revise MST and Shortest Path concepts." : " Solid performance in Graph Algorithms!"}
              </p>
            </div>
          </div>

          {/* Graph Roadmap Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { level: "Beginner", percent: begM, desc: "BFS, DFS, Flood Fill" },
              { level: "Intermediate", percent: intM, desc: "Cycle Detection, Union Find" },
              { level: "Advanced", percent: advM, desc: "Dijkstra, MST, DP" }
            ].map(tier => (
              <div key={tier.level} className="glass-card p-5 rounded-2xl border border-white/5 relative overflow-hidden">
                 <div className="absolute left-0 bottom-0 top-0 bg-primary/10" style={{ width: `${tier.percent}%` }} />
                 <h3 className="font-bold text-white relative z-10">{tier.level}</h3>
                 <p className="text-xs text-muted-foreground mb-3 relative z-10">{tier.desc}</p>
                 <div className="text-2xl font-bold text-primary relative z-10">{tier.percent}%</div>
              </div>
            ))}
          </div>

          {/* Graph Learning Map Bonus */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 hidden md:block">
            <h3 className="text-sm font-bold mb-4 text-white">Graph Learning Map</h3>
            <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
              <div className={`p-2 rounded ${travM > 80 ? 'bg-green-500/20 text-green-400' : 'bg-white/5'}`}>Traversal</div>
              <div className="h-px bg-white/20 flex-1 mx-2" />
              <div className={`p-2 rounded ${intM > 50 ? 'bg-green-500/20 text-green-400' : 'bg-white/5'}`}>Cycle Detection</div>
              <div className="h-px bg-white/20 flex-1 mx-2" />
              <div className={`p-2 rounded ${spM > 50 ? 'bg-green-500/20 text-green-400' : 'bg-white/5'}`}>Shortest Path</div>
              <div className="h-px bg-white/20 flex-1 mx-2" />
              <div className={`p-2 rounded ${advM > 30 ? 'bg-green-500/20 text-green-400' : 'bg-white/5'}`}>MST & DAG</div>
            </div>
          </div>
        </div>
      );
    }

    // Phase 3.9 - Dynamic Programming Roadmap
    if (topic.slug === "dynamic-programming") {
      const getMastery = (qs: any[]) => qs.length > 0 ? Math.round((qs.filter(q => q.progress[0]?.status === "SOLVED").length / qs.length) * 100) : 0;
      
      const beginner = questions.filter(q => q.difficulty === "Easy" || q.title.includes("Climbing") || q.title.includes("House Robber") || q.title.includes("Coin") || q.title.includes("Paths") || q.title.includes("Decode"));
      const intermediate = questions.filter(q => q.difficulty === "Medium" && !beginner.includes(q) && (q.title.includes("Subsequence") || q.title.includes("Word Break") || q.title.includes("Knapsack") || q.title.includes("Distance")));
      const advanced = questions.filter(q => q.difficulty === "Hard" && !intermediate.includes(q) && !beginner.includes(q));

      const begM = getMastery(beginner);
      const intM = getMastery(intermediate);
      const advM = getMastery(advanced);
      const knapsackM = getMastery(questions.filter(q => q.pattern?.includes("Knapsack")));

      return (
        <div className="space-y-6">
          <div className="glass-card p-4 rounded-2xl border border-primary/20 bg-primary/5 flex items-start gap-4">
            <Icons.Lightbulb className="w-6 h-6 text-yellow-400 shrink-0 mt-1" />
            <div>
              <h4 className="text-sm font-bold text-white mb-1">DP Insights</h4>
              <p className="text-sm text-muted-foreground">
                Overall DP mastery: {getMastery(questions)}%. 
                {knapsackM > 60 ? " You are strong in Knapsack problems." : " Knapsack variants might need revision."}
                {advM > 50 ? " Excellent advanced DP skills." : " Focus on foundational state transitions first."}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { level: "Beginner", percent: begM, desc: "1D DP, Grid DP, Basic Knapsack" },
              { level: "Intermediate", percent: intM, desc: "LIS, LCS, String DP" },
              { level: "Advanced", percent: advM, desc: "Interval DP, Game DP, DP on Trees" }
            ].map(tier => (
              <div key={tier.level} className="glass-card p-5 rounded-2xl border border-white/5 relative overflow-hidden">
                 <div className="absolute left-0 bottom-0 top-0 bg-primary/10" style={{ width: `${tier.percent}%` }} />
                 <h3 className="font-bold text-white relative z-10">{tier.level}</h3>
                 <p className="text-xs text-muted-foreground mb-3 relative z-10">{tier.desc}</p>
                 <div className="text-2xl font-bold text-primary relative z-10">{tier.percent}%</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Phase 3.9 - Bit Manipulation Analytics
    if (topic.slug === "bit-manipulation") {
      const getMastery = (qs: any[]) => qs.length > 0 ? Math.round((qs.filter(q => q.progress[0]?.status === "SOLVED").length / qs.length) * 100) : 0;
      
      const xorM = getMastery(questions.filter(q => q.pattern?.includes("XOR")));
      const bitmaskM = getMastery(questions.filter(q => q.pattern?.includes("Bitmasking") || q.pattern?.includes("Mask")));
      const setBitsM = getMastery(questions.filter(q => q.mainConcept?.includes("Set Bit") || q.mainConcept?.includes("Counting")));
      const mathM = getMastery(questions.filter(q => q.mainConcept?.includes("Arithmetic") || q.mainConcept?.includes("Power")));

      const totalM = getMastery(questions);

      return (
        <div className="space-y-6">
          <div className="glass-card p-4 rounded-2xl border border-primary/20 bg-primary/5 flex items-start gap-4">
            <Icons.Zap className="w-6 h-6 text-orange-400 shrink-0 mt-1" />
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Bitwise Analysis</h4>
              <p className="text-sm text-muted-foreground">
                {totalM < 30 ? "Bit Manipulation completion is below average. Let's practice some core XOR concepts." : "Solid bitwise foundation."}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "XOR Logic", percent: xorM },
              { name: "Bitmasking", percent: bitmaskM },
              { name: "Set Bits", percent: setBitsM },
              { name: "Bit Math", percent: mathM }
            ].map(concept => (
              <div key={concept.name} className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5" style={{ width: `${concept.percent}%` }} />
                <p className="text-sm font-medium text-white/70 relative z-10">{concept.name}</p>
                <div className="flex items-baseline space-x-1 relative z-10">
                  <span className="text-2xl font-bold text-white">{concept.percent}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Phase 3.9 - Segment Trees Analytics
    if (topic.slug === "segment-trees") {
      const getMastery = (qs: any[]) => qs.length > 0 ? Math.round((qs.filter(q => q.progress[0]?.status === "SOLVED").length / qs.length) * 100) : 0;
      
      const queryM = getMastery(questions.filter(q => q.mainConcept?.includes("Query") || q.title.includes("Query")));
      const fenwickM = getMastery(questions.filter(q => q.pattern?.includes("Fenwick") || q.pattern?.includes("BIT")));
      const compressM = getMastery(questions.filter(q => q.mainConcept?.includes("Compression")));
      
      const totalM = getMastery(questions);

      return (
        <div className="space-y-6">
          <div className="glass-card p-4 rounded-2xl border border-primary/20 bg-primary/5 flex items-start gap-4">
            <Icons.Network className="w-6 h-6 text-purple-400 shrink-0 mt-1" />
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Tree Analytics</h4>
              <p className="text-sm text-muted-foreground">
                {totalM < 40 ? "Segment Trees need revision. Start with basic Range Query updates." : "Advanced tree data structures are solid!"}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "Range Queries", percent: queryM },
              { name: "Fenwick/BIT", percent: fenwickM },
              { name: "Coord Compression", percent: compressM }
            ].map(concept => (
              <div key={concept.name} className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5" style={{ width: `${concept.percent}%` }} />
                <p className="text-sm font-medium text-white/70 relative z-10">{concept.name}</p>
                <div className="flex items-baseline space-x-1 relative z-10">
                  <span className="text-2xl font-bold text-white">{concept.percent}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (conceptsToTrack.length === 0) return null;

    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {conceptsToTrack.map(concept => {
          // Calculate mastery for this concept
          const conceptQs = questions.filter(q => (q.pattern || "").includes(concept) || (q.mainConcept || "").includes(concept));
          if (conceptQs.length === 0) return null;
          const solved = conceptQs.filter(q => q.progress[0]?.status === "SOLVED").length;
          const percent = Math.round((solved / conceptQs.length) * 100);

          return (
            <div key={concept} className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 border border-white/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5" style={{ width: `${percent}%` }} />
              <p className="text-sm font-medium text-white/70 relative z-10">{concept}</p>
              <div className="flex items-baseline space-x-1 relative z-10">
                <span className="text-2xl font-bold text-white">{percent}%</span>
                <span className="text-xs text-muted-foreground">({solved}/{conceptQs.length})</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {renderAnalytics()}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search questions, patterns, or concepts..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
          <select 
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
            className="h-10 px-4 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white hover:bg-white/10 transition-colors appearance-none"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Medium-Hard">Medium-Hard</option>
            <option value="Hard">Hard</option>
            <option value="Very Hard">Very Hard</option>
          </select>

          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-10 px-4 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white hover:bg-white/10 transition-colors appearance-none"
          >
            <option value="All">All Statuses</option>
            <option value="TODO">To Do</option>
            <option value="ATTEMPTED">Attempted</option>
            <option value="SOLVED">Solved</option>
            <option value="REVISION_NEEDED">Needs Revision</option>
          </select>

          {uniquePlatforms.length > 0 && (
            <select 
              value={filterPlatform}
              onChange={(e) => setFilterPlatform(e.target.value)}
              className="h-10 px-4 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white hover:bg-white/10 transition-colors appearance-none"
            >
              <option value="All">All Platforms</option>
              {uniquePlatforms.map((p: any) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          )}

          {uniquePatterns.length > 0 && (
            <select 
              value={filterPattern}
              onChange={(e) => setFilterPattern(e.target.value)}
              className="h-10 px-4 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white hover:bg-white/10 transition-colors appearance-none max-w-[200px] truncate"
            >
              <option value="All">All Patterns</option>
              {uniquePatterns.map((p: any) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          )}

          <select 
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="h-10 px-4 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white hover:bg-white/10 transition-colors appearance-none"
          >
            <option value="All">All Priorities</option>
            <option value="5">⭐⭐⭐⭐⭐ (5)</option>
            <option value="4">⭐⭐⭐⭐ (4)</option>
            <option value="3">⭐⭐⭐ (3)</option>
            <option value="2">⭐⭐ (2)</option>
            <option value="1">⭐ (1)</option>
          </select>
        </div>
      </div>

      {/* Question List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="glass-card border border-white/5 rounded-3xl overflow-hidden p-16 flex flex-col items-center justify-center text-center space-y-4">
            <Icons.DatabaseZap className="w-10 h-10 text-muted-foreground" />
            <h3 className="text-2xl font-semibold text-white/90">No Questions Found</h3>
            <p className="text-muted-foreground">Adjust your filters to see more questions.</p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const status = q.progress[0]?.status || "TODO";
            
            return (
              <div key={q.id} className="glass-card p-5 rounded-2xl border border-white/5 hover:border-white/10 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-white/90">{q.title}</h3>
                    {status === "SOLVED" && <span className="px-2 py-0.5 text-xs font-medium bg-green-500/20 text-green-400 rounded-full border border-green-500/20">Solved</span>}
                    {status === "ATTEMPTED" && <span className="px-2 py-0.5 text-xs font-medium bg-yellow-500/20 text-yellow-400 rounded-full border border-yellow-500/20">Attempted</span>}
                    {status === "REVISION_NEEDED" && <span className="px-2 py-0.5 text-xs font-medium bg-red-500/20 text-red-400 rounded-full border border-red-500/20">Needs Revision</span>}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Icons.BarChart2 className="w-3 h-3" /> {q.difficulty}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icons.Target className="w-3 h-3" /> {q.pattern || "Concept"}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icons.Lightbulb className="w-3 h-3" /> {q.mainConcept || "Logic"}
                    </span>
                    {q.platform && (
                      <span className="flex items-center gap-1 text-primary/70">
                        <Icons.Monitor className="w-3 h-3" /> {q.platform}
                      </span>
                    )}
                    <span className="text-yellow-500 tracking-widest">
                      {"⭐".repeat(q.priority)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    disabled={loadingAction === q.id || isPending}
                    onClick={() => handleStatusUpdate(q.id, cycleStatus(status))}
                    className={`h-10 px-4 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 min-w-[140px] disabled:opacity-50 ${
                      status === "TODO" ? "bg-white/5 text-white/70 hover:bg-white/10 border border-white/10" :
                      status === "ATTEMPTED" ? "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 border border-yellow-500/20" :
                      status === "SOLVED" ? "bg-green-500/10 text-green-500 hover:bg-green-500/20 border border-green-500/20" :
                      status === "REVISION_NEEDED" ? "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 border border-orange-500/20" : ""
                    }`}
                  >
                    {loadingAction === q.id || isPending ? (
                      <Icons.Loader2 className="w-4 h-4 animate-spin" />
                    ) : status === "TODO" ? (
                      <>Not Started <Icons.Circle className="w-4 h-4" /></>
                    ) : status === "ATTEMPTED" ? (
                      <>Attempted <Icons.PlayCircle className="w-4 h-4" /></>
                    ) : status === "SOLVED" ? (
                      <>Solved <Icons.CheckCircle2 className="w-4 h-4" /></>
                    ) : (
                      <>Revision <Icons.RotateCcw className="w-4 h-4" /></>
                    )}
                  </button>

                  {q.externalLink ? (
                    <a 
                      href={q.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 flex-1 sm:flex-none"
                    >
                      Solve <Icons.ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <button disabled className="h-10 px-4 rounded-xl bg-white/10 text-white/50 text-sm font-medium flex items-center justify-center flex-1 sm:flex-none cursor-not-allowed">
                      No Link
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
