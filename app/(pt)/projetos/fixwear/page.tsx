import FixwearCase from "@/components/FixwearCase";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("pt", { project: "fixwear" }, {
  title: "FixWear — Pedidos e gestão de serviços de costura",
  description: "Plataforma que conecta clientes e profissionais da costura, com montagem de pedidos, acompanhamento do serviço, agenda e visão financeira.",
});

export default function Page() {
  return <FixwearCase />;
}
