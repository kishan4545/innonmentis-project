import {
  Bot,
  CarFront,
  Radar,
  BrainCircuit,
  GraduationCap,
  ScanEye,
  Combine,
  Map,
  SlidersHorizontal,
  Zap,
  ShieldCheck,
  BatteryCharging,
  Route,
  Cpu,
  Wrench,
  CircuitBoard,
  Gauge,
  type LucideProps,
} from "lucide-react";

export const ICONS = {
  Bot,
  CarFront,
  Radar,
  BrainCircuit,
  GraduationCap,
  ScanEye,
  Combine,
  Map,
  SlidersHorizontal,
  Zap,
  ShieldCheck,
  BatteryCharging,
  Route,
  Cpu,
  Wrench,
  CircuitBoard,
  Gauge,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = ICONS[name as IconName] ?? Bot;
  return <Cmp {...props} />;
}
