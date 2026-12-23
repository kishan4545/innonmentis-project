import type { Metadata } from "next";
import { VerifyClient } from "@/components/verify/verify-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Verify Certificate",
  description:
    "Verify credential INN-RAI-2026-KS001 — M Kishan Sai, Robotics Technology & AI Internship by Innomentis, Bengaluru.",
};

export default function VerifyPage() {
  return <VerifyClient />;
}
