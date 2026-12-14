# @jubstaa/sentry-config

Privacy-first Sentry options for any Sentry SDK, as a package without dependencies that a server app can install as a runtime dependency.

## Getting started

```bash
bun add @jubstaa/sentry-config
```

## Usage

```ts
import { sentryOptions } from '@jubstaa/sentry-config'

Sentry.init({
    ...sentryOptions,
    dsn,
    integrations: integrations =>
        integrations.filter(({ name }) => name !== 'ProcessSession'),
    release,
})
```

`sentryOptions` turns off every `dataCollection` field, breadcrumbs and client reports, drops the host name from events and ignores aborted requests. `sentryBrowserOptions` adds the browser extension URLs and the `ResizeObserver` loop warnings. Both are plain objects; `dsn`, `environment`, `release` and `integrations` stay in the app, and a key the app sets after the spread wins.

## License

[MIT](LICENSE)
