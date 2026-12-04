# Boxedwine runtime integration

## Runtime asset installer

The repository now includes `scripts/fetch-boxedwine.mjs`. Run:

```bash
npm run setup:boxedwine
```

The normal production build also runs this installer automatically:

```bash
npm run build
```

It downloads the published Boxedwine Emscripten runtime and the small Wine overlay into:

- `public/runtime/boxedwine/build/default/`
- `public/runtime/boxedwine/apps/`

The downloaded files are generated assets and are intentionally excluded from Git. This keeps the repository small while allowing Vercel/Netlify build jobs to fetch them when building the site.

## Important: assets are not the complete EXE runtime

The installer downloads the browser engine files, but it does **not** download the full Wine root filesystem (approximately 50 MB), and it does not by itself connect the current Windows XP desktop's Run/EXE action to Boxedwine.

The full root filesystem must be hosted at a byte-range capable endpoint. A browser build using Boxedwine's on-demand filesystem mode needs HTTP Range support; a plain static file host may not be sufficient. Do not point the launcher at a URL until CORS and Range requests have been verified.

The current desktop shell still needs a launch adapter that:
1. loads the Boxedwine shell and Emscripten runtime in the correct order;
2. configures the Wine root and overlay URLs;
3. stages the selected EXE and any companion DLL/data files into a ZIP in the browser;
4. passes the program path to Wine;
5. keeps the guest disk memory-backed and separate from the user's IndexedDB file library.

Until those pieces are connected and tested, the project must not claim that EXE execution is working. The runtime installer is the first dependency-installation step, not a completed emulator integration.

## Architecture and storage

- Boxedwine emulates a 32-bit x86 Linux environment and runs Wine inside it.
- Wine provides the Windows API compatibility layer.
- The guest filesystem should use Boxedwine's memory storage mode so it is disposable when the tab closes.
- IndexedDB remains the persistent browser-side library for user-imported files and preferences.

## Licensing and attribution

- Boxedwine: GPL-2.0, upstream source: https://github.com/danoon2/Boxedwine
- Wine: LGPL; see the Wine project and the license files distributed with the Wine filesystem.
- Runtime files are fetched from the official Boxedwine website at build time. Keep upstream license notices with redistributed binaries.

## Official references

- https://www.boxedwine.org/documentation/build/
- https://www.boxedwine.org/documentation/web-build-configuration/
- https://github.com/danoon2/Boxedwine
