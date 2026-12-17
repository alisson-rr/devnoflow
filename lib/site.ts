import type { Metadata } from "next";
import { copy, localeInfo, locales, type Locale } from "./portfolio-copy";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://devnoflow.vercel.app";
export const contactUrl = "https://wa.me/5551994408307";
export const emailAddress = "dev.alisson.rosa@gmail.com";
export const linkedInUrl = "https://www.linkedin.com/in/dev-alissonrosa/";

export type SitePage = "home" | "projects" | { project: string };

export function sitePath(locale: Locale, page: SitePage = "home") {
  const info = localeInfo[locale];
  if (page === "home") return info.base || "/";
  if (page === "projects") return info.projects;

  const slug = locale === "pt" && page.project === "riosvist" ? "vistorias-imobiliarias" : page.project;
  return `${info.projects}/${slug}`;
}

export function pageAlternates(locale: Locale, page: SitePage) {
  return {
    canonical: sitePath(locale, page),
    languages: {
      "pt-BR": sitePath("pt", page),
      en: sitePath("en", page),
      es: sitePath("es", page),
      "x-default": sitePath("pt", page),
    },
  };
}

export function pageMetadata(
  locale: Locale,
  page: SitePage,
  content = copy[locale].meta[page === "home" ? "home" : "projects"],
): Metadata {
  return {
    title: { absolute: `${content.title} | Alisson Rosa` },
    description: content.description,
    alternates: pageAlternates(locale, page),
    openGraph: {
      ...content,
      type: "website",
      url: sitePath(locale, page),
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((entry) => entry !== locale).map((entry) => localeInfo[entry].ogLocale),
      siteName: "Dev no Flow",
    },
  };
}
