"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Search,
  Loader2,
  CheckCircle2,
  XCircle,
  QrCode,
  Copy,
  Check,
  BadgeCheck,
  CalendarDays,
  Building2,
  User,
  FileSearch,
  Lock,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { CertificateView } from "@/components/certificate/certificate-view";
import { ScaledCertificate } from "@/components/certificate/scaled-certificate";
import { INTERNSHIP } from "@/db/seed-data";
import { SITE } from "@/lib/site";
import type { CertData } from "@/lib/types";
import { cn } from "@/lib/cn";

type VerifyResult = { certificate: CertData; qr?: string; degraded?: boolean };

export function VerifyClient() {
  const [query, setQuery] = useState(INTERNSHIP.credentialId);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VerifyResult | null>(null);
  const [copied, setCopied] = useState(false);
  const requestId = useRef(0);

  const verify = useCallback(async (rawId: string) => {
    const id = rawId.trim().toUpperCase();
    if (!id) {
      setError("Please enter a credential ID.");
      return;
    }
    const rid = ++requestId.current;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/certificates/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credentialId: id }),
      });
      const data = await res.json();
      if (rid !== requestId.current) return;
      if (!res.ok || !data.ok) {
        setResult(null);
        setError(data.error ?? "Verification failed.");
      } else {
        setResult({ certificate: data.certificate as CertData, qr: data.qr as string, degraded: data.degraded });
        setQuery((data.certificate.credentialId as string) ?? id);
      }
    } catch {
      if (rid === requestId.current) setError("Network error — please try again.");
    } finally {
      if (rid === requestId.current) setLoading(false);
    }
  }, []);

  // Auto-verify ?id= or the canonical credential on first load.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = (params.get("id") || INTERNSHIP.credentialId).toUpperCase();
    setQuery(id);
    void verify(id);
  }, [verify]);

  const copyLink = useCallback(async () => {
    const url = `${window.location.origin}/verify?id=${encodeURIComponent(query.trim().toUpperCase())}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }, [query]);

  return (
    <div className="pb-24">
      <PageHero
        eyebrow="Credential Verification"
        title={
          <>
            Verify the <span className="text-gradient-gold">Internship Certificate</span>
          </>
        }
        description="Every AutoNova credential is backed by a PostgreSQL record. Enter the certificate ID to validate M Kishan Sai's Robotics Technology & AI Internship — and render the signed digital certificate."
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="chip chip-gold"><BadgeCheck className="h-3.5 w-3.5" /> {INTERNSHIP.credentialId}</span>
          <span className="chip"><CalendarDays className="h-3.5 w-3.5" /> {SITE.window}</span>
          <span className="chip chip-nova"><Building2 className="h-3.5 w-3.5" /> {SITE.org}, {SITE.city}</span>
        </div>
      </PageHero>

      <div className="container-x grid items-start gap-8 lg:grid-cols-[400px_minmax(0,1fr)]">
        {/* ------------------------------- control panel ------------------------------ */}
        <div className="space-y-5 lg:sticky lg:top-24">
          <form
            className="panel p-6"
            onSubmit={(e) => {
              e.preventDefault();
              void verify(query);
            }}
          >
            <label htmlFor="credential" className="font-display text-[0.78rem] font-bold uppercase tracking-[0.2em] text-slate-300">
              Credential ID
            </label>
            <div className="relative mt-2.5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-500" />
              <input
                id="credential"
                value={query}
                onChange={(e) => setQuery(e.target.value.toUpperCase())}
                placeholder="INN-RAI-2026-KS001"
                autoComplete="off"
                spellCheck={false}
                className="input-field pl-11 font-mono text-[0.92rem] tracking-wider"
              />
            </div>
            <button type="submit" disabled={loading} className="btn btn-gold mt-4 w-full">
              {loading ? <Loader2 className="h-4.5 w-4.5 animate-spin" /> : <ShieldCheck className="h-4.5 w-4.5" />}
              {loading ? "Checking registry…" : "Verify Authenticity"}
            </button>
            <button
              type="button"
              onClick={() => {
                setQuery(INTERNSHIP.credentialId);
                void verify(INTERNSHIP.credentialId);
              }}
              className="mt-2.5 w-full text-center text-[0.82rem] font-semibold text-nova-300 transition hover:text-nova-200"
            >
              Use the sample credential {INTERNSHIP.credentialId}
            </button>

            {error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-[0.86rem] leading-relaxed text-red-200">
                <XCircle className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            {result && !error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-[0.86rem] leading-relaxed text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                <span>
                  <strong>Valid certificate.</strong> Registry match found for {result.certificate.recipientName}.
                  {result.degraded ? " (Served from canonical cache while database reconnects.)" : ""}
                </span>
              </div>
            )}
          </form>

          {result ? (
            <div className="panel space-y-4 p-6">
              <div className="flex items-center gap-4">
                {result.qr ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={result.qr} alt="Verification QR code" className="h-24 w-24 rounded-xl border border-gold-400/30 bg-[#fffdf6] p-1.5" />
                ) : (
                  <div className="grid h-24 w-24 place-items-center rounded-xl border border-white/10 bg-white/5">
                    <QrCode className="h-10 w-10 text-slate-500" />
                  </div>
                )}
                <div>
                  <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">Verified</p>
                  <p className="mt-1 text-[0.92rem] font-semibold text-white">{result.certificate.recipientName}</p>
                  <p className="text-[0.8rem] text-slate-400">{result.certificate.program}</p>
                </div>
              </div>
              <DetailRow icon={<User className="h-4 w-4" />} label="Recipient" value={result.certificate.recipientName} />
              <DetailRow icon={<FileSearch className="h-4 w-4" />} label="Credential" value={result.certificate.credentialId} mono />
              <DetailRow icon={<CalendarDays className="h-4 w-4" />} label="Internship window" value={`${result.certificate.startDate} → ${result.certificate.endDate}`} />
              <DetailRow icon={<Building2 className="h-4 w-4" />} label="Issued by" value={`${result.certificate.organization}, ${result.certificate.location}`} />
              <button type="button" onClick={copyLink} className="btn btn-outline btn-sm w-full">
                {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                {copied ? "Verification link copied" : "Copy verification link"}
              </button>
            </div>
          ) : (
            <div className="panel p-6">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white">How it works</h3>
              <ol className="mt-4 space-y-4">
                <Step n={1} title="Enter the ID" text="The unique credential code printed on the certificate." />
                <Step n={2} title="Registry lookup" text="The API queries the certificates table in PostgreSQL." />
                <Step n={3} title="Signed render + QR" text="A digital replica with a scannable verification QR is returned." />
              </ol>
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[0.8rem] text-slate-400">
                <Lock className="h-4 w-4 shrink-0 text-nova-300" />
                Records are immutable participation credentials for this portfolio experience.
              </div>
            </div>
          )}
        </div>

        {/* ------------------------------ certificate stage ----------------------------- */}
        <div className="min-w-0">
          {result ? (
            <div className="space-y-4">
              <ScaledCertificate>
                <CertificateView cert={result.certificate} uid="verify-cert" verified />
              </ScaledCertificate>
              <div className="flex justify-center">
                <a href="/dashboard" className="btn btn-primary btn-sm">
                  Explore Kishan's internship dashboard <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ) : (
            <div className="panel grid min-h-[560px] place-items-center p-10 text-center">
              <div className={cn("flex max-w-md flex-col items-center", loading && "opacity-70")}>
                <div className="icon-tile icon-tile-gold h-20 w-20 rounded-3xl">
                  {loading ? <Loader2 className="h-9 w-9 animate-spin" /> : <FileSearch className="h-9 w-9" />}
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold text-white">
                  {loading ? "Searching the credential registry…" : "Certificate preview"}
                </h2>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-slate-400">
                  {error
                    ? "We could not find that ID. Double-check the code, or load the canonical certificate with the sample button."
                    : "Run a verification to render the full gold-seal Certificate of Participation for M Kishan Sai."}
                </p>
                {!loading && (
                  <button type="button" onClick={() => void verify(INTERNSHIP.credentialId)} className="btn btn-gold mt-6">
                    <ShieldCheck className="h-4.5 w-4.5" /> Load verified certificate
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DetailRow({ icon, label, value, mono }: { icon: React.ReactNode; label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-3 last:border-0 last:pb-0">
      <span className="inline-flex items-center gap-2 text-[0.8rem] font-semibold text-slate-500">
        <span className="text-nova-400">{icon}</span>
        {label}
      </span>
      <span className={cn("text-right text-[0.84rem] font-semibold text-slate-200", mono && "font-mono text-[0.76rem] tracking-wider text-gold-200")}>
        {value}
      </span>
    </div>
  );
}

function Step({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <li className="flex gap-3.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-nova-400 to-royal-600 font-display text-sm font-bold text-ink-950">
        {n}
      </span>
      <div>
        <p className="text-[0.92rem] font-bold text-white">{title}</p>
        <p className="mt-0.5 text-[0.83rem] leading-relaxed text-slate-400">{text}</p>
      </div>
    </li>
  );
}
