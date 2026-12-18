declare module 'eslint-plugin-depend' {
    import type { Linter } from 'eslint'

    const plugin: { configs: { 'flat/recommended': Linter.Config } }

    export default plugin
}

declare module 'prettier-plugin-tailwindcss' {
    import type { Plugin } from 'prettier'

    const plugin: Plugin
    export = plugin
}
