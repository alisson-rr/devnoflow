import { notFound } from "next/navigation";
import AvanceCase from "@/components/AvanceCase";
import FixwearCase from "@/components/FixwearCase";
import ProjetoLayout from "@/components/ProjetoLayout";
import { projectHighlights } from "@/components/project-data";
import { projectCaseSlugs, translatedCases } from "@/lib/project-cases";
import { pageMetadata } from "@/lib/site";
import type { ProjectIndexParams } from "../layout";

type Params = ProjectIndexParams & { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectCaseSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params: { locale, slug } }: { params: Params }) {
  const highlight = projectHighlights.find((project) => project.slug === slug);
  if (highlight) {
    return pageMetadata(locale, { project: slug }, { title: highlight.name, description: highlight.copy[locale].summary });
  }
  const translated = translatedCases[slug]?.[locale];
  if (!translated) notFound();
  return pageMetadata(locale, { project: slug }, {
    title: translated.title,
    description: translated.subtitle,
  });
}

export default function InternationalProject({ params: { locale, slug } }: { params: Params }) {
  if (slug === "avance-kids") return <AvanceCase locale={locale} />;
  if (slug === "fixwear") return <FixwearCase locale={locale} />;

  const translated = translatedCases[slug]?.[locale];
  if (!translated) notFound();
  return <ProjetoLayout {...translated} locale={locale} projectSlug={slug} />;
}
