import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { base } from '../src/eslint/base.js'

const eslint = new ESLint({
    overrideConfig: base(),
    overrideConfigFile: true,
})

async function messages(
    text: string
): Promise<{ ruleId: null | string; severity: number }[]> {
    const [result] = await eslint.lintText(text, { filePath: 'src/file.js' })
    return (result?.messages ?? []).map(({ ruleId, severity }) => ({
        ruleId,
        severity,
    }))
}

void test('comments are allowed', async () => {
    assert.deepEqual(
        await messages(
            '// Retries once because the upstream API drops the first request.\n/** Doc comment. */\nexport const a = 1\n'
        ),
        []
    )
})

void test('object keys keep their written order', async () => {
    assert.deepEqual(
        await messages(
            'const c = { d: 1 }\nexport const a = { b: 1, a: 2, ...c }\n'
        ),
        []
    )
})

void test('imports are still sorted', async () => {
    const found = await messages(
        "import { b, a } from 'z'\nimport c from 'a'\nexport { a, b, c }\n"
    )
    assert.deepEqual(found.map(message => message.ruleId).sort(), [
        'perfectionist/sort-imports',
        'perfectionist/sort-named-imports',
    ])
})

void test('size limits warn instead of failing', async () => {
    const params = 'a, b, c, d, e, f'
    const found = await messages(
        `export function many(${params}) { return [${params}] }\n`
    )
    assert.deepEqual(found, [{ ruleId: 'max-params', severity: 1 }])
})
