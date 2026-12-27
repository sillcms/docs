// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://sill-docs-4am.pages.dev',
	integrations: [
		starlight({
			title: 'Sill',
			description: 'Documentation for Sill, a self-hosted, open-source CMS built as one Go binary and an Astro front end.',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/sillcms/sill' }],
			editLink: { baseUrl: 'https://github.com/sillcms/docs/edit/main/' },
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'Introduction', slug: 'start-here/introduction' },
						{ label: 'Install with Docker', slug: 'start-here/install-with-docker' },
						{ label: 'First site', slug: 'start-here/first-site' },
					],
				},
				{ label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
				{ label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
				{ label: 'API', items: [{ autogenerate: { directory: 'api' } }] },
			],
		}),
	],
});
