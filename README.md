# Dr. Lalit Kumar — Academic CV Website

A static, single-page academic CV site built for the position of Assistant Professor (Chemistry — Materials Chemistry / Perovskite Oxides). Ready to publish with **GitHub Pages** — no build step, no dependencies.

## Contents

```
.
├── index.html          # all CV content
├── style.css           # design system (colors, type, layout)
├── script.js           # mobile nav + scroll-spy highlighting
├── assets/
│   ├── profile.jpg      # portrait photo
│   └── img/favicon.svg  # site icon
└── README.md
```

## Publish to GitHub Pages (2 minutes)

1. Create a new repository on GitHub, e.g. `lalitkumar-cv` (or `<your-username>.github.io` if you want it at the root of your GitHub domain).
2. Upload all files in this folder to the repository (keep the folder structure — `assets/` must stay alongside `index.html`).
   - Easiest way: on the repo page, click **Add file → Upload files**, drag in everything from this folder, and commit.
3. Go to **Settings → Pages** in the repository.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Pick the **main** branch and the **/ (root)** folder, then click **Save**.
6. GitHub will publish the site at:
   - `https://<your-username>.github.io/<repository-name>/` — or
   - `https://<your-username>.github.io/` if the repo is named `<your-username>.github.io`.

It usually takes 1–2 minutes for the first deployment to go live.

## Editing the content

All CV text lives directly in `index.html`, organized by section with clear id anchors (`#education`, `#publications`, etc.). Update text there; no templating engine is used. Colors, fonts, and spacing are controlled from the top of `style.css` under the `:root` variables.

## Local preview

Just open `index.html` in a browser — everything runs client-side. For a local server (needed if you add features that require `fetch`), run from this folder:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.
