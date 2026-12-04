#!/usr/bin/env node
/**
 * Fetch the published Boxedwine browser runtime for the Windows XP Web Edition.
 *
 * Boxedwine and Wine remain separate third-party components. The large Wine
 * root filesystem is intentionally not copied into this repository; it must
 * be served by a byte-range capable asset endpoint.
 */
import { mkdir, writeFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const runtimeDir = join(root, "public/runtime/boxedwine/build/default");
const appsDir = join(root, "public/runtime/boxedwine/apps");
const upstream = "https://www.boxedwine.org/boxedwine";

const assets = [
  ["build/default/boxedwine.js", join(runtimeDir, "boxedwine.js"), 100_000],
  ["build/default/boxedwine.wasm", join(runtimeDir, "boxedwine.wasm"), 1_000_000],
  ["build/default/boxedwine-shell.js", join(runtimeDir, "boxedwine-shell.js"), 50_000],
  ["build/default/browserfs.boxedwine.js", join(runtimeDir, "browserfs.boxedwine.js"), 10_000],
  ["build/default/jszip.min.js", join(runtimeDir, "jszip.min.js"), 10_000],
  ["apps/wine1.7.55-v8-min-online.zip", join(appsDir, "wine1.7.55-v8-min-online.zip"), 1_000_000],
];

await mkdir(runtimeDir, { recursive: true });
await mkdir(appsDir, { recursive: true });

for (const [remote, destination, minimumBytes] of assets) {
  const url = `${upstream}/${remote}`;
  process.stdout.write(`Downloading ${remote} ... `);
  const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(180_000) });
  if (!response.ok) {
    throw new Error(`Download failed: ${url} returned HTTP ${response.status}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < minimumBytes) {
    throw new Error(`Unexpectedly small asset from ${url}: ${bytes.length} bytes`);
  }
  await writeFile(destination, bytes);
  const info = await stat(destination);
  console.log(`${info.size.toLocaleString()} bytes`);
}

const manifest = {
  engine: "Boxedwine",
  source: "https://github.com/danoon2/Boxedwine",
  sourceWebsite: "https://www.boxedwine.org/",
  runtime: "32-bit x86 / Emscripten WebAssembly",
  assets: assets.map(([remote]) => `/runtime/boxedwine/${remote}`),
  wineRootFilesystem: {
    required: true,
    bundled: false,
    reason: "The full Wine root is large and must be served from a byte-range capable endpoint.",
    expectedFile: "fullWine1.7.55-v8.zip",
  },
  note: "This manifest confirms downloaded runtime files only. The app launcher adapter and Wine root filesystem are separate integration steps.",
};
await writeFile(
  join(root, "public/runtime/boxedwine/manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n",
);
console.log("Boxedwine runtime assets downloaded. Wine root filesystem is not bundled.");
