# Realmraid – go-live checklist (live trial / audience showcase)

## 1. Things YOU must change (about 10 minutes)
1. **Privacy page** – run once: `python3 fill_privacy.py "Your Name or Company" you@email.com 13`
   (removes every [BRACKET]; if you later add ads or analytics, edit the Advertising paragraph).
2. **Domain** – every page already points at `https://realmraid.com/`. If you launch on another address
   (your own domain), find-and-replace `https://realmraid.com` in all `.html`, `sitemap.xml`, `robots.txt`.
3. **Google sign-in (optional)** – paste your Firebase keys into `config.js`. Leave it empty and the game still works (guest and local players).
   Add your domain under Firebase > Authentication > Settings > Authorized domains.
4. **Contact email** – put the same email on `about.html` if you want a support address shown.
5. **Store screenshots** in `store/` still show the previous logo – retake them only when you submit to Play/App Store (not needed for the web trial).
6. **Each re-upload** – change the version in `sw.js` (`realmraid-v161` -> `v40`) so visitors get the new game instead of the cached one.

## 2. Upload
Upload everything except `store/`, `GUIDE.md`, `README-LAUNCH.txt`, `store-listing.txt`, `firestore.rules`, `firebase.json` (those are only for you).
- **Firebase Hosting / Cloudflare Pages / Netlify**: `_headers` (Netlify, Cloudflare Pages) or `firebase.json` already set caching and security headers; HTTPS and gzip/brotli are automatic.
- **Shared hosting (Apache / cPanel)**: upload `.htaccess` as well (gzip, caching, https, one canonical host).
- Test in a private window after uploading: the page, `/sitemap.xml`, `/robots.txt`, a wrong URL (should show the Realmraid 404 page).

## 3. For the audience demo
- Use a laptop in **landscape**; press **F11** (or the full-screen button) for the best view. The game asks for landscape on every device and pauses itself if the window turns portrait.
- Phones: the first tap enters full screen and locks landscape (Android Chrome). iPhone Safari cannot lock rotation – turn the phone sideways.
- Open the game once on the venue network before the show so the fonts load and the offline cache is ready; after that it keeps working without internet.
- Best demo path: Campaign > Realm 1 stage 1 (guided), then Modes > Chaos Events (all 12 heroes and every power unlocked).

## 4. After it is live
- Google Search Console: add the property for your domain, submit `https://realmraid.com/sitemap.xml`, then "Request indexing" for the home page.
- Check https://realmraid.com/ in PageSpeed Insights and the Rich Results test for the game page.

## Online Duel (friend rooms) – extra setup
1. Firebase console -> Build -> Realtime Database -> **Create database** (pick the region nearest your players, start in *locked mode*).
2. Copy the database URL shown at the top (looks like `https://realmraid-default-rtdb.<region>.firebasedatabase.app`).
3. Open `config.js` and add it inside the firebase block: `databaseURL: "that url",`
4. Realtime Database -> **Rules** tab -> paste the contents of `database.rules.json` -> Publish.
5. Re-upload `config.js`, `index.html` and `sw.js`.
6. Test: sign in with two different Google accounts on two devices -> Modes -> Online duel -> Create room, then Join with the code (or the invite link).
7. Add one line to your privacy page: online duels store a temporary room (display name, deck, moves) that is deleted when the match ends.

## Online Duel update 2 (friends, emotes, rematch, maps)
- **Re-publish the Realtime Database rules**: open `database.rules.json`, copy everything, paste it in Firebase -> Realtime Database -> Rules, and Publish. The new rules add `lobby`, `presence`, `friends` and `invites` (needed for friends, invites and automatic cleanup of old rooms).
- Re-upload `index.html`, `privacy.html` and `sw.js` (now `realmraid-v32`).
- Old rooms are now swept automatically (anything older than 3 hours is removed when someone creates a room). You can still delete the `rooms` node by hand if you like.
- Online reward cap: 12 online games per day pay silver/XP (stops two accounts farming rewards).

## Update 3: Spectate + Install as app
- Re-upload `index.html` and `sw.js` (now `realmraid-v33`). **No new Firebase rules are needed** (spectating uses the existing `rooms` rules).
- **Spectate:** players can share a watch link (`?watch=CODE`) with the 👁 button during a duel, or friends can tap Watch in the Friends list. Viewers need a Google sign-in. Up to 25 spectators per match.
- **Streamer mode** (Online duel menu) hides the room code while waiting, so viewers can't join as the second player.
- **Install as app:** the title page shows "Install app" on Android/desktop Chrome/Edge, and iPhone/iPad get the 3 Add-to-Home-Screen steps. The service worker (`sw.js`) is now registered by the game, so the game also loads faster and starts offline once visited. Because of that, **bump the version in `sw.js` on every release** or players keep seeing the old game.

## Update 4: One Titan per boss fight + new Online duel screens
- Re-upload `index.html` and `sw.js` (now `realmraid-v34`). No new Firebase rules.

## Update 5: progress sync fix, softer Titan, install link
- Re-upload `index.html` and `sw.js` (now `realmraid-v161`). No new Firebase rules.
- **Important:** upload this on every device's site (it is the same site) and then open the game once on each device while signed in with Google. The first open merges that device's progress with the cloud save so nothing is lost any more.


## Update 6
- Replace the Firestore rules with the new `firestore.rules` (adds the `snaps` backup field), then Publish.
- Upload all files as usual. Service worker is now realmraid-v161.


## Update 7
- No new rules needed. Upload all files as usual (service worker is now realmraid-v161).


## Update 8
- No new rules needed (ratings and trophies use the existing presence and friends paths). Upload all files as usual (service worker realmraid-v161).


## Update 9
- Practice yard removed. No new rules. Service worker realmraid-v161.


## Update 10
- Hindi language and accessibility options added. No new rules. Service worker realmraid-v161.

## Update 11 — Ultimate bar removed
The top-right ultimate charge bar and the whole Ultimates feature (button, Space key, gamepad Y) are gone. No new Firebase rules. Upload the new HTML and sw.js (realmraid-v161).

## Update 12 — ads removed, Partners section added
All ad code and portal code is gone. The game stays ad-free with no purchases.
Upload: new index.html, partners.html (new), partners.json (new, empty), privacy.html, config.js, other site pages, sitemap.xml and sw.js (realmraid-v161). No Firebase rules change.
Read PARTNERS-SETUP.md. The Partners button appears in the game as soon as partners.json has one partner. Fill in your email in privacy.html with fill_privacy.py.

## Update 13 — guided battle removed
The guided first battle, its prompts and buttons are gone. No Firebase rules change. Upload the new index.html and sw.js (realmraid-v161).

## Update 14 — first-battle hint
One short hint line on the first battle only. No Firebase rules change. Upload index.html and sw.js (realmraid-v161).

## Update 15 — favicons, wordmark, title embers, CSS fix
Upload index.html and all site pages, favicon.ico, favicon.svg, the icons folder, the logo folder, sitemap.xml and sw.js (realmraid-v161). No Firebase rules change.
The browser tab icon is now a simplified shield and crown. The title is gold REALM + red RAID. The title screen has drifting embers (off in Performance mode). Also fixes a stylesheet bug from earlier updates that stopped the large-controls, Hindi font and partner card styles applying on some screens.

## Update 16 — new title wordmark
The REALMRAID title is now a vector picture (chunky 3D gold and red), so it looks the same on every device. Upload index.html, the logo folder and sw.js (realmraid-v161). No Firebase rules change.

## Update 17 — new emblem to match the title
The shield-and-crown emblem is redrawn in the same chunky style as the title. Upload index.html, all site pages, favicon.ico, favicon.svg, og-image.png, the icons, logo and store folders, and sw.js (realmraid-v161). No Firebase rules change.

## Update 18 — crossed swords removed from the logo
Upload index.html, all site pages, og-image.png, the icons and logo folders, and sw.js (realmraid-v161). No Firebase rules change.

## Update 19
Partners redesigned: full-row cards (logo, name, tagline, game-exclusive offer, website and social links), 4 partners max, Title partner badge on the home screen, bottom partner line removed. partners.json is still empty, so nothing shows. Upload as before and bump of sw.js is already done (v50).

## Update 20
Partners layout v2: no-scroll 2x2 grid, open-slot cards, 'Presented by' Title partner billing on home. partners.json still empty, so nothing shows. sw.js is v51.

## Update 21
Sponsors layout v3: tiny 'Title sponsor' line on home, big title box plus three small boxes on the Our sponsors page. partners.json still empty. sw.js is v52.

## Update 22
Home menu: Online duel and Campaign swapped places (Online duel on top, Campaign at the bottom). Nothing else changed. sw.js is v53.

## Update 23
Realm Village: Heroes and Feast buttons removed from the top. Sponsors added to partners.json (ChaiPeak, RealRealm, Demo Jewel placeholders; title sponsor spot open) with the partners/ logo folder. Upload partners.json and the partners/ folder with the other files. sw.js is v54.

## Update 24
Title sponsor line now stays visible on every menu and reward screen (quests, claims, end screen) and reward toasts sit just below it. Hidden only during battle. sw.js is v55.

## Update 25
Fixed the offline cache so other pages no longer overwrite the cached game page. sw.js is v59.

## Update 26
All third-party site references removed. The Title sponsor spot is now open (no placeholder title sponsor). Share links default to realmraid.com. sw.js is v60.

## Update 27
TheWebVerse (https://thewebverse.in) added as the Title sponsor. sw.js is v61.

## Update 28
Fixed the silver refill bug (cloud sync merged silver by highest number, so spent silver came back). Silver now follows the newest save and is pushed to the cloud right after a purchase. Home screen side menus are now a clean list of boxes with more space under the sponsor line. sw.js is v62.

## Update 29
Removed the button animations (entrance, shine, tilt, pulse). Buttons are now plain. sw.js is v63.

## Update 30
Top corner controls (profile chip, music/sound/fullscreen) now use the same edge margin and only move in from the edge when a phone notch needs it. sw.js is v64.

## Update 31
Hero cards and Heroes are back as two separate pages, exactly as before. sw.js is v66.

## Update 32
Tapping a hero card now shows the full hero info (story, where the power comes from, power, skill, stats, cost, mastery, skins). Fixed the empty stat bars on that page. sw.js is v67.

## Update 33
All sponsor slots are now sample sponsors (empty, ready to sell). Sample cards show only greyed social chips (no button, no email link). sw.js is v68.

## Update 34
Removed the "Become a sponsor" button and the "Sample" tag from the sample sponsor cards. sw.js is v69.

## Update 35 - one exclusive sponsor
- Realmraid now has a single sponsor place instead of four. The sponsors page shows one big box, tagged "Exclusive sponsor"; the home line reads "EXCLUSIVE SPONSOR - Name".
- partners.json holds one sample entry. Replace it with the real sponsor when sold. Only the first entry is shown.
- Service worker cache bumped to realmraid-v161.

## Update 36 - bigger sponsor card, new rate card
- The Our sponsor page card is now much larger. The home button is named "Sponsor" (not "Sponsors").
- New rate card: Exclusive sponsor Rs 1,999 per month or Rs 4,999 for 3 months, with in-game, Instagram (collab, shoutouts, highlight) and marketing benefits.
- Service worker cache bumped to realmraid-v161.

## Update 37 - fair co-op raid
- Co-op raid: each player now has their own gold, gold mine, hero upgrades, powers and troops. Spending gold no longer takes it from your partner. Coins you tap are shared with your partner.
- A small chip shows your partner's gold.
- The Titan is weaker (about 21 percent less health) and the raiders earn less gold, so two players can win together.
- Service worker cache bumped to realmraid-v161.

## Update 38 - hero stats cleanup
- Removed the "Copy data (JSON)" button from the Hero stats screen and reworded its text for players.
- Service worker cache bumped to realmraid-v161.

## Update 39 - village and phone sponsor line
- Realm village hero panel: removed Feed, Train, Talk, Heroes and the mood bar. Only the Outfit button is left, and the hero attack is written as text instead of a Show attack button.
- On phones, the sponsor line at the top shows only on the home screen, so it no longer crowds other pages.
- Service worker cache bumped to realmraid-v161.

## Update 40 - clearer match setup
- Online Match setup now has headings: 1 Match type (Duel or Co-op raid), 2 Duel length (1 game or Best of 3, only for Duel), 3 Map.
- Service worker cache bumped to realmraid-v161.

## Update 41 - match type in one row
- Online Match setup: Single game, Best of 3 and Co-op raid are now three cards in one Match type row, each with a short line, in capitals.
- Service worker cache bumped to realmraid-v161.

## Update 42 - hero cards grid
- Hero cards: the count now reads "of 12 collected", and on laptops and bigger screens the cards sit in 4 columns by 3 rows. Phones keep their layout.
- Service worker cache bumped to realmraid-v161.

## Update 43 - friendlier visitor-count popup
- The popup now reads "Help us make Realmraid better. Can we count visits?" with Yes, count me / No thanks, and no privacy link. It is sized for phones (landscape and portrait) and laptops.
- The privacy page (privacy.html) is still on the site, because Google sign-in and analytics need one.
- Service worker cache bumped to realmraid-v161.

## Update 44 - name tags in duels
- In duels, a small floating name tag sits under each crystal: "YOU - your name" on your side and your friend name on theirs. Local two-player games show Player 1 and Player 2.
- Service worker cache bumped to realmraid-v161.

## Update 45 - analytics on
- Google Analytics ID is now set in config.js. Players see the visitor-count popup and, if they accept, visits are counted.
- Service worker cache bumped to realmraid-v161.

## Update 46 - star tag and analytics built in
- The duel name tag now shows only a star before your own name (no word YOU).
- The Google Analytics ID is also built into the game file as a default, so the visitor popup and counting work even if config.js is missing. Setting ga4 to an empty text in config.js switches analytics off.
- Service worker cache bumped to realmraid-v161.

## Update 47 - home page address tags fixed
- Fixed the home page canonical and og:url tags, which had stray text after https://realmraid.com/ . They are now https://realmraid.com/ so search engines and share previews read the right address.
- Service worker cache bumped to realmraid-v161.

## Update 48 — speed
- Phones: the title/demo animation now draws at about 30 fps and the canvas resolution is capped at 1.5x (less heat, less blocking time).
- Removed the canvas fade-in and reserved the logo height to cut layout shift.
- Upload the new files, then re-run PageSpeed on mobile.

## Update 49 — home buttons, Instagram, faster loading
- Removed the Install app button. "Invite friends" is now "Invite"; Sponsor is second.
- Instagram "Follow" pill at the top right, only on the loading page and the home/sign-in screen.
- Loading screen now takes about 0.5 s instead of about 1.6 s.
- Fonts no longer block the first paint. Removed about 16 KB of unused code.

## Update 50 — lighter game
- Removed the Hindi language option and the Colourblind markers setting (about 38 KB smaller).

## Update 51 — settings and Instagram button
- Removed the Text size / Large controls and Daily reminder settings. Text size is fixed to Normal.
- The Instagram Follow pill now sits just below the top-right buttons on every screen size.

## Update 52 — big-battle lag fix
- With many units on screen (about 16+), the game now trims background effects (light rays, embers, glow pass) and, on phones, drops to standard resolution until the battle thins out. It switches back by itself.
- The glow pass can no longer flicker on and off when the frame rate wobbles.

## Update 53 — no more slow motion
- The game clock now keeps real time. Before, a slow frame made the whole game run in slow motion; now it catches up in small steps instead.
- Adaptive sharpness: if the frame rate dips, the game lowers its drawing resolution a step and raises it back when there is room again.

## Update 54
- Tactics fully removed, including the Charge button and the V, X, C and Z keys. The enemy AI no longer buys upgrades or uses orders, so both sides follow the same rules.

## Update 55
- Heroes on cards, hero screens and portraits now have a sharp dark outline and a fine surface texture. Colours are unchanged. Not used in battle, to avoid lag.

## Update 56
- Removed the extra dark eye on the left side of Fletch, Lumen and Vex.

## Update 57
- Removed the diagonal texture lines from all heroes. The dark outline stays.

## Update 58
- Ember redrawn as a proper dragon: long neck, horned head with teeth, two flapping wings, spiked tail, legs with claws, belly plates and a team-colour collar.

## Update 59
- All 11 heroes redrawn with detailed faces, hair, outfits, weapons and personality animations (Fletch and Lumen with female looks and flowing hair/braid). Portrait zoom adjusted. Service worker v96.

## Update 60
- Hero faces made more mature/warrior-like; Lumen and Aurel faces redone; Bastion now has a sword plus a cleaner kite shield (chest badge removed). Service worker v97.

## Update 61
- Shoulder pads made much smaller on every hero; Lumen fully redesigned. Service worker v98.

## Update 62
- Lumen: chain mask and a held ball of light; Bastion: plain bordered shield. Service worker v99.

## Update 63
- Lumen nose hidden; Valen new warhorse and no cross on his tunic; Aurel new holy warhammer. Service worker v100.

## Update 64
- Aurel now wields a short Thor-style hammer. Service worker v101.

## Update 65
- Profile page redesigned in a gamer style: player banner with level ring and XP bar, career stat tiles, difficulty wins, trophy wall, favourite hero and a Manage button grid. Service worker v102.

## Update 66
- Mastery rewards screen and button removed. Settings, How to play, Heroes, Daily quests, Season and Hero cards redesigned in the gamer panel style. Service worker v103.

## Update 67
- New Settings (side menu with toggle switches and music/graphics cards), How to play (side menu), Heroes (character-select screen) and a clean Hero cards page. Service worker v104.

## Update 68
- Hero Cards screen shows only the 12 cards and a small Back button.
- Heroes screen: roster, art card and info panel share one bottom edge; the name sits inside the art card.
- How to play rebuilt: fixed-size panel, no cut text, Powers now a list with a detail view.
- Badges removed everywhere (Badges screen, trophy wall, achievement popups).
- Profile: trophy wall replaced by a Progress panel (campaign, mastery, cards, skins, season, relics).
- New menu icons for Hero cards and Heroes.

## Update 69
- Hero Cards: compact title, progress line and count above the cards.

## Update 70
- Back button moved to the bottom on How to play and Settings.

## Update 71
- Exclusive sponsor banner hidden on the Hero Cards screen.

## Update 72
- Sky light rays removed; per-map ambient animation and lane detail.
- Hit feedback, damage numbers, spawn/death/level effects, class weapon sounds.
- One mild hazard per map; hero unlock reveal.
- Pro HUD: full-art hero cards with upgrade strip, gold/mine panel, power tiles.

## Update 73
- Hero unlock reveal removed completely.
- Gameplay hero cards are smaller, with the upgrade control merged into the card.
- Gold panel is smaller and the coin carries an engraved crown like the logo.

## Update 74
- Gold coin now carries the coloured Realmraid shield logo.
- Victory confetti uses small Realmraid logos instead of emoji.

## Update 75
- Gold coin is all gold with an engraved crest.
- Music limited to Calm Meadow; track-change button removed.
- No battle sounds on the menu background.
- New Heroes icon.

## Update 76
- Ember now flies: only ranged heroes can hit it; melee heroes cannot.
- Treasure goblin redrawn with far more detail.

## Update 77
- Treasure goblin smaller with a blunter nose.
- Flying heroes lose the foot shadow and keep full size; faint ground shadow far below.

## Update 78
- Four flying heroes: Ember, Lumen (on a cloud), Merlo, Morrow. Shade, Valen and Aurel can hit flyers.
- Aurel: 480 gold, 200 HP, big damage, new Thor's Wrath skill with long recharge.

## Update 79
- Hero HP rebalanced for longer, more fun fights (Bastion and Aurel both 280).
- Shots and leaps now aim upward at flying heroes.
- Aurel hammer glows electric blue during Thor's Wrath.

## Update 80
- Shade, Valen and Aurel stay on the ground and throw a dagger, javelin or hammer at flyers (no leaping).
- Aurel hammer turns electric blue for the 6 seconds of Thor's Wrath.
- Sleeker 3D gameplay hero cards with the star upgrade built into the card bottom.

## Update 81
Stormcall rename, colourful compact cards, weather removed, flyers and story text updated, responsive QA.

## Update 82
Grom walk cycle redone; powers use the compact Chaos-style size in all modes.

## Update 83
Heroic powers for all 11 heroes (longer recharge, cinematic effects). Aurel keeps Stormcall.

## Update 84
Light rain (Mossgate, magic-rain map, Storm Front) and snowfall (Frostpeak) back, no fog. Redesigned mode cards.

## Update 85
Sponsor button, title badge, sponsor page and partners.html hidden. To bring back: set SPON_ON=true in the game source and restore partners.html.

## Update 86
Sponsor restored (button, title badge, sponsor page, partners.html).

## Update 87
New How to play icon (open book).

## Update 88
Sponsor I-MX (Jaipur) added: logo, tagline, RAID1000 offer, Instagram/Facebook/WhatsApp/Maps buttons, rebuilt sponsor page. Data lives in partners.json.

## Update 89
I-MX: Open Box iPhone store info and redeem steps on sponsor page; floating clickable sponsor tag above the logo on the home screen.

## Update 90
Sponsor tag on home screen is now a tiny floating logo + name right above the crown.

## Update 91
Home sponsor tag: no pill, just logo + name.

## Update 92
Instagram Follow pill removed everywhere. Invite | Sponsor | Instagram links on home and sign-in screens; floating I-MX logo also on sign-in.

## Update 93
- Profile tag is now a floating avatar + name + level (no pill)
- Online duel / Realm village / Modes / Campaign recoloured to a cohesive crimson, teal, slate, gold set
- Realm village is clean: no rain, snow or weather

## Update 94
- Top-right sound and fullscreen buttons: no outline, 3D style

## Update 95
- Collection/Explore tiles and Back buttons restyled to the matching 3D jewel look

## Update 96
- Richer skins for Fletch, Shade, Grom, Morrow, Vex, Aurel (tier auras, skin tones); Aurel thunder emblem

## Update 97
- Fletch, Shade, Vex skins now fully re-costumed per tier

## Update 98
- Lumen skins re-costumed per tier with effects

## Update 99
- How to play and Season pages redesigned

## Update 100
- How to play: Heroes tab removed
- Season: first season 19-31 Dec 2026, then 1st-end of every month; only the current day can be claimed, missed days are gone

## Update 101
- Logo tagline is now "Raise your heroes. Break the crown." (search text keeps "castle war strategy")

## Update 102
- Fully responsive pass (16 screen sizes, phone to 4K, all clean); unused/outdated code removed; website index.html rebuilt from the current game; new tagline "Raise your heroes. Break the crown." in og-image and store graphic.

## Update 103
- Lumen power: light balls fly to every ally with a heal animation. Morrow power: six small green spirits with faces.

## Update 104
- Morrow spirits now look like the skull with green flames on his staff.

## Update 105
- I-MX offer: follow both Instagram pages; valid till 19 Jan 2027 (partners.json and in-game text updated).

## Update 106
- Online duel: new Your loadout and Friend room layout with larger hero and power tiles.
- Hero powers now show on both players' screens in online duels.
- Sponsor logo removed from online duel screens (Invite, Sponsor, Instagram links stay).
- Chat button icon centred.
- Deck editor: Back and Save now return to the page you came from (match setup, stage page or online lobby) instead of the home page.
- Realm village: removed the Roam, Gather, Charge, Fall back and Spar buttons and the blinking emoji above the heroes.

## Update 107
- Hero deck and Power deck screens rebuilt: pick on the left, a panel on the right explaining the tapped hero (hero power, team-ups) or power (what it does, use it when, avoid when). Powers show their keys Q W E R T.
- Online duel loadout: flat "Edit heroes" and "Edit powers" links instead of boxed buttons.

## Update 108
Sponsor logo removed from the sign-in screen (it still shows on the home screen). No new Firebase rules. Upload index.html and sw.js (realmraid-v161).

## Update 109
Smoother online duels, sign-in check waits for Google to restore the session, Easy/Normal/Hard removed, new online duel result screen. No new Firebase rules. Upload index.html and sw.js (realmraid-v161).

## Update 110
How to play Powers tab fits every screen without scrolling. Top-right buttons are now flat icons. No new Firebase rules. Upload index.html and sw.js (realmraid-v161).

## Update 111
Realm Village removed from the game, the home screen and the website pages. No new Firebase rules. Upload all files again (the website pages changed too) and sw.js (realmraid-v161).

## Update 112
Home screen: Online duel, Modes and Campaign now share one matching style. No new Firebase rules. Upload index.html and sw.js (realmraid-v161).

## Update 113
Home screen side buttons (Collection and Explore) now match the middle buttons, with gold line icons. No new Firebase rules. Upload index.html and sw.js (realmraid-v161).

## Update 114
Leaving any battle now returns to a clean home screen (no mode name, team-up line, day clock or victory confetti left behind). No new Firebase rules. Upload index.html and sw.js (realmraid-v161).

## Update 115
Sponsor offer reads "Buy | Sell | Exchange" on one line, top-bar sound button removed (Settings keeps it), music on by default. partners.json changed, so upload it with index.html and sw.js (realmraid-v161). No new Firebase rules.

## Update 116
iPhone: the full-screen button now shows the Add to Home Screen steps (Safari on iPhone cannot make web pages full screen), and pauses the battle first. Inside the Home Screen app the button is hidden. No new Firebase rules. Upload index.html and sw.js (realmraid-v161).

## Update 117
Smoother big battles in campaign, modes and online duels: heroes in large fights are drawn from pre-drawn animation pictures (small fights look exactly as before), fewer background layout checks during battle, reused impact sounds. No new Firebase rules. Upload index.html and sw.js (realmraid-v161).

## Update 118
Smoother big fights: automatic smooth mode (lighter fog, light rays, extra glows, weather), calmer shake and flash, caps on particles and damage numbers, steadier enemy movement in online duels, and an optional Frame rate counter in Settings. Upload index.html and sw.js (v155).

## Update 119
The sponsor tag no longer shows on the Victory / Defeat result screens. Upload index.html and sw.js (v156).

## Update 120
Page-speed fixes from the PageSpeed report: no layout shift while loading, and the background demo battle no longer runs behind the Rotate-your-device screen on phones. Upload index.html and sw.js (v157).

## Update 121
No screen shake or full-screen flash; FPS button in the in-game top bar; lighter drawing on phones (no colour filter on the canvas, lower sharpness cap, smooth mode starts earlier). Upload index.html and sw.js (v158).

## Update 122
Frame-rate info is now a very small plain-text readout under the full-screen button (only when switched on in Settings); the FPS button was removed from the game bar. Upload index.html and sw.js (v159).

## Update 123
Frame-rate counter removed everywhere. The Frozen Peaks map (aurora sky) now draws about 60% faster. Upload index.html and sw.js (v160).

## Update 124
Faster first screen: the small loading-screen styles now come first and the big stylesheet after it; config.js is built into index.html (no extra request); the consent text is a little smaller. Note: config.js is now copied into index.html when the site is built, so if you ever change config.js, ask for a rebuild. Upload index.html and sw.js (v161).
