import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { catalogCopy } from "@/lib/catalog-copy";
import { copy, type Locale } from "@/lib/portfolio-copy";
import { sitePath } from "@/lib/site";
import { avanceScreens, projectHighlights, resultPlaceholder, type ProjectScreen } from "./project-data";

const secondary = [
  {
    name: "ICÔNICO!", slug: "iconico", image: "/assets/covers/iconico.svg",
    category: "Editor e comércio digital",
    summary: "Configuração visual de quadros, com opções de formato, tamanho, margem e acabamento.",
    alt: "Composição do editor ICÔNICO com uma arte abstrata de exemplo",
  },
  {
    name: "Artbe", slug: "artbe", image: "/assets/covers/artbe.png",
    category: "Comércio digital",
    summary: "Uma experiência de loja com catálogo de produtos e navegação de compra.",
    alt: "Composição existente da Artbe com loja desktop e celular",
  },
];

export function AppScreens({ screens, locale, priority = false }: { screens: ProjectScreen[]; locale: Locale; priority?: boolean }) {
  return (
    <div className="app-screens">
      {screens.map(({ src, width, height, alt }) => (
        <Image key={src} src={src} width={width} height={height} alt={alt[locale]} sizes="(max-width: 520px) 42vw, 200px" priority={priority} />
      ))}
    </div>
  );
}

export function AvanceHighlight({ locale }: { locale: Locale }) {
  const labels = copy[locale].projects;
  const project = projectHighlights.find((entry) => entry.slug === "avance-kids")!;
  const text = project.copy[locale];
  return (
    <article className="fixwear-feature avance-feature" id={project.slug}>
      <div className="feature-copy">
        <p className="eyebrow">{text.category}</p>
        <h3>{project.name}</h3>
        <p>{text.summary}</p>
        <p className="result-placeholder">{resultPlaceholder[locale]}</p>
        <div className="feature-links">
          <Link href={sitePath(locale, { project: project.slug })} className="text-link" aria-label={`${labels.case} ${project.name}`}>
            {labels.case} <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
          {project.website && <a href={project.website} className="text-link" aria-label={`${labels.website} ${project.name}`}>{labels.website} <ArrowUpRight size={17} aria-hidden="true" /></a>}
        </div>
      </div>
      <figure className="avance-app-preview">
        <AppScreens screens={avanceScreens} locale={locale} />
        <figcaption className="app-preview-note">{copy[locale].hero.demoData}</figcaption>
      </figure>
    </article>
  );
}

export function ProjectCards({ locale, includeSecondary = false }: { locale: Locale; includeSecondary?: boolean }) {
  const labels = copy[locale].projects;
  return (
    <div className={`project-grid${includeSecondary ? "" : " project-grid-text"}`}>
      {projectHighlights.filter((project) => project.slug !== "avance-kids").map((project) => {
        const text = project.copy[locale];
        return (
          <article className="project-card" id={project.slug} key={project.slug}>
            {includeSecondary && project.image && (
              <div className={`project-image project-image-${project.slug}`}>
                <Image {...project.image} alt={text.alt ?? project.name} sizes="(max-width: 760px) 92vw, (max-width: 1000px) 44vw, 33vw" />
              </div>
            )}
            <div className="project-meta">{text.category}</div>
            <h3>{project.name}</h3>
            <p>{text.summary}</p>
            <p className="result-placeholder">{resultPlaceholder[locale]}</p>
            {project.href && (
              <Link href={sitePath(locale, { project: project.slug })} className="text-link" aria-label={`${labels.case} ${project.name}`}>
                {labels.case} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            )}
          </article>
        );
      })}
      {includeSecondary && secondary.map((project) => {
        const translation = catalogCopy[locale].projects[project.name];
        return (
          <article className="project-card" id={project.slug} key={project.slug}>
            <div className={`project-image project-image-${project.slug}`}>
              <Image src={project.image} alt={translation?.imageAlt ?? project.alt} width={1600} height={1000} sizes="(max-width: 760px) 92vw, 33vw" />
            </div>
            <div className="project-meta">{translation?.type ?? project.category}</div>
            <h3>{translation?.name ?? project.name}</h3>
            <p>{translation?.text ?? project.summary}</p>
            <Link href={sitePath(locale, { project: project.slug })} className="text-link" aria-label={`${labels.case} ${project.name}`}>
              {labels.case} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
