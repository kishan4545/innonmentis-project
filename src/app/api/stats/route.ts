import { sql } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import { db } from "@/db";
import { certificates, modules, lessons, simRuns, quizAttempts, messages, progress } from "@/db/schema";

export const dynamic = "force-dynamic";

async function countTable(table: PgTable): Promise<number> {
  const rows = await db.select({ c: sql<number>`count(*)::int` }).from(table);
  return rows[0]?.c ?? 0;
}

export async function GET() {
  try {
    const [certificateCount, moduleCount, lessonCount, runCount, quizCount, messageCount, progressCount] =
      await Promise.all([
        countTable(certificates),
        countTable(modules),
        countTable(lessons),
        countTable(simRuns),
        countTable(quizAttempts),
        countTable(messages),
        countTable(progress),
      ]);

    const [simAgg] = await db
      .select({
        totalDistance: sql<string>`coalesce(sum(${simRuns.distanceM}::numeric),0)`,
        totalAvoided: sql<number>`coalesce(sum(${simRuns.obstaclesAvoided}),0)::int`,
      })
      .from(simRuns);

    const [quizAgg] = await db
      .select({
        avgScorePct: sql<string>`coalesce(round(avg(${quizAttempts.score}::numeric / nullif(${quizAttempts.total},0)) * 100),0)`,
      })
      .from(quizAttempts);

    return Response.json({
      ok: true,
      stats: {
        certificateCount,
        moduleCount,
        lessonCount,
        runCount,
        quizCount,
        messageCount,
        progressCount,
        totalDistanceM: Number(simAgg?.totalDistance ?? 0),
        totalAvoided: simAgg?.totalAvoided ?? 0,
        avgScorePct: Number(quizAgg?.avgScorePct ?? 0),
      },
    });
  } catch (err) {
    console.error("GET /api/stats", err);
    return Response.json({ ok: false, error: "Failed to compute stats" }, { status: 500 });
  }
}
