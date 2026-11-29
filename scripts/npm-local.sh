#!/bin/zsh
set -e

REPO_DIR="${0:A:h:h}"
PORTABLE_NODE_BIN="${REPO_DIR:h}/.local/node-v22.14.0-darwin-arm64/bin"

if [ -d "$PORTABLE_NODE_BIN" ]; then
  export PATH="$PORTABLE_NODE_BIN:$PATH"
fi

cd "$REPO_DIR"
exec npm "$@"
