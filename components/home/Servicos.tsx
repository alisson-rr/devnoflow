import { services } from "./content";
import { contactUrl } from "@/lib/site";
import "./styles/Servicos.css";

export default function Servicos() {
  return (
    <section id="dnf-servicos" lang="pt-BR" aria-labelledby="ds-titulo">
      <div id="servicos" className="ds-section">
        <div className="ds-lead">
          <div className="ds-kicker">O que eu faço</div>
          <h2 id="ds-titulo">
            O que faria diferença <span>na sua empresa hoje?</span>
          </h2>
          <p>
            Às vezes, duas ferramentas que você já utiliza só precisam conversar. Em outros casos, é hora
            de construir algo inteiramente novo. Vamos encontrar o que faz sentido para o seu negócio.
          </p>
        </div>
        <div className="ds-figure">
          <canvas aria-hidden="true"></canvas>
        </div>
        <div className="ds-cards">
          <button className="ds-option" type="button" aria-haspopup="dialog">
            <span className="ds-top" aria-hidden="true">
              <span className="ds-pict">
                <svg viewBox="0 0 32 32">
                  <g className="ds-up">
                    <path className="ds-tint" d="m3.5 10 12.5-6 12.5 6L16 16Z" />
                  </g>
                  <path d="m3.5 16 12.5 6 12.5-6" />
                  <g className="ds-down">
                    <path d="m3.5 22 12.5 6 12.5-6" />
                  </g>
                </svg>
              </span>
              <svg className="ds-arrow" viewBox="0 0 20 20">
                <path d="M4 16 16 4M5 4h11v11" />
              </svg>
            </span>
            <span className="ds-name">Sistemas sob medida</span>
            <span className="ds-description">
              Um sistema que se adapta à maneira como sua empresa trabalha, inclusive às particularidades
              do seu negócio.
            </span>
            <span className="ds-tags">
              <span>ERP</span>
              <span>CRM</span>
              <span>Plataformas SaaS</span>
            </span>
          </button>
          <button className="ds-option" type="button" aria-haspopup="dialog">
            <span className="ds-top" aria-hidden="true">
              <span className="ds-pict">
                <svg viewBox="0 0 32 32">
                  <g className="ds-phone">
                    <rect x="8.3" y="3.2" width="15.4" height="25.6" rx="3.4" className="ds-tint" />
                    <path d="M14 6.8h4M14.1 25.3h3.8" />
                  </g>
                </svg>
              </span>
              <svg className="ds-arrow" viewBox="0 0 20 20">
                <path d="M4 16 16 4M5 4h11v11" />
              </svg>
            </span>
            <span className="ds-name">Aplicativos</span>
            <span className="ds-description">
              Coloque seus serviços na palma da mão dos seus clientes ou da sua equipe.
            </span>
            <span className="ds-tags">
              <span>Android</span>
              <span>iOS</span>
              <span>Aplicações web</span>
            </span>
          </button>
          <button className="ds-option" type="button" aria-haspopup="dialog">
            <span className="ds-top" aria-hidden="true">
              <span className="ds-pict">
                <svg viewBox="0 0 32 32">
                  <g className="ds-bolt">
                    <path className="ds-tint" d="M19.1 3 5.3 18.2h9.15L12.9 29l13.8-15.2h-9.15Z" />
                  </g>
                </svg>
              </span>
              <svg className="ds-arrow" viewBox="0 0 20 20">
                <path d="M4 16 16 4M5 4h11v11" />
              </svg>
            </span>
            <span className="ds-name">Automações</span>
            <span className="ds-description">
              Deixe as tarefas repetitivas com a tecnologia e dê à sua equipe mais tempo para pensar,
              atender e vender.
            </span>
            <span className="ds-tags">
              <span>WhatsApp</span>
              <span>Processos</span>
              <span>Atendimento</span>
            </span>
          </button>
          <button className="ds-option" type="button" aria-haspopup="dialog">
            <span className="ds-top" aria-hidden="true">
              <span className="ds-pict">
                <svg viewBox="0 0 32 32">
                  <g className="ds-link">
                    <rect className="ds-tint" x="4" y="4" width="15.5" height="15.5" rx="4" />
                    <rect x="12.5" y="12.5" width="15.5" height="15.5" rx="4" />
                  </g>
                </svg>
              </span>
              <svg className="ds-arrow" viewBox="0 0 20 20">
                <path d="M4 16 16 4M5 4h11v11" />
              </svg>
            </span>
            <span className="ds-name">Integrações</span>
            <span className="ds-description">
              Faça suas ferramentas trabalharem juntas, eliminando a necessidade de transportar
              informações manualmente.
            </span>
            <span className="ds-tags">
              <span>APIs</span>
              <span>Pagamentos</span>
              <span>Sistemas</span>
            </span>
          </button>
          <button className="ds-option" type="button" aria-haspopup="dialog">
            <span className="ds-top" aria-hidden="true">
              <span className="ds-pict">
                <svg viewBox="0 0 32 32">
                  <g className="ds-star">
                    <path
                      className="ds-tint"
                      d="M13.5 6.5C15 14 16 15 23.5 16.5 16 18 15 19 13.5 26.5 12 19 11 18 3.5 16.5 11 15 12 14 13.5 6.5Z"
                    />
                  </g>
                  <path d="M24 3v7.5M20.25 6.75h7.5M25 22v5m-2.5-2.5h5" />
                </svg>
              </span>
              <svg className="ds-arrow" viewBox="0 0 20 20">
                <path d="M4 16 16 4M5 4h11v11" />
              </svg>
            </span>
            <span className="ds-name">Inteligência artificial</span>
            <span className="ds-description">
              Crie novas formas de atender clientes, interpretar documentos e tomar decisões com o apoio
              da inteligência artificial.
            </span>
            <span className="ds-tags">
              <span>Agentes de IA</span>
              <span>Assistentes</span>
              <span>Análise</span>
            </span>
          </button>
          <button className="ds-option" type="button" aria-haspopup="dialog">
            <span className="ds-top" aria-hidden="true">
              <span className="ds-pict">
                <svg viewBox="0 0 32 32">
                  <path d="M4 4v21a2 2 0 0 0 2 2h22" />
                  <g className="ds-bars">
                    <rect x="9" y="15" width="3.4" height="7" rx=".8" className="ds-tint" />
                    <rect x="16" y="10" width="3.4" height="12" rx=".8" className="ds-tint" />
                    <rect x="23" y="4" width="3.4" height="18" rx=".8" className="ds-tint" />
                  </g>
                </svg>
              </span>
              <svg className="ds-arrow" viewBox="0 0 20 20">
                <path d="M4 16 16 4M5 4h11v11" />
              </svg>
            </span>
            <span className="ds-name">Dashboards e indicadores</span>
            <span className="ds-description">
              Descubra o que está acontecendo na sua empresa sem precisar abrir cinco planilhas
              diferentes.
            </span>
            <span className="ds-tags">
              <span>Relatórios</span>
              <span>Indicadores</span>
              <span>Gestão</span>
            </span>
          </button>
        </div>
        <div className="ds-talk">
          <span>Ainda não sabe qual dessas soluções faz sentido para você?</span>
          <a
            className="ds-whats"
            aria-label="Vamos descobrir juntos pelo WhatsApp"
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Vamos descobrir juntos{" "}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17m-6-6 6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
      <dialog
        className="ds-example"
        aria-labelledby="ds-example-title"
        aria-describedby="ds-example-copy"
      >
        <button className="ds-dismiss" type="button" aria-label="Fechar exemplo">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 4l12 12M4 16 16 4" />
          </svg>
        </button>
        <div className="ds-kicker">Exemplo · Pedido #1048</div>
        <h3 id="ds-example-title"></h3>
        <p id="ds-example-copy"></p>
        <a
          className="ds-whats"
          href={contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Vamos conversar no WhatsApp"
        >
          Vamos conversar{" "}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17m-6-6 6 6-6 6" />
          </svg>
        </a>
      </dialog>
    </section>
  );
}
