export const siteConfig = {
	// --- Your site -------------------------------------------------------------
	title: 'Jessica Pietsch',
	description: 'Content Designer | GLAMR Professional | Digital Strategist | Founder of PaxMesh',
	author: 'Jessica Pietsch',

	// Where this site is published, in full and without a trailing slash.
	url: 'https://vicrpr9.github.io/portfolio',

	// Interface language: 'en' or 'fr' (see src/lib/i18n.js to add one)
	locale: 'en',

	// --- Navigation and links --------------------------------------------------
	navigation: [
		{ name: 'nav.home', href: '/' },
		{ name: 'nav.about', href: '/about' },
		{ name: 'nav.projects', href: '/projects' },
		{ name: 'nav.list', href: '/list' },
		{ name: 'nav.map', href: '/map' }
	],

	// Shown as icons in the footer.
	socialLinks: {
		github: 'https://github.com/vicrpr9/portfolio',
		linkedin: 'https://www.linkedin.com/in/jesspietsch'
	},

	// --- Sharing and images ----------------------------------------------------
	ogImage: '/og.jpg',

	images: {
		optimizeOnBuild: true
	},

	// --- Typeface --------------------------------------------------------------
	font: {
		url: 'https://fonts.bunny.net/css?family=ibm-plex-sans:400,400i,600&display=swap',
		family: "'IBM Plex Sans', sans-serif"
	},

	// --- Lightbox --------------------------------------------------------------
	lightbox: {
		hideControlsDelay: 3000,
		showExtendedMetadata: true
	}
};
