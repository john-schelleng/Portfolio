# John Schelleng portfolio

Plain HTML/CSS/JS site (no frameworks, no build tools). The website is the `docs/` folder;
GitHub Pages serves it from `/docs` on the main branch.

- `docs/content.js` — page text, links, project details (titles, dates, photo ids, order). Edit here.
- `ProjectDescriptions.odt` — project write-ups. After editing it, run `update-text.ps1`.
- `docs/style.css` — look and feel; the color scheme is at the top.
- `docs/site.js` — builds the pages, photo lightbox and home slider.
- `docs/resume.pdf` — the résumé linked from the Contact page.
- `wix-originals/` — full-size photos (not uploaded to GitHub). After adding photos, run `resize.ps1`.

Run a script: right-click > Run with PowerShell, or
`powershell -ExecutionPolicy Bypass -File resize.ps1`

To view locally, open `docs/index.html` in a browser.
To add a project: put its photos in `wix-originals/` named by an 8-character id (e.g. `a1b2c3d4.jpg`), run `resize.ps1`,
add an entry to `projects` in `docs/content.js`, and add its write-up to the .odt.
