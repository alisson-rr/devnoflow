import { projects, services } from "./content";
import { contactUrl, linkedInUrl, emailAddress } from "@/lib/site";
import "./styles/Rodape.css";

export default function Rodape() {
  return (
    <footer id="dnf-rodape" lang="pt-BR" aria-label="Rodapé do Dev no Flow">
      <div className="ft-wrap">
        <div className="ft-head">
          <div className="ft-intro">
            <h2>Dev no Flow</h2>
            <p>Tecnologia para sua empresa crescer sem que tudo precise passar por você.</p>
            <small>
              Desenvolvimento sob medida por <span>Alisson Rosa.</span>
            </small>
          </div>
          <figure className="ft-end">
            <canvas aria-hidden="true"></canvas>
            <figcaption>
              Feito com código, café e muito <em>flow.</em>
            </figcaption>
          </figure>
        </div>
        <nav className="ft-grid" aria-label="Navegação do rodapé">
          <div className="ft-col ft-services">
            <h3>Serviços</h3>
            {services.map(({ title }, i) => (
              <button
                key={title}
                type="button"
                className="ft-svc"
                data-service={i}
                aria-haspopup="dialog"
              >
                {title}
              </button>
            ))}
          </div>
          <div className="ft-col ft-goals">
            <h3>
              Eu quero<b>...</b>
            </h3>
            {projects.map(({ name, wish }, i) => (
              <button
                key={name}
                type="button"
                className="ft-goal"
                data-project={i}
                aria-haspopup="dialog"
                aria-label={wish + " · " + name}
              >
                <svg aria-hidden="true" viewBox="0 0 22 22">
                  <path d="M2 11h17m-6-6 6 6-6 6" />
                </svg>
                {wish}
              </button>
            ))}
          </div>
          <div className="ft-col">
            <h3>Dev no Flow</h3>
            <button type="button" data-page="projects">
              Projetos
            </button>
            <button type="button" data-page="method">
              Método Flow
            </button>
            <button type="button" data-page="about">
              Sobre mim
            </button>
            <a href="/blog" target="_blank" rel="noopener noreferrer">
              Blog
            </a>
            <button type="button" data-page="faq">
              Perguntas frequentes
            </button>
          </div>
          <div className="ft-col ft-contact">
            <h3>Contato</h3>
            <a href={contactUrl} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 17.3A9.7 9.7 0 1 1 7.4 21L2 22.1Z" />
                <path
                  stroke="none"
                  fill="currentColor"
                  d="M8.1 6.7c.25-.18 1.04-.19 1.2-.14.2.04.36.13.48.42l1 2.33c.12.3.06.49-.1.72l-.82 1.02c-.1.12-.04.26.04.4.98 1.64 2.03 2.42 3.4 3.05.26.1.45.15.6-.02l1-1.22c.22-.27.43-.25.72-.14l2.17 1.04c.3.14.38.29.36.57 0 .35-.11 1.33-.77 1.88-.84.68-1.74.98-2.99.63-3.31-.92-5.6-3.11-7.03-5.66-1.02-1.85-.9-3.72.74-4.88Z"
                />
              </svg>
              WhatsApp
            </a>
            <a
              href={"mailto:" + emailAddress}
              className="ft-mail"
              aria-label={"E-mail de Alisson Rosa, " + emailAddress}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="m3 6 7.8 6a2 2 0 0 0 2.4 0L21 6" />
              </svg>
              <span>{emailAddress}</span>
              <span className="ft-label">E-mail</span>
            </a>
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <rect x="2.3" y="2.3" width="19.4" height="19.4" rx="3.3" />
                <path
                  strokeWidth="2.1"
                  d="M7.3 10.7V17m0-9.9v.1m4.1 3.5V17m.1-3.5c0-4.3 5.4-4.4 5.4-.6V17"
                />
              </svg>
              LinkedIn
            </a>
          </div>
        </nav>
        <div className="ft-last">
          <span className="ft-copy">
            © 2026 Dev no Flow <i>·</i> Alisson Rosa
          </span>
          <button className="ft-motion-toggle" type="button" role="switch" aria-checked="false">
            Reduzir movimento
          </button>
          <span className="ft-policy">Política de privacidade</span>
          <button type="button" className="ft-top">
            Voltar ao topo{" "}
            <span>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M12 21V3M5 10l7-7 7 7" />
              </svg>
            </span>
          </button>
        </div>
      </div>
      <dialog aria-labelledby="ft-detail-title">
        <button type="button" className="ft-close" aria-label="Fechar">
          <svg aria-hidden="true" viewBox="0 0 22 22">
            <path d="m4 4 14 14M18 4 4 18" />
          </svg>
        </button>
        <div className="ft-tag"></div>
        <h3 id="ft-detail-title"></h3>
        <div className="ft-info" aria-live="polite"></div>
      </dialog>
    </footer>
  );
}
