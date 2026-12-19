import type { Component } from "svelte";
import { render } from "svelte/server";
import { postComponents, posts } from "#lib/posts.js";
import { site } from "#lib/site.js";
import { cdata, escapeXml } from "#lib/xml.js";
import type { RequestHandler } from "./$types";

export const prerender = true;

async function renderPost(slug: string) {
  const module = (await postComponents[`/src/posts/${slug}.md`]()) as {
    default: Component;
  };
  return render(module.default).body.replace(/<!--[^]*?-->/g, "");
}

export const GET: RequestHandler = async () => {
  const items = await Promise.all(
    posts.map(async (post) => {
      const url = `${site.url}/blog/${post.slug}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      ${post.description ? `<description>${escapeXml(post.description)}</description>` : ""}
      <content:encoded>${cdata(await renderPost(post.slug))}</content:encoded>
    </item>`;
    }),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(site.title)}</title>
    <link>${site.url}</link>
    <description>${escapeXml(site.description)}</description>
    <language>en-us</language>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
    ${posts[0] ? `<lastBuildDate>${new Date(posts[0].date).toUTCString()}</lastBuildDate>` : ""}
${items.join("\n")}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
