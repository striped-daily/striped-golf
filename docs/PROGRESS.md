# Striped Homepage — Progress & Pickup Notes

**Last updated:** 2026-03-23
**Thread:** https://ampcode.com/threads/T-019d1a95-b750-711c-84ee-be621a4417d4

---

## Project Overview

**Brand:** Striped — premium golf simulator hardware & accessory bundles for home buyers.
**Platform:** Shopify (later). Currently building as static HTML/CSS/JS.
**Design theme:** Titleist oil can finish (dark burnished gunmetal/bronze palette).
**Tone:** Approachable, game-improvement. Currency: GBP (£).

## GitHub

- **Repo:** https://github.com/striped-daily/striped-golf
- **Account:** striped-daily (davergstewart@gmail.com)
- **GitHub Pages:** https://striped-daily.github.io/striped-golf/
- **Branches:**
  - `main` — initial commit (old Stiped placeholder site)
  - `feature/homepage-v1` — copy of main (unused)
  - `feature/striped-prd-rebuild` — **ACTIVE branch, work in progress**

## What's Done

1. **PRD** — `docs/prd-striped-homepage.md` — fully written with concept product catalogue, bundles, colour palette, SEO sections, FAQ, testing specs, etc.
2. **Skill** — `~/.config/agents/skills/writing-prds/SKILL.md` — reusable PRD writing skill installed.
3. **styles.css** — ✅ Rebuilt for Striped PRD (oil can palette, all sections styled). Modified but NOT committed yet.
4. **script.js** — ✅ Rebuilt for Striped PRD (navbar, mobile menu, FAQ accordion, fade-in, shimmer, contact form). Modified but NOT committed yet.
5. **GitHub Pages** — enabled on `main` branch (currently shows old site).

## What's Remaining

### 🔴 Blocked — index.html needs full rebuild
The HTML file (`index.html`) still contains the OLD Stiped content. It needs to be completely rewritten to match the Striped PRD. The sub-agent failed and manual attempts were cancelled.

**index.html must include these sections (in order):**
1. **Nav** — "STRIPED" logo, links: Products, Bundles, Blog, FAQ, Contact, cart icon
2. **Hero** — "Your Game. Elevated." headline, subtitle, "Shop Bundles" CTA, stat badges (200+ Courses, 99.8% Accuracy, 2-Year Warranty)
3. **Bundles** (#bundles) — 4 cards: The Full Setup £8,499, Performance £4,499, Studio £4,999, Essentials £699
4. **Products** (#products) — 9 product cards from PRD catalogue (SIM Pro, Enclosure, Screen, Mat, Projector, Software, Netting, Alignment Sticks, Tee System)
5. **SEO Sections** (#guides) — 8 content blocks with H2s, 100-200 word summaries, "Read More →" links
6. **FAQ** (#faq) — 8 accordion items
7. **Warranty** (#warranty) — 3 feature cards (2-Year Warranty, Free Shipping, 30-Day Returns)
8. **Contact** (#contact) — info left + form right
9. **Newsletter** — email signup strip
10. **Footer** — 4-col grid, social icons, copyright

**Also include:**
- Open Graph + Twitter Card meta tags
- JSON-LD structured data (Organization, FAQPage, Product)
- Google Fonts: Inter + Playfair Display
- Semantic HTML (header, nav, main, sections, footer)

### After HTML is done:
- [ ] Commit all 3 files to `feature/striped-prd-rebuild`
- [ ] Push to GitHub
- [ ] Merge to `main` or open PR
- [ ] Verify GitHub Pages live preview
- [ ] Review mobile responsiveness
- [ ] Validate structured data with Google Rich Results Test

## Key Files

| File | Status | Notes |
|------|--------|-------|
| `docs/prd-striped-homepage.md` | ✅ Complete | Source of truth for all content |
| `styles.css` | ✅ Rebuilt | Uncommitted on feature/striped-prd-rebuild |
| `script.js` | ✅ Rebuilt | Uncommitted on feature/striped-prd-rebuild |
| `index.html` | ❌ Needs rebuild | Still has old Stiped content |

## Colour Palette Quick Reference

| Name | Hex | Usage |
|------|-----|-------|
| Gunmetal | #2C2C2C | Nav, hero, contact, footer bg |
| Bronze | #8B6914 | Primary CTA, accents |
| Copper | #B87333 | Secondary accents, category tags |
| Parchment | #F5F0E8 | Body bg, card bg |
| Ivory | #FAFAF6 | Alternate section bg |
| Green | #2E7D32 | Savings badges, success |

## Resume Instructions

To pick up: "Read docs/PROGRESS.md and continue the Striped homepage rebuild — index.html needs to be written to match the PRD."
