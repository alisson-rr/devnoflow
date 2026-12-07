import type { Metadata } from "next";
import ProjetoLayout from "@/components/ProjetoLayout";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pt", { project: "agenda-magnetica" }, {
  title: "Agenda Magnética",
  description:
    "Plataforma de gestão para clínicas, com agendamentos, clientes, profissionais, serviços e controle financeiro.",
});

export default function AgendaMagneticaPage() {
  return (
    <ProjetoLayout
      projectSlug="agenda-magnetica"
      title="Agenda Magnética"
      subtitle="Plataforma de gestão e automação para clínicas"
      image={{
        src: "/assets/covers/agenda-magnetica.svg",
        alt: "Composição da Agenda Magnética com agenda semanal e painel de gestão",
        artwork: true,
        presentation: true,
      }}
      intro={[
        "A Agenda Magnética é uma plataforma criada para organizar a rotina operacional de clínicas que dependem de agenda, atendimento recorrente e controle financeiro.",
        "Meu foco neste projeto foi conectar a agenda aos cadastros e ao financeiro, considerando as tarefas de quem acompanha o atendimento todos os dias.",
      ]}
      problema={{
        text: "O projeto aborda a organização de rotinas como:",
        items: [
          "Agendas de diferentes profissionais",
          "Registro de entradas e pendências financeiras",
          "Acompanhamento dos atendimentos",
          "Consulta de informações pela recepção",
        ],
        closing:
          "Essas rotinas precisam compartilhar as informações de clientes, serviços e horários.",
      }}
      construido={{
        text: "Sistema web com:",
        items: [
          "Gestão de clientes, profissionais e serviços",
          "Agenda visual por dia, semana e horário",
          "Controle financeiro com entradas e pendências",
          "Dashboards operacionais para acompanhamento diário",
          "Cadastros e informações operacionais reunidos na plataforma",
        ],
      }}
      decisoes={[
        "Foco em fluxo simples para quem opera o sistema todos os dias",
        "Acesso às informações usadas na rotina de atendimento",
        "Organização da lógica de negócio antes do visual",
        "Conexão entre agenda, cadastros e controle financeiro",
      ]}
      resultado={[
        "A entrega reúne agenda, cadastros, financeiro e painéis operacionais em uma plataforma web.",
        "O caso apresenta meu trabalho com fluxos de atendimento e organização de regras de negócio para clínicas.",
      ]}
    />
  );
}
