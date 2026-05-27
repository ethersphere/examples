# Routing (Hash-Based Client-Side)

Companion code for the [**Website Routing**](https://docs.ethswarm.org/docs/develop/routing) guide. A minimal Vite + React app using `HashRouter` to give a Swarm-hosted site clean, hash-based URLs (e.g. `/#/about`) that work without any server-side routing.

For the manifest-based routing approach (no React, server-side-style URLs via manifest edits), see the [`routing-manifest/`](../routing-manifest) example.

## What it does

- Builds a small SPA with Home, About, and NotFound pages
- Builds to `./dist/` via Vite
- `upload.js` uploads `./dist/` to Swarm and publishes the result as a feed entry (stable URL across re-uploads)

## Setup

```bash
npm install
cp .env.example .env
# Fill in BEE_URL, BATCH_ID, and PUBLISHER_KEY in .env
```

## Build and upload

```bash
npm run build       # Vite build into ./dist
npm run upload      # Upload ./dist to Swarm and publish to a feed
```

The upload prints two hashes: the website reference and a feed manifest. Open the feed manifest URL (`http://localhost:1633/bzz/<FEED_MANIFEST>/`) in a browser. `/#/about` should resolve to the About page.

## Requirements

- A running Bee node (default: `http://localhost:1633`)
- A funded postage stamp batch
- Node.js 18+
