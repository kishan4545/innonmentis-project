import { db } from "@/db";
import {
  certificates,
  modules,
  lessons,
  progress,
  quizAttempts,
  simRuns,
} from "@/db/schema";
import { CURRICULUM, INTERNSHIP, QUIZ_BANK } from "@/db/seed-data";

export const KISHAN_SESSION = "kishan-sai";

function daysAgo(n: number, hour = 10): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(hour, Math.floor(Math.random() * 50) + 5, 0, 0);
  return d;
}

/**
 * Idempotent baseline seed. Safe to call on every server start and from
 * /api/seed — fixed primary keys + onConflictDoNothing prevent duplicates.
 */
export async function seedDatabase(): Promise<{
  certificate: boolean;
  modules: number;
  lessons: number;
}> {
  // --- Verified certificate ------------------------------------------------
  await db
    .insert(certificates)
    .values({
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
    })
    .onConflictDoNothing();

  // --- Curriculum ----------------------------------------------------------
  let lessonCount = 0;
  for (const mod of CURRICULUM) {
    await db
      .insert(modules)
      .values({
        id: mod.id,
        slug: mod.slug,
        title: mod.title,
        category: mod.category,
        description: mod.description,
        icon: mod.icon,
        accent: mod.accent,
        durationMinutes: mod.durationMinutes,
        lessonsCount: mod.lessons.length,
        orderIndex: mod.orderIndex,
        skills: mod.skills,
      })
      .onConflictDoNothing();

    for (const les of mod.lessons) {
      lessonCount += 1;
      await db
        .insert(lessons)
        .values({
          id: les.id,
          moduleId: mod.id,
          slug: les.slug,
          title: les.title,
          orderIndex: les.orderIndex,
          durationMinutes: les.durationMinutes,
          summary: les.summary,
          blocks: les.blocks,
        })
        .onConflictDoNothing();

      // Kishan completed every lesson during the internship.
      await db
        .insert(progress)
        .values({
          id: `prog-kishan-${les.id}`,
          sessionKey: KISHAN_SESSION,
          lessonId: les.id,
          moduleId: mod.id,
          completed: true,
          updatedAt: daysAgo(2 + ((les.orderIndex + mod.orderIndex) % 26)),
        })
        .onConflictDoNothing();
    }
  }

  // --- Assessment attempts -------------------------------------------------
  const seededQuizzes = [
    { id: "quiz-kishan-mid", topic: "Robotics & Sensors Checkpoint", score: 8, total: 10, days: 20 },
    { id: "quiz-kishan-ev", topic: "EV Powertrain & Safety", score: 9, total: 10, days: 12 },
    { id: "quiz-kishan-final", topic: "Robotics × AI Final Assessment", score: 9, total: QUIZ_BANK.length, days: 1 },
  ];
  for (const q of seededQuizzes) {
    await db
      .insert(quizAttempts)
      .values({
        id: q.id,
        sessionKey: KISHAN_SESSION,
        topic: q.topic,
        score: q.score,
        total: q.total,
        createdAt: daysAgo(q.days, 15),
      })
      .onConflictDoNothing();
  }

  // --- Driving-lab runs (the AI EV test sessions) --------------------------
  const seededRuns = [
    { id: "run-kishan-1", mode: "ai", scenario: "city-loop", dur: 96, dist: 412.6, speed: 34.2, avoided: 7, laps: 2, status: "completed", days: 27 },
    { id: "run-kishan-2", mode: "ai", scenario: "slalom", dur: 74, dist: 288.1, speed: 28.7, avoided: 9, laps: 1, status: "completed", days: 24 },
    { id: "run-kishan-3", mode: "manual", scenario: "open-arena", dur: 58, dist: 201.4, speed: 41.0, avoided: 3, laps: 0, status: "saved", days: 21 },
    { id: "run-kishan-4", mode: "ai", scenario: "obstacle-field", dur: 112, dist: 468.9, speed: 31.5, avoided: 14, laps: 0, status: "completed", days: 16 },
    { id: "run-kishan-5", mode: "ai", scenario: "city-loop", dur: 104, dist: 441.2, speed: 36.8, avoided: 8, laps: 2, status: "completed", days: 9 },
    { id: "run-kishan-6", mode: "ai", scenario: "slalom", dur: 69, dist: 271.8, speed: 29.9, avoided: 10, laps: 1, status: "completed", days: 6 },
    { id: "run-kishan-7", mode: "manual", scenario: "city-loop", dur: 88, dist: 356.3, speed: 44.6, avoided: 5, laps: 1, status: "saved", days: 3 },
    { id: "run-kishan-8", mode: "ai", scenario: "obstacle-field", dur: 121, dist: 502.7, speed: 33.4, avoided: 16, laps: 0, status: "completed", days: 0 },
  ];
  for (const r of seededRuns) {
    await db
      .insert(simRuns)
      .values({
        id: r.id,
        sessionKey: KISHAN_SESSION,
        mode: r.mode,
        scenario: r.scenario,
        durationSec: r.dur,
        distanceM: r.dist.toFixed(1),
        maxSpeedKmh: r.speed.toFixed(1),
        obstaclesAvoided: r.avoided,
        laps: r.laps,
        status: r.status,
        createdAt: daysAgo(r.days, 16),
      })
      .onConflictDoNothing();
  }

  return { certificate: true, modules: CURRICULUM.length, lessons: lessonCount };
}
