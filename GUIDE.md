# Put Realmraid on realmraid.com with Google sign-in and cloud save

The game files are already prepared. Nothing in this guide needs coding. Plan about 60 to 90 minutes, plus up to a day for the domain to go live.

**What you will end up with**
- Players open realmraid.com and play instantly, or tap **Continue with Google**.
- Signed-in players get their progress (silver, skins, cards, level, quests, castle and so on) saved to their Google account. They can continue on a phone, tablet or PC.
- Everything runs on Google's Firebase **free plan**. No server to manage.

## What you need
- The domain **realmraid.com** and access to its DNS settings (at wherever you bought it).
- A **Google account** to own the Firebase project.
- **Node.js** (the LTS version) from nodejs.org. It gives you the `npm` command.
- The folder from the launch kit zip, called the **game folder** below. It contains `index.html`, `config.js`, `firebase.json`, `firestore.rules` and `sw.js`.

## Step 1. Create the Firebase project
1. Go to console.firebase.google.com and sign in with your Google account.
2. Click **Create a project**, name it `realmraid`, and continue. Google Analytics is optional; you can switch it off.
3. Wait for it to finish, then click **Continue**.

## Step 2. Register the web app and copy its settings
1. On the project home page click the **web icon (</>)** to add an app.
2. App nickname: `Realmraid web`. Leave "Firebase Hosting" unticked for now. Click **Register app**.
3. A block of code appears with `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId` and `appId`. Keep this page open.
4. Open `config.js` from the game folder in any text editor (Notepad is fine). Paste each value between the quotes, then save the file.

## Step 3. Switch on Google sign-in
1. In the left menu choose **Build, then Authentication**, then **Get started**.
2. Open the **Sign-in method** tab, choose **Google**, switch it **Enable**, pick your support email, and **Save**.
3. Open **Authentication, then Settings, then Authorized domains**. Add `realmraid.com` and `www.realmraid.com`. (`localhost` and your `...firebaseapp.com` address are already there.)

## Step 4. Create the database that holds the saves
1. Go to **Build, then Firestore Database** and click **Create database**.
2. Choose a location close to your players (for India, `asia-south1` Mumbai). The location cannot be changed later.
3. Choose **Production mode** and click **Create**.
4. The security rules in `firestore.rules` make sure each player can only read and write their own save. You will publish them in Step 6.

## Step 5. Set up the tools on your computer
Open a terminal (Command Prompt or PowerShell on Windows, Terminal on Mac) and run:
```
npm install -g firebase-tools
firebase login
```
A browser window opens. Sign in with the same Google account.

## Step 6. Upload the game
In the terminal go to the game folder, for example `cd C:\realmraid`, then run:
```
firebase use --add
```
Pick your `realmraid` project and give it the alias `default`. Then deploy:
```
firebase deploy --only hosting,firestore
```
When it finishes it prints a **Hosting URL** such as `https://realmraid.web.app`. Open it, tap **Continue with Google**, and check that it works. In the Firebase console under **Firestore Database** you should see a `saves` collection with your save inside.

## Step 7. Connect realmraid.com
1. In the Firebase console open **Build, then Hosting**, and click **Add custom domain**.
2. Enter `realmraid.com`. Firebase shows DNS records to add: usually a **TXT** record to prove ownership, then **A** records (or a CNAME).
3. Open the DNS page of the company where you bought the domain and add exactly those records. Remove any old A records for the same name that point elsewhere.
4. Repeat for `www.realmraid.com` and choose to redirect it to `realmraid.com`.
5. Wait. It usually takes minutes, sometimes up to 24 hours. Firebase issues the free HTTPS certificate by itself. The status turns to **Connected**.

## Step 8. Final checks
- Open realmraid.com on a phone and a computer. Sign in with Google on one, then on the other: the progress should follow.
- On the sign-in screen the error text tells you what is missing. If it says the website is not authorised, redo the last part of Step 3.
- **Make the Google consent screen public.** In console.cloud.google.com choose your Firebase project, then **APIs & Services, then OAuth consent screen**. Fill in the app name (Realmraid), support email and your privacy policy link. If the status says **Testing**, click **Publish app**. Basic sign-in (name, email, picture) does not need Google's verification process.
- **Protect your API key.** In Google Cloud, **APIs & Services, then Credentials**, open the browser key, choose **Websites**, and allow `realmraid.com/*`, `www.realmraid.com/*`, `YOUR-PROJECT.firebaseapp.com/*` and `YOUR-PROJECT.web.app/*`. (The key is not a secret, but restricting it stops misuse.)
- Fill in `privacy.html` (the [BRACKETS]), and publish it at realmraid.com/privacy.html. Link to it from the consent screen and the store pages.

## Updating the game later
1. Replace `index.html` with the new version.
2. Change the version in `sw.js` (for example `realmraid-v18` to `realmraid-v19`) so players get the update.
3. Run `firebase deploy --only hosting`.

## Costs and limits
- The free Spark plan allows roughly 50,000 database reads and 20,000 writes per day, 1 GB of data, and 10 GB per month of hosting traffic. A save is only a few KB and is written at most once every few seconds while playing.
- If Firebase asks you to upgrade to the pay-as-you-go plan, the same free quotas still apply. Set a budget alert in Google Cloud so you are told early.

## Good to know
- **Where saves live.** Signed-in players: in your Firestore database, one document per player. Guests and players without Google: only in their own browser.
- **Which save wins.** The newest change wins. If a player plays offline on two devices, the later save replaces the earlier one. The game asks the player which save to keep when they link Google to a player that already has cloud progress.
- **Cheating.** The game runs in the player's browser, so a determined player can edit their own save. This is fine for a casual game. A competitive leaderboard or real-money items would need server-side checks (Cloud Functions).
- **Instagram, Facebook and WhatsApp built-in browsers** block Google sign-in. The game tells players to open the page in Chrome or Safari.
- **Store apps.** The Play Store and App Store versions need a native Google sign-in plugin. See README-LAUNCH.txt. The website version is not affected.
- **Deleting data.** A player can ask you to delete their save. In the console open Firestore, find their document in `saves`, and delete it. Remove the user in Authentication too.

## SEO checklist (after you go live)
1. Open Google Search Console, add realmraid.com, verify, then submit https://realmraid.com/sitemap.xml. Do the same in Bing Webmaster Tools.
2. Use "URL inspection" on the home page and click Request indexing.
3. Share the link on itch.io, Reddit (r/WebGames), YouTube Shorts and game portals: each backlink helps ranking.
4. Update how-to-play.html and heroes.html when you add heroes or modes; fresh text ranks better.

## New pages in this kit
index.html (the game), campaign.html, heroes.html, modes.html, how-to-play.html, about.html, privacy.html, 404.html, sitemap.xml and robots.txt. Upload all of them. Each page has its own title, description and structured data. Open privacy.html and replace the [BRACKETS] with your own name and email before you publish.
