import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Read and validate POSTS.json
let postsData: any;
try {
  const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf-8');
  postsData = JSON.parse(raw);
} catch (err) {
  console.error(`Failed to read or parse POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}

if (!postsData || !Array.isArray(postsData.posts)) {
  console.error('Validation error: POSTS.json must contain an object with a "posts" array.');
  process.exit(1);
}

const posts: unknown[] = postsData.posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`Validation error: POSTS.json must contain between 1 and 4 posts, found ${posts.length}.`);
  process.exit(1);
}

const xUrlRegex = /^https:\/\/(x\.com|twitter\.com)\/([a-zA-Z0-9_]+)\/status\/[0-9]+$/;
const seenUrls = new Set<string>();

for (const post of posts) {
  if (typeof post !== 'string') {
    console.error(`Validation error: Post must be a string, found ${typeof post}`);
    process.exit(1);
  }
  const match = post.match(xUrlRegex);
  if (!match) {
    console.error(`Validation error: Invalid x.com status URL: ${post}`);
    process.exit(1);
  }
  const handle = match[2];
  if (handle !== 'yyxzzhope') {
    console.error(`Validation error: All posts must be from handle @yyxzzhope, found @${handle}.`);
    process.exit(1);
  }
  if (seenUrls.has(post)) {
    console.error(`Validation error: Duplicate URL found: ${post}`);
    process.exit(1);
  }
  seenUrls.add(post);
}

console.log(`Validated ${posts.length} X status post(s) successfully.`);

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
