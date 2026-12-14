# Run your own copy of the Family Homepage

This guide sets up your own copy of the app, under your own accounts, that you can change however you like. Nothing in it depends on Alex's accounts once you're done.

The app is plain files (HTML, CSS, JavaScript) with no build step. GitHub hosts the files, Firebase syncs your family's data between phones, and a small Cloudflare Worker handles the few things a browser can't do alone (Google Calendar and Sonos sign-in, and optionally AI and the natural reading voice).

Plan on about an hour for the core app (sections 1 to 5). Calendar, Sonos and AI are optional and take 10 to 20 minutes each.

Throughout, replace:
- `YOURNAME` with your GitHub username
- `REPO` with your repository's name (for example `family-homepage`)
- `YOUR-WORKER` with your Worker's address (for example `family-worker.yourname.workers.dev`)

Your site's address will be `https://YOURNAME.github.io/REPO/`. Several steps need it exactly, including the slash at the end.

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
| Cloudflare account | The Worker: Calendar and Sonos sign-in, family-wide AI, natural voice | Free plan |
| Google Cloud OAuth client | Google Calendar | Free |
| Sonos developer account | Sonos controls | Free |
| Anthropic API key | AI helpers (optional) | Pay per use |
| Google Cloud Text-to-Speech key | Natural reading voice (optional) | Monthly free tier, needs billing turned on |

Without the optional pieces, the app still does recipes, the dinner plan, the grocery list, Cook Mode, the kitchen display, weather, consequences and kids' facts. The AI buttons, Sonos music buttons and oven controls stay hidden until they're set up.

---

## 1. Fork the repo

1. Sign in to GitHub and open https://github.com/alexrgould/gould-homepage.
2. Click Fork. Pick a repository name (this becomes `REPO` in your site's address) and keep "Copy the main branch only" checked.
3. You now have `https://github.com/YOURNAME/REPO`.

A fork keeps a link to Alex's repo, so later you can pull in his improvements with GitHub's "Sync fork" button (see section 13). If you'd rather start clean, with no link and no history, create a new empty repo and upload the files instead. Either way works; the history only contains Alex's non-secret settings.

You can edit files right on github.com (open a file, click the pencil, then Commit changes), or clone the repo and work on your computer. Each commit to `main` publishes the site once section 4 is done.

## 2. Make it yours

### 2a. config.js

Everything specific to one family or one site lives in `config.js`. Replace its contents with this, and fill in the values as you reach each section below. Leave a value as `''` (empty) until you set that piece up.

```js
// Everything that differs between copies of this app lives in this file.
// Nothing here is secret: secret keys live on the Cloudflare Worker.
window.APP_CONFIG = {
  // Shown in page titles and used in AI prompts ("the Smith family").
  // The family can also change it in Settings -> Family.
  familyName: 'Smith',

  // true: the setup screen offers "Start a new family". You need this to create your
  // first family. Set it to false afterwards if you want a join-only site.
  allowNewFamilies: true,

  // Leave these two as they are for a single site.
  storagePrefix: '',
  familiesCollection: 'families',

  // Section 3: paste your Firebase web app config here.
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: ''
  },

  // Section 8: your Google OAuth client ID ('' until then).
  googleClientId: '',

  // Section 9: your Sonos integration's Key ('' until then).
  sonosClientId: '',

  // Section 7: your Worker's address, e.g. 'https://family-worker.yourname.workers.dev'.
  // connectWorkerUrl: Calendar and Sonos sign-in. aiWorkerUrl: family-wide AI and the natural voice.
  // Use the full https:// address with no slash at the end. Leave aiWorkerUrl '' to use
  // per-device AI keys instead (section 10).
  connectWorkerUrl: '',
  aiWorkerUrl: '',

  // Anova oven: leave empty. This hides all oven controls.
  ovenWorkerUrl: '',

  // Optional: a starting parenting approach for the AI tips and advice. Each phone can
  // also write its own in Settings -> Parenting Philosophy. '' is fine.
  defaultPhilosophy: ''
};
```

Notes:
- Don't add `sonosRedirectUri`. It exists only for Alex's two-site setup.
- To try the app before Firebase is ready, remove the whole `firebase: {...}` block. The app then runs on one device only, with no syncing ("Local Only" in Settings). Put it back before you invite anyone.

### 2b. Remove the friends copy

Alex's repo publishes two sites: his family's at `/` and a friends copy at `/friends/` that uses his Firebase and Worker. You only want one.

1. Open `.github/workflows/pages.yml` and replace the "Assemble personal and friends sites" step with:

   ```yaml
         - name: Assemble the site
           run: |
             mkdir -p _site
             tar --exclude=./.git --exclude=./.github --exclude=./_site -cf - . | tar -xf - -C _site
   ```

   Keep the indentation the same as the surrounding steps.
2. Delete these files: `config.friends.js`, `manifest.friends.json`, `kitchen-manifest.friends.json`, `docs/friends-site-setup.md` and `docs/overview-site.md`. Do step 1 first, or the deploy will fail looking for them.
3. Optional: delete the `camera/` folder. It's an unrelated page that nothing links to.

### 2c. App names on the home screen

Edit the names in:
- `manifest.json`: `"name"` and `"short_name"` (for example "Smith Family Homepage" and "Smith Home").
- `kitchen-manifest.json`: `"name"` and `"short_name"` (for example "Smith Kitchen").

These are the names Android shows when installing. iPhones use the page title, which the app sets from your family name.

### 2d. Optional tidying

- `README.md` and `CLAUDE.md` start with "Gould Family Homepage". Rename them if you like.
- In `firestore.rules`, you can delete the `friendFamilies` block (section 3).

Commit your changes. Nothing is published yet.

## 3. Firebase (syncing between phones)

Firebase stores one shared copy of your family's data, so a change on one phone shows up on the others.

1. Go to https://console.firebase.google.com and click Create a project (any name, for example "smith-family-home"). Google Analytics isn't needed.
2. Firestore: Build -> Firestore Database -> Create database. Pick a location near you and Production mode.
3. Anonymous sign-in: Build -> Authentication -> Get started -> Sign-in method -> Anonymous -> Enable -> Save. Every device signs in anonymously in the background; there are no passwords.
4. Rules: Firestore Database -> Rules. Replace everything with the contents of `firestore.rules` from your repo and click Publish. These rules let a signed-in device open a family only if it knows the family code, and stop anyone listing or deleting families.
5. Web config: Project settings (the gear) -> General -> Your apps -> the web icon `</>`. Register an app (any nickname; you don't need Firebase Hosting). Copy the values from the `firebaseConfig` it shows into the `firebase: {...}` block in `config.js`, and commit.

The Firebase web config is not secret. It's meant to be public, and your rules are what protect the data.

## 4. Publish with GitHub Pages

1. In your repo, open the Actions tab. Forks start with workflows turned off; click "I understand my workflows, go ahead and enable them".
2. Settings -> Pages -> Build and deployment -> Source: GitHub Actions.
3. Actions -> "Deploy sites" -> Run workflow (or just commit any change to `main`).
4. Wait for a green check (about a minute), then open `https://YOURNAME.github.io/REPO/`.

From now on, every commit to `main` republishes the site.

## 5. First run

1. On your phone, open `https://YOURNAME.github.io/REPO/` in Safari (iPhone) or Chrome (Android).
2. Add it to the home screen before doing anything else. On iPhone: Share -> Add to Home Screen. On Android: Chrome's menu -> Add to Home screen. Then open it from the new icon. On iPhone the home screen app keeps its own data, separate from Safari, so set it up from the icon.
3. Under Start a new family, type your family name and tap Use This Code. The app creates your family in Firebase and shows the code. Settings -> Sync shows it any time.
4. Your partner does steps 1 and 2 on their phone, then enters the code under Join existing family.
5. Kitchen iPad: open `https://YOURNAME.github.io/REPO/kitchen.html` in Safari, add it to the home screen and open it from there. The first time, it says the device isn't connected yet: tap Open the main app, join with your family code, then Settings -> Kitchen Display -> Open Kitchen Page. After that the Kitchen app opens straight to the display.

Optional: once everyone has joined, set `allowNewFamilies: false` in `config.js` so the site only accepts your family's code. (It's harmless to leave it on; a stranger could only create a separate empty family in your Firebase.)

You now have the full app with syncing. AI works on any device where someone pastes an Anthropic key (section 10, option A).

## 6. Bring your family over from Alex's site

If your family already uses Alex's friends site, you can copy your recipes, plan, staples, kids, ratings and history across. Do this on a computer (Chrome, Edge, Firefox or Safari), because it uses the browser's developer console.

1. Copy the data out. Open `https://alexrgould.github.io/gould-homepage/friends/` on the computer and join with your current family code. Open the developer console (Chrome/Edge: View -> Developer -> JavaScript Console; Safari: turn on Settings -> Advanced -> Show features for web developers, then Develop -> Show JavaScript Console). Paste this line and press Enter:

   ```js
   copy(JSON.stringify(Object.fromEntries(SYNC_FIELDS.map(f => [f, data[f]]))))
   ```

   Your family's data is now on the clipboard. Paste it into a text file and save it as a backup.

2. Put it into your site. Open `https://YOURNAME.github.io/REPO/` on the same computer, start your new family (section 5, step 3) or join it, open the console again, paste this and press Enter:

   ```js
   (() => { const b = JSON.parse(prompt('Paste the copied family data')); SYNC_FIELDS.forEach(f => { if (b[f] !== undefined) data[f] = b[f]; }); if (data.settings) delete data.settings.aiWorkerUrl; persist(); setTimeout(() => location.reload(), 3000); })()
   ```

   Paste the data into the box that appears and click OK. The page saves and reloads with your recipes and plan.

3. On each phone and the kitchen iPad, set up the new site as in section 5 and join your new family code. Each device's own settings (weather town, Calendar, Sonos, AI key, kitchen display options) start fresh on the new site.
4. Tell Alex when you've moved, so he can delete your old family from his Firebase.

## 7. The Worker

The Worker is a small program that runs on Cloudflare's servers. It holds your secret keys and does the parts a browser can't do safely:

- Google Calendar sign-in: swaps Google's sign-in code for access, using your client secret.
- Sonos sign-in and controls.
- Recipe import from a web link, and recipe blog feeds: it fetches the page for the app, which browsers don't allow a page to do directly.
- Family-wide AI, so nobody has to paste a key on each device (optional).
- The natural reading voice on the kitchen display (optional).

It's in your repo at `workers/family-worker.js`. You need it for Calendar, Sonos, family-wide AI and the natural voice. Recipe import and blog feeds work without it, through free public services, but those come and go.

### Deploy it

1. Sign up at https://dash.cloudflare.com (the free plan is plenty).
2. Workers & Pages -> Create -> Create Worker (the "Hello World" starter). Name it, for example `family-worker`, and click Deploy.
3. Click Edit code. Delete everything in the editor, paste the whole of `workers/family-worker.js`, and click Deploy.
4. Note its address, for example `https://family-worker.yourname.workers.dev`. That's `YOUR-WORKER`.
5. Lock it to your site: Settings -> Variables and Secrets -> Add. Type: Text. Name: `ALLOWED_ORIGIN`. Value: `https://YOURNAME.github.io` (no repo name). Save and deploy. The Worker refuses everything until this is set, so other websites can't use your keys.

   Every GitHub Pages site under your account shares this address, and the browser storage that goes with it (sign-ins, family code, any pasted AI key). Don't publish pages you don't trust under the same account.
6. In `config.js`, set `connectWorkerUrl` to `https://YOUR-WORKER`, and `aiWorkerUrl` too if you want family-wide AI (section 10). Commit.

### Add secrets as you go

Each feature switches on when its secret is added. Add them in Settings -> Variables and Secrets -> Add, with Type: Secret.

| Secret | Feature | Where it comes from |
|---|---|---|
| `GOOGLE_CLIENT_SECRET` | Google Calendar | Section 8 |
| `SONOS_CLIENT_ID` | Sonos | Section 9 (the integration's Key) |
| `SONOS_CLIENT_SECRET` | Sonos | Section 9 (the integration's Secret) |
| `ANTHROPIC_API_KEY` | Family-wide AI | Section 10 |
| `GOOGLE_TTS_API_KEY` | Natural reading voice | Section 11 |

### Check it

Open `https://YOUR-WORKER` in a browser. You'll see something like:

```json
{"ok":true,"ai":false,"googleCalendar":true,"sonos":true,"naturalVoice":false,"recipeImport":true,"originLock":["https://yourname.github.io"]}
```

Each `true` means that feature's secrets are in place. It never shows the secrets themselves. If `originLock` says it's not set, go back to step 5.

## 8. Google Calendar

The app reads your calendars (read-only) to show the week on Home and today's events on the kitchen display. Each person signs in with their own Google account, on each device.

Use https://console.cloud.google.com and pick the same project Firebase created (top bar project picker), or any other project.

1. Turn on the API: APIs & Services -> Library -> search "Google Calendar API" -> Enable.
2. Consent screen: Google Auth Platform (or APIs & Services -> OAuth consent screen).
   - Branding: an app name (for example "Smith Family Homepage") and your email.
   - Audience: External.
   - Data access: Add or remove scopes -> add `.../auth/calendar.readonly`.
   - Publishing: while it says Testing, add every family member's Google account under Test users, and sign-ins expire every 7 days. Click Publish app to avoid the 7-day expiry. Google then shows an "unverified app" warning at sign-in; click Advanced -> Go to (your app). That's normal for a private family app.
3. Client: Google Auth Platform -> Clients (or APIs & Services -> Credentials) -> Create client -> Web application.
   - Authorized JavaScript origins: `https://YOURNAME.github.io`
   - Authorized redirect URIs: `https://YOURNAME.github.io/REPO/` (with the slash at the end)
   - Create, then copy the Client ID and the Client secret.
4. Put the Client ID in `config.js` as `googleClientId` and commit.
5. Put the Client secret on the Worker as the secret `GOOGLE_CLIENT_SECRET`.
6. In the app: Settings -> Google Calendar -> Connect, and pick which calendars to show. Do this on each device, including the kitchen iPad: in the Kitchen app, tap Full app, connect in Settings, then go back with Settings -> Kitchen Display -> Open Kitchen Page.

## 9. Sonos

Lets the app play your Sonos favorites, change volume, run music scenes and shuffle. Each person signs in with their own Sonos account.

1. Go to https://integration.sonos.com, create a developer account, and create a new control integration (any name; this name shows on Sonos's sign-in page).
2. Under its client credentials, set the Redirect URI to `https://YOURNAME.github.io/REPO/` exactly. Sonos allows one per key.
3. Copy the Key and the Secret. (If the page won't let you copy, right-click the value -> Inspect, then in the console run `copy($0.value)` or `copy($0.textContent)`.)
4. Put the Key in `config.js` as `sonosClientId` and commit.
5. On the Worker, add the secrets `SONOS_CLIENT_ID` (the same Key) and `SONOS_CLIENT_SECRET` (the Secret).
6. In the app: Settings -> Sonos -> Connect Sonos, then set up the Good morning, Evening and Cooking scenes. Do it on each device that should control music (the kitchen iPad too, the same way as Calendar in section 8).

## 10. AI (Claude)

Optional. Without it the AI buttons simply don't appear. Get an API key at https://console.anthropic.com. It's billed to your Anthropic account, separately from any claude.ai subscription.

Cap what it can cost: in the Console, create a workspace just for this (for example "Family homepage"), give it a monthly spend limit (for example $20), and create the API key inside that workspace. Leave automatic credit reload off. The menu names may differ slightly from these.

Pick one:

- Option A, a key on each device (no Worker needed): paste the key in Settings -> Claude AI on each phone or iPad that should have AI. It stays on that device. The kitchen iPad needs it too if you want AI-written kids' facts there.
- Option B, family-wide through the Worker: add the key to the Worker as the secret `ANTHROPIC_API_KEY`, and set `aiWorkerUrl` in `config.js` to `https://YOUR-WORKER` (the full address, no slash at the end). Every device in your family gets AI with nothing to paste, the key never touches a device, and the natural voice becomes available (section 11). The Worker only passes on the kind of requests the app makes, with answers capped in length, but its address is public, so keep the spend limit.

Settings -> Claude AI also lets you pick a faster or more thoughtful model for each feature.

## 11. Natural reading voice

Optional, and only with option B above. The kitchen display can read the kids' fact in a natural Google voice instead of the iPad's built-in voice.

1. In Google Cloud (any project), turn on billing for the project (Text-to-Speech has a monthly free tier, but needs billing turned on).
2. APIs & Services -> Library -> "Cloud Text-to-Speech API" -> Enable.
3. APIs & Services -> Credentials -> Create credentials -> API key. Edit it: API restrictions -> Restrict key -> Cloud Text-to-Speech API. Save.
4. Cap it: APIs & Services -> Cloud Text-to-Speech API -> Quotas, and lower the requests per minute to about 5. A budget alert under Billing is worth adding too, but it only warns; the quota is what stops spending.
5. Add the key to the Worker as the secret `GOOGLE_TTS_API_KEY`.
6. On the kitchen iPad: Settings -> Kitchen Display -> turn on "Use natural cloud voice (Google)" and pick a voice.

## 12. Smaller extras

- Nutrition estimates: get a free key at https://fdc.nal.usda.gov/api-key-signup and paste it in Settings -> Nutrition Estimates (per device).
- Weather needs no key. Set a town in Settings -> Weather Location, or allow location access.
- Recipe-link import and recipe blogs go through your Worker's `/fetch` route when `connectWorkerUrl` is set, and fall back to free public services otherwise. The public ones sometimes go down; the app shows an error and carries on. Some sites block automated visitors; add those recipes by hand.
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

`CLAUDE.md` lists the house rules in more detail. It's written for AI coding assistants, but it's a good read for people too.

### Rules that matter

- Bump the version with every change to the app's files. In `sw.js`, raise the number in `CACHE_NAME = SITE + 'meal-planner-vN'` by one, and change `APP_VERSION = 'vN'` near the bottom of `app.js` to match. Without this, phones keep running the old copy. Settings -> Sync shows which version a device has.
- If you add a new file the app needs, add it to `ASSETS` in `sw.js`.
- Keep family-specific values in `config.js`, not in `app.js` or the HTML.
- Secrets go on the Worker, never in the repo. The repo is public.
- After changing the Worker file, paste it into Cloudflare again (Edit code -> Deploy). Committing it doesn't deploy it.

### Try changes on your computer

```bash
node --check app.js          # catches syntax errors (needs Node.js)
python3 -m http.server 8000  # then open http://localhost:8000/ and /kitchen.html
```

Things to know when testing locally:
- It uses your real Firebase, so you're editing your real family's data.
- For Calendar from localhost, add `http://localhost:8000` to the Google client's JavaScript origins and `http://localhost:8000/` to its redirect URIs.
- For Worker features from localhost, set `ALLOWED_ORIGIN` to `https://YOURNAME.github.io,http://localhost:8000`.

### Publishing and updates

Commit to `main`, wait for the green check under Actions, then close and reopen the app on each device. The first open fetches the new version; sometimes it takes a second open to show it.

### Getting Alex's improvements

On your repo's main page, click Sync fork -> Update branch. If GitHub reports conflicts, they'll almost always be in files you changed on purpose (`config.js`, the manifests, `pages.yml`). Keep your version of those. If you're working on your computer: `git fetch upstream && git merge upstream/main`, after adding Alex's repo once with `git remote add upstream https://github.com/alexrgould/gould-homepage.git`.

## 14. Troubleshooting

| What you see | Likely cause and fix |
|---|---|
| "Couldn't load the app" | `config.js` didn't load or has a typo. Check it with `node --check config.js`, or look for a missing comma or quote. Then reload. |
| "Couldn't save to the family database" | Anonymous sign-in isn't enabled, or the rules weren't published (section 3). |
| "No family found with that code" | Wrong code, or `familiesCollection` in `config.js` doesn't match the rules (both should be `families`). |
| No "Start a new family" option | `allowNewFamilies` is `false` in `config.js`. |
| Deploy fails at "Assemble" | The workflow still copies the friends files you deleted (section 2b). |
| Calendar: "Add GOOGLE_CLIENT_SECRET to your Cloudflare Worker" | Add that secret (section 8, step 5). |
| Calendar: "Google rejected the redirect URI" | The redirect URI must be exactly `https://YOURNAME.github.io/REPO/`, with the slash. |
| Calendar stops working after a week | The consent screen is still in Testing (section 8, step 2: Publish app). Then Disconnect and Connect again. |
| "Calendar connect error" | `connectWorkerUrl` is empty or wrong, or `ALLOWED_ORIGIN` doesn't match your site. |
| "Sonos connect failed" | The Key in `config.js` and `SONOS_CLIENT_ID` on the Worker differ, the Secret is wrong, or the Redirect URI isn't exactly your site address. |
| "Add your Sonos Client ID first" | `sonosClientId` is empty in `config.js`. |
| "Sonos session expired" | Settings -> Sonos -> Connect Sonos again. |
| AI: "Invalid or missing API key" | Option A: check the key pasted in Settings -> Claude AI. Option B: add `ANTHROPIC_API_KEY` to the Worker. |
| "ALLOWED_ORIGIN is not set on the Worker" | Add it (section 7, step 5). The Worker refuses everything until it's set. |
| "Origin not allowed" | `ALLOWED_ORIGIN` doesn't match the address the app is opened from. Use `https://YOURNAME.github.io`; add `http://localhost:8000` after a comma for local testing. |
| AI: "This Worker only forwards the app's own requests" | You changed how the app calls Claude (a new model name, tools, or a new kind of content). Allow it in `workers/family-worker.js` and paste the Worker into Cloudflare again. |
| Recipe import: "No structured recipe data found" | The page has no standard recipe data, or the site blocked the request. Add it by hand, or try the recipe's printable page. |
| Changes don't show up | Close and reopen the app twice. Check Settings -> Sync for the version, and that you bumped it (section 13). |
| The kitchen iPad shows "This device isn't connected" | It's a separate home screen app with its own storage. Tap Open the main app and join (section 5, step 5). |

To check the Worker, open its address in a browser (section 7, "Check it").

## 15. Costs, limits and security

Costs for one family are normally zero apart from AI:
- GitHub Pages: free for public repos.
- Firebase Spark plan: free. Its daily limits are far above what one family uses. The whole family is stored as a single Firestore document, which has a 1 MiB size limit; that's thousands of recipes.
- Cloudflare Workers free plan: up to 100,000 requests a day.
- Anthropic: pay per use. Most features use a few cents or less per request; set a spend limit.
- Google Text-to-Speech: a monthly free tier, then pay per character.

Security, in plain terms:
- Your family code works like a password. Anyone with it can open and change your family's data, so share it only with your household.
- Nothing in the repo is secret. The secret keys live only on the Worker.
- `ALLOWED_ORIGIN` stops other websites from using your Worker. It doesn't stop someone determined who writes their own script, which is why the AI key gets its own spend limit and the voice key a quota.
- Google and Sonos sign-ins are per person and per device. The Worker passes them through without storing them.
- If a phone or iPad is lost: remove the app's access at https://myaccount.google.com/permissions, connect Sonos again from another device (or remove the integration in the Sonos app), and if that device had an AI key pasted in, delete that key in the Anthropic Console.
