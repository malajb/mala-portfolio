# Mrs. Mala J B — Academic & Student-Facing Portfolio

A zero-dependency static portfolio crafted for **Mrs. Mala J B** (Assistant Professor, Department of Information Technology, Government Engineering College Barton Hill, Thiruvananthapuram).

## Files Overview

- `index.html` — Semantic page structure, accessibility landmarks, Open Graph metadata, and SVG favicon link.
- `portfolio-data.js` — **Central data file** containing profile details, selected research/project case studies, about text, skill groups, coding modules, publications, career timeline, degrees, and campus roles.
- `styles.css` — Sunlit yellow editorial visual system, responsive grid layouts, focus-visible states, and `prefers-reduced-motion` support.
- `script.js` — Hydrates sections from `portfolio-data.js`, powers publication filtering, coding module tabs, the live NLP Sentence Workshop, and the `mailto:` email draft helper.
- `favicon.svg` — Custom SVG monogram favicon.

## 1. Running Locally

Because the site uses standard HTML, CSS, and JavaScript with no build step:

- **Direct preview:** Double-click `index.html` to open it in any modern browser.
- **Local static server (optional):** If Python is available, run from this folder:
  ```powershell
  python -m http.server 8000
  ```
  Then open `http://localhost:8000`.

## 2. Editing Personal Content

Open **`portfolio-data.js`** in any editor and update the values inside `window.PORTFOLIO_DATA`:

- `profile` — Name, role, institution, email (`mala.jb@gecbh.ac.in`), office address, and hero copy.
- `about` — Introduction, classroom approach, and current explorations.
- `skillGroups` — Capability categories and items (no proficiency bars).
- `codingLessons` — Study module text and code examples.
- `experience`, `education`, `responsibilities` — Timeline entries, degrees, and campus positions.

## 3. Replacing Placeholders with Real Images

- **Portrait photo:** Place a square/portrait photo at `assets/portrait.jpg`, then replace the `.portrait-monogram` block inside `index.html` with:
  ```html
  <img src="assets/portrait.jpg" alt="Portrait of Mrs. Mala J B" width="82" height="82" style="border-radius: 14px; object-fit: cover; border: 2px solid #1E211D;" />
  ```
- **Project / Paper diagrams:** Each card in `selectedWork` currently renders an illustrative node pipeline placeholder (`visualNodes`). To show a real architecture figure or screenshot, save the image under `assets/` and replace the `.work-diagram` block inside `renderSelectedWork` in `script.js` (or add an `image` property in `portfolio-data.js` and render `<img src="..." alt="..." />`).
- **Social preview image:** Place a `1200x630` image at `assets/social-preview.png` and uncomment the `<meta property="og:image" ...>` tag in `index.html`.

## 4. Adding a New Project or Publication

- **New Selected Work card:** Append a new object to `selectedWork` in `portfolio-data.js` with `domain`, `year`, `title`, `venue`, `problem`, `approach`, `contribution`, `outcome`, `visualLabel`, and `visualNodes`.
- **New Publication:** Append an object to `publications` in `portfolio-data.js` and set `filterTags` (`"journal"`, `"conference"`, `"nlp-audio"`, or `"speech"`). Update the counts on the filter buttons in `index.html` if desired.

## 5. Deploying

Upload this entire folder (`index.html`, `portfolio-data.js`, `styles.css`, `script.js`, `favicon.svg`, and any `assets/`) to any static host:

- **GitHub Pages:** Push the files to a GitHub repository and enable Pages from the `main` branch root.
- **Netlify / Cloudflare Pages / Vercel:** Drag-and-drop the folder or connect the repository with **no build command** and publish directory set to `.` (root).
