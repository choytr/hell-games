Core logic and shared types and utilities for Hell Games.

Building this package is unnecessary for development. The client and server TS configs have paths pointing at `src`, so Vite and tsx both resolve it straight from source — no build, no watch, no stale output.

A build is only needed for the server's production output, since the compiled server imports `@hell-games/games` by name and resolves it to `dist` at runtime. `npm run build` from either the repo root or `server` handles that automatically through TS project references, so it is never a separate step. Run `npm test` from the root to type check and test this package without emitting anything.
