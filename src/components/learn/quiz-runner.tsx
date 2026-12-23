"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Trophy,
  Play,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Loader2,
  Target,
  History,
  Lightbulb,
  LayoutDashboard,
} from "lucide-react";
import { QUIZ_BANK } from "@/db/seed-data";
import { getVisitorId, postJSON } from "@/lib/visitor";
import { cn } from "@/lib/cn";

type Phase = "intro" | "active" | "result";

export function QuizRunner() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [best, setBest] = useState<{ score: number; total: number } | null>(null);
  const visitor = useMemo(() => getVisitorId(), []);

  useEffect(() => {
    fetch(`/api/quiz?sessionKey=${encodeURIComponent(visitor)}`)
      .then((r) => r.json())
      .then((d: { ok?: boolean; attempts?: Array<{ score: number; total: number }> }) => {
        if (!d.ok || !d.attempts?.length) return;
        const bestAttempt = d.attempts.reduce((a, b) => (b.score / b.total > a.score / a.total ? b : a));
        setBest({ score: bestAttempt.score, total: bestAttempt.total });
      })
      .catch(() => undefined);
  }, [visitor, phase]);

  const q = QUIZ_BANK[index];
  const score = results.filter(Boolean).length;
  const pct = Math.round((score / QUIZ_BANK.length) * 100);

  const start = () => {
    setIndex(0);
    setSelected(null);
    setResults([]);
    setSaved(false);
    setPhase("active");
  };

  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    setResults((prev) => [...prev, i === q.answer]);
  };

  const next = async () => {
    if (selected === null) return;
    if (index < QUIZ_BANK.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      const finalScore = [...results, selected === q.answer].filter(Boolean).length;
      setPhase("result");
      setSaving(true);
      try {
        await postJSON("/api/quiz", {
          sessionKey: visitor,
          topic: "Robotics × AI Final Assessment",
          score: finalScore,
          total: QUIZ_BANK.length,
        });
        setSaved(true);
        setBest((b) => {
          const cand = { score: finalScore, total: QUIZ_BANK.length };
          if (!b) return cand;
          return cand.score / cand.total > b.score / b.total ? cand : b;
        });
      } catch {
        setSaved(false);
      } finally {
        setSaving(false);
      }
    }
  };

  // ------------------------------------------------------------- intro
  if (phase === "intro") {
    return (
      <div className="panel relative mx-auto max-w-3xl overflow-hidden p-8 text-center sm:p-12">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-500/15 blur-[90px]" />
        <div className="relative">
          <span className="icon-tile icon-tile-gold mx-auto h-20 w-20 rounded-3xl">
            <Trophy className="h-9 w-9" />
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl">Robotics × AI Final Assessment</h2>
          <p className="mx-auto mt-3 max-w-xl text-[0.98rem] leading-relaxed text-slate-400">
            Ten scenario questions spanning the complete internship arc — sensors, EV power, neural networks,
            autonomous control and teaching practice. Instant feedback with explanations after every answer.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <span className="chip chip-nova"><Target className="h-3.5 w-3.5" /> 10 questions</span>
            <span className="chip chip-gold"><Lightbulb className="h-3.5 w-3.5" /> Explanations included</span>
            <span className="chip"><History className="h-3.5 w-3.5" /> Best: {best ? `${best.score}/${best.total}` : "not attempted"}</span>
          </div>
          <button type="button" onClick={start} className="btn btn-gold mt-9 px-9 py-4 text-base">
            <Play className="h-5 w-5 fill-current" /> Start Assessment
          </button>
          <p className="mt-4 text-[0.8rem] text-slate-500">Your result is stored in PostgreSQL and shown on the dashboard.</p>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------- result
  if (phase === "result") {
    const circumference = 2 * Math.PI * 52;
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="panel relative overflow-hidden p-8 text-center sm:p-10">
          <div className="pointer-events-none absolute inset-0 dot-bg opacity-30" />
          <div className="relative flex flex-col items-center">
            <div className="relative h-36 w-36">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="11" />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="url(#scoreGrad)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - pct / 100)}
                  style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.2,0.8,0.2,1)" }}
                />
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#f0d488" />
                    <stop offset="0.5" stopColor="#38e1ff" />
                    <stop offset="1" stopColor="#3b44d6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div>
                  <p className="stat-number text-4xl font-bold text-white">{score}<span className="text-xl text-slate-500">/{QUIZ_BANK.length}</span></p>
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-nova-300">{pct}%</p>
                </div>
              </div>
            </div>

            <h2 className="mt-6 font-display text-3xl font-bold text-white">
              {pct >= 90 ? "Outstanding, certified innovator!" : pct >= 70 ? "Strong engineering grasp!" : pct >= 50 ? "Good foundation — keep building!" : "Revisit the modules and retry!"}
            </h2>
            <p className="mt-2 max-w-lg text-[0.95rem] text-slate-400">
              {pct >= 70
                ? "You demonstrated solid command of the Robotics × AI × EV stack taught during the internship."
                : "Every expert debugged a few failed runs. Review the lesson explanations below and attempt again."}
            </p>
            <div className="mt-4 flex items-center gap-2 text-[0.85rem] font-semibold">
              {saving ? (
                <span className="inline-flex items-center gap-2 text-slate-400"><Loader2 className="h-4 w-4 animate-spin" /> Saving to dashboard…</span>
              ) : saved ? (
                <span className="inline-flex items-center gap-2 text-emerald-300"><CheckCircle2 className="h-4.5 w-4.5" /> Attempt saved to your dashboard</span>
              ) : (
                <span className="text-slate-500">Result complete (offline — not persisted)</span>
              )}
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={start} className="btn btn-primary">
                <RotateCcw className="h-4.5 w-4.5" /> Retake Assessment
              </button>
              <Link href="/learn" className="btn btn-outline"><LayoutDashboard className="h-4.5 w-4.5" /> Back to Learn</Link>
              <Link href="/dashboard" className="btn btn-gold"><Trophy className="h-4.5 w-4.5" /> View Dashboard</Link>
            </div>
          </div>
        </div>

        {/* review */}
        <div className="space-y-3">
          <h3 className="px-1 font-display text-lg font-bold text-white">Answer review</h3>
          {QUIZ_BANK.map((item, i) => {
            const ok = results[i];
            return (
              <div key={item.id} className={cn("rounded-2xl border p-5", ok ? "border-emerald-500/20 bg-emerald-500/[0.05]" : "border-red-500/25 bg-red-500/[0.05]")}>
                <div className="flex gap-3">
                  {ok ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />}
                  <div>
                    <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-slate-500">{item.module}</p>
                    <p className="mt-1 text-[0.95rem] font-bold leading-snug text-white">{item.question}</p>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-slate-300">
                      <span className="font-semibold text-nova-300">Correct: </span>
                      {item.options[item.answer]}
                    </p>
                    <p className="mt-1.5 flex gap-2 text-[0.85rem] leading-relaxed text-slate-400">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                      {item.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------- active
  const progressPct = ((index + (selected !== null ? 1 : 0)) / QUIZ_BANK.length) * 100;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5">
        <div className="flex items-center justify-between text-[0.82rem] font-semibold">
          <span className="text-slate-300">Question {index + 1} <span className="text-slate-600">/ {QUIZ_BANK.length}</span></span>
          <span className="chip chip-nova">{q.module}</span>
        </div>
        <div className="telemetry-bar mt-2.5 h-2.5">
          <span style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <div key={q.id} className="panel p-7 sm:p-9" style={{ animation: "popIn 0.35s ease both" }}>
        <h2 className="font-display text-[1.35rem] font-bold leading-snug text-white sm:text-[1.6rem]">{q.question}</h2>
        <div className="mt-7 space-y-3">
          {q.options.map((opt, i) => {
            const isAnswer = i === q.answer;
            const isPicked = i === selected;
            const reveal = selected !== null;
            return (
              <button
                key={i}
                type="button"
                onClick={() => choose(i)}
                disabled={reveal}
                className={cn(
                  "flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200",
                  !reveal && "border-white/12 bg-white/[0.03] hover:-translate-y-0.5 hover:border-nova-400/50 hover:bg-nova-400/[0.07]",
                  reveal && isAnswer && "border-emerald-400/60 bg-emerald-400/12",
                  reveal && isPicked && !isAnswer && "border-red-400/60 bg-red-400/10",
                  reveal && !isAnswer && !isPicked && "border-white/8 bg-white/[0.02] opacity-60"
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold",
                    !reveal && "bg-white/8 text-nova-200",
                    reveal && isAnswer && "bg-emerald-400 text-ink-950",
                    reveal && isPicked && !isAnswer && "bg-red-400 text-ink-950",
                    reveal && !isAnswer && !isPicked && "bg-white/8 text-slate-400"
                  )}
                >
                  {reveal && isAnswer ? <CheckCircle2 className="h-5 w-5" /> : reveal && isPicked ? <XCircle className="h-5 w-5" /> : String.fromCharCode(65 + i)}
                </span>
                <span className={cn("text-[0.95rem] font-medium leading-snug", reveal && isAnswer ? "text-emerald-100" : reveal && isPicked ? "text-red-100" : "text-slate-200")}>
                  {opt}
                </span>
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-6 rounded-2xl border border-nova-400/20 bg-nova-400/[0.07] p-4" style={{ animation: "popIn 0.3s ease both" }}>
            <p className="flex gap-2.5 text-[0.9rem] leading-relaxed text-nova-100/90">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
              {q.explanation}
            </p>
          </div>
        )}

        <div className="mt-7 flex items-center justify-between">
          <button type="button" onClick={start} className="text-[0.85rem] font-semibold text-slate-500 transition hover:text-slate-300">
            Restart quiz
          </button>
          <button type="button" onClick={next} disabled={selected === null} className="btn btn-primary">
            {index === QUIZ_BANK.length - 1 ? "See result" : "Next question"}
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
