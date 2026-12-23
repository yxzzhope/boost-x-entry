# make.fun boost-x bounty entry

Boost make.fun newest posts on X bounty, 4 posts from @yyxzzhope.

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
Bounty: https://make.fun/bounty/boost-x-daily-20261222-2000

## How to run

```bash
mkdir -p /tmp/boost-out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/tmp/boost-out node main.ts
```

## Validation Rules

`POSTS.json` is strictly validated against the following criteria:
- Must contain between 1 and 4 posts.
- Every post must be a valid X (or Twitter) status URL.
- All posts must originate from the required handle `@yyxzzhope`.
- Duplicate URLs are strictly rejected.
