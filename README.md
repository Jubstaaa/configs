# configs

Shared ESLint, TypeScript, Prettier, Renovate, lefthook, dependency-cruiser, size-limit, Lighthouse CI, hadolint, security header, Sentry and alint configuration for the repositories in this account.

## Architecture

```mermaid
flowchart LR
    repo[configs repository] -->|npm trusted publishing| pkg["@jubstaa/config"]
    repo -->|github preset| renovate[Renovate]
    pkg --> eslint[ESLint presets]
    pkg --> ts[tsconfig bases]
    pkg --> prettier[Prettier]
    pkg --> rules[dependency-cruiser, size-limit, Lighthouse CI, hadolint, alint, Sentry]
    eslint & ts & prettier & rules --> project[Each project]
    rules --> gate[deploy-actions quality-gate and doctor]
    renovate --> project
```

A project installs one package and extends it; the reusable workflows of [deploy-actions](https://github.com/Jubstaaa/deploy-actions) read the same files in CI.

## Getting started

```bash
bun add -D @jubstaa/config
```

`.editorconfig` cannot be installed from a package; copy the one at the root of this repository.

## Usage

### ESLint

Pick the preset for the project and pass it the directory holding `tsconfig.json`:

```ts
import { next } from '@jubstaa/config/eslint/next'

export default next({ tsconfigRootDir: import.meta.dirname })
```

`next` for a Next.js app, `react` for a React app, `node` for a server or CLI, `library` for a published package, `base` for anything else. Each returns a flat config array; put project rules after it. The presets ship their types, and ESLint 10 loads `eslint.config.ts` through `jiti`, which this package brings.

- `generated: ['src/components/ui/**']` keeps the output of a generator such as shadcn/ui unchanged by turning off the rules such code breaks, and the sorting, blank-line and naming rules, for those globs only.
- `internalPattern: ['^@/', '^#site/']` when the path alias is not `@/`.
- `tailwindEntry: 'src/app/globals.css'` (`next` and `react`) turns on the `eslint-plugin-better-tailwindcss` correctness rules.
- `refresh` (`react`): `'vite'` by default; `'react-router'` for React Router framework mode allows the route module exports (`meta`, `links`, `headers`, `loader`, `clientLoader`, `action`, `clientAction`, `HydrateFallback`, `ErrorBoundary`, `Layout`, `handle`, `shouldRevalidate`) next to the component and ignores `.react-router/`; `'next'` and `'recommended'` use the plugin's presets of those names.

On top of `strictTypeChecked` and `stylisticTypeChecked`, every preset:

- sorts imports, exports, union members, interface and object type members, destructured keys and other lists whose order carries no meaning, but never object literal keys; makes type-only imports inline, and allows imports at most one level up (`@/` in apps, the `imports` field `#...` in libraries);
- sorts JSX props with `key` and `ref` first and `on*` callbacks last; a spread prop keeps its place and splits the sort;
- puts a blank line after imports, directives and a group of declarations, around block statements (`if`, loops, `try`, `switch`, functions) and before `return`; requires braces on every block (`curly: all`), `object-shorthand` and concise arrow bodies;
- checks names: camelCase by default, PascalCase for types, components and imports, UPPER_CASE for constants and enum members; object keys, type properties and destructured names stay free;
- reports unused code, with a leading `_` for a deliberate placeholder;
- limits `console` to `error` and `warn`, except in scripts, config files and tests;
- requires kebab-case file and folder names (Next.js conventions such as `[slug]`, `(group)` and `_private` stay valid);
- warns above `complexity` 15, `max-depth` 4, `max-params` 5, `max-lines-per-function` 100 and `max-lines` 400 (tests skip the line limits);
- forbids comments except tool directives (`eslint-disable`, `@ts-expect-error`, `@vitest-environment`, `/// <reference`, `#__PURE__`, bundler hints such as `webpackIgnore`, `turbopackIgnore` and `@vite-ignore`, coverage and Prettier ignores); the reason for a change goes in its pull request;
- requires a description on every `eslint-disable` directive and `@ts-expect-error`, and bans `@ts-ignore`, `@ts-nocheck` and an `eslint-disable` that names no rule;
- fails on skipped and focused vitest tests (`it.skip`, `describe.only`, `xit`), also inside an `if`; `skipIf`, `runIf`, `todo` and Playwright's conditional `test.skip(condition)` stay allowed;
- warns on `framer-motion`, `react-icons`, FontAwesome solid and regular, `@heroui` and `@nextui-org`, naming the replacement;
- runs `eslint-plugin-depend` and the unicorn rules that prefer platform methods.

### TypeScript

```json
{
    "extends": "@jubstaa/config/tsconfig/next",
    "compilerOptions": { "paths": { "@/*": ["./src/*"] } },
    "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"]
}
```

`paths`, `include` and `exclude` describe the project's layout, so they stay in the project. The bases are `base`, `library`, `next`, `node` and `vite` (a Vite app: DOM libs, `react-jsx`, `vite/client` types, no emit; `types` replaces rather than merges, so a project that adds `vitest/globals` lists `vite/client` again). All of them add `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`, `noImplicitReturns`, `noFallthroughCasesInSwitch` and `verbatimModuleSyntax`, and set no `outDir`.

### Prettier

Prettier owns formatting (four spaces, no semicolons, single quotes, `es5` trailing commas), and the ESLint presets turn off the rules it covers.

```json
{ "prettier": "@jubstaa/config/prettier" }
```

`@jubstaa/config/prettier/tailwind` adds the Tailwind class sorter and `package.json` key sorting. For a stylesheet other than the default, call it: `tailwind({ stylesheet: './src/styles/global.css' })`.

### Renovate

```json
{ "extends": ["github>Jubstaaa/configs"] }
```

The policy lives in `default.json`:

- Patch and minor updates merge through platform automerge, which waits for the required checks, so no repository holds a token to merge its own pull requests.
- Majors of other packages wait for a human, and so do Payload (a bump can need a migration), Next and React (prerendering and the RSC runtime), Tailwind (the generated CSS), GitHub Actions majors and container majors (they run next to deploy secrets). A rule only matches packages the project has.
- ESLint and Vite each move as one group. TypeScript majors are held until typescript-eslint supports TypeScript 7.
- New npm, Cargo, Actions and container releases wait a week, since compromised versions are usually pulled within days; security updates do not wait.
- Renovate cannot age lock file maintenance or transitive lockfile updates: the package manager picks those versions. Bun repositories therefore set the same week in `bunfig.toml`, which `alint.yml` checks (`bun-minimum-release-age`, a warning while repositories adopt it):

```toml
[install]
minimumReleaseAge = 604800
minimumReleaseAgeExcludes = ["@jubstaa/config"]
```

- Expo packages move as one group; the versions an Expo SDK pins are held only in `apps/mobile`, so web projects keep moving.
- Own packages (`Jubstaaa/**` and `@jubstaa/**`) arrive as one `jubstaa` pull request at any time, with no waiting period, and merge once CI is green, majors included: the consumer's required `check` is the contract test. `@jubstaa/config` and the lefthook remote `ref` arrive together as one `jubstaa-config` pull request. Security updates ignore every schedule.
- Runtime dependencies (`dependencies`) are committed as `fix(deps)` on their own branch, also when only the lockfile moves, so release-please ships them in apps and bundled artifacts; development dependencies, Actions and container images stay `chore(deps)`. A published library whose users resolve its `^` ranges themselves can type lockfile-only runtime updates as `chore` in its own `renovate.json`.

### Dependency rules

```ts
export default {
    extends: '@jubstaa/config/dependency-cruiser',
    forbidden: [],
}
```

The shared rules forbid cycles, imports of deprecated packages and a package listed under two dependency types. Unused files, unlisted and unresolvable imports and dev dependencies in shipped code are left to knip and `tsc`. A project rule with the same name replaces the shared one. `dependency-cruiser.js` also sits at the package root, because dependency-cruiser resolves `extends` without the `exports` map.

### Git hooks

`lefthook/default.yml` holds the hooks every repository shares; a project pulls it in as a lefthook remote and keeps only the line that runs lefthook in its dev container:

```yaml
lefthook: docker compose run --rm -T -v $(git rev-parse --path-format=absolute --git-common-dir):$(git rev-parse --path-format=absolute --git-common-dir) dev bunx lefthook

remotes:
    - git_url: https://github.com/Jubstaaa/configs
      ref: v3.22.0
      configs:
          - lefthook/default.yml
```

- `pre-commit` runs `eslint --fix`, then `prettier --write`, on the staged files only and stages what they fixed. Before ESLint it runs the project's `generate` script when there is one, so type-aware rules see generated types (velite, `next typegen`) in a fresh clone.
- `pre-push` runs the local part of the `quality-gate`: `bun run verify`, the `audit` script when there is one, and alint with this package's `alint.yml` (`@asamarts/alint` 0.23.0, the version `setup-alint` in deploy-actions pins). A failing check stops the push. zizmor, actionlint, hadolint and Trivy stay in CI: they ship as Python, Go or Haskell binaries, not in the Bun dev image.
- The `quality-gate` workflow stays the full check.

A project whose `package.json` is not at the root sets the folder on the named jobs, which lefthook merges with the remote ones:

```yaml
pre-commit:
    jobs:
        - name: lint
          root: app/
        - name: format
          root: app/
pre-push:
    jobs:
        - name: verify
          root: app/
        - name: audit
          root: app/
        - name: alint
          run: bunx @asamarts/alint@0.23.0 check -c app/node_modules/@jubstaa/config/alint.yml
```

### Bundle size budgets

```ts
import { sizeLimit } from '@jubstaa/config/size-limit'

export default sizeLimit({
    web: { limit: '120 kB', path: 'apps/web/out/_next/static/**/*.js' },
})
```

Run `bunx size-limit` after the build with `size-limit` and `@size-limit/file` installed. Every budget is a gzip check named after its key; set each limit slightly above today's measured size.

### Dockerfile lint

`hadolint.yaml` ignores `DL3008` and `DL3018` (pinned `apt-get install` and `apk add` versions break when the distribution drops old packages; the base image digest is the pin) and `DL3066`, and keeps every other rule. `hadolint-http.yaml` adds the missing-`HEALTHCHECK` rule (`DL3057`) as an error, for a repository whose image serves HTTP. The `quality-gate` workflow uses `hadolint.yaml`, or `hadolint-http.yaml` with `hadolint-preset: http`, unless the repository has its own `.hadolint.yaml`.

### Security headers

```ts
import { securityHeaders } from '@jubstaa/config/security-headers'

const headers = Object.entries({
    ...securityHeaders,
    'X-Frame-Options': 'SAMEORIGIN',
}).map(([key, value]) => ({ key, value }))
```

The baseline response headers every web app sends: HSTS, `nosniff`, a strict referrer policy, no camera, microphone or geolocation, `same-origin` opener policy and no framing. Spread it and override a value an app needs differently; the Content-Security-Policy stays in each app, since its sources differ.

### Lighthouse CI

```json
{
    "ci": {
        "extends": "./node_modules/@jubstaa/config/lighthouse.json",
        "collect": { "url": ["http://localhost/"] }
    }
}
```

`lighthouse.json` asserts accessibility, best practices and performance scores and a full SEO score, over three runs. `extends` is a file path relative to the config, so an app inside a workspace points at the hoisted copy (`../../node_modules/@jubstaa/config/lighthouse.json`). The project keeps its pages, server and overrides; a key it sets wins. The config stays JSON, since the `lighthouse` workflow of deploy-actions reads its URLs with `jq`.

### Sentry

```ts
import { sentryBrowserOptions } from '@jubstaa/config/sentry'

Sentry.init({
    ...sentryBrowserOptions,
    dsn,
    integrations: integrations =>
        integrations.filter(({ name }) => name !== 'BrowserSession'),
    release,
})
```

`sentryOptions` turns off every `dataCollection` field, breadcrumbs and client reports, drops the host name from events and ignores aborted requests. `sentryBrowserOptions` adds the browser extension URLs and the `ResizeObserver` loop warnings. Both are plain objects for any Sentry SDK; `dsn`, `environment`, `release` and `integrations` stay in the app. A server app whose production image installs only `dependencies` uses the same options from [`@jubstaa/sentry-config`](packages/sentry-config), a package without dependencies.

### Repository checks

`alint.yml` checks basic repository hygiene: `LICENSE`, `README.md` (a `# name` title on the first line and `## License` as the last section), `CODEOWNERS`, a committed lockfile, required `package.json` fields, `.node-version`, `.gitignore` entries, `.env.example` when an app reads credentials, no `CLAUDE.md` or `AGENTS.md` at any depth and no `docs/` folder. It also fails on comments in YAML, shell scripts, Dockerfiles, TOML files and Caddyfiles, other than version pins and tool directives (`shellcheck`, `hadolint`, `renovate:`, `zizmor:`, parser directives and the shebang). It warns when a folder with a `bun.lock` has no `bunfig.toml` minimum release age next to it, on comments in Rust (other than `// SAFETY:`), SQL (other than migration markers) and CSS (other than `/*!` headers and tool directives), on a package whose README has no `## Getting started` section, and on a package without a `verify` script or a `lefthook.yml` that pulls in `lefthook/default.yml` from this repository by tag. It fails on a workflow job that runs steps without `timeout-minutes` and on a `pull_request` workflow without a `concurrency` group. The `doctor` workflow runs it on every pull request:

```sh
uvx alint check -c node_modules/@jubstaa/config/alint.yml
```

Branch protection lives in [protect-main](https://github.com/Jubstaaa/protect-main).

## Development

Requires Docker only.

```sh
docker compose up --watch
```

This installs the dependencies inside the container and runs the tests in watch mode. The lefthook hooks of this repository's own `lefthook/default.yml`, pinned by tag like everywhere else, run in the container; pre-push runs alint against the `alint.yml` in the working tree instead of the published one. If the hooks are missing, write them with `docker compose run --rm dev bunx lefthook install`. Run the full checks by hand with:

```sh
docker compose run --rm dev bun run verify
```

The presets are TypeScript compiled by `tsc` into `dist/`, so the type-aware rules check the presets themselves.

The package is published through npm trusted publishing without `NODE_AUTH_TOKEN`: npm falls back to token authentication when one is set, and the OIDC identity also signs provenance.

## License

[MIT](LICENSE)
