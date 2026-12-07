import type { ReactNode } from "react";
import { Footer, Header } from "@/components/Portfolio";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
