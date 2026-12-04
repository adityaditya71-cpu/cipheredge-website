# CipherEdge Static Website

Plain HTML, CSS and JavaScript static website designed for GitHub + Cloudflare Pages. No build step, framework, or Node.js required.

## Design System (Editorial Creative Studio)

* **Palette:** Warm ivory (`#F2F0E9`), Deep ink (`#171815`), Muted olive (`#77816A`), Warm stone (`#D8D4C9`)

* **Typography:** Newsreader (headings) + Inter (body & interface)

* **Logo:** `favicon.svg` (metallic-silver geometric CE mark with electric-purple slash; swap this file when your final official logo asset is ready)

## Add Your 5 Portfolio Videos (and Optional Hero Reel)

Open `video-config.js` and paste your video URLs into the `url` fields:

* YouTube regular or Unlisted URL (`https://www.youtube.com/watch?v=...`)

* YouTube Shorts URL (`https://www.youtube.com/shorts/...`)

* Vimeo URL (`https://vimeo.com/...`)

* Direct `.mp4` URL

You can also add an optional `thumbnail` image path/URL for each clip so visitors see a real frame before clicking Play, and an optional showreel or still frame in `CIPHEREDGE_HERO`.

## Contact Form & Social Links

Open `script.js` and edit `CIPHEREDGE_CONFIG` at the top:

* `formEndpoint` is already connected to `https://formspree.io/f/mqpbzbpe`

* Fill in `contactEmail`, `instagramUrl`, `xUrl`, and `linkedinUrl` whenever ready—they will automatically appear in the Contact section and Footer.

## Deploy via GitHub + Cloudflare Pages

Upload all 6 files (`index.html`, `styles.css`, `script.js`, `video-config.js`, `favicon.svg`, `README.md`) to the root of your GitHub repository. Cloudflare Pages will detect the commit and redeploy automatically.