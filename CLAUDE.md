# Gould Family Homepage

Static PWA hosted on GitHub Pages from `main`. No build step, no package.json, no tests. See README.md for features and setup.

One codebase, two sites: the personal site (root, `config.js`) for one family, and the friends site (`/friends/`, `config.friends.js`) where any friend's family can start their own. `.github/workflows/pages.yml` publishes both on every push to `main`.

## Files
- `index.html`: the main app's markup.
- `kitchen.html`: standalone kitchen display for the wall iPad. Only the display, cook mode and appliance/music panels. Sets `window.KITCHEN_PAGE = true` before loading `app.js`.
- `config.js`: everything specific to the personal site (family name, Firebase, Google/Sonos ids, AI/sign-in/oven Worker addresses, default parenting approach). `config.friends.js` is the friends site's version, with its own `storagePrefix` (browser storage) and `familiesCollection` (Firestore) so the two sites, which share one origin, never see each other's families; `manifest.friends.json` and `kitchen-manifest.friends.json` are its neutral home-screen names.
- `app.js`: all app logic (~5,800 lines), shared by both pages and both sites. `IS_KITCHEN` picks the boot path at the bottom. Guard any DOM lookup that only exists on one page.
- `app.css`: all styles, shared by both pages.
- `sw.js`: service worker, network-first, versioned cache. List new files in `ASSETS`.
- `manifest.json`, `kitchen-manifest.json`: PWA manifests (the kitchen one starts at `kitchen.html`).
- `workers/family-worker.js`: the Cloudflare Worker (AI proxy, `/tts`, Google and Sonos token swaps, `/sonos/api`, `/fetch` for recipe import and feeds). It is deployed by pasting it into Cloudflare, not by merging. Keep it wire-compatible with what `app.js` sends; its AI route only forwards Claude models with text/base64-image content, so widen that check when `callClaude()` gains new request fields. `firestore.rules` is pasted into the Firebase console. The Anova oven Worker is not in this repo.
- `docs/self-hosting.md`: how a friend forks and runs their own copy. Update it when setup steps, config keys or Worker secrets change.

## Rules for every change
- Any change to the app files ships with a version bump: `CACHE_NAME` in `sw.js` (`meal-planner-vN`) and `APP_VERSION` near the bottom of `app.js` (`'vN'`) must match. Otherwise installed devices keep the old cached app.
- Keep it plain files. Don't add frameworks, bundlers, or npm deps. External libs only via CDN `<script>` tags.
- Never hardcode family- or site-specific values (names, kids, towns, Worker addresses, ids) in app.js or the HTML. Add a key to both config files instead.
- AI, Sonos, Calendar and the oven are optional. New UI that needs one goes behind `aiAvailable()` / `sonosTokens()` / `anovaConfigured()`, or gets the `needs-ai`, `needs-sonos` or `needs-oven` class, so it disappears when that isn't set up. Check changes with the friends config too.
- Never hardcode secrets (Anthropic, Anova, Sonos, Google client secret). They live as Cloudflare Worker secrets or in the user's localStorage.
- All family state is the single `data` object synced to Firestore (`data.settings` holds family-wide settings such as the family name). Call `persist()` after mutating it; don't write to Firestore directly. `persist()` saves after 600 ms. Only what this device changed is sent (a dinner day or grocery tick key by key, other sections whole), and incoming snapshots keep this device's unsaved edits. Always call `persist()` after changing `data`: a change without it is replaced by the next snapshot, or sent along with another save that is waiting. Don't add another save path.
- Claude API calls go through `callClaude()`: to the family's AI Worker when there is one, otherwise straight to `api.anthropic.com` with the device's own key and the `anthropic-dangerous-direct-browser-access` header. Google Calendar and Sonos sign-in use `getConnectUrl()`, never the AI Worker.
- Match the existing style: plain functions, template-string HTML, compact code.
- Update README.md when a user-visible feature changes.

## Checking a change
Syntax-check the script (no other automated checks exist):

```bash
node --check app.js
```

To see it run: `python3 -m http.server 8000` and open `http://localhost:8000/` or `/kitchen.html`. To try the friends site, serve a copy with `config.friends.js` copied over `config.js`. Firebase, Google sign-in, and the Worker won't work from localhost without config, so UI checks are limited to what renders without sync.

## Git
- Feature work on a branch, PR into `main`. Merging to `main` deploys both sites.
