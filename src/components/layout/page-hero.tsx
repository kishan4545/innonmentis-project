import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden pt-[120px] pb-12 sm:pt-[140px] sm:pb-16", className)}>
      <div className="absolute inset-0 grid-bg opacity-70 [mask-image:radial-gradient(75%_60%_at_50%_0%,black,transparent)]" />
      <div className="hero-glow absolute inset-0" />
      <div className="container-x relative">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <Reveal delay={90}>
          <h1 className="mt-4 max-w-4xl font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={170}>
            <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-slate-400 sm:text-lg">{description}</p>
          </Reveal>
        )}
        {children && <Reveal delay={230}>{children}</Reveal>}
      </div>
    </section>
  );
}
