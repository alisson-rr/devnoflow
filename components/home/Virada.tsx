import "./styles/Virada.css";

export default function Virada() {
  return (
    <section id="dnf-virada" lang="pt-BR" aria-labelledby="dv-titulo">
      <div className="dv-wrap">
        <canvas className="dv-atmos" aria-hidden="true"></canvas>
        <div className="dv-tag">A virada</div>
        <h2 id="dv-titulo">
          Você pode estar por dentro <span>sem estar no meio de tudo.</span>
        </h2>
        <div className="dv-columns">
          <div className="dv-text">
            <p className="dv-lead">
              Imagine sua empresa funcionando com processos conectados, informações chegando a quem
              precisa e tarefas acontecendo automaticamente. Você acompanha o que importa e ganha tempo
              para decidir o que vem pela frente.
            </p>
            <div className="dv-items" role="group" aria-label="Etapas do pedido">
              <button className="dv-step" type="button" aria-controls="dv-pedido" aria-pressed="true">
                <span className="dv-no">01</span>
                <span>
                  <span className="dv-name">Conectar</span>
                  <span className="dv-detail">
                    Suas ferramentas compartilham informações e todos trabalham com os mesmos dados.
                  </span>
                </span>
              </button>
              <button className="dv-step" type="button" aria-controls="dv-fila" aria-pressed="false">
                <span className="dv-no">02</span>
                <span>
                  <span className="dv-name">Automatizar</span>
                  <span className="dv-detail">
                    As tarefas repetitivas acontecem automaticamente, liberando sua equipe para
                    atividades mais importantes.
                  </span>
                </span>
              </button>
              <button className="dv-step" type="button" aria-controls="dv-gestao" aria-pressed="false">
                <span className="dv-no">03</span>
                <span>
                  <span className="dv-name">Assumir o controle</span>
                  <span className="dv-detail">
                    Você acompanha a operação, identifica pendências e sabe exatamente onde precisa agir.
                  </span>
                </span>
              </button>
            </div>
          </div>
          <div
            className="dv-visual"
            role="group"
            aria-label="Exemplo ilustrativo de um orçamento aprovado pelo cliente que vira pedido na fila da equipe e aparece no painel de gestão"
          >
            <div className="dv-surface">
              <svg className="dv-wires" viewBox="0 0 440 537" aria-hidden="true">
                <path className="dv-guide" d="M255 82H343Q374 82 374 113V211" />
                <path className="dv-guide" d="M145 272H88Q57 272 57 303V389" />
                <path className="dv-route" d="M255 82H343Q374 82 374 113V211" />
                <path className="dv-route" d="M145 272H88Q57 272 57 303V389" />
                <circle className="dv-pin" r="4" cx="333" cy="82" />
                <circle className="dv-pin" r="4" cx="57" cy="320" />
              </svg>
              <div className="dv-layer dv-order dv-lit" id="dv-pedido">
                <div className="dv-top">
                  <span>Orçamento</span>
                  <span className="dv-id">#1048</span>
                </div>
                <div className="dv-approval">
                  <svg viewBox="0 0 76 76" className="dv-document" aria-hidden="true">
                    <defs>
                      <linearGradient id="dv-paper" x1="0" y1="0" x2=".6" y2="1">
                        <stop stopColor="#f1f3ff" />
                        <stop offset="1" stopColor="#a8b4ff" />
                      </linearGradient>
                      <linearGradient id="dv-seal" x1="0" y1="0" x2=".75" y2="1">
                        <stop stopColor="#9baaff" />
                        <stop offset="1" stopColor="#5260e3" />
                      </linearGradient>
                    </defs>
                    <g transform="rotate(7 38 38)">
                      <rect x="17" y="14" width="40" height="52" rx="5" fill="#111636" opacity=".44" />
                      <path
                        d="M21 10h22l13 13v34q0 5-5 5H21q-5 0-5-5V15q0-5 5-5Z"
                        fill="url(#dv-paper)"
                        stroke="#e1e5ff"
                      />
                      <path d="M43 10v9q0 4 4 4h9" fill="#929fe7" stroke="#8996d9" />
                      <path
                        d="M24 22h10M24 31h23M24 37h23M24 43h13"
                        stroke="#626fae"
                        strokeWidth="2.7"
                        strokeLinecap="round"
                      />
                    </g>
                    <circle cx="52" cy="53" r="14.6" fill="#23294b" opacity=".35" />
                    <circle
                      cx="52"
                      cy="51"
                      r="13.8"
                      fill="url(#dv-seal)"
                      stroke="#ccd3ff"
                      strokeWidth="1.3"
                    />
                    <path
                      d="m45.5 51.5 4.2 4.1 8.6-9.1"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="dv-info">
                    <strong>Aprovado</strong>
                    <small>Via WhatsApp · 10h32</small>
                  </span>
                </div>
                <div className="dv-sent">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8 12 3 3 5-6" />
                  </svg>
                  Pedido criado automaticamente
                </div>
              </div>
              <div className="dv-layer dv-queue" id="dv-fila">
                <div className="dv-top">
                  Fila da equipe{" "}
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="dv-list-icon">
                    <path d="M8 6h13M8 12h13M8 18h13M3 6h.25M3 12h.25M3 18h.25" />
                  </svg>
                </div>
                <div className="dv-task dv-task-pick">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 5h3a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3M12 10v7m-3.5-3.5h7" />
                    <rect x="9" y="2" width="6" height="5" rx="1.5" />
                  </svg>
                  <span className="dv-id">#1048</span>
                  <span>Novo pedido</span>
                  <i></i>
                </div>
                <div className="dv-task">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="10" cy="10" r="7.5" />
                    <path d="m15.5 15.5 6 6M7 10l2 2 4-4" />
                  </svg>
                  <span className="dv-id">#1047</span>
                  <span>Em revisão</span>
                  <i></i>
                </div>
              </div>
              <div className="dv-layer dv-panel" id="dv-gestao">
                <div className="dv-top">
                  <svg className="dv-charts" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <path d="M8 16v-4M12 16V7M16 16v-6" />
                  </svg>
                  Painel de gestão
                </div>
                <div className="dv-headline">
                  <strong>Pedido #1048</strong>
                  <span className="dv-live">
                    <i></i>Em andamento
                  </span>
                </div>
                <div className="dv-status">
                  <span className="dv-track"></span>
                  <span className="dv-node dv-done">
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="m4 10 4.5 4L16 6" />
                    </svg>
                  </span>
                  <span className="dv-node dv-now"></span>
                  <span className="dv-node"></span>
                </div>
                <div className="dv-legend">
                  <span>Recebido</span>
                  <span>Em execução</span>
                  <span>Concluído</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
