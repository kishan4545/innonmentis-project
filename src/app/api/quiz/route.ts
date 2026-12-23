import { NextRequest } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { quizAttempts } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sessionKey = req.nextUrl.searchParams.get("sessionKey");
  try {
    const rows = sessionKey
      ? await db.select().from(quizAttempts).where(eq(quizAttempts.sessionKey, sessionKey)).orderBy(desc(quizAttempts.createdAt)).limit(50)
      : await db.select().from(quizAttempts).orderBy(desc(quizAttempts.createdAt)).limit(50);
    return Response.json({ ok: true, attempts: rows });
  } catch (err) {
    console.error("GET /api/quiz", err);
    return Response.json({ ok: false, error: "Failed to load attempts" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  let body: { sessionKey?: string; topic?: string; score?: number; total?: number };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const sessionKey = String(body.sessionKey ?? "").slice(0, 80);
  const topic = String(body.topic ?? "Internship Assessment").slice(0, 160);
  const score = Math.max(0, Math.min(1000, Math.round(Number(body.score ?? 0))));
  const total = Math.max(1, Math.min(1000, Math.round(Number(body.total ?? 10))));

  if (!sessionKey || sessionKey.length < 3) {
    return Response.json({ ok: false, error: "sessionKey is required" }, { status: 400 });
  }
  if (score > total) {
    return Response.json({ ok: false, error: "score cannot exceed total" }, { status: 400 });
  }

  try {
    const id = `quiz-${crypto.randomUUID()}`;
    const [attempt] = await db
      .insert(quizAttempts)
      .values({ id, sessionKey, topic, score, total })
      .returning();
    return Response.json({ ok: true, attempt }, { status: 201 });
  } catch (err) {
    console.error("POST /api/quiz", err);
    return Response.json({ ok: false, error: "Failed to save assessment" }, { status: 500 });
  }
}
