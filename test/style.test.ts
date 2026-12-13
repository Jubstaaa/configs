import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { test } from 'vitest'

import { base } from '../src/eslint/base.js'

const eslint = new ESLint({
    fix: true,
    overrideConfig: base({ tsconfigRootDir: process.cwd() }),
    overrideConfigFile: true,
})

async function fixed(
    text: string,
    filePath = 'src/eslint/base.ts'
): Promise<string> {
    const [result] = await eslint.lintText(text, { filePath })

    return result?.output ?? text
}

test('blank lines separate declarations, blocks and returns', async () => {
    assert.equal(
        await fixed(
            'export function f(a) {\n    const b = a\n    const c = b\n    if (c) {\n        return c\n    }\n    a.run()\n    return b\n}\n'
        ),
        'export function f(a) {\n    const b = a\n    const c = b\n\n    if (c) {\n        return c\n    }\n\n    a.run()\n\n    return b\n}\n'
    )
})

test('single statements get braces', async () => {
    assert.equal(
        await fixed(
            'export function f(a) {\n    if (a) return 1\n\n    return 2\n}\n'
        ),
        'export function f(a) {\n    if (a) {return 1}\n\n    return 2\n}\n'
    )
})

test('jsx props sort with key and ref first and callbacks last', async () => {
    assert.equal(
        await fixed(
            'export const a = <b onClick={c} title="t" key="k" id="i" ref={r} />\n',
            'test/fixtures/view.tsx'
        ),
        'export const a = <b key="k" ref={r} id="i" title="t" onClick={c} />\n'
    )
})

test('jsx spreads keep their position', async () => {
    const text = 'export const a = <b title="t" {...p} id="i" />\n'

    assert.equal(await fixed(text, 'test/fixtures/view.tsx'), text)
})

test('destructured keys sort, object literals keep their order', async () => {
    assert.equal(
        await fixed(
            'export function f({ b, a }) {\n    return { d: b, c: a }\n}\n'
        ),
        'export function f({ a, b }) {\n    return { d: b, c: a }\n}\n'
    )
})

test('type members sort', async () => {
    assert.equal(
        await fixed(
            'export interface A {\n    b: string\n    a: string\n}\n\nexport type B = null | {\n    d: 1\n    c: 2\n}\n',
            'src/eslint/base.ts'
        ),
        'export interface A {\n    a: string\n    b: string\n}\n\nexport type B = null | {\n    c: 2\n    d: 1\n}\n'
    )
})
