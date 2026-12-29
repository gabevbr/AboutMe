# Gabriel Ribeiro — About Me Website

A responsive, single-page personal website built from Gabriel's 2026 resume.

**Live site:** https://gabevbr.github.io/AboutMe/ · **Repo:** https://github.com/gabevbr/AboutMe

## The shareable file: `index.html`

**`index.html` is one fully self-contained HTML file.** Everything it needs is embedded inside it:

- **Images as base64 data URIs** — hero portrait, University at Buffalo icon, Queens College logo, and favicon
- **CSS inlined** in a `<style>` block
- **JavaScript inlined** in a `<script>` block
- **Fonts embedded** as base64 `@font-face` data URIs (Fraunces + Inter)

There are no sibling files, no CDNs, and no network requests. Email `index.html`, drop it in a chat, open it offline, or host it anywhere — it renders exactly the same. It is ~309 KB.

## Sections

1. **About Me** (`#about`) — resume portrait, headline, tagline, the profile excerpt from the resume, and contact shortcuts.
2. **Education** (`#education`) — dedicated section with the official University at Buffalo and Queens College logos, degrees, years, and a note about starting at Queens College before transferring to UB to complete the bachelor's degree.
3. **Experience** (`#experience`) — timeline of all three roles and every bullet from the resume.
4. **Portfolio, Certifications & Skills** (`#portfolio`) — live links, certifications/recognition, and skills.
5. **Contact** (`#contact`) — email, phone, LinkedIn, and location.

## Project structure

```
AboutMe/
├── index.html            ← THE WEBSITE — self-contained single file (share this one)
├── build_standalone.py   ← rebuilds index.html from source/
├── LICENSE               ← MIT (code & design only — see License below)
├── README.md
├── .gitignore            ← ignores .DS_Store, local preview/, .env*, logs
├── .nojekyll             ← lets GitHub Pages serve files without Jekyll
└── source/               ← editable multi-file version
    ├── index.html        ← all page content
    ├── styles.css        ← design tokens, layout, responsive rules
    ├── script.js         ← mobile nav, scroll reveal, active nav highlight
    └── assets/
        ├── favicon.svg
        ├── fonts/        ← Fraunces + Inter (latin subsets, base64-embedded at build)
        ├── img/
        │   └── gabriel-ribeiro.jpg   ← photo extracted from the resume PDF
        └── logos/
            ├── ub_mark.svg             ← University at Buffalo interlocking "UB" mark
            ├── ub_logo.svg             ← full University at Buffalo logo (reference only)
            └── queens_college_logo.png ← Queens College wordmark
```

Reference screenshots (`preview/desktop-full.png`, `preview/mobile-full.png`) are kept locally on this Mac and are currently excluded from the repo via `.gitignore`.

## Editing content

1. Edit files in `source/`:
   - `source/index.html` — text, links, sections (marked with comments like `<!-- ══ PORTFOLIO LINKS ══ -->`).
   - `source/styles.css` — colors, fonts, spacing, shadows (CSS variables at the top under `:root`).
2. Rebuild the single-file site:

   ```bash
   python3 build_standalone.py
   ```

   This rewrites `index.html` with the updated content and re-embeds every asset.
3. Open `index.html` to preview (just double-click it).

`source/index.html` can also be opened directly during development — it loads `source/styles.css`, `source/script.js`, and `source/assets/`.

**Note on social previews:** `og:image` cannot be a data URI, so the build removes the local `og:image` path and leaves a comment in the `<head>`. Once a custom domain is connected, add an absolute `og:image` URL in `source/index.html` and rebuild.

## Current links

| Card | URL |
| --- | --- |
| LinkedIn | https://www.linkedin.com/in/gabriel-ribeiro-307245344/ |
| GitHub | https://github.com/gabevbr |
| My Farm Advisor (project) | https://my-farm-advisor.world-building-advisor.com/ |

Contact: rigavillasb@gmail.com · 347-891-8003 · Queens, New York, NY

## Hosting & custom domain

- Hosted with **GitHub Pages** from the `main` branch root → https://gabevbr.github.io/AboutMe/
- Because `index.html` is self-contained, the site also works on any other static host by uploading that single file.
- **Custom domain (later):** Settings → Pages → Custom domain. GitHub adds a `CNAME` file to the repo; at your registrar, point the apex domain to GitHub Pages' A records and `www` to `gabevbr.github.io` (CNAME), then enable **Enforce HTTPS**.

## License

The code and design in this repository (HTML, CSS, JavaScript, and the build script) are released under the [MIT License](LICENSE).

**Not covered by the MIT License — all rights reserved:**

- The portrait photograph of Gabriel Ribeiro (`source/assets/img/gabriel-ribeiro.jpg` and its embedded copy)
- The resume content, biography, and other personal text
- The University at Buffalo and Queens College names, logos, and wordmarks, which belong to their respective institutions and appear here only to identify the schools attended

Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Inter](https://fonts.google.com/specimen/Inter) are embedded latin subsets under the SIL Open Font License.
