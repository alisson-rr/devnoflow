import Abertura from "@/components/home/Abertura";
import Problema from "@/components/home/Problema";
import Virada from "@/components/home/Virada";
import Servicos from "@/components/home/Servicos";
import Possibilidades from "@/components/home/Possibilidades";
import Metodo from "@/components/home/Metodo";
import Formatos from "@/components/home/Formatos";
import Projetos from "@/components/home/Projetos";
import Sobre from "@/components/home/Sobre";
import Conteudos from "@/components/home/Conteudos";
import FAQ from "@/components/home/FAQ";
import Chamada from "@/components/home/Chamada";
import Rodape from "@/components/home/Rodape";
import SectionNav from "@/components/home/SectionNav";
import HomeEffects from "@/components/home/HomeEffects";
import { pageMetadata } from "@/lib/site";
import "@/components/home/home.css";

export const metadata = pageMetadata("pt", "home");

export default function Home() {
  return (
    <div id="dnf-home">
      <main id="conteudo" tabIndex={-1}>
        <Abertura />
        <Problema />
        <Virada />
        <Servicos />
        <Possibilidades />
        <Metodo />
        <Formatos />
        <Projetos />
        <Sobre />
        <Conteudos />
        <FAQ />
        <Chamada />
      </main>
      <SectionNav />
      <Rodape />
      <HomeEffects />
    </div>
  );
}
