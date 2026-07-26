/**
 * CS CAMPUS — Quest Detail Page
 * Shows quest info + curated coding problems with platform links
 */
"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ExternalLink, CheckCircle2, Circle, Swords, Flame } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import ProgressBar from "@/components/ui/progress-bar";
import { mockQuests } from "@/lib/mock-data";
import { apiUpdateQuestProgress } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";

// Platform styling
const platformStyles: Record<string, { label: string; color: string; bg: string; border: string }> = {
  leetcode:     { label: "LeetCode",      color: "text-amber-400",   bg: "bg-amber-500/10",   border: "border-amber-500/20" },
  codingninjas: { label: "Coding Ninjas",  color: "text-orange-400",  bg: "bg-orange-500/10",  border: "border-orange-500/20" },
  freecodecamp: { label: "freeCodeCamp",   color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  github:       { label: "GitHub",         color: "text-slate-300",   bg: "bg-white/[0.06]",   border: "border-white/[0.10]" },
  docs:         { label: "Documentation",  color: "text-blue-400",    bg: "bg-blue-500/10",    border: "border-blue-500/20" },
  hackerrank:   { label: "HackerRank",     color: "text-green-400",   bg: "bg-green-500/10",   border: "border-green-500/20" },
  gfg:          { label: "GeeksForGeeks",  color: "text-green-400",   bg: "bg-green-500/10",   border: "border-green-500/20" },
};

const difficultyColors: Record<string, string> = {
  Easy:         "text-emerald-400 bg-emerald-500/15 border-emerald-500/25",
  Medium:       "text-amber-400 bg-amber-500/15 border-amber-500/25",
  Hard:         "text-red-400 bg-red-500/15 border-red-500/25",
  Beginner:     "text-emerald-400 bg-emerald-500/15 border-emerald-500/25",
  Intermediate: "text-amber-400 bg-amber-500/15 border-amber-500/25",
  Advanced:     "text-red-400 bg-red-500/15 border-red-500/25",
};

// Problem type matching the curated data
interface Problem {
  id: string;
  title: string;
  platform: string;
  url: string;
  difficulty: string;
  topic: string;
}

// Curated problems per quest (same as backend/data/quests.json)
const questProblems: Record<string, Problem[]> = {
  q1: [
    { id: "p1", title: "Two Sum", platform: "leetcode", url: "https://leetcode.com/problems/two-sum/", difficulty: "Easy", topic: "Arrays" },
    { id: "p2", title: "Valid Parentheses", platform: "leetcode", url: "https://leetcode.com/problems/valid-parentheses/", difficulty: "Easy", topic: "Stacks" },
    { id: "p3", title: "Reverse Linked List", platform: "leetcode", url: "https://leetcode.com/problems/reverse-linked-list/", difficulty: "Easy", topic: "Linked Lists" },
  ],
  q2: [
    { id: "p4", title: "HTML Basics — Build a Simple Page", platform: "freecodecamp", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/learn-html-by-building-a-cat-photo-app/step-1", difficulty: "Beginner", topic: "HTML" },
  ],
  q3: [
    { id: "p5", title: "Build a Calculator App", platform: "codingninjas", url: "https://www.naukri.com/code360/problems/calculator_1266131", difficulty: "Easy", topic: "JavaScript" },
  ],
  q4: [
    { id: "p6", title: "Review: Fix Navbar Responsiveness", platform: "github", url: "https://github.com/firstcontributions/first-contributions/pulls", difficulty: "Beginner", topic: "Code Review" },
    { id: "p7", title: "Review: Add Dark Mode Toggle", platform: "github", url: "https://github.com/firstcontributions/first-contributions/pulls", difficulty: "Beginner", topic: "Code Review" },
  ],
  q5: [
    { id: "p8", title: "React — Thinking in React", platform: "docs", url: "https://react.dev/learn/thinking-in-react", difficulty: "Beginner", topic: "React" },
  ],
};

export default function QuestDetailPage() {
  const params = useParams();
  const questId = params.id as string;
  const quest = mockQuests.find((q) => q.id === questId);
  const problems = questProblems[questId] || [];
  const { isLoggedIn } = useAuthStore();

  // Track completed problems in local state (localStorage persistence)
  const storageKey = `quest_${questId}_completed`;
  const [completedProblems, setCompletedProblems] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "[]");
    } catch {
      return [];
    }
  });

  const toggleProblem = async (problemId: string) => {
    setCompletedProblems((prev) => {
      const next = prev.includes(problemId)
        ? prev.filter((id) => id !== problemId)
        : [...prev, problemId];
      localStorage.setItem(storageKey, JSON.stringify(next));
      return next;
    });

    // Also persist to backend if logged in
    if (isLoggedIn) {
      try {
        await apiUpdateQuestProgress(questId, problemId);
      } catch { /* localStorage still works */ }
    }
  };

  if (!quest) {
    return (
      <div className="fade-in max-w-3xl mx-auto py-20 text-center">
        <p className="text-slate-400 text-lg">Quest not found</p>
        <Link href="/quests" className="text-blue-400 text-sm mt-4 inline-block hover:underline">
          ← Back to Quests
        </Link>
      </div>
    );
  }

  const progress = completedProblems.length;
  const isQuestComplete = progress >= quest.maxProgress;

  return (
    <div className="fade-in max-w-3xl mx-auto space-y-6">
      {/* Back Button */}
      <Link
        href="/quests"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Quests
      </Link>

      {/* Quest Header */}
      <GlassCard hover={false} className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{quest.icon}</span>
              <h1 className="text-2xl font-bold text-white tracking-tight">{quest.title}</h1>
            </div>
            <p className="text-sm text-slate-400 mb-4">{quest.description}</p>
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 rounded-lg bg-blue-500/15 text-blue-400 text-xs font-bold border border-blue-500/20">
                +{quest.xpReward} XP
              </span>
              <span className="px-3 py-1 rounded-lg bg-purple-500/15 text-purple-400 text-xs font-semibold border border-purple-500/20 capitalize">
                {quest.type}
              </span>
              {isQuestComplete && (
                <span className="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 text-xs font-semibold border border-emerald-500/20 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Completed
                </span>
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-orange-400 mb-1">
              <Flame className="w-4 h-4" />
              <span className="text-xs font-semibold">Streak Bonus Active</span>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-slate-500">Progress</span>
            <span className="text-slate-400 font-semibold">{progress}/{quest.maxProgress}</span>
          </div>
          <ProgressBar
            value={progress}
            max={quest.maxProgress}
            color={isQuestComplete ? "green" : "blue"}
            size="sm"
          />
        </div>
      </GlassCard>

      {/* Problems List */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Swords className="w-5 h-5 text-purple-400" />
          {problems.length > 1 ? "Problems to Solve" : "Task to Complete"}
          <span className="text-xs text-slate-500 font-normal ml-2">
            ({problems.length} {problems.length === 1 ? "item" : "items"})
          </span>
        </h2>

        <div className="space-y-3">
          {problems.map((problem, index) => {
            const isDone = completedProblems.includes(problem.id);
            const pStyle = platformStyles[problem.platform] || platformStyles.docs;
            const dColor = difficultyColors[problem.difficulty] || difficultyColors.Easy;

            return (
              <div
                key={problem.id}
                className={`rounded-2xl border p-5 transition-all duration-300 ${
                  isDone
                    ? "bg-emerald-500/[0.03] border-emerald-500/20"
                    : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.05] hover:border-white/[0.10]"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Checkbox */}
                  <button
                    onClick={() => toggleProblem(problem.id)}
                    className="flex-shrink-0 transition-transform active:scale-90"
                    aria-label={isDone ? "Mark as incomplete" : "Mark as complete"}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-600 hover:text-slate-400 transition-colors" />
                    )}
                  </button>

                  {/* Problem Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-xs text-slate-600 font-mono">#{index + 1}</span>
                      <h3
                        className={`text-sm font-semibold ${
                          isDone ? "text-slate-500 line-through" : "text-white"
                        }`}
                      >
                        {problem.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Platform Badge */}
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${pStyle.bg} ${pStyle.color} ${pStyle.border}`}
                      >
                        {pStyle.label}
                      </span>
                      {/* Difficulty Badge */}
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${dColor}`}
                      >
                        {problem.difficulty}
                      </span>
                      {/* Topic */}
                      <span className="text-[10px] text-slate-600">{problem.topic}</span>
                    </div>
                  </div>

                  {/* Open Link */}
                  <a
                    href={problem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 flex-shrink-0 ${
                      isDone
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20"
                        : "bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                    }`}
                  >
                    Open <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quest Complete Banner */}
      {isQuestComplete && (
        <GlassCard hover={false} className="p-5 border-emerald-500/20 bg-emerald-500/[0.03]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-emerald-400">Quest Completed! 🎉</h3>
              <p className="text-xs text-slate-500">You earned +{quest.xpReward} XP for completing this quest</p>
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
