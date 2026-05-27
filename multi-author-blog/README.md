# Multi-Author Blog

Companion code for the [**Multi-Author Blog**](https://docs.ethswarm.org/docs/develop/multi-author-blog) guide. Extends the [simple-blog](../simple-blog) pattern into a multi-author system: each author independently controls their own feed, and an admin maintains a master index feed that links them all together — feeds referencing other feeds.

## What it does

- `init.js` — one-time setup: generates keys for admin + initial authors, creates per-author feeds and a master index feed
- `add-post.js <author> "<title>" "<body>"` — author publishes a new post to their feed
- `update-index.js` — admin reads all author feeds, aggregates them into a homepage, and publishes the homepage feed
- `add-author.js <name>` — admin adds a new author (new key, new per-author feed, appended to the index)
- `read.js` — reads the index and every author's latest post without needing private keys

## Setup

```bash
npm install
cp .env.example .env
# Fill in BEE_URL and BATCH_ID in .env
```

## Run (full flow)

```bash
npm run init
npm run add-post -- alice "Hello from Alice" "Alice's first post."
npm run add-post -- bob "Hello from Bob" "Bob's first post."
npm run update-index
npm run read
npm run add-author -- charlie
```

`init.js` writes keys, manifest hashes, and per-author post lists to local JSON files.

## Requirements

- A running Bee node (default: `http://localhost:1633`)
- A funded **immutable** postage stamp batch
- Node.js 18+
