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

export type RefreshTarget = 'next' | 'react-router' | 'recommended' | 'vite'

export const REACT_ROUTER_EXPORTS = [
    'action',
    'clientAction',
    'clientLoader',
    'ErrorBoundary',
    'handle',
    'headers',
    'HydrateFallback',
    'Layout',
    'links',
    'loader',
    'meta',
    'shouldRevalidate',
]

export function react({
    refresh = 'vite',
    ...options
}: ReactPresetOptions = {}): Linter.Config[] {
    return defineConfig([
        globalIgnores([
            'dist/**',
            'build/**',
            'coverage/**',
            ...(refresh === 'react-router' ? ['.react-router/**'] : []),
        ]),
        ...present<Linter.Config>(
            reactHooks.configs.flat.recommended,
            refreshConfig(refresh)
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

function refreshConfig(target: RefreshTarget): Linter.Config | undefined {
    if (target !== 'react-router') {
        return reactRefresh.configs[target]
    }

    return {
        ...reactRefresh.configs.vite,
        rules: {
            'react-refresh/only-export-components': [
                'error',
                {
                    allowCompoundComponents: true,
                    allowConstantExport: true,
                    allowExportNames: REACT_ROUTER_EXPORTS,
                },
            ],
        },
    }
}

export default react
