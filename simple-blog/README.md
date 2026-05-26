# Simple Blog

Companion code for the [**Dynamic Content**](https://docs.ethswarm.org/docs/develop/dynamic-content#example-project--simple-blog) guide's example project. A single-author blog built on a Swarm feed: each post regenerates the full blog HTML and publishes it as the next feed entry, while the feed manifest URL stays stable.

For the multi-author extension (authors with their own feeds + a shared index feed), see [`multi-author-blog/`](../multi-author-blog).

## What it does

- `init.js` — generates a publisher key, creates an empty blog, publishes it to a feed, and prints the feed manifest URL
- `post.js create <slug> "<title>" "<body>"` — adds a new post and publishes the updated blog
- `post.js edit <slug> "<title>" "<body>"` — replaces an existing post and re-publishes
- `post.js delete <slug>` — removes a post and re-publishes
- `read.js` — reads the latest feed entry without needing a private key

## Setup

```bash
npm install
cp .env.example .env
# Fill in BEE_URL and BATCH_ID in .env
```

## Run

```bash
npm run init
npm run post -- create hello "Hello Swarm" "This is my first post."
npm run read
```

`init.js` writes the generated publisher key, posts list, and config to local JSON files alongside the scripts.

## Requirements

- A running Bee node (default: `http://localhost:1633`)
- A funded **immutable** postage stamp batch
- Node.js 18+
