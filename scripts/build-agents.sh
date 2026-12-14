#!/usr/bin/env bash
# Regenerate AGENTS.md from SKILL.md: the same text without the YAML frontmatter.
# SKILL.md is the single source of truth. Run from anywhere: bash scripts/build-agents.sh
set -euo pipefail
cd "$(dirname "$0")/.."
awk 'NR==1 && $0=="---" {fm=1; next} fm && $0=="---" {fm=0; skip=1; next} fm {next} skip && $0=="" {skip=0; next} {skip=0; print}' SKILL.md > AGENTS.md
echo "AGENTS.md regenerated from SKILL.md"







