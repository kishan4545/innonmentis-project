import Link from "next/link";
import { cn } from "@/lib/cn";

export function LogoMark({ size = 42, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logo-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2a31b0" />
          <stop offset="0.55" stopColor="#123a8f" />
          <stop offset="1" stopColor="#0e7fa8" />
        </linearGradient>
        <linearGradient id="logo-bolt" x1="24" y1="10" x2="24" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#8ff0ff" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="43" height="43" rx="12" fill="url(#logo-bg)" />
      <rect x="2.5" y="2.5" width="43" height="43" rx="12" stroke="#7ceaff" strokeOpacity="0.55" strokeWidth="1.4" />
      {/* circuit nodes */}
      <path d="M10 15h5l3 3" stroke="#7ceaff" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="10" cy="15" r="2" fill="#38e1ff" />
      <path d="M38 33h-5l-3-3" stroke="#e6c05e" strokeOpacity="0.85" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="38" cy="33" r="2" fill="#e6c05e" />
      {/* lightning bolt / EV energy */}
      <path
        d="M26.4 9.5 15 26.2h7.1L20.6 38.5 33 21.1h-7.4l.8-11.6Z"
        fill="url(#logo-bolt)"
        stroke="#04222e"
        strokeOpacity="0.25"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandLogo({
  compact = false,
  className,
  onClick,
}: {
  compact?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link href="/" onClick={onClick} className={cn("group flex items-center gap-3", className)} aria-label="AutoNova Lab home">
      <LogoMark className="transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.28rem] font-bold tracking-tight text-white">
          Auto<span className="text-nova-400">Nova</span>
          <span className="ml-1.5 align-middle text-[0.62rem] font-bold uppercase tracking-[0.32em] text-gold-300">
            Lab
          </span>
        </span>
        {!compact && (
          <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.34em] text-slate-400">
            Robotics · AI · EV
          </span>
        )}
      </span>
    </Link>
  );
}
