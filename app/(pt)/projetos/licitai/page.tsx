import type { Metadata } from "next";
import ProjetoLayout from "@/components/ProjetoLayout";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pt", { project: "licitai" }, {
  title: "LicitAI — Interface de gestão",
  description:
    "Um recorte da interface administrativa da LicitAI, com painel e navegação para assinantes e pagamentos.",
});

export default function LicitaiPage() {
  return (
    <ProjetoLayout
      projectSlug="licitai"
      title="LicitAI"
      subtitle="Interface administrativa para assinantes e pagamentos"
      image={{
        src: "/assets/covers/licitai.svg",
        alt: "Composição do LicitAI com painel administrativo e assinantes fictícios",
        artwork: true,
        presentation: true,
      }}
      intro={[
        "Este recorte da LicitAI apresenta a área administrativa, com uma visão inicial de indicadores e acesso às rotinas de assinantes e pagamentos.",
        "Minha atuação neste recorte envolve a organização do painel e da navegação entre essas áreas.",
      ]}
      problema={{
        text: "A administração de um produto por assinatura reúne rotinas como:",
        items: [
          "Consulta de assinantes",
          "Acompanhamento de pagamentos",
          "Leitura de indicadores da operação",
        ],
      }}
      construido={{
        text: "A interface administrativa apresenta:",
        items: [
          "Painel inicial com cartões de recebimentos, clientes e assinantes",
          "Navegação para as áreas de assinantes e pagamentos",
          "Áreas de visualização para inscrições do mês e clientes",
          "Menu lateral com acesso às rotinas e ao suporte",
        ],
      }}
      decisoes={[
        "Separação entre visão geral e áreas de gestão",
        "Agrupamento dos indicadores no início do painel",
        "Navegação lateral para as rotinas administrativas",
      ]}
      resultado={[
        "O recorte reúne a estrutura do painel administrativo e os caminhos de acesso às áreas de assinantes e pagamentos.",
      ]}
    />
  );
}
