import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import QRCode from "qrcode";
import { db } from "@/db";
import { certificates } from "@/db/schema";
import { INTERNSHIP } from "@/db/seed-data";

export const dynamic = "force-dynamic";

async function buildQr(origin: string, credentialId: string): Promise<string> {
  const verifyUrl = `${origin}/verify?id=${encodeURIComponent(credentialId)}`;
  try {
    return await QRCode.toDataURL(verifyUrl, {
      width: 340,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#161a66", light: "#fffdf6" },
    });
  } catch {
    return "";
  }
}

export async function POST(req: Request) {
  let body: { credentialId?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }
  const credentialId = String(body.credentialId ?? "").trim().toUpperCase();
  if (!credentialId) {
    return Response.json({ ok: false, error: "Credential ID is required" }, { status: 400 });
  }

  const origin = new URL(req.url).origin;

  try {
    const [cert] = await db
      .select()
      .from(certificates)
      .where(eq(certificates.credentialId, credentialId))
      .limit(1);

    if (!cert) {
      return Response.json(
        {
          ok: false,
          error: "No certificate matches this credential ID. Check the format INN-RAI-2026-KS001.",
        },
        { status: 404 }
      );
    }

    const qr = await buildQr(origin, cert.credentialId);
    return Response.json({ ok: true, certificate: cert, qr });
  } catch (err) {
    console.error("POST /api/certificates/verify", err);
    // Database unavailable: still verify the known seeded credential from canonical data.
    if (credentialId === INTERNSHIP.credentialId) {
      const qr = await buildQr(origin, credentialId);
      return Response.json({
        ok: true,
        qr,
        certificate: {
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
        },
        degraded: true,
      });
    }
    return Response.json({ ok: false, error: "Verification service unavailable" }, { status: 503 });
  }
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  return POST(new Request(req.url, { method: "POST", body: JSON.stringify({ credentialId: id }) }));
}
