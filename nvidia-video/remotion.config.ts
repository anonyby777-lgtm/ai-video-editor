import { Config } from "@remotion/cli/config";

// This sandbox has no access to storage.googleapis.com, so the Chrome Headless
// Shell download is impossible. A Chromium shipped inside the
// @sparticuz/chromium npm tarball is extracted instead (scripts/setup-browser.mjs).
Config.setBrowserExecutable("/tmp/chrom/chrome");

// No GPU in this environment — render with SwiftShader software GL.
Config.setChromiumOpenGlRenderer("swiftshader");

Config.setConcurrency(2);
