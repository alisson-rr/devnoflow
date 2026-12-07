import PortfolioHome from "@/components/PortfolioHome";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("pt", "home");

export default function Home() {
  return <PortfolioHome />;
}
