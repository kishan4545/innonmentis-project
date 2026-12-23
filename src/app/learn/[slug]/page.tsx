import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { ModuleExplorer } from "@/components/learn/module-explorer";
import { getModuleBySlug, getModules } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mod = await getModuleBySlug(slug);
  return { title: mod ? mod.title : "Module not found" };
}

export default async function ModulePage({ params }: Props) {
  const { slug } = await params;
  const mod = await getModuleBySlug(slug);
  if (!mod) notFound();

  const all = await getModules();
  const idx = all.findIndex((m) => m.slug === slug);
  const prev = idx > 0 ? { slug: all[idx - 1].slug, title: all[idx - 1].title } : null;
  const next = idx >= 0 && idx < all.length - 1 ? { slug: all[idx + 1].slug, title: all[idx + 1].title } : null;

  return (
    <>
      <PageHero
        eyebrow={`Module ${String(mod.orderIndex).padStart(2, "0")} · ${mod.category}`}
        title={<span className="text-gradient-nova">{mod.title}</span>}
        description={mod.description}
      />
      <section className="container-x pb-24">
        <ModuleExplorer module={mod} prev={prev} next={next} />
      </section>
    </>
  );
}
