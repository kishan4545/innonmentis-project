"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CarFront, Trophy, Loader2, ArrowRight } from "lucide-react";
import { getVisitorId } from "@/lib/visitor";
import { SCENARIO_META } from "@/lib/site";

type RunRow = {
  id: string;
  mode: string;
  scenario: string;
  distanceM: string | number;
  obstaclesAvoided: number;
  laps: number;
  createdAt: string;
};
type QuizRow = { id: string; topic: string; score: number; total: number; createdAt: string };

export function VisitorActivity() {
  const visitor = useMemo(() => getVisitorId(), []);
  const [runs, setRuns] = useState<RunRow[] | null>(null);
  const [quizzes, setQuizzes] = useState<QuizRow[] | null>(null);

  useEffect(() => {
    let alive = true;
    Promise.all([
      fetch(`/api/sim-runs?sessionKey=${encodeURIComponent(visitor)}`).then((r) => r.json()),
      fetch(`/api/quiz?sessionKey=${encodeURIComponent(visitor)}`).then((r) => r.json()),
    ])
      .then(([rd, qd]) => {
        if (!alive) return;
        setRuns(rd.ok ? rd.runs : []);
        setQuizzes(qd.ok ? qd.attempts : []);
      })
      .catch(() => {
        if (alive) {
          setRuns([]);
          setQuizzes([]);
        }
      });
    return () => {
      alive = false;
    };
  }, [visitor]);

  if (runs === null || quizzes === null) {
    return (
      <div className="panel flex h-56 items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-nova-300" />
      </div>
    );
  }

  const empty = runs.length === 0 && quizzes.length === 0;

  return (
    <div className="panel p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-bold text-white">Your browser activity</h3>
        <span className="chip chip-nova">This device</span>
      </div>

      {empty ? (
        <div className="mt-5 flex flex-col items-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-8 text-center">
          <CarFront className="h-9 w-9 text-slate-600" />
          <p className="mt-3 text-[0.92rem] font-semibold text-slate-300">No sessions from this browser yet</p>
          <p className="mt-1 max-w-xs text-[0.82rem] text-slate-500">Run the simulator and save a session, or pass the assessment to see your records here.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Link href="/simulator" className="btn btn-primary btn-sm">Open Drive Lab <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/assessment" className="btn btn-outline btn-sm"><Trophy className="h-4 w-4" /> Assessment</Link>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {runs.slice(0, 4).map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-[0.88rem] font-bold text-white">{SCENARIO_META[r.scenario]?.label ?? r.scenario} · {r.mode === "ai" ? "AI" : "Manual"}</p>
                <p className="text-[0.74rem] text-slate-500">{new Date(r.createdAt).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="stat-number text-[0.95rem] font-bold text-nova-300">{Number(r.distanceM).toFixed(0)} m</p>
                <p className="text-[0.72rem] text-emerald-300">{r.obstaclesAvoided} avoided · {r.laps} laps</p>
              </div>
            </div>
          ))}
          {quizzes.slice(0, 3).map((q) => (
            <div key={q.id} className="flex items-center justify-between gap-3 rounded-xl border border-gold-400/20 bg-gold-400/[0.06] px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-[0.88rem] font-bold text-white">{q.topic}</p>
                <p className="text-[0.74rem] text-slate-500">{new Date(q.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</p>
              </div>
              <span className="stat-number shrink-0 rounded-lg bg-gold-400/15 px-2.5 py-1 text-[0.9rem] font-bold text-gold-200">{q.score}/{q.total}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
