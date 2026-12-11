import type { Linter } from 'eslint'

import jsxA11y from 'eslint-plugin-jsx-a11y'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

import type { PresetOptions } from './base.js'

import { core, generated, GENERATED_JSX_RULES } from './base.js'

export interface ReactPresetOptions extends PresetOptions {
    refresh?: RefreshTarget | undefined
}

export type RefreshTarget = 'next' | 'recommended' | 'vite'

export function react({
    refresh = 'vite',
    ...options
}: ReactPresetOptions = {}): Linter.Config[] {
    return defineConfig([
        globalIgnores(['dist/**', 'build/**', 'coverage/**']),
        ...present<Linter.Config>(
            reactHooks.configs.flat.recommended,
            reactRefresh.configs[refresh]
        ),
        jsxA11y.flatConfigs.recommended,
        ...core(options),
        ...generated(options.generated, {
            ...GENERATED_JSX_RULES,
            'react-refresh/only-export-components': 'off',
        }),
    ])
}

function present<T>(...configs: (T | undefined)[]): T[] {
    return configs.filter(config => config !== undefined)
}

export default react
