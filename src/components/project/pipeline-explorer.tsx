"use client";

import { useState } from "react";
import { ArrowRight, Cpu, PackageCheck } from "lucide-react";
import { PIPELINE } from "@/lib/site";
import { Icon } from "@/components/icon-map";
import { cn } from "@/lib/cn";

export function PipelineExplorer() {
  const [active, setActive] = useState(PIPELINE[0].id);
  const stage = PIPELINE.find((p) => p.id === active) ?? PIPELINE[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
      {/* stage tabs */}
      <div className="flex gap-2.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {PIPELINE.map((p) => {
          const isActive = p.id === active;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p.id)}
              aria-pressed={isActive}
              className={cn(
                "group flex min-w-[230px] items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 lg:min-w-0",
                isActive
                  ? "border-nova-400/45 bg-gradient-to-r from-nova-400/[0.12] to-royal-600/[0.08] shadow-[0_18px_44px_-22px_rgba(56,225,255,0.7)]"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]"
              )}
            >
              <span
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition",
                  isActive ? "border-nova-400/40 bg-nova-400/15 text-nova-300" : "border-white/10 bg-white/5 text-slate-400 group-hover:text-nova-200"
                )}
              >
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn("block font-display text-[0.7rem] font-bold tracking-[0.24em]", isActive ? "text-nova-300" : "text-slate-500")}>
                  STAGE {p.step}
                </span>
                <span className={cn("block truncate font-display text-[1.02rem] font-bold", isActive ? "text-white" : "text-slate-200")}>
                  {p.title}
                </span>
              </span>
              <ArrowRight className={cn("hidden h-4.5 w-4.5 shrink-0 transition-all lg:block", isActive ? "translate-x-0 text-nova-300 opacity-100" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60")} />
            </button>
          );
        })}
      </div>

      {/* stage detail */}
      <div key={stage.id} className="panel relative overflow-hidden p-7 sm:p-9" style={{ animation: "popIn 0.4s ease both" }}>
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-royal-600/20 blur-[90px]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-nova-400/60 to-transparent" />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-4">
            <span className="icon-tile h-16 w-16 rounded-2xl">
              <Icon name={stage.icon} className="h-8 w-8" />
            </span>
            <div>
              <p className="font-display text-[0.74rem] font-bold uppercase tracking-[0.3em] text-nova-300">Stage {stage.step} · {stage.subtitle}</p>
              <h3 className="mt-1 font-display text-3xl font-bold text-white">{stage.title}</h3>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-[1.02rem] leading-[1.8] text-slate-300">{stage.description}</p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="flex items-center gap-2 font-display text-[0.76rem] font-bold uppercase tracking-[0.2em] text-slate-400">
                <PackageCheck className="h-4 w-4 text-emerald-300" /> Outputs
              </p>
              <ul className="mt-3 space-y-2">
                {stage.outputs.map((o) => (
                  <li key={o} className="flex items-center gap-2.5 text-[0.9rem] text-slate-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="flex items-center gap-2 font-display text-[0.76rem] font-bold uppercase tracking-[0.2em] text-slate-400">
                <Cpu className="h-4 w-4 text-nova-300" /> Technologies
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {stage.tech.map((t) => (
                  <span key={t} className="chip chip-nova">{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* pipeline flow strip */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-white/8 pt-6">
            {PIPELINE.map((p, i) => (
              <div key={p.id} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActive(p.id)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 font-display text-[0.78rem] font-bold transition",
                    p.id === active ? "bg-nova-400 text-ink-950" : "bg-white/6 text-slate-400 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {p.title}
                </button>
                {i < PIPELINE.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-slate-600" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
