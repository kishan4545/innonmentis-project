"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShieldCheck, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { NAV_ITEMS, SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-ink-950/85 backdrop-blur-xl shadow-[0_10px_40px_-18px_rgba(0,0,0,0.9)]"
          : "border-b border-transparent bg-gradient-to-b from-ink-950/70 to-transparent"
      )}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <BrandLogo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-lg px-3.5 py-2 text-[0.92rem] font-medium transition-colors duration-200",
                isActive(item.href) ? "text-white" : "text-slate-300 hover:text-white"
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute inset-x-3 -bottom-[2px] h-[2.5px] rounded-full bg-gradient-to-r from-nova-400 to-royal-400 shadow-[0_0_12px_rgba(56,225,255,0.9)]" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link href="/verify" className="btn btn-gold btn-sm hidden sm:inline-flex">
            <ShieldCheck className="h-4 w-4" />
            Verify Certificate
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-nova-400/60 hover:text-nova-300 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden border-t border-white/10 bg-ink-950/97 backdrop-blur-2xl transition-[max-height,opacity] duration-300",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="container-x flex flex-col gap-1 py-5" aria-label="Mobile">
          {NAV_ITEMS.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition",
                isActive(item.href)
                  ? "bg-nova-400/10 text-nova-300 border border-nova-400/25"
                  : "text-slate-200 border border-transparent hover:bg-white/5"
              )}
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {item.label}
              <ArrowUpRight className="h-4 w-4 opacity-60" />
            </Link>
          ))}
          <Link href="/verify" className="btn btn-gold mt-3">
            <ShieldCheck className="h-4.5 w-4.5" />
            Verify Certificate · {SITE.credentialId}
          </Link>
        </nav>
      </div>
    </header>
  );
}
