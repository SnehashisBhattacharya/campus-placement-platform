/**
 * CS CAMPUS — Roadmap Page
 */
"use client";

import { Map, ArrowRight, Lock, CheckCircle2 } from "lucide-react";
import ProgressBar from "@/components/ui/progress-bar";
import { mockRoadmaps } from "@/lib/mock-data";

const categoryColors: Record<string, string> = {
  Web: "from-blue-500 to-cyan-500",
  Dsa: "from-[#1D4ED8] to-[#2563EB]",
  AI: "from-purple-500 to-pink-500",
};

export default function RoadmapPage() {
  return (
    <div className="fade-in max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-10">

      {/* Header */}
      <div className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-3 tracking-tight">
          <Map className="w-8 h-8 text-cyan-400" />
          Learning Roadmaps
        </h1>

        <p className="text-[15px] text-slate-400 leading-7 max-w-3xl">
          Follow structured learning paths to master technologies,
          improve consistency, and track your skill progression.
        </p>
      </div>

      {/* Roadmap Cards */}
      <div className="space-y-7">
        {mockRoadmaps.map((roadmap) => {
          const gradient =
            categoryColors[roadmap.category] ||
            "from-blue-500 to-purple-500";

          return (
            <div
              key={roadmap.id}
              className="
                group
                rounded-[28px]
                min-h-[100px]
                bg-white/[0.03]
                border border-white/[0.07]
                p-8 md:p-9
                hover:bg-white/[0.05]
                hover:border-blue-500/20
                hover:shadow-[0_0_40px_rgba(59,130,246,0.08)]
                hover:-translate-y-1
                transition-all duration-300 ease-out
                cursor-pointer
              "
            >
              <div className="flex items-center gap-6 md:gap-7 min-h-[240px]">

                {/* Left Icon */}
                <div
                  className={`
                    w-16 h-16 rounded-2xl
                    bg-gradient-to-br ${gradient}
                    flex items-center justify-center
                    text-3xl flex-shrink-0
                    shadow-lg shadow-black/20
                  `}
                >
                  {roadmap.category === "Web"
                    ? "🌐"
                    : roadmap.category === "DSA"
                    ? "🧮"
                    : "🤖"}
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col min-h-[120px] mt-5">

                  {/* Top Section */}
                  <div className="flex items-start justify-between gap-6">

                    <div className="space-y-3">
                      <h3 className="text-2xl font-semibold text-white tracking-tight leading-none">
                        {roadmap.title}
                      </h3>

                      <p className="text-[15px] text-slate-400 leading-7 max-w-2xl">
                        {roadmap.description}
                      </p>
                    </div>

                    {/* Arrow */}
                    <div
                      className="
                        flex items-center justify-center
                        w-10 h-10 rounded-full
                        bg-white/[0.03]
                        border border-white/[0.05]
                        group-hover:border-blue-500/20
                        transition-all
                        flex-shrink-0
                        mt-1
                      "
                    >
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>

                  {/* Bottom Section */}
                  <div className="pl-1 mt-8 space-y-5">

                    {/* Stats */}
                    <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm text-slate-400">
                      <span>
                        {roadmap.completedNodes}/{roadmap.totalNodes} topics
                      </span>

                      <span>
                        {roadmap.estimatedWeeks} weeks
                      </span>

                      <span>
                        {roadmap.progress}% complete
                      </span>
                    </div>

                    {/* Progress */}
<div className="space-y-5 pt-6">

  <div className="w-[95%]">
    <ProgressBar
      value={roadmap.progress}
      color={roadmap.progress > 30 ? "green" : "blue"}
      size="sm"
    />
  </div>

                      {/* Nodes */}
                      <div className="flex items-center flex-wrap gap-2.5 translate-y-5">

                        {Array.from({
                          length: Math.min(roadmap.totalNodes, 10),
                        }).map((_, i) => (
                          <div
                            key={i}
                            className={`
                              w-8 h-8 rounded-full
                              flex items-center justify-center
                              pt-[2px]
                              text-[10px] font-bold
                              transition-all duration-300
                              ${
                                i < roadmap.completedNodes
                                  ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
                                  : i === roadmap.completedNodes
                                  ? "bg-blue-500/20 border border-blue-500/40 text-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.3)]"
                                  : "bg-white/[0.04] border border-white/[0.08] text-slate-600"
                              }
                            `}
                          >
                            {i < roadmap.completedNodes ? (
                              <CheckCircle2 className="w-4 h-4 translate-y-[0.5px]" />
                            ) : i === roadmap.completedNodes ? (
                              i + 1
                            ) : (
                              <Lock className="w-3.5 h-3.5 translate-y-[1px]" />
                            )}
                          </div>
                        ))}

                        {roadmap.totalNodes > 10 && (
                          <span className="text-xs text-slate-500 ml-1">
                            +{roadmap.totalNodes - 10}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}