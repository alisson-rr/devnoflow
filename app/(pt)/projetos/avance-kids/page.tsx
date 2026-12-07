import AvanceCase from "@/components/AvanceCase";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("pt", { project: "avance-kids" }, {
  title: "Avance Kids — Aplicativo e plataforma",
  description: "Aplicativo com triagem inteligente, checklist adaptativo em cinco áreas e plano de ensino por idade funcional, além de backoffice e site.",
});

export default function Page() {
  return <AvanceCase />;
}
