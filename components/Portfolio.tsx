import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { copy, localeInfo, locales, type Locale } from "@/lib/portfolio-copy";
import { contactUrl, emailAddress, linkedInUrl, sitePath, type SitePage } from "@/lib/site";
import ContactForm from "./ContactForm";

export function Header({
  locale = "pt",
  page = "home",
}: {
  locale?: Locale;
  page?: SitePage;
}) {
  const nav = copy[locale].nav;
  const home = sitePath(locale);

  return (
    <header className="site-header portfolio-header">
      <div className="shell nav-inner">
        <Link href={home} className="wordmark" aria-label={nav.home}>
          alisson<span>rosa</span><i aria-hidden="true" />
        </Link>
        <nav className="main-nav" aria-label={nav.main}>
          <Link href={home + "#servicos"}>{nav.services}</Link>
          <Link href={sitePath(locale, "projects")}>{nav.projects}</Link>
          <Link href={home + "#sobre"}>{nav.about}</Link>
          <Link href="/blog" hrefLang="pt-BR">{nav.blog}</Link>
          <Link href={home + "#contato"} className="nav-contact">{nav.contact}</Link>
        </nav>
        <nav className="language-nav" aria-label={nav.language}>
          {locales.map((entry) => (
            <Link
              key={entry}
              href={sitePath(entry, page)}
              hrefLang={localeInfo[entry].lang}
              lang={localeInfo[entry].lang}
              aria-label={localeInfo[entry].label}
              aria-current={locale === entry ? "true" : undefined}
            >
              {entry.toUpperCase()}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer({ locale = "pt" }: { locale?: Locale }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <span>© {new Date().getFullYear()} Alisson Rosa</span>
        <span>{copy[locale].footer.description}</span>
      </div>
    </footer>
  );
}

export function Contact({ locale = "pt", showForm = false }: { locale?: Locale; showForm?: boolean }) {
  const labels = copy[locale].contact;
  return (
    <section className="contact-section" id="contato" aria-labelledby="contact-title">
      <div className="shell contact-inner">
        <div>
          <h2 id="contact-title">{labels.title}</h2>
          <p>{labels.text}</p>
          <ul className="contact-links">
            <li><a href={contactUrl} className="text-link">{labels.whatsapp} <ArrowUpRight size={17} aria-hidden="true" /></a></li>
            <li><a href={"mailto:" + emailAddress}>{emailAddress}</a></li>
            <li><a href={linkedInUrl}>LinkedIn</a></li>
          </ul>
        </div>
        {showForm && <ContactForm labels={labels} email={emailAddress} />}
      </div>
    </section>
  );
}

export function PresentationNote({ locale = "pt" }: { locale?: Locale }) {
  return <p className="disclosure">{copy[locale].projects.imageNote}</p>;
}

export function Screen({
  src,
  alt,
  priority = false,
  locale = "pt",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  locale?: Locale;
}) {
  return (
    <div className="screen">
      <div className="screen-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{copy[locale].projects.screen}</span>
      </div>
      <div className="screen-image">
        <Image
          src={src}
          alt={alt}
          width={1280}
          height={720}
          sizes="(max-width: 760px) 92vw, 60vw"
          priority={priority}
        />
      </div>
    </div>
  );
}

export function Artwork({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="artwork">
      <Image
        src={src}
        alt={alt}
        width={1536}
        height={1024}
        sizes="(max-width: 760px) 92vw, 80vw"
        priority={priority}
      />
    </div>
  );
}

export function PhonePreview({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="phone-preview">
      <Image
        src={src}
        alt={alt}
        width={390}
        height={844}
        sizes="(max-width: 760px) 39vw, 230px"
        priority={priority}
      />
    </div>
  );
}
