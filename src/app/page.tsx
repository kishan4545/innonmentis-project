import Image from "next/image";
import Link from "next/link";
import {
  Play,
  ShieldCheck,
  ArrowRight,
  BrainCircuit,
  Radar,
  Gauge,
  CheckCircle2,
  Quote,
  ChevronDown,
  BadgeCheck,
  CircleDot,
  Star,
  GraduationCap,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { CountUp } from "@/components/count-up";
import { Icon } from "@/components/icon-map";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { ContactSection } from "@/components/home/contact-section";
import { CertificatePreview } from "@/components/home/certificate-preview";
import { InnomentisLogo } from "@/components/certificate/certificate-art";
import { CAPABILITIES, HOME_STATS, SITE } from "@/lib/site";
import { getModules } from "@/lib/queries";
import { accentOf } from "@/lib/accent";

export const dynamic = "force-dynamic";

const MARQUEE = [
  "Autonomous Navigation",
  "Sensor Fusion",
  "Computer Vision",
  "Edge AI",
  "EV Powertrain",
  "PID Control",
  "Path Planning",
  "Obstacle Avoidance",
  "Robotics Pedagogy",
  "LiDAR & Ultrasonic",
];

export default async function HomePage() {
  const modules = await getModules();

  return (
    <>
      {/* ================================= HERO ================================= */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <Image
          src="/images/hero-ev.jpg"
          alt="Futuristic AI automated electric car with glowing cyan LiDAR and sensor rings in a dark robotics lab"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[64%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/75" />
        <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(75%_75%_at_28%_42%,black,transparent)]" />

        {/* floating HUD — telemetry card */}
        <div className="absolute bottom-[13%] right-[4.5%] z-10 hidden w-[268px] xl:block">
          <div className="glass-strong animate-float-y rounded-2xl p-4.5 shadow-glow-nova">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-display text-[0.7rem] font-bold uppercase tracking-[0.22em] text-slate-300">
                <ActivityIcon /> Autonomy HUD
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[0.66rem] font-bold text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> AVOID
              </span>
            </div>
            <div className="mt-4 space-y-3">
              <HudBar label="Speed" value="34 km/h" pct={38} />
              <HudBar label="Battery" value="82%" pct={82} tone="green" />
              <HudBar label="Sensor confidence" value="96%" pct={96} />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[0.74rem]">
              <span className="text-slate-400">Obstacles cleared</span>
              <span className="stat-number font-bold text-emerald-300">16</span>
            </div>
          </div>
        </div>
        <div className="absolute right-[6%] top-[20%] z-10 hidden 2xl:flex">
          <span className="chip chip-nova animate-float-y px-4 py-2 text-[0.8rem] [animation-delay:1.4s]">
            <BrainCircuit className="h-4 w-4" /> Edge vision · lane lock
          </span>
        </div>

        <div className="container-x relative pb-28 pt-36">
          <div className="max-w-2xl 2xl:max-w-3xl">
            <Reveal>
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] py-1.5 pl-2 pr-4 backdrop-blur-md">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-300 px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-ink-950">
                  <BadgeCheck className="h-3.5 w-3.5" /> Certified
                </span>
                <span className="text-[0.8rem] font-semibold tracking-wide text-slate-200">
                  {SITE.intern} · {SITE.program} · {SITE.org} {SITE.city}
                </span>
              </div>
            </Reveal>

            <Reveal delay={110}>
              <h1 className="mt-6 font-display text-[2.7rem] font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.4rem]">
                Robotics, AI &amp; the
                <br />
                <span className="text-gradient-nova">Self-Driving EV</span>
                <br />
                <span className="text-gradient-gold">One Interactive Lab.</span>
              </h1>
            </Reveal>

            <Reveal delay={220}>
              <p className="mt-6 max-w-xl text-[1.02rem] leading-[1.8] text-slate-300 sm:text-[1.12rem]">
                Born from the Innomentis Certificate of Participation ({SITE.window}), AutoNova Lab turns Kishan
                Sai's capstone — contributing to an <strong className="font-semibold text-white">AI automated Electric car</strong> —
                into a playable driving simulator, a 24-lesson robotics &amp; AI curriculum, a complete build blueprint
                and a verifiable digital credential.
              </p>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link href="/simulator" className="btn btn-primary px-7 py-4 text-base">
                  <Play className="h-5 w-5 fill-current" /> Launch Drive Lab
                </Link>
                <Link href="/verify" className="btn btn-gold px-7 py-4 text-base">
                  <ShieldCheck className="h-5 w-5" /> Verify Certificate
                </Link>
              </div>
            </Reveal>

            <Reveal delay={420}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-certred-500 to-royal-700 font-display text-lg font-bold text-white shadow-glow-gold">
                    KS
                  </span>
                  <div>
                    <p className="text-[0.95rem] font-bold text-white">M Kishan Sai</p>
                    <p className="text-[0.8rem] text-slate-400">Robotics Technology &amp; AI Intern · Innomentis, Bengaluru</p>
                  </div>
                </div>
                <div className="hidden h-10 w-px bg-white/15 sm:block" />
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-gold-400 text-gold-400" />
                  ))}
                  <span className="ml-2 text-[0.82rem] font-semibold text-slate-300">Capstone: AI EV delivered</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <a
          href="#capabilities"
          aria-label="Scroll to explore"
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-slate-400 transition hover:text-nova-300 md:flex"
        >
          <span className="text-[0.66rem] font-bold uppercase tracking-[0.3em]">Explore</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </section>

      {/* =============================== MARQUEE =============================== */}
      <div className="overflow-hidden border-y border-white/10 bg-ink-900/70 py-5">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {MARQUEE.map((m) => (
                <span key={`${dup}-${m}`} className="flex items-center">
                  <span className="whitespace-nowrap px-7 font-display text-[0.95rem] font-bold uppercase tracking-[0.24em] text-slate-300">
                    {m}
                  </span>
                  <CircleDot className="h-3.5 w-3.5 text-nova-400" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ================================ STATS ================================ */}
      <section className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-16 lg:grid-cols-4">
        {HOME_STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <div className="text-center lg:text-left">
              <p className="stat-number text-5xl font-bold text-gradient-nova sm:text-6xl">
                <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals} />
              </p>
              <p className="mt-2.5 text-[0.86rem] font-semibold uppercase tracking-[0.16em] text-slate-500">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* ============================== CAPABILITIES ============================ */}
      <section id="capabilities" className="relative scroll-mt-24 border-t border-white/8 bg-ink-900/35 py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Project Scope</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
              One internship, <span className="text-gradient-nova">six engineering disciplines</span>
            </h2>
            <p className="mt-5 text-[1.02rem] leading-relaxed text-slate-400">
              The certificate describes an internship focused on practical skills in Robotics and Artificial
              Intelligence. This lab turns each discipline into something you can see, run and learn.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 110}>
                <div className="feature-card h-full">
                  <div className="flex items-center justify-between">
                    <span className={c.tag === "Pedagogy" ? "icon-tile icon-tile-gold" : c.tag === "AI" ? "icon-tile icon-tile-violet" : "icon-tile"}>
                      <Icon name={c.icon} className="h-6 w-6" />
                    </span>
                    <span className="chip">{c.tag}</span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.18rem] font-bold text-white">{c.title}</h3>
                  <p className="mt-2.5 text-[0.92rem] leading-[1.75] text-slate-400">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ BUILD FEATURE ============================ */}
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <Reveal>
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-nova-500/20 via-transparent to-royal-600/25 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.8rem] border border-white/12 shadow-panel">
              <div className="relative aspect-[4/3]">
                <Image src="/images/ev-build.jpg" alt="Building the AI automated electric car prototype" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-6 left-5 flex items-center gap-3 rounded-2xl border border-white/12 bg-ink-900/92 p-4 shadow-panel backdrop-blur-xl sm:left-8">
              <span className="icon-tile icon-tile-gold h-11 w-11 rounded-xl"><Gauge className="h-5 w-5" /></span>
              <div>
                <p className="stat-number text-lg font-bold leading-none text-white">Sense → Think → Act</p>
                <p className="mt-1 text-[0.76rem] text-slate-400">The closed loop of the AI EV</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">The Flagship Build</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] text-white sm:text-[2.7rem]">
              “Contributed in building a <span className="text-gradient-nova">AI automated Electric car</span>”
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 text-[1rem] leading-[1.85] text-slate-300">
              Over four weeks at Innomentis, Kishan worked through the complete robotics stack — assembling the
              chassis and EV powertrain, wiring ultrasonic, IR and camera sensors, programming the real-time safety
              loop, and testing the autonomous navigation behaviour on the track.
            </p>
          </Reveal>
          <div className="mt-7 space-y-3.5">
            {[
              "Fused ultrasonic, IR, IMU and camera sensing for reliable obstacle detection",
              "Waypoint following with pure-pursuit steering and PD lane control",
              "CRUISE → SLOW → AVOID → STOP safety state machine with hard-stop layer",
              "Edge AI vision for lanes, cones and object reactions",
            ].map((t, i) => (
              <Reveal key={t} delay={180 + i * 80}>
                <p className="flex items-start gap-3 text-[0.96rem] leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" /> {t}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={520}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/project" className="btn btn-primary">Explore the full build <ArrowRight className="h-4.5 w-4.5" /></Link>
              <Link href="/simulator" className="btn btn-outline">Try the driving lab</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================== SIMULATOR TEASER ========================== */}
      <section className="container-x pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-nova-400/22 bg-ink-900/60 shadow-panel">
            <div className="grid lg:grid-cols-[1.15fr_1fr]">
              <div className="relative min-h-[300px] overflow-hidden">
                <Image src="/images/hero-ev.jpg" alt="AI EV simulator preview" fill sizes="(max-width:1024px) 100vw, 55vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink-900/85 lg:bg-gradient-to-r lg:from-ink-900/30 lg:to-ink-900" />
                <Link
                  href="/simulator"
                  aria-label="Open Drive Lab"
                  className="group absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-nova-400 text-ink-950 shadow-[0_0_0_12px_rgba(56,225,255,0.15),0_24px_60px_-12px_rgba(56,225,255,0.9)] transition-transform hover:scale-105"
                >
                  <Play className="ml-1 h-9 w-9 fill-current" />
                </Link>
              </div>
              <div className="p-9 sm:p-12">
                <span className="eyebrow"><Radar className="h-4 w-4" /> Interactive · No hardware needed</span>
                <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Drive the autonomy stack in your browser
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.8] text-slate-400">
                  A real-time 2D simulation with ray-cast sensors, a Catmull-Rom race circuit, pure-pursuit path
                  tracking, battery drain, lap counting and an explainable AI decision log. Place cones, switch to
                  manual WASD driving, then save your session to the PostgreSQL dashboard.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <TeaserStat value="4" label="Track scenarios" />
                  <TeaserStat value="13" label="Ray sensors" />
                  <TeaserStat value="60fps" label="Canvas engine" />
                  <TeaserStat value="∞" label="Cone placements" />
                </div>
                <Link href="/simulator" className="btn btn-primary mt-8 w-full sm:w-auto">
                  Enter the Drive Lab <ArrowRight className="h-4.5 w-4.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ========================= CURRICULUM PREVIEW ========================= */}
      <section className="border-t border-white/8 bg-ink-900/35 py-24">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <span className="eyebrow"><GraduationCap className="h-4 w-4" /> Learn</span>
              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">Six modules · 24 lessons</h2>
              <p className="mt-4 text-[1rem] leading-relaxed text-slate-400">
                A complete pathway from “what is a robot?” to deploying AI on the edge — with an educator pedagogy
                track built for modern teaching methodologies.
              </p>
            </div>
            <Link href="/learn" className="btn btn-outline">View all curriculum <ArrowRight className="h-4.5 w-4.5" /></Link>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((m, i) => {
              const a = accentOf(m.accent);
              return (
                <Reveal key={m.id} delay={(i % 3) * 100}>
                  <Link href={`/learn/${m.slug}`} className="feature-card group flex h-full flex-col">
                    <div className="flex items-center justify-between">
                      <span className={a.tile}><Icon name={m.icon} className="h-6 w-6" /></span>
                      <span className="font-display text-3xl font-bold text-white/10">{String(m.orderIndex).padStart(2, "0")}</span>
                    </div>
                    <span className={`chip mt-5 w-fit ${a.chip}`}>{m.category}</span>
                    <h3 className="mt-3 font-display text-[1.12rem] font-bold leading-snug text-white transition group-hover:text-nova-200">{m.title}</h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-[0.88rem] leading-relaxed text-slate-400">{m.description}</p>
                    <p className={`mt-4 inline-flex items-center gap-1.5 text-[0.82rem] font-bold ${a.text}`}>
                      {m.lessonsCount} lessons · {m.durationMinutes} min
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================== CERTIFICATE VERIFY ======================= */}
      <section className="container-x grid items-center gap-12 py-24 lg:grid-cols-[0.95fr_1.25fr]">
        <div>
          <Reveal>
            <span className="eyebrow eyebrow-gold"><ShieldCheck className="h-4 w-4" /> Verified Credential</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] text-white sm:text-[2.7rem]">
              The certificate, <span className="text-gradient-gold">rendered &amp; verifiable</span>
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.85] text-slate-400">
              The original Gold-Seal Certificate of Participation is recreated as a data-driven digital credential
              backed by PostgreSQL. Verify <span className="font-mono text-[0.88em] font-bold text-gold-300">{SITE.credentialId}</span> to
              retrieve the signed record, issue details and a scannable QR.
            </p>
          </Reveal>
          <div className="mt-8 space-y-3.5">
            {[
              "Database-backed lookup with graceful canonical fallback",
              "Faithful gold-ribbon, filigree and signature artwork in SVG",
              "Verification QR linking straight to the credential",
            ].map((t, i) => (
              <Reveal key={t} delay={120 + i * 80}>
                <p className="flex items-start gap-3 text-[0.95rem] text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" /> {t}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={380}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/verify" className="btn btn-gold">Verify this certificate <ArrowRight className="h-4.5 w-4.5" /></Link>
              <Link href="/dashboard" className="btn btn-outline">Intern dashboard</Link>
            </div>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-gold-500/18 via-transparent to-royal-600/25 blur-2xl" />
            <div className="relative rounded-[1.4rem] border border-gold-400/20 bg-ink-900/50 p-3 shadow-panel sm:p-5">
              <CertificatePreview />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============================= APPRECIATION =========================== */}
      <section className="container-x pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-gold-400/28 bg-[linear-gradient(150deg,#10134a_0%,#0a1228_45%,#241b05_100%)] p-9 text-center sm:p-16">
            <div className="dot-bg absolute inset-0 opacity-25" />
            <Quote className="absolute left-8 top-8 h-16 w-16 text-gold-400/15" />
            <Quote className="absolute bottom-8 right-8 h-16 w-16 rotate-180 text-gold-400/15" />
            <div className="relative mx-auto max-w-3xl">
              <InnomentisLogo uid="home-appr" compact />
              <p className="mt-8 font-cert text-[1.55rem] italic leading-[1.55] text-gold-100 sm:text-[2rem]">
                “We appreciate your enthusiasm, dedication and commitment to continuous learning.”
              </p>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-slate-300">
                Awarded for successful participation in the Robotics Technology &amp; AI Internship, held from{" "}
                <strong className="text-white">01/10/26 to 01/11/26</strong> by{" "}
                <strong className="text-white">INNOMENTIS, Bengaluru</strong>.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
                <Signature name="SIVA M" role="CEO" script="Siva M" />
                <span className="hidden h-12 w-px bg-white/15 sm:block" />
                <Signature name="AJITH KONDURU" role="Director" script="Ajith" blue />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ================================= FAQ ================================ */}
      <section className="border-t border-white/8 bg-ink-900/35 py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Questions</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">Everything about the lab</h2>
          </Reveal>
          <FaqAccordion />
        </div>
      </section>

      {/* =============================== CONTACT ============================= */}
      <ContactSection />
    </>
  );
}

function HudBar({ label, value, pct, tone = "nova" }: { label: string; value: string; pct: number; tone?: "nova" | "green" }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[0.74rem]">
        <span className="font-semibold text-slate-400">{label}</span>
        <span className="stat-number font-bold text-white">{value}</span>
      </div>
      <div className="telemetry-bar mt-1.5 h-1.5">
        <span style={{ width: `${pct}%`, background: tone === "green" ? "linear-gradient(90deg,#34d399,#a7f3d0)" : undefined }} />
      </div>
    </div>
  );
}

function ActivityIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38e1ff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}

function TeaserStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-center">
      <p className="stat-number text-xl font-bold text-nova-300">{value}</p>
      <p className="mt-0.5 text-[0.72rem] font-semibold uppercase tracking-wider text-slate-500">{label}</p>
    </div>
  );
}

function Signature({ name, role, script, blue = false }: { name: string; role: string; script: string; blue?: boolean }) {
  return (
    <div className="text-center">
      <p className={`signature-script text-[44px] leading-none ${blue ? "text-royal-400" : "text-white/90"}`}>{script}</p>
      <div className="mx-auto mt-2 h-px w-44 bg-white/25" />
      <p className="mt-2 font-cert text-[1.15rem] font-extrabold tracking-wide text-certred-500">{name}</p>
      <p className="text-[0.82rem] font-bold uppercase tracking-[0.2em] text-slate-400">{role}</p>
    </div>
  );
}
