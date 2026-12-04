# Windows XP Web Edition

A browser-hosted Windows XP-inspired desktop shell, designed for static hosting on Vercel, Netlify or Render. No application server is required for the shell.

## Current implementation
- XP Luna-inspired desktop, Start menu, taskbar, desktop icons and window controls
- My Computer, My Files, Notepad, Paint canvas, Calculator, Control Panel and About windows
- Drag-and-drop and file-picker import
- IndexedDB storage for imported user files and preferences
- File download and deletion
- Temporary guest-disk design (Boxedwine `STORAGE_MEMORY` target)
- Original synthesized UI audio cues (not Microsoft sound recordings)
- Responsive desktop/mobile layout

**Important:** Boxedwine's compiled WASM engine and Wine root filesystem are not included. EXE launching is not active until those upstream runtime assets are built and integrated. This is an honest integration boundary, not a simulated success.

## Run locally
Requirements: Node.js 20+.

```bash
npm install
npm run dev
```

Build and preview:
```bash
npm run build
npm run preview
```

## Deploy to Vercel
Import this GitHub repository in Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`. No environment variables required.

## Deploy to Netlify
Build command: `npm run build`. Publish directory: `dist`.

## Deploy to Render
Create a Static Site. Build command: `npm install && npm run build`. Publish directory: `dist`.

## Data model
- IndexedDB `webxp-browser-data`: imported user files and shell preferences. These persist in the same browser profile until site data is cleared.
- Virtual Windows C: disk: intended to be volatile memory through Boxedwine `STORAGE_MEMORY`. It is separate from IndexedDB.

## Browser requirements
Modern Chromium, Firefox or Safari. Web Audio begins after user interaction due to browser autoplay rules.

## Legal and licensing
The UI is an independent XP-inspired implementation. No Windows XP binaries, proprietary Microsoft icons, wallpapers, fonts or original sound recordings are bundled. Boxedwine is GPL-2.0; review its license and comply with its distribution requirements when adding the runtime. Do not bundle a Wine root filesystem or Windows components without verifying redistribution rights.

## Roadmap
See `docs/BOXEDWINE.md` for the remaining runtime integration steps.


## Boxedwine runtime assets

The production build runs `npm run setup:boxedwine` automatically. To download the
published Boxedwine WebAssembly runtime manually, run:

```bash
npm run setup:boxedwine
```

The large Wine root filesystem and the desktop-to-runtime EXE launch bridge are
separate integration requirements. See [docs/BOXEDWINE.md](docs/BOXEDWINE.md)
for the current status and architecture.
