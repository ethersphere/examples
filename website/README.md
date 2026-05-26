# Website (Host a Webpage)

Companion code for the [**Host a Webpage**](https://docs.ethswarm.org/docs/develop/host-your-website) guide. A minimal static website with an `upload.js` that uploads the site to Swarm and publishes the resulting reference to a feed (so your URL stays stable across re-uploads).

## What it does

- `site/` contains the static files to upload (`index.html`, `404.html`, `styles.css`, `robots.txt`, `favicon.svg`)
- `upload.js` uploads `site/` to Swarm and publishes the result as a feed entry

## Setup

```bash
npm install
cp .env.example .env
# Fill in BEE_URL, BATCH_ID, and PUBLISHER_KEY in .env
```

## Run

```bash
npm run upload
```

You'll get two hashes: the website Swarm hash and a feed manifest hash. Open the feed manifest URL (`http://localhost:1633/bzz/<FEED_MANIFEST>/`) in your browser, or use the feed manifest as your ENS content hash.

## Requirements

- A running Bee node (default: `http://localhost:1633`)
- A funded **immutable** postage stamp batch (mutable batches break feeds when they fill up)
- Node.js 18+
