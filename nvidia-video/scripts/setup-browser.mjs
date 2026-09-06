#!/usr/bin/env node
/**
 * Offline browser setup for Remotion renders.
 *
 * This environment has no access to storage.googleapis.com, so Remotion's
 * automatic Chrome Headless Shell download fails. This script instead pulls a
 * Chromium binary that is shipped *inside* an npm tarball
 * (@sparticuz/chromium) — the npm registry is reachable — and extracts it to
 * /tmp/chrom, which remotion.config.ts points to via setBrowserExecutable().
 *
 * Usage:  node scripts/setup-browser.mjs
 * Then render with the env vars printed at the end (see scripts/render-offline.sh).
 */
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, chmodSync, rmSync } from "node:fs";
import { join } from "node:path";
import { brotliDecompressSync } from "node:zlib";

const DEST = "/tmp/chrom";
const STAGE = "/tmp/chrom-stage";

if (existsSync(join(DEST, "chrome"))) {
  console.log(`Browser already present: ${DEST}/chrome`);
} else {
  rmSync(STAGE, { recursive: true, force: true });
  mkdirSync(STAGE, { recursive: true });
  execSync("npm i @sparticuz/chromium --no-audit --no-fund --ignore-scripts", {
    cwd: STAGE,
    stdio: "inherit",
  });

  const bin = join(STAGE, "node_modules", "@sparticuz", "chromium", "bin");
  mkdirSync(DEST, { recursive: true });

  // 1) Chromium executable (brotli-compressed ELF)
  writeFileSync(
    join(DEST, "chrome"),
    brotliDecompressSync(readFileSync(join(bin, "chromium.br")))
  );
  chmodSync(join(DEST, "chrome"), 0o755);

  // 2) Shared libraries (NSS etc.), SwiftShader GL, fonts (brotli-compressed tars)
  for (const [tar, dir] of [
    ["al2023.tar.br", "al2023"],
    ["swiftshader.tar.br", "swiftshader"],
    ["fonts.tar.br", "fonts"],
  ]) {
    writeFileSync(join(DEST, `${dir}.tar`), brotliDecompressSync(readFileSync(join(bin, tar))));
    mkdirSync(join(DEST, dir), { recursive: true });
    execSync(`tar xf ${dir}.tar -C ${dir}`, { cwd: DEST });
  }

  rmSync(STAGE, { recursive: true, force: true });
  console.log(`Chromium extracted to ${DEST}/chrome`);
}

console.log(`
Render with:
  LD_LIBRARY_PATH=${DEST}/al2023/lib:${DEST}/swiftshader \\
  FONTCONFIG_PATH=${DEST}/fonts \\
  npm run render:anime
`);
