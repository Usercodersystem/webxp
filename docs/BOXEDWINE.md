# Boxedwine runtime integration

## What is already implemented
The desktop shell, IndexedDB browser file library, drag/drop upload surface, file listing/download/delete, browser preferences and synthesized UI event sounds are implemented.

## What is not yet integrated
This repository does **not** contain a compiled Boxedwine `.wasm` runtime or a Windows/Wine root filesystem. Therefore this build cannot yet execute EXE files. The EXE action intentionally reports this instead of pretending to launch.

## Upstream build
Boxedwine upstream documents Emscripten builds:
1. Clone `https://github.com/danoon2/Boxedwine`
2. Install and activate Emscripten SDK (`source ./emsdk_env.sh`)
3. Run the upstream Emscripten build (`cd project/emscripten && ./buildjs.sh`; check the pinned revision's README/build scripts because current upstream docs may describe `make`).
4. Obtain/create a compatible Wine root filesystem. Boxedwine docs describe the filesystem layout and web ZIP packaging.
5. Copy the exact generated web shell, JS, WASM and filesystem assets into `public/runtime/boxedwine/`.
6. Replace the placeholder launch handler with an adapter using that exact build's exported API.

Official references:
- https://www.boxedwine.org/documentation/build/
- https://www.boxedwine.org/documentation/web-build-configuration/
- https://www.boxedwine.org/documentation/
- https://github.com/danoon2/Boxedwine

## Memory-only guest disk
Configure the upstream web shell to use `STORAGE_MEMORY`. The browser's IndexedDB is deliberately used only for user-owned imported files and UI preferences; it is not the emulated C: drive. This keeps the guest disk disposable while browser data remains available to the user.

## Upload bridge
On drop, files are stored in IndexedDB and shown under My Files. The future runtime bridge should copy a selected file into the guest filesystem (for example `D:\\Incoming`) using the upstream runtime's supported virtual filesystem API. Avoid base64 in URL query parameters for large files.

## Audio
The shell currently synthesizes simple original UI cues using Web Audio. It does not bundle Microsoft's original Windows XP sound recordings. When a properly licensed sound pack is supplied, map event names to audio files under `public/sounds/`.

## Performance
Large Wine root filesystems and `.wasm` assets should be hosted as versioned static assets or object storage with correct MIME types and byte-range support. Lazy-load the runtime only when the user requests an EXE launch. Use a Web Worker if the selected Boxedwine build supports it; ensure browser SharedArrayBuffer requirements (COOP/COEP) are configured only if the build actually needs them.
