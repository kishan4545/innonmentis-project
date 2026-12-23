import type { Metadata } from "next";
import Link from "next/link";
import {
  CarFront,
  Route,
  ShieldCheck,
  Trophy,
  BookOpen,
  Mail,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Activity,
  Inbox,
  Gauge,
  Repeat,
  ArrowUpRight,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/reveal";
import { VisitorActivity } from "@/components/dashboard/visitor-activity";
import { getDashboardData, getModules } from "@/lib/queries";
import { SCENARIO_META, SITE } from "@/lib/site";
import { accentOf } from "@/lib/accent";
import { cn } from "@/lib/cn";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard · Intern Mission Control",
  description:
    "M Kishan Sai's Robotics & AI Internship dashboard: AI EV simulation runs, obstacle-avoidance stats, assessment scores, curriculum progress, community activity and contact inbox.",
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}
function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

export default async function DashboardPage() {
  const [data, modules] = await Promise.all([getDashboardData(), getModules()]);
  const { stats } = data;
  const progressMap = new Map(data.moduleProgress.map((m) => [m.moduleId, m.done]));
  const chartRuns = [...data.kishanRuns].reverse();
  const maxDist = Math.max(1, ...chartRuns.map((r) => r.distanceM));

  const kpis = [
    { icon: <CarFront className="h-5.5 w-5.5" />, label: "Lab sessions saved", value: `${stats.runCount}`, sub: `${data.kishanRuns.length} official test runs`, tone: "text-nova-300 bg-nova-400/12 border-nova-400/25" },
    { icon: <Route className="h-5.5 w-5.5" />, label: "Distance logged", value: `${(stats.totalDistanceM / 1000).toFixed(2)} km`, sub: "across all driving runs", tone: "text-royal-400 bg-royal-500/15 border-royal-400/25" },
    { icon: <ShieldCheck className="h-5.5 w-5.5" />, label: "Obstacles avoided", value: `${stats.totalAvoided}`, sub: "by the AI avoidance stack", tone: "text-emerald-300 bg-emerald-400/12 border-emerald-400/25" },
    { icon: <Trophy className="h-5.5 w-5.5" />, label: "Avg. assessment", value: `${stats.avgScorePct}%`, sub: `${stats.quizCount} quizzes recorded`, tone: "text-gold-300 bg-gold-400/12 border-gold-400/25" },
    { icon: <BookOpen className="h-5.5 w-5.5" />, label: "Curriculum", value: `${stats.lessonCount}`, sub: `${stats.moduleCount} complete modules`, tone: "text-violet-300 bg-violet-400/12 border-violet-400/25" },
    { icon: <Mail className="h-5.5 w-5.5" />, label: "Inbox messages", value: `${stats.messageCount}`, sub: "from the contact form", tone: "text-rose-300 bg-rose-400/12 border-rose-400/25" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Intern Mission Control"
        title={
          <>
            Kishan's <span className="text-gradient-nova">Robotics × AI Dashboard</span>
          </>
        }
        description="Live records from the AutoNova Lab database — the AI Electric Car test runs behind the certificate, assessment results, curriculum completion and messages from the educator community."
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="chip chip-gold"><BadgeCheck className="h-3.5 w-3.5" /> {SITE.credentialId}</span>
          <span className="chip"><CalendarDays className="h-3.5 w-3.5" /> {SITE.window}</span>
          <Link href="/simulator" className="chip chip-nova transition hover:bg-nova-400/20"><Activity className="h-3.5 w-3.5" /> Run a new simulation</Link>
        </div>
      </PageHero>

      <section className="container-x space-y-8 pb-24">
        {/* KPI grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {kpis.map((k, i) => (
            <Reveal key={k.label} delay={i * 70}>
              <div className="panel h-full p-5">
                <span className={cn("inline-flex h-11 w-11 items-center justify-center rounded-xl border", k.tone)}>{k.icon}</span>
                <p className="stat-number mt-4 text-[1.7rem] font-bold leading-none text-white">{k.value}</p>
                <p className="mt-2 text-[0.8rem] font-bold leading-tight text-slate-300">{k.label}</p>
                <p className="mt-1 text-[0.72rem] leading-tight text-slate-500">{k.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* ============================ LEFT COLUMN ============================ */}
          <div className="space-y-6 lg:col-span-2">
            {/* run chart */}
            <Reveal>
              <div className="panel p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-white">
                      <CarFront className="h-5.5 w-5.5 text-nova-300" /> AI EV test-run performance
                    </h2>
                    <p className="mt-1 text-[0.85rem] text-slate-500">Kishan's official Drive Lab sessions · distance per run (metres)</p>
                  </div>
                  <Link href="/simulator" className="btn btn-primary btn-sm">New run <ArrowRight className="h-4 w-4" /></Link>
                </div>

                <div className="mt-7 flex h-48 items-end gap-2.5 sm:gap-3">
                  {chartRuns.map((r) => (
                    <div key={r.id} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
                      <span className="stat-number text-[0.72rem] font-bold text-nova-200 opacity-0 transition group-hover:opacity-100">{r.distanceM.toFixed(0)}m</span>
                      <div
                        className="w-full max-w-[42px] rounded-t-lg bg-gradient-to-t from-royal-700 via-nova-600 to-nova-300 transition-all duration-300 group-hover:from-royal-600 group-hover:to-nova-200"
                        style={{ height: `${Math.max(6, (r.distanceM / maxDist) * 78)}%` }}
                        title={`${SCENARIO_META[r.scenario]?.label ?? r.scenario} — ${r.distanceM} m, ${r.obstaclesAvoided} avoided`}
                      />
                      <span className="hidden text-[0.66rem] font-bold uppercase tracking-wider text-slate-600 sm:block">{formatDate(r.createdAt)}</span>
                    </div>
                  ))}
                  {chartRuns.length === 0 && <p className="m-auto text-sm text-slate-500">No seeded runs — start the simulator to create data.</p>}
                </div>
              </div>
            </Reveal>

            {/* official runs table */}
            <Reveal>
              <div className="panel overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                  <h2 className="font-display text-lg font-bold text-white">Official internship runs</h2>
                  <span className="chip chip-nova">{data.kishanRuns.length} sessions</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-[0.88rem]">
                    <thead>
                      <tr className="border-b border-white/8 text-[0.7rem] uppercase tracking-[0.18em] text-slate-500">
                        <th className="px-6 py-3.5 font-bold">Scenario</th>
                        <th className="px-4 py-3.5 font-bold">Mode</th>
                        <th className="px-4 py-3.5 font-bold">Distance</th>
                        <th className="px-4 py-3.5 font-bold">Top km/h</th>
                        <th className="px-4 py-3.5 font-bold">Avoided</th>
                        <th className="px-4 py-3.5 font-bold">Laps</th>
                        <th className="px-6 py-3.5 text-right font-bold">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.kishanRuns.map((r) => (
                        <tr key={r.id} className="table-row-hover border-b border-white/5 transition last:border-0">
                          <td className="px-6 py-3.5 font-bold text-white">{SCENARIO_META[r.scenario]?.label ?? r.scenario}</td>
                          <td className="px-4 py-3.5">
                            <span className={cn("chip", r.mode === "ai" ? "chip-nova" : "chip-violet")}>{r.mode === "ai" ? "AI Drive" : "Manual"}</span>
                          </td>
                          <td className="stat-number px-4 py-3.5 font-bold text-nova-200">{r.distanceM.toFixed(1)} m</td>
                          <td className="stat-number px-4 py-3.5 text-slate-300">{r.maxSpeedKmh.toFixed(1)}</td>
                          <td className="px-4 py-3.5 font-bold text-emerald-300">{r.obstaclesAvoided}</td>
                          <td className="px-4 py-3.5 text-slate-300">{r.laps}</td>
                          <td className="px-6 py-3.5 text-right text-[0.78rem] text-slate-500">{formatDateTime(r.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>

            {/* community feed */}
            <Reveal>
              <div className="panel p-6 sm:p-7">
                <h2 className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
                  <Activity className="h-5 w-5 text-nova-300" /> Live lab activity
                </h2>
                <p className="mt-1 text-[0.85rem] text-slate-500">Latest saved sessions across every visitor</p>
                <div className="mt-5 divide-y divide-white/6">
                  {data.recentRuns.map((r) => (
                    <div key={r.id} className="flex items-center gap-4 py-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                        {r.mode === "ai" ? <CarFront className="h-4.5 w-4.5 text-nova-300" /> : <Gauge className="h-4.5 w-4.5 text-violet-300" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[0.9rem] font-bold text-slate-200">
                          {SCENARIO_META[r.scenario]?.label ?? r.scenario} · {r.mode === "ai" ? "AI run" : "Manual run"}
                        </p>
                        <p className="truncate font-mono text-[0.72rem] text-slate-500">{r.sessionKey}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-4 text-[0.8rem]">
                        <span className="hidden items-center gap-1 text-emerald-300 sm:inline-flex"><ShieldCheck className="h-4 w-4" /> {r.obstaclesAvoided}</span>
                        <span className="hidden items-center gap-1 text-slate-400 md:inline-flex"><Repeat className="h-4 w-4" /> {r.laps}</span>
                        <span className="stat-number w-20 text-right font-bold text-nova-200">{Number(r.distanceM).toFixed(0)} m</span>
                      </div>
                    </div>
                  ))}
                  {data.recentRuns.length === 0 && <p className="py-6 text-center text-sm text-slate-500">No community runs yet — be the first in the Drive Lab.</p>}
                </div>
              </div>
            </Reveal>

            {/* inbox */}
            <Reveal>
              <div className="panel p-6 sm:p-7">
                <h2 className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
                  <Inbox className="h-5 w-5 text-gold-300" /> Contact inbox
                  <span className="chip chip-gold ml-auto">{data.messages.length} latest</span>
                </h2>
                <div className="mt-5 space-y-3">
                  {data.messages.map((m) => (
                    <div key={m.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[0.92rem] font-bold text-white">{m.name} <span className="ml-1 text-[0.78rem] font-medium text-nova-300">{m.email}</span></p>
                        <span className="text-[0.72rem] text-slate-500">{formatDateTime(m.createdAt)}</span>
                      </div>
                      <p className="mt-1 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-gold-300/90">{m.subject}</p>
                      <p className="mt-1.5 text-[0.88rem] leading-relaxed text-slate-400">{m.message}</p>
                    </div>
                  ))}
                  {data.messages.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center">
                      <Mail className="mx-auto h-8 w-8 text-slate-600" />
                      <p className="mt-2 text-sm text-slate-400">Inbox is empty — send the first message from the home contact form.</p>
                      <Link href="/#contact" className="btn btn-outline btn-sm mt-4">Contact form <ArrowUpRight className="h-4 w-4" /></Link>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* ============================ RIGHT COLUMN =========================== */}
          <div className="space-y-6">
            {/* credential card */}
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-gold-400/30 bg-[linear-gradient(160deg,#1a1f70_0%,#0c1230_55%,#2a2008_100%)] p-6 shadow-glow-gold">
                <div className="dot-bg absolute inset-0 opacity-25" />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 font-display text-[0.72rem] font-bold uppercase tracking-[0.24em] text-gold-200">
                    <BadgeCheck className="h-4.5 w-4.5" /> Verified Credential
                  </span>
                  <p className="mt-4 font-cert text-[1.7rem] font-extrabold uppercase leading-tight text-white">{SITE.intern}</p>
                  <p className="mt-1 text-[0.85rem] leading-relaxed text-slate-300">{SITE.program}</p>
                  <div className="mt-4 rounded-xl border border-gold-400/25 bg-ink-950/40 px-3.5 py-2.5 font-mono text-[0.78rem] font-bold tracking-wider text-gold-200">
                    {SITE.credentialId}
                  </div>
                  <Link href="/verify" className="btn btn-gold mt-5 w-full">
                    Open certificate <ArrowRight className="h-4.5 w-4.5" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* module progress */}
            <Reveal>
              <div className="panel p-6">
                <h3 className="font-display text-lg font-bold text-white">Curriculum completion</h3>
                <p className="mt-1 text-[0.82rem] text-slate-500">Kishan's internship module records</p>
                <div className="mt-5 space-y-4">
                  {modules.map((m) => {
                    const done = progressMap.get(m.id) ?? 0;
                    const pct = Math.round((done / m.lessonsCount) * 100);
                    const a = accentOf(m.accent);
                    return (
                      <Link key={m.id} href={`/learn/${m.slug}`} className="group block">
                        <div className="flex items-center justify-between gap-3 text-[0.84rem]">
                          <span className="truncate font-semibold text-slate-300 transition group-hover:text-white">{m.title}</span>
                          <span className={cn("stat-number shrink-0 font-bold", a.text)}>{done}/{m.lessonsCount}</span>
                        </div>
                        <div className="telemetry-bar mt-1.5 h-2">
                          <span className={cn("bg-gradient-to-r", a.bar)} style={{ width: `${pct}%` }} />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* quiz history */}
            <Reveal>
              <div className="panel p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                  <Trophy className="h-5 w-5 text-gold-300" /> Assessment history
                </h3>
                <div className="mt-5 space-y-3">
                  {data.kishanQuizzes.map((q) => {
                    const pct = Math.round((q.score / q.total) * 100);
                    return (
                      <div key={q.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[0.86rem] font-bold leading-snug text-white">{q.topic}</p>
                          <span className={cn("stat-number shrink-0 rounded-lg px-2.5 py-1 text-[0.9rem] font-bold", pct >= 80 ? "bg-emerald-400/15 text-emerald-300" : "bg-gold-400/15 text-gold-200")}>
                            {q.score}/{q.total}
                          </span>
                        </div>
                        <div className="telemetry-bar mt-2.5 h-1.5">
                          <span style={{ width: `${pct}%`, background: pct >= 80 ? "linear-gradient(90deg,#34d399,#a7f3d0)" : undefined }} />
                        </div>
                        <p className="mt-2 text-[0.72rem] text-slate-500">{formatDate(q.createdAt)}</p>
                      </div>
                    );
                  })}
                </div>
                <Link href="/assessment" className="btn btn-outline btn-sm mt-5 w-full">Take the assessment <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </Reveal>

            <VisitorActivity />

            <Reveal>
              <div className="panel grid grid-cols-2 gap-3 p-6">
                <Link href="/project" className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center transition hover:border-nova-400/40 hover:bg-nova-400/[0.06]">
                  <BookOpen className="h-6 w-6 text-nova-300" />
                  <span className="text-[0.82rem] font-bold text-white">The Build</span>
                </Link>
                <Link href="/learn" className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center transition hover:border-gold-400/40 hover:bg-gold-400/[0.06]">
                  <Trophy className="h-6 w-6 text-gold-300" />
                  <span className="text-[0.82rem] font-bold text-white">Curriculum</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
