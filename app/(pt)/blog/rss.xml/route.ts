import { blogDescription, blogFeedPath, getPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

export function GET() {
  const items = getPosts().map((post) => {
    const url = `${siteUrl}/blog/${post.slug}`;
    return `<item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.summary)}</description>
      ${post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join("\n      ")}
    </item>`;
  });

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog do Dev no Flow</title>
    <link>${siteUrl}/blog</link>
    <description>${escapeXml(blogDescription)}</description>
    <language>pt-BR</language>
    <atom:link href="${siteUrl}${blogFeedPath}" rel="self" type="application/rss+xml" />
    ${items.join("\n    ")}
  </channel>
</rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
