import type { Linter } from 'eslint'

import { defineConfig, globalIgnores } from 'eslint/config'

import type { PresetOptions } from './base.js'

import { base, generated } from './base.js'

export function library(options: PresetOptions = {}): Linter.Config[] {
    return defineConfig([
        globalIgnores(['dist/**', 'lib/**', 'coverage/**', '*.d.ts']),
        ...base(options),
        {
            files: ['src/**/*.{ts,tsx}'],
            rules: {
                '@typescript-eslint/explicit-module-boundary-types': 'error',
            },
        },
        ...generated(options.generated),
    ])
}

export default library
