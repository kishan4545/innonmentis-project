import { seedDatabase } from "@/db/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await seedDatabase();
    return Response.json({ ok: true, ...result });
  } catch (err) {
    console.error("GET /api/seed failed", err);
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : "Seed failed" },
      { status: 500 }
    );
  }
}

export async function POST() {
  return GET();
}
