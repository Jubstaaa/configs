declare module 'eslint-plugin-no-comments' {
    import type { ESLint } from 'eslint'

    const plugin: ESLint.Plugin
    export default plugin
}

declare module 'eslint-plugin-jsx-a11y' {
    import type { Linter } from 'eslint'

    const plugin: {
        flatConfigs: { recommended: Linter.Config; strict: Linter.Config }
    }
    export default plugin
}

declare module 'eslint-plugin-depend' {
    import type { Linter } from 'eslint'

    const plugin: { configs: { 'flat/recommended': Linter.Config } }
    export default plugin
}

declare module 'eslint-plugin-regexp' {
    import type { Linter } from 'eslint'

    const plugin: { configs: { 'flat/recommended': Linter.Config } }
    export default plugin
}

declare module 'eslint-plugin-better-tailwindcss' {
    import type { Linter } from 'eslint'

    const plugin: { configs: { 'correctness-error': Linter.Config } }
    export default plugin
}

declare module '@eslint-community/eslint-plugin-eslint-comments/configs' {
    import type { Linter } from 'eslint'

    const configs: { recommended: Linter.Config }
    export default configs
}

declare module 'prettier-plugin-packagejson' {
    import type { Plugin } from 'prettier'

    const plugin: Plugin
    export = plugin
}

declare module 'prettier-plugin-tailwindcss' {
    import type { Plugin } from 'prettier'

    const plugin: Plugin
    export = plugin
}
