import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { catalogCopy } from "@/lib/catalog-copy";
import { copy, type Locale } from "@/lib/portfolio-copy";
import { sitePath } from "@/lib/site";
import { avanceScreens, projectHighlights, type ProjectScreen } from "./project-data";

const homeCardSlugs = ["flowup", "agenda-magnetica", "nexo-erp", "fixwear", "abrint"];

const secondary = [
  {
    name: "ICÔNICO!", slug: "iconico",
    category: "Editor e comércio digital",
    summary: "Configuração visual de quadros, com opções de formato, tamanho, margem e acabamento.",
  },
  {
    name: "Artbe", slug: "artbe", image: "/assets/portfolio/artbe.webp",
    category: "Comércio digital",
    summary: "Uma experiência de loja com catálogo de produtos e navegação de compra.",
    alt: {
      pt: "Captura da loja online Artbe com o catálogo de produtos",
      en: "Screenshot of the Artbe online store showing its product catalog",
      es: "Captura de la tienda en línea Artbe con su catálogo de productos",
    },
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

function ProjectFacts({ project, locale }: { project: (typeof projectHighlights)[number]; locale: Locale }) {
  const labels = copy[locale].projects;
  return (
    <dl className="project-facts">
      <dt>{project.slug === "abrint" ? labels.scope : labels.solves}</dt>
      <dd>{project.copy[locale].summary}</dd>
    </dl>
  );
}

export function AvanceHighlight({ locale }: { locale: Locale }) {
  const labels = copy[locale].projects;
  const project = projectHighlights.find((entry) => entry.slug === "avance-kids")!;
  return (
    <article className="fixwear-feature avance-feature" id={project.slug}>
      <div className="feature-copy">
        <h3>{project.name}</h3>
        <ProjectFacts project={project} locale={locale} />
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
  const projects = projectHighlights.filter(({ slug }) => slug !== "avance-kids" && (includeSecondary || homeCardSlugs.includes(slug)));
  return (
    <div className="project-grid project-grid-text">
      {projects.map((project) => {
        return (
          <article className="project-card" id={project.slug} key={project.slug}>
            <h3>{project.name}</h3>
            <ProjectFacts project={project} locale={locale} />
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
            {project.image && (
              <div className={`project-image project-image-${project.slug}`}>
                <Image src={project.image} alt={project.alt[locale]} width={966} height={599} sizes="(max-width: 760px) 92vw, 33vw" />
              </div>
            )}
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
