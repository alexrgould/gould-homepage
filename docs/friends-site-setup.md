# Friends site: one-time setup

The repo publishes two sites from the same code:

- Personal site: https://alexrgould.github.io/gould-homepage/ (your family only, settings in `config.js`)
- Friends site: https://alexrgould.github.io/gould-homepage/friends/ (any friend can start a family, settings in `config.friends.js`)

Every change merged to `main` updates both. Nothing to sync.

## Steps (once)

1. GitHub: repo Settings → Pages → Build and deployment → Source: **GitHub Actions**. From then on, `.github/workflows/pages.yml` publishes both sites on every merge. Check the Actions tab for a green "Deploy sites" run, then open both links.
2. Google Cloud (Calendar sign-in): APIs & Services → Credentials → your OAuth client → Authorized redirect URIs → add `https://alexrgould.github.io/gould-homepage/friends/`. The JavaScript origin is the same as yours, so nothing else changes.
3. Google Cloud consent screen: if the publishing status is "Testing", either add each friend's Google account under Test users, or click "Publish app" so sign-ins don't expire every 7 days.
4. Sonos: nothing to change. Sonos allows one return address per key, so the friends site signs in through your registered address and your site passes it on.
5. Firebase console → Firestore Database → Rules. Friends' families are stored in their own collection, `friendFamilies`, so your family list never mixes with theirs. Find the block that starts `match /families/{...}` (including any `backups` rule inside it), copy the whole block, paste it below, change `families` to `friendFamilies` in the copy, and click Publish. If your rules already allow every collection, skip this step.

Nothing to change in Cloudflare: the friends site has the same web address origin as yours.

## How the two sites stay apart

- Friends' families live in `friendFamilies`, yours in `families`. A friend's family code can't open your site, and yours can't open theirs.
- Your site only lets people join a code that already exists in `families`, and has no "Start a new family" button.
- Each site keeps its own saved data in the browser, so opening the friends link on your phone or computer won't touch your own family there. You can try the friends site yourself without logging out of yours.

## What a friend's family gets

- Their own family, with their own family name, recipes, plan, grocery list and kids.
- Google Calendar and Sonos, signing in with their own accounts. Sign-in runs through your setup at no cost to you; they only see their own calendars and speakers.
- No AI until they add their own Anthropic key in Settings → Claude AI. The key stays on the device where they paste it and is billed to their account. Without it, the AI buttons don't appear.
- No oven controls.

## What to send them

- The link: https://alexrgould.github.io/gould-homepage/friends/
- For a kitchen iPad: https://alexrgould.github.io/gould-homepage/friends/kitchen.html (join the family first, then Share → Add to Home Screen)

## Good to know

- Their family data lives in your Firebase project, so you could see it.
- Calendar and Sonos sign-in for their family go through your sign-in Worker, the same one that handles your AI. A friend who knew how could call that Worker directly and use your AI key. Locking the Worker down needs its code.
- When a friend moves to their own copy (`docs/self-hosting.md`, section 6), ask for their old family code and delete their family once every device has moved (a phone or iPad still open on your site would write it back with its next change): Firebase console → Firestore Database → `friendFamilies` → that code → Delete document. Then check that no `backups` remain under that code, and delete them if they do. From a computer with the Firebase CLI, `firebase firestore:delete "friendFamilies/OLDCODE" --recursive --project family-home-page` removes the family and its backups in one go. Apps can't delete a family (the rules forbid it), so only you can.
