# PRD: Striped — Golf Simulator Homepage

**Author:** [TBD]
**Date:** 2026-03-23
**Status:** Draft
**Stakeholders:** [TBD]

---

## 1. Objective

Design and build a responsive, mobile-first Shopify homepage for **Striped**, a premium golf simulator hardware and accessory brand. The page should showcase products and bundles, establish brand identity through a refined oil can finish aesthetic, and include structured SEO-optimised content sections that serve as internal links to blog articles — targeting AI-driven search ranking.

## 2. Background & Motivation

The home golf simulator market is growing rapidly, with competitors like **PlayBetter** and **Bayside Golf** already established. Striped enters the premium tier with a focus on approachable, game-improvement positioning — making high-end simulators feel accessible rather than intimidating.

The homepage is the primary sales and brand awareness tool. It must:
- Convert traffic into product and bundle sales
- Rank competitively in AI/LLM-powered search results
- Establish Striped's visual identity (oil can finish theme)
- Serve as the hub linking out to SEO blog content

## 3. Target Users / Personas

| Persona | Description |
|---------|-------------|
| **The Home Upgrader** | Golfer (25–55) investing in a home simulator setup for the first time. Researches heavily, compares options, values quality and ease of setup. Budget: £5,000–£15,000+. |
| **The Gift Buyer** | Partner or family member purchasing a simulator as a premium gift. Needs clear product descriptions, bundles, and reassurance (warranty, support). |
| **The Improver** | Mid-handicap golfer focused on game improvement. Drawn to approachable messaging, practice features, and value bundles. |

## 4. Scope

### In Scope
- Homepage design and Shopify theme implementation
- Oil can finish colour palette and visual identity
- Mobile-first responsive layout (mobile priority, desktop compatible)
- Hero section with primary CTA
- Bundle showcase section
- Product catalogue section (with concept products)
- Blog/SEO link sections (structured for AI search)
- FAQ section
- Warranty information section
- Contact details section
- Placeholder areas for future e-commerce features (cart, checkout, accounts)

### Out of Scope
- Full e-commerce checkout flow (placeholder only)
- User accounts and order management
- Blog CMS and article pages (linked to, not built in this phase)
- Payment processing integration
- Inventory management
- Email marketing automation
- Product review/rating system

## 5. Requirements

### Functional Requirements

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-1 | Hero section with headline, subheadline, CTA button, and background imagery | Must-have | Full-bleed, oil can tones |
| FR-2 | Bundle showcase displaying 3–4 curated bundles with pricing and CTA | Must-have | Cards with "Most Popular" badge option |
| FR-3 | Product catalogue grid showing all individual products | Must-have | Filterable by category in future phase |
| FR-4 | SEO content sections with H2 headings that link to blog articles | Must-have | See Section 6 for topics |
| FR-5 | FAQ accordion section | Must-have | Structured data / schema markup |
| FR-6 | Warranty information section | Must-have | Clear, scannable format |
| FR-7 | Contact details section with email, phone, and form placeholder | Must-have | |
| FR-8 | Sticky mobile navigation with key CTAs | Should-have | |
| FR-9 | Newsletter signup placeholder | Should-have | |
| FR-10 | Social proof / testimonials placeholder | Should-have | |

### Non-Functional Requirements

- **Performance:** Lighthouse mobile score ≥ 90. First Contentful Paint < 1.5s. Images in WebP/AVIF with lazy loading.
- **Responsiveness:** Mobile-first breakpoints — 375px (mobile), 768px (tablet), 1280px (desktop).
- **SEO:** Semantic HTML5. Schema.org Product and FAQ structured data. Open Graph and Twitter Card meta tags. AI-friendly content structure (clear headings, descriptive anchor text, topic clustering).
- **Accessibility:** WCAG 2.1 AA compliance. Minimum contrast ratio 4.5:1 on all text.
- **Platform:** Shopify (Online Store 2.0 theme architecture).

## 6. Concept Product Catalogue

### Individual Products

| Product | Category | Price Point | Description |
|---------|----------|-------------|-------------|
| Striped SIM Pro Launch Monitor | Launch Monitor | £3,499 | Dual radar + camera system, 99.8% accuracy, 12+ data points per shot |
| Striped SIM Studio Enclosure | Enclosure | £2,299 | 3.5m wide × 2.8m deep × 2.6m tall, blackout curtain walls, steel frame |
| Striped Impact Screen 4K | Screen | £699 | 3m × 2.5m high-definition woven impact screen, 50,000+ shot rated |
| Striped TrueFeel Pro Mat | Hitting Mat | £449 | 1.5m × 1.5m multi-surface (fairway, rough, tee), shock-absorbing base |
| Striped Beam Ultra Short Throw Projector | Projector | £1,799 | 4K, 3,500 lumens, ultra short throw, low input lag (16ms) |
| Striped SIM Software Licence | Software | £299/yr | 200+ courses, practice modes, multiplayer, swing analysis |
| Striped Side Netting Kit | Accessory | £179 | Side and rear protection netting, universal fit |
| Striped Alignment Stick Set | Accessory | £39 | Oil can finish alignment sticks (pair) |
| Striped Premium Tee System | Accessory | £89 | Adjustable rubber tee system, mat-compatible |

### Bundles

| Bundle | Includes | Price | Saving |
|--------|----------|-------|--------|
| **The Full Setup** (Flagship) | SIM Pro + Studio Enclosure + Impact Screen 4K + TrueFeel Pro Mat + Beam Projector + Software Licence + Side Netting | £8,499 | Save £813 |
| **The Performance Bundle** | SIM Pro + Impact Screen 4K + TrueFeel Pro Mat + Software Licence | £4,499 | Save £447 |
| **The Studio Bundle** | Studio Enclosure + Impact Screen 4K + TrueFeel Pro Mat + Beam Projector + Side Netting | £4,999 | Save £426 |
| **The Essentials Kit** | TrueFeel Pro Mat + Side Netting + Alignment Sticks + Premium Tee System | £699 | Save £57 |

## 7. Design & UX

### Oil Can Colour Palette

| Role | Colour | Hex | Usage |
|------|--------|-----|-------|
| Primary Dark | Oil Can Gunmetal | `#2C2C2C` | Backgrounds, headers, nav |
| Primary Accent | Burnished Bronze | `#8B6914` | CTAs, highlights, hover states, borders |
| Secondary Accent | Aged Copper | `#B87333` | Secondary buttons, icons, subtle accents |
| Warm Neutral | Parchment | `#F5F0E8` | Body background, card backgrounds |
| Light Neutral | Soft Ivory | `#FAFAF6` | Alternate section backgrounds |
| Text Primary | Off Black | `#1A1A1A` | Body text |
| Text Secondary | Warm Grey | `#6B6560` | Captions, secondary text |
| Success | Fairway Green | `#2E7D32` | In-stock, success states |
| White | Pure White | `#FFFFFF` | Text on dark backgrounds, cards |

### Typography
- **Headings:** A clean serif or refined sans-serif (e.g., "Playfair Display" or "Inter") — premium but readable.
- **Body:** Clean sans-serif (e.g., "Inter", "DM Sans") — approachable, legible at small sizes.

### Homepage Section Layout (top to bottom)

1. **Navigation Bar** — Logo (left), menu links (Products, Bundles, Blog, FAQ, Contact), cart icon placeholder. Sticky on mobile with a condensed CTA.

2. **Hero Section** — Full-width dark background (Oil Can Gunmetal). Large headline, subheadline, primary CTA ("Shop Bundles" in Burnished Bronze). Background: subtle lifestyle image of a home simulator setup with oil can colour overlay.

3. **Bundle Showcase** — Heading: "Built to Improve Your Game". 3–4 bundle cards on Parchment background. Each card: bundle name, included items, price, saving badge, CTA. Flagship bundle highlighted with "Most Popular" badge in Burnished Bronze.

4. **Product Grid** — Heading: "The Full Range". Grid of product cards (2-col mobile, 3-col tablet, 4-col desktop). Each card: product image placeholder, name, price, category tag, CTA. Oil Can Gunmetal card borders with Aged Copper category tags.

5. **SEO Content Sections** — Series of content blocks with H2 headings, 100–200 word summaries, and "Read More →" links to blog articles. Alternating Parchment / Soft Ivory backgrounds. Sections (see below).

6. **FAQ Section** — Accordion-style, schema.org FAQ structured data.

7. **Warranty Section** — Clear summary of warranty coverage, duration, and claims process.

8. **Contact Section** — Email, phone, contact form placeholder, business hours.

9. **Footer** — Logo, nav links, social placeholders, legal links.

### SEO Content Sections (AI Search Optimised)

These sections live on the homepage as short-form content blocks, each linking to a full blog article. Topics are chosen for AI/LLM search relevance and comparison intent:

| # | H2 Heading | Blog Article Link Text | SEO Intent |
|---|-----------|----------------------|------------|
| 1 | Best Golf Simulators for Home Use in 2026 | "Read our full comparison guide →" | Comparison, top-of-funnel |
| 2 | Golf Simulator Bundles: What's Worth It? | "See our bundle breakdown →" | Commercial, mid-funnel |
| 3 | How to Choose a Golf Hitting Mat | "Read the mat buying guide →" | Informational, long-tail |
| 4 | Launch Monitor Comparison: Radar vs Camera | "Compare launch monitor tech →" | Comparison, technical |
| 5 | Setting Up a Golf Simulator at Home: Complete Guide | "Read the setup guide →" | Informational, how-to |
| 6 | Golf Simulator Room Size Guide | "Check room requirements →" | Informational, practical |
| 7 | Indoor Golf vs Outdoor Practice: What's Better? | "Read the full comparison →" | Informational, awareness |
| 8 | Striped vs PlayBetter vs Bayside: How We Compare | "See how Striped stacks up →" | Competitor comparison |

Each block should use:
- Descriptive H2 (matches natural search queries)
- 100–200 words of genuinely useful summary content (not filler)
- Clear anchor text linking to the full article
- Relevant product mentions where natural

## 8. Technical Considerations

- **Platform:** Shopify Online Store 2.0 with a custom or heavily modified theme.
- **Theme architecture:** Section-based (all homepage blocks are reorderable Shopify sections).
- **Image handling:** Shopify CDN with responsive `srcset`. Placeholder product images during initial build.
- **Structured data:** JSON-LD for Product, FAQPage, Organization, and BreadcrumbList schemas.
- **AI SEO strategy:** Semantic HTML, topic-clustered internal linking, descriptive alt text, clear content hierarchy. Blog articles (future phase) form the content cluster; homepage sections are the hub.
- **E-commerce placeholders:** "Add to Cart" buttons, cart drawer, and checkout link styled but non-functional until e-commerce phase.
- **Dependencies:** Shopify plan (Basic or above), custom domain, product photography (placeholder images for MVP).

## 9. Success Measures

| Metric | Target | Measurement Method |
|--------|--------|--------------------|
| Organic traffic (monthly) | 5,000 sessions within 6 months of launch | Google Analytics / Shopify Analytics |
| AI search presence | Appear in top 5 AI-generated results for "best home golf simulator" | Manual testing across ChatGPT, Perplexity, Google AI Overview |
| Homepage bounce rate | < 45% | Google Analytics |
| Bundle page click-through | > 15% of homepage visitors click a bundle CTA | Shopify Analytics / heatmap tool |
| Mobile Lighthouse score | ≥ 90 (Performance) | Lighthouse CI |
| Average session duration | > 2 minutes | Google Analytics |
| Conversion rate (post e-commerce launch) | > 1.5% | Shopify Analytics |

## 10. Testing Specifications

### Test Strategy
Mobile-first manual testing across devices, automated Lighthouse CI for performance, and structured data validation.

### Test Cases

| ID | Scenario | Steps | Expected Result | Type |
|----|----------|-------|-----------------|------|
| TC-1 | Hero renders on mobile | Load homepage on 375px viewport | Hero image, headline, CTA visible without horizontal scroll | Manual / Visual |
| TC-2 | Bundle cards responsive | Resize from 375px → 1280px | Cards stack on mobile (1-col), grid on desktop (3-col) | Manual / Visual |
| TC-3 | Product grid responsive | Resize from 375px → 1280px | 2-col mobile, 3-col tablet, 4-col desktop | Manual / Visual |
| TC-4 | FAQ accordion | Tap each FAQ item | Expands/collapses, only one open at a time | Manual |
| TC-5 | SEO blog links | Click each "Read more" link | Navigates to correct blog URL (or placeholder) | Manual |
| TC-6 | Structured data valid | Run Google Rich Results Test | Product, FAQ, Organization schemas valid | Automated |
| TC-7 | Lighthouse performance | Run Lighthouse on mobile | Score ≥ 90 | Automated |
| TC-8 | Navigation sticky on mobile | Scroll down on mobile | Nav remains fixed at top | Manual |
| TC-9 | Colour contrast | Audit all text/background combos | All meet WCAG 2.1 AA (4.5:1 ratio) | Automated |
| TC-10 | Cross-browser | Test on Chrome, Safari, Firefox (mobile + desktop) | Consistent layout and functionality | Manual |

### Edge Cases & Error Scenarios
- Images fail to load: alt text displays, layout doesn't break
- Very long product names: text truncates gracefully with ellipsis
- JavaScript disabled: core content and navigation remain accessible
- Slow connection (3G): skeleton loading states visible, content loads progressively

## 11. Timeline & Milestones

| Milestone | Target Date | Owner |
|-----------|-------------|-------|
| PRD sign-off | April 2026 | [TBD] |
| Colour palette & visual mockups | April 2026 | [TBD] |
| Shopify theme setup & homepage skeleton | May 2026 | [TBD] |
| Homepage sections complete (with placeholders) | May 2026 | [TBD] |
| SEO content sections & blog link structure | June 2026 | [TBD] |
| Mobile testing & performance optimisation | June 2026 | [TBD] |
| Homepage launch | Mid 2026 | [TBD] |
| E-commerce features (Phase 2) | [TBD] | [TBD] |
| Blog articles live (Phase 2) | [TBD] | [TBD] |

## 12. Risks & Assumptions

| # | Risk / Assumption | Impact | Mitigation |
|---|-------------------|--------|------------|
| 1 | No product photography available at launch | Homepage looks unfinished | Use high-quality lifestyle placeholder images; plan product shoot early |
| 2 | Oil can palette too dark for readability | Accessibility failures, poor UX | Test contrast ratios during design phase; use Parchment/Ivory for content areas |
| 3 | AI SEO is an emerging, unpredictable channel | May not rank as expected | Diversify with traditional SEO best practices alongside AI-optimised content |
| 4 | Blog articles not ready at homepage launch | SEO link sections point to empty pages | Use "Coming Soon" landing pages or anchor to on-page content initially |
| 5 | Shopify theme limitations | Custom design may require workarounds | Evaluate theme flexibility early; budget for custom Liquid development |
| 6 | Competitor pricing undercuts Striped | Bundles feel overpriced | Emphasise quality, warranty, and included value in messaging |

**Assumptions:**
- Shopify is confirmed as the platform and a plan is active
- Product pricing is approximate and subject to change
- Blog content will be created in a subsequent phase
- Brand logo and final wordmark will be designed separately

## 13. Open Questions

- [ ] Final brand logo and wordmark — who is designing this?
- [ ] Product photography — timeline and budget?
- [ ] Shopify plan tier — Basic, Shopify, or Advanced?
- [ ] Domain name — is striped.com / stripedgolf.com available?
- [ ] Blog platform — Shopify native blog or external (e.g., headless CMS)?
- [ ] Financing / payment plan options to display (e.g., Klarna, Clearpay)?
- [ ] Social media channels to link from footer?
- [ ] Warranty terms — duration, coverage, exclusions?
- [ ] Returns policy details?

## 14. References

- [PlayBetter.com](https://www.playbetter.com) — competitor reference
- [Bayside Golf](https://www.baysidegolf.com) — competitor reference
- [Titleist Vokey Oil Can Finish](https://www.titleist.com) — visual design reference
- [Shopify Online Store 2.0 Docs](https://shopify.dev/docs/themes) — platform docs
- [Google Structured Data Guidelines](https://developers.google.com/search/docs/appearance/structured-data) — SEO reference
