import { asc, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { certificates, modules, lessons, simRuns, quizAttempts, messages, progress } from "@/db/schema";
import { KISHAN_SESSION } from "@/db/seed";
import { CURRICULUM, INTERNSHIP } from "@/db/seed-data";
import type { CertData, DashboardStats } from "@/lib/types";

export type ModuleCard = {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  accent: string;
  durationMinutes: number;
  lessonsCount: number;
  orderIndex: number;
  skills: string[];
};

export type LessonView = {
  id: string;
  moduleId: string;
  slug: string;
  title: string;
  orderIndex: number;
  durationMinutes: number;
  summary: string;
  blocks: Array<{ heading?: string; paragraphs: string[]; bullets?: string[]; keyPoint?: string }>;
};

export type ModuleWithLessons = ModuleCard & { lessons: LessonView[] };

function fallbackModules(): ModuleCard[] {
  return CURRICULUM.map((m) => ({
    id: m.id,
    slug: m.slug,
    title: m.title,
    category: m.category,
    description: m.description,
    icon: m.icon,
    accent: m.accent,
    durationMinutes: m.durationMinutes,
    lessonsCount: m.lessons.length,
    orderIndex: m.orderIndex,
    skills: m.skills,
  }));
}

export async function getModules(): Promise<ModuleCard[]> {
  try {
    const rows = await db.select().from(modules).orderBy(asc(modules.orderIndex));
    if (rows.length === 0) return fallbackModules();
    return rows.map((r) => ({ ...r, skills: r.skills ?? [] }));
  } catch (err) {
    console.error("getModules failed, using fallback curriculum", err);
    return fallbackModules();
  }
}

export async function getModuleBySlug(slug: string): Promise<ModuleWithLessons | null> {
  try {
    const [mod] = await db.select().from(modules).where(eq(modules.slug, slug)).limit(1);
    if (!mod) {
      const fb = CURRICULUM.find((m) => m.slug === slug);
      if (!fb) return null;
      const card = fallbackModules().find((m) => m.slug === slug)!;
      return { ...card, lessons: fb.lessons.map((l) => ({ ...l, moduleId: fb.id })) };
    }
    const les = await db.select().from(lessons).where(eq(lessons.moduleId, mod.id)).orderBy(asc(lessons.orderIndex));
    return { ...mod, skills: mod.skills ?? [], lessons: les.map((l) => ({ ...l, blocks: l.blocks ?? [] })) };
  } catch (err) {
    console.error("getModuleBySlug failed, using fallback", err);
    const fb = CURRICULUM.find((m) => m.slug === slug);
    if (!fb) return null;
    const card = fallbackModules().find((m) => m.slug === slug)!;
    return { ...card, lessons: fb.lessons.map((l) => ({ ...l, moduleId: fb.id })) };
  }
}

export async function getCertificate(): Promise<CertData> {
  try {
    const [row] = await db.select().from(certificates).where(eq(certificates.credentialId, INTERNSHIP.credentialId)).limit(1);
    if (row) return row as CertData;
  } catch (err) {
    console.error("getCertificate failed, using canonical", err);
  }
  return {
    id: "cert-kishan-2026",
    credentialId: INTERNSHIP.credentialId,
    recipientName: INTERNSHIP.internName,
    program: INTERNSHIP.program,
    organization: INTERNSHIP.organization,
    location: INTERNSHIP.location,
    startDate: INTERNSHIP.startDate,
    endDate: INTERNSHIP.endDate,
    issueDate: INTERNSHIP.issueDate,
    ceoName: INTERNSHIP.ceoName,
    directorName: INTERNSHIP.directorName,
    focus: INTERNSHIP.focus,
    contribution: INTERNSHIP.contribution,
    status: "valid",
  };
}

export type DashboardData = {
  stats: DashboardStats;
  kishanRuns: Array<{
    id: string;
    mode: string;
    scenario: string;
    durationSec: number;
    distanceM: number;
    maxSpeedKmh: number;
    obstaclesAvoided: number;
    laps: number;
    status: string;
    createdAt: string;
  }>;
  recentRuns: Array<{ id: string; sessionKey: string; mode: string; scenario: string; distanceM: number; obstaclesAvoided: number; laps: number; createdAt: string }>;
  kishanQuizzes: Array<{ id: string; topic: string; score: number; total: number; createdAt: string }>;
  messages: Array<{ id: string; name: string; email: string; subject: string; message: string; createdAt: string }>;
  moduleProgress: Array<{ moduleId: string; done: number }>;
};

export async function getDashboardData(): Promise<DashboardData> {
  const emptyStats: DashboardStats = {
    certificateCount: 1,
    moduleCount: CURRICULUM.length,
    lessonCount: CURRICULUM.reduce((a, m) => a + m.lessons.length, 0),
    runCount: 0,
    quizCount: 0,
    messageCount: 0,
    progressCount: 0,
    totalDistanceM: 0,
    totalAvoided: 0,
    avgScorePct: 90,
  };
  try {
    const [
      certificateCount,
      moduleCount,
      lessonCount,
      runCount,
      quizCount,
      messageCount,
      progressCount,
    ] = await Promise.all([
      db.select({ c: sql<number>`count(*)::int` }).from(certificates).then((r) => r[0]?.c ?? 0),
      db.select({ c: sql<number>`count(*)::int` }).from(modules).then((r) => r[0]?.c ?? 0),
      db.select({ c: sql<number>`count(*)::int` }).from(lessons).then((r) => r[0]?.c ?? 0),
      db.select({ c: sql<number>`count(*)::int` }).from(simRuns).then((r) => r[0]?.c ?? 0),
      db.select({ c: sql<number>`count(*)::int` }).from(quizAttempts).then((r) => r[0]?.c ?? 0),
      db.select({ c: sql<number>`count(*)::int` }).from(messages).then((r) => r[0]?.c ?? 0),
      db.select({ c: sql<number>`count(*)::int` }).from(progress).then((r) => r[0]?.c ?? 0),
    ]);

    const [simAgg] = await db
      .select({
        totalDistance: sql<string>`coalesce(sum(${simRuns.distanceM}::numeric),0)`,
        totalAvoided: sql<number>`coalesce(sum(${simRuns.obstaclesAvoided}),0)::int`,
      })
      .from(simRuns);
    const [quizAgg] = await db
      .select({ avg: sql<string>`coalesce(round(avg(${quizAttempts.score}::numeric / nullif(${quizAttempts.total},0)) * 100),90)` })
      .from(quizAttempts);

    const kishanRunsRows = await db
      .select()
      .from(simRuns)
      .where(eq(simRuns.sessionKey, KISHAN_SESSION))
      .orderBy(desc(simRuns.createdAt))
      .limit(8);
    const recentRunsRows = await db.select().from(simRuns).orderBy(desc(simRuns.createdAt)).limit(9);
    const quizRows = await db
      .select()
      .from(quizAttempts)
      .where(eq(quizAttempts.sessionKey, KISHAN_SESSION))
      .orderBy(desc(quizAttempts.createdAt))
      .limit(6);
    const messageRows = await db.select().from(messages).orderBy(desc(messages.createdAt)).limit(6);
    const progressRows = await db.select().from(progress).where(eq(progress.sessionKey, KISHAN_SESSION));

    const mp = new Map<string, number>();
    for (const p of progressRows) mp.set(p.moduleId, (mp.get(p.moduleId) ?? 0) + 1);

    return {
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
        avgScorePct: Number(quizAgg?.avg ?? 90),
      },
      kishanRuns: kishanRunsRows.map((r) => ({
        id: r.id,
        mode: r.mode,
        scenario: r.scenario,
        durationSec: r.durationSec,
        distanceM: Number(r.distanceM),
        maxSpeedKmh: Number(r.maxSpeedKmh),
        obstaclesAvoided: r.obstaclesAvoided,
        laps: r.laps,
        status: r.status,
        createdAt: r.createdAt.toISOString(),
      })),
      recentRuns: recentRunsRows.map((r) => ({
        id: r.id,
        sessionKey: r.sessionKey,
        mode: r.mode,
        scenario: r.scenario,
        distanceM: Number(r.distanceM),
        obstaclesAvoided: r.obstaclesAvoided,
        laps: r.laps,
        createdAt: r.createdAt.toISOString(),
      })),
      kishanQuizzes: quizRows.map((q) => ({
        id: q.id,
        topic: q.topic,
        score: q.score,
        total: q.total,
        createdAt: q.createdAt.toISOString(),
      })),
      messages: messageRows.map((m) => ({
        id: m.id,
        name: m.name,
        email: m.email,
        subject: m.subject,
        message: m.message,
        createdAt: m.createdAt.toISOString(),
      })),
      moduleProgress: Array.from(mp.entries()).map(([moduleId, done]) => ({ moduleId, done })),
    };
  } catch (err) {
    console.error("getDashboardData failed", err);
    return {
      stats: emptyStats,
      kishanRuns: [],
      recentRuns: [],
      kishanQuizzes: [],
      messages: [],
      moduleProgress: CURRICULUM.map((m) => ({ moduleId: m.id, done: m.lessons.length })),
    };
  }
}
