import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { QuizRunner } from "@/components/learn/quiz-runner";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Final Assessment",
  description: "Ten-question Robotics × AI × EV assessment from the Innomentis internship curriculum.",
};

export default function AssessmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Certification Checkpoint"
        title={<>Robotics × AI <span className="text-gradient-gold">Final Assessment</span></>}
        description="Answer ten scenario questions drawn from the internship — every attempt is recorded on your dashboard."
      />
      <section className="container-x pb-24">
        <QuizRunner />
      </section>
    </>
  );
}
