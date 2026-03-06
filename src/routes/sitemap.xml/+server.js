import { client } from '$lib/sanity';

export async function GET() {
	const [articles, tags, contentPages, facilities] = await Promise.all([
		client.fetch(`*[_type == "article"]{slug, _updatedAt}`),
		client.fetch(`*[_type == "tag"]{slug, _updatedAt}`),
		client.fetch(`*[_type == "content"]{slug, _updatedAt}`),
		client.fetch(`*[_type == "facility"]{code, _updatedAt}`)
	]);

	const baseUrl = 'https://openelectricity.org.au';

	const staticPages = [
		'',
		'/about',
		'/analysis',
		'/scenarios',
		'/facilities',
		'/records',
		'/newsletter'
	];

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${staticPages
			.map(
				(page) => `
    <url>
        <loc>${baseUrl}${page}</loc>
        <changefreq>daily</changefreq>
        <priority>0.8</priority>
    </url>`
			)
			.join('')}
    ${articles
			.map(
				(article) => `
    <url>
        <loc>${baseUrl}/analysis/${article.slug.current}</loc>
        <lastmod>${new Date(article._updatedAt).toISOString()}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>
    </url>`
			)
			.join('')}
    ${tags
			.map(
				(tag) => `
    <url>
        <loc>${baseUrl}/analysis/tags/${tag.slug.current}</loc>
        <lastmod>${new Date(tag._updatedAt).toISOString()}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.6</priority>
    </url>`
			)
			.join('')}
    ${contentPages
			.map(
				(page) => `
    <url>
        <loc>${baseUrl}/content/${page.slug.current}</loc>
        <lastmod>${new Date(page._updatedAt).toISOString()}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.5</priority>
    </url>`
			)
			.join('')}
    ${facilities
			.map(
				(facility) => `
    <url>
        <loc>${baseUrl}/facility/${facility.code}</loc>
        <lastmod>${new Date(facility._updatedAt).toISOString()}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.5</priority>
    </url>`
			)
			.join('')}
</urlset>`.trim();

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
}
