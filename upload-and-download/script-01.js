/**
 * script-01.js — Upload and download a single file
 *
 * Uploads a string as a named file, prints the Swarm reference,
 * then downloads it back and prints the content.
 *
 * Usage:
 *   node script-01.js
 */

import { Bee } from "@ethersphere/bee-js";
import { config } from "dotenv";
config();

if (!process.env.BEE_URL || !process.env.BATCH_ID) {
  console.error("Error: BEE_URL and BATCH_ID must be set in .env");
  console.error("Copy .env.example to .env and fill in your values.");
  process.exit(1);
}

const bee = new Bee(process.env.BEE_URL);
const batchId = process.env.BATCH_ID;

// Upload a single file
const upload = await bee.uploadFile(batchId, "Hello Swarm!", "hello.txt", {
  contentType: "text/plain",
});

console.log("Uploaded reference:", upload.reference.toHex());
console.log("URL:", `${process.env.BEE_URL}/bzz/${upload.reference.toHex()}`);

// Download it back by reference
const file = await bee.downloadFile(upload.reference);

console.log("\nDownloaded:");
console.log("  name:", file.name);
console.log("  content-type:", file.contentType);
console.log("  content:", file.data.toUtf8());
