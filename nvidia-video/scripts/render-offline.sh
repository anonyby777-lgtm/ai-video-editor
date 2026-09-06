#!/usr/bin/env bash
# Renders the AnimeMusicVideo without any network access to Google
# (fonts are bundled locally via @fontsource; the browser comes from
# scripts/setup-browser.mjs).
set -euo pipefail
cd "$(dirname "$0")/.."

export LD_LIBRARY_PATH="/tmp/chrom/al2023/lib:/tmp/chrom/swiftshader${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
export FONTCONFIG_PATH="/tmp/chrom/fonts"

npx remotion render src/index.ts AnimeMusicVideo video/anime_music_video.mp4 --crf=21 "$@"
