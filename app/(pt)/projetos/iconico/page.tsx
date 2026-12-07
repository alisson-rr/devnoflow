import type { Metadata } from "next";
import ProjetoLayout from "@/components/ProjetoLayout";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pt", { project: "iconico" }, {
  title: "ICÔNICO! — Configuração de quadros personalizados",
  description:
    "Interface de personalização de quadros da ICÔNICO!, com prévia da moldura e opções de formato, cor, margem, tamanho e fixação.",
});

export default function IconicoPage() {
  return (
    <ProjetoLayout
      projectSlug="iconico"
      title="ICÔNICO!"
      subtitle="Configuração visual de quadros personalizados"
      image={{
        src: "/assets/covers/iconico.svg",
        alt: "Composição do editor ICÔNICO com uma arte abstrata de exemplo",
        artwork: true,
        presentation: true,
      }}
      intro={[
        "A ICÔNICO! apresenta uma experiência de personalização de quadros, com prévia da moldura e opções de composição.",
        "Meu foco neste recorte foi organizar as escolhas do produto ao lado da prévia visual.",
      ]}
      problema={{
        text: "A personalização reúne escolhas que precisam ser apresentadas em conjunto:",
        items: [
          "Formato do quadro",
          "Cor da moldura e margem interna",
          "Tamanho da composição",
          "Tipo de fixação",
        ],
      }}
      construido={{
        text: "A interface de configuração reúne:",
        items: [
          "Área central de prévia da moldura",
          "Opções de formato vertical, horizontal e quadrado",
          "Seleção de cor, margem interna, tamanho e fixação",
          "Navegação entre as etapas de arte, moldura e revisão",
        ],
      }}
      decisoes={[
        "Prévia visual ao lado das opções do produto",
        "Agrupamento das escolhas por característica da moldura",
        "Separação entre personalização da arte, moldura e revisão",
      ]}
      resultado={[
        "O projeto reúne um configurador visual para apresentar as opções de composição de um quadro personalizado.",
      ]}
    />
  );
}
