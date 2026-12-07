import type { Metadata } from "next";
import { copy, localeInfo } from "@/lib/portfolio-copy";
import { siteUrl } from "@/lib/site";
import "../../globals.css";

export type InternationalParams = { locale: "en" | "es" };

export const dynamicParams = false;

export function generateStaticParams(): InternationalParams[] {
  return [{ locale: "en" }, { locale: "es" }];
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Alisson Rosa", template: "%s | Alisson Rosa" },
};

export default function InternationalLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: InternationalParams;
}) {
  return (
    <html lang={localeInfo[locale].lang}>
      <body>
        <a className="skip-link" href="#conteudo">{copy[locale].nav.skip}</a>
        {children}
      </body>
    </html>
  );
}
