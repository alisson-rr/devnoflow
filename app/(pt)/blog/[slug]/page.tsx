import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "markdown-to-jsx";
import { ArrowLeft } from "lucide-react";
import { blogCoverSize, blogFeedPath, getPost, getPostBody, getPosts, postCover, postDate } from "@/lib/blog";
import styles from "../blog.module.css";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPost(params.slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: path, types: { "application/rss+xml": blogFeedPath } },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: path,
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      authors: ["Alisson Rosa"],
      tags: post.tags,
      images: [{ url: postCover(post.slug), ...blogCoverSize, alt: post.coverAlt }],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <main id="conteudo" className={`shell ${styles.article}`} tabIndex={-1}>
      <article>
        <Link href="/blog" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Voltar ao blog</Link>
        <header className="page-intro">
          <p className={styles.byline}>Alisson Rosa · <time dateTime={post.date}>{postDate(post.date)}</time></p>
          <h1>{post.title}</h1>
          <p>{post.summary}</p>
          <ul className={styles.tags} aria-label="Temas">
            {post.tags.map((tag) => <li key={tag}><Link href={{ pathname: "/blog", query: { tag } }}>{tag}</Link></li>)}
          </ul>
        </header>
        <Image className={styles.cover} src={postCover(post.slug)} alt={post.coverAlt} {...blogCoverSize} sizes="(max-width: 850px) calc(100vw - 40px), 820px" priority />
        <div className={styles.prose}>
          <Markdown options={{ disableParsingRawHTML: true }}>{getPostBody(post.slug)}</Markdown>
        </div>
      </article>
    </main>
  );
}
