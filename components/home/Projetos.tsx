import { projects } from "./content";
import "./styles/Projetos.css";

export default function Projetos() {
  return (
    <section
      id="dnf-projetos"
      lang="pt-BR"
      aria-label="Projetos do Dev no Flow"
      aria-labelledby="pj-title"
    >
      <svg aria-hidden="true" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
        <defs>
          <symbol id="p-arr" viewBox="0 0 24 24">
            <path d="M3 12h18m-7.5-7.5L21 12l-7.5 7.5" />
          </symbol>
          <symbol id="p-out" viewBox="0 0 24 24">
            <path d="M5 19 19 5M6 5h13v13" />
          </symbol>
          <symbol id="p-check" viewBox="0 0 24 24">
            <path d="m4 12 5 5L20 6" />
          </symbol>
          <symbol id="p-phone" viewBox="0 0 24 24">
            <path d="M6 2h1a2 2 0 0 1 2 1.7l.7 3.4a2 2 0 0 1-.5 1.8L7.7 10.4a16 16 0 0 0 6 6l1.7-1.6a2 2 0 0 1 1.8-.5l3.2.7a2 2 0 0 1 1.6 2v2a2.7 2.7 0 0 1-3.1 2.8A19.1 19.1 0 0 1 2.2 5.2 2.8 2.8 0 0 1 5 2Z" />
            <path d="M14 7a3.8 3.8 0 0 1 3 3m-3-8a9 9 0 0 1 8 8" />
          </symbol>
          <symbol id="p-people" viewBox="0 0 24 24">
            <circle cx="9" cy="7.5" r="4" />
            <path d="M2 21v-2.5a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4V21M16 4a4 4 0 0 1 0 7.5M19 15q3 .8 3 4v2" />
          </symbol>
          <symbol id="p-calendar" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="17" rx="3" />
            <path d="M7.5 2v4m9-4v4M3 10h18m-13 5h.3m3.7 0h.3m3.7 0h.3" />
          </symbol>
          <symbol id="p-house" viewBox="0 0 24 24">
            <path d="m2 10 10-8 10 8m-17-2v13h5v-7h4v7h5V8" />
          </symbol>
          <symbol id="p-pipe" viewBox="0 0 24 24">
            <rect x="2.5" y="3" width="19" height="18" rx="3" />
            <path d="M7.5 8v7M12 8v4m4.5-4v9" />
          </symbol>
          <symbol id="p-box" viewBox="0 0 24 24">
            <path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5L3 7m9 5v10M7.5 4.5l9 5" />
          </symbol>
          <symbol id="p-bill" viewBox="0 0 24 24">
            <path d="M5 2h10l5 5v15H5Zm9 0v6h6M9 12h7m-7 5h5" />
          </symbol>
          <symbol id="p-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9.6" />
            <path d="M12 6v6l4 2.5" />
          </symbol>
          <symbol id="p-chat" viewBox="0 0 24 24">
            <path d="M3.5 16a9.6 9.6 0 1 1 4.4 4.6l-6 1.5Z" />
            <path d="M8 10h8m-8 4h5" />
          </symbol>
          <symbol id="p-bell" viewBox="0 0 24 24">
            <path d="M9.5 20a2.8 2.8 0 0 0 5 0M12 2a6.7 6.7 0 0 0-6.7 6.7C5.3 13 3 14 3 16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1c0-2-2.3-3-2.3-7.3A6.7 6.7 0 0 0 12 2Z" />
          </symbol>
          <symbol id="p-cut" viewBox="0 0 24 24">
            <circle cx="6" cy="6" r="3.4" />
            <circle cx="6" cy="18" r="3.4" />
            <path d="m8.5 8.4 12.8 12.8M8.5 15.6l12.8-12.8" />
          </symbol>
          <symbol id="p-book" viewBox="0 0 24 24">
            <path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15" />
          </symbol>
          <symbol id="p-spark" viewBox="0 0 24 24">
            <path d="M10 3Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-10ZM19 2v6m-3-3h6" />
          </symbol>
        </defs>
      </svg>
      <div id="projetos" className="pj-wrap">
        <div className="pj-intro">
          <div className="pj-kicker">Projetos</div>
          <h2 id="pj-title">
            A próxima ideia para o <span>seu negócio pode estar aqui.</span>
          </h2>
          <p>
            Conheça alguns dos projetos que desenvolvi e descubra novas possibilidades para o seu
            negócio.
          </p>
        </div>
        <div className="pj-body">
          <div className="pj-list" role="group" aria-label="Escolha um projeto">
            {projects.map((project, index) => (
              <button
                key={project.name}
                type="button"
                className="pj-tab"
                aria-controls="pj-showcase"
                aria-pressed={index === 0}
              >
                <span className="pj-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="pj-labels">
                  <span className="pj-name">{project.name}</span>
                  <span className="pj-wish">{project.wish}</span>
                </span>
                <span className="pj-arrow">
                  <svg aria-hidden="true">
                    <use href="#p-arr" />
                  </svg>
                </span>
              </button>
            ))}
          </div>
          <div className="pj-view" id="pj-showcase">
            <figure className="pj-scene" role="img" aria-label={projects[0].art}>
              <canvas className="pj-flow" aria-hidden="true"></canvas>
              <div className="pj-shapes" aria-hidden="true">
                <div className="pj-frame">
                  <div className="pj-layer pj-crm">
                    <aside>
                      <svg>
                        <use href="#p-house" />
                      </svg>
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-pipe" />
                        </svg>
                      </span>
                      <svg>
                        <use href="#p-people" />
                      </svg>
                      <svg>
                        <use href="#p-calendar" />
                      </svg>
                      <svg>
                        <use href="#p-chat" />
                      </svg>
                    </aside>
                    <div className="pj-crm-body">
                      <div className="pj-head">
                        Funil de vendas <span className="pj-dots">•••</span>
                      </div>
                      <div className="pj-kanban">
                        <div className="pj-col">
                          <span>Novos leads</span>
                          {Array.from({ length: 3 }, (_, i) => (
                            <div key={i} className="pj-lead">
                              <svg aria-hidden="true">
                                <use href="#p-people" />
                              </svg>
                              <i />
                            </div>
                          ))}
                        </div>
                        <div className="pj-col">
                          <span>Em contato</span>
                          {Array.from({ length: 2 }, (_, i) => (
                            <div key={i} className="pj-lead">
                              <svg aria-hidden="true">
                                <use href="#p-people" />
                              </svg>
                              <i />
                            </div>
                          ))}
                        </div>
                        <div className="pj-col">
                          <span>Visitas</span>
                          {Array.from({ length: 2 }, (_, i) => (
                            <div key={i} className="pj-lead">
                              <svg aria-hidden="true">
                                <use href="#p-people" />
                              </svg>
                              <i />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pj-layer pj-fg pj-call">
                    <div className="pj-dial">
                      <canvas className="pj-voice"></canvas>
                      <div>
                        <b>Agente de IA</b>
                        <span className="pj-mini">Ligação de prospecção</span>
                      </div>
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-phone" />
                        </svg>
                      </span>
                    </div>
                    <canvas className="pj-wave"></canvas>
                  </div>
                </div>
                <div className="pj-frame" hidden>
                  <div className="pj-layer pj-slip">
                    <div className="pj-head">
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-box" />
                        </svg>
                      </span>
                      Nexo ERP <span className="pj-dots">•••</span>
                    </div>
                    <div className="pj-receipt">
                      <b>Pedido</b>
                      <div className="pj-item">
                        <i></i>
                        <i></i>
                        <i></i>
                      </div>
                      <div className="pj-barcode"></div>
                    </div>
                  </div>
                  <div className="pj-layer pj-fg pj-sync">
                    <div className="pj-head">
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-check" />
                        </svg>
                      </span>
                      Venda concluída
                    </div>
                    <div className="pj-line">
                      <svg>
                        <use href="#p-box" />
                      </svg>
                      Estoque atualizado
                      <span className="pj-done">
                        <svg aria-hidden="true">
                          <use href="#p-check" />
                        </svg>
                      </span>
                    </div>
                    <div className="pj-line">
                      <svg>
                        <use href="#p-bill" />
                      </svg>
                      Conta a receber
                      <span className="pj-done">
                        <svg aria-hidden="true">
                          <use href="#p-check" />
                        </svg>
                      </span>
                    </div>
                    <div className="pj-line">
                      <svg>
                        <use href="#p-check" />
                      </svg>
                      Nota fiscal emitida
                      <span className="pj-done">
                        <svg aria-hidden="true">
                          <use href="#p-check" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="pj-frame" hidden>
                  <div className="pj-layer pj-calendar">
                    <div className="pj-head">
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-calendar" />
                        </svg>
                      </span>
                      Minha agenda<span className="pj-dots">•••</span>
                    </div>
                    <div className="pj-days">
                      {[...Array.from("DSTQQSS"), ...Array.from({ length: 28 }, (_, i) => i + 1)].map((day, i) => (
                        <span key={i} className={day === 10 ? "pj-mark" : undefined}>
                          {day}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pj-layer pj-fg pj-chat">
                    <div className="pj-head">
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-chat" />
                        </svg>
                      </span>
                      WhatsApp
                    </div>
                    <div className="pj-bubble">Tem horário na terça?</div>
                    <div className="pj-bubble pj-answer">Que tal às 14h?</div>
                    <div className="pj-line">
                      <span className="pj-done">
                        <svg>
                          <use href="#p-check" />
                        </svg>
                      </span>
                      Horário confirmado
                    </div>
                  </div>
                </div>
                <div className="pj-frame" hidden>
                  <div className="pj-layer pj-hist">
                    <div className="pj-head">
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-pipe" />
                        </svg>
                      </span>
                      Jornada comercial<span className="pj-dots">•••</span>
                    </div>
                    <div className="pj-history">
                      <div className="pj-line">
                        <span className="pj-logo">
                          <svg>
                            <use href="#p-chat" />
                          </svg>
                        </span>
                        Primeiro contato
                      </div>
                      <div className="pj-line">
                        <span className="pj-logo">
                          <svg>
                            <use href="#p-bill" />
                          </svg>
                        </span>
                        Proposta enviada
                      </div>
                      <div className="pj-line">
                        <span className="pj-logo">
                          <svg>
                            <use href="#p-clock" />
                          </svg>
                        </span>
                        Retorno
                      </div>
                    </div>
                  </div>
                  <div className="pj-layer pj-fg pj-remind">
                    <div className="pj-dial">
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-bell" />
                        </svg>
                      </span>
                      <div>
                        <b>Próximo passo</b>
                        <span className="pj-mini">Retomar a conversa</span>
                      </div>
                    </div>
                    <div className="pj-line">
                      Hoje, às 15h
                      <svg>
                        <use href="#p-arr" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="pj-frame" hidden>
                  <div className="pj-layer pj-mobile">
                    <b>Meu pedido</b>
                    <svg viewBox="0 0 100 112">
                      <path
                        fill="#363a5b"
                        stroke="var(--ice)"
                        d="M26 7h48l15 95-27 4-12-65-12 65-27-4Z"
                      />
                      <path
                        d="M25 15h50M26 15q-2 13 10 14m38-14q2 13-10 14M47 15v15q6 0 6-7v-8M36 7v8m28-8v8"
                        stroke="#9299d6"
                      />
                      <path
                        className="pj-hem"
                        stroke="var(--lighter)"
                        strokeWidth="2.6"
                        strokeDasharray="4 4"
                        d="m14 91 26 4m20 0 26-4"
                      />
                    </svg>
                    <b>Calça</b>
                    <div className="pj-thread"></div>
                  </div>
                  <div className="pj-layer pj-fg pj-sew">
                    <div className="pj-head">
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-cut" />
                        </svg>
                      </span>
                      Fila da costureira
                    </div>
                    <div className="pj-line">
                      <span className="pj-done">
                        <svg>
                          <use href="#p-check" />
                        </svg>
                      </span>
                      Pedido recebido
                    </div>
                    <div className="pj-line">
                      <span className="pj-done">
                        <svg>
                          <use href="#p-cut" />
                        </svg>
                      </span>
                      Ajuste de barra
                    </div>
                    <div className="pj-line">
                      <span className="pj-done">
                        <svg>
                          <use href="#p-box" />
                        </svg>
                      </span>
                      Entrega
                    </div>
                  </div>
                </div>
                <div className="pj-frame" hidden>
                  <div className="pj-layer pj-assess">
                    <div className="pj-head">
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-spark" />
                        </svg>
                      </span>
                      Avaliação<span className="pj-dots">•••</span>
                    </div>
                    <svg viewBox="0 0 120 108" className="pj-flower">
                      <g
                        transform="translate(49 53)"
                        stroke="var(--ice)"
                        strokeWidth="1.1"
                        fill="var(--indigo)"
                        fillOpacity=".32"
                      >
                        <ellipse rx="13" ry="25" cy="-22" />
                        <ellipse rx="13" ry="25" cy="-22" transform="rotate(60)" />
                        <ellipse rx="13" ry="25" cy="-22" transform="rotate(120)" />
                        <ellipse rx="13" ry="25" cy="-22" transform="rotate(180)" />
                        <ellipse rx="13" ry="25" cy="-22" transform="rotate(240)" />
                        <ellipse rx="13" ry="25" cy="-22" transform="rotate(300)" />
                        <circle r="11" fill="var(--lighter)" fillOpacity="1" />
                      </g>
                    </svg>
                    <div className="pj-mini">Habilidades</div>
                  </div>
                  <div className="pj-layer pj-fg pj-plan">
                    <div className="pj-head">
                      <span className="pj-logo">
                        <svg>
                          <use href="#p-book" />
                        </svg>
                      </span>
                      Plano de ensino
                    </div>
                    <div className="pj-line">
                      <span className="pj-done">1</span>Habilidades atuais
                    </div>
                    <div className="pj-line">
                      <span className="pj-done">2</span>Objetivos individuais
                    </div>
                    <div className="pj-line">
                      <span className="pj-done">3</span>Próximos passos
                    </div>
                  </div>
                </div>
              </div>
            </figure>
            <div className="pj-caption" aria-live="polite" aria-atomic="true">
              <h3>{projects[0].question}</h3>
              <p>{projects[0].copy}</p>
              <button type="button" className="pj-more" aria-haspopup="dialog">
                Conhecer o projeto{" "}
                <svg aria-hidden="true">
                  <use href="#p-out" />
                </svg>
              </button>
            </div>
          </div>
          <button type="button" className="pj-all" aria-haspopup="dialog">
            Explorar todos os projetos{" "}
            <svg aria-hidden="true">
              <use href="#p-arr" />
            </svg>
          </button>
        </div>
      </div>
      <dialog className="pj-dialog" aria-labelledby="pj-dialog-title">
        <div className="pj-kicker"></div>
        <h3 id="pj-dialog-title"></h3>
        <button type="button" className="pj-close" aria-label="Fechar">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 5 14 14M19 5 5 19" />
          </svg>
        </button>
        <div className="pj-content"></div>
      </dialog>
    </section>
  );
}
