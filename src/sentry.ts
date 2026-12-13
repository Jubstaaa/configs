import type { Options } from '@sentry/core'

export const sentryOptions = {
    beforeSend: withoutServerName,
    dataCollection: {
        cookies: false,
        databaseQueryData: false,
        genAI: { inputs: false, outputs: false },
        graphQL: { document: false, variables: false },
        httpBodies: [],
        httpHeaders: false,
        queues: false,
        stackFrameVariables: false,
        urlQueryParams: false,
        userInfo: false,
    },
    ignoreErrors: [
        'AbortError',
        'The operation was aborted',
        'The user aborted a request',
        'Non-Error promise rejection captured',
    ],
    maxBreadcrumbs: 0,
    sendClientReports: false,
} satisfies Partial<Options>

export const sentryBrowserOptions = {
    ...sentryOptions,
    denyUrls: [
        /^chrome-extension:\/\//,
        /^moz-extension:\/\//,
        /^safari(-web)?-extension:\/\//,
    ],
    ignoreErrors: [
        'ResizeObserver loop completed with undelivered notifications.',
        'ResizeObserver loop limit exceeded',
        ...sentryOptions.ignoreErrors,
    ],
} satisfies Partial<Options>

function withoutServerName<Event extends { server_name?: string }>(
    event: Event
): Event {
    delete event.server_name

    return event
}
