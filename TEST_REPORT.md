# OpenHeretic website — validation report

**Build:** v1.0.1 static website package

**Validation date:** 2026-12-02

## Completed checks

| Check | Result | Notes |
|---|---|---|
| HTML parse | PASS | Parsed with Python HTMLParser |
| JavaScript syntax | PASS | `node --check assets/app.js` |
| CSS syntax | PASS | Parsed with tinycss2; 0 top-level parse errors |
| Translation completeness | PASS | All 163 HTML text, placeholder, and accessible-label references exist in both locale dictionaries (181 keys per locale) |
| HTML IDs | PASS | 33 IDs; no duplicates |
| Internal anchors | PASS | No missing in-page targets |
| Local asset references | PASS | CSS, JS, favicon, and social image exist |
| Light-theme contrast sample | PASS | Muted text, all palette accents, and primary-button labels meet 4.5:1 (minimum 4.52:1) |
| Local HTTP smoke test | PASS | `/`, CSS, JS, favicon, social card, robots.txt, sitemap.xml all returned HTTP 200 |
| Interaction smoke test | PASS | Lightweight DOM harness checked calculator bounds and error states, localized control labels, Escape/focus behavior, and filter state |
| Footer and announcement links | PASS | Source labels and top announcement link resolve in both locales; all source URLs and the `#principles` target are present |
| Published domain | PASS | `https://www.openheretic.com/` returned HTTP 200 over HTTPS |

## Not completed in this environment

A real browser end-to-end run (visual screenshot, interaction automation, and viewport overflow measurement) is not available in this environment. The interaction smoke test uses a lightweight DOM harness and does not verify browser rendering or responsive overflow. Run the browser checks after downloading or deploying the package.

## Manual acceptance checklist

- [ ] Desktop: 1440px and 1280px layouts
- [ ] Tablet: 768px and 820px layouts
- [ ] Mobile: 390px and 360px layouts; no horizontal overflow
- [ ] Language toggle: EN ⇄ 简体中文; refresh preserves preference
- [ ] Palette selector: all five palettes; refresh preserves preference
- [ ] Dark / light mode toggle; refresh preserves preference
- [ ] Project filters and search; empty state
- [ ] VRAM calculator: parameter presets, custom size, precision, workload, and reserve slider
- [ ] Keyboard: `/` focuses directory search; `Esc` closes mobile navigation
- [ ] External links open safely in a new tab
- [ ] Lighthouse and accessibility checks against the deployed domain

## Important limitations

The project cards are a small, curated initial set—not a live auto-updating directory. Project status and licenses can change and should be re-checked at review time. The calculator is an illustrative planning model, not a measured VRAM benchmark or compatibility guarantee. A real-browser visual and responsive-layout review remains outstanding.
