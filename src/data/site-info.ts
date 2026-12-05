export type SocialLink = {
	/** Longer descriptive label, e.g. `"Go to Preonus' GitHub repo"` */
	text: string;
	/** Short label with the name of the platform, e.g. `"GitHub"` */
	label: string;
	/** Icon name for use with `astro-icon`, e.g. `"social/github"`. */
	icon: string;
	/** URL for our profile on the external platform. */
	href: string;
	/** Platform ID, e.g. `"github"`. */
	platform: string;
	/** Whether this platform should be linked in the site header */
	showInHeader?: boolean;
};

type SiteInfo = {
	name: string;
	title: string;
	description: string;
	keywords: string[];
	image: {
		src: string;
		alt: string;
	};
	socialLinks: SocialLink[];
};

const siteInfo: SiteInfo = {
	name: 'Preonus',
	title: 'Build-Time Dependency Injection Framework for Java & Kotlin',
	description:
		'Preonus is an open-source build-time dependency injection (DI) and Ahead-Of-Time (AOT) compilation framework for instant-startup Java, Kotlin, and GraalVM native image applications.',
	keywords: [
		'Preonus',
		'Preonus framework',
		'Preonus Java',
		'Preonus DI',
		'preonus.netlify.app',
		'build-time dependency injection',
		'Java dependency injection framework',
		'Kotlin dependency injection',
		'AOT compilation Java',
		'GraalVM native image framework',
		'zero reflection DI',
		'Jakarta Inject',
		'annotation processing DI',
		'Korus',
		'Vinit Shinde',
	],
	image: {
		src: '/og/social.png',
		alt: 'Preonus - Build-Time Dependency Injection Framework for Java & Kotlin',
	},
	socialLinks: [
		{
			platform: 'github',
			icon: 'social/github',
			label: 'GitHub',
			text: "Go to Preonus' GitHub repo",
			href: 'https://github.com/preonus-projects/preonus-web',
			showInHeader: true,
		},
		{
			platform: 'linkedin',
			icon: 'social/linkedin',
			label: 'LinkedIn',
			text: 'Follow Preonus on LinkedIn',
			href: 'https://www.linkedin.com/company/preonus',
			showInHeader: true,
		},
	],
};

export default siteInfo;
