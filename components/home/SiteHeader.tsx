import { contactUrl } from "@/lib/site";
import "./styles/Abertura.css";

export default function SiteHeader({ blog = false }: { blog?: boolean }) {
  const home = blog ? "/" : "";
  return (
    <header className="df-top">
      {blog ? (
        <a className="df-sign" href="/">
          Dev no Flow
        </a>
      ) : (
        <div className="df-sign">Dev no Flow</div>
      )}
      <nav className="df-menu" aria-label="Navegação principal">
        <a href={home + "#dnf-servicos"}>Serviços</a>
        <a href={home + "#dnf-projetos"}>Projetos</a>
        <a href={home + "#dnf-metodo"}>Método</a>
        <a href={home + "#dnf-sobre"}>Sobre</a>
        <a href={blog ? "/blog" : "#dnf-conteudos"} aria-current={blog ? "page" : undefined}>
          Blog
        </a>
      </nav>
      <a
        className="df-pill df-main"
        href={contactUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Vamos conversar no WhatsApp"
      >
        Vamos conversar{" "}
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
          <path d="M2 10H17M11 4L17 10L11 16" stroke="currentColor" strokeWidth="1.65" />
        </svg>
      </a>
    </header>
  );
}
