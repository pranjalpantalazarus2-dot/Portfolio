# Pranjal Panta — Portfolio

A clean, fast, professional personal portfolio for **Pranjal Panta** — Network Engineer & Cybersecurity Enthusiast.

Plain HTML + CSS + JavaScript. No frameworks, no build step, no dependencies to install. Deploy it anywhere static.

---

## Quick start

Open `index.html` in a browser — that's it.

To preview with a local server (recommended, so relative paths behave exactly like production):

```powershell
# from this folder
python -m http.server 5500
# then open http://localhost:5500
```

---

## Folder structure

```
Portfolio website/
├── index.html                  # All page content (semantic HTML)
├── css/
│   └── styles.css              # Design tokens, themes, components, responsive
├── js/
│   └── main.js                 # Theme, nav, form, terminal, animations
├── assets/
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── fonts/                  # self-hosted Inter + JetBrains Mono (woff2)
│   └── img/
│       ├── og-cover.png        # Social share preview (1200×630)
│       ├── profile.jpg         # Profile photo (used in the hero avatar)
│       ├── blog/               # cover images for the three blog cards
│       └── projects/           # ← add your project screenshots here
│           ├── three-tier-network.png
│           ├── web-enumeration-tool.png
│           ├── asa-firewall.png
│           ├── enterprise-networking-mini.png
│           ├── file-encryption-tool.png
│           ├── password-manager.png
│           └── *.svg           # built-in fallback covers
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── netlify.toml                # Security + cache headers for Netlify
└── README.md
```

---

## Things to add / customize

### 1. Profile photo
Your photo is already in place at **`assets/img/profile.jpg`** (768×960, 4:5 portrait) and shows as the big rounded portrait card in the hero.

- To change it later, replace that file with another 4:5 portrait photo (≈ 760×950 px or larger).
- If the file is missing, the "PP" monogram is shown automatically — nothing breaks.

### 2. Project screenshots
Save each screenshot (16:10, e.g. **1280×800**) into `assets/img/projects/` using these exact names:

| Project | File name |
|---|---|
| Three-Tier Enterprise Network | `three-tier-network.png` |
| Web Enumeration Tool | `web-enumeration-tool.png` |
| Cisco ASA Firewall | `asa-firewall.png` |
| Enterprise Networking Mini | `enterprise-networking-mini.png` |
| File Encryption Tool | `file-encryption-tool.png` |
| Password Manager | `password-manager.png` |

If a PNG is missing, the matching `.svg` cover is shown automatically, so the layout never looks broken.

> Want a different file name or extension? Change the `src` in `index.html` (search for the project title) and keep the `onerror` fallback.

### 3. Contact form (live — Web3Forms)

The form is wired to **[Web3Forms](https://web3forms.com)** and is **already configured**. Every valid **Send Message** submission is emailed straight to `pingpranjalpanta@gmail.com` — no mail app needed on the visitor's side.

```html
<meta name="web3forms-key" content="f1e477e7-a6ca-4e54-b489-d3500fca7419" />
```

- Form name in the Web3Forms dashboard: **Portfolio Contact Form** (free plan: 250 submissions/month).
- The access key is a *public* key, so it is safe to keep in the HTML.
- To manage submissions or change the receiving inbox: log in at **https://app.web3forms.com** with `pingpranjalpanta@gmail.com` → **Submissions**.
- If the key is ever removed/cleared, the form falls back to opening the visitor's email app with the message pre-filled — it never pretends to send.
- Spam protection: a hidden `botcheck` honeypot is sent with every submission; Web3Forms filters bots server-side.

The form layout follows the original design: **First name · Last name · Email address · Phone number (optional) · Select a topic… (Internship or job opportunity / Networking project / Cybersecurity / consulting / Speaking or collaboration / Something else) · Tell me about your project…** with a green **Send Message** button. Placeholders are used visually, with screen-reader-only labels for accessibility.

### 4. Experience section (removed for now)
The Experience section was removed from the page at your request (the timeline CSS is still in `css/styles.css` under "8b. Experience timeline" if you want to bring it back later). The roles that were there: **L2 Network Engineer** at TREXIF INCORPORATION (Sep 2026 – Nov 2026 · 3 mos · Full-time · On-site) and **L1 Network Support Engineer | Fiber Optic Technician** at CyberSathy IT & Technology Pvt LTD (Sep 2025 – Jan 2026 · 5 mos · Part-time).

---

## Contact details used on the site

These live in a few consistent places — update them all if anything changes:

- **Email:** `pingpranjalpanta@gmail.com`
  - `<meta name="contact-email">` in `index.html`
  - visible text + `mailto:` links in the hero, contact section, JSON-LD, and the form's email fallback
- **Phone / WhatsApp / Viber:** `+977 9861490159`
  - `tel:+9779861490159`, `wa.me/9779861490159`, `viber://chat?number=%2B9779861490159`

> Heads-up: your original code had two different emails and two different phone numbers. The site now uses `pingpranjalpanta@gmail.com` and `+977 9861490159` everywhere — update the values above if anything changes.

---

## Deploying

Before deploying, replace **`https://pranjalpanta.github.io/`** with your real URL in:
`index.html` (canonical + Open Graph + JSON-LD), `robots.txt`, `sitemap.xml`.

### GitHub Pages
```powershell
git init
git add .
git commit -m "Rebuild portfolio"
git branch -M main
git remote add origin https://github.com/pranjalpanta/YOUR-REPO.git
git push -u origin main
```
Then on GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save.**

### Netlify
- Drag and drop this folder onto **https://app.netlify.com/drop**, or
- Connect the GitHub repo — build command: *(leave empty)*, publish directory: `.` (already set in `netlify.toml`).

### Vercel
- Import the GitHub repo → Framework preset: **Other** → Build command: *(empty)* → Output directory: `.` → Deploy.

---

## What's inside

- **Dark-first design** matching the original look (GitHub-dark palette, mint `#3ddc97` accent, glowing "P" logo, nav: About · Skills · Projects · Certifications · Blogs · Contact, "Hire me" CTA, hero with Get in touch / WhatsApp / Viber and the big portrait photo card), plus a matching **light mode** via the header toggle (remembered in `localStorage`, no flash on load). The Experience section was removed for now.
- **Loading screen** — 15 colourful equaliser bars forming a valley shape with "Loading..." underneath (matching the reference), shown briefly on page load and faded out automatically (also disappears after 3.5 s at most if the load event is slow; animation skipped in `prefers-reduced-motion`).
- **Fully responsive** — mobile slide-down menu, card grids collapse cleanly, no horizontal scroll.
- **Accessible** — skip link, semantic landmarks, visible focus rings, labelled inputs, `aria-*` states, keyboard-friendly terminal, honours `prefers-reduced-motion`.
- **Fast & self-contained** — zero libraries, no CDN calls; inline SVG icon sprite; self-hosted Inter + JetBrains Mono variable fonts; local blog cover images; lazy-loaded images.
- **Working contact form** with validation, spam honeypot and clear success/error states.
- **Interactive terminal** — `help`, `about`, `skills`, `projects`, `certs`, `contact`, `quiz` (shuffled answers), `quote`, `uptime`, `history`, `clear`.
- **SEO ready** — canonical, Open Graph/Twitter cards with `assets/img/og-cover.png`, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, web manifest.

## Terminal commands

| Command | What it does |
|---|---|
| `help` | List all commands |
| `about` / `skills` / `projects` / `certs` / `contact` | Quick info |
| `quiz` | 6-question Cisco CLI quiz (type `exit` to quit) |
| `quote` | Random security quote |
| `uptime` / `history` / `clear` | Session info / command history / clear screen |

`↑` / `↓` browse history. The hint chips under the prompt run commands with one click.

## License

Personal project — content and branding © Pranjal Panta. Feel free to reuse the code structure for your own portfolio.
