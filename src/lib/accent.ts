export type AccentClasses = {
  tile: string;
  text: string;
  chip: string;
  bar: string;
  hoverBorder: string;
  softBg: string;
};

export const ACCENTS: Record<string, AccentClasses> = {
  cyan: {
    tile: "icon-tile",
    text: "text-nova-300",
    chip: "chip-nova",
    bar: "from-nova-500 to-nova-300",
    hoverBorder: "hover:border-nova-400/40",
    softBg: "bg-nova-400/10",
  },
  gold: {
    tile: "icon-tile icon-tile-gold",
    text: "text-gold-300",
    chip: "chip-gold",
    bar: "from-gold-600 to-gold-300",
    hoverBorder: "hover:border-gold-400/40",
    softBg: "bg-gold-400/10",
  },
  violet: {
    tile: "icon-tile icon-tile-violet",
    text: "text-violet-300",
    chip: "chip-violet",
    bar: "from-violet-600 to-violet-300",
    hoverBorder: "hover:border-violet-400/40",
    softBg: "bg-violet-400/10",
  },
};

export function accentOf(key?: string): AccentClasses {
  return ACCENTS[key ?? "cyan"] ?? ACCENTS.cyan;
}
