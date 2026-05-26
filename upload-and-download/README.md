# Upload and Download

Companion code for the [**Upload and Download**](https://docs.ethswarm.org/docs/develop/upload-and-download) guide. The first step in the Swarm developer guide series — uploading a file or directory and downloading it back through your Bee node.

## What it does

- `script-01.js` — uploads a single string as `hello.txt`, downloads it back, and prints the content
- `script-02.js` — uploads the `./sample-files/` directory and retrieves files by path (including from a subfolder)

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
```

## Requirements

- A running Bee node (default: `http://localhost:1633`)
- A funded postage stamp batch
- Node.js 18+
