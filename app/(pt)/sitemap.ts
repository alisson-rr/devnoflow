import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { locales } from "@/lib/portfolio-copy";
import { projectCaseSlugs } from "@/lib/project-cases";
import { sitePath, siteUrl, type SitePage } from "@/lib/site";

const localizedPages: SitePage[] = [
  "home",
  "projects",
  ...projectCaseSlugs.map((project) => ({ project })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localizedPages.flatMap((page) => locales.map((locale) => ({ url: siteUrl + sitePath(locale, page) }))),
    { url: `${siteUrl}/blog` },
    ...getPosts().map((post) => ({ url: `${siteUrl}/blog/${post.slug}`, lastModified: post.updated ?? post.date })),
  ];
}
