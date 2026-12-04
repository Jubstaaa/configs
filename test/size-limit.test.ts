import assert from 'node:assert/strict'
import { test } from 'node:test'

import { sizeLimit } from '../src/size-limit.js'

void test('every budget becomes a named gzip check', () => {
    assert.deepEqual(
        sizeLimit({
            admin: { limit: '120 kB', path: 'apps/admin/out/**/*.js' },
            web: { limit: '90 kB', path: 'apps/web/out/**/*.js' },
        }),
        [
            {
                gzip: true,
                limit: '120 kB',
                name: 'admin',
                path: 'apps/admin/out/**/*.js',
            },
            {
                gzip: true,
                limit: '90 kB',
                name: 'web',
                path: 'apps/web/out/**/*.js',
            },
        ]
    )
})
