import ProjetosPageContent from "@/components/ProjetosPage";
import { pageMetadata } from "@/lib/site";
import type { ProjectIndexParams } from "./layout";

export function generateMetadata({ params }: { params: ProjectIndexParams }) {
  return pageMetadata(params.locale, "projects");
}

export default function InternationalProjects({ params }: { params: ProjectIndexParams }) {
  return <ProjetosPageContent locale={params.locale} />;
}
