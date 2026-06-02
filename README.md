# Sei Pronto Taxi — website

A fast, mobile-first one-page site so customers can call, WhatsApp,
follow on Instagram/Facebook, get directions, scan a QR code, and
save the contact — all with one tap. Albanian / Italiano / English.

---

## 1. Edit your details (the only file you normally touch)

Open **`js/config.js`** in any text editor and change the values
between the quotes. Each line has a comment explaining it.

The most important ones:

| Setting        | What it is                                              |
|----------------|---------------------------------------------------------|
| `phoneDisplay` | The number shown on screen (`+355 68 912 2222`)         |
| `phoneIntl`    | Full number, digits only (`355689122222`) — for Call    |
| `whatsappIntl` | WhatsApp number, digits only — currently same as phone  |
| `instagramUrl` | Full link to your Instagram page                        |
| `facebookUrl`  | Full link to your Facebook page                         |
| `mapsUrl`      | Google Maps link (see step 3)                           |
| `defaultLang`  | `"sq"` Albanian / `"it"` Italian / `"en"` English       |
| `siteUrl`      | Leave `""` — the QR auto-points to wherever it is hosted |

To reword any text (slogan, buttons), edit **`js/i18n.js`**.

> ⚠️ Keep the quotes `"..."` and the commas. Only change the text
> inside the quotes.

---

## 2. Add your taxi photos

1. Put your photos in the **`images/`** folder.
2. Name them `taxi-1.jpg`, `taxi-2.jpg`, `taxi-3.jpg`
   (this overwrites the placeholder images).
3. Want more? Add the filenames to the `gallery` list in `js/config.js`.

Missing photos are skipped automatically — the page never breaks.

---

## 3. Set your location button

1. Open **Google Maps**, search your taxi base or city.
2. Press **Share → Copy link**.
3. Paste that link into `mapsUrl` in `js/config.js`.

---

## 4. Upload to Hostinger

In Hostinger: **hPanel → File Manager → `public_html`** (or use FTP).
Upload **only these** items into `public_html`:

```
index.html
css/        (whole folder)
js/         (whole folder)
assets/     (whole folder)
images/     (whole folder)
```

**Do NOT upload** these (they are only build tools, not the website):
`node_modules/`, `package.json`, `package-lock.json`,
`*.mjs` files, `logo-page-1.png`, the original `.pdf`, `README.md`.

That's it — open your domain and the site is live. The QR code on
the page automatically points to your live address, so anyone who
scans it lands on this contact page.

---

## 5. Test it on your computer first (optional)

You have Node.js installed, so from this folder run:

```
node serve.mjs
```

Then open **http://localhost:8123** in your browser.
Press `Ctrl + C` in the terminal to stop it.

---

## Regenerating the logo / placeholders (only if needed)

The logo was extracted from `TAXI   flori  puka logo.pdf` with a
transparent background. To rebuild the image assets:

```
node extract-logo.mjs       # PDF -> logo-page-1.png
node process-logo.mjs       # -> assets/logo.png, mark.png, favicon.png
node make-placeholders.mjs  # -> images/taxi-1..3.jpg placeholders
```

---

## What's included

- **Hero** with your logo, slogan, 24/7 badge, big **Call now** button
- **One-tap tiles**: Call, WhatsApp, Instagram, Facebook, Find us
- **Save contact** button (downloads a phone contact card / vCard)
- **Auto QR code** + a **Download QR** button (to print on cars/cards)
- **Taxi photo gallery**
- **Language switcher**: Shqip · Italiano · English (remembers choice)
- Works offline-safe (no external libraries loaded from the internet)
