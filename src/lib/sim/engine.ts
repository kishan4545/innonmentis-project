// ---------------------------------------------------------------------------
// AutoNova Drive Lab — 2D autonomous EV engine (framework agnostic).
// World units are roughly decimetres: distanceMetres = units * 0.1,
// speedKmh = unitsPerSecond * 0.36.
// ---------------------------------------------------------------------------

export type DriveMode = "ai" | "manual";
export type SimStatus = "idle" | "running" | "paused";
export type DriveState = "CRUISE" | "SLOW" | "AVOID" | "STOP" | "MANUAL";
export type ScenarioKey = "city-loop" | "slalom" | "obstacle-field" | "open-arena";
export type EventLevel = "info" | "success" | "warn" | "danger";

export interface SimEvent {
  id: number;
  at: number;
  level: EventLevel;
  text: string;
}

export interface RayView {
  angle: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dist: number;
  hit: "obstacle" | "edge" | null;
}

export interface Telemetry {
  status: SimStatus;
  mode: DriveMode;
  scenario: ScenarioKey;
  state: DriveState;
  speedKmh: number;
  batteryPct: number;
  steerDeg: number;
  headingDeg: number;
  distanceM: number;
  maxSpeedKmh: number;
  elapsedSec: number;
  laps: number;
  avoided: number;
  collisions: number;
  progress: number;
  sensorCount: number;
  nearestObstacleM: number | null;
}

interface Pt {
  x: number;
  y: number;
}

type ObstacleKind = "cone" | "barrier" | "vehicle";

interface Obstacle extends Pt {
  id: number;
  kind: ObstacleKind;
  r: number;
  hit: boolean;
  engaged: boolean;
  counted: boolean;
  wobble: number;
}

interface InputState {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
}

export const WORLD_W = 1200;
export const WORLD_H = 760;
const ROAD_HALF = 47;
const CAR_LEN = 56;
const CAR_W = 30;
const WHEELBASE = 40;
const RAY_COUNT = 13;
const RAY_SPREAD = 1.28;
const RAY_RANGE = 235;
const UNIT_TO_M = 0.1;

const TRACK_CTRL: Pt[] = [
  { x: 172, y: 596 },
  { x: 150, y: 392 },
  { x: 246, y: 214 },
  { x: 430, y: 164 },
  { x: 592, y: 236 },
  { x: 722, y: 158 },
  { x: 952, y: 166 },
  { x: 1072, y: 282 },
  { x: 1052, y: 432 },
  { x: 1112, y: 560 },
  { x: 968, y: 656 },
  { x: 790, y: 620 },
  { x: 640, y: 690 },
  { x: 430, y: 664 },
  { x: 282, y: 682 },
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function normAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/** Deterministic PRNG so scenarios are stable across renders. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildClosedSpline(ctrl: Pt[], samplesPerSeg = 46): Pt[] {
  const out: Pt[] = [];
  const n = ctrl.length;
  for (let i = 0; i < n; i++) {
    const p0 = ctrl[(i - 1 + n) % n];
    const p1 = ctrl[i];
    const p2 = ctrl[(i + 1) % n];
    const p3 = ctrl[(i + 2) % n];
    for (let j = 0; j < samplesPerSeg; j++) {
      const t = j / samplesPerSeg;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      out.push({ x, y });
    }
  }
  return out;
}

function rayCircle(
  ox: number,
  oy: number,
  dx: number,
  dy: number,
  cx: number,
  cy: number,
  r: number
): number | null {
  const fx = ox - cx;
  const fy = oy - cy;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - r * r;
  const disc = b * b - 4 * c;
  if (disc < 0) return null;
  const root = Math.sqrt(disc);
  const t1 = (-b - root) / 2;
  const t2 = (-b + root) / 2;
  if (t1 >= 0) return t1;
  if (t2 >= 0) return t2;
  return null;
}

export class EVEngine {
  mode: DriveMode = "ai";
  status: SimStatus = "idle";
  scenario: ScenarioKey = "city-loop";
  showSensors = true;

  // car state
  x = 0;
  y = 0;
  heading = 0;
  speed = 0;
  steer = 0;
  battery = 100;

  // stats
  elapsed = 0;
  distanceUnits = 0;
  maxSpeedUnits = 0;
  laps = 0;
  avoided = 0;
  collisions = 0;
  driveState: DriveState = "CRUISE";

  readonly centerline: Pt[];
  private readonly tangents: Pt[];
  private nearestIdx = 0;
  private frame = 0;
  private obstacles: Obstacle[] = [];
  private rays: RayView[] = [];
  private input: InputState = { up: false, down: false, left: false, right: false };
  private eventId = 1;
  private lastState: DriveState = "CRUISE";
  private lapArmed = false;
  private collisionCooldown = 0;

  view = { scale: 1, ox: 0, oy: 0 };
  onEvent: ((e: SimEvent) => void) | null = null;

  constructor(scenario: ScenarioKey = "city-loop") {
    this.centerline = buildClosedSpline(TRACK_CTRL);
    this.tangents = this.centerline.map((p, i) => {
      const q = this.centerline[(i + 3) % this.centerline.length];
      const a = Math.atan2(q.y - p.y, q.x - p.x);
      return { x: Math.cos(a), y: Math.sin(a) };
    });
    this.loadScenario(scenario);
  }

  // --------------------------------------------------------------- setup
  loadScenario(key: ScenarioKey) {
    this.scenario = key;
    this.obstacles = this.buildObstacles(key);
    this.resetRun();
  }

  resetRun() {
    const start = this.centerline[0];
    const next = this.centerline[4];
    this.x = start.x;
    this.y = start.y;
    this.heading = Math.atan2(next.y - start.y, next.x - start.x);
    this.speed = 0;
    this.steer = 0;
    this.battery = 100;
    this.elapsed = 0;
    this.distanceUnits = 0;
    this.maxSpeedUnits = 0;
    this.laps = 0;
    this.avoided = 0;
    this.collisions = 0;
    this.driveState = this.mode === "ai" ? "CRUISE" : "MANUAL";
    this.lastState = this.driveState;
    this.nearestIdx = 0;
    this.lapArmed = false;
    this.collisionCooldown = 0;
    this.rays = [];
    this.obstacles.forEach((o) => {
      o.hit = false;
      o.engaged = false;
      o.counted = false;
    });
    this.status = "idle";
    this.emit("info", `Scenario “${this.scenario}” ready — press Start to engage the AI drive stack.`);
  }

  setMode(mode: DriveMode) {
    this.mode = mode;
    this.driveState = mode === "manual" ? "MANUAL" : "CRUISE";
    this.lastState = this.driveState;
    this.emit("info", mode === "ai" ? "AI autonomy engaged — Pure Pursuit + avoidance FSM." : "Manual drive — W/A/S/D or arrow keys.");
  }

  setKey(key: keyof InputState, pressed: boolean) {
    this.input[key] = pressed;
  }

  toggleSensors() {
    this.showSensors = !this.showSensors;
  }

  start() {
    if (this.status === "idle" || this.status === "paused") {
      this.status = "running";
      this.emit("success", this.elapsed > 0 ? "Simulation resumed." : "Drive started — sensors live.");
    }
  }

  pause() {
    if (this.status === "running") {
      this.status = "paused";
      this.emit("warn", "Simulation paused.");
    }
  }

  toggleRunning() {
    if (this.status === "running") this.pause();
    else this.start();
  }

  resize(cssW: number, cssH: number, _dpr: number) {
    const pad = 6;
    const scale = Math.min((cssW - pad * 2) / WORLD_W, (cssH - pad * 2) / WORLD_H);
    this.view.scale = scale;
    this.view.ox = (cssW - WORLD_W * scale) / 2;
    this.view.oy = (cssH - WORLD_H * scale) / 2;
  }

  /** Place a cone at screen coordinates; returns true if added. */
  placeConeAt(clientX: number, clientY: number, rect: DOMRect): boolean {
    const cx = (clientX - rect.left - this.view.ox) / this.view.scale;
    const cy = (clientY - rect.top - this.view.oy) / this.view.scale;
    if (cx < 20 || cy < 20 || cx > WORLD_W - 20 || cy > WORLD_H - 20) return false;
    const d = this.distanceToCenterline({ x: cx, y: cy });
    if (d > ROAD_HALF + 26) return false;
    this.obstacles.push({
      id: Date.now(),
      x: cx,
      y: cy,
      kind: "cone",
      r: 13,
      hit: false,
      engaged: false,
      counted: false,
      wobble: Math.random() * Math.PI * 2,
    });
    this.emit("info", "Cone placed on track — the AI will react on its next pass.");
    return true;
  }

  // ------------------------------------------------------------- scenarios
  private makeObstacle(id: number, t01: number, lateral: number, kind: ObstacleKind): Obstacle {
    const idx = Math.floor(clamp(t01, 0, 0.999) * this.centerline.length);
    const p = this.centerline[idx];
    const tan = this.tangents[idx];
    const nx = -tan.y;
    const ny = tan.x;
    return {
      id,
      x: p.x + nx * lateral,
      y: p.y + ny * lateral,
      kind,
      r: kind === "cone" ? 13 : kind === "barrier" ? 21 : 27,
      hit: false,
      engaged: false,
      counted: false,
      wobble: Math.random() * Math.PI * 2,
    };
  }

  private buildObstacles(key: ScenarioKey): Obstacle[] {
    let id = 1;
    const obs: Obstacle[] = [];
    const add = (t: number, lat: number, kind: ObstacleKind = "cone") =>
      obs.push(this.makeObstacle(id++, t, lat, kind));

    if (key === "city-loop") {
      const cones: Array<[number, number]> = [
        [0.12, 24], [0.2, -27], [0.3, 22], [0.4, -25], [0.49, 26],
        [0.57, -22], [0.68, 25], [0.77, -27], [0.87, 22], [0.93, -18],
      ];
      cones.forEach(([t, l]) => add(t, l, "cone"));
      add(0.63, 4, "barrier");
      add(0.82, -6, "vehicle");
    } else if (key === "slalom") {
      for (let i = 0; i < 11; i++) {
        const t = 0.1 + (i * 0.82) / 10;
        add(t, i % 2 === 0 ? 30 : -30, "cone");
      }
    } else if (key === "obstacle-field") {
      const rnd = mulberry32(20261101);
      for (let i = 0; i < 16; i++) {
        const t = 0.08 + rnd() * 0.88;
        const lat = (rnd() * 2 - 1) * 32;
        const roll = rnd();
        add(t, lat, roll > 0.82 ? "vehicle" : roll > 0.6 ? "barrier" : "cone");
      }
    } else {
      const rnd = mulberry32(77);
      for (let i = 0; i < 5; i++) add(0.14 + rnd() * 0.8, (rnd() * 2 - 1) * 34, "cone");
      add(0.5, 0, "barrier");
    }
    return obs;
  }

  // -------------------------------------------------------------- geometry
  private updateNearest() {
    const pts = this.centerline;
    const n = pts.length;
    let best = this.nearestIdx;
    let bestD = Infinity;
    const search = this.frame % 24 === 0 ? n : 46;
    if (search === n) {
      for (let i = 0; i < n; i++) {
        const d = (pts[i].x - this.x) ** 2 + (pts[i].y - this.y) ** 2;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
    } else {
      for (let k = -search; k <= search; k++) {
        const i = (this.nearestIdx + k + n) % n;
        const d = (pts[i].x - this.x) ** 2 + (pts[i].y - this.y) ** 2;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
    }
    this.nearestIdx = best;
  }

  private distanceToCenterline(p: Pt): number {
    let best = Infinity;
    const pts = this.centerline;
    for (let i = 0; i < pts.length; i += 3) {
      const d = (pts[i].x - p.x) ** 2 + (pts[i].y - p.y) ** 2;
      if (d < best) best = d;
    }
    return Math.sqrt(best);
  }

  private castRays(): RayView[] {
    const rays: RayView[] = [];
    for (let i = 0; i < RAY_COUNT; i++) {
      const rel = -RAY_SPREAD + (i * (RAY_SPREAD * 2)) / (RAY_COUNT - 1);
      const ang = this.heading + rel;
      const dx = Math.cos(ang);
      const dy = Math.sin(ang);
      let bestT = RAY_RANGE;
      let hit: RayView["hit"] = null;

      for (const o of this.obstacles) {
        if (o.hit) continue;
        const t = rayCircle(this.x, this.y, dx, dy, o.x, o.y, o.r + 4);
        if (t !== null && t < bestT) {
          bestT = t;
          hit = "obstacle";
        }
      }

      // road-edge march
      const step = 7;
      for (let d = 10; d < bestT; d += step) {
        const px = this.x + dx * d;
        const py = this.y + dy * d;
        if (this.distanceToCenterline({ x: px, y: py }) > ROAD_HALF - 2) {
          if (d < bestT) {
            bestT = d;
            hit = "edge";
          }
          break;
        }
      }

      rays.push({
        angle: ang,
        x1: this.x,
        y1: this.y,
        x2: this.x + dx * bestT,
        y2: this.y + dy * bestT,
        dist: bestT,
        hit,
      });
    }
    return rays;
  }

  // ----------------------------------------------------------------- step
  step(rawDt: number) {
    const dt = clamp(rawDt, 0, 0.05);
    this.frame++;
    if (this.collisionCooldown > 0) this.collisionCooldown -= dt;

    if (this.status !== "running") {
      // still allow gentle sensor refresh when paused? keep static.
      return;
    }

    this.elapsed += dt;

    this.updateNearest();
    this.rays = this.castRays();

    if (this.mode === "ai") this.controlAI(dt);
    else this.controlManual(dt);

    this.integrate(dt);
    this.updateStats(dt);
    this.checkObstacleInteractions(dt);
    this.checkLap();

    // battery drain tied to distance + systems
    this.battery = Math.max(0, this.battery - dt * (0.05 + (this.speed / 130) * 0.5));
    if (this.battery <= 0 && this.speed > 0) {
      this.speed = Math.max(0, this.speed - 260 * dt);
    }
  }

  private controlManual(_dt: number) {
    const maxSteer = 0.52;
    const speedFactor = clamp(this.speed / 130, 0, 1);
    const maxSteerAtSpeed = maxSteer * (1 - speedFactor * 0.55);
    let target = 0;
    if (this.input.left) target -= maxSteerAtSpeed;
    if (this.input.right) target += maxSteerAtSpeed;
    this.steer += (target - this.steer) * 0.22;
    this.driveState = "MANUAL";

    if (this.input.up && this.battery > 0) {
      this.speed += 96 * _dt;
    } else if (this.input.down) {
      this.speed -= 240 * _dt;
    } else {
      this.speed -= (this.speed * 0.55 + 7) * _dt;
    }
    this.speed = clamp(this.speed, 0, 132);
  }

  private controlAI(dt: number) {
    const pts = this.centerline;
    const n = pts.length;
    const idx = this.nearestIdx;

    // look-ahead target
    const lookAhead = 52 + this.speed * 0.62;
    let acc = 0;
    let targetIdx = idx;
    for (let k = 0; k < n; k++) {
      const a = pts[(idx + k) % n];
      const b = pts[(idx + k + 1) % n];
      acc += Math.hypot(b.x - a.x, b.y - a.y);
      targetIdx = (idx + k + 1) % n;
      if (acc >= lookAhead) break;
    }
    const target = pts[targetIdx];
    const desired = Math.atan2(target.y - this.y, target.x - this.x);
    const err = normAngle(desired - this.heading);

    const speedFactor = clamp(this.speed / 100, 0, 1);
    const maxSteerAtSpeed = 0.56 * (1 - speedFactor * 0.5);
    let steerTarget = clamp(err * 1.45, -maxSteerAtSpeed, maxSteerAtSpeed);

    // curvature-based target speed
    const tanNow = this.tangents[idx];
    const tanAhead = this.tangents[(idx + 22) % n];
    const curve = Math.abs(normAngle(Math.atan2(tanAhead.y, tanAhead.x) - Math.atan2(tanNow.y, tanNow.x)));
    const curveFactor = clamp(1 - curve * 2.4, 0.4, 1);
    let targetSpeed = 98 * curveFactor;

    // ---- obstacle / edge reasoning from rays ----
    const frontRays = this.rays.filter((r) => Math.abs(normAngle(r.angle - this.heading)) < 0.62);
    const centerRays = this.rays.filter((r) => Math.abs(normAngle(r.angle - this.heading)) < 0.22);
    const minFront = frontRays.reduce((m, r) => Math.min(m, r.dist), RAY_RANGE);
    const minCenter = centerRays.reduce((m, r) => Math.min(m, r.dist), RAY_RANGE);

    // left vs right clearance for avoidance bias
    const leftClear = this.rays
      .filter((r) => {
        const rel = normAngle(r.angle - this.heading);
        return rel < -0.18 && rel > -1.1;
      })
      .reduce((m, r) => Math.min(m, r.dist), RAY_RANGE);
    const rightClear = this.rays
      .filter((r) => {
        const rel = normAngle(r.angle - this.heading);
        return rel > 0.18 && rel < 1.1;
      })
      .reduce((m, r) => Math.min(m, r.dist), RAY_RANGE);

    let nextState: DriveState = "CRUISE";

    if (minCenter < 40 && this.speed < 26) {
      nextState = "STOP";
      targetSpeed = 0;
    } else if (minFront < 62) {
      nextState = "AVOID";
      targetSpeed = Math.min(targetSpeed, 46);
      const bias = leftClear > rightClear ? -0.5 : 0.5;
      steerTarget = clamp(steerTarget + bias, -maxSteerAtSpeed, maxSteerAtSpeed);
    } else if (minFront < 118) {
      nextState = "SLOW";
      targetSpeed = Math.min(targetSpeed, 52);
      // gentle nudge toward clearer side
      const bias = (leftClear - rightClear) / RAY_RANGE;
      steerTarget = clamp(steerTarget + bias * 0.32, -maxSteerAtSpeed, maxSteerAtSpeed);
    }

    if (this.battery <= 0) targetSpeed = 0;

    this.driveState = nextState;
    if (nextState !== this.lastState) {
      if (nextState === "AVOID")
        this.emit("warn", `Obstacle within ${(minFront * UNIT_TO_M).toFixed(1)} m — steering toward clearer flank.`);
      else if (nextState === "SLOW") this.emit("info", "Caution zone — reducing speed.");
      else if (nextState === "STOP") this.emit("danger", "Path blocked — safe stop engaged.");
      else if (nextState === "CRUISE" && this.lastState !== "MANUAL")
        this.emit("success", "Path clear — resuming cruise.");
      this.lastState = nextState;
    }

    // smooth steering + longitudinal control
    this.steer += (steerTarget - this.steer) * Math.min(1, dt * 7.5);
    if (this.speed < targetSpeed - 2) {
      this.speed += 105 * dt;
    } else if (this.speed > targetSpeed + 2) {
      this.speed -= 150 * dt;
    } else {
      this.speed -= (this.speed * 0.12 + 2) * dt;
    }
    this.speed = clamp(this.speed, 0, 118);
  }

  private integrate(dt: number) {
    // bicycle-ish yaw model
    const yawRate = (this.speed / WHEELBASE) * Math.tan(this.steer);
    this.heading = normAngle(this.heading + yawRate * dt);
    this.x += Math.cos(this.heading) * this.speed * dt;
    this.y += Math.sin(this.heading) * this.speed * dt;

    // soft world bounds
    this.x = clamp(this.x, 26, WORLD_W - 26);
    this.y = clamp(this.y, 26, WORLD_H - 26);
  }

  private updateStats(dt: number) {
    const moved = this.speed * dt;
    this.distanceUnits += moved;
    this.maxSpeedUnits = Math.max(this.maxSpeedUnits, this.speed);
  }

  private checkObstacleInteractions(_dt: number) {
    for (const o of this.obstacles) {
      if (o.hit) continue;
      const d = Math.hypot(o.x - this.x, o.y - this.y);
      const touch = o.r + CAR_W * 0.55;

      if (d < touch && this.collisionCooldown <= 0 && this.speed > 12) {
        o.hit = true;
        this.collisions += 1;
        this.speed = Math.max(0, this.speed * 0.15);
        this.collisionCooldown = 0.8;
        this.emit("danger", `Collision with ${o.kind}! Emergency braking — obstacle marked.`);
        continue;
      }

      if (d < 95) o.engaged = true;
      if (o.engaged && !o.counted && d > 120) {
        o.counted = true;
        o.engaged = false;
        if (!o.hit) {
          this.avoided += 1;
          this.emit("success", `Obstacle cleared safely — total avoided: ${this.avoided}.`);
        }
      }
    }
  }

  private checkLap() {
    const n = this.centerline.length;
    if (this.nearestIdx > n * 0.82) this.lapArmed = true;
    if (this.lapArmed && this.nearestIdx < n * 0.06) {
      this.laps += 1;
      this.lapArmed = false;
      this.emit("success", `Lap ${this.laps} completed — centreline tracked successfully.`);
    }
  }

  private emit(level: EventLevel, text: string) {
    const e: SimEvent = { id: this.eventId++, at: this.elapsed, level, text };
    this.onEvent?.(e);
  }

  // ------------------------------------------------------------ telemetry
  getTelemetry(): Telemetry {
    let nearest: number | null = null;
    for (const o of this.obstacles) {
      if (o.hit) continue;
      const d = Math.hypot(o.x - this.x, o.y - this.y) - o.r;
      if (nearest === null || d < nearest) nearest = d;
    }
    return {
      status: this.status,
      mode: this.mode,
      scenario: this.scenario,
      state: this.driveState,
      speedKmh: this.speed * 0.36,
      batteryPct: this.battery,
      steerDeg: (this.steer * 180) / Math.PI,
      headingDeg: ((this.heading * 180) / Math.PI + 360) % 360,
      distanceM: this.distanceUnits * UNIT_TO_M,
      maxSpeedKmh: this.maxSpeedUnits * 0.36,
      elapsedSec: this.elapsed,
      laps: this.laps,
      avoided: this.avoided,
      collisions: this.collisions,
      progress: this.nearestIdx / this.centerline.length,
      sensorCount: RAY_COUNT,
      nearestObstacleM: nearest === null ? null : nearest * UNIT_TO_M,
    };
  }

  // --------------------------------------------------------------- render
  render(ctx: CanvasRenderingContext2D) {
    const { scale, ox, oy } = this.view;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    // Full-device clear first so letterbox margins never smear frames.
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy);

    this.drawGround(ctx);
    this.drawTrack(ctx);
    this.drawStartLine(ctx);
    if (this.showSensors) this.drawRays(ctx);
    this.drawObstacles(ctx);
    if (this.mode === "ai" && this.status !== "idle") this.drawPlan(ctx);
    this.drawCar(ctx);
  }

  private drawGround(ctx: CanvasRenderingContext2D) {
    const g = ctx.createLinearGradient(0, 0, 0, WORLD_H);
    g.addColorStop(0, "#081126");
    g.addColorStop(1, "#050a19");
    ctx.fillStyle = g;
    this.roundRect(ctx, 0, 0, WORLD_W, WORLD_H, 26);
    ctx.fill();

    ctx.save();
    this.roundRect(ctx, 0, 0, WORLD_W, WORLD_H, 26);
    ctx.clip();
    ctx.strokeStyle = "rgba(96,138,255,0.06)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= WORLD_W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, WORLD_H);
      ctx.stroke();
    }
    for (let y = 0; y <= WORLD_H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WORLD_W, y);
      ctx.stroke();
    }
    // decorative circuit glows
    const rg = ctx.createRadialGradient(980, 180, 20, 980, 180, 360);
    rg.addColorStop(0, "rgba(56,225,255,0.10)");
    rg.addColorStop(1, "rgba(56,225,255,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(600, -120, 600, 600);
    const rg2 = ctx.createRadialGradient(240, 620, 20, 240, 620, 380);
    rg2.addColorStop(0, "rgba(59,68,214,0.16)");
    rg2.addColorStop(1, "rgba(59,68,214,0)");
    ctx.fillStyle = rg2;
    ctx.fillRect(-160, 300, 620, 460);
    ctx.restore();

    ctx.strokeStyle = "rgba(124,234,255,0.16)";
    ctx.lineWidth = 1.5;
    this.roundRect(ctx, 0.75, 0.75, WORLD_W - 1.5, WORLD_H - 1.5, 26);
    ctx.stroke();
  }

  private trackPath(ctx: CanvasRenderingContext2D) {
    const pts = this.centerline;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
  }

  private drawTrack(ctx: CanvasRenderingContext2D) {
    // outer shoulder / glow
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    this.trackPath(ctx);
    ctx.strokeStyle = "#1b2752";
    ctx.lineWidth = ROAD_HALF * 2 + 16;
    ctx.stroke();

    this.trackPath(ctx);
    ctx.strokeStyle = "#0c1430";
    ctx.lineWidth = ROAD_HALF * 2 + 6;
    ctx.stroke();

    // asphalt
    this.trackPath(ctx);
    const ag = ctx.createLinearGradient(0, 120, 0, 700);
    ag.addColorStop(0, "#141f47");
    ag.addColorStop(0.5, "#101a3d");
    ag.addColorStop(1, "#0d1634");
    ctx.strokeStyle = ag;
    ctx.lineWidth = ROAD_HALF * 2;
    ctx.stroke();

    // flowing centre dash
    this.trackPath(ctx);
    ctx.strokeStyle = "rgba(124,234,255,0.55)";
    ctx.lineWidth = 3;
    ctx.setLineDash([16, 18]);
    ctx.lineDashOffset = -(this.elapsed * 26) % 34;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  private drawStartLine(ctx: CanvasRenderingContext2D) {
    const p = this.centerline[0];
    const t = this.tangents[0];
    const nx = -t.y;
    const ny = t.x;
    const cols = 8;
    const rows = 2;
    const cellW = (ROAD_HALF * 2) / cols;
    const cellL = 9;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.atan2(t.y, t.x));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? "#eef4ff" : "#0a1128";
        ctx.fillRect(-cellL + r * cellL, -ROAD_HALF + c * cellW, cellL, cellW);
      }
    }
    ctx.restore();
    // label
    ctx.font = "700 15px 'Space Grotesk', sans-serif";
    ctx.fillStyle = "rgba(159,239,255,0.85)";
    ctx.textAlign = "center";
    ctx.fillText("START / FINISH", p.x, p.y + ROAD_HALF + 26);
  }

  private drawRays(ctx: CanvasRenderingContext2D) {
    for (const r of this.rays) {
      const danger = r.hit === "obstacle" && r.dist < 62;
      const grad = ctx.createLinearGradient(r.x1, r.y1, r.x2, r.y2);
      if (danger) {
        grad.addColorStop(0, "rgba(255,99,99,0.05)");
        grad.addColorStop(1, "rgba(255,99,99,0.75)");
      } else {
        grad.addColorStop(0, "rgba(56,225,255,0.04)");
        grad.addColorStop(1, r.hit ? "rgba(245,196,81,0.7)" : "rgba(56,225,255,0.42)");
      }
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(r.x1, r.y1);
      ctx.lineTo(r.x2, r.y2);
      ctx.stroke();

      if (r.hit) {
        ctx.beginPath();
        ctx.arc(r.x2, r.y2, danger ? 4.5 : 3.4, 0, Math.PI * 2);
        ctx.fillStyle = danger ? "#ff6b6b" : r.hit === "edge" ? "#f5c451" : "#7ceaff";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
  }

  private drawPlan(ctx: CanvasRenderingContext2D) {
    const pts = this.centerline;
    const target = pts[(this.nearestIdx + 18) % pts.length];
    if (!target) return;
    ctx.save();
    ctx.setLineDash([5, 7]);
    ctx.strokeStyle = "rgba(124,234,255,0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(target.x, target.y);
    ctx.stroke();
    ctx.setLineDash([]);

    const pulse = 6 + Math.sin(this.elapsed * 6) * 2.2;
    ctx.beginPath();
    ctx.arc(target.x, target.y, pulse + 5, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(124,234,255,0.8)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(target.x, target.y, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = "#b6f3ff";
    ctx.fill();
    ctx.restore();
  }

  private drawObstacles(ctx: CanvasRenderingContext2D) {
    for (const o of this.obstacles) {
      ctx.save();
      ctx.translate(o.x, o.y);
      // shadow
      ctx.beginPath();
      ctx.ellipse(2, 5, o.r * 1.05, o.r * 0.55, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,0,0,0.4)";
      ctx.fill();

      if (o.kind === "cone") this.drawCone(ctx, o);
      else if (o.kind === "barrier") this.drawBarrier(ctx, o);
      else this.drawParkedVehicle(ctx, o);
      ctx.restore();
    }
  }

  private drawCone(ctx: CanvasRenderingContext2D, o: Obstacle) {
    if (o.hit) {
      ctx.rotate(1.25 + o.wobble);
      ctx.globalAlpha = 0.4;
    }
    // base
    this.roundRect(ctx, -15, 6, 30, 8, 3);
    ctx.fillStyle = "#7a2c0c";
    ctx.fill();
    // body
    const g = ctx.createLinearGradient(-10, -16, 10, 12);
    g.addColorStop(0, "#ffb066");
    g.addColorStop(0.5, "#ff7a2f");
    g.addColorStop(1, "#d8490f");
    ctx.beginPath();
    ctx.moveTo(0, -17);
    ctx.lineTo(10, 8);
    ctx.lineTo(-10, 8);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    // stripe
    ctx.beginPath();
    ctx.moveTo(-6.2, -1);
    ctx.lineTo(6.2, -1);
    ctx.lineTo(7.6, 3);
    ctx.lineTo(-7.6, 3);
    ctx.closePath();
    ctx.fillStyle = "#fff3dd";
    ctx.fill();
    ctx.strokeStyle = "rgba(80,25,0,0.5)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  private drawBarrier(ctx: CanvasRenderingContext2D, o: Obstacle) {
    if (o.hit) {
      ctx.rotate(-0.9);
      ctx.globalAlpha = 0.4;
    }
    this.roundRect(ctx, -24, -12, 48, 24, 6);
    const g = ctx.createLinearGradient(0, -12, 0, 12);
    g.addColorStop(0, "#ffd76a");
    g.addColorStop(1, "#d99316");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.save();
    this.roundRect(ctx, -24, -12, 48, 24, 6);
    ctx.clip();
    ctx.strokeStyle = "rgba(20,16,8,0.82)";
    ctx.lineWidth = 7;
    for (let x = -40; x < 40; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, 16);
      ctx.lineTo(x + 18, -16);
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(255,244,207,0.65)";
    ctx.lineWidth = 1.5;
    this.roundRect(ctx, -24, -12, 48, 24, 6);
    ctx.stroke();
    // legs
    ctx.fillStyle = "#3a4470";
    ctx.fillRect(-18, 11, 6, 8);
    ctx.fillRect(12, 11, 6, 8);
  }

  private drawParkedVehicle(ctx: CanvasRenderingContext2D, o: Obstacle) {
    if (o.hit) ctx.globalAlpha = 0.35;
    ctx.rotate(o.wobble * 0.2);
    this.roundRect(ctx, -27, -15, 54, 30, 9);
    const g = ctx.createLinearGradient(0, -15, 0, 15);
    g.addColorStop(0, "#8b93d8");
    g.addColorStop(0.5, "#4c56a8");
    g.addColorStop(1, "#2c3372");
    ctx.fillStyle = g;
    ctx.fill();
    this.roundRect(ctx, -12, -11, 22, 22, 6);
    ctx.fillStyle = "#0c1430";
    ctx.fill();
    ctx.fillStyle = "rgba(182,243,255,0.8)";
    ctx.fillRect(22, -9, 4, 6);
    ctx.fillRect(22, 3, 4, 6);
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 1.2;
    this.roundRect(ctx, -27, -15, 54, 30, 9);
    ctx.stroke();
  }

  private drawCar(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.heading);

    // underglow
    ctx.beginPath();
    ctx.ellipse(0, 0, CAR_LEN * 0.72, CAR_W * 0.85, 0, 0, Math.PI * 2);
    const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 46);
    glow.addColorStop(0, "rgba(56,225,255,0.5)");
    glow.addColorStop(1, "rgba(56,225,255,0)");
    ctx.fillStyle = glow;
    ctx.fill();

    // headlight beams
    const beam = ctx.createLinearGradient(CAR_LEN / 2, 0, CAR_LEN / 2 + 95, 0);
    beam.addColorStop(0, "rgba(190,245,255,0.32)");
    beam.addColorStop(1, "rgba(190,245,255,0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(CAR_LEN / 2 - 4, -9);
    ctx.lineTo(CAR_LEN / 2 + 92, -26);
    ctx.lineTo(CAR_LEN / 2 + 92, 26);
    ctx.lineTo(CAR_LEN / 2 - 4, 9);
    ctx.closePath();
    ctx.fill();

    // wheels
    ctx.fillStyle = "#070b18";
    const wheel = (wx: number, wy: number, turn: number) => {
      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(turn);
      this.roundRect(ctx, -9, -4.5, 18, 9, 3);
      ctx.fill();
      ctx.strokeStyle = "rgba(124,234,255,0.25)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };
    wheel(CAR_LEN * 0.3, -CAR_W / 2 - 1, this.steer * 0.9);
    wheel(CAR_LEN * 0.3, CAR_W / 2 + 1, this.steer * 0.9);
    wheel(-CAR_LEN * 0.32, -CAR_W / 2 - 1, 0);
    wheel(-CAR_LEN * 0.32, CAR_W / 2 + 1, 0);

    // body
    const bodyG = ctx.createLinearGradient(0, -CAR_W / 2, 0, CAR_W / 2);
    bodyG.addColorStop(0, "#f2fbff");
    bodyG.addColorStop(0.45, "#a7e7f8");
    bodyG.addColorStop(0.8, "#37b6dd");
    bodyG.addColorStop(1, "#15779c");
    this.roundRect(ctx, -CAR_LEN / 2, -CAR_W / 2, CAR_LEN, CAR_W, 11);
    ctx.fillStyle = bodyG;
    ctx.fill();
    ctx.strokeStyle = "rgba(4,34,46,0.45)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // gold accent line
    ctx.strokeStyle = "rgba(214,168,64,0.9)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-CAR_LEN / 2 + 8, CAR_W / 2 - 4);
    ctx.lineTo(CAR_LEN / 2 - 12, CAR_W / 2 - 4);
    ctx.stroke();

    // cabin
    this.roundRect(ctx, -13, -11, 27, 22, 7);
    const cabin = ctx.createLinearGradient(0, -11, 0, 11);
    cabin.addColorStop(0, "#16264f");
    cabin.addColorStop(1, "#081229");
    ctx.fillStyle = cabin;
    ctx.fill();
    // windshield sheen
    this.roundRect(ctx, 6, -9, 7, 18, 3.5);
    ctx.fillStyle = "rgba(124,234,255,0.35)";
    ctx.fill();

    // LiDAR puck
    ctx.beginPath();
    ctx.arc(-3, 0, 5.4, 0, Math.PI * 2);
    ctx.fillStyle = "#0b1633";
    ctx.fill();
    ctx.strokeStyle = "#38e1ff";
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-3, 0, 2 + Math.sin(this.elapsed * 8) * 0.8, 0, Math.PI * 2);
    ctx.fillStyle = "#7ceaff";
    ctx.fill();

    // front light bar
    this.roundRect(ctx, CAR_LEN / 2 - 5, -10, 4, 20, 2);
    ctx.fillStyle = "#eaffff";
    ctx.shadowColor = "#7ceaff";
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  }

  private roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }
}
