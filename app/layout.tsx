import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
