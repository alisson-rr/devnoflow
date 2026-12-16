import "./styles/Formatos.css";

export default function Formatos() {
  return (
    <section id="dnf-formatos" lang="pt-BR" aria-labelledby="ft-title">
      <div className="ft-wrap">
        <header className="ft-intro">
          <div className="ft-kicker">Formatos de trabalho</div>
          <h2 id="ft-title">
            Cada negócio tem seu ritmo. <span>Vamos encontrar o seu?</span>
          </h2>
          <p>
            Seja para construir algo do zero, evoluir o que já existe ou contar com um parceiro de
            tecnologia, existe uma forma de trabalharmos juntos.
          </p>
        </header>
        <div className="ft-grid">
          <article className="ft-way" aria-labelledby="ft-project">
            <div className="ft-art">
              <canvas aria-hidden="true"></canvas>
            </div>
            <h3 id="ft-project">
              <span className="ft-id">01</span>
              <button aria-pressed="false" type="button" className="ft-pick">
                Projeto sob medida
              </button>
            </h3>
            <p className="ft-hook">Tenho uma ideia e preciso de alguém para construir.</p>
            <p className="ft-explain">
              Transformamos sua necessidade em um projeto com começo, meio e fim. Você sabe o que vai
              receber, quanto vai investir e quando poderá começar a utilizar.
            </p>
            <ul>
              <li>
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="m2.8 9 4.1 4.1L15.2 4.8" />
                </svg>
                Escopo definido em conjunto
              </li>
              <li>
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="m2.8 9 4.1 4.1L15.2 4.8" />
                </svg>
                Prazo e investimento combinados
              </li>
              <li>
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="m2.8 9 4.1 4.1L15.2 4.8" />
                </svg>
                Entrega e acompanhamento
              </li>
            </ul>
          </article>
          <article className="ft-way" aria-labelledby="ft-continuous">
            <div className="ft-art">
              <canvas aria-hidden="true"></canvas>
            </div>
            <h3 id="ft-continuous">
              <span className="ft-id">02</span>
              <button aria-pressed="false" type="button" className="ft-pick">
                Evolução contínua
              </button>
            </h3>
            <p className="ft-hook">Meu negócio cresceu e minha tecnologia precisa acompanhar.</p>
            <p className="ft-explain">
              Seu sistema continua evoluindo conforme surgem novas necessidades, oportunidades e desafios
              na sua operação.
            </p>
            <ul>
              <li>
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="m2.8 9 4.1 4.1L15.2 4.8" />
                </svg>
                Desenvolvimento de novas funcionalidades
              </li>
              <li>
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="m2.8 9 4.1 4.1L15.2 4.8" />
                </svg>
                Melhorias e novas integrações
              </li>
              <li>
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="m2.8 9 4.1 4.1L15.2 4.8" />
                </svg>
                Planejamento de prioridades e investimento mensal
              </li>
            </ul>
          </article>
          <article className="ft-way" aria-labelledby="ft-partner">
            <div className="ft-art">
              <canvas aria-hidden="true"></canvas>
            </div>
            <h3 id="ft-partner">
              <span className="ft-id">03</span>
              <button aria-pressed="false" type="button" className="ft-pick">
                Parceria técnica
              </button>
            </h3>
            <p className="ft-hook">Tenho clientes e preciso de alguém para assumir a tecnologia.</p>
            <p className="ft-explain">
              Você cuida do relacionamento com seus clientes e da estratégia do negócio. Eu assumo o
              desenvolvimento técnico dos projetos que construirmos juntos.
            </p>
            <ul>
              <li>
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="m2.8 9 4.1 4.1L15.2 4.8" />
                </svg>
                Parceria com agências e consultorias
              </li>
              <li>
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="m2.8 9 4.1 4.1L15.2 4.8" />
                </svg>
                Desenvolvimento sob demanda
              </li>
              <li>
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="m2.8 9 4.1 4.1L15.2 4.8" />
                </svg>
                Flexibilidade para diferentes projetos
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
