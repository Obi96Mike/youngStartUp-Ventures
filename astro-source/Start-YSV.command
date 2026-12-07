#!/bin/bash
set -euo pipefail

YSV_PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$YSV_PROJECT_DIR"

if ! command -v node >/dev/null 2>&1; then
  printf '\nNode.js 24 or newer is required. Install it from https://nodejs.org/en/download and run this file again.\n'
  exit 1
fi

node scripts/start-local.mjs
