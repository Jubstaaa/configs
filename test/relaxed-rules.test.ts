import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { test } from 'vitest'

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

test('comments are allowed, an undescribed disable is not', async () => {
    assert.deepEqual(
        await messages(
            '// Retries once because the upstream API drops the first request.\n/** Doc comment. */\nexport const a = 1\n'
        ),
        []
    )
    assert.deepEqual(
        await messages(
            '// eslint-disable-next-line no-console\nconsole.log(1)\n'
        ),
        [
            {
                ruleId: '@eslint-community/eslint-comments/require-description',
                severity: 2,
            },
        ]
    )
    assert.deepEqual(
        await messages(
            '// eslint-disable-next-line no-console -- startup banner\nconsole.log(1)\n'
        ),
        []
    )
    assert.deepEqual(
        await messages(
            "export const a = () => import(/* turbopackIgnore: true */ './a.js')\nexport const b = () => import(/* webpackIgnore: true */ './b.js')\nexport const c = () => import(/* @vite-ignore */ './c.js')\n"
        ),
        []
    )
})

test('object keys keep their written order', async () => {
    assert.deepEqual(
        await messages(
            'const c = { d: 1 }\n\nexport const a = { b: 1, a: 2, ...c }\n'
        ),
        []
    )
})

test('imports are still sorted', async () => {
    const found = await messages(
        "import { b, a } from 'z'\nimport c from 'a'\n\nexport { a, b, c }\n"
    )

    assert.deepEqual(found.map(message => message.ruleId).sort(), [
        'perfectionist/sort-imports',
        'perfectionist/sort-named-imports',
    ])
})

test('size limits warn instead of failing', async () => {
    const params = 'a, b, c, d, e, f'
    const found = await messages(
        `export function many(${params}) { return [${params}] }\n`
    )

    assert.deepEqual(found, [{ ruleId: 'max-params', severity: 1 }])
})
