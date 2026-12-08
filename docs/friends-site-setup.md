# Friends site: one-time setup

The repo publishes two sites from the same code:

- Personal site: https://alexrgould.github.io/gould-homepage/ (your family only, settings in `config.js`)
- Friends site: https://alexrgould.github.io/gould-homepage/friends/ (any friend can start a family, settings in `config.friends.js`)

Every change merged to `main` updates both. Nothing to sync.

## Steps (once)

1. GitHub: repo Settings → Pages → Build and deployment → Source: **GitHub Actions**. From then on, `.github/workflows/pages.yml` publishes both sites on every merge. Check the Actions tab for a green "Deploy sites" run, then open both links.
2. Google Cloud (Calendar sign-in): APIs & Services → Credentials → your OAuth client → Authorized redirect URIs → add `https://alexrgould.github.io/gould-homepage/friends/`. The JavaScript origin is the same as yours, so nothing else changes.
3. Google Cloud consent screen: if the publishing status is "Testing", either add each friend's Google account under Test users, or click "Publish app" so sign-ins don't expire every 7 days.
4. Sonos developer portal (integration.sonos.com): on your integration, add the redirect URI `https://alexrgould.github.io/gould-homepage/friends/`.

Nothing to change in Cloudflare or Firebase: the friends site has the same web address origin as yours, and it stores each family's data in your Firebase project under its own family code.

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
- Your personal site only lets people join an existing family code; the "Start a new family" button only appears on the friends site.
