import PortfolioHome from "@/components/PortfolioHome";
import { pageMetadata } from "@/lib/site";
import type { InternationalParams } from "./layout";

export function generateMetadata({ params }: { params: InternationalParams }) {
  return pageMetadata(params.locale, "home");
}

export default function InternationalHome({ params }: { params: InternationalParams }) {
  return <PortfolioHome locale={params.locale} />;
}
