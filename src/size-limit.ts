import type { Check, SizeLimitConfig } from 'size-limit'

export type Budget = Pick<Check, 'ignore' | 'limit' | 'path'>

export function sizeLimit(budgets: Record<string, Budget>): SizeLimitConfig {
    return Object.entries(budgets).map(([name, budget]) => ({
        gzip: true,
        name,
        ...budget,
    }))
}

export default sizeLimit
