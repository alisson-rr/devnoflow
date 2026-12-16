import { linkedInUrl } from "@/lib/site";
import "./styles/Sobre.css";

export default function Sobre() {
  return (
    <section id="dnf-sobre" aria-labelledby="ar-heading" lang="pt-BR">
      <div id="sobre" className="ar-wrap">
        <div className="ar-body">
          <div className="ar-intro">
            <div className="ar-kicker">Por trás do Dev no Flow</div>
            <h2 id="ar-heading">
              <span>Prazer, eu sou o</span>Alisson Rosa<b>.</b>
            </h2>
          </div>
          <div className="ar-art">
            <button
              type="button"
              className="ar-touch"
              aria-label="Reproduzir o desenho do nome de Alisson Rosa"
            >
              <canvas className="ar-prints" aria-hidden="true"></canvas>
              <svg className="ar-writing" viewBox="0 0 420 150" aria-hidden="true">
                <path d="M7 102C37 100 97 17 101 11C83 27 39 90 19 117M101 11C100 24 59 124 81 115C95 109 118 62 133 63M23 83C47 76 100 65 120 68" />
                <path d="M93 96C124 72 174 6 151 18C138 25 87 112 112 100C119 97 132 81 138 76C130 88 124 106 140 94L163 75C174 60 149 72 155 83C163 95 147 104 146 97C144 91 178 84 188 69C182 67 175 75 180 83C186 96 168 101 170 96C175 89 192 86 201 77" />
                <path d="M146 62l3-4" />
                <path d="M211 77C212 67 190 80 190 91C190 104 210 87 210 77C207 68 196 88 222 81L228 77C225 84 219 93 217 97C228 85 249 64 241 82C234 97 236 99 252 91" />
                <path d="M248 119C267 96 292 46 304 36C290 52 265 96 255 116M257 72C247 44 355 9 345 37C339 54 292 72 278 75C300 72 325 127 367 116" />
                <path d="M331 79C332 66 308 84 311 94C314 104 334 79 329 75C325 73 320 92 348 78C362 62 338 74 345 85C351 96 329 105 336 96C345 89 359 85 371 78M381 81C384 64 356 86 357 95C359 104 381 80 384 76C379 85 370 100 385 94L404 84" />
                <path d="M88 132C133 116 246 104 318 103C256 105 183 116 154 125" />
              </svg>
            </button>
          </div>
          <div id="parcerias" className="ar-copy">
            <p>
              Antes de falar sobre tecnologia, quero entender o que você faz, aonde quer chegar e o que
              está dificultando esse caminho.
            </p>
            <p>
              Sou desenvolvedor e criei o Dev no Flow para ajudar pessoas e empresas a transformar boas
              ideias em negócios e negócios em operações mais inteligentes.
            </p>
            <p>
              Da primeira conversa à entrega do projeto, <strong>você fala diretamente comigo.</strong>{" "}
              Sou eu quem entende, planeja e desenvolve cada solução ao seu lado.
            </p>
            <a className="ar-biography" href={linkedInUrl} target="_blank" rel="noopener noreferrer">
              Conheça minha trajetória{" "}
              <svg className="ar-out" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </a>
          </div>
        </div>
        <section className="ar-refs" aria-labelledby="ar-ref-title" aria-roledescription="carrossel">
          <div className="ar-ref-head">
            <h3 id="ar-ref-title">Recomendações</h3>
            <a
              className="ar-source"
              href={linkedInUrl + "details/recommendations/"}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver no LinkedIn{" "}
              <svg className="ar-out" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </a>
          </div>
          <article
            aria-label="Resumo da recomendação"
            className="ar-ref"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="ar-person">Patricia Ribeiro Reinert</div>
            <p className="ar-note">
              Ressalta o comprometimento, a comunicação e a facilidade de colaborar com a equipe.
            </p>
          </article>
          <div className="ar-nav">
            <span className="ar-count" aria-hidden="true">
              <b>01</b> / 04
            </span>
            <button type="button" className="ar-back" aria-label="Recomendação anterior">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12H3m8-8-8 8 8 8" />
              </svg>
            </button>
            <button type="button" className="ar-next" aria-label="Próxima recomendação">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h18m-8-8 8 8-8 8" />
              </svg>
            </button>
          </div>
        </section>
      </div>
    </section>
  );
}
