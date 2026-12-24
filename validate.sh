#!/usr/bin/env bash
# Check every Template with the real Panel parser.
# Usage: ./validate.sh [path to a drydock-panel checkout]
set -euo pipefail

templates="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
panel="${1:-$templates/../drydock-panel}"

if [[ ! -f "$panel/go.mod" ]]; then
  echo "drydock-panel was not found at $panel. Pass its path as the first argument." >&2
  exit 1
fi

cd "$panel"
DRYDOCK_TEMPLATES_DIR="$templates" go test -count=1 -v \
  -run '^TestExternalTemplatesParse$' ./apps/panel/internal/templatecontrol
