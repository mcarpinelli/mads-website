# Madeline Carpinelli — Portfolio

A terminal-themed portfolio site: director/editing reel, film credits, and
essays. Plain HTML/CSS/JS — no build step, no framework, no dependencies to
install. Open `index.html` in a browser and it works.

## Customize your content

Everything you need to change lives in a few predictable places:

### 1. Reel, email, and social links → `assets/js/config.js`
Open this file and edit the values:
- `email` — your contact email
- `social` — array of `{ label, url }` links (IMDb, Vimeo, Instagram, LinkedIn, etc.)
- `reels.director.url` / `reels.editing.url` — paste a YouTube or Vimeo link
  (either a `youtube.com/watch?v=...`, `youtu.be/...`, or `vimeo.com/...` URL
  works). Leave blank to keep the "not linked yet" placeholder card.

### 2. Film credits → `index.html`, `<section id="credits">`
Credits are plain HTML table rows grouped under headings (Feature Films,
Short Films, Documentary, Commercial & Branded — add or remove groups
freely). Copy an existing `<tr>` and edit the text. The `data-roles`
attribute controls which filter buttons (director/producer/writer/editor)
show that row — space-separate multiple roles, e.g. `data-roles="director editor"`.

### 3. Essays → `essays/*.html`
Each essay is its own HTML file using the same page chrome. To add one:
1. Duplicate an existing file in `essays/`, e.g. `essays/on-working-fast.html`.
2. Replace the title, date, and paragraphs in `.essay-body`.
3. Add a matching card to the `.essay-grid` in `index.html` (`<section id="essays">`)
   linking to your new file.

### 4. Bio, name, location → `index.html`, `<section id="about">`
Edit the heading, role line, and bio paragraph directly. If you change the
site name, also update `<title>` tags across `index.html`, `404.html`, and
each file in `essays/`, plus `SITE_CONFIG.name` in `config.js` (used by the
boot animation and the interactive console).

## Design notes

- **Themes**: the `theme:` button in the top nav cycles three color schemes
  (phosphor green, amber, and a neutral mono theme). Choice persists via
  `localStorage`. Add/adjust themes by editing the `[data-theme="..."]`
  blocks at the top of `assets/css/style.css`.
- **Boot animation**: the terminal-style intro on the homepage plays once
  per browser session and respects `prefers-reduced-motion`.
- **Interactive console**: the "open terminal" button in the bottom-right is
  a small command interpreter (`help`, `whoami`, `cd <section>`, `theme`,
  etc.) for flavor — it's optional and everything it can do is also reachable
  through normal links, so the site works fully with JavaScript disabled.
- Accessibility: real semantic HTML underneath the terminal styling (proper
  headings, a skip link, labeled controls, `aria-pressed`/`aria-expanded`
  states, reduced-motion support).

## Deploying to GitHub Pages

1. Push this repo to GitHub (already done if you're reading this from the repo).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`,
   pick the branch this content lives on (e.g. `main`) and folder `/ (root)`.
4. Save. GitHub will give you a URL like `https://<username>.github.io/<repo>/`
   within a minute or two.

No build step is required — GitHub Pages serves the static files directly.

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
run a local server (some browsers restrict `fetch`/module features on
`file://`), any static server works, e.g.:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.
