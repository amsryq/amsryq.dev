import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection("blog");
  const paths = ["/"];
  if (posts.length) {
    paths.push("/blog/", ...posts.map(({ id }) => `/blog/${id}/`));
  }

  const entries = paths.map((path) => {
    const url = new URL(path, site).href.replaceAll("&", "&amp;");
    return `  <url><loc>${url}</loc></url>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>`, { headers: { "Content-Type": "application/xml" } });
};
