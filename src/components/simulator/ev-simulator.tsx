"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Save,
  Radar,
  MapPinPlus,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Timer,
  Route as RouteIcon,
  Gauge,
  Repeat,
  ShieldAlert,
  Keyboard,
  CircleDot,
  BatteryMedium,
  Building2,
  Waypoints,
  LayoutGrid,
  Shapes,
  Trash2,
} from "lucide-react";
import { EVEngine, type Telemetry, type SimEvent, type ScenarioKey, type DriveMode } from "@/lib/sim/engine";
import { SCENARIO_META } from "@/lib/site";
import { getVisitorId, postJSON } from "@/lib/visitor";
import { cn } from "@/lib/cn";

const SCENARIO_ICONS: Record<ScenarioKey, typeof Building2> = {
  "city-loop": Building2,
  slalom: Waypoints,
  "obstacle-field": LayoutGrid,
  "open-arena": Shapes,
};

const STATE_STYLE: Record<string, { dot: string; text: string; ring: string }> = {
  CRUISE: { dot: "bg-emerald-400", text: "text-emerald-300", ring: "border-emerald-400/30 bg-emerald-400/10" },
  SLOW: { dot: "bg-gold-400", text: "text-gold-300", ring: "border-gold-400/30 bg-gold-400/10" },
  AVOID: { dot: "bg-orange-400", text: "text-orange-300", ring: "border-orange-400/30 bg-orange-400/10" },
  STOP: { dot: "bg-red-500", text: "text-red-300", ring: "border-red-500/30 bg-red-500/10" },
  MANUAL: { dot: "bg-violet-400", text: "text-violet-300", ring: "border-violet-400/30 bg-violet-400/10" },
};

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function EVSimulator() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<EVEngine | null>(null);
  const logRef = useRef<HTMLDivElement | null>(null);

  const [tel, setTel] = useState<Telemetry | null>(null);
  const [logs, setLogs] = useState<SimEvent[]>([]);
  const [scenario, setScenario] = useState<ScenarioKey>("city-loop");
  const [mode, setMode] = useState<DriveMode>("ai");
  const [sensorsOn, setSensorsOn] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  // ---- engine lifecycle + render loop ------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const engine = new EVEngine("city-loop");
    engineRef.current = engine;
    engine.onEvent = (e) => setLogs((prev) => [...prev.slice(-26), e]);
    setTel(engine.getTelemetry());

    const ctx = canvas.getContext("2d");
    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      engine.resize(rect.width, rect.height, dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      engine.step(dt);
      if (ctx) engine.render(ctx);
      acc += dt;
      if (acc >= 0.12) {
        acc = 0;
        setTel(engine.getTelemetry());
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      engineRef.current = null;
    };
  }, []);

  // ---- keyboard controls --------------------------------------------------
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) return;
      const eng = engineRef.current;
      if (!eng) return;
      switch (e.code) {
        case "ArrowUp":
        case "KeyW":
          eng.setKey("up", true);
          e.preventDefault();
          break;
        case "ArrowDown":
        case "KeyS":
          eng.setKey("down", true);
          e.preventDefault();
          break;
        case "ArrowLeft":
        case "KeyA":
          eng.setKey("left", true);
          e.preventDefault();
          break;
        case "ArrowRight":
        case "KeyD":
          eng.setKey("right", true);
          e.preventDefault();
          break;
        case "Space":
          eng.toggleRunning();
          setTel(eng.getTelemetry());
          e.preventDefault();
          break;
        case "KeyR":
          eng.resetRun();
          setLogs([]);
          setTel(eng.getTelemetry());
          break;
        case "KeyP":
          eng.toggleRunning();
          setTel(eng.getTelemetry());
          break;
      }
    };
    const up = (e: KeyboardEvent) => {
      const eng = engineRef.current;
      if (!eng) return;
      switch (e.code) {
        case "ArrowUp":
        case "KeyW":
          eng.setKey("up", false);
          break;
        case "ArrowDown":
        case "KeyS":
          eng.setKey("down", false);
          break;
        case "ArrowLeft":
        case "KeyA":
          eng.setKey("left", false);
          break;
        case "ArrowRight":
        case "KeyD":
          eng.setKey("right", false);
          break;
      }
    };
    const blur = () => {
      const eng = engineRef.current;
      if (!eng) return;
      (["up", "down", "left", "right"] as const).forEach((k) => eng.setKey(k, false));
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  // ---- log autoscroll -----------------------------------------------------
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [logs]);

  const changeScenario = useCallback((key: ScenarioKey) => {
    setScenario(key);
    setSavedId(null);
    setSaveError(null);
    setLogs([]);
    engineRef.current?.loadScenario(key);
    setTel(engineRef.current?.getTelemetry() ?? null);
  }, []);

  const changeMode = useCallback((m: DriveMode) => {
    setMode(m);
    engineRef.current?.setMode(m);
    setTel(engineRef.current?.getTelemetry() ?? null);
  }, []);

  const toggleSensors = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.toggleSensors();
    setSensorsOn(eng.showSensors);
  }, []);

  const onCanvasPointerDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!placing) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const ok = engineRef.current?.placeConeAt(e.clientX, e.clientY, rect);
      if (ok) setPlacing(false);
    },
    [placing]
  );

  const handleSave = useCallback(async () => {
    const eng = engineRef.current;
    const t = eng?.getTelemetry();
    if (!eng || !t) return;
    if (t.elapsedSec < 2 || t.distanceM < 4) {
      setSaveError("Run the car for a few seconds before saving a session.");
      return;
    }
    setSaving(true);
    setSaveError(null);
    try {
      const res = await postJSON<{ ok: boolean; run?: { id: string } }>("/api/sim-runs", {
        sessionKey: getVisitorId(),
        mode: t.mode,
        scenario: t.scenario,
        durationSec: Math.round(t.elapsedSec),
        distanceM: Number(t.distanceM.toFixed(1)),
        maxSpeedKmh: Number(t.maxSpeedKmh.toFixed(1)),
        obstaclesAvoided: t.avoided,
        laps: t.laps,
        status: "saved",
      });
      setSavedId(res.run?.id ?? "saved");
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Could not save run");
    } finally {
      setSaving(false);
    }
  }, []);

  const stateStyle = STATE_STYLE[tel?.state ?? "CRUISE"];
  const running = tel?.status === "running";
  const meta = SCENARIO_META[scenario];

  return (
    <div className="panel overflow-hidden">
      {/* ------------------------------ toolbar ------------------------------ */}
      <div className="flex flex-col gap-3 border-b border-white/10 bg-ink-900/60 p-3.5 lg:flex-row lg:items-center lg:justify-between lg:p-4">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Scenarios">
          {(Object.keys(SCENARIO_META) as ScenarioKey[]).map((key) => {
            const Icon = SCENARIO_ICONS[key];
            const active = scenario === key;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={active}
                onClick={() => changeScenario(key)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-[0.82rem] font-semibold transition-all duration-200",
                  active
                    ? "border-nova-400/50 bg-nova-400/12 text-nova-200 shadow-[0_8px_24px_-12px_rgba(56,225,255,0.8)]"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4" />
                {SCENARIO_META[key].label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="seg-control" role="group" aria-label="Drive mode">
            <button aria-pressed={mode === "ai"} onClick={() => changeMode("ai")}>
              <CircleDot className="h-3.8 w-3.8" /> AI Drive
            </button>
            <button aria-pressed={mode === "manual"} onClick={() => changeMode("manual")}>
              <Keyboard className="h-3.8 w-3.8" /> Manual
            </button>
          </div>
          <button
            type="button"
            onClick={toggleSensors}
            aria-pressed={sensorsOn}
            title="Toggle sensor rays"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-xl border transition",
              sensorsOn
                ? "border-nova-400/50 bg-nova-400/12 text-nova-300"
                : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
            )}
          >
            <Radar className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            onClick={() => setPlacing((p) => !p)}
            aria-pressed={placing}
            title="Place a cone on the track"
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-[0.82rem] font-semibold transition",
              placing
                ? "border-gold-400/60 bg-gold-400/15 text-gold-200"
                : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-gold-400/40 hover:text-gold-200"
            )}
          >
            <MapPinPlus className="h-4.5 w-4.5" />
            <span className="hidden sm:inline">{placing ? "Click track…" : "Add cone"}</span>
          </button>
        </div>
      </div>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* ------------------------------- stage ------------------------------ */}
        <div className="p-3.5 sm:p-5">
          <div ref={wrapRef} className="sim-canvas-wrap aspect-[1200/760] w-full select-none">
            <canvas
              ref={canvasRef}
              onPointerDown={onCanvasPointerDown}
              className={cn("block h-full w-full touch-none", placing ? "cursor-crosshair" : "cursor-default")}
              aria-label="AI electric car driving simulation canvas"
            />

            {/* top-left HUD */}
            <div className="pointer-events-none absolute left-3.5 top-3.5 flex flex-col items-start gap-2">
              <span className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-display text-[0.78rem] font-bold tracking-wider backdrop-blur-md", stateStyle.ring, stateStyle.text)}>
                <span className={cn("h-2 w-2 rounded-full", stateStyle.dot, running && "animate-pulse")} />
                {mode === "manual" ? "MANUAL CONTROL" : tel?.state ?? "CRUISE"}
              </span>
              <span className="chip border-white/15 bg-ink-950/55 backdrop-blur-md">{meta.label} · {tel?.sensorCount ?? 13} ray sensors</span>
            </div>

            {/* top-right speed */}
            <div className="pointer-events-none absolute right-3.5 top-3.5 rounded-2xl border border-white/12 bg-ink-950/55 px-4 py-2.5 text-right backdrop-blur-md">
              <div className="stat-number text-3xl font-bold leading-none text-white">
                {Math.round(tel?.speedKmh ?? 0)}
                <span className="ml-1 text-xs font-semibold text-slate-400">km/h</span>
              </div>
              <div className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-nova-300">
                {running ? "Live telemetry" : tel?.status === "paused" ? "Paused" : "Standby"}
              </div>
            </div>

            {/* idle start overlay */}
            {tel?.status === "idle" && !placing && (
              <div className="absolute inset-0 grid place-items-center bg-ink-950/45 backdrop-blur-[2.5px]">
                <div className="flex flex-col items-center gap-4 px-6 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      engineRef.current?.start();
                      setTel(engineRef.current?.getTelemetry() ?? null);
                    }}
                    className="group relative inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-nova-300 to-nova-600 text-ink-950 shadow-[0_0_0_10px_rgba(56,225,255,0.12),0_24px_60px_-12px_rgba(56,225,255,0.8)] transition-transform duration-300 hover:scale-105"
                    aria-label="Start simulation"
                  >
                    <Play className="ml-1 h-9 w-9 fill-current" />
                    <span className="absolute inset-0 rounded-full ring-2 ring-nova-300/60 animate-ping [animation-duration:2.2s]" />
                  </button>
                  <div>
                    <p className="font-display text-lg font-bold text-white">Launch the AI Electric Car</p>
                    <p className="mt-1 max-w-sm text-sm text-slate-300">
                      The autonomy stack will track the centreline, read {tel?.sensorCount ?? 13} sensors and avoid every cone. Or switch to Manual and drive yourself.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* paused overlay */}
            {tel?.status === "paused" && (
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <span className="rounded-2xl border border-white/15 bg-ink-950/70 px-6 py-3 font-display text-xl font-bold tracking-[0.3em] text-white backdrop-blur-md">
                  PAUSED
                </span>
              </div>
            )}

            {placing && (
              <div className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2">
                <span className="chip chip-gold border-gold-400/40 bg-ink-950/70 backdrop-blur-md">
                  <MapPinPlus className="h-3.5 w-3.5" /> Click anywhere on the road to drop a cone
                </span>
              </div>
            )}
          </div>

          {/* ----------------------------- transport ---------------------------- */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                engineRef.current?.toggleRunning();
                setTel(engineRef.current?.getTelemetry() ?? null);
              }}
            >
              {running ? <Pause className="h-4.5 w-4.5" /> : <Play className="h-4.5 w-4.5" />}
              {running ? "Pause" : tel?.status === "paused" ? "Resume" : "Start Drive"}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                engineRef.current?.resetRun();
                setLogs([]);
                setSavedId(null);
                setSaveError(null);
                setTel(engineRef.current?.getTelemetry() ?? null);
              }}
            >
              <RotateCcw className="h-4.5 w-4.5" /> Reset
            </button>
            <button type="button" className="btn btn-gold" onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="h-4.5 w-4.5 animate-spin" /> : savedId ? <CheckCircle2 className="h-4.5 w-4.5" /> : <Save className="h-4.5 w-4.5" />}
              {saving ? "Saving…" : savedId ? "Run saved to dashboard" : "Save session"}
            </button>
            {savedId && (
              <span className="hidden items-center gap-1.5 font-mono text-[0.74rem] text-emerald-300 md:inline-flex">
                <CheckCircle2 className="h-3.8 w-3.8" /> {savedId.slice(0, 14)}…
              </span>
            )}
            {saveError && (
              <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-red-300">
                <AlertTriangle className="h-4 w-4" /> {saveError}
              </span>
            )}
            <div className="ml-auto hidden items-center gap-1.5 text-[0.74rem] text-slate-500 lg:flex">
              <span className="kbd">W</span><span className="kbd">A</span><span className="kbd">S</span><span className="kbd">D</span>
              <span className="mx-1">drive</span>
              <span className="kbd">Space</span><span>pause</span>
              <span className="kbd">R</span><span>reset</span>
            </div>
          </div>
        </div>

        {/* ------------------------------ telemetry ----------------------------- */}
        <aside className="space-y-5 border-t border-white/10 bg-ink-950/35 p-4.5 sm:p-5 xl:border-l xl:border-t-0">
          {/* battery + steering */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="flex items-center justify-between text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                <span className="inline-flex items-center gap-1.5"><BatteryMedium className="h-4 w-4 text-emerald-300" /> Battery</span>
                <span className="stat-number text-emerald-300">{Math.round(tel?.batteryPct ?? 100)}%</span>
              </div>
              <div className="telemetry-bar mt-2.5">
                <span style={{ width: `${tel?.batteryPct ?? 100}%`, background: "linear-gradient(90deg,#34d399,#a7f3d0)" }} />
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="flex items-center justify-between text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                <span className="inline-flex items-center gap-1.5"><Gauge className="h-4 w-4 text-nova-300" /> Steering</span>
                <span className="stat-number text-nova-300">{Math.round(tel?.steerDeg ?? 0)}°</span>
              </div>
              <div className="relative mt-3 h-2 rounded-full bg-white/8">
                <span className="absolute left-1/2 top-1/2 h-3.5 w-[2px] -translate-y-1/2 bg-white/25" />
                <span
                  className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-nova-300 shadow-[0_0_10px_rgba(56,225,255,0.9)] transition-[left] duration-100"
                  style={{ left: `calc(${50 + (tel?.steerDeg ?? 0) * 1.6}% - 7px)` }}
                />
              </div>
            </div>
          </div>

          {/* stats grid */}
          <div className="grid grid-cols-3 gap-2.5">
            <StatTile icon={<RouteIcon className="h-4 w-4" />} label="Distance" value={`${(tel?.distanceM ?? 0).toFixed(0)} m`} />
            <StatTile icon={<Gauge className="h-4 w-4" />} label="Top speed" value={`${(tel?.maxSpeedKmh ?? 0).toFixed(0)} km/h`} />
            <StatTile icon={<Timer className="h-4 w-4" />} label="Time" value={formatTime(tel?.elapsedSec ?? 0)} />
            <StatTile icon={<Repeat className="h-4 w-4" />} label="Laps" value={`${tel?.laps ?? 0}`} />
            <StatTile icon={<ShieldAlert className="h-4 w-4" />} label="Avoided" value={`${tel?.avoided ?? 0}`} accent="text-emerald-300" />
            <StatTile icon={<Trash2 className="h-4 w-4" />} label="Collisions" value={`${tel?.collisions ?? 0}`} accent={(tel?.collisions ?? 0) > 0 ? "text-red-300" : undefined} />
          </div>

          {/* nearest obstacle */}
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-gradient-to-r from-royal-700/25 to-transparent px-4 py-3">
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-slate-400">Nearest obstacle</span>
            <span className={cn("stat-number text-lg font-bold", (tel?.nearestObstacleM ?? 99) < 4 ? "text-red-300" : "text-nova-200")}>
              {tel?.nearestObstacleM === null || tel?.nearestObstacleM === undefined ? "—" : `${tel.nearestObstacleM.toFixed(1)} m`}
            </span>
          </div>

          {/* event log */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.22em] text-slate-300">AI decision log</h3>
              <span className="flex items-center gap-1.5 text-[0.68rem] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> LIVE
              </span>
            </div>
            <div ref={logRef} className="h-44 space-y-1.5 overflow-y-auto rounded-2xl border border-white/10 bg-[#04091a]/80 p-3 font-mono text-[0.74rem] leading-relaxed">
              {logs.length === 0 && <p className="text-slate-600">// events from the autonomy stack will appear here…</p>}
              {logs.map((l) => (
                <p key={l.id} className="log-line flex gap-2">
                  <span className="shrink-0 text-slate-600">{formatTime(l.at)}</span>
                  <span
                    className={cn(
                      l.level === "success" && "text-emerald-300/90",
                      l.level === "warn" && "text-gold-300/95",
                      l.level === "danger" && "text-red-300",
                      l.level === "info" && "text-nova-200/85"
                    )}
                  >
                    {l.text}
                  </span>
                </p>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function StatTile({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent?: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2.5 transition hover:border-nova-400/25">
      <div className="flex min-w-0 items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.06em] text-slate-500">
        <span className="shrink-0 text-nova-400/80">{icon}</span>
        <span className="truncate">{label}</span>
      </div>
      <div className={cn("stat-number mt-1 truncate text-[1.02rem] font-bold text-white", accent)}>{value}</div>
    </div>
  );
}
