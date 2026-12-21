# Partners: how it works

Realmraid has no ads and no purchases. Money comes from local businesses who pay to be listed as partners.

## Add or remove a partner (no game update needed)
Edit `partners.json` on your site and upload it. Players see changes within minutes.
```
{ "contact": "you@yourdomain.com",
  "partners": [
    { "name": "Business name", "category": "Jewellery", "tagline": "One short line",
      "offer": "10% off with code REALM", "url": "https://their-site.com", "expires": "2027-03-31" } ] }
```
- `expires` (optional): the listing hides itself after this date, so a missed renewal needs no work.
- `active: false` hides a listing without deleting it.
- Only http(s) links are accepted. Up to 24 partners.
- `contact`: your email, shown to people who want to become a partner. Leave it empty to hide.
- See `partners.sample.json` for a full example. Do not publish the sample partner.
With no partners, the game shows no Partners button at all. The first partner makes it appear.

## Where partners show
- In the game: a "Partners" button on the title screen, a partner line on larger screens, and a Partners screen with Visit buttons.
- On the site: the Partners page (partners.html, in the menu), which also explains how to become a partner.
- Links are marked as sponsored. Each listing says "Sponsored listings" so players know. Keep it that way.

## Proof for partners (optional)
Set a Google Analytics ID in `config.js` (analytics.ga4). It then records `partner_click` with the partner name, so you can show each partner how many players opened their link.

## Money side (suggestions)
- Start with 2-3 businesses you know. Offer the first month free.
- Charge a flat monthly fee that suits a small shop, and renew by changing the `expires` date.
- Agree in writing what they get and the dates. Keep a simple invoice record, and ask an accountant about GST and tax.
- Only list businesses you trust. Players will assume you vouch for them.

## Update: full-row partner cards (max 4)
- Only the first 4 live partners show. Mark one with "title": true to make them the Title partner (gold card, plus a badge at the top of the home screen).
- New fields: "logo" (https:// link or a file in the partners/ folder, square PNG about 256px), "social" with any of instagram, facebook, x, youtube, whatsapp, linkedin, telegram (full https links).
- The old bottom partner line on the home screen is gone. Home shows only the Partners button, plus the Title partner badge when one is set.
- Keep partners.json empty until you sign someone: nothing shows then.

## Update: layout v2
- Partners screen is a 2 x 2 grid of cards that always fits the screen with no scrolling. Empty slots show a "Your brand here" card that links to your contact email, so every visit advertises that spots are open.
- The Title partner shows on the home screen as a "Presented by" line with their logo and name, and gets a gold "Title partner" card in the grid.
- Logos should be square (PNG or SVG, about 256 px, on a white or transparent background); they show in a round gold-ringed frame.

## Update: sponsors layout v3
- Home screen: one small line at the top, "TITLE SPONSOR - (logo) Name"... now reads "EXCLUSIVE SPONSOR - (logo) Name". Tap it to open the Our sponsor page.
- Our sponsor page: ONE big box for the one and only sponsor of Realmraid, then Back. No scrolling. If the list is empty it shows a "Sponsor spot is open" card that links to your contact email. Only the first listing in partners.json is ever shown.

## Sponsors now live (placeholders)
partners.json now holds sponsors: three placeholders: ChaiPeak, RealRealm and Demo Jewel. The Title sponsor spot is open (it shows "Title sponsor spot is open" until you add a listing with "title": true). Their websites point to example.com and their social buttons to each platform's home page until you send real links. Logos are simple placeholder files in the partners/ folder: replace each file with the real logo (same name) or change the "logo" value. To change anything, edit partners.json only. To switch sponsors off, set "partners": [].


## Sample sponsors (current state)
There is now only ONE sponsor slot. It holds a "sample": true placeholder ("Sample Sponsor", no buttons or links). To sell it, replace that entry with the real sponsor (name, category, tagline, offer, url, logo, social) and delete "sample": true. Extra entries are ignored.
