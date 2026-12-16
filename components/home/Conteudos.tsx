import { getPosts, postDate, readingTime, getPostBody } from "@/lib/blog";
import "./styles/Conteudos.css";

export default function Conteudos() {
  return (
    <section id="dnf-conteudos" aria-labelledby="ct-title" lang="pt-BR">
      <div className="ct-wrap">
        <div className="ct-layout">
          <div className="ct-heading">
            <div className="ct-kicker">Conteúdos</div>
            <h2 id="ct-title">
              Onde sua equipe <span>perde tempo?</span>
            </h2>
            <p>Testes práticos para descobrir o que vale automatizar.</p>
          </div>
          <div className="ct-book">
            <button type="button" className="ct-flip" aria-label="Virar uma página do livro">
              <canvas className="ct-paper" aria-hidden="true"></canvas>
            </button>
          </div>
          <div className="ct-grid">
            {getPosts()
              .slice(0, 3)
              .map((post) => (
                <article key={post.slug} className="ct-post">
                  <a className="ct-link" href={"/blog/" + post.slug} aria-labelledby={"ct-" + post.slug}>
                    <div className="ct-meta">
                      <time dateTime={post.updated}>
                        <span className="ct-long">{postDate(post.updated)}</span>
                        <span className="ct-short">{postDate(post.updated, true)}</span>
                      </time>
                      <span className="ct-time">{readingTime(getPostBody(post.slug))}</span>
                    </div>
                    <h3 id={"ct-" + post.slug}>{post.title}</h3>
                    <p className="ct-summary">{post.summary}</p>
                    <span className="ct-read">
                      Ler artigo{" "}
                      <svg className="ct-arr" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 19 19 5M6 5h13v13" />
                      </svg>
                    </span>
                  </a>
                </article>
              ))}
          </div>
          <a className="ct-all" href="/blog">
            Ver todos os artigos{" "}
            <svg className="ct-arr" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h18m-7-7 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
