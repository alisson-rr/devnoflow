import "./styles/Possibilidades.css";

export default function Possibilidades() {
  return (
    <section id="dnf-possibilidades" lang="pt-BR" aria-labelledby="dp-titulo">
      <div className="dp-stage">
        <canvas aria-hidden="true"></canvas>
        <div className="dp-intro">
          <div className="dp-kicker">O que podemos construir</div>
          <h2 id="dp-titulo">
            E se aquela sua ideia <span>virasse realidade?</span>
          </h2>
          <p>
            De uma pequena automação a um negócio digital inteiro. Tem muita coisa que a tecnologia pode
            fazer por você.
          </p>
        </div>
        <div className="dp-cloud" role="group" aria-label="Possibilidades que combinam entre si">
          <svg className="dp-wire" aria-hidden="true">
            <path opacity="0"></path>
            <path opacity="0"></path>
            <circle cx="0" cy="0" r="2" opacity="0"></circle>
            <circle cx="0" cy="0" r="2" opacity="0"></circle>
          </svg>
          <div className="dp-row">
            <button
              className="dp-choice"
              data-key="market"
              data-pair="payments,portal"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 10v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V10M3 7l2-4h14l2 4M3 7h18v1a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V7ZM9 7V6l1-3m5 4V6l-1-3M9 21v-7h6v7" />
              </svg>
              <span className="dp-label">Marketplaces</span>
            </button>
            <button
              className="dp-choice"
              data-key="saas"
              data-pair="membership,metrics"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.2 18.5a4.7 4.7 0 0 1-.68-9.35A6.6 6.6 0 0 1 18.4 10.6a4 4 0 0 1-.4 7.9Z" />
              </svg>
              <span className="dp-label">Plataformas SaaS</span>
            </button>
            <button
              className="dp-choice"
              data-key="ia"
              data-pair="chat,agenda"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 4.5C11.2 10 12 11 17.5 12 12 13.2 11.2 14 10 19.5 9 14 8 13.2 2.5 12 8 11 9 10 10 4.5ZM19 2v5m-2.5-2.5h5M19 16v5m-2.5-2.5h5" />
              </svg>
              <span className="dp-label">Agentes de IA</span>
            </button>
          </div>
          <div className="dp-row">
            <button
              className="dp-choice"
              data-key="delivery"
              data-pair="stores,payments"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 7V5h12v12H9M2 17h2m10-9h4l4 5v4h-2.2m-5.8 0h1M1 10h7M2 13h4" />
                <circle cx="6.5" cy="17.5" r="2.3" />
                <circle cx="17.5" cy="17.5" r="2.3" />
              </svg>
              <span className="dp-label">Aplicativos de delivery</span>
            </button>
            <button
              className="dp-choice"
              data-key="agenda"
              data-pair="ia,chat"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M7.5 3v4m9-4v4M3 10h18m-12.5 5 2.5 2.5 4.5-4" />
              </svg>
              <span className="dp-label">Agendamentos inteligentes</span>
            </button>
            <button
              className="dp-choice"
              data-key="stores"
              data-pair="payments,loyalty"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 7h14l1.4 12a2 2 0 0 1-2 2H5.6a2 2 0 0 1-2-2ZM9 10V6a3 3 0 0 1 6 0v4" />
              </svg>
              <span className="dp-label">Lojas virtuais</span>
            </button>
            <button
              className="dp-choice"
              data-key="erp"
              data-pair="money,metrics"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="7" height="10" rx="1.5" />
                <rect x="14" y="3" width="7" height="5.5" rx="1.5" />
                <rect x="14" y="12.5" width="7" height="8.5" rx="1.5" />
                <rect x="3" y="17" width="7" height="4" rx="1.5" />
              </svg>
              <span className="dp-label">Sistemas de gestão</span>
            </button>
          </div>
          <div className="dp-row">
            <button
              className="dp-choice"
              data-key="chat"
              data-pair="ia,agenda"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9l-5.8 3V7A3 3 0 0 1 6 4Z" />
                <path strokeWidth="2.5" d="M8 11h.02M12 11h.02M16 11h.02" />
              </svg>
              <span className="dp-label">Atendimento automatizado</span>
            </button>
            <button
              className="dp-choice"
              data-key="portal"
              data-pair="erp,chat"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="4.5" width="20" height="15" rx="2.5" />
                <circle cx="8.5" cy="10.5" r="2.1" />
                <path d="M5.5 16c.3-3 5.7-3 6 0M15 10h4m-4 4h3" />
              </svg>
              <span className="dp-label">Portais de clientes</span>
            </button>
            <button
              className="dp-choice"
              data-key="field"
              data-pair="erp,metrics"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 10c0 5.3-8 12-8 12S4 15.3 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.8" />
              </svg>
              <span className="dp-label">Aplicativos para equipes externas</span>
            </button>
            <button
              className="dp-choice"
              data-key="money"
              data-pair="metrics,payments"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 11V8a1 1 0 0 0-1-1H5a2 2 0 0 1 0-4h12v4M3 5v13a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-3M21.5 11H17a2.5 2.5 0 0 0 0 5h4.5Z" />
              </svg>
              <span className="dp-label">Gestão financeira</span>
            </button>
          </div>
          <div className="dp-row">
            <button
              className="dp-choice"
              data-key="courses"
              data-pair="membership,payments"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M1.5 9 12 4l10.5 5L12 14ZM6 11.2v5.2q6 5.1 12 0v-5.2M22 10v6" />
              </svg>
              <span className="dp-label">Plataformas de cursos</span>
            </button>
            <button
              className="dp-choice"
              data-key="membership"
              data-pair="courses,payments"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m2.5 6 5 4 4.5-7 4.5 7 5-4-2.5 11H5ZM6 21h12" />
              </svg>
              <span className="dp-label">Clubes de assinatura</span>
            </button>
            <button
              className="dp-choice"
              data-key="loyalty"
              data-pair="stores,membership"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2.5" y="8.5" width="19" height="4.2" rx="1" />
                <path d="M4.2 12.7V21h15.6v-8.3M12 8.5V21M12 8.5c-.6-6-5.5-7.5-6.4-4-1 3.7 3 4 6.4 4 3.4 0 7.4-.3 6.4-4-.9-3.5-5.8-2-6.4 4Z" />
              </svg>
              <span className="dp-label">Programas de fidelidade</span>
            </button>
            <button
              className="dp-choice"
              data-key="metrics"
              data-pair="erp,money"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 3v16a2 2 0 0 0 2 2h16M8 16v-4m5 4V8m5 8V4" />
              </svg>
              <span className="dp-label">Painéis de indicadores</span>
            </button>
          </div>
          <div className="dp-row">
            <button
              className="dp-choice"
              data-key="bookings"
              data-pair="payments,agenda"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 5h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6V6a1 1 0 0 1 1-1Zm11 0v2m0 4v2m0 4v2" />
              </svg>
              <span className="dp-label">Sistemas de reservas</span>
            </button>
            <button
              className="dp-choice"
              data-key="payments"
              data-pair="stores,money"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="4.5" width="20" height="15" rx="2.7" />
                <path d="M2 9.5h20M6 15h4" />
              </svg>
              <span className="dp-label">Pagamentos integrados</span>
            </button>
            <button
              className="dp-choice"
              data-key="community"
              data-pair="membership,courses"
              type="button"
              aria-pressed="false"
            >
              <svg className="dp-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="9" cy="8" r="3.7" />
                <path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M16 4.5a3.7 3.7 0 0 1 0 7.2M18 14.3a5 5 0 0 1 4 4.9v.8" />
              </svg>
              <span className="dp-label">Redes sociais de nicho</span>
            </button>
          </div>
        </div>
        <div className="dp-live" role="status" aria-live="polite"></div>
      </div>
    </section>
  );
}
