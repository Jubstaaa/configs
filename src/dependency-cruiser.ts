import type { IConfiguration } from 'dependency-cruiser'

const TEST_FILE = '[.](?:test|spec)[.]tsx?$'

const config: IConfiguration = {
    forbidden: [
        {
            from: {},
            name: 'no-circular',
            severity: 'error',
            to: { circular: true },
        },
        {
            from: {
                orphan: true,
                pathNot: [
                    '[.]d[.]ts$',
                    '(^|/)tsconfig[.]json$',
                    '(^|/)[.][^/]+[.](?:js|cjs|mjs|ts|cts|mts|json)$',
                    '[.]config[.](?:js|cjs|mjs|ts|cts|mts)$',
                    TEST_FILE,
                ],
            },
            name: 'no-orphans',
            severity: 'error',
            to: {},
        },
        {
            from: { path: '^(src|app|lib)/', pathNot: TEST_FILE },
            name: 'not-to-dev-dep',
            severity: 'error',
            to: {
                dependencyTypes: ['npm-dev'],
                dependencyTypesNot: ['type-only'],
                pathNot: ['node_modules/@types/'],
            },
        },
        {
            from: {},
            name: 'no-non-package-json',
            severity: 'error',
            to: { dependencyTypes: ['npm-no-pkg', 'npm-unknown'] },
        },
        {
            from: {},
            name: 'not-to-unresolvable',
            severity: 'error',
            to: { couldNotResolve: true },
        },
        {
            from: {},
            name: 'not-to-deprecated',
            severity: 'error',
            to: { dependencyTypes: ['deprecated'] },
        },
        {
            from: {},
            name: 'no-duplicate-dep-types',
            severity: 'error',
            to: {
                dependencyTypesNot: ['type-only'],
                moreThanOneDependencyType: true,
            },
        },
    ],
    options: {
        doNotFollow: { path: 'node_modules' },
        enhancedResolveOptions: {
            conditionNames: ['import', 'require', 'node', 'default', 'types'],
            exportsFields: ['exports'],
            extensions: ['.ts', '.tsx', '.js', '.mjs', '.cjs', '.json'],
            mainFields: ['module', 'main', 'types', 'typings'],
        },
        tsConfig: { fileName: 'tsconfig.json' },
        tsPreCompilationDeps: true,
    },
}

export default config
