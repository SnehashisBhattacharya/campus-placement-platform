/**
 * CS CAMPUS — Courses Page
 * Wired to backend API for enrollment
 */
"use client";

import { useState } from "react";
import {
  BookOpen,
  Search,
  Clock,
  Users,
  Star,
} from "lucide-react";

import ProgressBar from "@/components/ui/progress-bar";
import { mockCourses } from "@/lib/mock-data";
import { apiEnrollCourse } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";

const categories = ["All", "DSA", "WEB", "AI", "SYSTEM"];

const difficultyColors = {
  beginner:
    "text-emerald-400 bg-emerald-500/15 border border-emerald-500/20",
  intermediate:
    "text-amber-400 bg-amber-500/15 border border-amber-500/20",
  advanced:
    "text-red-400 bg-red-500/15 border border-red-500/20",
};

const categoryGradients: Record<string, string> = {
  WEB: "from-[#1E3A8A] to-[#2563EB]",
  DSA: "from-[#F97316] to-[#FDBA74]",
  AI: "from-[#8B5CF6] to-[#EC4899]",
  SYSTEM: "from-slate-600 to-slate-400",
};

export default function CoursesPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [courses, setCourses] = useState(mockCourses);
  const { isLoggedIn } = useAuthStore();

  const handleEnroll = async (courseId: string) => {
    if (isLoggedIn) {
      try {
        await apiEnrollCourse(courseId);
      } catch { /* fallback */ }
    }
    setCourses((prev) =>
      prev.map((c) => c.id === courseId ? { ...c, isEnrolled: true, completedModules: 0, progress: 0 } : c)
    );
  };

  const filtered = courses.filter((c) => {
    if (filter !== "All" && c.category !== filter) return false;

    if (
      search &&
      !c.title.toLowerCase().includes(search.toLowerCase())
    )
      return false;

    return true;
  });

  return (
    <div className="fade-in max-w-6xl mx-auto px-6 lg:px-8 py-10">

      {/* Header */}
      <div className="mb-14">
        <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3 tracking-tight min-h-[100px]">
          <BookOpen className="w-9 h-9 text-blue-400" />
          Courses
        </h1>

        <p className="text-[15px] text-slate-400 leading-7 max-w-3xl mt-4">
          Level up your skills with structured learning paths,
          hands-on practice, and industry-ready projects.
        </p>
      </div>

      {/* Filters */}
<div
  className="
    flex flex-col xl:flex-row
    xl:items-center xl:justify-between

    gap-10

    min-h-[100px]

    px-4
    py-10

    mb-12
  "
>

        {/* Category Buttons */}
        <div
          className="
            flex flex-wrap items-center gap-3
            p-2
            rounded-2xl

            bg-white/[0.03]
            border border-white/[0.06]

            backdrop-blur-xl
            w-fit
          "
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`
                px-5 py-2.5 rounded-xl
                text-sm font-medium

                transition-all duration-300

                ${
                  filter === cat
                    ? `
                      bg-blue-500/15
                      text-blue-400
                      border border-blue-500/30

                      shadow-[0_0_20px_rgba(59,130,246,0.18)]
                    `
                    : `
                      bg-transparent
                      text-slate-500
                      border border-transparent

                      hover:text-slate-300
                      hover:bg-white/[0.05]
                    `
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full xl:w-[320px]">
          <Search
            className="
              absolute left-4 top-1/2
              -translate-y-1/2
              w-4 h-4 text-slate-500
            "
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses..."
            className="
              w-full
              pl-11 pr-4 py-3.5

              rounded-2xl

              bg-white/[0.04]
              backdrop-blur-xl

              border border-white/[0.06]

              text-sm text-slate-300
              placeholder:text-slate-600

              focus:outline-none
              focus:border-blue-500/30
              focus:bg-white/[0.06]

              transition-all duration-300
            "
          />
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-9">

        {filtered.map((course) => {
          const gradient =
            categoryGradients[course.category] ||
            "from-blue-500 to-purple-500";

          return (
            <div
              key={course.id}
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

                  {/* Left */}
                  <div className="flex items-start gap-4">

                    {/* Icon */}
                    <div
                      className={`
                        w-14 h-14 rounded-2xl
                        bg-gradient-to-br ${gradient}

                        flex items-center justify-center
                        text-2xl flex-shrink-0

                        shadow-lg shadow-black/20
                      `}
                    >
                      {course.category === "DSA"
                        ? "🧮"
                        : course.category === "AI"
                        ? "🤖"
                        : course.category === "SYSTEM"
                        ? "⚙️"
                        : "</>"}
                    </div>

                    {/* Title */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold text-white tracking-tight">
                        {course.title}
                      </h3>

                      <p className="text-sm text-slate-400">
                        {course.instructor}
                      </p>
                    </div>
                  </div>

                  {/* Difficulty */}
                  <span
                    className={`
                      px-3 py-1 rounded-lg
                      text-[11px] font-semibold

                      capitalize whitespace-nowrap
                      ${difficultyColors[course.difficulty]}
                    `}
                  >
                    {course.difficulty}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[15px] text-slate-400 leading-7 mb-8">
                  {course.description}
                </p>

                {/* Stats */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400 mb-8">

                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {course.estimatedHours}h
                  </span>

                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {course.enrolledCount.toLocaleString()}
                  </span>

                  <span className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-400" />
                    {course.rating}
                  </span>
                </div>

                {/* Progress */}
                {course.isEnrolled && (
                  <div className="space-y-5">

                    <div className="w-full">
                      <ProgressBar
                        value={course.progress}
                        color={course.progress > 50 ? "green" : "blue"}
                        size="sm"
                      />
                    </div>

                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">
                        {course.completedModules}/
                        {course.totalModules} modules
                      </span>

                      <span className="text-blue-400 font-medium">
                        {course.progress}%
                      </span>
                    </div>
                  </div>
                )}

                {/* Button */}
                {!course.isEnrolled && (
                  <button
                    onClick={() => handleEnroll(course.id)}
                    className="
                      w-full mt-4 py-3.5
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
                    Enroll Now — {course.xpReward} XP
                  </button>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2.5 mt-8">

                  {course.tags.map((tag) => (
                    <span
                      key={tag}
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
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}