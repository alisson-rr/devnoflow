import { contactUrl } from "@/lib/site";
import SiteHeader from "./SiteHeader";

export default function Abertura() {
  return (
    <div id="dnf-opening" lang="pt-BR" aria-label="Dev no Flow · abertura">
      <div id="inicio" className="df-scene">
        <canvas aria-hidden="true"></canvas>
        <SiteHeader />
        <div className="df-pitch">
          <div className="df-intro">Desenvolvimento sob medida</div>
          <h1>
            Se as vendas dobrassem amanhã,{" "}
            <span className="df-tone">você comemoraria ou se preocuparia?</span>
          </h1>
          <p>
            Crescer é o objetivo. Dar conta desse crescimento é o desafio. Eu desenvolvo sistemas,
            aplicativos e automações para sua empresa ir mais longe sem que tudo precise passar por você.
          </p>
          <div className="df-actions">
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
            <a className="df-pill df-ghost" href="#dnf-possibilidades">
              Explore as possibilidades
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
