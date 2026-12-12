# Nikkah Invitation — Irfan Khan I & Naziya Begum A

A premium, mobile-first digital Muslim wedding invitation website celebrating the Nikkah & Valima of **Irfan Khan I** and **Naziya Begum A** on **Thursday, 14 January 2027** at **Sri Selvavinayagar Mahal, Shenbakkam, Vellore, Tamil Nadu**.

## Tech Stack
- **React 19** + **Vite 6** + **TypeScript**
- Custom CSS theme extracted from the lavender, ivory, plum, and antique-gold reference palette
- Custom inline SVG Islamic art & animated Muslim bride and groom illustrations
- Built-in Web Audio API gentle ambient wedding melody with explicit user-initiated playback and mute/unmute control

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deployment (Cloudflare Pages / Workers Static Assets)
1. Connect the `Waseem0718/Nikkah-Invitation` GitHub repository in Cloudflare.
2. Set **Build command** to `npm run build`.
3. Set **Build output directory** to `dist` (or use `wrangler.jsonc` for Workers Static Assets).
4. Deploy from your target branch.

## Private Google Sheet Setup for Relatives' Duas
To collect relatives' Dua Lantern wishes privately in a Google Sheet:
1. Create a new Google Sheet with headers in Row 1: `Timestamp`, `Guest Name`, `Dua / Wish`.
2. Open **Extensions → Apps Script**, paste the snippet below, and click **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*):
   ```javascript
   function doPost(e) {
     var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     var data = JSON.parse(e.postData.contents);
     sheet.appendRow([new Date(), data.guestName || 'Anonymous', data.wish || '']);
     return ContentService.createTextOutput('OK');
   }
   ```
3. Copy the Web App URL and add it in Cloudflare under **Settings → Build → Variables** as:
   `VITE_DUA_SHEET_WEBHOOK_URL` = `<your-web-app-url>`
4. Redeploy—every released dua lantern will now appear privately in your Google Sheet!
