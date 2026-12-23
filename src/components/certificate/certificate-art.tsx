// Original SVG artwork recreating the visual language of the internship
// certificate: gold filigree corners, mascot wordmark, friendly robot and
// the AI brain-chip circuit emblem.

export function CornerOrnament({ uid, className }: { uid: string; className?: string }) {
  const g = `${uid}-cornerGold`;
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9ecbf" />
          <stop offset="0.42" stopColor="#e3bd57" />
          <stop offset="0.75" stopColor="#c9932b" />
          <stop offset="1" stopColor="#8a6316" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 128 V42 C16 25 25 16 42 16 H128" stroke="#241704" strokeWidth="11" />
        <path d="M16 128 V42 C16 25 25 16 42 16 H128" stroke={`url(#${g})`} strokeWidth="6" />
        <path d="M32 128 V54 C32 41 41 32 54 32 H128" stroke="#241704" strokeWidth="8" />
        <path d="M32 128 V54 C32 41 41 32 54 32 H128" stroke={`url(#${g})`} strokeWidth="4.5" />
        <path
          d="M44 46 c-11 0 -20 9 -20 20 c0 9 7 16 16 16 c7 0 12 -5 12 -11 c0 -5 -4 -9 -9 -9"
          stroke={`url(#${g})`}
          strokeWidth="4.5"
        />
        <path d="M74 16 c7 -9 20 -11 29 -5 c-7 9 -20 11 -29 5 Z" fill={`url(#${g})`} stroke="#241704" strokeWidth="2.2" />
        <path d="M16 74 c-9 7 -11 20 -5 29 c9 -7 11 -20 5 -29 Z" fill={`url(#${g})`} stroke="#241704" strokeWidth="2.2" />
        <path d="M96 22 c8 2 14 8 16 16" stroke="#241704" strokeWidth="6" />
        <path d="M96 22 c8 2 14 8 16 16" stroke={`url(#${g})`} strokeWidth="3" />
        <circle cx="16" cy="16" r="8" fill={`url(#${g})`} stroke="#241704" strokeWidth="2.5" />
        <circle cx="16" cy="16" r="2.6" fill="#241704" />
        <circle cx="128" cy="16" r="4.5" fill={`url(#${g})`} stroke="#241704" strokeWidth="2" />
        <circle cx="16" cy="128" r="4.5" fill={`url(#${g})`} stroke="#241704" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function MascotMark({ size = 76, uid = "m" }: { size?: number; uid?: string }) {
  const ring = `${uid}-ring`;
  const suit = `${uid}-suit`;
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id={ring} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#19a7ec" />
          <stop offset="1" stopColor="#0b5fb4" />
        </linearGradient>
        <linearGradient id={suit} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd84d" />
          <stop offset="1" stopColor="#f0a51c" />
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="45" fill={`url(#${ring})`} />
      <circle cx="48" cy="48" r="45" fill="none" stroke="#083a78" strokeWidth="2" />
      <circle cx="48" cy="48" r="37" fill="#eaf7ff" />
      {/* flying kid robot */}
      <g>
        <path d="M30 70 c-6 4 -12 3 -15 -2 c5 -4 11 -3 15 2 Z" fill="#1f86d8" />
        <path d="M66 70 c6 4 12 3 15 -2 c-5 -4 -11 -3 -15 2 Z" fill="#1f86d8" />
        <rect x="40" y="58" width="16" height="20" rx="8" fill={`url(#${suit})`} stroke="#b9760a" strokeWidth="1.6" />
        <circle cx="48" cy="38" r="20" fill={`url(#${suit})`} stroke="#b9760a" strokeWidth="1.8" />
        <path d="M30 36 a18 18 0 0 1 36 0 Z" fill="#1f86d8" />
        <ellipse cx="48" cy="41" rx="13.5" ry="11" fill="#ffffff" />
        <circle cx="43" cy="40" r="2.6" fill="#10245c" />
        <circle cx="53" cy="40" r="2.6" fill="#10245c" />
        <path d="M43 46 q5 4 10 0" stroke="#10245c" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M28 52 q-8 2 -10 9" stroke="#f0a51c" strokeWidth="7" strokeLinecap="round" fill="none" />
        <circle cx="17" cy="62" r="4.5" fill="#1f86d8" />
        <path d="M68 52 q8 2 10 9" stroke="#f0a51c" strokeWidth="7" strokeLinecap="round" fill="none" />
        <circle cx="79" cy="62" r="4.5" fill="#1f86d8" />
        <circle cx="48" cy="20" r="3.4" fill="#ff5a3c" />
      </g>
    </svg>
  );
}

export function InnomentisLogo({ uid = "logo", compact = false }: { uid?: string; compact?: boolean }) {
  return (
    <div className="flex flex-col items-center select-none">
      <div className="flex items-center">
        <span
          className="font-display font-extrabold leading-none tracking-tight text-[#1684d6]"
          style={{ fontSize: compact ? 30 : 58, textShadow: "0 2px 0 rgba(11,95,180,0.18)" }}
        >
          Inn
        </span>
        <MascotMark size={compact ? 40 : 74} uid={uid} />
        <span
          className="font-display font-extrabold leading-none tracking-tight text-[#1684d6]"
          style={{ fontSize: compact ? 30 : 58, textShadow: "0 2px 0 rgba(11,95,180,0.18)" }}
        >
          mentis
        </span>
      </div>
      <span
        className="font-semibold text-[#20242c]"
        style={{ fontSize: compact ? 11 : 21, marginTop: compact ? 1 : -2, letterSpacing: "0.01em" }}
      >
        Innovate.Build.Achieve
      </span>
      <span
        className="font-display font-bold text-[#1684d6]"
        style={{ fontSize: compact ? 9 : 15, letterSpacing: compact ? "0.32em" : "0.5em", marginTop: 2, paddingLeft: "0.5em" }}
      >
        BENGALURU
      </span>
    </div>
  );
}

export function RobotIllustration({ uid = "robot", className }: { uid?: string; className?: string }) {
  const body = `${uid}-body`;
  const visor = `${uid}-visor`;
  return (
    <svg viewBox="0 0 220 320" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#e6edf7" />
          <stop offset="1" stopColor="#b9c6dd" />
        </linearGradient>
        <linearGradient id={visor} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a3a63" />
          <stop offset="1" stopColor="#070d20" />
        </linearGradient>
      </defs>
      {/* ground shadow */}
      <ellipse cx="108" cy="306" rx="72" ry="12" fill="rgba(20,26,80,0.18)" />
      {/* legs / boots with wheels */}
      <rect x="74" y="214" width="20" height="58" rx="10" fill={`url(#${body})`} stroke="#93a3c4" strokeWidth="2" />
      <rect x="126" y="214" width="20" height="58" rx="10" fill={`url(#${body})`} stroke="#93a3c4" strokeWidth="2" />
      <circle cx="84" cy="240" r="6" fill="#2b6fd6" />
      <circle cx="136" cy="240" r="6" fill="#2b6fd6" />
      <path d="M60 272 h46 a12 12 0 0 1 12 12 v8 h-70 v-8 a12 12 0 0 1 12 -12 Z" fill={`url(#${body})`} stroke="#93a3c4" strokeWidth="2" />
      <path d="M114 272 h46 a12 12 0 0 1 12 12 v8 h-70 v-8 a12 12 0 0 1 12 -12 Z" fill={`url(#${body})`} stroke="#93a3c4" strokeWidth="2" />
      <circle cx="80" cy="292" r="9" fill="#1a2340" />
      <circle cx="140" cy="292" r="9" fill="#1a2340" />
      <circle cx="80" cy="292" r="3.4" fill="#7ceaff" />
      <circle cx="140" cy="292" r="3.4" fill="#7ceaff" />
      {/* right arm down (viewer left) */}
      <path d="M66 132 q-26 18 -24 52" stroke={`url(#${body})`} strokeWidth="17" strokeLinecap="round" fill="none" />
      <circle cx="42" cy="188" r="11" fill={`url(#${body})`} stroke="#93a3c4" strokeWidth="2" />
      {/* left arm extended welcoming (viewer right) */}
      <path d="M154 130 q34 6 46 30" stroke={`url(#${body})`} strokeWidth="17" strokeLinecap="round" fill="none" />
      <circle cx="202" cy="163" r="12" fill={`url(#${body})`} stroke="#93a3c4" strokeWidth="2" />
      <path d="M196 158 l12 -6 M200 164 l14 0 M197 170 l11 7" stroke="#93a3c4" strokeWidth="3" strokeLinecap="round" />
      {/* torso */}
      <rect x="60" y="112" width="100" height="112" rx="34" fill={`url(#${body})`} stroke="#93a3c4" strokeWidth="2.5" />
      <rect x="80" y="138" width="60" height="44" rx="14" fill="#d7e1f2" stroke="#93a3c4" strokeWidth="2" />
      <circle cx="110" cy="160" r="11" fill="#12c6e8" />
      <circle cx="110" cy="160" r="5" fill="#d9fbff" />
      <rect x="88" y="192" width="44" height="7" rx="3.5" fill="#aab9d8" />
      {/* neck */}
      <rect x="98" y="98" width="24" height="20" rx="8" fill="#c3cfe6" />
      {/* head */}
      <rect x="52" y="28" width="116" height="82" rx="34" fill={`url(#${body})`} stroke="#93a3c4" strokeWidth="2.5" />
      <rect x="66" y="46" width="88" height="48" rx="22" fill={`url(#${visor})`} />
      <ellipse cx="92" cy="66" rx="9" ry="7" fill="#0b1633" stroke="#7ceaff" strokeWidth="2" />
      <ellipse cx="128" cy="66" rx="9" ry="7" fill="#0b1633" stroke="#7ceaff" strokeWidth="2" />
      <circle cx="94" cy="64" r="2.4" fill="#b6f3ff" />
      <circle cx="130" cy="64" r="2.4" fill="#b6f3ff" />
      <path d="M96 84 q14 9 28 0" stroke="#7ceaff" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* antenna */}
      <path d="M110 28 V12" stroke="#93a3c4" strokeWidth="4" strokeLinecap="round" />
      <circle cx="110" cy="10" r="6" fill="#38e1ff" />
      <circle cx="110" cy="10" r="10" fill="none" stroke="rgba(56,225,255,0.4)" strokeWidth="2" />
      {/* ear caps */}
      <circle cx="52" cy="68" r="9" fill="#2b6fd6" />
      <circle cx="168" cy="68" r="9" fill="#2b6fd6" />
    </svg>
  );
}

export function AiBrainMark({ uid = "ai", className }: { uid?: string; className?: string }) {
  const chip = `${uid}-chip`;
  return (
    <svg viewBox="0 0 260 260" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={chip} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a31b0" />
          <stop offset="1" stopColor="#10134a" />
        </linearGradient>
      </defs>
      {/* circuit traces */}
      <g stroke="#2f9fd8" strokeWidth="2.4" fill="none" strokeLinecap="round">
        <path d="M130 26 V58" />
        <path d="M130 202 V234" />
        <path d="M26 130 H64" />
        <path d="M196 130 H234" />
        <path d="M52 52 l30 30" />
        <path d="M208 52 l-30 30" />
        <path d="M52 208 l30 -30" />
        <path d="M208 208 l-30 -30" />
        <path d="M92 34 l8 26" />
        <path d="M168 34 l-8 26" />
        <path d="M92 226 l8 -26" />
        <path d="M168 226 l-8 -26" />
      </g>
      <g fill="#eaf7ff" stroke="#2f9fd8" strokeWidth="2.4">
        <circle cx="130" cy="22" r="5" />
        <circle cx="130" cy="238" r="5" />
        <circle cx="22" cy="130" r="5" />
        <circle cx="238" cy="130" r="5" />
        <circle cx="49" cy="49" r="4.5" />
        <circle cx="211" cy="49" r="4.5" />
        <circle cx="49" cy="211" r="4.5" />
        <circle cx="211" cy="211" r="4.5" />
        <circle cx="91" cy="30" r="3.6" />
        <circle cx="169" cy="30" r="3.6" />
        <circle cx="91" cy="230" r="3.6" />
        <circle cx="169" cy="230" r="3.6" />
      </g>
      {/* brain */}
      <path
        d="M130 66
           c-10 -16 -38 -14 -44 6
           c-20 -2 -34 16 -28 34
           c-12 12 -6 34 12 38
           c4 18 30 24 42 10
           c8 8 22 8 30 0
           c12 14 38 8 42 -10
           c18 -4 24 -26 12 -38
           c6 -18 -8 -36 -28 -34
           c-6 -20 -34 -22 -44 -6 Z"
        fill="rgba(29,34,135,0.10)"
        stroke="#1d2287"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <g stroke="#1d2287" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.85">
        <path d="M104 84 c-8 10 -8 22 0 32" />
        <path d="M156 84 c8 10 8 22 0 32" />
        <path d="M88 122 c10 2 18 8 22 18" />
        <path d="M172 122 c-10 2 -18 8 -22 18" />
      </g>
      {/* AI chip */}
      <g>
        <rect x="98" y="100" width="64" height="60" rx="13" fill={`url(#${chip})`} stroke="#7ceaff" strokeWidth="2.4" />
        <g stroke="#7ceaff" strokeWidth="2.6" strokeLinecap="round">
          <path d="M110 100 v-8 M122 100 v-8 M138 100 v-8 M150 100 v-8" />
          <path d="M110 160 v8 M122 160 v8 M138 160 v8 M150 160 v8" />
          <path d="M98 114 h-8 M98 128 h-8 M98 142 h-8" />
          <path d="M162 114 h8 M162 128 h8 M162 142 h8" />
        </g>
        <text x="130" y="140" textAnchor="middle" fontFamily="'Space Grotesk', sans-serif" fontWeight="700" fontSize="30" fill="#ffffff">
          AI
        </text>
      </g>
    </svg>
  );
}
