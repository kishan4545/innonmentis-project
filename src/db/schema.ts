import {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  numeric,
  jsonb,
  uniqueIndex,
} from "drizzle-orm/pg-core";

// ---------------------------------------------------------------------------
// Credentials / certificates (verified participation records)
// ---------------------------------------------------------------------------
export const certificates = pgTable("certificates", {
  id: text("id").primaryKey(),
  credentialId: text("credential_id").unique().notNull(),
  recipientName: text("recipient_name").notNull(),
  program: text("program").notNull(),
  organization: text("organization").notNull(),
  location: text("location").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  issueDate: text("issue_date").notNull(),
  ceoName: text("ceo_name").notNull(),
  directorName: text("director_name").notNull(),
  focus: text("focus").notNull(),
  contribution: text("contribution").notNull(),
  status: text("status").notNull().default("valid"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ---------------------------------------------------------------------------
// Curriculum: modules + lessons
// ---------------------------------------------------------------------------
export const modules = pgTable("modules", {
  id: text("id").primaryKey(),
  slug: text("slug").unique().notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  accent: text("accent").notNull().default("cyan"),
  durationMinutes: integer("duration_minutes").notNull(),
  lessonsCount: integer("lessons_count").notNull(),
  orderIndex: integer("order_index").notNull(),
  skills: jsonb("skills").$type<string[]>().notNull().default([]),
});

export type LessonBlock = {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  keyPoint?: string;
};

export const lessons = pgTable("lessons", {
  id: text("id").primaryKey(),
  moduleId: text("module_id")
    .notNull()
    .references(() => modules.id),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  orderIndex: integer("order_index").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  summary: text("summary").notNull(),
  blocks: jsonb("blocks").$type<LessonBlock[]>().notNull().default([]),
});

// ---------------------------------------------------------------------------
// Visitor learning progress (lesson completion)
// ---------------------------------------------------------------------------
export const progress = pgTable(
  "progress",
  {
    id: text("id").primaryKey(),
    sessionKey: text("session_key").notNull(),
    lessonId: text("lesson_id").notNull(),
    moduleId: text("module_id").notNull(),
    completed: boolean("completed").notNull().default(true),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("progress_session_lesson_uq").on(t.sessionKey, t.lessonId)]
);

// ---------------------------------------------------------------------------
// Quiz / assessment attempts
// ---------------------------------------------------------------------------
export const quizAttempts = pgTable("quiz_attempts", {
  id: text("id").primaryKey(),
  sessionKey: text("session_key").notNull(),
  topic: text("topic").notNull(),
  score: integer("score").notNull(),
  total: integer("total").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ---------------------------------------------------------------------------
// Driving-lab simulation runs
// ---------------------------------------------------------------------------
export const simRuns = pgTable("sim_runs", {
  id: text("id").primaryKey(),
  sessionKey: text("session_key").notNull(),
  mode: text("mode").notNull(),
  scenario: text("scenario").notNull(),
  durationSec: integer("duration_sec").notNull(),
  distanceM: numeric("distance_m", { precision: 9, scale: 1 }).notNull(),
  maxSpeedKmh: numeric("max_speed_kmh", { precision: 6, scale: 1 }).notNull(),
  obstaclesAvoided: integer("obstacles_avoided").notNull().default(0),
  laps: integer("laps").notNull().default(0),
  status: text("status").notNull().default("saved"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ---------------------------------------------------------------------------
// Contact / mentor messages
// ---------------------------------------------------------------------------
export const messages = pgTable("messages", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull().default("General inquiry"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
