import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { test } from 'vitest'

import { react } from '../src/eslint/react.js'

const route =
    'export function meta() {\n    return []\n}\n\nexport function clientLoader() {\n    return null\n}\n\nexport default function Page() {\n    return <main />\n}\n'

async function refreshMessages(
    refresh: 'react-router' | 'vite'
): Promise<string[]> {
    const eslint = new ESLint({
        overrideConfig: react({ refresh, tsconfigRootDir: process.cwd() }),
        overrideConfigFile: true,
    })
    const [result] = await eslint.lintText(route, {
        filePath: 'test/fixtures/view.tsx',
    })

    return (result?.messages ?? [])
        .map(message => message.ruleId ?? '')
        .filter(rule => rule === 'react-refresh/only-export-components')
}

test('react-router allows route module exports beside the component', async () => {
    assert.deepEqual(await refreshMessages('react-router'), [])
})

test('vite still reports them', async () => {
    assert.equal((await refreshMessages('vite')).length, 2)
})
