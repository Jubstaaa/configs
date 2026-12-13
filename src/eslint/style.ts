import type { Linter } from 'eslint'

import stylistic from '@stylistic/eslint-plugin'

const PADDING_STATEMENTS = [
    'block-like',
    'do',
    'for',
    'if',
    'switch',
    'try',
    'while',
]

const DECLARATIONS = ['const', 'let', 'using', 'var']

const STYLE_CONFIG: Linter.Config = {
    files: ['**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}'],
    plugins: { '@stylistic': stylistic },
    rules: {
        '@stylistic/padding-line-between-statements': [
            'error',
            { blankLine: 'always', next: '*', prev: 'directive' },
            { blankLine: 'always', next: '*', prev: 'import' },
            { blankLine: 'any', next: 'import', prev: 'import' },
            { blankLine: 'always', next: '*', prev: DECLARATIONS },
            { blankLine: 'any', next: DECLARATIONS, prev: DECLARATIONS },
            { blankLine: 'always', next: PADDING_STATEMENTS, prev: '*' },
            { blankLine: 'always', next: '*', prev: 'block-like' },
            { blankLine: 'always', next: 'return', prev: '*' },
        ],
        'arrow-body-style': ['error', 'as-needed'],
        'curly': ['error', 'all'],
        'object-shorthand': ['error', 'always'],
        'perfectionist/sort-interfaces': ['error', { type: 'natural' }],
        'perfectionist/sort-jsx-props': [
            'error',
            {
                customGroups: [
                    {
                        elementNamePattern: '^(key|ref)$',
                        groupName: 'reserved',
                    },
                    { elementNamePattern: '^on[A-Z]', groupName: 'callback' },
                ],
                groups: ['reserved', 'unknown', 'callback'],
                type: 'natural',
            },
        ],
        'perfectionist/sort-object-types': ['error', { type: 'natural' }],
        'perfectionist/sort-objects': [
            'error',
            {
                type: 'unsorted',
                useConfigurationIf: { objectType: 'non-destructured' },
            },
            { type: 'natural' },
        ],
    },
}

const NAMING_CONVENTION_CONFIG: Linter.Config = {
    files: ['**/*.{ts,tsx,mts,cts}'],
    rules: {
        '@typescript-eslint/naming-convention': [
            'error',
            {
                format: ['camelCase'],
                leadingUnderscore: 'allow',
                selector: 'default',
                trailingUnderscore: 'allow',
            },
            {
                format: ['camelCase', 'PascalCase', 'UPPER_CASE'],
                selector: 'import',
            },
            {
                format: ['camelCase', 'PascalCase', 'UPPER_CASE'],
                leadingUnderscore: 'allow',
                selector: 'variable',
                trailingUnderscore: 'allow',
            },
            { format: ['camelCase', 'PascalCase'], selector: 'function' },
            {
                format: ['camelCase', 'PascalCase'],
                leadingUnderscore: 'allow',
                selector: 'parameter',
            },
            { format: ['PascalCase'], selector: 'typeLike' },
            { format: ['PascalCase', 'UPPER_CASE'], selector: 'enumMember' },
            {
                format: null,
                selector: [
                    'objectLiteralMethod',
                    'objectLiteralProperty',
                    'typeMethod',
                    'typeProperty',
                ],
            },
            {
                format: null,
                modifiers: ['destructured'],
                selector: ['parameter', 'variable'],
            },
        ],
    },
}

export const STYLE_CONFIGS: Linter.Config[] = [
    STYLE_CONFIG,
    NAMING_CONVENTION_CONFIG,
]
