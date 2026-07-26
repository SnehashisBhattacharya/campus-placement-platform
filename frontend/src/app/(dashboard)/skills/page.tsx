/**
 * CS CAMPUS — Skills Page
 */
"use client";

import { Lightbulb } from "lucide-react";
import ProgressBar from "@/components/ui/progress-bar";

const skills = [
  { name: "JavaScript", level: 72, category: "Languages", color: "orange" as const },
  { name: "Python", level: 58, category: "Languages", color: "blue" as const },
  { name: "React", level: 65, category: "Frameworks", color: "cyan" as const },
  { name: "Data Structures", level: 45, category: "CS Fundamentals", color: "purple" as const },
  { name: "Algorithms", level: 38, category: "CS Fundamentals", color: "purple" as const },
  { name: "SQL", level: 50, category: "Databases", color: "green" as const },
  { name: "Git & GitHub", level: 80, category: "Tools", color: "orange" as const },
  { name: "TypeScript", level: 55, category: "Languages", color: "blue" as const },
  { name: "Node.js", level: 42, category: "Frameworks", color: "green" as const },
  { name: "System Design", level: 20, category: "CS Fundamentals", color: "cyan" as const },
];

const grouped = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
  if (!acc[skill.category]) acc[skill.category] = [];
  acc[skill.category].push(skill);
  return acc;
}, {});

export default function SkillsPage() {
  return (
    <div className="fade-in max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3 tracking-tight min-h-[100px]">
          <Lightbulb className="w-7 h-7 text-amber-400" /> Skills
        </h1>
        <p className="text-sm text-slate-500 mt-1 min-h-[50px]">
          Track your skill proficiency across domains
        </p>
      </div>

      {/* ↓ Each category is wrapped in its own section with visible spacing */}
      <div className="flex flex-col gap-6">
        {Object.entries(grouped).map(([category, catSkills]) => (
          <div key={category} className="flex flex-col gap-2">

            {/* Category label sits ABOVE the card, clearly separated */}
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 px-1">
              {category}
            </h2>

            {/* The card skill rows */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 ">
              <div className="space-y-8">
                {catSkills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1.5 min-h-[50px]">
                      <span className="text-sm text-white font-medium">
                        {skill.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        {skill.level}%
                      </span>
                    </div>
                    <ProgressBar
                      value={skill.level}
                      color={skill.color}
                      size="sm"
                    />
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}