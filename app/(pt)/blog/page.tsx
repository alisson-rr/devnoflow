import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { blogDescription, blogFeedPath, getPosts, getPostBody, postDate, readingTime } from "@/lib/blog";
import Book from "./Book";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: "Blog do Dev no Flow",
  description: blogDescription,
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": blogFeedPath },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Blog do Dev no Flow | Alisson Rosa",
    description: blogDescription,
    url: "/blog",
  },
};

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

export default function BlogPage({
  searchParams,
}: {
  searchParams: { q?: string | string[]; tag?: string | string[] };
}) {
  const posts = getPosts();
  const tags = Array.from(new Set(posts.flatMap((post) => post.tags))).sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
  const query = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const selectedTag = typeof searchParams.tag === "string" ? searchParams.tag : "";
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const matches = posts.filter((post) => {
    const text = normalize([post.title, post.summary, ...post.tags].join(" "));
    return (
      terms.every((term) => text.includes(term)) && (!selectedTag || post.tags.includes(selectedTag))
    );
  });

  return (
    <main id="conteudo" className={styles.index} tabIndex={-1}>
      <header className={styles.hero}>
        <div>
          <p className={styles.label}>Blog do Dev no Flow</p>
          <h1>
            Onde sua equipe <span>perde tempo?</span>
          </h1>
          <p className={styles.lead}>
            Descubra o que vale automatizar com testes que você pode fazer hoje, usando as ferramentas que já tem.
          </p>
        </div>
        <Book />
      </header>
      <form
        key={JSON.stringify([query, selectedTag])}
        action="/blog"
        method="get"
        role="search"
        aria-label="Buscar no blog"
        className={styles.filters}
      >
        <label className={styles.search}>
          <Search size={19} aria-hidden="true" />
          <input
            type="search"
            name="q"
            defaultValue={query}
            aria-label="Buscar artigos"
            placeholder="Buscar artigos"
          />
        </label>
        <select name="tag" aria-label="Tema" defaultValue={selectedTag}>
          <option value="">Todos os temas</option>
          {tags.map((tag) => (
            <option key={tag}>{tag}</option>
          ))}
        </select>
        <button type="submit">Buscar</button>
      </form>
      {(query || selectedTag) && (
        <div className={styles.results}>
          <span>{matches.length === 1 ? "1 artigo" : matches.length + " artigos"}</span>
          <Link href="/blog">
            <X size={15} aria-hidden="true" /> Limpar filtros
          </Link>
        </div>
      )}
      {matches.length > 0 ? (
        <div>
          {matches.map((post) => (
            <article className={styles.row} key={post.slug}>
              <div className={styles.meta}>
                <Link href={{ pathname: "/blog", query: { tag: post.tags[0] } }}>{post.tags[0]}</Link>
                <time dateTime={post.updated}>{postDate(post.updated, true)}</time>
                <span>{readingTime(getPostBody(post.slug))}</span>
              </div>
              <div>
                <h2>
                  <Link className={styles.articleLink} href={"/blog/" + post.slug}>
                    {post.title}
                  </Link>
                </h2>
                <p>{post.summary}</p>
              </div>
              <span className={styles.arrow}>
                <ArrowUpRight size={22} strokeWidth={1.65} aria-hidden="true" />
              </span>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>
          Nenhum artigo corresponde à busca. Experimente outro termo ou veja todos os temas.
        </p>
      )}
    </main>
  );
}
