# Dynamic Content (Feeds)

Companion code for the [**Dynamic Content**](https://docs.ethswarm.org/docs/develop/dynamic-content) guide. Demonstrates feeds — Swarm's mutable-pointer layer on top of immutable storage — through three small scripts.

For the complete blog project that puts these concepts together, see the [`simple-blog/`](../simple-blog) example.

## What it does

- `script-01.js` — the immutability problem: uploading the same content twice with a small change produces different hashes
- `script-02.js` — write a Swarm reference to a feed, read it back, then update the feed with new content
- `script-03.js` — wrap a feed in a feed manifest to get a stable URL that always resolves to the latest entry

## Setup

```bash
npm install
cp .env.example .env
# Fill in BEE_URL and BATCH_ID in .env
```

## Run

```bash
npm run script:01
npm run script:02
npm run script:03
```

## Requirements

- A running Bee node (default: `http://localhost:1633`)
- A funded **immutable** postage stamp batch (feeds break on mutable batches when they fill up)
- Node.js 18+
