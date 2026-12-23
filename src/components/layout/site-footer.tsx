import Link from "next/link";
import { MapPin, Mail, ShieldCheck, ArrowUpRight, Cpu } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { NAV_ITEMS, SITE } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/10 bg-[#050a18]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-nova-400/60 to-transparent" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-royal-600/20 blur-[120px]" />

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <BrandLogo />
          <p className="mt-5 max-w-sm text-[0.93rem] leading-relaxed text-slate-400">
            An interactive Robotics × AI × Electric-Vehicle learning lab built from the
            Innomentis internship certificate of <span className="font-semibold text-slate-200">{SITE.intern}</span> —
            drive the autonomous EV in the browser, study the six-module curriculum, and verify the credential on-chain-style in PostgreSQL.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="chip chip-nova"><Cpu className="h-3.5 w-3.5" /> Edge AI</span>
            <span className="chip chip-gold">EV Systems</span>
            <span className="chip">Robotics</span>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.22em] text-white">Explore</h3>
          <ul className="mt-5 space-y-3">
            {NAV_ITEMS.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="group inline-flex items-center gap-1.5 text-[0.92rem] text-slate-400 transition hover:text-nova-300"
                >
                  {n.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.22em] text-white">Program</h3>
          <ul className="mt-5 space-y-3 text-[0.92rem] text-slate-400">
            <li>Robotics Technology &amp; AI</li>
            <li>AI Automated Electric Car</li>
            <li>Educator Pedagogy Track</li>
            <li>
              <Link href="/verify" className="inline-flex items-center gap-1.5 text-gold-300 transition hover:text-gold-200">
                <ShieldCheck className="h-4 w-4" /> Verify credential
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.22em] text-white">Internship Base</h3>
          <ul className="mt-5 space-y-4 text-[0.92rem] text-slate-400">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-nova-400" />
              <span>
                {SITE.org}, {SITE.city}
                <br />
                <span className="text-slate-500">{SITE.window}</span>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-nova-400" />
              <a href={`mailto:${SITE.email}`} className="break-all transition hover:text-nova-300">
                {SITE.email}
              </a>
            </li>
          </ul>
          <Link href="/#contact" className="btn btn-outline btn-sm mt-6">
            Contact the lab
          </Link>
        </div>
      </div>

      <div className="relative border-t border-white/8">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-center text-[0.8rem] text-slate-500 md:flex-row md:text-left">
          <p>
            © {year} {SITE.legalName}. A portfolio project inspired by the Innomentis Certificate of Participation.
          </p>
          <p className="font-mono text-[0.74rem] tracking-wider text-slate-500">
            CREDENTIAL <span className="text-gold-300/90">{SITE.credentialId}</span> · POSTGRESQL · NEXT.JS
          </p>
        </div>
      </div>
    </footer>
  );
}
