# OpenCode Project Rules (Swaniki v4 & Client Sites)

1. Scope & Memory Safety:
   - Make small, single-route or single-component edits per turn.
   - Never add raw debug strings, frame counters (e.g., "250 frames"), or placeholder console logs to UI.
   - Prefer poster images + hover/click-to-play media over simultaneous auto-playing iframes/videos.

2. Master Prompt Maintenance:
   - Every new or updated project must maintain `master-prompt.txt` in its root folder summarizing architecture, routes, palette, typography, animation logic, and asset structure so it can be re-branded for another client.

3. Media Separation:
   - Keep raw social/reel exports in `exports/reels/` (for SMM team) separate from runtime app assets.


