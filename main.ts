// main.ts — make.fun X-boost bounty entry
// Reads POSTS.json from MAKEFUN_BOT_DIR (default /bot), validates it,
// and copies the exact bytes to MAKEFUN_OUTPUT_DIR (default /output).
//
// Usage: makefun-boost-x-20270101
//   MAKEFUN_BOT_DIR=/path/to/source MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts

const fs = require('node:fs');
const path = require('node:path');

const SRC_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_SRC = path.join(SRC_DIR, 'POSTS.json');
const POSTS_OUT = path.join(OUT_DIR, 'POSTS.json');

function main() {
  // Read the source POSTS.json bytes exactly as they appear on disk
  let srcBytes;
  try {
    srcBytes = fs.readFileSync(POSTS_SRC);
  } catch (_) {
    console.error(`Error: cannot read ${POSTS_SRC}`);
    process.exit(1);
  }

  // Parse JSON and validate structure
  let data;
  try {
    data = JSON.parse(srcBytes.toString('utf8'));
  } catch (_) {
    console.error('Error: POSTS.json is not valid JSON');
    process.exit(1);
  }

  if (!data || typeof data !== 'object' || !Array.isArray(data.posts)) {
    console.error('Error: POSTS.json does not contain a posts array');
    process.exit(1);
  }

  const posts = data.posts;

  if (posts.length < 1 || posts.length > 4) {
    console.error('Error: posts array must hold between 1 and 4 strings');
    process.exit(1);
  }

  // Validate each entry: must be an https URL on x.com whose path contains /status/ followed by digits only
  // and reject duplicate URLs
  const seen = new Set();
  for (const entry of posts) {
    if (typeof entry !== 'string') {
      console.error('Error: every post entry must be a string');
      process.exit(1);
    }
    // Check format: https://x.com/<any>/status/<digits only>
    // The URL must be on x.com, path must contain /status/<digits>
    // Reject query strings and fragments
    if (
      !entry.startsWith('https://x.com/') ||
      entry.includes('?') ||
      entry.includes('#')
    ) {
      console.error(`Error: "${entry}" is not a valid x.com status URL`);
      process.exit(1);
    }
    // Extract the path portion after x.com and check for /status/<digits>
    const afterXCom = entry.substring('https://x.com/'.length);
    // afterXCom is like "lluckyudy/status/2138949221302796302"
    const slashIndex = afterXCom.indexOf('/');
    if (slashIndex < 0) {
      console.error(`Error: "${entry}" does not have a valid path structure`);
      process.exit(1);
    }
    const rest = afterXCom.substring(slashIndex); // "/status/2138949221302796302"
    if (!rest.startsWith('/status/')) {
      console.error(`Error: "${entry}" path does not contain /status/`);
      process.exit(1);
    }
    const digitsAfterStatus = rest.substring('/status/'.length);
    if (!/^\d+$/.test(digitsAfterStatus)) {
      console.error(`Error: "${entry}" does not have digits only after /status/`);
      process.exit(1);
    }
    if (seen.has(entry)) {
      console.error(`Error: duplicate post URL detected: "${entry}"`);
      process.exit(1);
    }
    seen.add(entry);
  }

  // Create output directory recursively if needed
  try {
    mkdirs(path.dirname(POSTS_OUT));
  } catch (_) {
    console.error(`Error: cannot create output directory ${path.dirname(POSTS_OUT)}`);
    process.exit(1);
  }

  // Write the exact original bytes of POSTS.json to the output directory
  try {
    fs.writeFileSync(POSTS_OUT, srcBytes);
  } catch (_) {
    console.error(`Error: cannot write ${POSTS_OUT}`);
    process.exit(1);
  }

  // Print how many posts were copied
  console.log(`Copied ${posts.length} post(s)`);
}

function mkdirs(dirPath) {
  if (!fs.existsSync(dirPath)) {
    mkdirs(path.dirname(dirPath));
    fs.mkdirSync(dirPath);
  }
}

main();