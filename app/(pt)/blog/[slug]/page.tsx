import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown, { slugify } from "markdown-to-jsx";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  blogFeedPath,
  getPost,
  getPostBody,
  getPreviewPosts,
  getPosts,
  postDate,
  readingTime,
} from "@/lib/blog";
import styles from "../blog.module.css";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPreviewPosts().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPost(params.slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.summary,
    robots: post.date ? undefined : { index: false, follow: false },
    alternates: { canonical: path, types: { "application/rss+xml": blogFeedPath } },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: path,
      title: post.title,
      description: post.summary,
      publishedTime: post.date ?? undefined,
      modifiedTime: post.updated,
      authors: ["Alisson Rosa"],
      tags: post.tags,
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const body = getPostBody(post.slug);
  const topics = Array.from(body.matchAll(/^## (.+)$/gm), ([, title]) => title.trim());
  const posts = getPosts();
  const next = posts[(posts.findIndex((item) => item.slug === post.slug) + 1) % posts.length];

  return (
    <main id="conteudo" className={styles.article} tabIndex={-1}>
      <article>
        <header className={styles.headline}>
          <Link href="/blog" className={styles.back}>
            <ArrowLeft size={17} aria-hidden="true" /> Voltar ao blog
          </Link>
          <h1>{post.title}</h1>
          <p className={styles.lead}>{post.summary}</p>
          <p className={styles.byline}>
            <span>Alisson Rosa</span>
            {post.updated ? (
              <time dateTime={post.updated}>Atualizado em {postDate(post.updated, true)}</time>
            ) : (
              "Rascunho para revisão"
            )}
            <span>{readingTime(body)}</span>
          </p>
        </header>
        <div className={styles.reading}>
          <aside className={styles.aside}>
            {topics.length > 0 && (
              <nav aria-label="Neste artigo">
                <p className={styles.label}>Neste artigo</p>
                {topics.map((title) => (
                  <a key={title} href={"#" + slugify(title)}>
                    {title}
                  </a>
                ))}
              </nav>
            )}
            <ul className={styles.tags} aria-label="Temas">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link href={{ pathname: "/blog", query: { tag } }}>{tag}</Link>
                </li>
              ))}
            </ul>
          </aside>
          <div className={styles.prose}>
            <Markdown options={{ disableParsingRawHTML: true }}>{body}</Markdown>
          </div>
        </div>
      </article>
      {next && next.slug !== post.slug && (
        <Link href={"/blog/" + next.slug} className={styles.next}>
          <span className={styles.label}>Próxima leitura</span>
          <strong>{next.title}</strong>
          <ArrowRight size={25} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      )}
    </main>
  );
}
