import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const site = context.site!.toString().replace(/\/$/, '');
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  const staticPages = ['', '/blog', '/projects'];
  const postPages = posts.map((p) => `/blog/${p.slug}`);

  // Collect all unique tags
  const tags = [...new Set(posts.flatMap((p) => p.data.tags))];
  const tagPages = tags.map((t) => `/blog/tag/${t}`);

  const allUrls = [...staticPages, ...postPages, ...tagPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (url) => `  <url>
    <loc>${site}${url}/</loc>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
