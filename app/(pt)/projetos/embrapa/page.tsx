import type { Metadata } from "next";
import ProjetoLayout from "@/components/ProjetoLayout";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pt", { project: "embrapa" }, {
  title: "Embrapa — Formulários e indicadores",
  description:
    "Coleta estruturada de informações e visualização de indicadores socioambientais.",
});

export default function EmbrapaPage() {
  return (
    <ProjetoLayout
      projectSlug="embrapa"
      title="Embrapa"
      subtitle="Formulários em etapas e indicadores socioambientais"
      image={{
        src: "/assets/covers/embrapa.svg",
        alt: "Composição do formulário socioambiental com dados fictícios",
        artwork: true,
        presentation: true,
      }}
      intro={[
        "Minha experiência neste projeto envolve uma aplicação para coleta estruturada de informações e apresentação de indicadores socioambientais.",
        "O recorte visual mostra o formulário de coleta preenchido com dados fictícios, preservando as informações de quem responde.",
      ]}
      problema={{
        text: "O contexto reúne informações de diferentes dimensões em um mesmo questionário:",
        items: [
          "Identificação e características da propriedade",
          "Informações ambientais, sociais e econômicas",
          "Organização do preenchimento em etapas",
        ],
      }}
      construido={{
        text: "O projeto reúne duas frentes de interface:",
        items: [
          "Formulário com etapas de preenchimento",
          "Campos organizados por contexto",
          "Painéis para visualização dos indicadores coletados",
        ],
      }}
      decisoes={[
        "Organizar questionários extensos em etapas identificáveis",
        "Manter uma hierarquia clara entre campos e seções",
        "Conectar o contexto da coleta à leitura posterior dos dados",
      ]}
      resultado={[
        "O projeto aproxima a coleta de informações e sua visualização em uma aplicação web, reunindo formulários e painéis no mesmo contexto de dados.",
      ]}
    />
  );
}
