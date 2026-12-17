import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://himihiromu.github.io',
	base: '/job-career',
	trailingSlash: 'never',
	output: 'static',
	integrations: [
		starlight({
			title: '自己紹介',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/himihiromu/job-career' },
				{ icon: 'x.com', label: 'X', href: 'https://x.com/IT12921265' },
				{
					icon: 'discord',
					label: 'Discord',
					href: 'https://discordapp.com/users/404351600719822849',
				},
			],
			sidebar: [
				{ label: '初めに', link: '/intro/' },
				{
					label: '自己紹介',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: '自己紹介', slug: 'self-introduction' },
						{ label: 'スキル・利用歴', slug: 'skills' },
						{ label: '資格', slug: 'qualifications' },
					],
				},
				{
					label: '学生時代',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: '学歴', slug: 'academic' },
						{ label: 'アルバイト', slug: 'academic/part-time-job' },
					],
				},
				{
					label: '職歴',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: '職歴', slug: 'job-career' },
					],
				},
				{ label: '個人活動・制作物', slug: 'projects' },
			],
			customCss: ['./src/tailwind.css'],
			tableOfContents: {
				minHeadingLevel: 1,
				maxHeadingLevel: 4,
			},
		}),
	],
	vite: { plugins: [tailwindcss()] },
});
