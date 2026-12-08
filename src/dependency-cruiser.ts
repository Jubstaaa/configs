import type { IConfiguration } from 'dependency-cruiser'

const config: IConfiguration = {
    forbidden: [
        {
            from: {},
            name: 'no-circular',
            severity: 'error',
            to: { circular: true },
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
