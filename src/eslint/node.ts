import type { Linter } from 'eslint'

import { defineConfig, globalIgnores } from 'eslint/config'

import type { PresetOptions } from './base.js'

import { base, generated } from './base.js'

export function node(options: PresetOptions = {}): Linter.Config[] {
    return defineConfig([
        globalIgnores(['dist/**', 'build/**', 'coverage/**']),
        ...base(options),
        ...generated(options.generated),
    ])
}

export default node
