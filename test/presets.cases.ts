import type { Linter } from 'eslint'

import { createHash } from 'node:crypto'

import { base } from '../src/eslint/base.js'
import { library } from '../src/eslint/library.js'
import { next } from '../src/eslint/next.js'
import { node } from '../src/eslint/node.js'
import { react } from '../src/eslint/react.js'

const root = '/nonexistent-preset-root'

export const cases: Record<string, Linter.Config[]> = {
    'base': base({ tsconfigRootDir: root }),
    'base-generated': base({
        generated: ['src/components/ui/**'],
        tsconfigRootDir: root,
    }),
    'library': library({ tsconfigRootDir: root }),
    'library-custom-pattern': library({
        internalPattern: ['^~/'],
        tsconfigRootDir: root,
    }),
    'library-generated': library({
        generated: ['src/components/ui/**'],
        tsconfigRootDir: root,
    }),
    'next': next({ tsconfigRootDir: root }),
    'next-generated': next({
        generated: ['src/components/ui/**'],
        tsconfigRootDir: root,
    }),
    'next-tailwind': next({
        tailwindEntry: 'app/globals.css',
        tsconfigRootDir: root,
    }),
    'node': node({ tsconfigRootDir: root }),
    'node-custom-pattern': node({
        internalPattern: ['^~/'],
        tsconfigRootDir: root,
    }),
    'react': react({ tsconfigRootDir: root }),
    'react-generated': react({
        generated: ['src/components/ui/**'],
        tsconfigRootDir: root,
    }),
    'react-next-refresh': react({ refresh: 'next', tsconfigRootDir: root }),
    'react-router': react({ refresh: 'react-router', tsconfigRootDir: root }),
    'react-tailwind': react({
        tailwindEntry: 'src/index.css',
        tsconfigRootDir: root,
    }),
}

export function snapshot(): Record<string, string> {
    return Object.fromEntries(
        Object.entries(cases).map(([name, blocks]) => [
            name,
            createHash('sha256')
                .update(JSON.stringify(normalize(blocks)))
                .digest('hex'),
        ])
    )
}

function normalize(value: unknown): unknown {
    return JSON.parse(
        JSON.stringify(value, (key, item: unknown) => {
            if (typeof item === 'function') {
                return '[function]'
            }

            if (key === 'plugins' && typeof item === 'object' && item) {
                return Object.keys(item).sort()
            }

            if (key === 'parser' && typeof item === 'object' && item) {
                return '[parser]'
            }

            if (key === 'processor') {
                return '[processor]'
            }

            if (key === 'import/resolver' && typeof item === 'object' && item) {
                return Object.fromEntries(
                    Object.entries(item).map(([resolver, settings]) => [
                        resolver
                            .replaceAll('\\', '/')
                            .replace(/^.*node_modules\//u, ''),
                        settings as unknown,
                    ])
                )
            }

            return item
        })
    ) as unknown
}
