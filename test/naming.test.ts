import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { base } from '../src/eslint/base.js'

const NAMING_RULES = /^(?:unicorn\/filename-case|check-file\/)/

const eslint = new ESLint({
    overrideConfig: base().filter(
        config =>
            config.plugins?.unicorn !== undefined ||
            Object.keys(config.rules ?? {}).some(rule =>
                NAMING_RULES.test(rule)
            )
    ),
    overrideConfigFile: true,
})

async function problems(filePath: string): Promise<string[]> {
    const [result] = await eslint.lintText('export const a = 1\n', {
        filePath,
    })
    return (result?.messages ?? []).map(message => message.message)
}

const accepted = [
    'src/a.ts',
    'src/useThing.ts',
    'src/useThing.test.ts',
    'src/Thing.tsx',
    'src/Thing.test.tsx',
    'src/routes.tsx',
    'src/vite-env.d.ts',
    'src/mdx-components.tsx',
    'src/app/not-found.tsx',
    'vite.config.ts',
    'openapi-ts.config.ts',
    'src/app/[pageId]/page.tsx',
    'src/app/(marketing)/page.tsx',
    'src/app/_private/helper.ts',
    'src/some-feature/index.ts',
]

const rejected = [
    'src/foo-bar.ts',
    'src/FooBar.ts',
    'src/foo_bar.ts',
    'src/foo-bar.tsx',
    'scripts/edge-files.ts',
    'src/someFeature/a.ts',
    'src/SomeFeature/a.ts',
    'apps/web/src/some_feature/a.ts',
]

void test('conforming file and folder names are accepted', async () => {
    for (const filePath of accepted) {
        assert.deepEqual(await problems(filePath), [], filePath)
    }
})

void test('non conforming file and folder names are reported', async () => {
    for (const filePath of rejected) {
        assert.equal((await problems(filePath)).length, 1, filePath)
    }
})
