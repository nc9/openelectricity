import { client } from '$lib/sanity';

export async function GET() {
	const [articles, tags, contentPages] = await Promise.all([
		client.fetch('*[_type == "article"]{ "slug": slug.current, _updatedAt }'),
		client.fetch('*[_type == "tag"]{ "slug": slug.current }'),
		client.fetch('*[_type == "content"]{ "slug": slug.current }')
	]);

	const pages = [
		{ path: '', priority: '1.0' },
		{ path: '/about', priority: '0.8' },
		{ path: '/facilities', priority: '0.8' },
		{ path: '/records', priority: '0.8' },
		{ path: '/scenarios', priority: '0.8' },
		{ path: '/analysis', priority: '0.8' },
		{ path: '/data-tracker', priority: '0.7' }
	];

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
	.map(
		(page) => `  <url>
    <loc>https://openelectricity.org.au${page.path}</loc>
    <changefreq>daily</changefreq>
    <priority>${page.priority}</priority>
  </url>`
	)
	.join('\n')}
${articles
	.map(
		(article) => `  <url>
    <loc>https://openelectricity.org.au/analysis/${article.slug}</loc>
    <lastmod>${article._updatedAt ? article._updatedAt.split('T')[0] : new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`
	)
	.join('\n')}
${tags
	.map(
		(tag) => `  <url>
    <loc>https://openelectricity.org.au/analysis/tags/${tag.slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.5</priority>
  </url>`
	)
	.join('\n')}
${contentPages
	.map(
		(content) => `  <url>
    <loc>https://openelectricity.org.au/content/${content.slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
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
