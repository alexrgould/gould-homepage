# Gould Family Homepage

A single-file Progressive Web App for family meal planning, grocery lists, parenting tools, and more — powered by Firebase real-time sync and Claude AI.

Built to run on **GitHub Pages** with no build step. Open `index.html` in a browser and you're live.

---

## Features

### Meal Planning
- **Weekly meal planner** with drag-and-drop recipe assignment across 7 days (dinner-focused)
- **Auto-fill meal plan** — randomly assigns recipes from your book, respecting cuisine variety and avoiding recent repeats
- **Smart Meal Planning (Claude AI)** — sends your recipe book, family ratings, recent meals, kids' ages, and current season to Claude for intelligent weekly picks
- **Cuisine filters** — filter recipes by cuisine when browsing or planning
- **Usage history** — tracks when each recipe was last made to avoid repetition

### Recipe Book
- **Full recipe management** — add, edit, delete recipes with name, cuisine, prep time, and ingredients
- **Ingredient list** per recipe with automatic grocery list integration
- **Family star ratings** — rate recipes 1-5 stars; ratings influence smart meal planning
- **Cuisine grouping** — recipes are organized by cuisine with collapsible groups
- **Recipe search** — filter recipes by name
- **URL import** — paste a recipe URL to fill in the name, ingredients (amount and name split, section labels left out), steps, servings, cook time and cuisine; it reads the recipe data sites publish (JSON-LD or microdata), the common WordPress recipe plugins, and pages that just have "Ingredients" and "Method" headings, and you check the form before saving
- **Tidy Up Recipes** (Settings) — a one-time cleanup of recipes saved by the old importer: section labels saved as ingredients, amounts stuck in names, symbol codes, run-together steps and junk lines. Only imported recipes (ones with a link) are touched, never ones typed in by hand. It shows every change first and saves a backup before applying
- **Recipe Discovery** — built-in suggested recipes you can add to your book with one tap

### Cook Mode
- **Step-by-step cooking view** — full-screen steps in large type, swipe or tap through, with auto-detected tap-to-start timers ("5-6 minutes" becomes a timer)
- **Real alarms** — timers ring a repeating chime with a full-width banner until dismissed (60s max), vibrate on phones, and survive iOS tab throttling because they're based on wall-clock end times, not tick counting
- **Ingredients while you cook** — on wide screens (kitchen iPad landscape) the full ingredient list stays pinned beside the steps with the current step's items highlighted; on phones a 🧾 Ingredients button flips to a full-screen checklist and back to your step
- **Serving scaling** — ½×/1×/2×/3× buttons scale every ingredient quantity (fraction-aware: "1 ½ cups" ×2 → "3 cups"; ranges like "2 to 3 cloves" scale both ends)
- **Voice control** — 🎤 button; say "next", "back", "ingredients", "read it", or "timer 5 minutes"; steps are read aloud as you advance
- **Mise en place checklist** — tap ingredients to check them off as you gather them (per cooking session, not synced)
- **Multi-timers, music scene, wake lock** — concurrent named timers, one-tap Sonos cooking playlist, and the screen stays awake while cooking

### Kitchen Display
- **Its own page** — `kitchen.html` is just the display, for a wall or counter iPad. Open it, then Share → Add to Home Screen and it launches straight to the display
- **Shows** the clock, weather, tonight's dinner with a "start by" time (or, once that has passed, when dinner would be ready), today's calendar, the next four dinners, grocery quick-add, the week ahead from Google Calendar, and a daily fact for the kids, all on one screen (on a busy day, if the screen is still full, the fact steps aside so Today can show more events)
- **Tap any dinner** (or Recipe on tonight's) to see its ingredients and steps, with a Start cooking button, so you can cook a meal ahead of time; DoorDash and eating-out nights show the order
- **Stays current** — changes from other devices appear right away, calendar events refresh every 5 minutes, and the screen stays awake after the iPad wakes
- **Fits both ways** — sideways fits on one screen; upright stacks and scrolls
- **Cook Mode, Sonos and Anova** open from the display; a "Full app" button goes to the regular app
- **Sonos shuffle** — favorites and music scenes start shuffled on a random song (on by default; toggle in the Music panel)

### Fridge Check (Claude AI)
- **📸 button on the Recipes tab** — photo your fridge, Claude identifies what's usable and suggests 3-5 dinners, preferring recipes already in your book
- **Actionable results** — book matches open directly; missing items add to the grocery list in one tap

### Data Protection
- **Automatic daily backups** — a full snapshot is saved to Firestore once a day (newest 14 kept), with one-tap restore in Settings → Backups
- **Locked-down Firestore rules** — `firestore.rules` requires Firebase Anonymous Auth (enable it in the console, then publish the rules); new family codes are 10 characters
- **Grocery quantity merging** — duplicate ingredients across planned recipes sum into one line ("1 lb" + "1 lb" → "2 lb") when units match

### AI Recipe Steps (Claude AI)
- **Write missing steps in one tap** — the Recipes tab shows a banner when recipes have no steps; "✨ Write all" has Claude write Cook Mode steps for every one of them from its ingredient list, a few at a time, with progress
- **Per-recipe generation** — a "✨ Write steps with AI" button appears on any recipe without steps, in both the recipe detail view and Cook Mode itself
- **Timer-aware output** — generated steps include explicit times and temps so Cook Mode's tap-to-start timers work automatically
- **Synced like any edit** — steps land in the recipe's notes, so they sync to every device instantly; recipes are badged "✨ AI-written" until you edit them yourself
- **Model configurable** — Settings → Claude AI → "Recipe Steps" (default Sonnet 5.5)

### Recipe Chat (Claude AI)
- **Conversational recipe assistant** — ask questions about recipes, get cooking tips, request modifications
- **Context-aware** — the chat knows your full recipe book
- **Ingredient substitutions** — tap any ingredient in a recipe to get AI-suggested substitutes; "Use this" applies the swap in-place, automatically updating your grocery list

### Grocery List
- **Auto-generated** from your meal plan — pulls ingredients from all planned recipes for the selected date range
- **Configurable date range** — choose "Today onwards", "Full week", or a custom start/end date so previous days' items don't bleed in
- **Categorized** by aisle: Produce, Meat & Seafood, Dairy, Bakery, Pantry, Frozen, Beverages, Other
- **Amounts added up** — the same ingredient from several meals is one row; amounts in the same unit are summed ("1 cup" + "2 tbsp" + "1 cup" → "2 cups + 2 tbsp"), and ranges stay ranges
- **Checkable items** with strike-through — checked state syncs across devices in real time
- **Grocery extras** — add one-off items that aren't tied to a recipe
- **Staples list** — maintain a list of always-buy items that appear on every grocery run

### Google Calendar Integration
- **OAuth2 sign-in** — connect your Google Calendar directly in the app
- **Today's events** shown on the home screen with time and title
- **Calendar summaries (Claude AI)** — AI generates a natural-language summary of your day plus family logistics tips, cached per day

### Parenting Tools

#### AI-Powered Parenting Tips
- **Claude-generated tips** — personalized for your children's ages, your parenting philosophy, active consequences, and day of week
- **Batch generation** — generates 6 tips at a time, cyclable with Prev/Next buttons
- **Refresh button** — get a fresh batch of tips anytime
- **Links to parenting chat** for deeper follow-up questions

#### Parenting Advice Chat (Claude AI)
- **Dedicated parenting chat** — separate from the recipe chat
- **Context-aware** — knows your children's ages, your parenting philosophy, and active/resolved consequences
- **Evidence-based** — gives specific phrases to say and strategies to try, aligned with your stated philosophy

#### Consequences Tracker
- **Log consequences** with child name, description, duration, and start date
- **Active/resolved tracking** — mark consequences as resolved when complete
- **Integrated with AI** — active consequences inform both parenting tips and chat advice

#### Parenting Philosophy
- **Configurable in Settings** — write your family's parenting philosophy
- **Feeds into all AI features** — tips, chat, and calendar summaries align with your stated approach

### Weather Forecast
- **7-day forecast** on the home screen via Open-Meteo API (free, no API key needed)
- **Browser geolocation** — automatically fetches weather for your location
- **WMO weather codes** mapped to emoji icons with temperatures and rain probability
- **30-minute cache** to avoid excessive API calls

### Blog Feed Reader
- **Follow food blogs** — add blog URLs in Settings
- **Auto-discovery** — finds RSS/Atom feeds from blog homepages
- **Multiple fetch strategies** — tries RSS-to-JSON services (rss2json, feed2json), then falls back to client-side XML parsing via CORS proxies
- **Feed diagnostics** — "Test Feeds" button in Settings shows which services work for each blog
- **Recent posts** displayed on the home screen with links

### DoorDash Budget Tracker
- **Monthly budget & order target** — set spending limits and target order count
- **Order logging** — track each DoorDash order with restaurant, amount, and date
- **Restaurant list** — save favorite restaurants with cuisine tags
- **Budget visualization** — progress bars for spending and order count

### Data & Sync
- **Firebase Firestore real-time sync** — all data syncs across devices instantly via `onSnapshot`
- **Family code** — share a code so all family members see the same data
- **Safe edits from several devices** — each device saves only what it changed (dinner days and grocery ticks one by one), an update arriving mid-save never undoes an edit that hasn't saved yet, and an edit the app couldn't save is sent when it next opens
- **Local storage backup** — data persists locally even without internet
- **Export/Import** — download your data as JSON or import from a backup
- **Calendar export** — export your meal plan as an `.ics` file

---

## Architecture

### Static PWA
Two pages share one script and one stylesheet. No build tools, no frameworks, no dependencies beyond Firebase and Google APIs loaded from CDN.

### File Structure

```
gould-homepage/
  index.html          # Main app markup
  kitchen.html        # Standalone kitchen display (wall iPad)
  app.js              # All app logic, shared by both pages and both sites
  config.js           # Personal site settings (family name, Firebase, Worker addresses)
  config.friends.js   # Friends site settings (published at /friends/)
  manifest.friends.json, kitchen-manifest.friends.json # Friends site home-screen names
  .github/workflows/pages.yml # Publishes both sites on every push to main
  app.css             # All styles, shared by both pages
  sw.js               # Service worker (network-first caching)
  manifest.json       # PWA manifest for install-to-homescreen
  kitchen-manifest.json # Home-screen manifest for the kitchen page
  workers/family-worker.js # Cloudflare Worker: AI, natural voice, Google/Sonos sign-in, Sonos controls, page fetching
  firestore.rules     # Firestore security rules (paste into the Firebase console)
  docs/self-hosting.md # How a friend forks and runs their own copy
  README.md           # This file
```

### Data Model

All app state lives in a single `data` object synced to Firestore:

```js
{
  recipes: [],          // { id, name, cuisine, prepTime, ingredients[], instructions }
  mealPlan: {},         // { "2026-05-09": "Recipe Name", ... }
  staples: [],          // ["Milk", "Eggs", ...]
  checkedItems: {},     // { "ingredient-hash": true, ... }
  children: [],         // { name, birthday }
  cuisines: [],         // ["Italian", "Mexican", ...]
  usageHistory: [],     // { recipe, date }
  doordash: {},         // { orders[], monthlyBudget, monthlyTarget, restaurants[] }
  consequences: [],     // { child, description, days, startDate, resolved }
  groceryExtras: [],    // ["Paper towels", ...]
  blogs: []             // { name, url, feedUrl? }
}
```

### Key Technical Patterns

**Firestore Sync:**
```
Edit → persist() → 600ms → saveToFirebase() sends only what changed here:
                             a dinner day / grocery tick as mealPlan.<day> / checkedItems.<item>, other sections whole
onSnapshot → mergeRemote() takes the family's copy but keeps this device's edits not yet confirmed saved
Leaving the app sends a waiting save at once; a save a closing page or a refused save couldn't finish
is sent the next time the app opens, unless someone has changed that part since
```

**Claude API via Cloudflare Worker:**
A device with its own API key calls `api.anthropic.com` directly. For family-wide AI, the Cloudflare Worker (`workers/family-worker.js`) forwards the app's requests to `api.anthropic.com/v1/messages` with the key stored on the Worker. It passes on only the kind of request the app makes (Claude models, text and photos, capped answer length).

**RSS Feed Fetching (multi-strategy):**
1. Try RSS-to-JSON services (rss2json.com, feed2json)
2. If those fail, fetch raw XML via CORS proxy (corsproxy.io, allorigins, codetabs)
3. Parse XML client-side with `DOMParser`, handling both RSS 2.0 and Atom formats

---

## Setup

### Two sites from one repo

- Personal site (root): one family, `config.js`. Only existing family codes can join.
- Friends site (`/friends/`): any friend's family can start their own, `config.friends.js`. AI is off until a family adds its own Anthropic key in Settings, and there are no oven controls. Calendar and Sonos sign-in use the same setup as the personal site.

Every merge to `main` publishes both. One-time setup steps are in `docs/friends-site-setup.md`.

### 1. Firebase (required for multi-device sync)

1. Go to [Firebase Console](https://console.firebase.google.com) and create a project
2. Enable **Firestore Database** in production mode
3. Copy your Firebase web config into `firebase` in `config.js`
4. Set Firestore rules to allow read/write for your family code document

### 2. GitHub Pages (hosting)

1. Push this folder to a GitHub repo
2. Go to **Settings → Pages → Source: GitHub Actions** (the workflow publishes both sites)
3. Your app will be live at `https://yourusername.github.io/repo-name/`

### 3. Claude AI + OAuth routes (the Worker)

`workers/family-worker.js` is one Cloudflare Worker for everything the browser can't do alone: the Anthropic proxy (`ANTHROPIC_API_KEY`), the natural reading voice (`GOOGLE_TTS_API_KEY`), Google Calendar token exchange and refresh (`GOOGLE_CLIENT_SECRET`), Sonos token exchange, refresh and controls (`SONOS_CLIENT_ID`, `SONOS_CLIENT_SECRET`, from [integration.sonos.com](https://integration.sonos.com); register the app URL as the redirect URI there), and fetching recipe pages and blog feeds for import (`/fetch`). Paste the file over the Worker's code and add whichever secrets you use. The plain-text variable `ALLOWED_ORIGIN` (your site's origin, e.g. `https://yourusername.github.io`) is required: the Worker refuses everything else until it's set. Open the Worker's address in a browser to see which features are set up. Full walkthrough: `docs/self-hosting.md`, section 7.

### 3b. Claude AI (optional — enables smart features)

Quickest: get an API key from [console.anthropic.com](https://console.anthropic.com) and paste it in **Settings → Claude AI** on each device. The app then calls Claude directly from that device, billed to that account. Everything else works without AI; the AI buttons only appear once it's set up.

With a Worker instead (keeps the key off your devices, adds the natural reading voice; set `aiWorkerUrl` in `config.js`, or enter the address in Settings for one family):

1. Get an API key from [console.anthropic.com](https://console.anthropic.com)
2. Deploy `workers/family-worker.js` to [Cloudflare Workers](https://dash.cloudflare.com) (free tier, 100k requests/day):
   - Go to Workers & Pages → Create → "Hello World" template
   - Replace the code with the contents of `workers/family-worker.js`
   - Deploy and copy the worker URL
3. Store the API key on the Worker (recommended):
   - Worker → Settings → Variables and Secrets → Add → Type: **Secret**
   - Name: `ANTHROPIC_API_KEY`, Value: your `sk-ant-...` key
   - The key never touches the browser, and the app's API key field can stay empty
   - Required: add `ALLOWED_ORIGIN` (plain text variable) set to your site origin, e.g. `https://yourusername.github.io`, so only your app can use the Worker
   - Give the key a monthly spend limit in the Anthropic Console (the Worker's address is public)
4. In the app's **Settings → Claude AI**:
   - Paste the Cloudflare Worker URL (API key only needed if you skipped step 3)
   - Choose your preferred model per feature
   - Click "Test Connection" to verify

### 4. Google Calendar (optional)

1. Create a project in [Google Cloud Console](https://console.cloud.google.com)
2. Enable the **Google Calendar API**
3. Create an **OAuth 2.0 Client ID** (Web application type)
4. Add your GitHub Pages URL as an authorized JavaScript origin, AND add the full app URL (e.g. `https://you.github.io/repo-name/`) under **Authorized redirect URIs**
5. Put your client ID in `googleClientId` in `config.js`
6. For a connection that survives more than an hour: copy the OAuth client's **Client secret** and add it to the Cloudflare Worker as a Secret named `GOOGLE_CLIENT_SECRET` (see `workers/family-worker.js`). The app then uses refresh tokens through the Worker and stays connected indefinitely. Without it, the app falls back to the old hourly browser flow.

### 5. USDA Nutrition API (optional)

1. Get a free API key from [fdc.nal.usda.gov](https://fdc.nal.usda.gov/api-guide)
2. Enter it in **Settings → Nutrition API Key**

### 6. Firestore security + backups (recommended)

1. Firebase console → Build → **Authentication** → Get started → Sign-in method → enable **Anonymous**
2. Firestore Database → **Rules** → paste the contents of `firestore.rules` → Publish
3. That's it — the app signs in anonymously on load. Daily backups start automatically; restore from **Settings → Backups**

### 7. Anova Smart Appliances (optional)

1. Get a Personal Access Token from the Anova Oven app → More → Developer → Personal Access Tokens (starts with `anova-`)
2. Deploy `anova-proxy-worker.js` to Cloudflare Workers (same flow as the Claude proxy)
3. Add the token as a **Secret** named `ANOVA_PAT` on the Worker; optionally set `ALLOWED_ORIGIN` to your site origin
4. Put the Worker URL in `ovenWorkerUrl` in `config.js` (devices that have joined the family connect to it), or paste it in **Settings → Smart Appliances** on one device (any of `wss://`, `https://`, or a bare hostname works). Leave `ovenWorkerUrl` empty to remove the oven from a site, as the friends site does
5. The token never appears in the app, localStorage, or the git repo. A direct-token field remains as a fallback, stored in localStorage only — never hardcode a token in `index.html`

---

## Claude AI Models

The app supports three Claude models, configurable in Settings:

| Model | Speed | Cost | Best For |
|-------|-------|------|----------|
| **Haiku 5.5** | Fastest | Cheapest | Quick substitutions, calendar summaries, kids' facts |
| **Sonnet 5.5** | Fast | Moderate | Latest Sonnet (default for most features) |
| **Opus 5.5** | Slower | Highest | Complex meal planning, nuanced parenting advice |

---

## Service Worker

The service worker (`sw.js`) uses a **network-first** caching strategy:

- Tries to fetch from the network first
- If successful, caches the response for offline use
- If the network fails, falls back to the cached version
- Firebase, Google APIs, and CORS proxy requests are excluded from caching

Cache is versioned (currently `meal-planner-v9`). Bumping the version name automatically clears old caches on the next visit.

---

## Development

No build step needed. Edit `index.html` and push to GitHub Pages. The service worker will pick up changes on the next page load (may require a refresh due to SW caching).

For local development, serve the folder with any static server:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

### Recipe import and RSS feeds

Recipe-link import and blog feeds first go through the family's Worker (`GET /fetch?url=`) when `connectWorkerUrl` is set, then fall back to free public proxies, which come and go. The page is read for a schema.org `Recipe` (JSON-LD anywhere on the page, then microdata or WP Recipe Maker, Tasty Recipes, Mediavine Create and Zip Recipes markup for anything missing); nothing on the fetched page runs.

---

## Privacy & Security

- **Almost no server-side code**: the app is static files; the one Cloudflare Worker holds the secret keys
- **Device API keys stay in your browser**: stored in `localStorage`, sent only to their own APIs
- **Firebase data** is scoped to your family code — only people with the code can read/write
- **The Cloudflare Worker** forwards requests to Anthropic, Google, Sonos and recipe sites; it doesn't log or store anything
