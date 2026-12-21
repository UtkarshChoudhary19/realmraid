REALMRAID LAUNCH KIT
====================
index.html            the game (single file)
manifest.webmanifest  makes it installable (landscape, fullscreen)
sw.js                 offline support (change V in sw.js on every release)
icons/                192, 512, maskable 512, and 1024 (App Store / Play icon)
privacy.html          TEMPLATE privacy policy - fill in the [BRACKETS], have it reviewed
store/                screenshots (1920x1080 for Google Play, 2796x1290 for iPhone) + Play feature graphic
store-listing.txt     draft store text

1) PUT IT ON realmraid.com WITH GOOGLE SIGN-IN
- Follow GUIDE.md in this folder, step by step (Firebase Hosting + Google sign-in + cloud save, all on the free plan).
- config.js holds your Firebase keys. firebase.json and firestore.rules are ready to deploy.
- HTTPS is required for install + offline; Firebase Hosting provides it automatically.

2) GOOGLE PLAY (Android)
- Make a Play Console account (one-time fee, about $25). Personal accounts created after 13 Nov 2023 must run a closed test with
  at least 12 testers opted in for 14 days in a row before applying for production. Organisation accounts are exempt but need a D-U-N-S number.
- Wrap the game with Capacitor (commands below), build a signed .aab in Android Studio, upload it to a closed test first.
- Fill in: Data safety form, content rating questionnaire, privacy policy URL, target audience, store listing (use store/ files).
- Lock to landscape: in android/app/src/main/AndroidManifest.xml set  android:screenOrientation="sensorLandscape"  on the activity.

3) APP STORE (iPhone / iPad)
- Apple Developer Program: 99 USD per year (in India you enrol through the Apple Developer app).
- You need Xcode to build (a Mac, or a cloud Mac service such as Codemagic / GitHub Actions macOS runners).
- Lock to landscape in Xcode: Info > Supported interface orientations = Landscape Left + Landscape Right only.
- Apple guideline 4.2 rejects "repackaged websites". A bundled, offline, full-screen game is far safer than a thin wrapper, but add a few
  native touches (haptics on button taps, Game Center or Play Games sign-in, local notifications for daily rewards).
- Prepare: App Privacy answers, age rating, screenshots (store/apple_*), a demo/review note, support URL.

CAPACITOR QUICK START
  mkdir realmraid-app && cd realmraid-app && npm init -y
  npm i @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios @capacitor/haptics @capacitor/status-bar @capacitor/screen-orientation
  npx cap init Realmraid com.realmraid.game --web-dir=www
  mkdir www      (copy index.html, config.js, manifest.webmanifest, sw.js, icons/ into www/)
  NOTE: Firebase's popup sign-in does not work inside a store-app WebView. For the Play Store / App Store builds add a native Google sign-in
  plugin (for example @capacitor-firebase/authentication). The web version on realmraid.com is not affected.
  npx cap add android && npx cap add ios && npx cap sync
  npx cap open android     (Build > Generate Signed Bundle)
  npx cap open ios         (Product > Archive > Distribute)
- For store builds, self-host the fonts (the game falls back to system fonts, but the look is better with them):
  npm i @fontsource/bungee @fontsource/rubik, copy the font files into www/ and replace the Google Fonts <link> in index.html.

BEFORE YOU SUBMIT (see the checklist in the chat message too)
- Test on real phones and tablets (low-end Android especially).
- Do a trademark/name search for "Realmraid".
- Do not use the word "NFT" in store listings: the cards are in-game collectibles, not blockchain tokens.

LIVE TRIAL: read GO-LIVE-CHECKLIST.md first. Run fill_privacy.py once. Upload .htaccess too if you use Apache/cPanel hosting.
