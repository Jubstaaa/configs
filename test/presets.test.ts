import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'vitest'

import { snapshot } from './presets.cases.js'

test('resolved presets match the committed snapshot', () => {
    const expected = JSON.parse(
        readFileSync(new URL('presets.snapshot.json', import.meta.url), 'utf8')
    ) as unknown

    assert.deepEqual(snapshot(), expected)
})
