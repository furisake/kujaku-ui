#!/usr/bin/env bash

# This test is based on the official shadcn guide.
# See https://ui.shadcn.com/docs/registry/getting-started#test-your-registry

# Run this script from the repository root.

set -euo pipefail

test_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(dirname "$test_dir")"

npx shadcn@latest registry validate

IMAGE_NAME=kujaku-ui-registry-test

docker build --tag "$IMAGE_NAME" --file "$test_dir/Dockerfile" "$repo_root"
docker run --rm "$IMAGE_NAME"

printf '\nAll registry tests passed!\n'
