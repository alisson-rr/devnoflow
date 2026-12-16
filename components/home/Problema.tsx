import "./styles/Problema.css";

export default function Problema() {
  return (
    <section id="dnf-problema" lang="pt-BR" aria-labelledby="dnf-problema-titulo">
      <div className="fp-stage">
        <div className="fp-intro">
          <div className="fp-label">O problema</div>
          <h2 id="dnf-problema-titulo">
            O trabalho que ninguém vê <span>também dobra.</span>
          </h2>
          <p>
            Mais clientes, mais pedidos, mais faturamento. Mas também mais planilhas, mais mensagens,
            mais conferências e mais coisas que dependem de você.
          </p>
        </div>
        <div className="fp-art">
          <canvas id="dfp-figura" aria-hidden="true"></canvas>
        </div>
        <div className="fp-grid" role="group" aria-label="O que se acumula quando a empresa cresce">
          <button className="fp-card" type="button" aria-pressed="false" aria-controls="dfp-figura">
            <span className="fp-top">
              <span className="fp-num">01</span>
              <svg className="fp-icon" viewBox="0 0 46 42" aria-hidden="true">
                <g className="fp-back">
                  <path d="M15 9V7a3 3 0 0 1 3-3h17l6 6v17a3 3 0 0 1-3 3h-3M34 4v7h7" />
                </g>
                <g className="fp-front">
                  <rect x="6" y="13" width="24" height="25" rx="3" />
                  <path className="fp-mark" d="M12 21h12M12 26h12M12 31h7" />
                </g>
              </svg>
            </span>
            <span className="fp-name">
              Tudo precisa ser <span className="fp-line">feito duas vezes</span>
            </span>
            <span className="fp-description">
              A informação chega pelo WhatsApp, vai para uma planilha e depois precisa ser digitada
              novamente no sistema.
            </span>
          </button>
          <button className="fp-card" type="button" aria-pressed="false" aria-controls="dfp-figura">
            <span className="fp-top">
              <span className="fp-num">02</span>
              <svg className="fp-icon" viewBox="0 0 46 42" aria-hidden="true">
                <g className="fp-front">
                  <path d="M22 31l-4 4A8.6 8.6 0 0 1 6 23l5-5M12 29l7-7" />
                </g>
                <g className="fp-back">
                  <path d="M24 11l4-4a8.6 8.6 0 0 1 12 12l-5 5M34 13l-7 7" />
                </g>
                <path className="fp-mark" d="M11 8l5 5m2-9v5M7 15h5m17 14 5 5m-7-1v5m6-11h5" />
              </svg>
            </span>
            <span className="fp-name">
              Cada sistema vive <span className="fp-line">no seu mundo</span>
            </span>
            <span className="fp-description">
              O comercial vende, o financeiro espera um aviso e o estoque descobre por último.
            </span>
          </button>
          <button className="fp-card" type="button" aria-pressed="false" aria-controls="dfp-figura">
            <span className="fp-top">
              <span className="fp-num">03</span>
              <svg className="fp-icon" viewBox="0 0 46 42" aria-hidden="true">
                <circle cx="19" cy="16" r="7" />
                <path d="M5 36v-2a8 8 0 0 1 8-8h12a8 8 0 0 1 8 8v2" />
                <g className="fp-notice fp-mark">
                  <path d="M31 5h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4l-5 4v-4" />
                </g>
              </svg>
            </span>
            <span className="fp-name">
              Tudo acaba <span className="fp-line">nas suas mãos</span>
            </span>
            <span className="fp-description">
              Sua equipe até consegue tocar a operação, mas basta você se afastar para as pendências
              começarem a se acumular.
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
