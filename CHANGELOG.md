# Changelog

## [5.4.1](https://github.com/Jubstaaa/configs/compare/v5.4.0...v5.4.1) (2026-12-29)


### Bug Fixes

* **deps:** update dependency eslint-plugin-unicorn to v81 ([#213](https://github.com/Jubstaaa/configs/issues/213)) ([5ec1d0c](https://github.com/Jubstaaa/configs/commit/5ec1d0ce03131cca7d5098207316cc05ea5f7b0e))
* **renovate:** automerge more low-risk updates ([#217](https://github.com/Jubstaaa/configs/issues/217)) ([9c29595](https://github.com/Jubstaaa/configs/commit/9c29595fc0a8ab207802dd1d35d7adcd19d27e00))

## [5.4.0](https://github.com/Jubstaaa/configs/compare/v5.3.0...v5.4.0) (2026-12-18)


### Features

* let comments say why ([#209](https://github.com/Jubstaaa/configs/issues/209)) ([a602efc](https://github.com/Jubstaaa/configs/commit/a602efc58bac5f9af535206a76a23beccfc230f0))
* run the hooks on the host and lighten the pre-push gate ([#208](https://github.com/Jubstaaa/configs/issues/208)) ([b6a9a2f](https://github.com/Jubstaaa/configs/commit/b6a9a2f0e62476d479872e8e09403856215c30f2))

## [5.3.0](https://github.com/Jubstaaa/configs/compare/v5.2.0...v5.3.0) (2026-12-14)


### Features

* **sentry-config:** add a dependency-free runtime package for the Sentry presets ([#196](https://github.com/Jubstaaa/configs/issues/196)) ([14c463e](https://github.com/Jubstaaa/configs/commit/14c463ea25bc53d79b2e51ca0ccdcc586e5dcf5e))

## [5.2.0](https://github.com/Jubstaaa/configs/compare/v5.1.0...v5.2.0) (2026-12-13)


### Features

* add shared Sentry privacy options and a Lighthouse CI score preset ([#193](https://github.com/Jubstaaa/configs/issues/193)) ([e61097b](https://github.com/Jubstaaa/configs/commit/e61097be4c97ba099eaa534434a3350beda387e0))


### Bug Fixes

* **eslint:** drop eslint-plugin-jest and check that the package installs under a 7-day release age ([#190](https://github.com/Jubstaaa/configs/issues/190)) ([a2f0b26](https://github.com/Jubstaaa/configs/commit/a2f0b26ca098f4df79d3222bcfd0f5c6e3a1ef6f))
* **renovate:** merge majors of own packages once CI is green, like the config group ([#191](https://github.com/Jubstaaa/configs/issues/191)) ([f18c636](https://github.com/Jubstaaa/configs/commit/f18c636d65386bb33090da98676096fa56c9082c))

## [5.1.0](https://github.com/Jubstaaa/configs/compare/v5.0.0...v5.1.0) (2026-12-13)


### Features

* **eslint:** add a react-router refresh target for route module exports ([#186](https://github.com/Jubstaaa/configs/issues/186)) ([1f1a380](https://github.com/Jubstaaa/configs/commit/1f1a380a604492b5294266535f9b37dadfb2e207))

## [5.0.0](https://github.com/Jubstaaa/configs/compare/v4.2.1...v5.0.0) (2026-12-13)


### ⚠ BREAKING CHANGES

* enforce blank lines, braces, type member and JSX prop order and naming ([#183](https://github.com/Jubstaaa/configs/issues/183))

### Features

* enforce blank lines, braces, type member and JSX prop order and naming ([#183](https://github.com/Jubstaaa/configs/issues/183)) ([b6f7924](https://github.com/Jubstaaa/configs/commit/b6f79243b0995bce7a91cce308e57fddac53fcbf))

## [4.2.1](https://github.com/Jubstaaa/configs/compare/v4.2.0...v4.2.1) (2026-12-12)


### Bug Fixes

* **alint:** check the bunfig next to every bun.lock and the start section only in packages ([#178](https://github.com/Jubstaaa/configs/issues/178)) ([bb9078b](https://github.com/Jubstaaa/configs/commit/bb9078bb15c29fd0a2c6961690b6f6926d715dd9))

## [4.2.0](https://github.com/Jubstaaa/configs/compare/v4.1.1...v4.2.0) (2026-12-12)


### Features

* add an HTTP hadolint preset and a security headers baseline ([#176](https://github.com/Jubstaaa/configs/issues/176)) ([82f6d26](https://github.com/Jubstaaa/configs/commit/82f6d261e24419ae839764b94af2b4a78b31cd01))
* **alint:** warn on Rust, SQL and CSS comments, a missing start section, verify script or shared hooks ([#177](https://github.com/Jubstaaa/configs/issues/177)) ([85c2137](https://github.com/Jubstaaa/configs/commit/85c2137be869dc38f42d47ebda489439fd3e61aa))


### Bug Fixes

* **renovate:** ship own packages at any time and move the config and its hooks together ([#174](https://github.com/Jubstaaa/configs/issues/174)) ([c454245](https://github.com/Jubstaaa/configs/commit/c4542453ba3a98d791f669da45d0e75ca48ec104))

## [4.1.1](https://github.com/Jubstaaa/configs/compare/v4.1.0...v4.1.1) (2026-12-12)


### Bug Fixes

* allow bundler hints in the no-comments rule ([#172](https://github.com/Jubstaaa/configs/issues/172)) ([ebf95f6](https://github.com/Jubstaaa/configs/commit/ebf95f6dc491c285ca9c27a4ca1ee902d7468c06))

## [4.1.0](https://github.com/Jubstaaa/configs/compare/v4.0.0...v4.1.0) (2026-12-12)


### Features

* run the local quality gate before every push ([#169](https://github.com/Jubstaaa/configs/issues/169)) ([24136cf](https://github.com/Jubstaaa/configs/commit/24136cf02541839d634e2958ebc6a580379048ce))

## [4.0.0](https://github.com/Jubstaaa/configs/compare/v3.25.1...v4.0.0) (2026-12-12)


### ⚠ BREAKING CHANGES

* lint and alint fail on comments in repositories that update to this version; they are cleaned before their update merges.

### Features

* forbid comments in code and config files again ([#167](https://github.com/Jubstaaa/configs/issues/167)) ([3d6eef5](https://github.com/Jubstaaa/configs/commit/3d6eef5a5f289c2d84a26ae6fddad563e8b4685f))

## [3.25.1](https://github.com/Jubstaaa/configs/compare/v3.25.0...v3.25.1) (2026-12-11)


### Bug Fixes

* enforce the README and agent-file rules and close the lockfile cooldown gap ([#163](https://github.com/Jubstaaa/configs/issues/163)) ([c4778bd](https://github.com/Jubstaaa/configs/commit/c4778bd7f7e9a4a6d308951287ae8f1a6ab4a2a4))

## [3.25.0](https://github.com/Jubstaaa/configs/compare/v3.24.0...v3.25.0) (2026-12-09)


### Features

* **eslint:** fail on skipped and focused bun:test tests ([#158](https://github.com/Jubstaaa/configs/issues/158)) ([33182f4](https://github.com/Jubstaaa/configs/commit/33182f4c46a0f0bb8c544d20a520c1568dceebba))

## [3.24.0](https://github.com/Jubstaaa/configs/compare/v3.23.0...v3.24.0) (2026-12-09)


### Features

* **alint:** fail on workflow jobs without a timeout and pull request workflows without concurrency ([#157](https://github.com/Jubstaaa/configs/issues/157)) ([5fb51b8](https://github.com/Jubstaaa/configs/commit/5fb51b867e9698ec8d7130b44d0c33048b642851))


### Bug Fixes

* **renovate:** bump the range of own packages so new presets reach every repository ([#155](https://github.com/Jubstaaa/configs/issues/155)) ([03471b9](https://github.com/Jubstaaa/configs/commit/03471b9b75c491f66f34ed64015d865ccad0d5f6))

## [3.23.0](https://github.com/Jubstaaa/configs/compare/v3.22.1...v3.23.0) (2026-12-09)


### Features

* **eslint:** fail on skipped and focused vitest tests ([#152](https://github.com/Jubstaaa/configs/issues/152)) ([9c4c332](https://github.com/Jubstaaa/configs/commit/9c4c3322d582cda439e6872f5d4ce699fc4f0c8b))

## [3.22.1](https://github.com/Jubstaaa/configs/compare/v3.22.0...v3.22.1) (2026-12-08)


### Bug Fixes

* **renovate:** type lockfile-only runtime dependency updates as fix(deps) ([#150](https://github.com/Jubstaaa/configs/issues/150)) ([78697d5](https://github.com/Jubstaaa/configs/commit/78697d5cd75b9539c31df437a2438aedfd0d4576))

## [3.22.0](https://github.com/Jubstaaa/configs/compare/v3.21.2...v3.22.0) (2026-12-08)


### Features

* **alint:** warn on workflow jobs without timeout-minutes and pull_request workflows without concurrency ([9fdb478](https://github.com/Jubstaaa/configs/commit/9fdb4789758d92b938d11371dd78cdda2609919e))
* **lefthook:** share pre-commit and pre-push hooks as a lefthook remote ([9fdb478](https://github.com/Jubstaaa/configs/commit/9fdb4789758d92b938d11371dd78cdda2609919e))
* **renovate:** bump own packages once a day instead of on every release ([9fdb478](https://github.com/Jubstaaa/configs/commit/9fdb4789758d92b938d11371dd78cdda2609919e))


### Bug Fixes

* **dependency-cruiser:** keep only the rules knip and tsc do not cover ([9fdb478](https://github.com/Jubstaaa/configs/commit/9fdb4789758d92b938d11371dd78cdda2609919e))
* **renovate:** commit runtime dependency updates as fix(deps) on their own branch so release-please ships them ([9fdb478](https://github.com/Jubstaaa/configs/commit/9fdb4789758d92b938d11371dd78cdda2609919e))

## [3.21.2](https://github.com/Jubstaaa/configs/compare/v3.21.1...v3.21.2) (2026-12-08)


### Bug Fixes

* **hadolint:** stop requiring pinned apt package versions ([#143](https://github.com/Jubstaaa/configs/issues/143)) ([13b17d9](https://github.com/Jubstaaa/configs/commit/13b17d941f9d1221ac8245f85cb280cfde1c361c))

## [3.21.1](https://github.com/Jubstaaa/configs/compare/v3.21.0...v3.21.1) (2026-12-08)


### Bug Fixes

* **alint:** drop env-not-committed, which needs Git and fails under --untrusted ([#141](https://github.com/Jubstaaa/configs/issues/141)) ([fb19b44](https://github.com/Jubstaaa/configs/commit/fb19b44c2387e16cfdd375a82f3190fe6ee035ee))

## [3.21.0](https://github.com/Jubstaaa/configs/compare/v3.20.0...v3.21.0) (2026-12-08)


### Features

* allow comments, stop sorting object keys, warn on size limits and trim alint to hygiene ([#136](https://github.com/Jubstaaa/configs/issues/136)) ([7f99a4f](https://github.com/Jubstaaa/configs/commit/7f99a4f95d0e7ec92f7987e1ebea01909f13e490))

## [3.20.0](https://github.com/Jubstaaa/configs/compare/v3.19.0...v3.20.0) (2026-12-07)


### Features

* **eslint:** warn on UI libraries the projects replaced ([#129](https://github.com/Jubstaaa/configs/issues/129)) ([b10213d](https://github.com/Jubstaaa/configs/commit/b10213db60b074695765e9e644cacdbdbac6790a))

## [3.19.0](https://github.com/Jubstaaa/configs/compare/v3.18.0...v3.19.0) (2026-12-07)


### Features

* **eslint:** relax the jsx-a11y and react-refresh rules shadcn output breaks ([#128](https://github.com/Jubstaaa/configs/issues/128)) ([b92fe6c](https://github.com/Jubstaaa/configs/commit/b92fe6c6aeb4a04f17e91c204c4d2182fed760fe))
* **renovate:** turn on the Dependency Dashboard ([#124](https://github.com/Jubstaaa/configs/issues/124)) ([94f50f0](https://github.com/Jubstaaa/configs/commit/94f50f0717292bd4173258cffff7d2f273bbec53))

## [3.18.0](https://github.com/Jubstaaa/configs/compare/v3.17.0...v3.18.0) (2026-12-07)


### Features

* **alint:** README needs an Architecture section with a Mermaid diagram ([#118](https://github.com/Jubstaaa/configs/issues/118)) ([763fc30](https://github.com/Jubstaaa/configs/commit/763fc307c39dea547f4cf2ed024e990f02f26941))
* **alint:** require the README Architecture section and diagram ([#123](https://github.com/Jubstaaa/configs/issues/123)) ([dc5ab07](https://github.com/Jubstaaa/configs/commit/dc5ab07041ccd3f5879cc307a4609afad506cf5a))

## [3.17.0](https://github.com/Jubstaaa/configs/compare/v3.16.0...v3.17.0) (2026-12-06)


### Features

* **alint:** fail on prose comments in shell, Dockerfile and Caddyfile ([#115](https://github.com/Jubstaaa/configs/issues/115)) ([48d99dd](https://github.com/Jubstaaa/configs/commit/48d99dd6b8fedd876b53dfc335d87d0bf265a9a1))
* **alint:** limit shell, Dockerfile and Caddyfile comments to directives ([#113](https://github.com/Jubstaaa/configs/issues/113)) ([928d0b1](https://github.com/Jubstaaa/configs/commit/928d0b1be3a87990caadfd3e459661c052d1872f))

## [3.16.0](https://github.com/Jubstaaa/configs/compare/v3.15.1...v3.16.0) (2026-12-04)


### Features

* **eslint:** file and folder names that are not kebab-case are errors ([#106](https://github.com/Jubstaaa/configs/issues/106)) ([e596500](https://github.com/Jubstaaa/configs/commit/e5965007b985ab130aa1b3d38f2e881acaabfe4e))


### Bug Fixes

* **deps:** cross-spawn 7.1.1 for GHSA-w3gc-668g-rf8f ([#107](https://github.com/Jubstaaa/configs/issues/107)) ([1580024](https://github.com/Jubstaaa/configs/commit/158002464f6c40108d7d4994dc776653e7f012eb))

## [3.15.1](https://github.com/Jubstaaa/configs/compare/v3.15.0...v3.15.1) (2026-12-04)


### Bug Fixes

* **eslint:** the next preset no longer loads the react preset ([#104](https://github.com/Jubstaaa/configs/issues/104)) ([dca3d6e](https://github.com/Jubstaaa/configs/commit/dca3d6ed709ea2e144788b7c78b5d4b1b62a0f34))

## [3.15.0](https://github.com/Jubstaaa/configs/compare/v3.14.0...v3.15.0) (2026-12-04)


### Features

* **eslint:** kebab-case for every file and folder, and a generated option ([#102](https://github.com/Jubstaaa/configs/issues/102)) ([896429d](https://github.com/Jubstaaa/configs/commit/896429d68ee002e08a126d5cea018a5348ca0543))
* **renovate:** own packages update at any time, not only on Monday mornings ([#101](https://github.com/Jubstaaa/configs/issues/101)) ([b1809a9](https://github.com/Jubstaaa/configs/commit/b1809a9f82235fd04d85dcfe6047dd558664f5d3))
* **renovate:** own packages update the same day; pin Docker images by digest ([#96](https://github.com/Jubstaaa/configs/issues/96)) ([4a70296](https://github.com/Jubstaaa/configs/commit/4a702960930efe81a9dbf5f91b4d309f404b4bdd))


### Bug Fixes

* **renovate:** dependencyDashboard must be a boolean ([#100](https://github.com/Jubstaaa/configs/issues/100)) ([76ddd4f](https://github.com/Jubstaaa/configs/commit/76ddd4f0a42e90c5ce944e37af67ac4010783e8a))

## [3.14.0](https://github.com/Jubstaaa/configs/compare/v3.13.0...v3.14.0) (2026-12-03)


### Features

* **alint:** require a CODEOWNERS file with a catch-all owner ([#92](https://github.com/Jubstaaa/configs/issues/92)) ([6397cd0](https://github.com/Jubstaaa/configs/commit/6397cd075b5550a7eef10e346fb363b7ee2de1b3))


### Bug Fixes

* **deps:** update cross-spawn to 7.1 for GHSA-ghv9-86vm-4v8m ([#90](https://github.com/Jubstaaa/configs/issues/90)) ([637d633](https://github.com/Jubstaaa/configs/commit/637d633f3f50bdd4b754bc7023de0f1f962544a0))

## [3.13.0](https://github.com/Jubstaaa/configs/compare/v3.12.1...v3.13.0) (2026-11-30)


### Features

* **size-limit:** add a size-limit preset with gzip budgets ([#88](https://github.com/Jubstaaa/configs/issues/88)) ([2a4fef6](https://github.com/Jubstaaa/configs/commit/2a4fef6b79590bb04e4d93333baa2c1e0a302130))

## [3.12.1](https://github.com/Jubstaaa/configs/compare/v3.12.0...v3.12.1) (2026-11-30)


### Bug Fixes

* **eslint:** accept tool configuration file names in the filename check ([#86](https://github.com/Jubstaaa/configs/issues/86)) ([644aa19](https://github.com/Jubstaaa/configs/commit/644aa1954c632fcaa2629823e258a2b2273e1e3c))

## [3.12.0](https://github.com/Jubstaaa/configs/compare/v3.11.0...v3.12.0) (2026-11-30)


### Features

* **eslint:** warn on file and folder names that break the naming convention ([#84](https://github.com/Jubstaaa/configs/issues/84)) ([808e0f8](https://github.com/Jubstaaa/configs/commit/808e0f8f35f93d40fe2754c97704ebb8040955bc))

## [3.11.0](https://github.com/Jubstaaa/configs/compare/v3.10.0...v3.11.0) (2026-11-29)


### Features

* **alint:** require and police .env.example ([#78](https://github.com/Jubstaaa/configs/issues/78)) ([5aa87a6](https://github.com/Jubstaaa/configs/commit/5aa87a650e172e2549738a3d222eae603012c948))
* **eslint:** forbid imports two or more levels up ([#77](https://github.com/Jubstaaa/configs/issues/77)) ([96dc7d0](https://github.com/Jubstaaa/configs/commit/96dc7d097957db2fa0fc09f8da645336fb5d3b18))
* **renovate:** leave the pins of the synced workflow files to the sync ([#81](https://github.com/Jubstaaa/configs/issues/81)) ([c2903d3](https://github.com/Jubstaaa/configs/commit/c2903d30ae4d4a2556ffa948e388265f45474172))


### Bug Fixes

* give the preset lint tests room on slow runners ([#82](https://github.com/Jubstaaa/configs/issues/82)) ([6f81f88](https://github.com/Jubstaaa/configs/commit/6f81f88b62c2d028343494be486a8586d1320e1d))

## [3.10.0](https://github.com/Jubstaaa/configs/compare/v3.9.0...v3.10.0) (2026-11-29)


### Features

* ship a shared hadolint configuration ([#75](https://github.com/Jubstaaa/configs/issues/75)) ([d86ea26](https://github.com/Jubstaaa/configs/commit/d86ea26dfaac27d869ca8e7fcba2929ef46025a4))

## [3.9.0](https://github.com/Jubstaaa/configs/compare/v3.8.0...v3.9.0) (2026-11-29)


### Features

* make the complexity and size limits errors ([#73](https://github.com/Jubstaaa/configs/issues/73)) ([5ac7d4b](https://github.com/Jubstaaa/configs/commit/5ac7d4be08c55578daa94e3e456dc266534d795f))

## [3.8.0](https://github.com/Jubstaaa/configs/compare/v3.7.1...v3.8.0) (2026-11-29)


### Features

* warn about complexity and size limits ([#69](https://github.com/Jubstaaa/configs/issues/69)) ([987ff28](https://github.com/Jubstaaa/configs/commit/987ff28783cbb76d993727e2f09a2d0a5ac52549))

## [3.7.1](https://github.com/Jubstaaa/configs/compare/v3.7.0...v3.7.1) (2026-11-29)


### Bug Fixes

* declare eslint-plugin-jsx-a11y, which the react preset imports ([#66](https://github.com/Jubstaaa/configs/issues/66)) ([0bd84a2](https://github.com/Jubstaaa/configs/commit/0bd84a2d472e1bb3f574f2393fb1ca4ed7d65da5))

## [3.7.0](https://github.com/Jubstaaa/configs/compare/v3.6.0...v3.7.0) (2026-11-29)


### Features

* add regexp, eslint-comments and Tailwind presets, a shared packagejson sorter and gitignore rules ([#59](https://github.com/Jubstaaa/configs/issues/59)) ([4c59904](https://github.com/Jubstaaa/configs/commit/4c59904a65570f65de9c320b6ef0a5d574ada4ac))

## [3.6.0](https://github.com/Jubstaaa/configs/compare/v3.5.1...v3.6.0) (2026-11-29)


### Features

* require Node 26 or newer in the .node-version file ([#57](https://github.com/Jubstaaa/configs/issues/57)) ([0714f84](https://github.com/Jubstaaa/configs/commit/0714f84cb40ad7a7faed54d481cbe4f1b6eb136f))

## [3.5.1](https://github.com/Jubstaaa/configs/compare/v3.5.0...v3.5.1) (2026-11-28)


### Bug Fixes

* ship the depcruise preset at the package root so extends resolves it ([#54](https://github.com/Jubstaaa/configs/issues/54)) ([704d479](https://github.com/Jubstaaa/configs/commit/704d4795a0d255a7b3cd94db9475fc931a995858))

## [3.5.0](https://github.com/Jubstaaa/configs/compare/v3.4.0...v3.5.0) (2026-11-28)


### Features

* write the shared depcruise rules in TypeScript and require a .node-version file ([#52](https://github.com/Jubstaaa/configs/issues/52)) ([0e4aa2c](https://github.com/Jubstaaa/configs/commit/0e4aa2c8a33f11a8090e624fff581f9b8927adfb))

## [3.4.0](https://github.com/Jubstaaa/configs/compare/v3.3.0...v3.4.0) (2026-11-28)


### Features

* cap the jscpd duplication threshold at 3 percent ([#50](https://github.com/Jubstaaa/configs/issues/50)) ([5558ea2](https://github.com/Jubstaaa/configs/commit/5558ea24b33bb982a6b6871bbd75bbda6888df05))

## [3.3.0](https://github.com/Jubstaaa/configs/compare/v3.2.0...v3.3.0) (2026-11-28)


### Features

* add eslint-plugin-depend, a unicorn subset and rules against agent files and a plain typescript dependency ([#47](https://github.com/Jubstaaa/configs/issues/47)) ([c264eba](https://github.com/Jubstaaa/configs/commit/c264ebaa2a58a093ccd46a5e5e2de45c2e4e664b))

## [3.2.0](https://github.com/Jubstaaa/configs/compare/v3.1.0...v3.2.0) (2026-11-28)


### Features

* share the dependency-cruiser rules every project uses ([#45](https://github.com/Jubstaaa/configs/issues/45)) ([81a20b2](https://github.com/Jubstaaa/configs/commit/81a20b20e708e2dd9312e09cf51e33f10e898f7d))

## [3.1.0](https://github.com/Jubstaaa/configs/compare/v3.0.0...v3.1.0) (2026-11-28)


### Features

* match the YAML comment allowlist exactly in the alint ruleset ([#43](https://github.com/Jubstaaa/configs/issues/43)) ([f162388](https://github.com/Jubstaaa/configs/commit/f162388d4a17e5e50ee5076580e66e3e2e80afea))

## [3.0.0](https://github.com/Jubstaaa/configs/compare/v2.2.0...v3.0.0) (2026-11-28)


### ⚠ BREAKING CHANGES

* the jubstaa-doctor binary is gone; run alint with alint.yml instead.

### Features

* remove jubstaa-doctor, the repository checks are the alint ruleset ([#41](https://github.com/Jubstaaa/configs/issues/41)) ([cea6ae3](https://github.com/Jubstaaa/configs/commit/cea6ae30be622f40ba6d364c7bb811195dea95bb))

## [2.2.0](https://github.com/Jubstaaa/configs/compare/v2.1.0...v2.2.0) (2026-11-28)


### Features

* ship an alint ruleset with the README standard ([#38](https://github.com/Jubstaaa/configs/issues/38)) ([5e4abff](https://github.com/Jubstaaa/configs/commit/5e4abffa8d9a666c922d0ab078ad89b4f779a44d))

## [2.1.0](https://github.com/Jubstaaa/configs/compare/v2.0.1...v2.1.0) (2026-11-28)


### Features

* **doctor:** check that the README has a title and a license section ([#34](https://github.com/Jubstaaa/configs/issues/34)) ([6883629](https://github.com/Jubstaaa/configs/commit/6883629ba60d14eb14e9a0e2df67a3d1be912c46))

## [2.0.1](https://github.com/Jubstaaa/configs/compare/v2.0.0...v2.0.1) (2026-11-28)


### Bug Fixes

* describe the GitHub App release token in the README ([#32](https://github.com/Jubstaaa/configs/issues/32)) ([8efb918](https://github.com/Jubstaaa/configs/commit/8efb9183eb532ae78f59d6928288a07048c72722))

## [2.0.0](https://github.com/Jubstaaa/configs/compare/v1.6.0...v2.0.0) (2026-11-28)


### ⚠ BREAKING CHANGES

* require ESLint 10 ([#23](https://github.com/Jubstaaa/configs/issues/23))

### Features

* **renovate:** hold the framework groups back everywhere ([#22](https://github.com/Jubstaaa/configs/issues/22)) ([6f92373](https://github.com/Jubstaaa/configs/commit/6f92373ada81d2c0b83a7b2dd9b019555fe983b7))


### Bug Fixes

* **doctor:** stop requiring a module type ([#24](https://github.com/Jubstaaa/configs/issues/24)) ([a07fa89](https://github.com/Jubstaaa/configs/commit/a07fa89a6820b3133d3db7500592e8ae9e9d5a60))
* require ESLint 10 ([#23](https://github.com/Jubstaaa/configs/issues/23)) ([4ff4331](https://github.com/Jubstaaa/configs/commit/4ff43310da854f4fa94576edd9c9ee312abd5db8))

## [1.6.0](https://github.com/Jubstaaa/configs/compare/v1.5.0...v1.6.0) (2026-11-27)


### Features

* **release:** publish an existing tag on demand ([#21](https://github.com/Jubstaaa/configs/issues/21)) ([4473213](https://github.com/Jubstaaa/configs/commit/4473213580ad326a2169989b323480297465e986))


### Bug Fixes

* **release:** install before publishing ([#19](https://github.com/Jubstaaa/configs/issues/19)) ([092ade3](https://github.com/Jubstaaa/configs/commit/092ade32924073c72f07b347d372a3b50d01c49d))

## [1.5.0](https://github.com/Jubstaaa/configs/compare/v1.4.0...v1.5.0) (2026-11-27)


### Features

* write the presets in TypeScript ([#15](https://github.com/Jubstaaa/configs/issues/15)) ([1e1a844](https://github.com/Jubstaaa/configs/commit/1e1a844a2049864c2f10df3d4fdde64b47db51ff))

## [1.4.0](https://github.com/Jubstaaa/configs/compare/v1.3.0...v1.4.0) (2026-11-27)


### Features

* add jubstaa-doctor, a shared repository check ([#10](https://github.com/Jubstaaa/configs/issues/10)) ([8727c4a](https://github.com/Jubstaaa/configs/commit/8727c4a71e645d89047cac314e6ecdd698ba85e8))

## [1.3.0](https://github.com/Jubstaaa/configs/compare/v1.2.0...v1.3.0) (2026-11-27)


### Features

* **eslint:** let test doubles be untyped, as the other unsafe rules already allow ([#8](https://github.com/Jubstaaa/configs/issues/8)) ([59ae258](https://github.com/Jubstaaa/configs/commit/59ae258a657fb998e742361499127f5a57212389))

## [1.2.0](https://github.com/Jubstaaa/configs/compare/v1.1.0...v1.2.0) (2026-11-27)


### Features

* publish through OIDC instead of a token ([#5](https://github.com/Jubstaaa/configs/issues/5)) ([af39ea2](https://github.com/Jubstaaa/configs/commit/af39ea2ce004d5ab265effe2b11b787a173f61a3))
* **scripts:** apply the same branch protection to every repository ([#6](https://github.com/Jubstaaa/configs/issues/6)) ([44e5c3f](https://github.com/Jubstaaa/configs/commit/44e5c3f3f6bdb9d986371b8e0e8f989b66555cb0))

## [1.1.0](https://github.com/Jubstaaa/configs/compare/v1.0.0...v1.1.0) (2026-11-27)

### Features

- cut releases and publish to npm automatically ([#3](https://github.com/Jubstaaa/configs/issues/3)) ([c647388](https://github.com/Jubstaaa/configs/commit/c647388f35f4f92362768286c86f9ede2d019247))
