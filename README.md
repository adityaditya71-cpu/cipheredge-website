CipherEdge website

A plain HTML, CSS and JavaScript site. No React, Node.js, npm or build step. It works on Cloudflare Pages exactly as before.

Preview on your computer

Double-click index.html. It opens in Chrome, Edge or Firefox. Google Fonts (Newsreader and Inter) load from the internet; offline, the site falls back to system fonts.

Page structure
Hero – headline, one line of explanation, two links
Selected work – five playable video slots
Services – three services
Approach – three steps
About – who CipherEdge is and who it helps
Contact – three short FAQs and the enquiry form
Connect the contact form (Formspree)
In Formspree, open your form and copy its URL. It looks like https://formspree.io/f/abcd1234.
Open script.js and find formEndpoint at the top.
Paste the URL between the quotes:
js
formEndpoint: "https://formspree.io/f/abcd1234",
Save, commit to GitHub, and Cloudflare Pages redeploys automatically.
Send a test enquiry from the live site. Formspree may ask you to confirm your email on the first submission.

The Formspree URL is safe to keep in the file; it is designed to be public.

If formEndpoint is empty, you can set contactEmail instead. The visitor's email app then opens with the enquiry filled in, and they press Send themselves.

Add your videos

Open video-config.js. There are five slots plus an optional hero video.

Paste a YouTube (public or unlisted), YouTube Shorts, Vimeo or direct .mp4 link into url: "".
Slots left empty show a quiet "Clip coming soon" frame.
The hero video is optional. Leave its url empty and the headline simply spans the full width.
You can change each slot's title, tag and description in the same file.

Suggested slots: podcast clip, business/educational edit, founder content, hook and storytelling, before and after.

Unlisted YouTube videos can be watched by anyone with the link. Do not use them for confidential client footage. Only show work you own or have permission to display.

Social links and email

In script.js, fill in instagramUrl, xUrl and (optionally) contactEmail. Footer links appear only when a value is set, so there are never dead links.

Logo

favicon.svg is used as the logo in the header, footer and browser tab. If you have your official logo as an SVG or PNG, replace favicon.svg with it (keep the same file name), or tell me and I'll wire in a new file name. For the best result on the ivory background, use a version of the logo with its own dark tile, as the current file has.

Publish on Cloudflare Pages

Upload these files to the root of your GitHub repository. Framework preset: None. Build command: blank. Output directory: /. Every commit redeploys the site.

Files
index.html – page content
styles.css – design (ivory, ink, olive and stone palette; Newsreader and Inter)
script.js – navigation, videos, contact form, footer links
video-config.js – your video links and captions
favicon.svg – logo and browser icon
