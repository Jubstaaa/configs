import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { base } from '../src/eslint/base.js'

const eslint = new ESLint({
    overrideConfig: base(),
    overrideConfigFile: true,
})

const GUARDED = [
    'jest/no-disabled-tests',
    'jest/no-focused-tests',
    'vitest/no-disabled-tests',
    'vitest/no-focused-tests',
    'eslint-comments/require-description',
    'eslint-comments/no-unlimited-disable',
]

async function findings(code: string): Promise<string[]> {
    const [result] = await eslint.lintText(code, {
        filePath: 'src/file.test.js',
    })
    return (result?.messages ?? [])
        .map(({ ruleId }) => ruleId ?? '')
        .filter(ruleId => GUARDED.some(rule => ruleId.endsWith(rule)))
}

void test('skipped and focused vitest tests fail', async () => {
    assert.deepEqual(
        await findings("import { it } from 'vitest'\nit.skip('a', () => {})\n"),
        ['vitest/no-disabled-tests']
    )
    assert.deepEqual(
        await findings(
            "import { describe } from 'vitest'\ndescribe.only('a', () => {})\n"
        ),
        ['vitest/no-focused-tests']
    )
})

// Unimported globals are both Vitest's and Jest's, so both plugins report them.
void test('skipped and focused global tests fail', async () => {
    for (const code of [
        "test.skip('a', () => {})\n",
        "describe.skip('a', () => {})\n",
        "xit('a', () => {})\n",
    ]) {
        assert.deepEqual(await findings(code), [
            'jest/no-disabled-tests',
            'vitest/no-disabled-tests',
        ])
    }
    assert.deepEqual(await findings("it.only('a', () => {})\n"), [
        'jest/no-focused-tests',
        'vitest/no-focused-tests',
    ])
})

void test('skipped and focused bun:test tests fail', async () => {
    for (const code of [
        "import { test } from 'bun:test'\ntest.skip('a', () => {})\n",
        "import { it as check } from 'bun:test'\ncheck.skip('a', () => {})\n",
        "import { it } from 'bun:test'\nif (process.env.CI) it.skip('a', () => {})\n",
    ]) {
        assert.deepEqual(await findings(code), ['jest/no-disabled-tests'])
    }
    for (const code of [
        "import { test } from 'bun:test'\ntest.only('a', () => {})\n",
        "import { describe } from 'bun:test'\ndescribe.only('a', () => {})\n",
    ]) {
        assert.deepEqual(await findings(code), ['jest/no-focused-tests'])
    }
})

void test('conditional and todo bun:test tests stay allowed', async () => {
    for (const code of [
        "import { test } from 'bun:test'\ntest.skipIf(process.env.CI)('a', () => {})\n",
        "import { test } from 'bun:test'\ntest.if(process.env.CI)('a', () => {})\n",
        "import { test } from 'bun:test'\ntest.todo('a')\n",
    ]) {
        assert.deepEqual(await findings(code), [])
    }
})

void test('a focused test is reported, not removed by --fix', async () => {
    const fixer = new ESLint({
        fix: true,
        overrideConfig: base(),
        overrideConfigFile: true,
    })
    const [result] = await fixer.lintText("it.only('a', () => {})\n", {
        filePath: 'src/file.test.js',
    })
    assert.equal(result?.output, undefined)
})

void test('conditional and Playwright skips stay allowed', async () => {
    for (const code of [
        "import { it } from 'vitest'\nit.skipIf(process.env.CI)('a', () => {})\n",
        "import { test } from '@playwright/test'\ntest('a', ({ browserName }) => { test.skip(browserName === 'webkit', 'no WebGL') })\n",
    ]) {
        assert.deepEqual(await findings(code), [])
    }
})

void test('eslint-disable needs a description and a rule', async () => {
    assert.deepEqual(
        await findings('/* eslint-disable */\nexport const a = 1\n'),
        [
            '@eslint-community/eslint-comments/no-unlimited-disable',
            '@eslint-community/eslint-comments/require-description',
        ]
    )
})

void test('ts-comment directives need a description', async () => {
    const config = (await eslint.calculateConfigForFile('src/file.ts')) as {
        rules: Record<string, unknown>
    }
    assert.deepEqual(config.rules['@typescript-eslint/ban-ts-comment'], [
        2,
        { minimumDescriptionLength: 10 },
    ])
})
