import assert from 'node:assert/strict'
import { test } from 'vitest'

import {
    sentryBrowserOptions,
    sentryOptions,
} from '../packages/sentry-config/src/index.js'

test('events leave without the host name', () => {
    const event = { message: 'boom', server_name: 'droplet-1' }

    assert.deepEqual(sentryOptions.beforeSend(event), { message: 'boom' })
})

test('the browser options keep every common filter', () => {
    for (const error of sentryOptions.ignoreErrors) {
        assert.ok(sentryBrowserOptions.ignoreErrors.includes(error))
    }

    assert.equal(
        sentryBrowserOptions.dataCollection,
        sentryOptions.dataCollection
    )
    assert.equal(sentryBrowserOptions.maxBreadcrumbs, 0)
})
