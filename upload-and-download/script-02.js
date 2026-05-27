/**
 * script-02.js — Upload a directory and download files by path
 *
 * Uploads the sample-files/ directory as a collection (Swarm manifest),
 * then downloads individual files using their relative paths.
 *
 * Usage:
 *   node script-02.js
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

// Upload the sample-files directory as a collection
const upload = await bee.uploadFilesFromDirectory(batchId, "./sample-files");
const ref = upload.reference.toHex();

console.log("Uploaded collection:", ref);
console.log("URL:", `${process.env.BEE_URL}/bzz/${ref}/`);

// Download individual files by their relative paths
const hello = await bee.downloadFile(upload.reference, "hello.txt");
console.log("\nhello.txt:", hello.data.toUtf8());

const world = await bee.downloadFile(upload.reference, "subfolder/world.txt");
console.log("subfolder/world.txt:", world.data.toUtf8());
