import { localeInfo } from "@/lib/portfolio-copy";
import type { InternationalParams } from "../layout";

export type ProjectIndexParams = InternationalParams & { projectIndex: string };

export const dynamicParams = false;

export function generateStaticParams({ params: { locale } }: { params: InternationalParams }) {
  const info = localeInfo[locale];
  return [{ projectIndex: info.projects.slice(info.base.length + 1) }];
}

export default function ProjectIndexLayout({ children }: { children: React.ReactNode }) {
  return children;
}
