import { db } from "@/db";
import { messages } from "@/db/schema";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: { name?: string; email?: string; subject?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 160);
  const subject = String(body.subject ?? "General inquiry").trim().slice(0, 160) || "General inquiry";
  const message = String(body.message ?? "").trim().slice(0, 4000);

  if (name.length < 2) return Response.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  if (message.length < 10) return Response.json({ ok: false, error: "Message must be at least 10 characters." }, { status: 400 });

  try {
    const id = `msg-${crypto.randomUUID()}`;
    const [row] = await db.insert(messages).values({ id, name, email, subject, message }).returning();
    return Response.json({ ok: true, message: row }, { status: 201 });
  } catch (err) {
    console.error("POST /api/contact", err);
    return Response.json({ ok: false, error: "Could not send message — please try again." }, { status: 500 });
  }
}
