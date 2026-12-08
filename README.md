# configs

Shared ESLint, TypeScript, Prettier, Renovate, dependency-cruiser, size-limit, hadolint and alint configuration for the repositories in this account.

## Architecture

```mermaid
flowchart LR
    repo[configs repository] -->|npm trusted publishing| pkg["@jubstaa/config"]
    repo -->|github preset| renovate[Renovate]
    pkg --> eslint[ESLint presets]
    pkg --> ts[tsconfig bases]
    pkg --> prettier[Prettier]
    pkg --> rules[dependency-cruiser, size-limit, hadolint, alint]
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

- `generated: ['src/components/ui/**']` keeps the output of a generator such as shadcn/ui unchanged by turning off the rules such code breaks for those globs only.
- `internalPattern: ['^@/', '^#site/']` when the path alias is not `@/`.
- `tailwindEntry: 'src/app/globals.css'` (`next` and `react`) turns on the `eslint-plugin-better-tailwindcss` correctness rules.

On top of `strictTypeChecked` and `stylisticTypeChecked`, every preset:

- sorts imports, exports, union members and other lists whose order carries no meaning, but never object keys, interface or object type members, or JSX props; makes type-only imports inline, and allows imports at most one level up (`@/` in apps, the `imports` field `#...` in libraries);
- reports unused code, with a leading `_` for a deliberate placeholder;
- limits `console` to `error` and `warn`, except in scripts, config files and tests;
- requires kebab-case file and folder names (Next.js conventions such as `[slug]`, `(group)` and `_private` stay valid);
- warns above `complexity` 15, `max-depth` 4, `max-params` 5, `max-lines-per-function` 100 and `max-lines` 400 (tests skip the line limits);
- requires a description on every `eslint-disable` directive;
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
- Majors wait for a human, and so do Payload (a bump can need a migration), Next and React (prerendering and the RSC runtime), Tailwind (the generated CSS), GitHub Actions and container majors (they run next to deploy secrets). A rule only matches packages the project has.
- ESLint and Vite each move as one group. TypeScript majors are held until typescript-eslint supports TypeScript 7.
- New npm, Cargo and Actions releases wait a week, since compromised versions are usually pulled within days; security updates do not wait.
- Expo packages move as one group; the versions an Expo SDK pins are held only in `apps/mobile`, so web projects keep moving.

### Dependency rules

```ts
export default {
    extends: '@jubstaa/config/dependency-cruiser',
    forbidden: [],
}
```

The shared rules forbid cycles, orphans, dev dependencies in shipped code and unresolvable, deprecated or undeclared imports. A project rule with the same name replaces the shared one. `dependency-cruiser.js` also sits at the package root, because dependency-cruiser resolves `extends` without the `exports` map.

### Bundle size budgets

```ts
import { sizeLimit } from '@jubstaa/config/size-limit'

export default sizeLimit({
    web: { limit: '120 kB', path: 'apps/web/out/_next/static/**/*.js' },
})
```

Run `bunx size-limit` after the build with `size-limit` and `@size-limit/file` installed. Every budget is a gzip check named after its key; set each limit slightly above today's measured size.

### Dockerfile lint

`hadolint.yaml` ignores `DL3008` and `DL3018` (pinned `apt-get install` and `apk add` versions break when the distribution drops old packages; the base image digest is the pin) and `DL3066`, and keeps every other rule. The `quality-gate` workflow uses it unless the repository has its own `.hadolint.yaml`. An image that serves HTTP opts in to the missing-`HEALTHCHECK` rule:

```yaml
override:
    error:
        - DL3057
```

### Repository checks

`alint.yml` checks basic repository hygiene: `LICENSE`, `README.md`, `CODEOWNERS`, a committed lockfile, required `package.json` fields, `.node-version`, `.gitignore` entries, `.env.example` when an app reads credentials, no committed `.env`, and no `CLAUDE.md`, `AGENTS.md` or `docs/`. The `doctor` workflow runs it on every pull request:

```sh
uvx alint check -c node_modules/@jubstaa/config/alint.yml
```

Branch protection lives in [protect-main](https://github.com/Jubstaaa/protect-main).

## Development

The presets are TypeScript compiled by `tsc` into `dist/`, so the type-aware rules check the presets themselves.

```bash
bun install
bun run lint && bun run typecheck && bun test
bun run presets:check
bun run pack:check
```

The package is published through npm trusted publishing without `NODE_AUTH_TOKEN`: npm falls back to token authentication when one is set, and the OIDC identity also signs provenance.

## License

[MIT](LICENSE)
