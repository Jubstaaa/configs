import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const manifest = JSON.parse(
    readFileSync(new URL('../package.json', import.meta.url), 'utf8')
) as { files: string[] }

void test('hadolint.yaml is published and ignores only DL3008, DL3018 and DL3066', () => {
    assert.ok(manifest.files.includes('hadolint.yaml'))
    const text = readFileSync(
        new URL('../hadolint.yaml', import.meta.url),
        'utf8'
    )
    assert.equal(text, 'ignored:\n    - DL3008\n    - DL3018\n    - DL3066\n')
})
