# Sakan website — rules for any Claude working here

Live site: https://sakan-tg.github.io/full-solution/ (GitHub Pages, repo `sakan-tg/full-solution`, branch `main`). Pushing to `main` publishes within ~1–2 minutes.

The owner is non-technical and speaks Egyptian Arabic. Reply in simple Egyptian Arabic, no jargon.

## Where things live
- `site-data.js` — **the only place** for prices, brochure links (Drive), "from our work" videos, 3D videos per size, WhatsApp number, POA folder. `index.html` and `handover-steps.html` read from it.
  - Keys: `fin` = تشطيب, `fur` = فرش, `app` = أجهزة, `full` = الباقة الكاملة. Sizes: `30`, `60`, `82`, `90` (apartments) and `100` (villa, two floors).
  - Full-package price is computed (fin+fur+app); there is no separate number for it.
  - A package with price `0` is hidden everywhere (tabs, calculator, Q&A). The villa `100` has finishing only for now; when the owner gives fur/app prices + brochures, set them in `site-data.js` and add furniture/appliance item lists for `'100'` in `SIZES` inside `index.html` (fields `fur`, `furSum`, `ac`, `heater`), then test.
  - `room3` = 3-rooms modification for 82/90 (extra per package). `analyticsId` = Google Analytics; `analytics.js` sends click events.
  - `driveFeed` = Apps Script web app (owner's account omniafriha.eltorkygroup, project "Untitled project", code in `tools/drive-feed/`). It lists photos in Drive folder "🌐 موقع سكن" (subfolders 01–09 = gallery categories, 10 = videos; only "anyone with link" files) and index.html adds them to the gallery on load. If it fails, the page keeps the embedded photos. New photos show within ~5 minutes (script cache).
  - `leadUrl` = Engaz CRM webhook (project Sakan, channel "Landing Page / Website"). `lead.js` shows a name+phone popup before any WhatsApp link on index.html, posts the lead there, then opens WhatsApp. It has a skip button and never blocks WhatsApp. Empty `leadUrl` turns the popup off. Engaz settings: Settings → More Integrations (`/leadgen/more`).
- `index.html` — main page. ~3 MB because ~70 images are embedded as base64 in one line (`var IMG={...}`). Never rewrite or regenerate this file; make small targeted edits only.
- `sales.html` — password-protected (encrypted blob). Do not edit unless the owner provides the source.
- `catalog.html`, `handover-steps.html` — standalone pages.
- `tools/check-site.ps1` — pre-publish checker.

## Hard rules
1. Never regenerate a whole page. Change only the lines needed.
2. Never remove or change a Drive link unless the owner asked for that exact change.
3. Before every push run: `powershell -ExecutionPolicy Bypass -File tools\check-site.ps1` — push only if it ends with "كله تمام". If a link shows `[مقفول]`, ask the owner to share it as "Anyone with the link".
4. Preview locally in the browser pane before pushing when layout/code changes (not needed for a pure number change).
5. Show the owner what changed (old → new) in plain Arabic, then commit with a clear message and push.
6. Delete temp/scratch files when done; never delete anything the site still uses.

## Common requests
- **Change a price**: edit the number in `site-data.js` → check → push.
- **New brochure PDF**: owner uploads to Drive. Find it with the Google Drive connector (search by name), make sure it's shared publicly, put `https://drive.google.com/file/d/<ID>/view` in `site-data.js` → check → push.
- **New video**: add an entry to `videos` in `site-data.js` (`title`, `sub`, `thumb` = an existing IMG key or an image URL, `url`).
- **New 3D video for a size**: set `video3d` for that size.

## Local folder
Brochures, photos and videos source files: `..\Sakan - منظم\` (00 البروشورات, 01..16 by room/type).
