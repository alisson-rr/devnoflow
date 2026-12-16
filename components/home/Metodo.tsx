import "./styles/Metodo.css";

export default function Metodo() {
  return (
    <section id="dnf-metodo" lang="pt-BR" aria-labelledby="mf-title">
      <div id="metodo" className="mf-wrap">
        <div className="mf-intro">
          <div className="mf-kicker">Conheça o Método Flow</div>
          <h2 id="mf-title">
            Do “será que dá pra fazer?” <span>ao “já tá funcionando”.</span>
          </h2>
          <p>
            Você traz o conhecimento do seu negócio. Eu trago a experiência em tecnologia. Juntos,
            transformamos uma necessidade em algo que funciona de verdade.
          </p>
        </div>
        <div className="mf-art">
          <canvas aria-hidden="true"></canvas>
        </div>
        <div className="mf-process" role="group" aria-label="Etapas do Método Flow">
          <div className="mf-track" aria-hidden="true">
            <span className="mf-fill"></span>
          </div>
          <button type="button" className="mf-part mf-current" aria-pressed="false">
            <span className="mf-ring" aria-hidden="true">
              <svg viewBox="0 0 28 28">
                <g className="mf-glass">
                  <circle cx="12" cy="12" r="8.1" />
                  <path d="m18 18 6 6M8.3 12a3.8 3.8 0 0 1 3.8-3.8" />
                </g>
              </svg>
            </span>
            <span className="mf-copy">
              <span className="mf-label">
                <span className="mf-index">01</span>
                <span className="mf-name">Imersão</span>
              </span>
              <span className="mf-detail">
                Antes de escrever qualquer linha de código, quero entender como seu negócio funciona, o
                que está travando e onde existem oportunidades.
              </span>
            </span>
          </button>
          <button type="button" className="mf-part" aria-pressed="false">
            <span className="mf-ring" aria-hidden="true">
              <svg viewBox="0 0 28 28">
                <circle cx="14" cy="14" r="10.8" />
                <g className="mf-needle">
                  <path d="m20.5 7.5-4.1 8.9-8.9 4.1 4.1-8.9Z" />
                  <path d="m20.5 7.5-4.1 8.9-4.8-4.8Z" fill="currentColor" />
                </g>
              </svg>
            </span>
            <span className="mf-copy">
              <span className="mf-label">
                <span className="mf-index">02</span>
                <span className="mf-name">Direção</span>
              </span>
              <span className="mf-detail">
                Desenhamos a solução, definimos prioridades e combinamos o que será entregue, quanto vai
                custar e quando ficará pronto.
              </span>
            </span>
          </button>
          <button type="button" className="mf-part" aria-pressed="false">
            <span className="mf-ring" aria-hidden="true">
              <svg viewBox="0 0 28 28">
                <g className="mf-block">
                  <path d="m3 9 11-5.7L25 9l-11 5.7Z" />
                </g>
                <path d="m3 14.3 11 5.8 11-5.8M3 19.4 14 25l11-5.6" />
              </svg>
            </span>
            <span className="mf-copy">
              <span className="mf-label">
                <span className="mf-index">03</span>
                <span className="mf-name">Construção</span>
              </span>
              <span className="mf-detail">
                A ideia ganha forma. Você acompanha a evolução, experimenta as funcionalidades e
                participa das decisões ao longo do caminho.
              </span>
            </span>
          </button>
          <button type="button" className="mf-part" aria-pressed="false">
            <span className="mf-ring" aria-hidden="true">
              <svg viewBox="0 0 28 28">
                <g className="mf-growth">
                  <path d="m3.5 20.5 6.9-7 4.9 4.7L24 8M16.8 8H24v7.1" />
                </g>
              </svg>
            </span>
            <span className="mf-copy">
              <span className="mf-label">
                <span className="mf-index">04</span>
                <span className="mf-name">Evolução</span>
              </span>
              <span className="mf-detail">
                Colocamos a solução em funcionamento e identificamos os próximos passos para acompanhar o
                crescimento do seu negócio.
              </span>
            </span>
          </button>
        </div>
        <div className="mf-actions">
          <button type="button" className="mf-more" aria-haspopup="dialog">
            Conheça o método completo{" "}
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M2 10h15m-6-6 6 6-6 6" />
            </svg>
          </button>
        </div>
        {Array.from({ length: 8 }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            data-band={i}
            className="mf-band"
            style={{ top: i * 12.5 + "%" }}
          />
        ))}
      </div>
      <dialog className="mf-dialog" aria-labelledby="mf-detail-title">
        <button type="button" className="mf-close" aria-label="Fechar exemplo">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 4l12 12M4 16 16 4" />
          </svg>
        </button>
        <div className="mf-kicker">Método Flow na prática</div>
        <h3 id="mf-detail-title">Como o pedido #1048 chegou à equipe?</h3>
        <ol>
          <li>
            <span className="mf-index">01</span>
            <div>
              <b>Imersão</b>
              <p>
                O cliente aprova o orçamento no WhatsApp. A equipe só começa a trabalhar quando você
                repassa a mensagem.
              </p>
            </div>
          </li>
          <li>
            <span className="mf-index">02</span>
            <div>
              <b>Direção</b>
              <p>
                Decidimos começar por esse repasse. Combinamos quais dados a equipe precisa receber, o
                prazo e o investimento.
              </p>
            </div>
          </li>
          <li>
            <span className="mf-index">03</span>
            <div>
              <b>Construção</b>
              <p>
                Você testa a aprovação de um orçamento e confere se o pedido entra na fila certa, com os
                dados combinados.
              </p>
            </div>
          </li>
          <li>
            <span className="mf-index">04</span>
            <div>
              <b>Evolução</b>
              <p>
                Com o fluxo em uso, você acompanha o andamento pelo painel. A equipe pode apontar onde
                ainda perde tempo.
              </p>
            </div>
          </li>
        </ol>
      </dialog>
    </section>
  );
}
