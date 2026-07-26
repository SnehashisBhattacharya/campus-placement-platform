/**
 * CS CAMPUS — Projects Page
 */
"use client";

import {
  FolderKanban,
  ExternalLink,
  Clock,
  CheckCircle2,
} from "lucide-react";

import { mockProjects } from "@/lib/mock-data";

const difficultyColors = {
  beginner:
    "text-emerald-400 bg-emerald-500/15 border border-emerald-500/20",
  intermediate:
    "text-amber-400 bg-amber-500/15 border border-amber-500/20",
  advanced:
    "text-red-400 bg-red-500/15 border border-red-500/20",
};

export default function ProjectsPage() {
  return (
    <div className="fade-in max-w-6xl mx-auto px-6 lg:px-8 py-10">

      {/* Header */}
      <div className="mb-14">
        <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3 tracking-tight min-h-[100px]">
          <FolderKanban className="w-9 h-9 text-emerald-400" />
          Projects
        </h1>

        <p className="text-[15px] text-slate-400 leading-7 max-w-3xl mt-4 min-h-[70px]">
          Build real-world projects, strengthen your skills,
          and create a portfolio that stands out.
        </p>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-9">

        {mockProjects.map((project) => (
          <div
            key={project.id}
            className="
              group

              rounded-[28px]

              p-[2px]

              flex
              items-center
              justify-center

              bg-gradient-to-b
              from-white/[0.10]
              via-white/[0.04]
              to-white/[0.02]

              transition-all duration-500
              hover:-translate-y-1.5
            "
          >

            {/* INNER BOX */}
            <div
              className="
                w-[96%]
                h-[88%]

                rounded-[29px]

                bg-[#0B1120]

                backdrop-blur-2xl

                px-7
                py-7

                border border-white/[0.05]

                transition-all duration-500

                hover:bg-[#101827]
                hover:border-blue-500/20

                hover:shadow-[0_0_30px_rgba(59,130,246,0.10)]
              "
            >

              {/* Top */}
              <div className="flex items-start justify-between gap-5 mb-7">

                <span
                  className={`
                    px-3 py-1 rounded-lg
                    text-[11px] font-semibold

                    capitalize whitespace-nowrap
                    ${difficultyColors[project.difficulty]}
                  `}
                >
                  {project.difficulty}
                </span>

                {project.isCompleted && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                )}
              </div>

              {/* Title */}
              <div className="space-y-3 mb-7">

                <h3 className="text-xl font-semibold text-white tracking-tight">
                  {project.title}
                </h3>

                <p className="text-[15px] text-slate-400 leading-7">
                  {project.description}
                </p>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400 mb-8">

                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {project.estimatedHours}h
                </span>

                <span className="text-blue-400 font-semibold">
                  +{project.xpReward} XP
                </span>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2.5 mb-8">

                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="
                      px-3 py-1 rounded-lg
                      text-[11px]

                      bg-white/[0.04]
                      text-slate-500

                      border border-white/[0.06]

                      hover:bg-white/[0.06]
                      hover:text-slate-300

                      transition-all duration-300
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Bottom Action */}
              {project.isCompleted ? (
                <a
                  href={project.submissionUrl || "#"}
                  className="
                    flex items-center gap-2

                    text-sm
                    text-emerald-400

                    hover:text-emerald-300

                    transition-colors
                  "
                >
                  View Submission
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <button
                  className="
                    w-full mt-2 py-3.5
                    rounded-2xl

                    bg-blue-500/15
                    text-blue-400
                    text-sm font-semibold

                    border border-blue-500/20

                    hover:bg-blue-500/25
                    hover:border-blue-500/40

                    transition-all duration-300
                  "
                >
                  Start Project
                </button>
              )}

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}