# Rohin Vaidya - Portfolio Website

Personal portfolio built with plain HTML, CSS, and JavaScript. No build step or frameworks.

Live site: https://rohinvaidya.github.io

## Pages

- `index.html` - Hero, highlight metrics, About, Featured Work, What I Do, Contact
- `skills.html` - Technical skills by category
- `experience.html` - Experience timeline (Oracle Financial Services, Connyct, UMD GDSC)
- `education.html` - Education timeline
- `projects.html` - Full project list with links

## Features

- Responsive layout with a mobile navigation menu
- Dark theme by default with a light-mode toggle (preference saved in `localStorage`)
- Scroll-in animations, disabled automatically for visitors who prefer reduced motion
- Project cards show hover links on desktop and a visible links row on touch devices
- Open Graph and canonical tags on every page for link previews

## Tech Stack

- HTML5, CSS3 (Grid and Flexbox), vanilla JavaScript
- Font Awesome icons
- Google Fonts (Poppins)

## Project Structure

```
rohinvaidya.github.io/
├── index.html
├── skills.html
├── experience.html
├── education.html
├── projects.html
├── styles.css
├── script.js
├── web/
│   └── images/
│       ├── app/        # favicon and branding
│       ├── photos/     # profile photo
│       ├── projects/   # project images (SVG and PNG)
│       └── services/   # legacy service icons (no longer used)
└── .github/workflows/static.yml   # GitHub Pages deployment
```

## Local Development

```bash
git clone https://github.com/rohinvaidya/rohinvaidya.github.io.git
cd rohinvaidya.github.io
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/static.yml`, which publishes the site to GitHub Pages.

## Customizing

- **Colors:** edit the CSS variables at the top of `styles.css` (`--primary-color: #ff6b35`, `--secondary-color: #ff8c42`, plus the background and text variables). Light mode overrides live under `html.light-mode`.
- **Projects:** copy an existing `.project-card` block. Links placed inside `.project-overlay` are also shown as a visible links row on touch devices by `script.js`.
- **Project images:** 600x400 SVGs in `web/images/projects/` that follow the existing dark gradient style.

## Author

**Rohin Vaidya**

- LinkedIn: [linkedin.com/in/rohin-vaidya](https://www.linkedin.com/in/rohin-vaidya)
- GitHub: [github.com/rohinvaidya](https://github.com/rohinvaidya)
- Email: rohin.vaidya@gmail.com

Copyright (c) 2026 Rohin Vaidya
