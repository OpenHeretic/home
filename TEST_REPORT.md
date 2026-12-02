# OpenHeretic website — validation report

**Build:** v1.0.6 baseline with pending mobile icon refinements

**Validation date:** 2026-12-02

## Completed checks

| Check | Result | Notes |
|---|---|---|
| HTML parse | PASS | Parsed with Python HTMLParser |
| JavaScript syntax | PASS | `node --check assets/app.js` |
| CSS syntax | PASS | Parsed with tinycss2; 0 top-level parse errors |
| Translation completeness | PASS | All 176 HTML text, placeholder, and accessible-label references exist in both locale dictionaries (180 keys per locale) |
| HTML IDs | PASS | 32 IDs; no duplicates |
| Internal anchors | PASS | No missing in-page targets |
| Local asset references | PASS | CSS, JS, favicon, and social image exist |
| Light-theme contrast sample | PASS | Muted text, all palette accents, and primary-button labels meet 4.5:1 (minimum 4.52:1) |
| Local HTTP smoke test | PASS | `/`, CSS, JS, favicon, social card, robots.txt, sitemap.xml all returned HTTP 200 |
| Interaction smoke test | PASS | Lightweight DOM harness checked calculator bounds and error states, localized control labels, Escape/focus behavior, and filter state |
| Footer content | PASS | Purpose link resolves to `#principles` in both locales; contact email uses a mailto link; tribute statement is localized; source notes are not displayed |
| Typography and locale wiring | PASS | Chinese-specific styles use a locale-range selector matching `zh-CN`; Noto Sans SC is loaded and desktop/mobile heading and supporting text scales are defined |
| Compact copy and footer wrapping | PASS | Footer descriptions are shortened to “Model behavior research and tools.” / “模型行为研究与工具。” and no longer force a split line on desktop |
| Arrow and icon consistency | PASS | Arrow glyphs use text presentation rather than platform emoji; non-interactive research and project markers no longer imply links |
| Real-browser responsive verification | PASS | Chromium verified both languages at 1440, 1280, 820, 768, 390, 360, and 320px widths; no page-level horizontal overflow, and the calculator becomes one column on mobile |
| Language-switch interaction | PASS | Chromium clicked EN ⇄ 简体中文 at desktop, tablet, and mobile widths; page language, stored preference, and footer copy updated together |
| Responsive reading sizes | PASS | Core copy uses a 16px+ fluid base; supporting descriptions are generally 13–16px on narrow screens, with fluid heading scales and 44px primary action/filter targets |
| Readability and meaning block | PASS | Desktop and mobile navigation, brand subtitles, ticker, cards, calculator, principles, and footer use larger minimum text sizes; the approved bilingual OpenHeretic meaning block is present under Principles |
| Contact localization | PASS | The email label switches between English and Chinese; the address is presented as a dedicated mail link |
| Published domain | PASS | `https://openheretic.com/` redirects to `https://www.openheretic.com/`; the site returns HTTP 200 over HTTPS |
| Security policy | PASS | Content Security Policy restricts scripts, styles, fonts, objects, base URLs, and form targets; Referrer Policy disables referrer disclosure |
| Inline execution surface | PASS | No inline styles or executable inline scripts; calculator bar uses native progress value; external new-tab links use `noopener noreferrer` |

## Not completed in this environment

Screen-reader testing, Safari/WebKit testing, and Lighthouse audits were not run.

## Manual acceptance checklist

- [x] Desktop: 1440px and 1280px layouts
- [x] Tablet: 768px and 820px layouts
- [x] Mobile: 390px, 360px, and 320px layouts; no page-level horizontal overflow
- [x] Language toggle: EN ⇄ 简体中文; preference updates and persists
- [ ] Palette selector: all five palettes; refresh preserves preference
- [ ] Dark / light mode toggle; refresh preserves preference
- [ ] Project filters and search; empty state
- [ ] VRAM calculator: parameter presets, custom size, precision, workload, and reserve slider
- [ ] Keyboard: `/` focuses directory search; `Esc` closes mobile navigation
- [ ] External links open safely in a new tab
- [ ] Lighthouse and accessibility checks against the deployed domain

## Important limitations

The project cards are a small, curated initial set—not a live auto-updating directory. Project status and licenses can change and should be re-checked at review time. The calculator is an illustrative planning model, not a measured VRAM benchmark or compatibility guarantee. Browser validation was performed in Chromium; screen-reader and Safari/WebKit behavior still need manual verification.
