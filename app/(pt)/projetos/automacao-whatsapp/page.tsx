import type { Metadata } from "next";
import ProjetoLayout from "@/components/ProjetoLayout";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pt", { project: "automacao-whatsapp" }, {
  title: "Automação de Atendimento via WhatsApp",
  description:
    "Automação de atendimento via WhatsApp, com qualificação, encaminhamento para atendimento humano, agendamento e follow-up.",
});

export default function AutomacaoWhatsAppPage() {
  return (
    <ProjetoLayout
      projectSlug="automacao-whatsapp"
      title="Automação de atendimento e agendamento via WhatsApp"
      subtitle="Qualificação, encaminhamento e acompanhamento de conversas"
      intro={[
        "Este projeto organiza as etapas de atendimento pelo WhatsApp, do primeiro contato ao agendamento e às mensagens de acompanhamento.",
        "Meu foco foi definir o que pode seguir por automação, quais informações precisam ser registradas e quando encaminhar a conversa para uma pessoa.",
      ]}
      problema={{
        text: "O fluxo considera situações recorrentes no atendimento:",
        items: [
          "Contatos que não concluem a conversa inicial",
          "Perguntas de qualificação antes do agendamento",
          "Encaminhamento para atendimento humano",
          "Registro das informações da conversa",
          "Confirmação e acompanhamento após o atendimento",
        ],
      }}
      construido={{
        text: "Automação e estrutura de atendimento com:",
        items: [
          "Qualificação automática para registrar a necessidade e o momento do contato",
          "Roteamento do atendimento (quando segue automático e quando vira humano)",
          "Mensagens de condução para agendamento, confirmação e follow-up",
          "Organização das informações coletadas no atendimento",
          "Integração com agenda, CRM e banco de dados conforme o escopo do fluxo",
        ],
      }}
      decisoes={[
        "Usar mensagens diretas e adequadas ao contexto da conversa",
        "Definir as etapas e as condições de continuidade do fluxo",
        "Explicitar os pontos de encaminhamento para atendimento humano",
        "Separar mensagens automáticas das decisões que exigem uma pessoa",
      ]}
      resultado={[
        "A entrega organiza qualificação, encaminhamento, agendamento e acompanhamento em um fluxo de atendimento.",
        "O caso apresenta minha atuação na definição do processo e na conexão entre conversas e sistemas de apoio.",
      ]}
    />
  );
}
