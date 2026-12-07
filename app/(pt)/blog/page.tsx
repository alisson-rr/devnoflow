import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogCoverSize, blogDescription, blogFeedPath, getPosts, postCover, postDate } from "@/lib/blog";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: "Blog de tecnologia para empresas",
  description: blogDescription,
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": blogFeedPath },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Blog de tecnologia para empresas | Alisson Rosa",
    description: blogDescription,
    url: "/blog",
    images: [{ url: postCover("automacao-com-ia-no-whatsapp"), ...blogCoverSize, alt: "Ilustração de um celular em um fluxo de atendimento" }],
  },
};

function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
}

export default function BlogPage({ searchParams }: { searchParams: { q?: string | string[]; tag?: string | string[] } }) {
  const posts = getPosts();
  const tags = Array.from(new Set(posts.flatMap((post) => post.tags))).sort((a, b) => a.localeCompare(b, "pt-BR"));
  const query = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const selectedTag = typeof searchParams.tag === "string" ? searchParams.tag : "";
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const matches = posts.filter((post) => {
    const text = normalize([post.title, post.summary, ...post.tags].join(" "));
    return terms.every((term) => text.includes(term)) && (!selectedTag || post.tags.includes(selectedTag));
  });

  return (
    <main id="conteudo" className={`shell ${styles.index}`} tabIndex={-1}>
      <header className="page-intro">
        <h1>Blog</h1>
        <p>{blogDescription}</p>
      </header>
      <form action="/blog" method="get" role="search" aria-label="Buscar no blog" className={styles.filters}>
        <label>
          Buscar artigos
          <input type="search" name="q" defaultValue={query} placeholder="Ex.: WhatsApp" />
        </label>
        <label>
          Tema
          <select name="tag" defaultValue={selectedTag}>
            <option value="">Todos os temas</option>
            {tags.map((tag) => <option key={tag}>{tag}</option>)}
          </select>
        </label>
        <button className="button button-dark" type="submit">Buscar</button>
        {(query || selectedTag) && <Link href="/blog" className={styles.inlineLink}>Limpar filtros</Link>}
      </form>

      {matches.length > 0 ? (
        <div className={styles.cards}>
          {matches.map((post) => (
            <article className={styles.card} key={post.slug}>
              <Image className={styles.cover} src={postCover(post.slug)} alt={post.coverAlt} {...blogCoverSize} sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 950px) 50vw, 390px" />
              <div className={styles.cardText}>
                <time dateTime={post.date}>{postDate(post.date)}</time>
                <h2><Link className={styles.articleLink} href={`/blog/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.summary}</p>
                <ul className={styles.tags} aria-label="Temas">
                  {post.tags.map((tag) => <li key={tag}><Link href={{ pathname: "/blog", query: { tag } }}>{tag}</Link></li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      ) : <p className={styles.empty}>Nenhum artigo corresponde à busca.</p>}

      <p className={styles.feed}><a href={blogFeedPath} className={styles.inlineLink}>Acompanhar pelo RSS</a></p>
    </main>
  );
}
