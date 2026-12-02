# CipherEdge static website

This is a plain HTML, CSS and JavaScript website. It does **not** require React, Node.js, npm, a build command or a local server for the basic preview.

## Open the website on your computer

1. Extract the ZIP into a normal folder.
2. Open the `cipheredge-static-site` folder.
3. Double-click `index.html`.
4. It should open in Chrome, Edge or Firefox.

The Google Fonts load from the internet. If you are offline, the site will use system fallback fonts.

## Add your 3–5 portfolio videos

1. Open `video-config.js` in Notepad or another text editor.
2. Find one of the four `url: ""` fields.
3. Paste your video URL between the quotation marks.
4. Save the file and refresh `index.html`.

Supported URLs:
- YouTube regular video or Unlisted URL
- YouTube Shorts URL
- Vimeo URL
- Direct `.mp4` URL hosted online

Example:
```js
url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
```

The player is embedded directly in the portfolio card. For YouTube Unlisted videos, anyone with the website link can watch the video; do not use Unlisted for confidential client footage.

## Update contact form destination

Open `script.js` and find `CIPHEREDGE_CONFIG` near the top.

Option A — email draft:
```js
contactEmail: "your-real-business-email@example.com",
```
When a visitor submits the form, their email app opens with the enquiry filled in. They still need to press Send. This does not send automatically from the website.

Option B — Formspree:
```js
formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
```
Create a form at https://formspree.io/ and paste its endpoint. The website will POST the form data to that endpoint.

Do not leave a fake email or endpoint in the config.

## Add social links

In `script.js`, set actual URLs in `instagramUrl` and `xUrl` when you have them. The footer currently uses labelled placeholders rather than dead links.

## Publish free with Cloudflare Pages

The static folder can be deployed as a static site:

1. Create a GitHub repository and upload the files in this folder to the repository root.
2. Create/sign in to Cloudflare: https://dash.cloudflare.com/
3. Open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
4. Select the GitHub repository.
5. Choose **None** for framework preset.
6. Leave the build command blank.
7. Set the build output directory to `/` or `.` (whichever the dashboard accepts for the repository root).
8. Deploy.

The generated `*.pages.dev` address will be public.

## Files

- `index.html` — page content and structure
- `styles.css` — styling, responsive breakpoints and typography
- `script.js` — navigation, animations, filters and contact form behaviour
- `video-config.js` — easy-to-edit portfolio video details
- `favicon.svg` — temporary CE browser icon

## Brand styling

- Headings: Space Grotesk
- Body: DM Sans
- Dark charcoal/black backgrounds
- Restrained electric blue and violet highlights

The logo shown is a temporary monogram-style placeholder, not a replacement for your official logo. Replace it with your supplied asset when you have the logo file ready.
