import type { Metadata } from "next";
import ProjetoLayout from "@/components/ProjetoLayout";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pt", { project: "artbe" }, {
  title: "Artbe — Comércio digital",
  description:
    "Uma experiência de vitrine e catálogo para produtos artesanais.",
});

export default function ArtbePage() {
  return (
    <ProjetoLayout
      projectSlug="artbe"
      title="Artbe"
      subtitle="Uma vitrine digital para produtos artesanais"
      image={{
        src: "/assets/portfolio/artbe.webp",
        alt: "Vitrine da Artbe com navegação por categorias e produtos artesanais em destaque",
      }}
      intro={[
        "Na Artbe, meu trabalho está ligado à experiência de comércio digital e à apresentação dos produtos.",
        "O recorte mostra a vitrine real do projeto, com navegação por categorias e destaques para explorar o catálogo.",
      ]}
      problema={{
        text: "Uma loja precisa organizar a oferta e dar contexto ao que está sendo vendido:",
        items: [
          "Apresentação da marca e de sua proposta",
          "Navegação entre categorias",
          "Destaque para produtos e coleções",
        ],
      }}
      construido={{
        text: "A interface apresentada reúne:",
        items: [
          "Página de entrada da loja",
          "Categorias de produtos artesanais",
          "Área de descoberta do catálogo",
        ],
      }}
      decisoes={[
        "Valorizar as imagens dos produtos",
        "Deixar as categorias visíveis na navegação",
        "Manter uma hierarquia simples entre apresentação e catálogo",
      ]}
      resultado={[
        "A vitrine reúne marca, categorias e produtos em uma experiência de navegação de compra, com destaque para a apresentação visual do catálogo.",
      ]}
    />
  );
}
