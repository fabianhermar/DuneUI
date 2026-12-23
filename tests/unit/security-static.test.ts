import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()

function collectSourceFiles(dir: string, acc: string[] = []): string[] {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name)
		if (entry.isDirectory()) {
			if (entry.name === 'snippets') continue
			collectSourceFiles(full, acc)
		} else if (/\.(astro|ts|tsx|js|jsx)$/.test(entry.name)) {
			acc.push(full)
		}
	}
	return acc
}

function parseCloudflareHeaders(content: string): Map<string, Map<string, string>> {
	const rules = new Map<string, Map<string, string>>()
	let currentPath: string | null = null

	for (const rawLine of content.split(/\r?\n/)) {
		const trimmed = rawLine.trim()
		if (!trimmed || trimmed.startsWith('#')) continue

		if (!/^\s/.test(rawLine)) {
			currentPath = trimmed
			if (!rules.has(currentPath)) {
				rules.set(currentPath, new Map())
			}
		} else if (currentPath) {
			const colonIdx = trimmed.indexOf(':')
			if (colonIdx !== -1) {
				const key = trimmed.slice(0, colonIdx).trim().toLowerCase()
				const value = trimmed.slice(colonIdx + 1).trim()
				rules.get(currentPath)!.set(key, value)
			}
		}
	}

	return rules
}

describe('Static security baseline', () => {
	it('configures production HTTP security headers in Cloudflare public/_headers', () => {
		const headersPath = path.join(ROOT, 'public/_headers')
		assert.ok(fs.existsSync(headersPath), 'public/_headers must exist for Cloudflare security headers')

		const rules = parseCloudflareHeaders(fs.readFileSync(headersPath, 'utf8'))
		const globalHeaders = rules.get('/*')
		assert.ok(globalHeaders, 'public/_headers must define a global /* rule')

		assert.equal(globalHeaders.get('x-content-type-options'), 'nosniff')
		assert.ok(globalHeaders.get('x-frame-options'), 'X-Frame-Options header is required')
		assert.ok(globalHeaders.get('referrer-policy'), 'Referrer-Policy header is required')
		assert.ok(globalHeaders.get('permissions-policy'), 'Permissions-Policy header is required')
		assert.ok(
			String(globalHeaders.get('strict-transport-security') || '').includes('max-age='),
			'Strict-Transport-Security header is required'
		)
		const csp = String(globalHeaders.get('content-security-policy') || '')
		assert.ok(csp.includes("default-src 'self'"), 'Content-Security-Policy header is required')
		assert.ok(csp.includes("object-src 'none'"), 'CSP must block plugins via object-src')
		assert.ok(csp.includes("frame-ancestors 'self'"), 'CSP must restrict frame-ancestors')
		assert.ok(
			globalHeaders.get('cross-origin-opener-policy'),
			'Cross-Origin-Opener-Policy header is required'
		)

		const securityTxtHeaders = rules.get('/.well-known/security.txt')
		assert.equal(
			securityTxtHeaders?.get('content-type'),
			'text/plain; charset=utf-8',
			'/.well-known/security.txt must specify text/plain; charset=utf-8'
		)
	})

	it('configures Cloudflare Workers deployment, redirects, and removes vercel.json', () => {
		assert.ok(!fs.existsSync(path.join(ROOT, 'vercel.json')), 'vercel.json should be removed')

		const redirectsPath = path.join(ROOT, 'public/_redirects')
		assert.ok(fs.existsSync(redirectsPath), 'public/_redirects must exist')
		const redirectsBody = fs.readFileSync(redirectsPath, 'utf8')
		assert.match(redirectsBody, /^\/security\.txt\s+\/\.well-known\/security\.txt\s+301$/m)

		const wranglerPath = path.join(ROOT, 'wrangler.jsonc')
		assert.ok(fs.existsSync(wranglerPath), 'wrangler.jsonc must exist')
		const wranglerConfig = JSON.parse(fs.readFileSync(wranglerPath, 'utf8'))
		assert.equal(wranglerConfig.assets?.directory, './dist')
		assert.equal(wranglerConfig.assets?.not_found_handling, '404-page')
		assert.equal(wranglerConfig.observability?.enabled, true)
		assert.equal(wranglerConfig.observability?.traces?.enabled, true)
		assert.ok(Array.isArray(wranglerConfig.assets?.run_worker_first))
		assert.ok(wranglerConfig.assets.run_worker_first.includes('/u/s.js'))
		assert.ok(wranglerConfig.assets.run_worker_first.includes('/api/beacon'))
	})

	it('publishes a valid security.txt (RFC 9116)', () => {
		const file = path.join(ROOT, 'public/.well-known/security.txt')
		assert.ok(fs.existsSync(file), 'public/.well-known/security.txt must exist')
		const body = fs.readFileSync(file, 'utf8')
		assert.match(body, /^Contact:\s+\S+/m)
		const expires = body.match(/^Expires:\s+(\S+)/m)
		assert.ok(expires, 'Expires field is required')
		assert.ok(new Date(expires[1]).getTime() > Date.now(), 'security.txt has expired')
	})

	it('sandboxes ComponentPreview iframes without popups or top-level navigation', () => {
		const previewSrc = fs.readFileSync(
			path.join(ROOT, 'src/modules/core/components/ComponentPreview.tsx'),
			'utf8'
		)
		const match = previewSrc.match(/sandbox="([^"]+)"/)
		assert.ok(match, 'ComponentPreview iframe must declare a sandbox attribute')
		const tokens = new Set(match[1].split(/\s+/))
		assert.ok(!tokens.has('allow-top-navigation'), 'iframe must not allow top-level navigation')
		assert.ok(!tokens.has('allow-popups'), 'iframe must not allow popups')
		assert.ok(!tokens.has('allow-modals'), 'iframe must not allow blocking modals')
	})

	it('enforces rel="noopener noreferrer" on all target="_blank" links and forbids insecure http:// URLs', () => {
		const files = collectSourceFiles(path.join(ROOT, 'src'))
		const violations: string[] = []

		for (const file of files) {
			const relPath = path.relative(ROOT, file)
			const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/)

			lines.forEach((line, idx) => {
				if (/http:\/\//i.test(line) && !/www\.w3\.org|localhost/i.test(line)) {
					violations.push(`Insecure http:// URL in ${relPath}:${idx + 1}`)
				}

				if (/target\s*=\s*['"]_blank['"]/i.test(line)) {
					const context = lines
						.slice(Math.max(0, idx - 2), Math.min(lines.length, idx + 3))
						.join(' ')
					if (!/noopener/.test(context) || !/noreferrer/.test(context)) {
						violations.push(`target="_blank" missing noopener noreferrer in ${relPath}:${idx + 1}`)
					}
				}
			})
		}

		assert.deepEqual(violations, [])
	})
})
