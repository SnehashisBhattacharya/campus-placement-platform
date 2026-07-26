/**
 * CS CAMPUS — Internships Page
 */
"use client";

import { Briefcase, MapPin, Clock, ExternalLink, Calendar } from "lucide-react";
import { mockInternships } from "@/lib/mock-data";

const typeColors = {
  remote: "text-emerald-400 bg-emerald-500/15",
  onsite: "text-blue-400 bg-blue-500/15",
  hybrid: "text-purple-400 bg-purple-500/15",
};

export default function InternshipsPage() {
  return (
    <div className="fade-in max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3 tracking-tight min-h-[100px]">
          <Briefcase className="w-7 h-7 text-blue-400 " /> Internships
        </h1>
        <p className="text-sm text-slate-500 mt-1 min-h-[50px]">Find top internship opportunities at leading companies</p>
      </div>
      <div className="space-y-4 flex flex-col gap-6">
        {mockInternships.map((intern) => (
          <div key={intern.id}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 hover:bg-white/[0.05] hover:border-blue-500/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)] transition-all duration-300 hover-lift"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/[0.08] flex items-center justify-center text-2xl flex-shrink-0">🏢</div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-white">{intern.role}</h3>
                    <p className="text-sm text-blue-400">{intern.company}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold capitalize ${typeColors[intern.type]}`}>{intern.type}</span>
                </div>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{intern.location}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{intern.duration}</span>
                  <span className="font-semibold text-emerald-400">{intern.stipend}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />Deadline: {new Date(intern.deadline).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-slate-400 mt-3">{intern.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {intern.requirements.map((req) => (
                    <span key={req} className="px-2 py-0.5 rounded-md text-[10px] bg-white/[0.04] text-slate-400 border border-white/[0.06]">{req}</span>
                  ))}
                </div>
                <button className="mt-4 px-5 py-2 rounded-xl bg-blue-500/15 text-blue-400 text-xs font-semibold border border-blue-500/20 hover:bg-blue-500/25 transition-all flex items-center gap-2">
                  Apply Now <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
