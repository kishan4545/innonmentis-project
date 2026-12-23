import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { LearnGrid } from "@/components/learn/learn-grid";
import { getModules } from "@/lib/queries";
import { CURRICULUM } from "@/db/seed-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Learn · Robotics, AI & EV Curriculum",
  description:
    "Six modules and 24 hands-on lessons from the Innomentis Robotics Technology & AI Internship: robotics foundations, electric vehicle powertrains, perception, machine learning, autonomous navigation and STEM pedagogy.",
};

export default async function LearnPage() {
  const modules = await getModules();
  const totalLessons = CURRICULUM.reduce((sum, m) => sum + m.lessons.length, 0);

  return (
    <>
      <PageHero
        eyebrow="Internship Curriculum"
        title={
          <>
            Learn to build <span className="text-gradient-nova">robots that sense, think & drive</span>
          </>
        }
        description="The exact knowledge arc behind the AI automated Electric car — 24 field-tested lessons across robotics, electric mobility, computer vision, edge AI, autonomous navigation and educator pedagogy."
      />
      <section className="container-x pb-24">
        <LearnGrid modules={modules} totalLessons={totalLessons} />
      </section>
    </>
  );
}
