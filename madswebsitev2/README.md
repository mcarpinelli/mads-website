# Madeline Carpinelli — Portfolio

A cinematic, video-forward portfolio site: full-bleed sizzle reel in the
hero, watchable director/editing reels, a visual grid of selected work, and
essays. Plain HTML/CSS/JS — no build step, no framework, no dependencies to
install. Open `index.html` in a browser and it works.

## Customize your content

### 1. Sizzle reel (hero background) → `assets/js/config.js`, `hero.src`
This is the video that plays behind your name on the homepage.
1. Export a short (30–90s), muted-friendly cut of your best work.
2. Compress it — aim under ~15–20MB so it loads fast (HandBrake, or
   `ffmpeg -i in.mp4 -vcodec h264 -crf 28 -an assets/video/sizzle.mp4`
   works well; audio track is optional since it autoplays muted).
3. Drop the file at `assets/video/sizzle.mp4` (the folder already exists),
   then set `hero.src: "assets/video/sizzle.mp4"` in `config.js`.
4. Optional: set `hero.poster` to a still image shown before the video loads.
5. Leave `hero.src` empty to keep the placeholder background instead.

A visitor can tap the sound button (bottom-right of the hero) to unmute —
autoplay-with-sound isn't allowed by browsers, so it always starts muted.

### 2. Full reels (director / editing) → `assets/js/config.js`, `reels`
Paste a YouTube or Vimeo URL into `reels.director.url` / `reels.editing.url`
(watch-page or share-link URLs both work). Leave blank to show a "not linked
yet" placeholder card instead of a broken embed.

### 3. Email & social links → `assets/js/config.js`
Edit `email` and the `social` array (`{ label, url }` pairs — IMDb, Vimeo,
Instagram, LinkedIn, etc).

### 4. Selected work (the visual grid) → `index.html`, `<section id="work">`
Each project is a `.work-card` block. Copy an existing one and edit the
title, role, and year. `data-roles` controls which filter chip
(director/producer/writer/editor) shows that card — space-separate multiple
roles, e.g. `data-roles="director editor"`. The tile color comes from one of
six `.work-card__tile--1` through `--6` classes — cycle through them, or
swap a tile's background for a real still frame later (see CSS comments in
`assets/css/style.css` under "Work grid").

### 5. Essays → `essays/*.html`
Each essay is its own HTML file sharing the same nav/footer. To add one:
1. Duplicate a file in `essays/`, e.g. `essays/on-working-fast.html`.
2. Replace the title, date, and paragraphs in `.essay-body`.
3. Add a matching row to `.essay-list` in `index.html` (`<section id="essays">`).

### 6. Bio, name, tagline → `index.html`
The hero name/role is near the top of `<section class="hero">`; the short
bio paragraph is in `<section class="about-strip">`. If you change the site
name, also update the `<title>` tags across `index.html`, `404.html`, and
each file in `essays/`, plus `SITE_CONFIG.name`/`tagline` in `config.js`.

## Design notes

- Type is monospace throughout (JetBrains Mono) as the site's one consistent
  "technical" signature; everything else — the hero video, the work grid,
  the quiet essay list — stays deliberately plain so the reel and the work
  carry the page.
- The hero video pauses automatically when scrolled out of view or when the
  browser tab is hidden, and respects `prefers-reduced-motion` (it won't
  autoplay at all for visitors who've asked for reduced motion).
- Accessibility: semantic HTML underneath the styling — a skip link, real
  headings, labeled controls, `aria-pressed` states on filters.

## Deploying to GitHub Pages

1. Push this repo to GitHub (already done if you're reading this from the repo).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`,
   pick the branch this content lives on (e.g. `main`) and folder `/ (root)`.
4. Save. GitHub will give you a URL like `https://<username>.github.io/<repo>/`
   within a minute or two.

No build step is required — GitHub Pages serves the static files directly.
Note: GitHub has a 100MB per-file limit and repos get slow above a couple
hundred MB, so keep the sizzle reel compressed. If you outgrow that, host
the video on Vimeo/YouTube (unlisted is fine) and point `hero.src` at a
direct file URL from a service that allows hotlinking, or swap the hero
`<video>` for a background embed.

## Adding your custom domain later

Once you buy a domain:

1. In **Settings → Pages**, enter your domain under **Custom domain**. This
   creates a `CNAME` file in the repo root — commit it.
2. At your domain registrar, add DNS records pointing at GitHub Pages:
   - For an apex domain (`example.com`): four `A` records pointing to
     GitHub's Pages IPs (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`).
   - For a `www` subdomain: a `CNAME` record pointing to `<username>.github.io`.
   - Full current instructions: <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site>
3. Once DNS propagates, check **Enforce HTTPS** in the Pages settings.

## Local preview

No server required — just open `index.html` in a browser. If you'd rather
run a local server (some browsers restrict video/module features on
`file://`), any static server works, e.g.:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.
