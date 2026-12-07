import type { Metadata } from "next";
import ProjetoLayout from "@/components/ProjetoLayout";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pt", { project: "riosvist" }, {
  title: "Vistorias Imobiliárias",
  description:
    "Plataforma de vistorias imobiliárias, com organização de ambientes, registro de itens e apoio à geração de laudos.",
});

export default function VistoriasImobiliariasPage() {
  return (
    <ProjetoLayout
      projectSlug="riosvist"
      title="RiosVist"
      image={{
        src: "/assets/covers/riosvist.svg",
        alt: "Composição do RiosVist com registro de divergências fictícias",
        artwork: true,
        presentation: true,
      }}
      subtitle="Organização, padronização e controle de laudos"
      intro={[
        "Sistema voltado ao registro de vistorias imobiliárias, com informações organizadas por ambiente e item vistoriado.",
        "Meu foco neste projeto foi estruturar os dados coletados em campo e sua utilização na preparação dos laudos.",
      ]}
      problema={{
        text: "O projeto considera as necessidades de registro da vistoria:",
        items: [
          "Identificação dos ambientes",
          "Descrição dos itens vistoriados",
          "Padronização das informações coletadas",
          "Organização dos registros para os laudos",
        ],
        closing:
          "A estrutura relaciona cada registro ao ambiente e ao item correspondente.",
      }}
      construido={{
        text: "Plataforma para:",
        items: [
          "Cadastro e organização de ambientes",
          "Controle de itens vistoriados",
          "Registro estruturado de informações",
          "Padronização dos dados coletados",
          "Apoio à geração de laudos a partir dos registros",
        ],
      }}
      decisoes={[
        "Foco em usabilidade durante a coleta em campo",
        "Estrutura rígida o suficiente para padronizar, flexível para adaptar",
        "Organização clara dos dados para uso posterior",
        "Conexão entre o registro da vistoria e a preparação dos laudos",
      ]}
      resultado={[
        "A entrega reúne ambientes, itens e informações da vistoria em registros estruturados para apoiar os laudos.",
        "O caso apresenta minha atuação na organização de dados e fluxos de trabalho para vistorias imobiliárias.",
      ]}
    />
  );
}
