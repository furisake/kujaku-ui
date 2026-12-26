#!/usr/bin/env bash
set -euxo pipefail

PORT=4321
SERVER_URL="http://127.0.0.1:$PORT"

shadcn() {
  npx --yes shadcn@latest "$@" </dev/null
}

# 1. Start the server
./node_modules/.bin/astro preview --host 127.0.0.1 --port "$PORT" &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true' EXIT
# wait for the server to be ready
curl --fail --silent --show-error --retry 5 --retry-connrefused \
  --retry-delay 1 --max-time 2 "$SERVER_URL/healthz" >/dev/null

# 2. Test listing and searching the registry
cd "$(mktemp -d)"
shadcn list "$SERVER_URL/r/registry.json"
shadcn search "$SERVER_URL/r/registry.json" --query code-highlighting |
  grep -F 'Found 1 item matching "code-highlighting"'
shadcn view "$SERVER_URL/r/base.json"
shadcn view "$SERVER_URL/r/theme.json"
shadcn view "$SERVER_URL/r/code-highlighting.json"

# 3. Test initialization
INIT_TEST_NAME="add-test"
cd "$(mktemp -d)"
shadcn init "$SERVER_URL/r/base.json" --template next --name "$INIT_TEST_NAME" --no-monorepo --yes
test -s "$INIT_TEST_NAME"/components.json

# 4. Test adding a theme to an existing project
ADD_TEST_NAME="add-test"
cd "$(mktemp -d)"
shadcn init --defaults --name "$ADD_TEST_NAME" --no-monorepo --yes
cd "$ADD_TEST_NAME"
test -s components.json
shadcn add "$SERVER_URL/r/theme.json" --dry-run
shadcn add "$SERVER_URL/r/theme.json" --yes
shadcn add "$SERVER_URL/r/code-highlighting.json" --dry-run
shadcn add "$SERVER_URL/r/code-highlighting.json" --yes
