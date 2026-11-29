import type { Config } from 'prettier'

import * as tailwindcss from 'prettier-plugin-tailwindcss'

import base from './index.js'

export interface TailwindOptions {
    functions?: string[] | undefined
    stylesheet?: string | undefined
}

export function tailwind({
    functions,
    stylesheet,
}: TailwindOptions = {}): Config {
    return {
        ...base,
        plugins: [...(base.plugins ?? []), tailwindcss],
        ...(functions ? { tailwindFunctions: functions } : {}),
        ...(stylesheet ? { tailwindStylesheet: stylesheet } : {}),
    }
}

export default tailwind()
