import { contactUrl } from "@/lib/site";
import "./styles/FAQ.css";

export default function FAQ() {
  return (
    <section id="dnf-faq" lang="pt-BR" aria-labelledby="fq-title">
      <div className="fq-wrap">
        <div className="fq-layout">
          <div className="fq-heading">
            <div className="fq-kicker">Perguntas frequentes</div>
            <h2 id="fq-title">
              Antes mesmo{" "}
              <span>
                do primeiro “oi”<b>.</b>
              </span>
            </h2>
          </div>
          <div className="fq-art" aria-hidden="true">
            <canvas></canvas>
          </div>
          <div className="fq-list">
            <div className="fq-row fq-open">
              <h3>
                <button
                  type="button"
                  className="fq-question"
                  id="fq-q1"
                  aria-expanded="true"
                  aria-controls="fq-a1"
                >
                  <span className="fq-num" aria-hidden="true">
                    01
                  </span>
                  <span className="fq-text">Quanto custa desenvolver um aplicativo ou sistema?</span>
                  <span className="fq-disc" aria-hidden="true"></span>
                </button>
              </h3>
              <div className="fq-answer" id="fq-a1" aria-labelledby="fq-q1">
                <div className="fq-reveal">
                  <p>
                    O investimento depende das funcionalidades, da complexidade e das integrações
                    necessárias. Depois de entender o seu negócio, preparo uma proposta com valores,
                    prazos e tudo o que está incluído no projeto.
                  </p>
                </div>
              </div>
            </div>
            <div className="fq-row">
              <h3>
                <button
                  type="button"
                  className="fq-question"
                  id="fq-q2"
                  aria-expanded="false"
                  aria-controls="fq-a2"
                >
                  <span className="fq-num" aria-hidden="true">
                    02
                  </span>
                  <span className="fq-text">Preciso ter minha ideia completamente definida?</span>
                  <span className="fq-disc" aria-hidden="true"></span>
                </button>
              </h3>
              <div
                className="fq-answer"
                id="fq-a2"
                aria-labelledby="fq-q2"
                aria-hidden="true"
              >
                <div className="fq-reveal">
                  <p>
                    Não. Você pode chegar com uma ideia, um problema ou simplesmente algo que gostaria
                    que funcionasse melhor. Descobrir o melhor caminho faz parte do meu trabalho.
                  </p>
                </div>
              </div>
            </div>
            <div className="fq-row">
              <h3>
                <button
                  type="button"
                  className="fq-question"
                  id="fq-q3"
                  aria-expanded="false"
                  aria-controls="fq-a3"
                >
                  <span className="fq-num" aria-hidden="true">
                    03
                  </span>
                  <span className="fq-text">Quanto tempo leva para desenvolver um projeto?</span>
                  <span className="fq-disc" aria-hidden="true"></span>
                </button>
              </h3>
              <div
                className="fq-answer"
                id="fq-a3"
                aria-labelledby="fq-q3"
                aria-hidden="true"
              >
                <div className="fq-reveal">
                  <p>
                    Cada projeto tem seu ritmo. Antes de começarmos, definimos um cronograma com entregas
                    parciais para que você possa acompanhar e experimentar a solução enquanto ela ganha
                    forma.
                  </p>
                </div>
              </div>
            </div>
            <div className="fq-row">
              <h3>
                <button
                  type="button"
                  className="fq-question"
                  id="fq-q4"
                  aria-expanded="false"
                  aria-controls="fq-a4"
                >
                  <span className="fq-num" aria-hidden="true">
                    04
                  </span>
                  <span className="fq-text">
                    Já utilizo alguns sistemas na minha empresa. Preciso trocar tudo?
                  </span>
                  <span className="fq-disc" aria-hidden="true"></span>
                </button>
              </h3>
              <div
                className="fq-answer"
                id="fq-a4"
                aria-labelledby="fq-q4"
                aria-hidden="true"
              >
                <div className="fq-reveal">
                  <p>
                    Nem sempre. Muitas vezes, integrar as ferramentas que você já utiliza ou automatizar
                    determinadas tarefas resolve o problema e preserva o investimento que você já fez.
                  </p>
                </div>
              </div>
            </div>
            <div className="fq-row">
              <h3>
                <button
                  type="button"
                  className="fq-question"
                  id="fq-q5"
                  aria-expanded="false"
                  aria-controls="fq-a5"
                >
                  <span className="fq-num" aria-hidden="true">
                    05
                  </span>
                  <span className="fq-text">Posso começar com algo menor e ir evoluindo?</span>
                  <span className="fq-disc" aria-hidden="true"></span>
                </button>
              </h3>
              <div
                className="fq-answer"
                id="fq-a5"
                aria-labelledby="fq-q5"
                aria-hidden="true"
              >
                <div className="fq-reveal">
                  <p>
                    Sim. Inclusive, em muitos casos, é o que recomendo. Podemos começar pelo que gera
                    mais valor para o seu negócio e evoluir conforme os resultados e as necessidades
                    aparecem.
                  </p>
                </div>
              </div>
            </div>
            <div className="fq-row">
              <h3>
                <button
                  type="button"
                  className="fq-question"
                  id="fq-q6"
                  aria-expanded="false"
                  aria-controls="fq-a6"
                >
                  <span className="fq-num" aria-hidden="true">
                    06
                  </span>
                  <span className="fq-text">Como vou acompanhar o desenvolvimento?</span>
                  <span className="fq-disc" aria-hidden="true"></span>
                </button>
              </h3>
              <div
                className="fq-answer"
                id="fq-a6"
                aria-labelledby="fq-q6"
                aria-hidden="true"
              >
                <div className="fq-reveal">
                  <p>
                    Você participa de todo o processo, acompanha as entregas, testa as funcionalidades e
                    conversa diretamente comigo para ajustar os detalhes ao longo do caminho.
                  </p>
                </div>
              </div>
            </div>
            <div className="fq-row">
              <h3>
                <button
                  type="button"
                  className="fq-question"
                  id="fq-q7"
                  aria-expanded="false"
                  aria-controls="fq-a7"
                >
                  <span className="fq-num" aria-hidden="true">
                    07
                  </span>
                  <span className="fq-text">E depois que o projeto estiver pronto?</span>
                  <span className="fq-disc" aria-hidden="true"></span>
                </button>
              </h3>
              <div
                className="fq-answer"
                id="fq-a7"
                aria-labelledby="fq-q7"
                aria-hidden="true"
              >
                <div className="fq-reveal">
                  <p>
                    Acompanho a entrada em operação e podemos combinar o suporte, as melhorias e o
                    desenvolvimento de novas funcionalidades para acompanhar o crescimento do seu
                    negócio.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="fq-contact">
            <p>
              Ainda ficou alguma dúvida? Pode me chamar. Uma boa conversa pode começar com uma simples
              pergunta.
            </p>
            <a className="fq-cta" href={contactUrl} target="_blank" rel="noopener noreferrer">
              Tirar uma dúvida no WhatsApp{" "}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
