import type { Metadata } from "next";
import { copy, localeInfo } from "@/lib/portfolio-copy";
import { siteUrl } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Alisson Rosa | Full Stack, integrações e automações",
    template: "%s | Alisson Rosa",
  },
  description:
    "Desenvolvo aplicações Full Stack, integrações e automações. Conheça meu trabalho e minha atuação como parceiro técnico de agências.",
  openGraph: {
    title: "Alisson Rosa — Desenvolvimento Full Stack",
    description:
      "Produtos digitais, integrações e parceria técnica com agências.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={localeInfo.pt.lang}>
      <body>
        <a className="skip-link" href="#conteudo">
          {copy.pt.nav.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
