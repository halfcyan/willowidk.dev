import { posts } from "#lib/posts.js";
import { site } from "#lib/site.js";
import type { RequestHandler } from "./$types";

export const prerender = true;

const staticPages = [
  { path: "/", priority: "1.00" },
  { path: "/blog", priority: "0.80" },
  { path: "/assets/petersen_et_al_glucose_monitoring.pdf", priority: "0.80" },
  { path: "/assets/reed_pv_review.pdf", priority: "0.80" },
  { path: "/assets/reed_pv_poster.pdf", priority: "0.80" },
];

export const GET: RequestHandler = () => {
  const urls = [
    ...staticPages.map(
      ({ path, priority }) => `  <url>
    <loc>${site.url}${path}</loc>
    <priority>${priority}</priority>
  </url>`,
    ),
    ...posts.map(
      (post) => `  <url>
    <loc>${site.url}/blog/${post.slug}</loc>
    <lastmod>${post.date}</lastmod>
    <priority>0.60</priority>
  </url>`,
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
