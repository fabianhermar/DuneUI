// @ts-check
import { defineConfig } from "astro/config";


import react from "@astrojs/react";

import tailwindcss from "@tailwindcss/vite";

import mdx from '@astrojs/mdx'

import sitemap from '@astrojs/sitemap'

import vercel from '@astrojs/vercel'

// https://astro.build/config
export default defineConfig({
	site: 'https://duneui.com',
	integrations: [react(), mdx(), sitemap()],
	adapter: vercel(),
	output: 'static',
	vite: {
		plugins: [tailwindcss()]
	}
})
