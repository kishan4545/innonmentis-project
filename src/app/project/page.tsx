import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Wrench,
  CalendarRange,
  Package,
  Target,
  Quote,
  GraduationCap,
  Users,
  ClipboardCheck,
  CarFront,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/reveal";
import { PipelineExplorer } from "@/components/project/pipeline-explorer";
import { BOM, TIMELINE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Build · AI Automated Electric Car",
  description:
    "Inside M Kishan Sai's capstone from the Innomentis Robotics & AI Internship: the architecture, sensor stack, AI navigation pipeline, bill of materials and four-week build timeline of an AI automated Electric car.",
};

export default function ProjectPage() {
  return (
    <>
      <PageHero
        eyebrow="The Capstone Build"
        title={
          <>
            An <span className="text-gradient-nova">AI automated Electric car</span>, from bolts to brain
          </>
        }
        description="The certificate credits M Kishan Sai with contributing to the internship's flagship build. This page unpacks that machine — its EV powertrain, sensor suite, perception–planning–control pipeline and the classroom-ready engineering process behind it."
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/simulator" className="btn btn-primary">
            <CarFront className="h-4.5 w-4.5" /> Drive the digital twin
          </Link>
          <Link href="/verify" className="btn btn-gold">
            <ShieldCheck className="h-4.5 w-4.5" /> Verify certificate
          </Link>
        </div>
      </PageHero>

      {/* ------------------------------- build story ------------------------------ */}
      <section className="container-x grid items-center gap-12 pb-24 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-nova-500/25 via-transparent to-gold-500/20 blur-xl" />
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/12 shadow-panel">
              <div className="relative aspect-[3/2]">
                <Image
                  src="/images/ev-build.jpg"
                  alt="Students assembling the AI automated electric car prototype in the Innomentis robotics lab"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="font-display text-[0.72rem] font-bold uppercase tracking-[0.28em] text-nova-300">Innomentis Lab · Bengaluru</p>
                    <p className="mt-1 font-display text-lg font-bold text-white">Integration bench, Week 4</p>
                  </div>
                  <span className="chip chip-gold"><Wrench className="h-3.5 w-3.5" /> Capstone</span>
                </div>
              </div>
            </div>
            {/* floating stat card */}
            <div className="absolute -bottom-7 -right-3 hidden w-52 rounded-2xl border border-white/12 bg-ink-900/90 p-4 shadow-panel backdrop-blur-xl sm:block lg:-right-8">
              <p className="stat-number text-3xl font-bold text-gradient-nova">32 days</p>
              <p className="mt-1 text-[0.78rem] leading-snug text-slate-400">From chassis assembly to autonomous demo day</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">Project Story</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-[2.4rem]">
              One platform that merges <span className="text-gradient-nova">robotics, AI and electric mobility</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 text-[1rem] leading-[1.85] text-slate-300">
              The interns built a compact electric vehicle that perceives lanes and obstacles with ultrasonic, IR and
              camera sensors, interprets the scene with on-board intelligence, plans a safe path, and controls its own
              throttle and steering — with a microcontroller safety loop that can stop the car independently of the AI.
            </p>
            <p className="mt-4 text-[1rem] leading-[1.85] text-slate-400">
              Kishan's contribution, recognised on the certificate, spanned the build: chassis and power integration,
              sensor mounting and calibration, autonomy logic testing, and the final demonstration of the
              <strong className="font-semibold text-slate-200"> AI automated Electric car</strong>.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <blockquote className="mt-7 flex gap-4 rounded-2xl border border-gold-400/25 bg-gold-400/[0.07] p-5">
              <Quote className="h-8 w-8 shrink-0 text-gold-400/70" />
              <p className="font-cert text-[1.12rem] italic leading-relaxed text-gold-100/95">
                “Contributed in building a AI automated Electric car.”
                <span className="mt-2 block font-sans text-[0.82rem] not-italic font-semibold uppercase tracking-[0.18em] text-gold-300/80">
                  — Certificate of Participation, Innomentis
                </span>
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-7 grid grid-cols-3 gap-3">
              <MiniFact value="5-stage" label="Perceive → act pipeline" />
              <MiniFact value="13-ray" label="Simulated LiDAR stack" />
              <MiniFact value="4 weeks" label="Structured build sprint" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------- pipeline ------------------------------ */}
      <section className="relative border-y border-white/8 bg-ink-900/40 py-24">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_70%_at_50%_40%,black,transparent)]" />
        <div className="container-x relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">How the car thinks</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">The autonomy pipeline</h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-slate-400">
              The same five-stage architecture runs in the browser Drive Lab. Switch stages to inspect the inputs,
              outputs and technologies behind each layer.
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-12">
            <PipelineExplorer />
          </Reveal>
        </div>
      </section>

      {/* --------------------------------- BOM --------------------------------- */}
      <section className="container-x py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow"><Package className="h-4 w-4" /> Hardware</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">Bill of materials</h2>
            <p className="mt-3 max-w-xl text-[0.98rem] text-slate-400">
              A representative kit for a classroom AI EV — affordable, hackable and safe, with the real-time/AI split
              between two controllers.
            </p>
          </div>
          <span className="chip chip-nova">10 core subsystems</span>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <div className="panel overflow-hidden">
            <div className="hidden grid-cols-[1.4fr_70px_1.6fr_130px] gap-4 border-b border-white/10 bg-white/[0.04] px-6 py-4 font-display text-[0.74rem] font-bold uppercase tracking-[0.2em] text-slate-400 md:grid">
              <span>Component</span><span>Qty</span><span>Role in the build</span><span className="text-right">Domain</span>
            </div>
            {BOM.map((row, i) => (
              <div
                key={row.part}
                className={`grid grid-cols-2 gap-2 px-6 py-4.5 transition-colors hover:bg-nova-400/[0.05] md:grid-cols-[1.4fr_70px_1.6fr_130px] md:items-center md:gap-4 md:py-4 ${
                  i !== BOM.length - 1 ? "border-b border-white/7" : ""
                }`}
              >
                <span className="font-display text-[0.98rem] font-bold text-white">{row.part}</span>
                <span className="stat-number text-[0.95rem] font-bold text-nova-300">×{row.qty}</span>
                <span className="col-span-2 text-[0.88rem] leading-relaxed text-slate-400 md:col-span-1">{row.role}</span>
                <span className="justify-self-start md:justify-self-end">
                  <span className={row.category === "Power" ? "chip chip-gold" : row.category === "Sensors" ? "chip chip-nova" : row.category === "Compute" ? "chip chip-violet" : "chip"}>
                    {row.category}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ------------------------------- timeline ------------------------------ */}
      <section className="relative border-t border-white/8 bg-ink-900/40 py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center"><CalendarRange className="h-4 w-4" /> 01/10/26 → 01/11/26</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">Four weeks to demo day</h2>
          </Reveal>

          <div className="relative mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="absolute left-0 right-0 top-[26px] hidden h-px bg-gradient-to-r from-transparent via-nova-400/40 to-transparent xl:block" />
            {TIMELINE.map((w, i) => (
              <Reveal key={w.week} delay={i * 120}>
                <div className="feature-card h-full">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-gradient-to-br from-nova-400 to-royal-600 font-display text-lg font-bold text-ink-950 shadow-glow-nova">
                      W{i + 1}
                    </span>
                    <div>
                      <p className="font-display text-[1.05rem] font-bold text-white">{w.week}</p>
                      <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-slate-500">{w.dates}</p>
                    </div>
                  </div>
                  <h3 className="mt-4 font-display text-[1.08rem] font-bold leading-snug text-nova-200">{w.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {w.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[0.86rem] leading-relaxed text-slate-400">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.08] px-3 py-2.5">
                    <Target className="h-4 w-4 shrink-0 text-emerald-300" />
                    <span className="text-[0.8rem] font-bold text-emerald-200">{w.milestone}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ pedagogy ------------------------------- */}
      <section className="container-x grid items-center gap-12 py-24 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <span className="eyebrow eyebrow-gold"><GraduationCap className="h-4 w-4" /> Educator Track</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-[2.4rem]">
            Built to empower <span className="text-gradient-gold">educators</span>, not just engineers
          </h2>
          <p className="mt-5 text-[1rem] leading-[1.85] text-slate-300">
            The internship explicitly focused on “empowering educators with modern technological teaching
            methodologies.” The companion Learn curriculum turns the build into teachable lessons, graduated challenge
            cards and rubrics that assess debugging and teamwork alongside the running robot.
          </p>
          <div className="mt-7 space-y-4">
            <PedagogyItem
              icon={<ClipboardCheck className="h-5 w-5" />}
              title="Challenge-card progression"
              text="Straight-line stop → obstacle halt → slalom → lane lap → AI sign reaction, each with objective success criteria."
            />
            <PedagogyItem
              icon={<Users className="h-5 w-5" />}
              title="Rotating team roles"
              text="Hardware, code, test and documentation leads rotate so every learner touches mechanics, electronics and AI."
            />
            <PedagogyItem
              icon={<GraduationCap className="h-5 w-5" />}
              title="Block → C++ → Python pathway"
              text="The same car carries learners from block coding to Arduino sensor loops to Python vision and edge AI."
            />
          </div>
          <Link href="/learn" className="btn btn-outline mt-8">
            Explore the 24 lessons <ArrowRight className="h-4.5 w-4.5" />
          </Link>
        </Reveal>
        <Reveal delay={140} className="order-1 lg:order-2">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-royal-600/30 via-transparent to-nova-500/20 blur-xl" />
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/12 shadow-panel">
              <div className="relative aspect-[3/2]">
                <Image
                  src="/images/robotics-lab.jpg"
                  alt="Educators and learners in a modern robotics and AI classroom with humanoid robot and autonomous cars"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* --------------------------------- CTA banner ------------------------------- */}
      <section className="container-x pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-nova-400/25 shadow-panel">
            <div className="absolute inset-0">
              <Image src="/images/hero-ev.jpg" alt="" fill aria-hidden sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/80 to-ink-950/40" />
            </div>
            <div className="relative flex flex-col items-start gap-7 p-9 sm:p-14 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-[2.6rem]">
                  Now drive the <span className="text-gradient-nova">digital twin</span> in your browser
                </h2>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-slate-300">
                  The Drive Lab recreates the car's sensor rays, pure-pursuit steering and CRUISE–SLOW–AVOID–STOP
                  state machine. Place cones, switch to manual, and save your runs to the dashboard.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/simulator" className="btn btn-primary px-8 py-4 text-base">
                  Launch Drive Lab <ArrowRight className="h-5 w-5" />
                </Link>
                <Link href="/dashboard" className="btn btn-outline px-8 py-4 text-base">
                  View internship dashboard
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function MiniFact({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
      <p className="stat-number text-xl font-bold text-nova-300">{value}</p>
      <p className="mt-1 text-[0.74rem] leading-snug text-slate-500">{label}</p>
    </div>
  );
}

function PedagogyItem({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4.5 transition hover:border-gold-400/30">
      <span className="icon-tile icon-tile-gold h-11 w-11 shrink-0 rounded-xl">{icon}</span>
      <div>
        <h3 className="font-display text-[1rem] font-bold text-white">{title}</h3>
        <p className="mt-1 text-[0.88rem] leading-relaxed text-slate-400">{text}</p>
      </div>
    </div>
  );
}
