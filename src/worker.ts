const ANALYTICS_PROXY_ROUTES: Record<
	string,
	{ target: string; allowedMethods: readonly string[] }
> = {
	'/u/s.js': {
		target: 'https://umbral.boxode.org/beacon.js',
		allowedMethods: ['GET', 'HEAD']
	},
	'/api/beacon': {
		target: 'https://umbral.boxode.org/api/beacon',
		allowedMethods: ['POST', 'OPTIONS', 'GET', 'HEAD']
	}
}

const FORWARDED_REQUEST_HEADERS = [
	'accept',
	'accept-language',
	'content-type',
	'if-modified-since',
	'if-none-match',
	'origin',
	'referer',
	'user-agent'
] as const

const WORKER_SECURITY_HEADERS: Record<string, string> = {
	'X-Content-Type-Options': 'nosniff',
	'X-Frame-Options': 'SAMEORIGIN',
	'Referrer-Policy': 'strict-origin-when-cross-origin',
	'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
	'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
	'X-DNS-Prefetch-Control': 'on',
	'Cross-Origin-Opener-Policy': 'same-origin'
}

function applySecurityHeaders(headers: Headers): void {
	for (const [key, value] of Object.entries(WORKER_SECURITY_HEADERS)) {
		headers.set(key, value)
	}
}

async function proxyAnalytics(
	request: Request,
	targetUrl: string,
	allowedMethods: readonly string[]
): Promise<Response> {
	if (!allowedMethods.includes(request.method)) {
		const headers = new Headers({ Allow: allowedMethods.join(', ') })
		applySecurityHeaders(headers)
		return new Response('Method Not Allowed', { status: 405, headers })
	}

	const incomingUrl = new URL(request.url)
	const upstreamUrl = new URL(targetUrl)
	upstreamUrl.search = incomingUrl.search

	const upstreamHeaders = new Headers()
	for (const headerName of FORWARDED_REQUEST_HEADERS) {
		const value = request.headers.get(headerName)
		if (value) upstreamHeaders.set(headerName, value)
	}

	const clientIp = request.headers.get('cf-connecting-ip')
	if (clientIp) {
		upstreamHeaders.set('x-forwarded-for', clientIp)
	}

	const hasBody = request.method !== 'GET' && request.method !== 'HEAD'

	try {
		const upstreamResponse = await fetch(upstreamUrl.toString(), {
			method: request.method,
			headers: upstreamHeaders,
			body: hasBody ? request.body : undefined,
			redirect: 'follow'
		})

		const responseHeaders = new Headers(upstreamResponse.headers)
		applySecurityHeaders(responseHeaders)

		return new Response(upstreamResponse.body, {
			status: upstreamResponse.status,
			statusText: upstreamResponse.statusText,
			headers: responseHeaders
		})
	} catch {
		const headers = new Headers({ 'Content-Type': 'text/plain; charset=utf-8' })
		applySecurityHeaders(headers)
		return new Response('Bad Gateway', { status: 502, headers })
	}
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url)
		const proxyRoute = ANALYTICS_PROXY_ROUTES[url.pathname]

		if (proxyRoute) {
			return proxyAnalytics(request, proxyRoute.target, proxyRoute.allowedMethods)
		}

		return env.ASSETS.fetch(request)
	}
} satisfies ExportedHandler<Env>
