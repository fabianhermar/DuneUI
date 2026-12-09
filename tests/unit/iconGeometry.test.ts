import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { classifyIconLayers } from '../../src/lib/iconGeometry.ts'

describe('classifyIconLayers', () => {
	it('separates inner eyes from outer antenna/ears on bot', () => {
		const layers = classifyIconLayers({
			name: 'bot',
			category: 'AI & Data',
			tags: 'robot',
			outlinePaths: ['M12 8V4', 'M5 8h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z'],
			accentPaths: ['M12 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z', 'M9 14v-1', 'M15 14v-1', 'M2 14h1', 'M21 14h1'],
			duotonePaths: ['M5 8h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z']
		})
		assert.equal(layers.hasBody, true)
		assert.equal(layers.innerAccents.length, 2)
		assert.equal(layers.accents.filter((a) => a.pos === 'outer').length, 3)
		assert.equal(layers.outlines.filter((o) => !o.isBody).length, 1)
	})

	it('classifies nested duotone accent knob as inner cutout on toggle-right', () => {
		const layers = classifyIconLayers({
			name: 'toggle-right',
			category: 'Interface',
			tags: 'switch',
			outlinePaths: ['M8.5 5.5h7a6.5 6.5 0 0 1 0 13h-7a6.5 6.5 0 0 1 0-13Z'],
			accentPaths: ['M15.5 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z'],
			duotonePaths: [
				'M8.5 5.5h7a6.5 6.5 0 0 1 0 13h-7a6.5 6.5 0 0 1 0-13Z',
				'M15.5 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z'
			]
		})
		assert.equal(layers.hasBody, true)
		assert.equal(layers.innerAccents.length, 1)
		assert.equal(layers.innerAccents[0].isClosed, true)
	})

	it('keeps accents between disjoint duotone bodies as outer accents (git-conflict)', () => {
		const conflict = classifyIconLayers({
			name: 'git-conflict',
			category: 'Development',
			tags: 'merge',
			outlinePaths: [
				'M6 8v8',
				'M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
				'M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
				'M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
				'M18 16v-2a3 3 0 0 0-3-3h-2'
			],
			accentPaths: ['m15 5 5 5', 'm20 5-5 5'],
			duotonePaths: [
				'M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
				'M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
				'M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'
			]
		})
		assert.equal(conflict.innerAccents.length, 0)
		assert.equal(conflict.accents.filter((a) => a.pos === 'outer').length, 2)
	})

	it('handles stroke-only icons without duotone body', () => {
		const arrow = classifyIconLayers({
			name: 'arrow-right',
			category: 'Navigation',
			tags: 'arrow',
			outlinePaths: ['M5 12h14'],
			accentPaths: ['m13 6 6 6-6 6'],
			duotonePaths: []
		})
		assert.equal(arrow.hasBody, false)
		assert.equal(arrow.innerAccents.length, 0)
		assert.equal(arrow.accents[0].pos, 'outer')
	})
})
