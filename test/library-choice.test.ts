import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { base } from '../src/eslint/base.js'

const RULE = '@typescript-eslint/no-restricted-imports'

const eslint = new ESLint({
    overrideConfig: base(),
    overrideConfigFile: true,
})

async function severities(specifier: string): Promise<number[]> {
    const [result] = await eslint.lintText(
        `import x from '${specifier}'\nexport { x }\n`,
        { filePath: 'src/file.js' }
    )
    return (result?.messages ?? [])
        .filter(message => message.ruleId === RULE)
        .map(message => message.severity)
}

void test('replaced UI libraries warn', async () => {
    for (const specifier of [
        'framer-motion',
        'react-icons',
        'react-icons/fa',
        '@fortawesome/free-solid-svg-icons',
        '@fortawesome/free-regular-svg-icons',
        '@heroui/react',
        '@nextui-org/button',
    ]) {
        assert.deepEqual(await severities(specifier), [1], specifier)
    }
})

void test('their replacements and brand icons are allowed', async () => {
    for (const specifier of [
        'motion/react',
        'lucide-react',
        'lucide-react-native',
        '@fortawesome/free-brands-svg-icons',
        '@fortawesome/react-fontawesome',
    ]) {
        assert.deepEqual(await severities(specifier), [], specifier)
    }
})

void test('the import depth rule still errors next to it', async () => {
    const [result] = await eslint.lintText(
        `import x from '../../a'\nexport { x }\n`,
        {
            filePath: 'src/a/b/file.js',
        }
    )
    const depth = (result?.messages ?? []).filter(
        message => message.ruleId === 'no-restricted-imports'
    )
    assert.deepEqual(
        depth.map(message => message.severity),
        [2]
    )
})
