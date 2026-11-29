import { ESLint } from 'eslint'

import { library } from '../src/eslint/library.js'
import { next } from '../src/eslint/next.js'
import { node } from '../src/eslint/node.js'
import { react } from '../src/eslint/react.js'

const presets = { library, next, node, react }
const [name = '', filePath = '', text = ''] = process.argv.slice(2)
const preset = presets[name as keyof typeof presets]

const eslint = new ESLint({
    cwd: process.cwd(),
    overrideConfig: preset({ tsconfigRootDir: process.cwd() }),
    overrideConfigFile: true,
})
const [result] = await eslint.lintText(text, { filePath })

process.stdout.write(
    JSON.stringify(
        (result?.messages ?? []).map(
            message => message.ruleId ?? message.message
        )
    )
)
