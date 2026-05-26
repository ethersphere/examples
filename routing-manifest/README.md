# Routing (Manifest-Based)

Companion code for the [**Website Routing**](https://docs.ethswarm.org/docs/develop/routing#manifest-based-routing) guide's manifest-based routing section. Adds clean URLs (e.g. `/about` resolving to `/about.html`) by editing the manifest directly — no React, no client-side router.

For the hash-routing approach using `HashRouter` in a React SPA, see [`routing/`](../routing).

## What it does

- `upload.js` — uploads `./site/` with `indexDocument: index.html` and `errorDocument: 404.html`
- `updateManifest.js` — adds manifest forks so `/about` and `/about/` resolve to the same content as `/about.html`
- `removeAndAddRoutes.js` — removes the old `/about*` routes and adds `/moved-about` aliases (demonstrates that routes are mutable through manifest edits)

Each script prints a new manifest reference. Set `BASE_MANIFEST` in `.env` to the reference from the previous step before running the next.

## Setup

```bash
npm install
cp .env.example .env
# Fill in BEE_URL and BATCH_ID in .env
```

## Run

```bash
node upload.js
# Copy the printed manifest reference into BASE_MANIFEST in .env
node updateManifest.js
# Copy the new reference into BASE_MANIFEST
node removeAndAddRoutes.js
```

Verify by opening `http://localhost:1633/bzz/<REFERENCE>/about` in your browser at each step.

## Requirements

- A running Bee node (default: `http://localhost:1633`)
- A funded postage stamp batch
- Node.js 18+
