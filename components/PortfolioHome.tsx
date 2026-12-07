import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesColumn, Code2, PlugZap, ShoppingBag, Star, Workflow } from "lucide-react";
import { copy, stack, type Locale } from "@/lib/portfolio-copy";
import { contactUrl, sitePath } from "@/lib/site";
import { fixwearScreens, portfolioProof } from "./project-data";
import { Contact, Footer, Header } from "./Portfolio";
import { AppScreens, AvanceHighlight, ProjectCards } from "./ProjectHighlights";

const serviceIcons = [Code2, Workflow, PlugZap, ChartNoAxesColumn, ShoppingBag];

export default function PortfolioHome({ locale = "pt" }: { locale?: Locale }) {
  const content = copy[locale];

  return (
    <>
      <Header locale={locale} />
      <main id="conteudo" tabIndex={-1}>
        <section className="hero-section shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" aria-hidden="true" /> Alisson Rosa</p>
            <h1 id="hero-title">{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projetos">{content.hero.projects} <ArrowDown size={18} aria-hidden="true" /></a>
              <a className="text-link" href={contactUrl}>{content.hero.whatsapp} <ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="hero-visual hero-app-preview">
            <AppScreens screens={fixwearScreens} locale={locale} priority />
            <figcaption className="hero-visual-bottom">
              <span><strong>FixWear</strong> · {content.hero.caption}<small className="app-preview-note">{content.hero.demoData}</small></span>
              <Link href={sitePath(locale, { project: "fixwear" })} aria-label={content.projects.case + " FixWear"}>
                <ArrowUpRight size={25} aria-hidden="true" />
              </Link>
            </figcaption>
          </figure>
        </section>

        <section className="work-section shell" id="projetos" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">{content.projects.title}</h2>
            <p>{content.projects.intro}</p>
          </div>
          <AvanceHighlight locale={locale} />
          <ProjectCards locale={locale} />
          <div className="more-projects">
            <Link href={sitePath(locale, "projects")} className="text-link">
              {content.projects.all} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="services-section" id="servicos" aria-labelledby="services-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="services-title">{content.services.title}</h2>
              <p>{content.services.intro}</p>
            </div>
            <div className="services-grid">
              {content.services.items.map((service, index) => {
                const Icon = serviceIcons[index];
                return (
                  <article key={service.title}>
                    <div className="service-top"><Icon size={25} strokeWidth={1.5} aria-hidden="true" /></div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </article>
                );
              })}
            </div>
            <dl className="service-stack">
              <div><dt>{content.services.stackLabel}</dt><dd>{stack.join(" · ")}</dd></div>
              <div><dt>{content.services.aiLabel}</dt><dd>{content.services.aiTools.join(" · ")}</dd></div>
            </dl>
          </div>
        </section>

        <div className="partnership-section shell">
          <section id="sobre" aria-labelledby="about-title">
            <h2 id="about-title">{content.about.title}</h2>
            <p className="partnership-intro">{content.about.text}</p>
            <p className="partnership-intro">{content.about.languageSupport}</p>
          </section>
          <section id="parcerias" aria-labelledby="process-title">
            <h2 id="process-title">{content.process.title}</h2>
            <ol className="process-list">
              {content.process.items.map((step, index) => (
                <li key={step.title}>
                  <span aria-hidden="true">{index + 1}</span>
                  <div><h3>{step.title}</h3><p>{step.text}</p></div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="proof-section shell" aria-labelledby="proof-title">
          <div className="section-heading"><h2 id="proof-title">{content.proof.title}</h2></div>
          <div className="proof-sources">
            <div>
              <h3>{content.proof.recommendationSummary}</h3>
              <ul className="recommendations">
                {portfolioProof.recommendations.map((item) => (
                  <li key={item.name}><strong>{item.name}</strong><p>{item.summary[locale]}</p></li>
                ))}
              </ul>
              <a className="text-link" href={portfolioProof.linkedInUrl}>
                {content.proof.linkedinProfile} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div>
              <h3>{content.proof.workana}</h3>
              <ul className="recommendations workana-reviews">
                {portfolioProof.workanaReviews.map((review) => (
                  <li key={review.name}>
                    <strong>{review.name}</strong>
                    <p><Star size={15} fill="currentColor" aria-hidden="true" /> {review.rating}/5 {content.proof.stars}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Contact locale={locale} showForm />
      </main>
      <Footer locale={locale} />
    </>
  );
}
