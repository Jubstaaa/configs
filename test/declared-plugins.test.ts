import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'vitest'

const sources = new URL('../src/eslint/', import.meta.url)

const manifest = JSON.parse(
    readFileSync(new URL('../package.json', import.meta.url), 'utf8')
) as {
    dependencies?: Record<string, string>
    peerDependencies?: Record<string, string>
}

function importedPackages(): Map<string, string[]> {
    const found = new Map<string, string[]>()

    for (const file of readdirSync(sources)) {
        if (!file.endsWith('.ts')) {
            continue
        }

        const text = readFileSync(new URL(file, sources), 'utf8')

        for (const [, specifier = ''] of text.matchAll(/\bfrom '([^']+)'/gu)) {
            if (specifier.startsWith('.') || specifier.startsWith('node:')) {
                continue
            }

            const name = packageName(specifier)

            found.set(name, [...(found.get(name) ?? []), file])
        }
    }

    return found
}

function packageName(specifier: string): string {
    const depth = specifier.startsWith('@') ? 2 : 1

    return specifier.split('/').slice(0, depth).join('/')
}

test('every package a preset imports is declared for consumers', () => {
    const declared = new Set([
        ...Object.keys(manifest.dependencies ?? {}),
        ...Object.keys(manifest.peerDependencies ?? {}),
    ])
    const missing = [...importedPackages()]
        .filter(([name]) => !declared.has(name))
        .map(([name, files]) => `${name} (${files.join(', ')})`)

    assert.deepEqual(missing, [])
})
