# OpenCode Project Rules (Swaniki v4 & Client Sites)

1. Scope & Memory Safety:
   - Make small, single-route or single-component edits per turn.
   - Never add raw debug strings, frame counters (e.g., "250 frames"), or placeholder console logs to UI.
   - Prefer poster images + hover/click-to-play media over simultaneous auto-playing iframes/videos.

2. Master Prompt Maintenance:
   - Every new or updated project must maintain `master-prompt.txt` in its root folder summarizing architecture, routes, palette, typography, animation logic, and asset structure so it can be re-branded for another client.

3. Media Separation:
   - Keep raw social/reel exports in `exports/reels/` (for SMM team) separate from runtime app assets.



<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
