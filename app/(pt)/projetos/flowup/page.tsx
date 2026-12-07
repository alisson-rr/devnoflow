import type { Metadata } from "next";
import ProjetoLayout from "@/components/ProjetoLayout";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pt", { project: "flowup" }, {
  title: "FlowUp — Formulários e fluxos de atendimento",
  description:
    "Interfaces de edição de formulários por etapas e configuração de gatilhos e ações de atendimento no FlowUp.",
});

export default function FlowupPage() {
  return (
    <ProjetoLayout
      projectSlug="flowup"
      title="FlowUp"
      subtitle="Formulários por etapas e configuração de fluxos de atendimento"
      image={{
        src: "/assets/covers/flowup.svg",
        alt: "Composição do FlowUp com editor de formulários e workflow, usando dados fictícios",
        artwork: true,
        presentation: true,
      }}
      intro={[
        "O FlowUp aproxima a criação de formulários das regras de acompanhamento de um contato, com áreas próprias para conteúdo e workflow.",
        "Meu foco neste recorte foi organizar a edição das etapas e a configuração das ações previstas para cada resposta.",
      ]}
      problema={{
        text: "A configuração de um formulário envolve decisões sobre:",
        items: [
          "Sequência de perguntas e tipos de resposta",
          "Campos obrigatórios e conteúdo de apoio",
          "Condições que iniciam o acompanhamento",
          "Ações associadas às respostas recebidas",
        ],
      }}
      construido={{
        text: "As interfaces reúnem:",
        items: [
          "Editor visual com organização das perguntas por etapas",
          "Configurações de tipo de resposta, obrigatoriedade e mídia",
          "Alternância entre visualizações de desktop e celular no editor",
          "Configuração de gatilhos e ações de workflow",
          "Opções de ações para WhatsApp, tags, etapas do funil e webhooks",
        ],
      }}
      decisoes={[
        "Separação entre a edição do conteúdo e a configuração do workflow",
        "Prévia do formulário ao lado das configurações da etapa",
        "Organização das ações conforme o gatilho selecionado",
      ]}
      resultado={[
        "O projeto reúne interfaces para estruturar perguntas e configurar o acompanhamento de contatos a partir das respostas.",
      ]}
    />
  );
}
