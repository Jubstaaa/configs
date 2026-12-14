#!/bin/sh
set -eu

scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT

bun pm pack --destination "$scratch" --quiet
cd "$scratch"
printf '[install]\nminimumReleaseAge = 604800\nminimumReleaseAgeExcludes = ["@jubstaa/sentry-config"]\n' > bunfig.toml
printf '{"name":"install-check","private":true}\n' > package.json
bun add ./*.tgz
