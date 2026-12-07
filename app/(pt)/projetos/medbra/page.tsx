import type { Metadata } from "next";
import ProjetoLayout from "@/components/ProjetoLayout";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pt", { project: "medbra" }, {
  title: "Medbrá - Aplicativo do paciente",
  description:
    "Apresentação do aplicativo do paciente da Medbrá, com cadastro, acesso, planos, consultas agendadas e perfil.",
});

export default function MedbraPage() {
  return (
    <ProjetoLayout
      projectSlug="medbra"
      title="Medbrá"
      subtitle="Aplicativo do paciente para acesso à telemedicina"
      intro={[
        "O aplicativo do paciente da Medbrá reúne os caminhos de entrada e de gestão da conta.",
      ]}
      problema={{
        text: "Caminhos do paciente no aplicativo:",
        items: [
          "Cadastro e acesso à conta",
          "Seleção de plano e consultas agendadas",
        ],
      }}
      construido={{
        text: "Telas do aplicativo:",
        items: [
          "Boas-vindas, cadastro e login",
          "Perfil e histórico de pagamentos",
        ],
      }}
      decisoes={[
        "Organização dos caminhos de acesso e das opções da conta",
        "Navegação entre consultas, perfil e histórico de pagamentos",
      ]}
      resultado={[
        "O projeto reúne o acesso do paciente, a escolha de plano e as opções de acompanhamento de consultas e da própria conta.",
      ]}
    />
  );
}
