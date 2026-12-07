import ProjetosPageContent from "@/components/ProjetosPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("pt", "projects");

export default function ProjetosPage() {
  return <ProjetosPageContent />;
}
