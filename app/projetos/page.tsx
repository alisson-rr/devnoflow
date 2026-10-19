import type { Metadata } from "next";
import ProjetosPageContent from "@/components/ProjetosPage";

export const metadata: Metadata = {
  title: "Todos os projetos",
  description:
    "Uma seleção do meu trabalho com aplicações web, sistemas de gestão, integrações e automações.",
};

export default function ProjetosPage() {
  return <ProjetosPageContent />;
}
