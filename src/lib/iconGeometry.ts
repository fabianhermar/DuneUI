import type { SvgIconItem } from '@/data/icons/types'

export interface PathBounds {
	minX: number
	minY: number
	maxX: number
	maxY: number
}

export interface ClassifiedAccent {
	d: string
	pos: 'inner' | 'outer'
	isClosed: boolean
}

export interface ClassifiedOutline {
	d: string
	isBody: boolean
}

export interface ClassifiedIconLayers {
	hasBody: boolean
	duotone: string[]
	outlines: ClassifiedOutline[]
	accents: ClassifiedAccent[]
	innerAccents: ClassifiedAccent[]
}

const CMD_RE = /([a-zA-Z])|([-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?)/g

/**
 * Compute an approximate bounding box for an SVG path `d` string in the 24x24 grid.
 * Handles absolute/relative M, L, H, V, C, S, Q, T, A, Z commands including circle arcs.
 */
export function getPathBounds(d: string): PathBounds {
	let minX = Infinity
	let minY = Infinity
	let maxX = -Infinity
	let maxY = -Infinity

	const include = (x: number, y: number) => {
		if (x < minX) minX = x
		if (y < minY) minY = y
		if (x > maxX) maxX = x
		if (y > maxY) maxY = y
	}

	const tokens: string[] = []
	let m: RegExpExecArray | null
	CMD_RE.lastIndex = 0
	while ((m = CMD_RE.exec(d)) !== null) {
		tokens.push(m[0])
	}

	let i = 0
	let cmd = ''
	let cx = 0
	let cy = 0
	let sx = 0
	let sy = 0

	const nextNum = () => parseFloat(tokens[i++] || '0')
	const isCmd = (tok: string | undefined) => Boolean(tok && /^[a-zA-Z]$/.test(tok))

	while (i < tokens.length) {
		if (isCmd(tokens[i])) {
			cmd = tokens[i++]
		}
		switch (cmd) {
			case 'M': {
				cx = nextNum()
				cy = nextNum()
				sx = cx
				sy = cy
				include(cx, cy)
				cmd = 'L'
				break
			}
			case 'm': {
				cx += nextNum()
				cy += nextNum()
				sx = cx
				sy = cy
				include(cx, cy)
				cmd = 'l'
				break
			}
			case 'L': {
				cx = nextNum()
				cy = nextNum()
				include(cx, cy)
				break
			}
			case 'l': {
				cx += nextNum()
				cy += nextNum()
				include(cx, cy)
				break
			}
			case 'H': {
				cx = nextNum()
				include(cx, cy)
				break
			}
			case 'h': {
				cx += nextNum()
				include(cx, cy)
				break
			}
			case 'V': {
				cy = nextNum()
				include(cx, cy)
				break
			}
			case 'v': {
				cy += nextNum()
				include(cx, cy)
				break
			}
			case 'C': {
				const x1 = nextNum()
				const y1 = nextNum()
				const x2 = nextNum()
				const y2 = nextNum()
				cx = nextNum()
				cy = nextNum()
				include(x1, y1)
				include(x2, y2)
				include(cx, cy)
				break
			}
			case 'c': {
				const x1 = cx + nextNum()
				const y1 = cy + nextNum()
				const x2 = cx + nextNum()
				const y2 = cy + nextNum()
				cx += nextNum()
				cy += nextNum()
				include(x1, y1)
				include(x2, y2)
				include(cx, cy)
				break
			}
			case 'S':
			case 'Q': {
				const x1 = nextNum()
				const y1 = nextNum()
				cx = nextNum()
				cy = nextNum()
				include(x1, y1)
				include(cx, cy)
				break
			}
			case 's':
			case 'q': {
				const x1 = cx + nextNum()
				const y1 = cy + nextNum()
				cx += nextNum()
				cy += nextNum()
				include(x1, y1)
				include(cx, cy)
				break
			}
			case 'T': {
				cx = nextNum()
				cy = nextNum()
				include(cx, cy)
				break
			}
			case 't': {
				cx += nextNum()
				cy += nextNum()
				include(cx, cy)
				break
			}
			case 'A':
			case 'a': {
				const rx = Math.abs(nextNum())
				const ry = Math.abs(nextNum())
				nextNum() // rotation
				const largeArc = nextNum()
				nextNum() // sweep
				const nx = cmd === 'A' ? nextNum() : cx + nextNum()
				const ny = cmd === 'A' ? nextNum() : cy + nextNum()
				const midX = (cx + nx) / 2
				const midY = (cy + ny) / 2
				// Expand bounds for semicircular / large arcs (e.g. circles)
				if (largeArc === 1 || Math.abs(cx - nx) < 0.01) {
					include(midX - rx, midY)
					include(midX + rx, midY)
				}
				if (largeArc === 1 || Math.abs(cy - ny) < 0.01) {
					include(midX, midY - ry)
					include(midX, midY + ry)
				}
				cx = nx
				cy = ny
				include(cx, cy)
				break
			}
			case 'Z':
			case 'z': {
				cx = sx
				cy = sy
				break
			}
			default: {
				i++
				break
			}
		}
	}

	if (!Number.isFinite(minX)) {
		return { minX: 0, minY: 0, maxX: 0, maxY: 0 }
	}
	return { minX, minY, maxX, maxY }
}

function fitsInsideBox(inner: PathBounds, outer: PathBounds, tol = 0.65): boolean {
	return (
		inner.minX >= outer.minX - tol &&
		inner.maxX <= outer.maxX + tol &&
		inner.minY >= outer.minY - tol &&
		inner.maxY <= outer.maxY + tol
	)
}

/**
 * Classify an icon's outline and accent paths relative to its filled duotone body
 * so Solid (masked negative-space cutouts) and Solid Duo render cleanly on every icon.
 */
export function classifyIconLayers(icon: SvgIconItem): ClassifiedIconLayers {
	const duotone = icon.duotonePaths || []
	const duotoneSet = new Set(duotone)
	const duotoneBoxes = duotone.map((dp) => ({ d: dp, box: getPathBounds(dp) }))
	const hasBody = duotone.length > 0

	const outlines: ClassifiedOutline[] = icon.outlinePaths.map((d) => ({
		d,
		isBody: duotoneSet.has(d)
	}))

	const accents: ClassifiedAccent[] = (icon.accentPaths || []).map((d) => {
		const isClosed = /[Zz]\s*$/.test(d.trim())
		if (!hasBody) {
			return { d, pos: 'outer', isClosed }
		}
		const b = getPathBounds(d)
		const fitsInsideAnyBody = duotoneBoxes.some(
			(entry) => entry.d !== d && fitsInsideBox(b, entry.box)
		)
		return { d, pos: fitsInsideAnyBody ? 'inner' : 'outer', isClosed }
	})

	const innerAccents = accents.filter((a) => a.pos === 'inner')

	return {
		hasBody,
		duotone,
		outlines,
		accents,
		innerAccents
	}
}
