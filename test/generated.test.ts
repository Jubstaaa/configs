import assert from 'node:assert/strict'
import { test } from 'node:test'

import { generated } from '../src/eslint/base.js'
import { GENERATED_HOOK_RULES } from '../src/eslint/react.js'
import { cases } from './presets.cases.js'

const FILES = ['src/components/ui/**']

void test('no generated block without globs', () => {
    assert.deepEqual(generated(undefined), [])
    assert.deepEqual(generated([]), [])
})

void test('generated globs relax the rules generated code breaks', () => {
    const [block] = generated(FILES, GENERATED_HOOK_RULES)
    const rules = block?.rules ?? {}
    assert.deepEqual(block?.files, FILES)
    assert.equal(
        rules['@typescript-eslint/explicit-module-boundary-types'],
        'off'
    )
    assert.equal(rules['max-lines-per-function'], 'off')
    assert.equal(rules['react-hooks/set-state-in-effect'], 'off')
})

void test('every preset puts the generated block last, after its own rules', () => {
    for (const name of ['library-generated', 'next-generated']) {
        assert.deepEqual(cases[name]?.at(-1)?.files, FILES, name)
    }
})
