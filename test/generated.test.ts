import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { generated, GENERATED_JSX_RULES } from '../src/eslint/base.js'
import { cases } from './presets.cases.js'

const FILES = ['src/components/ui/**']

void test('no generated block without globs', () => {
    assert.deepEqual(generated(undefined), [])
    assert.deepEqual(generated([]), [])
})

void test('generated globs relax the rules generated code breaks', () => {
    const [block] = generated(FILES, GENERATED_JSX_RULES)
    const rules = block?.rules ?? {}
    assert.deepEqual(block?.files, FILES)
    assert.equal(
        rules['@typescript-eslint/explicit-module-boundary-types'],
        'off'
    )
    assert.equal(rules['max-lines-per-function'], 'off')
    assert.equal(rules['react-hooks/set-state-in-effect'], 'off')
    assert.equal(rules['jsx-a11y/click-events-have-key-events'], 'off')
    assert.deepEqual(rules['@typescript-eslint/no-unused-vars'], [
        'error',
        {
            argsIgnorePattern: '^_',
            caughtErrorsIgnorePattern: '^_',
            ignoreRestSiblings: true,
            varsIgnorePattern: '^_',
        },
    ])
})

void test('the react preset lets generated files export variants beside components', () => {
    const block = cases['react-generated']?.at(-1)
    const rules = block?.rules ?? {}
    assert.deepEqual(block?.files, FILES)
    assert.equal(rules['react-refresh/only-export-components'], 'off')
})

void test('every preset puts the generated block last, after its own rules', () => {
    for (const name of [
        'library-generated',
        'next-generated',
        'react-generated',
    ]) {
        assert.deepEqual(cases[name]?.at(-1)?.files, FILES, name)
    }
})

void test('the next preset does not load the react preset and its plugins', () => {
    const source = readFileSync(
        new URL('../src/eslint/next.ts', import.meta.url),
        'utf8'
    )
    assert.doesNotMatch(source, /from '\.\/react\.js'/)
})
