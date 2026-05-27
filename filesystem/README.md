# Filesystem (Manage Files)

Companion code for the [**Manage Files**](https://docs.ethswarm.org/docs/develop/files) guide. Demonstrates how manifests provide filesystem-like behavior on Swarm — inspecting a manifest, adding a file without re-uploading, and moving a file by remapping a path.

## What it does

- `script-01.js` — uploads `./folder/` and prints the resulting manifest tree
- `script-02.js` — adds a new file (`new.txt`) to the existing manifest without re-uploading the directory
- `script-03.js` — moves `new.txt` from the root to `nested/deeper/new.txt` by editing the manifest

Each script prints a new manifest reference. You'll feed the reference from each step into the next via the `SCRIPT_*_MANIFEST` env vars.

## Setup

```bash
npm install
cp .env.example .env
# Fill in BEE_URL, BATCH_ID, and UPLOAD_DIR in .env
```

## Run

```bash
node script-01.js
# Copy the printed manifest reference into SCRIPT_02_MANIFEST in .env
node script-02.js
# Copy the new manifest reference into SCRIPT_03_MANIFEST in .env
node script-03.js
```

## Requirements

- A running Bee node (default: `http://localhost:1633`)
- A funded postage stamp batch
- Node.js 18+
