import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Radar, Route, ShieldCheck, Cpu } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { EVSimulator } from "@/components/simulator/ev-simulator";
import { Reveal } from "@/components/reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Drive Lab · AI Electric Car Simulator",
  description:
    "Run a real-time autonomous electric-car simulation in the browser: ray-cast sensors, pure-pursuit steering, obstacle-avoidance state machine, manual WASD mode and persisted session telemetry.",
};

export default function SimulatorPage() {
  return (
    <>
      <PageHero
        eyebrow="AutoNova Drive Lab"
        title={
          <>
            Drive the <span className="text-gradient-nova">AI automated EV</span> — right in your browser
          </>
        }
        description="A faithful software twin of the internship car's autonomy stack. Watch the AI read 13 ray sensors, track the racing line and avoid cones — then switch to Manual and set a lap record. Every saved session is written to PostgreSQL."
      />
      <section className="container-x pb-24">
        <Reveal>
          <EVSimulator />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <MappingCard
            icon={<Radar className="h-6 w-6" />}
            title="Ray sensors → real rangefinders"
            text="The 13 cast rays model the same time-of-flight geometry as the car's HC-SR04 ultrasonics and spinning LiDAR scan: distance to the nearest obstacle or road edge."
          />
          <MappingCard
            icon={<Route className="h-6 w-6" />}
            title="Pure Pursuit → waypoint navigation"
            text="The dense Catmull-Rom centreline is the virtual equivalent of the track waypoints the physical car follows, with look-ahead steering and PD curve damping."
          />
          <MappingCard
            icon={<ShieldCheck className="h-6 w-6" />}
            title="FSM → safety state machine"
            text="CRUISE · SLOW · AVOID · STOP mirrors the deployed behaviour layer, including an independent hard-stop philosophy that never trusts the AI blindly."
          />
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl border border-white/10 bg-gradient-to-r from-royal-800/40 via-ink-850 to-ink-850 p-8 sm:flex-row sm:p-10">
            <div className="flex items-start gap-4">
              <span className="icon-tile hidden h-14 w-14 shrink-0 rounded-2xl sm:flex"><Cpu className="h-7 w-7" /></span>
              <div>
                <h2 className="font-display text-2xl font-bold text-white">Finished a run? See it on the dashboard.</h2>
                <p className="mt-1.5 max-w-xl text-[0.94rem] text-slate-400">
                  Save your session inside the simulator, then open the mission-control dashboard to compare it with
                  Kishan's internship test runs and the community feed.
                </p>
              </div>
            </div>
            <Link href="/dashboard" className="btn btn-gold shrink-0">
              Open Dashboard <ArrowRight className="h-4.5 w-4.5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function MappingCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <Reveal>
      <div className="feature-card h-full">
        <span className="icon-tile">{icon}</span>
        <h3 className="mt-5 font-display text-[1.08rem] font-bold text-white">{title}</h3>
        <p className="mt-2.5 text-[0.9rem] leading-[1.75] text-slate-400">{text}</p>
      </div>
    </Reveal>
  );
}
