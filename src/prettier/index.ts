import type { Config } from 'prettier'

import * as packageJson from 'prettier-plugin-packagejson'

const config: Config = {
    arrowParens: 'avoid',
    bracketSameLine: true,
    bracketSpacing: true,
    plugins: [packageJson],
    quoteProps: 'consistent',
    semi: false,
    singleQuote: true,
    tabWidth: 4,
    trailingComma: 'es5',
    useTabs: false,
}

export default config
