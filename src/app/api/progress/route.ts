import { NextRequest } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { progress } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sessionKey = req.nextUrl.searchParams.get("sessionKey");
  if (!sessionKey) {
    return Response.json({ ok: false, error: "sessionKey is required" }, { status: 400 });
  }
  try {
    const rows = await db.select().from(progress).where(eq(progress.sessionKey, sessionKey));
    const completedLessonIds = rows.filter((r) => r.completed).map((r) => r.lessonId);
    const byModule: Record<string, { done: number; lessonIds: string[] }> = {};
    for (const r of rows) {
      if (!r.completed) continue;
      byModule[r.moduleId] ??= { done: 0, lessonIds: [] };
      byModule[r.moduleId].done += 1;
      byModule[r.moduleId].lessonIds.push(r.lessonId);
    }
    return Response.json({ ok: true, completedLessonIds, byModule });
  } catch (err) {
    console.error("GET /api/progress", err);
    return Response.json({ ok: false, error: "Failed to load progress" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  let body: { sessionKey?: string; lessonId?: string; moduleId?: string; completed?: boolean };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const sessionKey = String(body.sessionKey ?? "").slice(0, 80);
  const lessonId = String(body.lessonId ?? "").slice(0, 80);
  const moduleId = String(body.moduleId ?? "").slice(0, 80);
  const completed = body.completed !== false;

  if (!sessionKey || !lessonId || !moduleId) {
    return Response.json({ ok: false, error: "sessionKey, lessonId and moduleId are required" }, { status: 400 });
  }

  try {
    if (!completed) {
      await db
        .delete(progress)
        .where(and(eq(progress.sessionKey, sessionKey), eq(progress.lessonId, lessonId)));
      return Response.json({ ok: true, completed: false });
    }

    const id = `prog-${sessionKey.slice(0, 24)}-${lessonId}`.replace(/[^a-zA-Z0-9_-]/g, "-");
    const [row] = await db
      .insert(progress)
      .values({ id, sessionKey, lessonId, moduleId, completed: true })
      .onConflictDoUpdate({
        target: [progress.sessionKey, progress.lessonId],
        set: { completed: true, updatedAt: new Date() },
      })
      .returning();
    return Response.json({ ok: true, progress: row }, { status: 201 });
  } catch (err) {
    console.error("POST /api/progress", err);
    return Response.json({ ok: false, error: "Failed to update progress" }, { status: 500 });
  }
}
