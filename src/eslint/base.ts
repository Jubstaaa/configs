import type { Linter } from 'eslint'

import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import vitest from '@vitest/eslint-plugin'
import prettier from 'eslint-config-prettier/flat'
import betterTailwind from 'eslint-plugin-better-tailwindcss'
import checkFile from 'eslint-plugin-check-file'
import depend from 'eslint-plugin-depend'
import jest from 'eslint-plugin-jest'
import noComments from 'eslint-plugin-no-comments'
import perfectionist from 'eslint-plugin-perfectionist'
import regexp from 'eslint-plugin-regexp'
import unicorn from 'eslint-plugin-unicorn'
import { defineConfig, includeIgnoreFile } from 'eslint/config'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import tseslint from 'typescript-eslint'

import { STYLE_CONFIGS } from './style.js'

const COMPLEXITY_LEVEL = 'warn'

const UNICORN_RULES = [
    'error-message',
    'no-array-push-push',
    'no-instanceof-builtins',
    'no-new-array',
    'no-typeof-undefined',
    'no-useless-fallback-in-spread',
    'no-useless-promise-resolve-reject',
    'no-useless-spread',
    'prefer-array-find',
    'prefer-array-flat',
    'prefer-array-flat-map',
    'prefer-array-some',
    'prefer-date-now',
    'prefer-includes',
    'prefer-node-protocol',
    'prefer-number-properties',
    'prefer-optional-catch-binding',
    'prefer-set-has',
    'prefer-string-replace-all',
    'prefer-string-slice',
    'prefer-string-starts-ends-with',
    'prefer-structured-clone',
    'prefer-type-error',
    'throw-new-error',
]

type ConfigInput = Parameters<typeof defineConfig>[number]

export const DEFAULT_INTERNAL_PATTERN = ['^@/']

export interface PresetOptions {
    generated?: string[] | undefined
    internalPattern?: string[] | undefined
    tailwindEntry?: string | undefined
    tsconfigRootDir?: string | undefined
}

const COMMENTS_RULES: Linter.Config = {
    rules: {
        '@eslint-community/eslint-comments/require-description': [
            'error',
            { ignore: [] },
        ],
    },
}

const UNICORN_CONFIG: Linter.Config = {
    plugins: { unicorn },
    rules: Object.fromEntries(
        UNICORN_RULES.map(rule => [`unicorn/${rule}`, 'error'])
    ),
}

const NAMING_LEVEL = 'error'

const FILENAME_CONFIG: Linter.Config[] = [
    {
        files: ['**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}'],
        rules: {
            'unicorn/filename-case': [
                NAMING_LEVEL,
                { case: 'kebabCase', checkDirectories: false },
            ],
        },
    },
    {
        files: ['**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}'],
        plugins: { 'check-file': checkFile },
        rules: {
            'check-file/folder-naming-convention': [
                NAMING_LEVEL,
                { '**/': 'NEXT_JS_APP_ROUTER_CASE' },
            ],
        },
    },
]

const GENERATED_RULES: Linter.RulesRecord = {
    '@stylistic/padding-line-between-statements': 'off',
    '@typescript-eslint/array-type': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/naming-convention': 'off',
    '@typescript-eslint/no-confusing-void-expression': 'off',
    '@typescript-eslint/no-deprecated': 'off',
    '@typescript-eslint/no-non-null-assertion': 'off',
    '@typescript-eslint/no-unnecessary-condition': 'off',
    '@typescript-eslint/no-unsafe-argument': 'off',
    '@typescript-eslint/no-unsafe-assignment': 'off',
    '@typescript-eslint/no-unsafe-member-access': 'off',
    '@typescript-eslint/no-unused-expressions': 'off',
    '@typescript-eslint/prefer-optional-chain': 'off',
    '@typescript-eslint/restrict-template-expressions': 'off',
    'arrow-body-style': 'off',
    'complexity': 'off',
    'curly': 'off',
    'max-lines': 'off',
    'max-lines-per-function': 'off',
    'object-shorthand': 'off',
    'perfectionist/sort-interfaces': 'off',
    'perfectionist/sort-jsx-props': 'off',
    'perfectionist/sort-object-types': 'off',
    'perfectionist/sort-objects': 'off',
}

export const GENERATED_JSX_RULES: Linter.RulesRecord = {
    'jsx-a11y/anchor-has-content': 'off',
    'jsx-a11y/click-events-have-key-events': 'off',
    'jsx-a11y/no-noninteractive-element-interactions': 'off',
    'react-hooks/set-state-in-effect': 'off',
}

export function generated(
    files: string[] | undefined,
    rules: Linter.RulesRecord = {}
): Linter.Config[] {
    if (files === undefined || files.length === 0) {
        return []
    }

    return [{ files, rules: { ...GENERATED_RULES, ...rules } }]
}

const IMPORT_DEPTH_CONFIG: Linter.Config = {
    files: ['**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}'],
    rules: {
        'no-restricted-imports': [
            'error',
            {
                patterns: [
                    {
                        group: ['../../*', '../..'],
                        message:
                            'Imports two or more levels up are not allowed: use the "@/" alias in apps, or the package "imports" field ("#...") in published libraries. "./x" and "../x" stay allowed.',
                    },
                ],
            },
        ],
    },
}

const LIBRARY_CHOICE_CONFIG: ConfigInput = {
    files: ['**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}'],
    plugins: { '@typescript-eslint': tseslint.plugin },
    rules: {
        '@typescript-eslint/no-restricted-imports': [
            'warn',
            {
                paths: [
                    {
                        message:
                            'Use motion ("motion/react"), the maintained successor of framer-motion.',
                        name: 'framer-motion',
                    },
                    {
                        message:
                            'Use lucide-react (lucide-react-native on React Native). FontAwesome stays for brand logos only (@fortawesome/free-brands-svg-icons).',
                        name: '@fortawesome/free-solid-svg-icons',
                    },
                    {
                        message:
                            'Use lucide-react (lucide-react-native on React Native). FontAwesome stays for brand logos only (@fortawesome/free-brands-svg-icons).',
                        name: '@fortawesome/free-regular-svg-icons',
                    },
                ],
                patterns: [
                    {
                        group: ['react-icons', 'react-icons/*'],
                        message:
                            'Use lucide-react (lucide-react-native on React Native); brand logos come from @fortawesome/free-brands-svg-icons.',
                    },
                    {
                        group: ['@heroui/*', '@nextui-org/*'],
                        message:
                            'Use shadcn/ui components (react-native-reusables on React Native).',
                    },
                ],
            },
        ],
    },
}

const COMPLEXITY_CONFIG: Linter.Config = {
    files: ['**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}'],
    rules: {
        'complexity': [COMPLEXITY_LEVEL, 15],
        'max-depth': [COMPLEXITY_LEVEL, 4],
        'max-lines': [
            COMPLEXITY_LEVEL,
            { max: 400, skipBlankLines: true, skipComments: true },
        ],
        'max-lines-per-function': [
            COMPLEXITY_LEVEL,
            {
                IIFEs: true,
                max: 100,
                skipBlankLines: true,
                skipComments: true,
            },
        ],
        'max-params': [COMPLEXITY_LEVEL, 5],
    },
}

const NO_COMMENTS_CONFIG: Linter.Config = {
    plugins: { 'no-comments': noComments },
    rules: {
        'no-comments/disallowComments': [
            'error',
            {
                allow: [
                    '/(usr|bin)/',
                    '#__PURE__',
                    '/ <reference',
                    '@jsx',
                    '@license',
                    '@preserve',
                    '@ts-',
                    '@vite-ignore',
                    '@vitest-environment',
                    'biome-ignore',
                    'c8 ignore',
                    'eslint',
                    'global',
                    'istanbul ',
                    'prettier-ignore',
                    'turbopackIgnore',
                    'v8 ignore',
                    'webpackChunkName',
                    'webpackIgnore',
                ],
            },
        ],
        'no-console': ['error', { allow: ['error', 'warn'] }],
    },
}

const TEST_FILES_CONFIG: Linter.Config = {
    files: [
        '**/*.test.{ts,tsx}',
        '**/*.spec.{ts,tsx}',
        'e2e/**',
        'test/**',
        'tests/**',
    ],
    rules: {
        '@typescript-eslint/await-thenable': 'off',
        '@typescript-eslint/no-confusing-void-expression': 'off',
        '@typescript-eslint/no-empty-function': 'off',
        '@typescript-eslint/no-non-null-assertion': 'off',
        '@typescript-eslint/no-unsafe-argument': 'off',
        '@typescript-eslint/no-unsafe-assignment': 'off',
        '@typescript-eslint/no-unsafe-call': 'off',
        '@typescript-eslint/no-unsafe-class-instance-assignment': 'off',
        '@typescript-eslint/no-unsafe-enum-assignment': 'off',
        '@typescript-eslint/no-unsafe-member-access': 'off',
        '@typescript-eslint/require-await': 'off',
        '@typescript-eslint/unbound-method': 'off',
        'max-lines': 'off',
        'max-lines-per-function': 'off',
        'no-console': 'off',
    },
}

const TEST_INTEGRITY_CONFIG: ConfigInput = {
    files: ['**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}'],
    plugins: { jest, vitest },
    rules: {
        'jest/no-disabled-tests': 'error',
        'jest/no-focused-tests': 'error',
        'vitest/no-disabled-tests': 'error',
        'vitest/no-focused-tests': ['error', { fixable: false }],
    },
    settings: { jest: { globalPackage: 'bun:test' } },
}

const SCRIPT_FILES_CONFIG: Linter.Config = {
    files: [
        'scripts/**',
        '**/bin/**',
        '**/cli.{ts,mts,js,mjs}',
        '**/*.config.{ts,mts,js,mjs}',
    ],
    rules: { 'no-console': 'off' },
}

export function base(options: PresetOptions = {}): Linter.Config[] {
    return defineConfig([...core(options), ...generated(options.generated)])
}

export function core({
    internalPattern = DEFAULT_INTERNAL_PATTERN,
    tailwindEntry,
    tsconfigRootDir,
}: PresetOptions = {}): Linter.Config[] {
    return defineConfig([
        ...gitignore(tsconfigRootDir),
        typescriptConfig(tsconfigRootDir),
        depend.configs['flat/recommended'],
        regexp.configs['flat/recommended'],
        comments.recommended,
        COMMENTS_RULES,
        ...tailwindConfigs(tailwindEntry),
        UNICORN_CONFIG,
        ...FILENAME_CONFIG,
        COMPLEXITY_CONFIG,
        IMPORT_DEPTH_CONFIG,
        LIBRARY_CHOICE_CONFIG,
        perfectionist.configs['recommended-natural'],
        importOrderConfig(internalPattern),
        NO_COMMENTS_CONFIG,
        TEST_FILES_CONFIG,
        TEST_INTEGRITY_CONFIG,
        SCRIPT_FILES_CONFIG,
        prettier,
        ...STYLE_CONFIGS,
    ])
}

function gitignore(root: string | undefined): Linter.Config[] {
    if (root === undefined) {
        return []
    }

    const file = join(root, '.gitignore')

    return existsSync(file) ? [includeIgnoreFile(file)] : []
}

function importOrderConfig(internalPattern: string[]): Linter.Config {
    return {
        rules: {
            'perfectionist/sort-imports': [
                'error',
                { internalPattern, type: 'natural' },
            ],
        },
    }
}

function tailwindConfigs(entry: string | undefined): Linter.Config[] {
    if (!entry) {
        return []
    }

    return [
        {
            ...betterTailwind.configs['correctness-error'],
            settings: { 'better-tailwindcss': { entryPoint: entry } },
        },
    ]
}

function typescriptConfig(tsconfigRootDir: string | undefined): ConfigInput {
    return {
        extends: [
            tseslint.configs.strictTypeChecked,
            tseslint.configs.stylisticTypeChecked,
        ],
        files: ['**/*.{ts,tsx,mts,cts}'],
        languageOptions: {
            parserOptions: { projectService: true, tsconfigRootDir },
        },
        rules: {
            '@typescript-eslint/consistent-type-imports': [
                'error',
                { fixStyle: 'inline-type-imports' },
            ],
            '@typescript-eslint/no-empty-function': [
                'error',
                { allow: ['arrowFunctions'] },
            ],
            '@typescript-eslint/no-import-type-side-effects': 'error',
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    argsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                },
            ],
            '@typescript-eslint/prefer-nullish-coalescing': [
                'error',
                { ignorePrimitives: { string: true } },
            ],
            '@typescript-eslint/restrict-template-expressions': [
                'error',
                { allowNumber: true },
            ],
        },
    }
}

export default base
