import type { Linter } from 'eslint'

import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import prettier from 'eslint-config-prettier/flat'
import betterTailwind from 'eslint-plugin-better-tailwindcss'
import depend from 'eslint-plugin-depend'
import noComments from 'eslint-plugin-no-comments'
import perfectionist from 'eslint-plugin-perfectionist'
import regexp from 'eslint-plugin-regexp'
import unicorn from 'eslint-plugin-unicorn'
import { defineConfig, includeIgnoreFile } from 'eslint/config'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import tseslint from 'typescript-eslint'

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

export const DEFAULT_INTERNAL_PATTERN = ['^@/']

export interface PresetOptions {
    internalPattern?: string[] | undefined
    tailwindEntry?: string | undefined
    tsconfigRootDir?: string | undefined
}

export function base({
    internalPattern = DEFAULT_INTERNAL_PATTERN,
    tailwindEntry,
    tsconfigRootDir,
}: PresetOptions = {}): Linter.Config[] {
    return defineConfig([
        ...gitignore(tsconfigRootDir),
        {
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
        },

        depend.configs['flat/recommended'],
        regexp.configs['flat/recommended'],
        comments.recommended,
        {
            rules: {
                '@eslint-community/eslint-comments/require-description': [
                    'error',
                    { ignore: [] },
                ],
            },
        },
        ...(tailwindEntry
            ? [
                  {
                      ...betterTailwind.configs['correctness-error'],
                      settings: {
                          'better-tailwindcss': { entryPoint: tailwindEntry },
                      },
                  } as Linter.Config,
              ]
            : []),
        {
            plugins: { unicorn },
            rules: Object.fromEntries(
                UNICORN_RULES.map(rule => [`unicorn/${rule}`, 'error'])
            ),
        },

        {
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
        },

        perfectionist.configs['recommended-natural'],
        {
            rules: {
                'perfectionist/sort-imports': [
                    'error',
                    { internalPattern, type: 'natural' },
                ],
            },
        },

        {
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
                            '@vitest-environment',
                            'biome-ignore',
                            'c8 ignore',
                            'eslint',
                            'global',
                            'istanbul ',
                            'prettier-ignore',
                            'v8 ignore',
                        ],
                    },
                ],
                'no-console': ['error', { allow: ['error', 'warn'] }],
            },
        },

        {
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
        },
        {
            files: [
                'scripts/**',
                '**/bin/**',
                '**/cli.{ts,mts,js,mjs}',
                '**/*.config.{ts,mts,js,mjs}',
            ],
            rules: { 'no-console': 'off' },
        },

        prettier,
    ])
}

function gitignore(root: string | undefined): Linter.Config[] {
    if (root === undefined) return []
    const file = join(root, '.gitignore')

    return existsSync(file) ? [includeIgnoreFile(file)] : []
}

export default base
