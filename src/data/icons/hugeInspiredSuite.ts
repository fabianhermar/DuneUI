import type { SvgIconItem } from './types'

/**
 * Curated 25-icon expansion inspired by Hugeicons' rounded 24x24 geometric craft,
 * spanning Designers, Developers, Photographers, Everyday Users, and General Public.
 * Every glyph is engineered with clean outline, duotone body, and inner/outer accent
 * separation for Stroke, Duotone, Two-Tone, Solid (<mask> cutouts), and Solid Duo.
 */
export const HUGE_INSPIRED_SUITE_ICONS: SvgIconItem[] = [
	// ─── 1. DESIGNERS (5) ────────────────────────────────────────────────────────
	{
		name: 'ease-curve',
		category: 'Design',
		tags: 'motion bezier easing animation timing curve prototype',
		outlinePaths: ['M4 19C9 19 9 5 20 5', 'M4 19h5.5', 'M20 5h-5.5'],
		accentPaths: [
			'M11 20.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
			'M13 6.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
			'M4 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
			'M20 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z'
		],
		duotonePaths: [
			'M11 20.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
			'M13 6.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z'
		]
	},
	{
		name: 'keyframe-diamond',
		category: 'Design',
		tags: 'timeline animation keyframe motion align video',
		outlinePaths: [
			'M12 5.2 18.8 12 12 18.8 5.2 12 12 5.2Z',
			'M2.5 12h2.7',
			'M18.8 12h2.7'
		],
		accentPaths: ['M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z'],
		duotonePaths: ['M12 5.2 18.8 12 12 18.8 5.2 12 12 5.2Z']
	},
	{
		name: 'distribute-horizontal',
		category: 'Design',
		tags: 'spacing layout align distribute figma auto-layout',
		outlinePaths: [
			'M4 4v16',
			'M20 4v16',
			'M9 7h6a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 15 17H9a1.5 1.5 0 0 1-1.5-1.5v-7A1.5 1.5 0 0 1 9 7Z'
		],
		accentPaths: ['M12 10v4'],
		duotonePaths: [
			'M9 7h6a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 15 17H9a1.5 1.5 0 0 1-1.5-1.5v-7A1.5 1.5 0 0 1 9 7Z'
		]
	},
	{
		name: 'prism-spectrum',
		category: 'Design',
		tags: 'optics color light refraction rainbow dispersion',
		outlinePaths: [
			'M11 4.5 4.2 18.2A1.2 1.2 0 0 0 5.3 20h11.4a1.2 1.2 0 0 0 1.1-1.8L11 4.5Z',
			'M2 13.5 6.8 12'
		],
		accentPaths: ['M15.4 12.2 21.5 9.5', 'M16.2 14 22 14', 'M17 15.8 21.5 18.5'],
		duotonePaths: [
			'M11 4.5 4.2 18.2A1.2 1.2 0 0 0 5.3 20h11.4a1.2 1.2 0 0 0 1.1-1.8L11 4.5Z'
		]
	},
	{
		name: 'artboard-frame',
		category: 'Design',
		tags: 'canvas bleed print crop marks layout design',
		outlinePaths: [
			'M7 7h10v10H7V7Z',
			'M7 3v2',
			'M17 3v2',
			'M7 19v2',
			'M17 19v2',
			'M3 7h2',
			'M19 7h2',
			'M3 17h2',
			'M19 17h2'
		],
		accentPaths: ['M10 12h4', 'M12 10v4'],
		duotonePaths: ['M7 7h10v10H7V7Z']
	},

	// ─── 2. DEVELOPERS / PROGRAMMERS (5) ─────────────────────────────────────────
	{
		name: 'serverless-fn',
		category: 'Development',
		tags: 'lambda cloud function edge worker compute aws',
		outlinePaths: [
			'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z'
		],
		accentPaths: ['M8.5 8h2l4.5 8.5h1.5', 'M11.6 12.2 8.5 16.5'],
		duotonePaths: [
			'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z'
		]
	},
	{
		name: 'git-conflict',
		category: 'Development',
		tags: 'merge collision branch error version control vcs',
		outlinePaths: [
			'M6 8.2v7.6',
			'M6 8.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z',
			'M6 20.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z',
			'M18 20.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z',
			'M18 15.8v-3.6',
			'M8.2 6h4.2'
		],
		accentPaths: ['m15.5 4.2 5 5', 'm20.5 4.2-5 5'],
		duotonePaths: [
			'M6 8.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z',
			'M6 20.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z',
			'M18 20.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z'
		]
	},
	{
		name: 'git-pr-draft',
		category: 'Development',
		tags: 'pull request wip draft review branch github',
		outlinePaths: [
			'M6 8.2v7.6',
			'M6 8.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z',
			'M6 20.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z',
			'M18 20.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z'
		],
		accentPaths: ['M11.5 6h2.2', 'M16.4 6.5A2.2 2.2 0 0 1 18 8.6', 'M18 11.4v2.1'],
		duotonePaths: [
			'M6 8.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z',
			'M6 20.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z',
			'M18 20.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z'
		]
	},
	{
		name: 'database-bolt',
		category: 'Development',
		tags: 'fast query sql cache redis performance lightning',
		outlinePaths: [
			'M4 6.5c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3Z',
			'M4 6.5v11c0 1.66 3.58 3 8 3 .7 0 1.38-.03 2.02-.1',
			'M20 6.5V11',
			'M4 12c0 1.5 2.9 2.74 6.7 2.96'
		],
		accentPaths: ['M18.5 12.5 15 17h3.2l-1.2 4 4-4.8h-3l.5-3.7Z'],
		duotonePaths: ['M4 6.5c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3Z']
	},
	{
		name: 'ci-pipeline',
		category: 'Development',
		tags: 'devops workflow build test deploy stages automation',
		outlinePaths: [
			'M5 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
			'M12 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
			'M19 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
			'M7.5 11.5h2',
			'M14.5 11.5h2'
		],
		accentPaths: ['M12 5v2', 'M12 16v3', 'm10 18 2 2 2-2'],
		duotonePaths: [
			'M5 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
			'M12 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
			'M19 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z'
		]
	},

	// ─── 3. PHOTOGRAPHERS (5) ────────────────────────────────────────────────────
	{
		name: 'camera-lens',
		category: 'Media',
		tags: 'photography optics glass prime zoom dslr mirrorless',
		outlinePaths: [
			'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17Z',
			'M12 2v1.5',
			'M12 20.5V22',
			'M2 12h1.5',
			'M20.5 12H22'
		],
		accentPaths: [
			'M12 6.8a5.2 5.2 0 0 1 0 10.4',
			'M12 17.2a5.2 5.2 0 0 1 0-10.4',
			'M9.8 10.4a2.8 2.8 0 0 1 2.8-1.6'
		],
		duotonePaths: ['M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17Z']
	},
	{
		name: 'camera-tripod',
		category: 'Media',
		tags: 'photography studio stand mount rig stabilizer video',
		outlinePaths: [
			'M6 5h12a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 18 13H6a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 6 5Z',
			'M9.5 5 10.6 3.4h2.8L14.5 5',
			'M12 13v8',
			'M10 13 6 21',
			'M14 13l4 8'
		],
		accentPaths: ['M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'],
		duotonePaths: [
			'M6 5h12a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 18 13H6a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 6 5Z'
		]
	},
	{
		name: 'film-roll',
		category: 'Media',
		tags: 'analog 35mm photography canister retro negative cinema',
		outlinePaths: [
			'M5 6h8a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 13 20H5a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 5 6Z',
			'M7 6V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2',
			'M14.5 9H19a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 19 18h-4.5'
		],
		accentPaths: ['M7.5 10.5v5', 'M10.5 10.5v5', 'M17.5 12h.01', 'M17.5 15h.01'],
		duotonePaths: [
			'M5 6h8a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 13 20H5a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 5 6Z'
		]
	},
	{
		name: 'focus-reticle',
		category: 'Media',
		tags: 'autofocus af viewfinder metering photography target',
		outlinePaths: [
			'M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8',
			'M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8',
			'M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16',
			'M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16'
		],
		accentPaths: ['M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M12 7v2', 'M12 15v2', 'M7 12h2', 'M15 12h2'],
		duotonePaths: ['M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z']
	},
	{
		name: 'exposure-dial',
		category: 'Media',
		tags: 'photography ev brightness compensation raw lightroom',
		outlinePaths: [
			'M5 3.5h14a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Z',
			'M19.5 4.5 4.5 19.5'
		],
		accentPaths: ['M7 8.5h3.5', 'M8.75 6.75v3.5', 'M13.5 16h3.5'],
		duotonePaths: ['M20.5 4.5V19a1.5 1.5 0 0 1-1.5 1.5H4.5L20.5 4.5Z']
	},

	// ─── 4. EVERYDAY USERS (5) ───────────────────────────────────────────────────
	{
		name: 'kettlebell',
		category: 'Lifestyle',
		tags: 'fitness gym workout strength training health exercise',
		outlinePaths: [
			'M8.5 9.2V7a3.5 3.5 0 0 1 7 0v2.2',
			'M8 9.2h8c2.3 1.2 3.8 3.6 3.8 6.4 0 2.1-.9 4-2.5 4.9H6.7c-1.6-.9-2.5-2.8-2.5-4.9 0-2.8 1.5-5.2 3.8-6.4Z'
		],
		accentPaths: ['M7.6 15.8a4.6 4.6 0 0 1 2.9-3.9'],
		duotonePaths: [
			'M8 9.2h8c2.3 1.2 3.8 3.6 3.8 6.4 0 2.1-.9 4-2.5 4.9H6.7c-1.6-.9-2.5-2.8-2.5-4.9 0-2.8 1.5-5.2 3.8-6.4Z'
		]
	},
	{
		name: 'rolling-pin',
		category: 'Lifestyle',
		tags: 'baking kitchen cooking dough recipe home food',
		outlinePaths: [
			'M18.4 5.6c-1.4-1.4-2.7-1.9-3.8-.8L4.8 14.6c-1.1 1.1-.6 2.4.8 3.8s2.7 1.9 3.8.8l9.8-9.8c1.1-1.1.6-2.4-.8-3.8Z'
		],
		accentPaths: [
			'M19.1 6.1c.9-.4 1.9-1 2.4-1.5a1.5 1.5 0 0 0-2.1-2.1c-.5.5-1.1 1.5-1.5 2.4',
			'M6.1 19.1c-.4.9-1 1.9-1.5 2.4a1.5 1.5 0 0 1-2.1-2.1c.5-.5 1.5-1.1 2.4-1.5',
			'M8.5 13.5 13.5 8.5'
		],
		duotonePaths: [
			'M18.4 5.6c-1.4-1.4-2.7-1.9-3.8-.8L4.8 14.6c-1.1 1.1-.6 2.4.8 3.8s2.7 1.9 3.8.8l9.8-9.8c1.1-1.1.6-2.4-.8-3.8Z'
		]
	},
	{
		name: 'savings-jar',
		category: 'Commerce',
		tags: 'money budget finance jar deposit personal savings',
		outlinePaths: [
			'M8.5 8.5h7l1.8 2a2.5 2.5 0 0 1 .7 1.7V18a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 18v-5.8a2.5 2.5 0 0 1 .7-1.7l1.8-2Z',
			'M7.5 8.5h9'
		],
		accentPaths: [
			'M12 6.5a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2Z',
			'M12 11.8v5',
			'm9.8 14.6 2.2 2.2 2.2-2.2'
		],
		duotonePaths: [
			'M8.5 8.5h7l1.8 2a2.5 2.5 0 0 1 .7 1.7V18a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 18v-5.8a2.5 2.5 0 0 1 .7-1.7l1.8-2Z'
		]
	},
	{
		name: 'smart-lock',
		category: 'Security',
		tags: 'door keypad home security iot pin access',
		outlinePaths: [
			'M7 3.5h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z'
		],
		accentPaths: [
			'M9.5 8h.01',
			'M12 8h.01',
			'M14.5 8h.01',
			'M9.5 11h.01',
			'M12 11h.01',
			'M14.5 11h.01',
			'M12 16.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z'
		],
		duotonePaths: [
			'M7 3.5h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z'
		]
	},
	{
		name: 'plant-pot',
		category: 'Lifestyle',
		tags: 'houseplant gardening nature eco wellness indoor home',
		outlinePaths: [
			'M7 13h10l-1.3 6.5a1.5 1.5 0 0 1-1.5 1.2H9.8a1.5 1.5 0 0 1-1.5-1.2L7 13Z',
			'M12 13V8'
		],
		accentPaths: [
			'M12 9.5C12 6.5 9.5 4.5 6.5 4.5c0 3 2 5 5.5 5Z',
			'M12 10.5c0-3 2.5-5 5.5-5 0 3-2 5-5.5 5Z'
		],
		duotonePaths: ['M7 13h10l-1.3 6.5a1.5 1.5 0 0 1-1.5 1.2H9.8a1.5 1.5 0 0 1-1.5-1.2L7 13Z']
	},

	// ─── 5. GENERAL PUBLIC (5) ───────────────────────────────────────────────────
	{
		name: 'ev-charger',
		category: 'Navigation',
		tags: 'electric vehicle charging station mobility car green',
		outlinePaths: [
			'M5 4.5h8a2 2 0 0 1 2 2V20H3V6.5a2 2 0 0 1 2-2Z',
			'M2 20h14',
			'M15 9h2a2 2 0 0 1 2 2v4.5a2 2 0 0 0 2 2V9.5l-1.5-1.5'
		],
		accentPaths: ['M9.5 8.5 7 12.5h2.5L8.5 16l3-4.2H9l.5-3.3Z'],
		duotonePaths: ['M5 4.5h8a2 2 0 0 1 2 2V20H3V6.5a2 2 0 0 1 2-2Z']
	},
	{
		name: 'first-aid-kit',
		category: 'Lifestyle',
		tags: 'medical emergency health safety civic kit ambulance',
		outlinePaths: [
			'M4.5 7.5h15A2 2 0 0 1 21.5 9.5v9a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z',
			'M9 7.5V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2'
		],
		accentPaths: ['M12 11v6', 'M9 14h6'],
		duotonePaths: [
			'M4.5 7.5h15A2 2 0 0 1 21.5 9.5v9a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z'
		]
	},
	{
		name: 'ear-off',
		category: 'Users',
		tags: 'accessibility deaf hard of hearing audio inclusive a11y',
		outlinePaths: [
			'M6 8.5a6.5 6.5 0 0 1 12.5-1.6',
			'M18.4 11.4c-.1 2.4-1.8 3.5-2.5 5-.6 1.4-1.4 3.1-3.3 3.1-1.6 0-2.7-1-2.9-2.4',
			'M6 11.5c0 1.4.5 2.5 1.3 3.4',
			'M10.5 8.8a2.5 2.5 0 0 1 4.4 1.6c0 1.1-.7 1.7-1.4 2.4'
		],
		accentPaths: ['m3 3 18 18'],
		duotonePaths: []
	},
	{
		name: 'geo-fence',
		category: 'Navigation',
		tags: 'zone boundary location gps transit alert perimeter',
		outlinePaths: [
			'M12 3a4.5 4.5 0 0 1 4.5 4.5c0 3.2-4.5 7.5-4.5 7.5s-4.5-4.3-4.5-7.5A4.5 4.5 0 0 1 12 3Z',
			'M20 16.5c0 2.2-3.6 4-8 4s-8-1.8-8-4c0-1.4 1.4-2.6 3.5-3.3',
			'M16.5 13.2c2.1.7 3.5 1.9 3.5 3.3'
		],
		accentPaths: ['M12 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z'],
		duotonePaths: ['M12 3a4.5 4.5 0 0 1 4.5 4.5c0 3.2-4.5 7.5-4.5 7.5s-4.5-4.3-4.5-7.5A4.5 4.5 0 0 1 12 3Z']
	},
	{
		name: 'solar-panel',
		category: 'Time & Weather',
		tags: 'renewable clean energy eco electricity sun power',
		outlinePaths: [
			'M5.5 9h13l2 8.5h-17L5.5 9Z',
			'M12 17.5V21',
			'M8.5 21h7'
		],
		accentPaths: [
			'M12 9v8.5',
			'M4.5 13.2h15',
			'M12 3v2',
			'm6.5 4.5 1.2 1.2',
			'm17.5 4.5-1.2 1.2'
		],
		duotonePaths: ['M5.5 9h13l2 8.5h-17L5.5 9Z']
	}
]
