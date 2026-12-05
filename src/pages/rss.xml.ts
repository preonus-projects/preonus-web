import { getContainerRenderer as mdxRenderer } from '@astrojs/mdx/container-renderer';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { getCollection, render } from 'astro:content';
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import {
	resolveBlogImage,
	resolveCoverImage,
	resolveSocialImage,
} from '~/content/blog/_resolveImage.js';

function sortPosts(a: { data: { publishDate: Date } }, b: { data: { publishDate: Date } }) {
	return Number(b.data.publishDate) - Number(a.data.publishDate);
}

function formatDate(date: Date) {
	const copy = new Date(date);
	copy.setUTCHours(0, 0, 0, 0);
	return copy;
}

function getMimeType(url: string): string {
	const lower = url.toLowerCase().split('?')[0];
	if (lower.endsWith('.svg')) return 'image/svg+xml';
	if (lower.endsWith('.png')) return 'image/png';
	if (lower.endsWith('.webp')) return 'image/webp';
	if (lower.endsWith('.avif')) return 'image/avif';
	return 'image/jpeg';
}

function escapeXmlAttr(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/"/g, '&quot;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

function absolutizeHtmlUrls(html: string, siteUrl: string): string {
	return html.replace(/(src|href)=["'](\/[^"']*)["']/gi, (_, attr: string, path: string) => {
		const absolute = new URL(path, siteUrl).href;
		return `${attr}="${absolute}"`;
	});
}

export const GET: APIRoute = async (context) => {
	const siteUrl = (context.site as URL | undefined)?.href ?? 'https://preonus.netlify.app/';
	const unsortedPosts = await getCollection('blog');
	const posts = unsortedPosts.sort((a, b) => sortPosts(a, b));
	const renderers = await loadRenderers([mdxRenderer()]);
	const container = await AstroContainer.create({ renderers });

	const items = await Promise.all(
		posts.map(async (item) => {
			const { Content } = await render(item);
			const rawHtml = await container.renderToString(Content);
			const htmlContent = absolutizeHtmlUrls(rawHtml, siteUrl);

			const resolvedImage =
				(await resolveCoverImage(item)) ||
				(await resolveSocialImage(item)) ||
				(await resolveBlogImage(item.data.headerImage));

			const imageSrc = resolvedImage?.src
				? new URL(resolvedImage.src, siteUrl).href
				: new URL('/og/blog.png', siteUrl).href;

			const mimeType = getMimeType(imageSrc);
			const escapedImageUrl = escapeXmlAttr(imageSrc);
			const customData = [
				`<media:content url="${escapedImageUrl}" medium="image" type="${mimeType}" />`,
				`<enclosure url="${escapedImageUrl}" type="${mimeType}" length="0" />`,
			].join('');

			return {
				title: item.data.title,
				description: item.data.description,
				link: `/blog/${item.id}/`,
				pubDate: formatDate(item.data.publishDate),
				categories: ['Preonus', 'Java', 'Dependency Injection', 'AOT', 'GraalVM'],
				content: htmlContent,
				customData,
			};
		}),
	);

	return rss({
		title: 'The Preonus Blog',
		description:
			'Engineering deep-dives, build-time dependency injection, AOT compilation, and updates from Preonus.',
		site: siteUrl,
		xmlns: {
			content: 'http://purl.org/rss/1.0/modules/content/',
			media: 'http://search.yahoo.com/mrss/',
		},
		items,
	});
};
