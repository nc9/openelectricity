import { client } from '$lib/sanity';

export async function GET() {
	const articles = await client.fetch(`*[_type == "article"]{ "slug": slug.current }`);
	const tags = await client.fetch(`*[_type == "tag"]{ "slug": slug.current }`);
	const contentPages = await client.fetch(`*[_type == "content"]{ "slug": slug.current }`);

	const pages = [
		'',
		'/about',
		'/facilities',
		'/newsletter',
		'/records',
		'/scenarios',
		'/data-tracker',
		'/records-checker',
		...articles.map((a) => `/analysis/${a.slug}`),
		...tags.map((t) => `/analysis/tags/${t.slug}`),
		...contentPages.map((c) => `/content/${c.slug}`)
	];

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
	.map(
		(page) => `  <url>
    <loc>https://openelectricity.org.au${page}</loc>
    <changefreq>weekly</changefreq>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
  </url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'max-age=3600'
		}
	});
}
