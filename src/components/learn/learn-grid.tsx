"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, ListChecks, Trophy, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icon-map";
import { useProgress } from "@/components/learn/use-progress";
import { accentOf } from "@/lib/accent";
import type { ModuleCard } from "@/lib/queries";
import { cn } from "@/lib/cn";

const FILTERS = ["All", "Robotics", "Electric Mobility", "Artificial Intelligence", "Pedagogy"];

export function LearnGrid({ modules, totalLessons }: { modules: ModuleCard[]; totalLessons: number }) {
  const { byModule, loaded } = useProgress();
  const [filter, setFilter] = useState("All");

  const doneTotal = useMemo(
    () => Object.values(byModule).reduce((sum, m) => sum + m.done, 0),
    [byModule]
  );
  const pct = totalLessons > 0 ? Math.round((doneTotal / totalLessons) * 100) : 0;

  const visible = filter === "All" ? modules : modules.filter((m) => m.category === filter);

  return (
    <div className="space-y-10">
      {/* overall progress banner */}
      <Reveal>
        <div className="panel relative overflow-hidden p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-nova-500/15 blur-[90px]" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="eyebrow">Your Internship Path</span>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {loaded && doneTotal > 0 ? `${doneTotal} of ${totalLessons} lessons completed` : "24 lessons · 6 modules · one AI EV"}
              </h2>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-400">
                Track your learning as you move from robotics anatomy to edge AI deployment and classroom pedagogy.
                Progress is saved to the database under your browser profile.
              </p>
              <div className="mt-5">
                <div className="flex items-center justify-between text-[0.8rem] font-semibold">
                  <span className="text-slate-400">Curriculum completion</span>
                  <span className="stat-number text-nova-300">{pct}%</span>
                </div>
                <div className="telemetry-bar mt-2 h-2.5">
                  <span style={{ width: `${loaded ? pct : 0}%` }} />
                </div>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <Link href="/assessment" className="btn btn-primary">
                <Trophy className="h-4.5 w-4.5" /> Take Final Assessment
              </Link>
              <Link href="/simulator" className="btn btn-outline">
                Drive the Lab <ArrowRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* filters */}
      <Reveal>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "rounded-full border px-4 py-2 text-[0.84rem] font-semibold transition-all",
                filter === f
                  ? "border-nova-400/60 bg-nova-400/15 text-nova-200 shadow-[0_8px_24px_-12px_rgba(56,225,255,0.8)]"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      {/* module grid */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((mod, i) => {
          const a = accentOf(mod.accent);
          const done = byModule[mod.id]?.done ?? 0;
          const mpct = mod.lessonsCount > 0 ? Math.round((done / mod.lessonsCount) * 100) : 0;
          return (
            <Reveal key={mod.id} delay={(i % 3) * 110}>
              <Link
                href={`/learn/${mod.slug}`}
                className={cn("feature-card group flex h-full flex-col", a.hoverBorder)}
              >
                <div className="flex items-start justify-between">
                  <span className={a.tile}>
                    <Icon name={mod.icon} className="h-6 w-6" />
                  </span>
                  <span className="font-display text-4xl font-bold text-white/8 transition group-hover:text-white/15">
                    {String(mod.orderIndex).padStart(2, "0")}
                  </span>
                </div>

                <span className={cn("chip mt-5 w-fit", a.chip)}>{mod.category}</span>
                <h3 className="mt-3 font-display text-[1.22rem] font-bold leading-snug text-white transition-colors group-hover:text-nova-200">
                  {mod.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.9rem] leading-relaxed text-slate-400">{mod.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {mod.skills.slice(0, 3).map((s) => (
                    <span key={s} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[0.7rem] font-semibold text-slate-300">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-white/8 pt-4 text-[0.78rem] font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4" /> {mod.lessonsCount} lessons</span>
                  <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {mod.durationMinutes} min</span>
                  <span className={cn("ml-auto inline-flex items-center gap-1 font-bold", a.text)}>
                    Open <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {loaded && done > 0 && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[0.72rem] font-bold">
                      <span className="inline-flex items-center gap-1 text-emerald-300"><CheckCircle2 className="h-3.5 w-3.5" /> {done}/{mod.lessonsCount} done</span>
                      <span className="text-slate-500">{mpct}%</span>
                    </div>
                    <div className="telemetry-bar mt-1.5 h-1.5">
                      <span className={cn("bg-gradient-to-r", a.bar)} style={{ width: `${mpct}%` }} />
                    </div>
                  </div>
                )}
              </Link>
            </Reveal>
          );
        })}
      </div>

      {/* bottom assessment CTA */}
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-gold-400/25 bg-gradient-to-r from-royal-900/80 via-ink-850 to-[#2a2008]/70 p-8 sm:p-10">
          <div className="dot-bg absolute inset-0 opacity-40" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-gold"><ListChecks className="h-4 w-4" /> Capstone Checkpoint</span>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                Prove your Robotics × AI × EV mastery
              </h2>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-300">
                Ten scenario-based questions drawn from the internship curriculum — sensing, neural networks,
                PID control, battery safety and classroom pedagogy. Scores are stored on your dashboard.
              </p>
            </div>
            <Link href="/assessment" className="btn btn-gold shrink-0">
              Start the 10-Question Assessment <ArrowRight className="h-4.5 w-4.5" />
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
