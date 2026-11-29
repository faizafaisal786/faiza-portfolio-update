# Faiza Faisal — Portfolio

A polished, responsive portfolio for showcasing Faiza Faisal’s software and web development work, professional experience, skills, and contact details.

The site is built with plain HTML, CSS, and JavaScript. It has no build step, package installation, backend, or paid service requirement.

## Highlights

- Responsive, single-page layout for desktop and mobile
- Dark and light themes with an accessible theme control
- Project cards linking to related public repositories or the GitHub profile
- Browser-based portfolio guide for questions about projects, skills, experience, education, and contact details
- Keyboard-accessible navigation, skip link, and clear focus states
- Résumé download and professional contact links
- Search and social-preview metadata

### Portfolio guide

The guide uses a small set of curated, rule-based answers drawn from the portfolio. It runs locally in the visitor’s browser; questions are not sent to a server. No account, API key, database, or external chat provider is required. Questions outside the portfolio’s topics receive a helpful fallback response.

## Run locally

Open PowerShell in the project folder and start Python’s built-in static web server:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000>.

Python is only needed to serve the files locally. The deployed site is static and needs no server-side runtime.

## Deploy

The project can be hosted on any static-site host. Free-tier availability and limits depend on each provider and may change.

### GitHub Pages

1. Push the project files to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/(root)`, then save.

### Vercel

1. Import the GitHub repository into Vercel.
2. Select **Other** as the framework preset.
3. Leave the build command blank and set the output directory to `.`.
4. Deploy.

### Netlify

Import the repository or deploy the project folder manually. Leave the build command blank and use the project root as the publish directory.

## Project structure

```text
.
├── index.html
├── styles.css
├── script.js
├── assets/
│   ├── favicon.svg
│   ├── orignal-mask.jpeg
│   └── Faiza-Faisal-Resume.pdf
└── SOCIAL-PROFILE-SETUP.md
```

## Customize

- Update the content and section links in `index.html`.
- Adjust visual styles and responsive breakpoints in `styles.css`.
- Update navigation, theme, and portfolio-guide responses in `script.js`.
- Replace the résumé or portrait in `assets/` when updated files are available.
- Keep project links pointed to the correct public repositories; add a live demo only when one is available.
- Update the Open Graph and Twitter image paths if the portrait asset is renamed.

The Google Fonts stylesheet is optional. If the font service is unavailable, the site falls back to system fonts.

## Contact

- Email: [faizafaysalgenda@gmail.com](mailto:faizafaysalgenda@gmail.com)
- GitHub: [github.com/faizafaisal786](https://github.com/faizafaisal786)
- LinkedIn: [Faiza Faisal](https://www.linkedin.com/in/faiza-faisal-1303942b6/)
