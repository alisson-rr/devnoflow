import { contactUrl } from "@/lib/site";
import "./styles/Chamada.css";

export default function Chamada() {
  return (
    <section id="dnf-chamada" lang="pt-BR" aria-labelledby="cx-title">
      <div id="contato" className="cx-scene">
        <canvas aria-hidden="true"></canvas>
        <div className="cx-copy">
          <div className="cx-kicker">O próximo passo</div>
          <h2 id="cx-title">
            <span className="cx-echo">
              Se as vendas <br className="cx-small-break" />
              dobrarem amanhã,
            </span>{" "}
            <span>que a sua única dúvida</span>{" "}
            <span>
              seja onde comemorar<b>.</b>
            </span>
          </h2>
          <p className="cx-caption">
            Me conta o que está impedindo sua empresa de ir mais longe.{" "}
            <span>Vamos descobrir juntos como a tecnologia pode mudar esse cenário.</span>
          </p>
          <div className="cx-action">
            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cx-cta"
              aria-describedby="cx-note"
            >
              Vamos conversar no WhatsApp{" "}
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </a>
            <p id="cx-note" className="cx-note">
              Você fala diretamente comigo, sem compromisso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
