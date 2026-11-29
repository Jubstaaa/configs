import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'

const violating = 'export const value: any = 1\nconsole.log(value)\n'
const clean = 'export const value = 1\n'
const jsxViolating = 'export const view = <img src="a.png" />\n'

function ruleIds(name: string, filePath: string, text: string): string[] {
    const output = execFileSync(
        process.execPath,
        ['test/lint-preset.ts', name, filePath, text],
        { encoding: 'utf8' }
    )
    return JSON.parse(output) as string[]
}

for (const name of ['library', 'next', 'node', 'react']) {
    void test(`${name} preset reports violations and passes clean code`, () => {
        const found = ruleIds(name, 'src/eslint/base.ts', violating)
        assert.ok(
            found.includes('@typescript-eslint/no-explicit-any'),
            `${name}: no-explicit-any missing`
        )
        assert.ok(found.includes('no-console'), `${name}: no-console missing`)
        assert.deepEqual(ruleIds(name, 'src/eslint/base.ts', clean), [])
    })
}

for (const name of ['next', 'react']) {
    void test(`${name} preset activates jsx-a11y rules`, () => {
        const found = ruleIds(name, 'test/fixtures/view.tsx', jsxViolating)
        assert.ok(found.includes('jsx-a11y/alt-text'), found.join())
    })
}
