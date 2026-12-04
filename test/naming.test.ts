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
    'src/use-thing.ts',
    'src/use-thing.test.ts',
    'src/thing.tsx',
    'src/thing.test.tsx',
    'src/foo-bar.ts',
    'src/vite-env.d.ts',
    'src/mdx-components.tsx',
    'src/app/not-found.tsx',
    'vite.config.ts',
    'openapi-ts.config.ts',
    'scripts/edge-files.ts',
    'e2e/meta-pixel.spec.ts',
    'src/app/[pageId]/page.tsx',
    'src/app/(marketing)/page.tsx',
    'src/app/_private/helper.ts',
    'src/some-feature/index.ts',
]

const rejected = [
    'src/fooBar.ts',
    'src/FooBar.ts',
    'src/foo_bar.ts',
    'src/Thing.tsx',
    'src/useThing.ts',
    'scripts/edgeFiles.ts',
    'src/someFeature/a.ts',
    'src/SomeFeature/a.ts',
    'apps/web/src/some_feature/a.ts',
    'someScripts/a.ts',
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
