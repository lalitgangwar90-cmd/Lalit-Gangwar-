# AI × Fashion Technology — a 30-slide course

A self-contained, static web deck teaching how AI is used across the fashion industry — design, trend forecasting, retail personalization, supply chain, and ethics — with real case studies (Levi's, Stitch Fix, Heuritech), live in-browser demos, and a task at the end of every module.

**[→ View the live site](./index.html)** (or open `index.html` directly in a browser)

## Structure

```
.
├── index.html     # all 30 slides (markup + copy)
├── style.css      # design system: color tokens, type, layout, motion
├── script.js      # slide navigation + all interactive demos
└── README.md
```

No build step, no dependencies to install — it's plain HTML/CSS/JS plus one CDN script (Chart.js, for the trend-forecast demo). That means it deploys to GitHub Pages with zero configuration.

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository (as the repo root, or a `/docs` folder).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to "Deploy from a branch."
4. Pick your branch and the folder this code lives in (`/ (root)` or `/docs`).
5. Save — GitHub will publish the site at `https://<username>.github.io/<repo-name>/`.

## Using it in class

- **Navigate:** arrow keys, on-screen arrow buttons, the left rail of dots, or swipe on mobile.
- **Modules:** Design → Trend Forecasting → Retail & CX → Supply Chain → Ethics & Future.
- **Demos (slides 8, 12, 18, 24):** small interactive widgets that simulate — not replicate — real AI tools, built so students can manipulate a variable and see the effect immediately.
- **Tasks (slides 9, 13, 20, 30):** short assignments designed for in-class work or homework, tied directly to the module's case study.

## Notes on the content

Case studies (Levi's, Stitch Fix, Heuritech) are drawn from public company announcements, newsroom posts, and reporting current as of mid-2026. Fashion tech moves fast — treat the "Tools directory" slide as a snapshot and verify current features before presenting.

## Customizing

- Update copy directly in `index.html` — each slide is a `<section class="slide">` block with a clear comment header (`<!-- ===== 01 · TITLE ===== -->`).
- Design tokens (colors, fonts, spacing) live at the top of `style.css` under `:root`.
- Add a slide by copying an existing `<section>` block; the deck, rail, and progress bar all update automatically based on how many `.slide` elements exist — no JS changes needed.
