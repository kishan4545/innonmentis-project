"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  BookOpen,
  Lightbulb,
  Circle,
  Trophy,
  FlaskConical,
} from "lucide-react";
import { Icon } from "@/components/icon-map";
import { Reveal } from "@/components/reveal";
import { useProgress } from "@/components/learn/use-progress";
import { accentOf } from "@/lib/accent";
import type { ModuleWithLessons } from "@/lib/queries";
import { cn } from "@/lib/cn";

type NavRef = { slug: string; title: string } | null;

export function ModuleExplorer({ module, prev, next }: { module: ModuleWithLessons; prev: NavRef; next: NavRef }) {
  const { completed, loaded, toggle } = useProgress();
  const [openId, setOpenId] = useState<string>(module.lessons[0]?.id ?? "");
  const accent = accentOf(module.accent);

  const doneCount = useMemo(() => module.lessons.filter((l) => completed.has(l.id)).length, [completed, module.lessons]);
  const pct = Math.round((doneCount / module.lessons.length) * 100);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      {/* ------------------------------- lessons ------------------------------- */}
      <div className="space-y-4">
        <Link href="/learn" className="inline-flex items-center gap-2 text-[0.88rem] font-semibold text-slate-400 transition hover:text-nova-300">
          <ArrowLeft className="h-4 w-4" /> All modules
        </Link>

        {module.lessons.map((lesson, i) => {
          const open = openId === lesson.id;
          const isDone = completed.has(lesson.id);
          return (
            <Reveal key={lesson.id} delay={i * 60}>
              <article
                className={cn(
                  "overflow-hidden rounded-2xl border transition-all duration-300",
                  open ? "border-nova-400/30 bg-ink-850/80 shadow-panel" : "border-white/10 bg-white/[0.03] hover:border-white/20"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? "" : lesson.id)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-4 p-5 text-left"
                >
                  <span
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold transition",
                      isDone ? "bg-emerald-400/15 text-emerald-300 border border-emerald-400/30" : cn(accent.softBg, accent.text, "border border-white/10")
                    )}
                  >
                    {isDone ? <Check className="h-5 w-5" /> : String(lesson.orderIndex).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block font-display text-[1.05rem] font-bold leading-snug transition", open ? "text-white" : "text-slate-100")}>
                      {lesson.title}
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.78rem] text-slate-500">
                      <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {lesson.durationMinutes} min</span>
                      {isDone && <span className="inline-flex items-center gap-1 font-semibold text-emerald-300"><CheckCircle2 className="h-3.5 w-3.5" /> Completed</span>}
                    </span>
                  </span>
                  <ChevronDown className={cn("h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300", open && "rotate-180 text-nova-300")} />
                </button>

                <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <div className="border-t border-white/8 px-5 pb-6 pt-5 sm:px-6">
                      <p className="text-[0.95rem] font-medium italic text-nova-200/90">{lesson.summary}</p>

                      <div className="mt-5 space-y-6">
                        {lesson.blocks.map((block, bi) => (
                          <div key={bi}>
                            {block.heading && (
                              <h4 className="mb-2 flex items-center gap-2 font-display text-[1rem] font-bold text-white">
                                <span className={cn("h-4 w-1 rounded-full bg-gradient-to-b", accent.bar)} />
                                {block.heading}
                              </h4>
                            )}
                            {block.paragraphs.map((p, pi) => (
                              <p key={pi} className="mt-2 text-[0.93rem] leading-[1.75] text-slate-300">
                                {p}
                              </p>
                            ))}
                            {block.bullets && (
                              <ul className="mt-3 space-y-2">
                                {block.bullets.map((b, bi2) => (
                                  <li key={bi2} className="flex gap-2.5 text-[0.92rem] leading-relaxed text-slate-300">
                                    <Check className={cn("mt-1 h-4 w-4 shrink-0", accent.text)} />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            {block.keyPoint && (
                              <div className="mt-4 flex gap-3 rounded-xl border border-gold-400/25 bg-gold-400/[0.08] p-4">
                                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                                <p className="text-[0.9rem] font-semibold leading-relaxed text-gold-100/95">{block.keyPoint}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggle(lesson.id, module.id)}
                        disabled={!loaded}
                        className={cn("btn mt-6 btn-sm", isDone ? "btn-outline" : "btn-primary")}
                      >
                        {isDone ? (
                          <><Circle className="h-4 w-4" /> Mark as not completed</>
                        ) : (
                          <><CheckCircle2 className="h-4.5 w-4.5" /> Mark lesson complete</>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}

        {/* prev / next */}
        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          {prev ? (
            <Link href={`/learn/${prev.slug}`} className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/25">
              <ArrowLeft className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:-translate-x-1 group-hover:text-nova-300" />
              <span className="min-w-0">
                <span className="block text-[0.72rem] font-bold uppercase tracking-[0.18em] text-slate-500">Previous module</span>
                <span className="block truncate text-[0.92rem] font-bold text-white">{prev.title}</span>
              </span>
            </Link>
          ) : <span />}
          {next && (
            <Link href={`/learn/${next.slug}`} className="group flex items-center justify-end gap-3 rounded-2xl border border-nova-400/20 bg-nova-400/[0.06] p-4 text-right transition hover:border-nova-400/45">
              <span className="min-w-0">
                <span className="block text-[0.72rem] font-bold uppercase tracking-[0.18em] text-nova-300/80">Next module</span>
                <span className="block truncate text-[0.92rem] font-bold text-white">{next.title}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-nova-300 transition group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>

      {/* ------------------------------- side rail ------------------------------ */}
      <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
        <Reveal>
          <div className="panel p-6">
            <div className="flex items-center gap-3">
              <span className={accent.tile}><Icon name={module.icon} className="h-6 w-6" /></span>
              <div>
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-slate-500">{module.category}</p>
                <p className="font-display text-lg font-bold text-white">Module {String(module.orderIndex).padStart(2, "0")}</p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <BookOpen className={cn("mx-auto h-4.5 w-4.5", accent.text)} />
                <p className="stat-number mt-1.5 text-xl font-bold text-white">{module.lessonsCount}</p>
                <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-slate-500">Lessons</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <Clock className={cn("mx-auto h-4.5 w-4.5", accent.text)} />
                <p className="stat-number mt-1.5 text-xl font-bold text-white">{module.durationMinutes}</p>
                <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-slate-500">Minutes</p>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-[0.8rem] font-semibold">
                <span className="text-slate-400">Your progress</span>
                <span className={accent.text}>{doneCount}/{module.lessons.length} · {pct}%</span>
              </div>
              <div className="telemetry-bar mt-2 h-2.5">
                <span className={cn("bg-gradient-to-r", accent.bar)} style={{ width: `${loaded ? pct : 0}%` }} />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {module.skills.map((s) => (
                <span key={s} className={cn("chip", accent.chip)}>{s}</span>
              ))}
            </div>

            <Link href="/assessment" className="btn btn-gold mt-6 w-full">
              <Trophy className="h-4.5 w-4.5" /> Take Assessment
            </Link>
            <Link href="/simulator" className="btn btn-outline mt-2.5 w-full">
              <FlaskConical className="h-4.5 w-4.5" /> Practise in Drive Lab
            </Link>
          </div>
        </Reveal>
      </aside>
    </div>
  );
}
