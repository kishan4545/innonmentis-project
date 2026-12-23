import { NextRequest } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { simRuns } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sessionKey = req.nextUrl.searchParams.get("sessionKey");
  const limit = Math.min(100, Number(req.nextUrl.searchParams.get("limit") ?? 50) || 50);
  try {
    const rows = sessionKey
      ? await db.select().from(simRuns).where(eq(simRuns.sessionKey, sessionKey)).orderBy(desc(simRuns.createdAt)).limit(limit)
      : await db.select().from(simRuns).orderBy(desc(simRuns.createdAt)).limit(limit);
    return Response.json({ ok: true, runs: rows });
  } catch (err) {
    console.error("GET /api/sim-runs", err);
    return Response.json({ ok: false, error: "Failed to load runs" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const sessionKey = String(body.sessionKey ?? "").slice(0, 80);
  const mode = body.mode === "manual" ? "manual" : "ai";
  const scenario = String(body.scenario ?? "city-loop").slice(0, 40);
  const durationSec = Math.max(0, Math.min(7200, Math.round(Number(body.durationSec ?? 0))));
  const distanceM = Math.max(0, Math.min(100000, Number(body.distanceM ?? 0)));
  const maxSpeedKmh = Math.max(0, Math.min(400, Number(body.maxSpeedKmh ?? 0)));
  const obstaclesAvoided = Math.max(0, Math.min(1000, Math.round(Number(body.obstaclesAvoided ?? 0))));
  const laps = Math.max(0, Math.min(1000, Math.round(Number(body.laps ?? 0))));
  const status = String(body.status ?? "saved").slice(0, 20);

  if (!sessionKey || sessionKey.length < 3) {
    return Response.json({ ok: false, error: "sessionKey is required" }, { status: 400 });
  }
  if (!Number.isFinite(distanceM) || !Number.isFinite(maxSpeedKmh)) {
    return Response.json({ ok: false, error: "Numeric stats are invalid" }, { status: 400 });
  }

  try {
    const id = `run-${crypto.randomUUID()}`;
    const [run] = await db
      .insert(simRuns)
      .values({
        id,
        sessionKey,
        mode,
        scenario,
        durationSec,
        distanceM: distanceM.toFixed(1),
        maxSpeedKmh: maxSpeedKmh.toFixed(1),
        obstaclesAvoided,
        laps,
        status,
      })
      .returning();
    return Response.json({ ok: true, run }, { status: 201 });
  } catch (err) {
    console.error("POST /api/sim-runs", err);
    return Response.json({ ok: false, error: "Failed to save run" }, { status: 500 });
  }
}
