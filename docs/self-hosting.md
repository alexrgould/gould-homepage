# Run your own copy of the Family Homepage

This guide sets up your own copy of the app, under your own accounts, that you can change however you like. Nothing in it depends on Alex's accounts once you're done.

The app is plain files (HTML, CSS, JavaScript) with no build step. GitHub hosts the files. Firebase syncs your family's data between phones. A small Cloudflare Worker handles what a browser can't do alone: Google Calendar and Sonos sign-in, fetching recipe pages, and optionally AI and the natural reading voice.

Plan on about an hour for the core app (sections 1 to 5). Calendar, Sonos and AI are optional and take 10 to 20 minutes each.

Throughout, replace:
- `YOURNAME` with your GitHub username, in lowercase
- `REPO` with your repository's name (for example `family-homepage`; lowercase saves trouble)
- `YOUR-WORKER` with your Worker's address without `https://` (for example `family-worker.smith-family.workers.dev`; the middle part is the name Cloudflare gives your account, not your GitHub name)

Your site's address will be `https://YOURNAME.github.io/REPO/`. Several steps need it exactly, including the slash at the end. Two places want only the first part, `https://YOURNAME.github.io`, with no slash: the Worker's `ALLOWED_ORIGIN` and Google's Authorized JavaScript origins. That first part is called the origin.

A redirect URI is the address Google or Sonos sends you back to after you sign in. For this app it's always your site's address.

## Contents

1. Fork the repo
2. Make it yours
3. Firebase (syncing between phones)
4. Publish with GitHub Pages
5. First run
6. Bring your family over from Alex's site
7. The Worker
8. Google Calendar
9. Sonos
10. AI (Claude)
11. Natural reading voice
12. Smaller extras
13. Changing the code
14. Troubleshooting
15. Costs, limits and security

## What you'll need

| Piece | What it's for | Cost |
|---|---|---|
| GitHub account | Hosting the site (GitHub Pages) and your code | Free (the repo must be public on the free plan) |
| Firebase project (Google account) | Syncing the family's data between devices | Free (Spark plan) |
| Cloudflare account (optional) | The Worker: Calendar and Sonos sign-in, recipe import, family-wide AI, natural voice | Free plan |
| Google Cloud OAuth client (optional) | Google Calendar | Free |
| Sonos developer account (optional) | Sonos controls | Free |
| Anthropic API key (optional) | AI helpers | Pay per use, prepaid credit |
| Google Cloud Text-to-Speech key (optional) | Natural reading voice | Monthly free tier, needs billing turned on |

Without the optional pieces, the app still does recipes, the dinner plan, the grocery list, Cook Mode, the kitchen display, weather, consequences and kids' facts. The AI buttons, Sonos music buttons and oven controls stay hidden until they're set up.

Turn on two-step sign-in for your GitHub, Google, Cloudflare and Anthropic accounts. They can publish code or spend money.

---

## 1. Fork the repo

1. Sign in to GitHub and open https://github.com/alexrgould/gould-homepage.
2. Click Fork. Pick a repository name (this becomes `REPO` in your site's address) and keep "Copy the main branch only" checked.
3. You now have `https://github.com/YOURNAME/REPO`.

A fork keeps a link to Alex's repo, so later you can pull in his improvements (section 13). Its history holds Alex's public settings and an old Anova token that has since been revoked; nothing in it can reach your accounts.

If you'd rather start clean, with no link and no history: on Alex's repo click Code -> Download ZIP, create a new empty public repo, and upload the files. Make sure `.github/workflows/pages.yml` comes along; Finder and File Explorer hide folders whose names start with a dot (Cmd+Shift+. shows them on a Mac). Actions are already on in a new repo, so its first runs fail with "Get Pages site failed" until section 4, step 2. That's expected. Pulling in Alex's changes later then needs the computer route in section 13.

You can edit files right on github.com (open a file, click the pencil, then Commit changes), or clone the repo and work on your computer. Once section 4 is done, every commit to `main` republishes the site.

## 2. Make it yours

### 2a. config.js

Everything specific to one family or one site lives in `config.js`. Replace its contents with this. Fill in the values as you reach each section below, and leave a value as `''` (empty) until you set that piece up.

```js
// Everything that differs between copies of this app lives in this file.
// Nothing here is secret: secret keys live on the Cloudflare Worker.
window.APP_CONFIG = {
  // Shown in page titles and used in AI prompts ("the Smith family").
  // The family can also change it in Settings -> Family.
  familyName: 'Smith',

  // true: the setup screen offers "Start a new family". You need this to create your
  // first family. See section 5 for when to set it to false.
  allowNewFamilies: true,

  // Leave these two as they are for a single site.
  storagePrefix: '',
  familiesCollection: 'families',

  // Section 3 replaces this comment with your Firebase settings:
  // firebase: { apiKey: '...', authDomain: '...', projectId: '...', storageBucket: '...', messagingSenderId: '...', appId: '...' },

  // Section 8: your Google OAuth client ID ('' until then).
  googleClientId: '',

  // Section 9: your Sonos integration's Key ('' until then).
  sonosClientId: '',

  // Section 7: 'https://YOUR-WORKER', no slash at the end ('' until then).
  // connectWorkerUrl: Calendar and Sonos sign-in, recipe import. aiWorkerUrl: family-wide AI
  // and the natural voice; set it only in section 10, once the Worker has your AI key.
  connectWorkerUrl: '',
  aiWorkerUrl: '',

  // Anova oven: leave empty. This hides all oven controls.
  ovenWorkerUrl: '',

  // Optional: a starting parenting approach for the AI tips and advice. Each phone can
  // also write its own in Settings -> Parenting Philosophy (that card appears once AI is
  // set up on that phone). '' is fine.
  defaultPhilosophy: ''
};
```

Notes:
- Don't add an empty `firebase: {...}` block. With empty values, "Use This Code" does nothing. Until section 3, leave it commented out as above. The app then runs on one device only, with no syncing ("Local Only" in Settings).
- If you start a family before adding Firebase, then add Firebase, make one real change on that device (for example, add a staple). That uploads the family. Do it before anyone tries to join.
- Don't add `sonosRedirectUri`. It exists only for Alex's two-site setup.

### 2b. Turn off the friends copy

Alex's repo publishes two sites: his family's at `/` and a friends copy at `/friends/` that uses his Firebase and Worker. You only want one.

1. Open `.github/workflows/pages.yml`. In the "Assemble personal and friends sites" step, change `mkdir -p _site/friends` to `mkdir -p _site`, and delete the four lines that start with `cp`. Keep the indentation of the remaining lines exactly as it was. You can also change the comment lines at the top of the file, which still say it publishes two sites.
2. Leave `config.friends.js`, `manifest.friends.json`, `kitchen-manifest.friends.json` and the `docs/` files where they are. After step 1 nothing builds a friends site from them, and keeping them avoids conflicts each time you pull in Alex's changes (section 13). They get copied to your site as plain files, which is harmless; nothing in them is secret.

Everything in your repo is published on your site, not only the app. Don't commit pages you only need once (see section 6).

### 2c. App names on the home screen

Edit the names in:
- `manifest.json`: `"name"` and `"short_name"` (for example "Smith Family Homepage" and "Smith Home").
- `kitchen-manifest.json`: `"name"` and `"short_name"` (for example "Smith Kitchen").

Android uses these names when installing. iPhones and iPads suggest their own: your family name plus "Home" for the main app, and "Kitchen" for the kitchen page. You can change it in the Add to Home Screen sheet.

### 2d. Optional tidying

- `README.md` and `CLAUDE.md` start with "Gould Family Homepage", and both describe Alex's friends site. Edit those parts if you like. If you'll use an AI coding assistant, change `CLAUDE.md`, since assistants follow it. In `CLAUDE.md`:
  - Replace the paragraph that starts "One codebase, two sites" with: `One site for one family. config.js holds everything specific to it. .github/workflows/pages.yml publishes it on every push to main. config.friends.js and the *.friends.json manifests come from the upstream repo and are not used here; leave them in place so upstream merges stay clean.`
  - In the `config.js` bullet, delete everything from "`config.friends.js` is the friends site's version" to the end of that bullet.
  - In the `app.js` bullet, change "shared by both pages and both sites" to "shared by both pages".
  - Change "Add a key to both config files instead." to "Add a key to config.js instead."
  - Delete "Check changes with the friends config too." and "To try the friends site, serve a copy with `config.friends.js` copied over `config.js`."
  - Change "Merging to `main` deploys both sites." to "Merging to `main` deploys the site."
  - If you add script files of your own (section 13, "Your own changes"), list them under Files and say which app functions each one replaces.
- In `firestore.rules`, you can delete the `friendFamilies` block (section 3).

Commit your changes. Nothing is published yet.

## 3. Firebase (syncing between phones)

Firebase stores one shared copy of your family's data, so a change on one phone shows up on the others. In newer Firebase consoles, the menus below may sit under "Databases & Storage" and "Security" instead of "Build".

1. Go to https://console.firebase.google.com and click Create a project (any name, for example "smith-family-home"). Google Analytics isn't needed. Don't turn on billing for this project; it keeps it on the free Spark plan.
2. Firestore: Build -> Firestore Database -> Create database. If it asks for an edition, pick Standard. Keep the database ID as `(default)`. Pick a location near you (you can't change it later), then Production mode.
3. Anonymous sign-in: Build -> Authentication -> Get started -> Sign-in method -> Anonymous -> Enable -> Save. Every device signs in anonymously in the background; there are no passwords.
4. Rules: Firestore Database -> Rules. Replace everything with the contents of `firestore.rules` from your repo and click Publish. These rules let a signed-in device open a family only if it knows the family code, and stop anyone listing or deleting families.
5. Web config: Project settings (the gear) -> General -> Your apps -> the web icon `</>`. Register an app (any nickname; you don't need Firebase Hosting). From the `firebaseConfig` it shows, copy only the lines between the braces (`apiKey` through `appId`). In `config.js`, replace the commented-out `firebase` line with:

   ```js
   firebase: {
     apiKey: "...",
     authDomain: "...",
     projectId: "...",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "..."
   },
   ```

   with your values pasted in. Don't copy the `import` or `const` lines. You can leave out `measurementId`. Commit.

The Firebase web config is not secret. It's meant to be public, and your rules are what protect the data.

## 4. Publish with GitHub Pages

1. In your repo, open the Actions tab. Forks start with workflows turned off; click "I understand my workflows, go ahead and enable them".
2. Settings -> Pages -> Build and deployment -> Source: GitHub Actions. Ignore the suggested workflows it offers; your repo already has one.
3. Actions -> "Deploy sites" -> Run workflow (or just commit any change to `main`).
4. Wait for a green check (a minute or two), then open `https://YOURNAME.github.io/REPO/`. If you see a 404, wait a few minutes and reload.

From now on, every commit to `main` republishes the site.

## 5. First run

1. On your phone, open `https://YOURNAME.github.io/REPO/` in Safari (iPhone) or Chrome (Android).
2. Add it to the home screen before doing anything else. On iPhone: Share -> Add to Home Screen. On Android: Chrome's menu -> Add to Home screen (it may say Install app). Then open it from the new icon. On iPhone the home screen app keeps its own data, separate from Safari, so set it up from the icon.
3. Under Start a new family, type your family name and tap Use This Code. The app creates your family and shows the code. Settings -> Sync shows it any time.
4. Check Firebase is working: open Settings -> Backups. If it says "Backups need a one-time Firebase setup", Firebase is refusing the app. Redo section 3, steps 3 and 4, before anyone joins.
5. Your partner does steps 1 and 2 on their phone, then enters the code under Join existing family.
6. Kitchen iPad: open `https://YOURNAME.github.io/REPO/kitchen.html` in Safari, add it to the home screen and open it from there. The first time, it says the device isn't connected yet: tap Open the main app, join with your family code, then Settings -> Kitchen Display -> Open Kitchen Page. After that the Kitchen app opens straight to the display.

Once everyone has joined, set `allowNewFamilies: false` in `config.js` and commit. The setup screen then only offers Join. Do this even if you don't use AI: otherwise anyone who finds your address can start a family in your Firebase and use your Worker. It matters most with family-wide AI (section 10, option B), where they'd be using your key. It only hides a button, so keep the spend limit too.

You now have the full app with syncing. Settings -> Backups keeps 14 daily copies of your family's data; Restore replaces the data on every device.

## 6. Bring your family over from Alex's site

If your family already uses Alex's friends site, you can copy your recipes, plan, staples, kids, ratings and history across. Do this on a computer, because it uses the browser's developer console. It takes about ten minutes, once.

Don't build a web page that does the copy for you. Anything in your repo is published on your site, a page that writes to your Firebase stays usable by anyone who finds it, and running it again later would put the old copy back over everything you've changed since.

Opening the console: Chrome or Edge, Cmd+Option+J on a Mac or Ctrl+Shift+J on Windows. Firefox, Cmd+Option+K or Ctrl+Shift+K. Safari, turn on Settings -> Advanced -> Show features for web developers, then Develop -> Show JavaScript Console. The first time, Chrome, Edge and Firefox block pasting: type `allow pasting`, press Enter, then paste. When a line prints `undefined`, that's normal.

1. Copy the data out. Open `https://alexrgould.github.io/gould-homepage/friends/` on the computer and join with your current family code. Write that code down; you need it in step 4. Open the console, paste this line and press Enter:

   ```js
   copy(JSON.stringify(Object.fromEntries(SYNC_FIELDS.map(f => [f, data[f]]))))
   ```

   Your family's data is now on the clipboard. Paste it into a plain text file (in TextEdit, Format -> Make Plain Text first) and save it as a backup.

2. Put it into your site. Open `https://YOURNAME.github.io/REPO/` on the same computer. Start your new family (section 5, step 3), or join it if you already started it in section 5. Its code is new; use it from now on. Don't try to keep your old code: Alex's Firebase still holds the old copy under it, and the code is the only lock. This step replaces everything in the new family, on every device, the way Restore in Settings -> Backups does, so do it before you add anything there. Open the console again, paste this and press Enter:

   ```js
   (async () => { const s = prompt('Paste the copied family data'); if (!s) return; const b = JSON.parse(s); if (b.settings) delete b.settings.aiWorkerUrl; if (await replaceFamilyData(b)) location.reload(); else alert("Couldn't save. Fix section 3, then run this again with the data from your backup file."); })()
   ```

   Paste the data into the box that appears and click OK. The page saves and reloads with your recipes and plan. Your family name comes across from Alex's site too; change it in Settings -> Family if you like. If a box says "Couldn't save", Firebase refused the save: fix section 3, then run step 2 again, pasting from your backup file.

3. Move every device the same day. On each phone and the kitchen iPad: if you pasted an AI key on Alex's site, clear it in Settings -> Claude AI first. Then delete the old home screen icon for Alex's site, set up your site as in section 5, and join with your new code. A device left on Alex's site keeps editing the old copy, and those changes never reach your site. Each device's own settings (weather town, Calendar, Sonos, AI key, kitchen display options) start fresh on the new site.
4. Send Alex your old family code (the one from his site, not your new one) and tell him you've moved. He deletes the old copy and its backups from his Firebase. Until he does, anyone with the old code can still open the old copy on his site.

## 7. The Worker

The Worker is a small program that runs on Cloudflare's servers. It holds your secret keys and does what a browser can't do safely:

- Google Calendar sign-in: swaps Google's sign-in code for access, using your client secret.
- Sonos sign-in and controls.
- Recipe import from a web link, and recipe blog feeds: it fetches the page for the app, which browsers don't allow a page to do directly.
- Family-wide AI, so nobody has to paste a key on each device (optional).
- The natural reading voice on the kitchen display (optional).

It's in your repo at `workers/family-worker.js`. You need it for Calendar, Sonos, family-wide AI and the natural voice. Recipe import and blog feeds work without it, through free public services, but those come and go.

### Deploy it

1. Sign up at https://dash.cloudflare.com (the free plan is plenty). Cloudflare may ask you to choose a workers.dev subdomain for your account; any name works.
2. Open Workers & Pages (it may sit under Compute in the left menu) -> Create application -> Start with Hello World. Name it, for example `family-worker`, and click Deploy.
3. Click Edit code. Delete everything in the editor, paste the whole of `workers/family-worker.js`, and click Deploy.
4. Note its address, for example `https://family-worker.smith-family.workers.dev`. The part after `https://` is `YOUR-WORKER`.
5. Lock it to your site: Settings -> Variables and Secrets -> Add. Type: Text. Name: `ALLOWED_ORIGIN`. Value: `https://YOURNAME.github.io` (lowercase, no repo name, no slash at the end). Click Deploy (older screens say Save and deploy). The Worker refuses everything until this is set, so other websites can't use your keys.
6. In `config.js`, set `connectWorkerUrl` to `'https://YOUR-WORKER'` and commit. Leave `aiWorkerUrl` empty for now; section 10 sets it after the Worker has your AI key. If you set it first, the AI buttons appear and every request fails.

### Add secrets as you go

Each feature switches on when its secret is added. Add them in Settings -> Variables and Secrets -> Add, with Type: Secret.

| Secret | Feature | Where it comes from |
|---|---|---|
| `GOOGLE_CLIENT_SECRET` | Google Calendar | Section 8 |
| `GOOGLE_CLIENT_ID` | Optional: ties Calendar to your own OAuth client | The same value as `googleClientId` in `config.js` |
| `SONOS_CLIENT_ID` | Sonos | Section 9 (the integration's Key) |
| `SONOS_CLIENT_SECRET` | Sonos | Section 9 (the integration's Secret) |
| `ANTHROPIC_API_KEY` | Family-wide AI | Section 10 |
| `GOOGLE_TTS_API_KEY` | Natural reading voice | Section 11 |

### Check it

Open `https://YOUR-WORKER` in a browser. Before you add any secrets, you'll see something like:

```json
{"ok":true,"ai":false,"googleCalendar":false,"sonos":false,"naturalVoice":false,"recipeImport":true,"originLock":["https://yourname.github.io"]}
```

Each `false` turns `true` once that feature's secrets are added (`recipeImport` needs none). It never shows the secrets themselves. If `originLock` says `"off (set ALLOWED_ORIGIN)"`, go back to step 5; the value must start with `https://`.

## 8. Google Calendar

The app reads your calendars (read-only) to show the week on Home and today's events on the kitchen display. Each person signs in with their own Google account, on each device.

Use https://console.cloud.google.com and pick the project Firebase created (the project picker in the top bar).

1. Turn on the API: APIs & Services -> Library -> search "Google Calendar API" -> Enable.
2. Consent screen: open Google Auth Platform (search for it in the top bar, or APIs & Services -> OAuth consent screen). The first time, click Get started: enter an app name (for example "Smith Family Homepage") and your email, pick External, enter your email again as the contact, agree, and click Create. Then:
   - Data access: Add or remove scopes -> add `.../auth/calendar.readonly` -> Update -> Save.
   - Audience: while the publishing status says Testing, add every family member's Google account under Test users. Sign-ins then expire every 7 days. To stop that, click Publish app on the same page. Google then shows an "unverified app" warning at sign-in: click Advanced -> Go to (your app). That's normal for a private family app.
   - If Google later says your domain must be authorized, add `YOURNAME.github.io` under Branding -> Authorized domains.
3. Client: Google Auth Platform -> Clients -> Create client -> Web application.
   - Authorized JavaScript origins: `https://YOURNAME.github.io`
   - Authorized redirect URIs: `https://YOURNAME.github.io/REPO/` (with the slash at the end)
   - Click Create. Copy the Client ID and the Client secret right away, or download the JSON. Google may show the secret only this once; if you lose it, open the client and add a new secret.
4. Put the Client ID in `config.js` as `googleClientId` and commit.
5. Put the Client secret on the Worker as the secret `GOOGLE_CLIENT_SECRET`.
6. In the app: Settings -> Google Calendar -> Connect Calendar, and pick which calendars to show. Do this on each device. On the kitchen iPad, do it inside the Kitchen app: tap Full app, connect in Settings, then go back with Settings -> Kitchen Display -> Open Kitchen Page.

## 9. Sonos

Lets the app play your Sonos favorites, change volume, run music scenes and shuffle. Each person signs in with their own Sonos account.

1. Go to https://integration.sonos.com, create a developer account, and create a new control integration (any name; it shows on Sonos's sign-in page).
2. Under its client credentials, set the Redirect URI to `https://YOURNAME.github.io/REPO/` exactly. Sonos allows one per key.
3. Copy the Key and the Secret. If the page won't let you copy, use a computer: right-click the value -> Inspect, then in the console run `copy($0.value)` (or `copy($0.textContent)`). Don't retype them from a screenshot; 0 and O, 1 and l are easy to mix up.
4. Put the Key in `config.js` as `sonosClientId` and commit.
5. On the Worker, add the secrets `SONOS_CLIENT_ID` (the same Key) and `SONOS_CLIENT_SECRET` (the Secret).
6. In the app: Settings -> Sonos -> Connect Sonos, then set up the Good morning, Evening and Cooking scenes. Do it on each device that should control music, the kitchen iPad too (inside the Kitchen app, as in section 8).

## 10. AI (Claude)

Optional. Without it the AI buttons simply don't appear.

1. Get an account at https://console.anthropic.com (it may send you to platform.claude.com). It's billed separately from any claude.ai subscription. New accounts need prepaid credit before a key works: Settings -> Billing -> Buy credits. $5 to $10 lasts most families a long time.
2. Cap what it can cost. Create a workspace just for this (for example "Family homepage"), give it a monthly spend limit (for example $20), and create the API key inside that workspace. Leave automatic credit reload off, so the credit you bought is the most you can lose. The menu names may differ slightly.

Then pick one:

- Option A, a key on each device (no Worker needed): paste the key in Settings -> Claude AI on each phone or iPad that should have AI. It stays on that device. For AI-written kids' facts on the kitchen iPad, paste it inside the Kitchen app (tap Full app, then Settings -> Claude AI).
- Option B, family-wide through the Worker: add the key to the Worker as the secret `ANTHROPIC_API_KEY`, then set `aiWorkerUrl` in `config.js` to `'https://YOUR-WORKER'` and commit. Every device gets AI with nothing to paste, the key never touches a device, and the natural voice becomes available (section 11). Leave the Worker address field in Settings -> Claude AI empty. If you switch from A to B, clear the pasted key on each device; a device with its own key keeps using it. The Worker only passes on the kind of requests the app makes, with answers capped in length, but its address is public, so keep the spend limit and set `allowNewFamilies: false` (section 5).

Settings -> Claude AI also lets you pick a faster or more thoughtful model for each feature.

## 11. Natural reading voice

Optional, and only with option B above. The kitchen display can read the kids' fact in a natural Google voice instead of the iPad's built-in voice.

1. In Google Cloud, create a separate project for this (the project picker in the top bar -> New project) and turn on billing for it. Don't use your Firebase project: turning on billing there moves Firebase from the free Spark plan to the pay-as-you-go Blaze plan. Text-to-Speech has a monthly free tier, but it needs billing turned on.
2. APIs & Services -> Library -> "Cloud Text-to-Speech API" -> Enable.
3. APIs & Services -> Credentials -> Create credentials -> API key. Edit it: API restrictions -> Restrict key -> Cloud Text-to-Speech API. Save.
4. Slow it down: APIs & Services -> Enabled APIs & services -> Cloud Text-to-Speech API -> Quotas (it may say Quotas & System Limits). Lower the requests per minute to 1 or 2. Then add a budget alert under Billing -> Budgets & alerts, for example $5. Neither one stops spending: the quota limits how fast someone could spend, and the alert emails you so you can delete the key.
5. Add the key to the Worker as the secret `GOOGLE_TTS_API_KEY`.
6. On the kitchen iPad, open the Kitchen app and tap Full app. In Settings -> Kitchen Display, turn on "Use natural cloud voice (Google)" and pick a voice, then Open Kitchen Page. The setting is per device, so set it from inside the Kitchen app. The switch appears only once `aiWorkerUrl` is set.

## 12. Smaller extras

- Nutrition estimates: get a free key at https://fdc.nal.usda.gov/api-key-signup and paste it in Settings -> Nutrition Estimates (per device).
- Weather needs no key. Set a town in Settings -> Weather Location, or allow location access.
- Recipe-link import and recipe blogs go through your Worker when `connectWorkerUrl` is set, and fall back to free public services otherwise. The public ones sometimes go down; the app shows an error and carries on. Some sites block automated visitors; add those recipes by hand.
- The Anova oven controls stay hidden while `ovenWorkerUrl` is empty. The oven relay isn't included here.

## 13. Changing the code

### The files

| File | What's in it |
|---|---|
| `index.html` | The main app's markup |
| `kitchen.html` | The kitchen display page |
| `app.js` | All the app's logic, shared by both pages |
| `app.css` | All styles |
| `config.js` | Your family's and site's settings |
| `sw.js` | The service worker (offline copy and updates) |
| `manifest.json`, `kitchen-manifest.json` | Home screen app names and icons |
| `workers/family-worker.js` | The Cloudflare Worker (deployed separately, section 7) |
| `firestore.rules` | Firebase security rules (pasted into the console, section 3) |

`CLAUDE.md` lists the house rules in more detail. AI coding assistants read it too.

### Rules that matter

- Bump the version with every code change, whichever file you changed. In `sw.js`, raise the number in `CACHE_NAME = SITE + 'meal-planner-vN'` by one, and change `APP_VERSION = 'vN'` near the bottom of `app.js` to the same number, even if you didn't otherwise touch `app.js`. Without the `sw.js` change, phones can keep an old copy. Without the `app.js` change, Settings -> Sync shows the wrong version. Setup edits to `config.js` (sections 2 to 11) don't need a bump.
- If you add a new file the app needs, add it to `ASSETS` in `sw.js`.
- Keep family-specific values in `config.js`, not in `app.js` or the HTML.
- Secrets go on the Worker, never in the repo. The repo is public.
- After changing the Worker file, paste it into Cloudflare again (Edit code -> Deploy). Committing it doesn't deploy it. The same goes for `firestore.rules` and the Firebase console.
- If you change how the app calls Claude (a new model name, tools, a new kind of content), widen the check in the Worker's AI route too, or the Worker answers "This Worker only forwards the app's own requests".
- Ignore the app's own "Worker setup instructions" link in Settings -> Claude AI. It describes an older AI-only Worker. Use `workers/family-worker.js` (section 7).

### Your own changes

You can edit `app.js` and `app.css` directly, or keep your changes in a file of your own that loads after `app.js` and replaces or wraps the app's functions. A file of your own rarely conflicts when you pull in Alex's changes. But it can stop working without any error when Alex renames, removes or rewrites the functions or page parts it relies on. If you go that way:

- Load it in each page that needs it, right after `<script src="app.js"></script>` in `index.html` and/or `kitchen.html`.
- Add it to `ASSETS` in `sw.js`, or that page won't have it when opened offline after an update.
- Bump the version (above).
- Start the file with a comment that says what it changes and which app functions it replaces, so you can check them after each update.
- Before each update from Alex, look through what changed for anything your file touches (Sync fork -> Compare shows it). After the update, check it as described under "After syncing" at the end of "Getting Alex's improvements" below.

Drop a file of your own once Alex's version does the same job: delete the file and its `<script>` lines. This matters most for files that replace how the app syncs, plays sounds or lays out the kitchen display. Never keep an old sync replacement on top of a newer app. Each one decides what to save in its own way, and together they can lose edits that either one alone would keep.

### Try changes on your computer

```bash
node --check app.js          # catches syntax errors (needs Node.js)
python3 -m http.server 8000  # then open http://localhost:8000/ and /kitchen.html
```

Things to know when testing locally:
- It uses your real Firebase, so you're editing your real family's data.
- For Calendar from localhost, add `http://localhost:8000` to the Google client's JavaScript origins and `http://localhost:8000/` to its redirect URIs.
- For Worker features from localhost, set `ALLOWED_ORIGIN` to `https://YOURNAME.github.io,http://localhost:8000`.
- Sonos sign-in can't be tested from localhost, because Sonos allows only one redirect URI per key.

### Publishing and updates

Commit to `main`, wait for the green check under Actions, then close and reopen the app on each device. The first open fetches the new version; sometimes it takes a second open to show it.

### Getting Alex's improvements

On your repo's main page, click Sync fork -> Update branch. If GitHub reports conflicts, never click Discard commits: that throws away your own changes, including `config.js`. Click Open pull request instead, and keep your version of the files you changed on purpose (`config.js`, the manifests, `pages.yml`, your own `<script>` lines), copying in any new settings Alex added to his `config.js`.

After every update from Alex, set `CACHE_NAME` in `sw.js` and `APP_VERSION` in `app.js` to the same number, one above both yours and Alex's, even if neither line shows a conflict. If your last number happens to match Alex's new one, both lines merge without a conflict and phones keep the old copy.

If GitHub says the conflicts are too complex for the web editor, use your computer:

```bash
git remote add upstream https://github.com/alexrgould/gould-homepage.git   # once
git fetch upstream
git merge upstream/main        # add --allow-unrelated-histories the first time if you didn't fork
# fix any conflicts: keep your config.js, manifests, pages.yml and your <script> lines;
# set CACHE_NAME in sw.js and APP_VERSION in app.js to the same number, one above both
git commit
git push
```

After syncing:
- Check whether `workers/family-worker.js` or `firestore.rules` changed. If they did, paste them into Cloudflare or Firebase again.
- If you have files of your own (above), check them against what changed, and drop any that Alex's version now covers. Then open the main app and the kitchen page, in landscape and portrait, and look for anything missing or squeezed.

## 14. Troubleshooting

| What you see | Likely cause and fix |
|---|---|
| A 404 on the first visit | Pages takes a few minutes the first time. Wait and reload. |
| Actions fails with "Get Pages site failed" | Pages isn't set to GitHub Actions yet (section 4, step 2). |
| Deploy fails at "Assemble" with "cannot stat" | The workflow copies a file that isn't there. Recheck the edit in section 2b. |
| "Couldn't load the app" | `config.js` didn't load or has a typo. Check it with `node --check config.js`, or look for a missing comma or quote (often from pasting Firebase's `import` or `const` lines). The page retries by itself. |
| "Use This Code" does nothing | `config.js` has an empty `firebase` block. Comment it out or fill it in (sections 2a and 3). |
| "Couldn't save to the family database" | Anonymous sign-in isn't enabled, or the rules weren't published (section 3). |
| "Couldn't check that code. Check your connection and try again." | Offline, or Firebase is refusing the app: Anonymous sign-in off, rules not published, or `familiesCollection` in `config.js` doesn't match the rules (both should be `families`). |
| "No family found with that code" | Wrong code, or a code from another site. Codes from Alex's site don't exist in your Firebase; start your own family and move your data (section 6). |
| No "Start a new family" option | `allowNewFamilies` is `false` in `config.js`. |
| Google shows "Missing required parameter: client_id" | `googleClientId` is empty in `config.js` (section 8). |
| Google shows "Access blocked" or "Error 403: access_denied" | That account isn't a Test user while the consent screen is in Testing (section 8, step 2). |
| Google shows "Error 400: redirect_uri_mismatch", or the app says "Google rejected the redirect URI" | The redirect URI must be exactly `https://YOURNAME.github.io/REPO/`, with the slash and the same capital letters as your address bar. |
| "Add GOOGLE_CLIENT_SECRET to your Cloudflare Worker" | Add that secret (section 8, step 5). |
| "Calendar connect error" | `connectWorkerUrl` in `config.js` is empty or wrong (section 7, step 6). |
| Calendar stops working after a week | The consent screen is still in Testing (section 8, step 2: Publish app). Then tap Disconnect Calendar, then Connect Calendar. |
| "Sonos connect failed" | The Key in `config.js` and `SONOS_CLIENT_ID` on the Worker differ, or the Secret is wrong. A Redirect URI that doesn't match gives an error on Sonos's own sign-in page instead. |
| "Add your Sonos Client ID first" | `sonosClientId` is empty in `config.js`. |
| "Sonos session expired" | Settings -> Sonos -> Connect Sonos again. |
| "ALLOWED_ORIGIN is not set on the Worker" | Add it (section 7, step 5). The Worker refuses everything until it's set. |
| "Origin not allowed" | `ALLOWED_ORIGIN` doesn't match the address the app is opened from. Use `https://YOURNAME.github.io`; add `http://localhost:8000` after a comma for local testing. |
| AI: "Invalid or missing API key" | Option A: check the key pasted in Settings -> Claude AI. Option B: add `ANTHROPIC_API_KEY` to the Worker. |
| AI: "credit balance is too low" | Buy credit in the Anthropic Console (section 10, step 1). |
| AI: "This Worker only forwards the app's own requests" | You changed how the app calls Claude. Widen the check in the Worker and paste it into Cloudflare again (section 13). |
| Recipe import: "No structured recipe data found" | The page has no standard recipe data, or the site blocked the request. Add it by hand, or try the recipe's printable page. |
| Changes don't show up | Close and reopen the app twice. Check Settings -> Sync for the version, and that you bumped it (section 13). |
| Settings -> Sync shows an older version than the number in `sw.js` | `APP_VERSION` in `app.js` wasn't bumped to match (section 13). Set both to the same number. |
| After pulling in Alex's changes, part of the main app or the kitchen display is missing, squeezed or out of date, with no error | A file of your own still changes something Alex's new version now does differently. Take its `<script>` line out of `index.html` or `kitchen.html` and check again (section 13, "Your own changes"). |
| The kitchen iPad shows "This device isn't connected" | It's a separate home screen app with its own storage. Tap Open the main app and join (section 5, step 6). |

To check the Worker, open its address in a browser (section 7, "Check it").

## 15. Costs, limits and security

Costs for one family are normally zero apart from AI:
- GitHub Pages: free for public repos.
- Firebase Spark plan: free, and it never bills you. Its daily limits are far above what one family uses; if they were ever hit, it would stop until the next day rather than charge you. The whole family is stored as a single Firestore document, which has a 1 MiB size limit; that's thousands of recipes.
- Cloudflare Workers free plan: up to 100,000 requests a day. Past that, requests fail until the next day; it never bills you.
- Anthropic: pay per use from prepaid credit. With the default models most requests cost a few cents or less. Choosing Opus, or sending a fridge photo, can cost up to about 20 cents a request.
- Google Text-to-Speech: a monthly free tier, then pay per character.

Security, in plain terms:
- Your family code works like a password. Anyone with it can open and change your family's data, so share it only with your household. A code can't be changed; if one leaks, start a new family and move your data (section 6).
- Nothing in the repo is secret. The secret keys live only on the Worker.
- `ALLOWED_ORIGIN` stops other websites from using your Worker. It doesn't stop someone who writes their own script. That's why the AI key gets a spend limit, which does stop spending, and the voice key a quota and a budget alert, which only slow spending down and warn you.
- Every GitHub Pages site under your account shares one origin, `https://YOURNAME.github.io`, and its browser storage: family code, sign-ins and any pasted AI key. Only publish pages you trust under the same account.
- Google and Sonos sign-ins are per person and per device. The Worker passes them through without storing them.

If a phone or iPad is lost:
- Remove the app's Google access at https://myaccount.google.com/permissions.
- Sonos: connecting again from another device may not sign out the lost one. Remove the app's access in your Sonos account settings if you can.
- If the device had an AI key pasted in, delete that key in the Anthropic Console.
- The device still holds your family code. If that worries you, start a new family and move your data (section 6).

If a secret key leaks:
- Anthropic: delete the key in the Console, create a new one, and replace the Worker secret.
- Text-to-Speech: delete or regenerate the key in Google Cloud and replace the Worker secret.
- Google client secret: add a new secret to the OAuth client, put it on the Worker, then disable the old one.
- Sonos: create a new Secret in the Sonos portal and replace `SONOS_CLIENT_SECRET` on the Worker.
