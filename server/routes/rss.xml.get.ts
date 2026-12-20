import { queryCollection } from "@nuxt/content/server";
import { defineEventHandler, setResponseHeader } from "h3";
import { BLOG_DESCRIPTION, SITE_NAME, SITE_URL } from "../../app/constants";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&apos;");
}

export default defineEventHandler(async event => {
  const articles = await queryCollection(event, "blog")
    .select("path", "title", "description", "date")
    .order("date", "DESC")
    .order("path", "ASC")
    .all();

  const items = articles.map(article => {
    const path = article.path.endsWith("/")
      ? article.path
      : `${article.path}/`;
    const url = escapeXml(new URL(path, SITE_URL).href);
    const description = article.description
      ? `\n      <description>${escapeXml(article.description)}</description>`
      : "";

    return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>${description}
    </item>`;
  });

  const blogUrl = new URL("/blog/", SITE_URL).href;
  const feedUrl = new URL("/rss.xml", SITE_URL).href;
  setResponseHeader(event, "content-type", "application/rss+xml; charset=utf-8");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)} Blog</title>
    <link>${escapeXml(blogUrl)}</link>
    <description>${escapeXml(BLOG_DESCRIPTION)}</description>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>
`;
});
