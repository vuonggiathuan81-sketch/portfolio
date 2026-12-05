# Student Design Portfolio

A clean, responsive personal portfolio website for a student — built with plain HTML, CSS and JavaScript. No build step, no framework, no backend.

**Owner:** your-username · **Email:** you@example.com

## How to open it

Just open `index.html` in any browser — double-click it, or drag it into a browser window.

```bash
# from this folder, for example:
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows
```

There is nothing to install and nothing to build. The site works offline: it uses no external images and no CDN that is required to render (all icons are inline SVG, all visuals are CSS gradients).

## Sections

- **Hero / About** — introduction, focus areas, and a short bio
- **Skills** — HTML & CSS, JavaScript, UI/UX Design, Python, Git & GitHub, Branding, with level bars
- **Projects** — 3 sample projects with cards:
  1. Campus Events Page (Web Design, 2026)
  2. Study Timer (Tool, 2025)
  3. Student Club Identity (Branding, 2025)
- **Education** — timeline (APU Malaysia and earlier study)
- **Contact** — email / GitHub links and a working contact form

## Features

- Responsive layout (desktop, tablet, phone) with a mobile menu
- Dark / light toggle — remembered in `localStorage`, respects the system preference on first visit
- Smooth scrolling and active-section highlighting in the nav
- Contact form that validates name / email / message and shows a success message locally — no backend, nothing is sent anywhere (a demo copy is kept in `localStorage` only)

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole single-page site |
| `style.css` | All styling, light + dark themes, responsive rules |
| `script.js` | Theme toggle, smooth scrolling, mobile menu, contact form |
| `README.md` | This file |
| `LICENSE` | MIT License |
| `.gitignore` | Ignores OS / editor files and `node_modules` |

## Customise it

1. Edit the name, bio and contact details in `index.html` (search for `your-username` and `you@example.com`).
2. Replace the 3 sample projects in the `#projects` section with your own work.
3. Change the colours in `style.css` — the theme variables are at the top under `:root` and `[data-theme="dark"]`.
4. To publish: push this folder to a GitHub repo and enable GitHub Pages (branch `main`, folder `/ (root)`).

## License

MIT — see `LICENSE`.
