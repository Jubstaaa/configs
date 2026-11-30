import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { base } from '../src/eslint/base.js'

const eslint = new ESLint({
    overrideConfig: base(),
    overrideConfigFile: true,
})

async function messages(code: string, filePath: string): Promise<string[]> {
    const [result] = await eslint.lintText(code, { filePath })
    return (result?.messages ?? [])
        .filter(message => message.ruleId === 'no-restricted-imports')
        .map(message => message.message)
}

void test('imports two or more levels up are rejected', async () => {
    for (const specifier of ['../../a', '../../../a', '../../a/b', '../..']) {
        const found = await messages(
            `import x from '${specifier}'\nexport { x }\n`,
            'src/a/b/file.js'
        )
        assert.equal(found.length, 1, specifier)
    }
})

void test('sibling and single parent imports are allowed', async () => {
    for (const specifier of ['./a', '../a', '../a/b', '@/a', '#a/b']) {
        const found = await messages(
            `import x from '${specifier}'\nexport { x }\n`,
            'src/a/b/file.js'
        )
        assert.equal(found.length, 0, specifier)
    }
})

void test('the rule covers mjs files and dynamic export-from', async () => {
    const found = await messages(
        `export { x } from '../../a'\n`,
        'src/a/b/file.mjs'
    )
    assert.equal(found.length, 1)
})
