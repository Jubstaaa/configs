import type { Linter } from 'eslint'

import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import { defineConfig, globalIgnores } from 'eslint/config'

import type { PresetOptions } from './base.js'

import { base, generated } from './base.js'
import { GENERATED_HOOK_RULES } from './react.js'

export function next(options: PresetOptions = {}): Linter.Config[] {
    return defineConfig([
        globalIgnores([
            '.next/**',
            '.velite/**',
            'out/**',
            'build/**',
            'next-env.d.ts',
        ]),
        ...nextVitals,
        ...nextTs,
        ...a11yBlock(),
        ...base(options),
        {
            files: ['next.config.{ts,mts,js,mjs}'],
            rules: { '@typescript-eslint/require-await': 'off' },
        },
        ...generated(options.generated, GENERATED_HOOK_RULES),
    ])
}

function a11yBlock(): Linter.Config[] {
    const configs = [...nextVitals, ...nextTs] as Linter.Config[]
    const registered = configs.find(entry => entry.plugins?.['jsx-a11y'])
        ?.plugins?.['jsx-a11y']
    const rules = registered?.configs?.recommended as Linter.Config | undefined

    if (!rules?.rules) {
        throw new Error(
            'eslint-config-next no longer registers jsx-a11y recommended rules; update the next preset'
        )
    }

    return [{ files: ['**/*.{jsx,tsx}'], rules: rules.rules }]
}

export default next
