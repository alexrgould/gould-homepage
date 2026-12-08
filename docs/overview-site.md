# The family homepage: overview site

## Site brief

This part is for whoever builds the page. Everything under "Site content" goes on the page. Bracketed notes to Alex are decisions to settle before the site goes out. Remove each one once it's settled.

Purpose: show a friend's family what the family homepage does and how to start, so they can set it up on their own without a phone call.

Audience: a busy parent reading on a phone, probably in a spare five minutes. Not technical. They want to know what this will do for their week and what to tap first. Keep out words like "PWA", "sync", "Firestore" or "Worker".

Page outline, in order:
1. Hero: the name, a one-line description, two or three sentences, and one screenshot of the Home tab.
2. What it does: a row of nine jump links, then one section per area in this order: Plan dinners, Recipes, Grocery list, Cook Mode, Kitchen display, Family and parenting, Home screen and daily info, AI helpers, Connected devices. Cook Mode and Kitchen display are the spotlights: give them full-width panels, a larger screenshot and their short intro paragraph. The other areas can be compact cards, two columns on wide screens.
3. What's shared and what's yours: two columns side by side, stacked on phones.
4. Getting set up: a numbered list, with the optional steps set apart below it.
5. FAQ: four short questions, as simple open/close rows.

Tone: warm and plain, like a note from a friend who uses this every night. Short sentences, concrete examples ("Start by 5:15 to eat at 6:00"). Show "(beta)" in small secondary text, without apology.

Visual direction, taken from the app so the site and the app feel like one thing:
- Background: warm cream #faf6ef, with a soft radial wash from #fdf9f2 at the top left to #f4ecdf at the bottom.
- Text: deep brown #2c2417. Secondary text: warm gray #7a7060.
- Accent: terracotta #c45d2c (hover and pressed #a84e25), with a pale tint #fdf0ea for chips and highlighted rows.
- Hero band: a terracotta gradient (#c45d2c to #a84e25, 135 degrees) with cream text #fff7ef and a #f0cdb8 subtitle, the way the app's Tonight's Dinner card looks. Buttons on it: cream fill with #a84e25 text.
- Supporting colors, used sparingly for small tags and icon tints, matching how the app uses them: green #3d8c40 on #eaf5ea (checked off, done), purple #7c5cbf on #f0ebfa (AI and the kids' fact), red #c44040 on #fdeaea (timer alarm, takeout), blue #3670a8 on #e8f0f8 (calendar).
- Cards: white at 78% opacity over the cream, a 1px border in rgba(214,201,182,0.55), 16px corners, and a soft warm shadow (0 2px 14px rgba(76,60,38,0.07)). Pill-shaped buttons and chips, like the app's floating tab bar.
- Type: Fraunces at weight 600 (Google Fonts) for headings. The system sans-serif (-apple-system, SF Pro Text, Helvetica Neue) for body text. Large Fraunces numerals suit the kitchen display spotlight, since the app's kitchen clock uses them.
- Layout: phone first, one column at phone width, plenty of space. No stock photos. Screenshots sit in rounded device frames.

Screenshots: placeholders appear below as [Screenshot: ...]. Take them from a test family loaded with the sample recipes, so no real names, calendar events or addresses show. On the kitchen display, crop out or hide the Appliances chip until Alex says otherwise.

[Alex: several notes below depend on the sharing update (family name setting, optional connections, the join fix, the oven fix). Until it ships, the app still shows your family name in the browser tab, welcome screen, kitchen page title and AI prompts, a Settings hint names your kids, and the parenting philosophy box is pre-filled with yours. Send the link after the update.]

[Alex: the separate camera page is left out because nothing in the app links to it. Add it back if you want them to know about it.]

---

# Site content

## The family homepage

[Alex: add your friend's family name to this heading if you like.]

Dinner, groceries and the family week, in one app on every phone in the house.

Plan the week's dinners and the grocery list builds itself. When it's time to cook, the recipe goes one step at a time in big type, with timers that ring. Everyone in the family sees the same plan and the same list, and it updates as soon as someone changes it.

[Screenshot: Home tab on a phone, Tonight's Dinner card at the top]

## What it does

### Plan dinners

- Pick a dinner for each night, Monday to Sunday, from your own recipe book.
- Move a week forward or back to plan ahead or look at what you ate.
- Mark any night as Cooking, DoorDash or Eating Out.
- Narrow a night's choices to one cuisine, or to your Standards (dishes you've made 3 or more times).
- Fill every empty night at once with Random Fill, which mixes up cuisines and favors dishes you haven't had lately.
- Log a DoorDash night with the restaurant, what you got and the total.
- Open DoorDash straight to that night's restaurant with one tap.
- Note where you're going on an eating-out night.
- Keep a list of go-to takeout restaurants, each tagged with a cuisine.
- Export the week's cooked dinners as a calendar file for Apple Calendar, Google Calendar or Outlook.

[Screenshot: Plan tab, a week with cooking, DoorDash and eating-out nights]

### Recipes

- Keep every recipe in one book, sorted into folders by cuisine.
- Find a recipe fast by typing part of its name.
- Add a recipe by hand, with amounts, grocery aisles and steps.
- Import a recipe by pasting its web link (beta, works on sites that publish standard recipe info).
- Scale ingredients to half, double or triple, with tidy fractions.
- Rate recipes with 1 to 5 stars and see the family average on each one.
- See how many times you've made each dish (beta) and which ones have become Standards.
- Rediscover favorites with Your Standards (your top 5) and Bring It Back (dishes you haven't made in 4 weeks).
- Browse Try Something New for six easy weeknight ideas, and tap Shuffle for more.
- Save a suggested idea to your book in one tap (beta, you fill in the amounts).
- Follow your favorite food blogs and see their newest posts on the Recipes tab (beta).
- Estimate a recipe's nutrition from the free USDA food database (beta, rough numbers, needs a free USDA key).
- Open the original web page for any recipe that came from one.
- Add or remove cuisine categories to match how your family eats.

[Screenshot: a recipe open, with ingredients, the scale buttons and the star rating]

### Grocery list

- Get a shopping list built from every dinner on the plan, grouped by store section.
- Choose which days it covers, or tap Today onwards, This week or Next week.
- See shared ingredients added up once ("1 lb" plus "1 lb" shows as "2 lb").
- Check items off as you shop, and your partner sees the checks on their phone.
- Watch the progress bar fill as finished sections fold themselves away.
- Add one-off items like birthday candles, and remove them with the ✕.
- Keep a Staples list (milk, eggs, coffee) that is always on the grocery list.
- Copy the whole list as text to paste into a message or a notes app.
- Tap Reset after a shop to uncheck everything for the whole family (checks stay until someone does).

[Screenshot: Grocery tab mid-shop, with a few sections checked off]

### Cook Mode

Tap Start cooking and the recipe fills the screen, one step at a time, in type you can read from across the kitchen. Any time mentioned in a step becomes a timer button, and the screen stays on while you cook. When you tap Done on the last step, the app records that you made it.

[Screenshot: Cook Mode on an iPad, a step with a "Start 10 minutes timer" button and the ingredient list beside it]

- Read one step at a time in large type, with a progress bar across the top.
- Move between steps with big Back and Next buttons, or swipe with a knuckle when your hands are messy.
- Start a timer from any step that mentions a time ("simmer 5-6 minutes" gives you a 6 minute timer).
- Run several timers at once, with quick 1, 3, 5, 10 and 15 minute buttons or any number you type.
- Hear it when time's up: a red banner, a ringing bell and a buzz until you tap it (it stops on its own after a minute).
- Check the alarm volume ahead of time with the Test button.
- Count on the timers to stay accurate on iPhones and iPads.
- Tick off ingredients as you gather them, with the ones for the current step highlighted.
- See the ingredients each step needs in a small box right under it (beta).
- Keep the ingredient list beside the steps on an iPad, or slide it up on a phone.
- Scale amounts to half, double or triple without leaving Cook Mode.
- Go hands-free with voice control (beta): say "next", "back", "ingredients", "read it", "timer 5 minutes" or "stop alarm".
- Hear each step read aloud as you move through them by voice (beta).
- Keep the screen awake the whole time you cook.
- Start your cooking music on Sonos with one tap (beta).
- Get steps written for a recipe that has none (see AI helpers).
- Log the dinner as made by tapping Done on the last step.

### Kitchen display

Prop an iPad on the counter or hang it on the wall and open the kitchen page. It shows a big clock, the weather, tonight's dinner with a "start by" time, and a fun fact for the kids. When anyone in the family changes the plan or the list, it shows up there right away. When nobody has touched it for a few minutes, it dims to a quiet drifting clock.

[Screenshot: kitchen display, sideways iPad]

[Screenshot: kitchen display screensaver, dark drifting clock]

- See a greeting, a big clock and the date from across the room.
- Check the weather now, with an animated icon, and the next five days.
- Know tonight's dinner at a glance, with its cuisine and cook time.
- Know when to start cooking: "Start by 5:15 to eat at 6:00", worked out from your dinner time.
- Tap Start cooking to open the recipe in Cook Mode right on the display.
- See a DoorDash or eating-out night instead, with an Open DoorDash button.
- Glance at today's calendar, the next four dinners and a grocery box, in cards that swap gently every 45 seconds.
- Add something you just ran out of to the family grocery list from the counter.
- Give the kids a fun, true fact every day, from 200 built-in facts that don't repeat.
- Tap Read aloud to hear the fact, or have it read automatically at a set time, like breakfast.
- Choose a natural-sounding voice or the iPad's own voice for reading.
- Let it fade to a dim drifting clock after 2, 5 or 10 minutes, and tap anywhere to wake it.
- Keep the iPad awake while the display is open.
- Open it even without internet, with the last plan and forecast still showing.
- Use it sideways, upright, or on a phone in a pinch.
- Add it to the iPad home screen as its own Kitchen app.
- Jump to the full app with the Full app button.
- Start a Good morning or Evening music scene on Sonos with one tap (beta).
- Control Sonos from a full-screen music remote (beta).

### Family and parenting

- Start a consequence for a child ("No iPad for 3 days") with quick buttons from 1 to 14 days.
- See every running consequence with a days-left badge and a bar that goes from red to amber to green.
- End a consequence early when it's been earned.
- Get a reminder when a consequence is over, so you remember to lift it.
- Enter each child's name and birthday so tips, facts and meal ideas fit their ages.
- Describe your parenting approach in your own words, and the AI tips and advice follow it.
- Share a daily fact with the kids on the kitchen display.

[Alex: Settings has exactly two child slots today. If their family has one child or three, include that in the sharing update.]

[Screenshot: Home tab, Active Consequences card]

### Home screen and daily info

- Open to a greeting and tonight's dinner, with a one-line weather note for today.
- Tap Start cooking on the dinner card to go straight into Cook Mode.
- Let the app choose tonight's dinner with Pick for me, or roll the dice to swap it (it skips recent repeats and leans toward higher-rated dishes).
- See tonight's takeout order on Home when it's a DoorDash or eating-out night.
- Check how many dinners are planned this week at a glance ("5/7 dinners planned").
- See the weather now and for the next 7 days, with rain chances and no account needed.
- Set your town for the weather, or let the phone's location decide.
- Read a short summary of this week and next week from your Google Calendar, and tap to see each event.
- Get a parenting tip of the week alongside the calendar cards.
- Track takeout against a monthly budget and order limit, with bars that turn red when you go over (beta).
- Move between six tabs at the bottom: Home, Recipes, Plan, Grocery, Staples and Settings.

[Screenshot: Home tab, weather card and This Week calendar card]

### AI helpers

Several features use Claude, an AI assistant, to handle the fiddly parts. They're optional. Connect your own AI account in Settings and these buttons appear; skip it and everything else works the same.

[Alex: true once the sharing update ships. Until then every AI feature on the shared site bills your Anthropic account.]

- Let Smart Plan fill empty nights from your recipes, weighing ratings, recent meals, the kids' ages, the weather and busy evenings on your calendar.
- See why each night was picked ("Quick stir-fry, soccer ends at 6") and swap to the backup pick with one tap.
- Snap a photo of the fridge or pantry with Fridge Check and get 3 to 5 dinner ideas, plus what you'd still need.
- Add a Fridge Check idea's missing items to the grocery list in one tap.
- Ask the recipe chat "what can I make with chicken and broccoli?" and get ideas from your book and new ones (beta).
- Swap an ingredient you're out of, with notes on taste and whether the kids will eat it.
- Have steps written for a recipe that has none, with times that turn into Cook Mode timers.
- Rewrite a recipe's steps, and restore the old version if you liked it better.
- Fill in steps for every recipe that's missing them in one go, with a progress bar.
- Get six parenting tips written for your kids' ages and your approach, and refresh for a new set.
- Ask the Parenting Advisor about bedtime battles or hitting, and get exact words to try.
- Read calendar summaries rewritten around your real week and the forecast (beta).
- Give the kids a new fact each day, pitched to their ages, that never repeats.
- Choose a faster or a more thoughtful AI model for each feature in Settings.

[Screenshot: Fridge Check results with three dinner ideas]

### Connected devices

- Show your Google Calendar on Home and on the kitchen display, signing in once on each device.
- Pick which of your Google calendars to show, each with its own color dot.
- Disconnect Google Calendar on a device whenever you like.
- Connect Sonos to play, pause, skip and change the volume from the app (beta).
- Start any of your Sonos favorites with one tap (beta).
- Set up three one-tap music scenes, Good morning, Evening and Cooking, each with a room, a favorite and a volume (beta).
- Start the day with the Good morning scene, which plays music and then reads the kids' fact aloud (beta).
- Turn shuffle on so playlists don't always start with the same song (beta).

[Alex: Calendar and Sonos sign-in run through your Google and Sonos setup, at no cost to you. Each person signs in with their own account and only sees their own calendars and speakers. If your Google project's consent screen is in Testing mode, add their Google accounts as test users, or publish the app so sign-ins don't expire weekly.]

[Alex: the Anova oven and sous vide section is held back until the oven fix ships. After that, add a line such as "Control your own Anova oven or sous vide cooker (beta)".]

## What's shared and what's yours

Everyone who joins your family with its code sees the same family data, and changes show up on every phone within moments. A few things stay on the device where you set them, because they're personal or because they belong to that one screen.

Shared with your family:
- Recipe book, star ratings and cuisine list
- Dinner plan, including DoorDash and eating-out nights
- Grocery list checks, added items and staples
- Takeout favorites, monthly budget and order limit
- Kids' names and birthdays
- Consequences
- Recipe blogs you follow
- AI-written steps and ingredient swaps
- Kids' facts already heard, so none repeat
- A daily backup, with the last 14 kept and restorable from Settings

On this device only:
- Google Calendar connection and which calendars show
- Weather town
- Kitchen display settings: dinner time, read-aloud time, screensaver and voice
- Your parenting approach, your parenting tips and both chats
- AI model choices [Alex: the AI and oven connections become family-wide settings in the sharing update]
- Sonos connection and music scenes
- USDA nutrition key
- Cooking timers
- The grocery list's date range

So each parent can describe their own approach on their own phone, and the kitchen iPad gets its own calendar, weather town and dinner time, set on the iPad itself.

## Getting set up

1. Open the link on your phone. [Alex: add the link.]
2. Tap Start a new family, then Use This Code. The app makes a family code and starts an empty recipe book.
3. Send the family code to your partner (Settings shows it any time). They open the same link and enter it under Join existing family.
4. Add it to your home screen: open your browser's Share menu and choose Add to Home Screen. It then opens full screen, like any other app.
5. Want to look around first? Tap Load Sample Recipes in Settings for six starter recipes and staples. Do this before step 6, because it resets the kids' names, the staples and the dinner plan.
6. In Settings, add the kids' names and birthdays, your town for the weather, and a few takeout favorites if you order in.
7. Plan a few dinners on the Plan tab, then open the Grocery tab and go shopping.

[Alex: joining a second phone needs the join fix in the sharing update. Today the join box cuts the 10-character code to 6.]

Optional, when you're ready:
- Set up the kitchen display: on the iPad, open the same link and join with your family code. Then go to Settings, Kitchen Display, Open Kitchen Page (it's the same link ending in kitchen.html), and add that page to the home screen as its own Kitchen app.
- Set the dinner time, weather town and screensaver from Settings on the kitchen iPad itself, and connect Google Calendar there to see today's events.
- Connect Google Calendar on your phone in Settings to see your week on Home.
- Connect Sonos in Settings and set up your music scenes (beta).
- Add a free USDA key in Settings for nutrition estimates (beta).
- Add your favorite food blogs in Settings, Recipe Blogs.
- Connect AI in Settings if you want the AI helpers. You'll need your own Anthropic account and a small connection you set up once. [Alex: link the setup guide here once it's in the repo.]

## FAQ

### Does it cost anything?

The app is free to use, and the weather needs no account. Nutrition estimates use a free USDA key. AI is optional: if you connect it, each AI request is billed to your own Anthropic account. [Alex: add a typical monthly cost here if you know yours; I don't.]

### Who can see our information?

Your recipes, plans and lists are stored online under your family code, so they reach every phone you add. Anyone with the code can join, so share it only with people in your house. The family data is stored in [your name]'s database account, so [your name] could see it. AI requests go only to the AI account you connect. [Alex: check this wording; it's your call how to put it.]

### Does it work without internet?

Yes. Each phone keeps its own copy of the family's data, so the app opens right away and keeps working offline. A short message tells you when you've lost the connection, and your changes go up once you're back. AI features, calendar events and fresh weather need a connection.

### Which phones does it work on?

It runs in the web browser, so it works on iPhones, iPads and Android phones, with nothing to download from an app store. Open the link and add it to your home screen. Voice control in Cook Mode understands US English and only appears in browsers that support it. The kitchen display is made for an iPad, sideways or upright.
