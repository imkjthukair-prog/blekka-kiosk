# Blekka screen-time kiosk (single iPad)

Visitors enter their daily Screen Time, see how many days a month and a year it adds up to, pick a goal they never had time for, and end on the booth offer with a QR code to the store.

This is the one-iPad version of the booth kiosk first built as a claude.ai artifact (iPad plus a TV view). It needs no login and no server, and keeps working if the Wi-Fi drops.

## Set up the iPad

1. Open the kiosk link in Safari, tap Share, then **Add to Home Screen**. Open it from the new بلكه icon so it runs full screen with no browser bars.
2. Go to Settings → Display & Brightness → Auto-Lock → **Never**, and keep the iPad plugged in.
3. Go to Settings → Accessibility → Guided Access, turn it on, then open the kiosk and triple-click the top or side button to lock the iPad to it.
4. Open the kiosk once while online. After that it also loads without internet.

## At the booth

- The home screen counts today's visitors, their average, the 10-hour club and the number freed, all saved on this iPad. The counts start fresh each day.
- When someone buys, hold the **مفرج عنهم اليوم** tile for one second to play the "تم الإفراج" screen and bell. A Bluetooth presentation clicker paired to the iPad does the same.
- If a visitor walks away midway, the kiosk returns to the start after 75 seconds.
- A goal typed under "شي ثاني" gets the general 20-hour estimate. Claude's custom estimate only ran inside claude.ai.

## Change prices or numbers

Edit the `CONFIG` block near the top of the script in `index.html` (prices, the 10-hour rule, the Saudi average). If you change `storeUrl`, regenerate the QR image too. Before publishing, raise the version in `sw.js` (`blekka-kiosk-v1` to `v2`) so the iPad drops its saved copy.
