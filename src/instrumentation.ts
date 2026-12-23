export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { seedDatabase } = await import("@/db/seed");
      const result = await seedDatabase();
      console.log(
        `[seed] baseline ready — ${result.modules} modules, ${result.lessons} lessons, certificate ${result.certificate ? "ok" : "skip"}`
      );
    } catch (err) {
      // The server still boots; /api/seed can be retried once Postgres is up.
      console.error("[seed] auto-seed failed:", err);
    }
  }
}
