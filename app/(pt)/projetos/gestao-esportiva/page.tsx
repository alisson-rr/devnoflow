import type { Metadata } from "next";
import ProjetoLayout from "@/components/ProjetoLayout";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pt", { project: "gestao-esportiva" }, {
  title: "Gestão Esportiva para Federações",
  description:
    "Plataforma de gestão esportiva para federações. Sistema operacional com controle de entidades, atletas, provas, rankings e eventos oficiais.",
});

export default function GestaoEsportivaPage() {
  return (
    <ProjetoLayout
      projectSlug="gestao-esportiva"
      title="Plataforma de gestão esportiva"
      subtitle="Sistema operacional para federações e eventos oficiais"
      intro={[
        "Projeto desenvolvido para atender federações esportivas que precisam lidar com múltiplas entidades, atletas, provas e rankings dentro de uma estrutura institucional.",
        "Meu foco neste projeto foi organizar as relações entre esses cadastros, as regras das provas e as permissões de acesso.",
      ]}
      problema={{
        text: "O desafio envolve coordenar informações de diferentes partes da operação:",
        items: [
          "Cadastros de entidades e participantes",
          "Controle de provas e resultados",
          "Rotinas de eventos oficiais",
          "Consulta de informações por diferentes perfis",
        ],
      }}
      construido={{
        text: "Plataforma de gestão com:",
        items: [
          "Cadastro e gestão de federações, hípicas e entidades",
          "Controle de atletas e participantes",
          "Organização de provas e eventos",
          "Cálculo e visualização de rankings",
          "Múltiplos níveis de acesso conforme perfil do usuário",
        ],
      }}
      decisoes={[
        "Modelagem de dados focada em consistência e rastreabilidade",
        "Separação clara entre operação e visualização",
        "Flexibilidade para diferentes formatos de evento",
        "Foco em lógica de negócio antes de interface",
      ]}
      resultado={[
        "A plataforma reúne cadastros, provas, eventos e rankings, com acesso conforme o perfil do usuário.",
        "O caso apresenta meu trabalho com modelagem de dados e regras de negócio em uma operação esportiva institucional.",
      ]}
    />
  );
}
