import assert from 'node:assert/strict'
import { test } from 'vitest'

import { securityHeaders } from '../src/security-headers.js'

test('the baseline sets no CSP and no deprecated X-XSS-Protection', () => {
    const names = new Set(
        Object.keys(securityHeaders).map(name => name.toLowerCase())
    )

    assert.ok(!names.has('content-security-policy'))
    assert.ok(!names.has('x-xss-protection'))
    assert.equal(securityHeaders['X-Content-Type-Options'], 'nosniff')
})
