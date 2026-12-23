"use client";

import { useState, type FormEvent } from "react";
import { Send, Loader2, CheckCircle2, AlertTriangle, Mail, MapPin, ShieldCheck, RotateCcw } from "lucide-react";
import { SITE } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";

const SUBJECTS = ["Robotics & AI Internship", "AI Electric Car Build", "Educator / Curriculum Workshop", "Certificate Verification", "Other"];

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: SUBJECTS[0], message: "" });

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setError(data.error ?? "Something went wrong.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Network error — please try again.");
    }
  };

  const reset = () => {
    setForm({ name: "", email: "", subject: SUBJECTS[0], message: "" });
    setStatus("idle");
    setError(null);
  };

  return (
    <section id="contact" className="container-x scroll-mt-28 py-24">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* info */}
        <div>
          <span className="eyebrow">Contact the Lab</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-[2.7rem]">
            Talk robotics, AI or <span className="text-gradient-nova">EV curriculum</span>
          </h2>
          <p className="mt-5 max-w-md text-[1rem] leading-[1.8] text-slate-400">
            Educators planning a robotics/AI module, peers extending the simulator, or recruiters verifying the
            internship — send a message and it lands directly in the project database.
          </p>

          <div className="mt-8 space-y-4">
            <InfoRow icon={<Mail className="h-5 w-5" />} label="Email the intern lab" value={SITE.email} href={`mailto:${SITE.email}`} />
            <InfoRow icon={<MapPin className="h-5 w-5" />} label="Internship base" value={`${SITE.org}, ${SITE.city} · ${SITE.window}`} />
            <InfoRow icon={<ShieldCheck className="h-5 w-5" />} label="Verified credential" value={SITE.credentialId} href="/verify" />
          </div>
        </div>

        {/* form */}
        <div className="panel p-7 sm:p-9">
          {status === "success" ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/40">
                <CheckCircle2 className="h-10 w-10" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-white">Message stored in PostgreSQL!</h3>
              <p className="mt-2 max-w-sm text-[0.94rem] leading-relaxed text-slate-400">
                Thanks, {form.name.split(" ")[0] || "friend"} — your note has been persisted to the{" "}
                <span className="font-semibold text-nova-300">messages</span> table and appears on the dashboard inbox.
              </p>
              <button type="button" onClick={reset} className="btn btn-outline mt-7">
                <RotateCcw className="h-4.5 w-4.5" /> Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4.5">
              <div className="grid gap-4.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block text-[0.8rem] font-bold text-slate-300">Full name</label>
                  <input id="c-name" required minLength={2} value={form.name} onChange={update("name")} placeholder="Your name" className="input-field" />
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-1.5 block text-[0.8rem] font-bold text-slate-300">Email</label>
                  <input id="c-email" type="email" required value={form.email} onChange={update("email")} placeholder="you@school.edu" className="input-field" />
                </div>
              </div>
              <div>
                <label htmlFor="c-subject" className="mb-1.5 block text-[0.8rem] font-bold text-slate-300">Subject</label>
                <select id="c-subject" value={form.subject} onChange={update("subject")} className="input-field appearance-none">
                  {SUBJECTS.map((s) => <option key={s} value={s} className="bg-ink-850">{s}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="c-message" className="mb-1.5 block text-[0.8rem] font-bold text-slate-300">Message</label>
                <textarea
                  id="c-message"
                  required
                  minLength={10}
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell us about your lab, workshop or verification request…"
                  className="input-field resize-none"
                />
              </div>

              {status === "error" && error && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-[0.86rem] text-red-200">
                  <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0" /> {error}
                </div>
              )}

              <button type="submit" disabled={status === "loading"} className="btn btn-primary w-full py-4 text-base">
                {status === "loading" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-4.5 w-4.5" />}
                {status === "loading" ? "Sending to database…" : "Send Message"}
              </button>
              <p className="text-center text-[0.76rem] text-slate-600">Validated server-side · persisted with Drizzle ORM · no spam, ever.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-nova-400/30">
      <span className="icon-tile h-11 w-11 shrink-0 rounded-xl">{icon}</span>
      <div className="min-w-0">
        <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-slate-500">{label}</p>
        <p className="mt-0.5 truncate text-[0.92rem] font-semibold text-slate-200">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} className="block">{content}</a> : content;
}
