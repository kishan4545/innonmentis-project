import Link from "next/link";
import { Compass, Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6">
      <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_70%_at_50%_40%,black,transparent)]" />
      <div className="hero-glow absolute inset-0" />
      <div className="relative max-w-xl text-center">
        <p className="stat-number text-[7rem] font-bold leading-none text-gradient-nova sm:text-[10rem]">404</p>
        <span className="icon-tile mx-auto -mt-4 flex h-16 w-16 rounded-2xl">
          <Compass className="h-8 w-8" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl">This route went off-track</h1>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-slate-400">
          The page you are looking for is outside the mapped circuit. Let the autonomous navigator bring you back to
          the lab.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary"><Home className="h-4.5 w-4.5" /> Back to Overview</Link>
          <Link href="/simulator" className="btn btn-gold">Drive Lab <ArrowRight className="h-4.5 w-4.5" /></Link>
        </div>
      </div>
    </section>
  );
}
