# ThoughtsWin Systems — Rebuild Plan

Rebuild of https://thoughtswinsystems.com in the visual language of https://www.palantir.com.

**Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion
**Content:** MDX in-repo (blogs, case studies, jobs)
**Scope:** Port all pages and URLs (SEO preserved), rewrite copy in a tighter, more confident voice

---

## 1. Design System

Extracted from live computed styles on palantir.com.

### Color

| Token | Value | Use |
|---|---|---|
| `ink` | `#1E2124` | Body text, dark sections, button fills |
| `ink-deep` | `#0D0E10` | Deepest panels, footer |
| `paper` | `#FFFFFF` | Default background |
| `mist` | `#F3F3F3` | Alternating section panels, cards |
| `line` | `#DBDBDB` | 1px hairline rules and borders |
| `muted` | `#767676` | Secondary/meta text |
| `accent` | TBD — single restrained accent | Links, active nav, chart highlights |

Palantir is near-monochrome. Discipline here is the whole aesthetic: white and `#F3F3F3` alternating bands, `#1E2124` text, hairline borders, and **one** accent used sparingly. ThoughtsWin's current site uses several competing blues/oranges — collapse to one.

### Typography

- **Face:** `Alliance No.1` is proprietary. Closest free equivalents: **Inter Tight**, **Suisse Intl** (licensed), or **Geist**. Recommend **Inter Tight** via `next/font`.
- **Headings are light, not bold.** Palantir renders h1/h2 at weight **400** with normal letter-spacing. Do not use 700 display type.
- **Eyebrow labels:** 10px, uppercase, `letter-spacing: 0.5px`, weight 400 — above nearly every section. This is the single most recognizable Palantir tic.
- **Body:** 18px default (not 16px). 16px for secondary/meta.
- **Scale:** 10 / 14 / 16 / 18 / 20 / 30 / 34 / 48 / 80px.

### Components

- **Buttons: `border-radius: 0`.** Square corners throughout. Two variants: solid `#1E2124` on white text, and white with `1px solid #1E2124`. Padding ~`14px 19px`.
- **Cards:** hairline `1px solid #DBDBDB`, no shadow, no radius. Hover = border darkens or background shifts to `#F3F3F3`.
- **Grid:** full-bleed sections with an inner max-width ~1280px; generous vertical rhythm (96–160px section padding).
- **Motion:** subtle scroll-triggered fade/rise (Framer Motion `whileInView`), 400–600ms, small travel. No parallax, no bounce.
- **Video:** Palantir runs 6 muted autoplay loops on the homepage. Use short looping product/abstract clips as section backdrops and in the hero. Poster frames + `prefers-reduced-motion` fallbacks required.

---

## 2. Page Inventory (40 routes)

URLs preserved exactly from the current site.

### Top level
| Route | Notes |
|---|---|
| `/` | Homepage |
| `/about-us-2/` | About (keep ugly slug for SEO; add `/about/` alias) |
| `/careers/` | Careers + job listings |
| `/security-practices/` | Security |
| `/alliances/` | Partners |
| `/blogs/` | Blog index |
| `/case-study/` | Case study index |
| `/media/` | Media/press |
| `/contact-us/` | Contact |
| `/terms-of-service/`, `/privacy-policy/`, `/cookies/` | Legal |

### Products (5)
| Route | Product | Positioning |
|---|---|---|
| `/amplifi/` | **Amplifi** | Enterprise AI platform — unifies structured + unstructured data into a queryable knowledge base; deploy custom agents |
| `/drex/` | **DREX** | AI data extraction from engineering drawings |
| `/scaida/` | **Scaida** | AI medical imaging diagnostic assistant |
| `/authentify/` | **Authentify** | AI deepfake detection and identity authentication |
| `/voice-ai/` | **Voice AI** | Voice interaction / hands-free interface platform |

### Services (4)
| Route | Service | Sub-offerings |
|---|---|---|
| `/services/data-services/` | Data Services | Data/BI Strategy · Data Quality & Governance · Data Warehousing · Data Engineering · IoT Data Integration · Enterprise Information Management |
| `/services/advanced-analytics/` | Advanced Analytics | Predictive Analytics · Computer Vision · Data Visualization · Business Intelligence · Deep Learning · NLP |
| `/services/digital-enterprise-services/` | Digital & Enterprise | Digital Strategy through AI · Product Dev w/ GenAI · Data Integrators & Accelerators · Cloud Platform Migration · Process Automation (AI/RPA) |
| `/services/it-services/` | Managed Services | Support · Maintenance · Monitoring · Project Management · Continuous Improvement · Partner Affiliation |

### Sectors (7)
`/sectors/finance/` · `/sectors/energy-2/` · `/sectors/healthcare/` · `/sectors/infrastructure/` · `/sectors/retail/` · `/sectors/utilities/` · `/natural-resources/`

One shared template. Energy carries 12 solution areas (predictive maintenance, asset management, workflow optimization, risk management, APM, supply chain, data integration, digitization, managed services, turnaround planning, operational insight, ECM migrations) — mirror this depth per sector.

### Case Studies (9 MDX entries)
| Title | Sector |
|---|---|
| Intelligent Power Demand Forecast to Minimize "Order-Consumption" Gap | Energy |
| Barrier-Free Electronic Tolling System | Infrastructure |
| Automation: Data Extraction & Entry for Accounts Payable | Finance |
| Enable Data Analytics and Reporting Using Azure Services | Enterprise |
| Enhance Radiology Screening with Deep Learning | Healthcare |
| Computer Vision to Personalize Customer Service | Retail |
| Customer 360° View — Buying Behavior and Churn | Retail/Finance |
| Asset Management Program, Energy Sector | Energy |
| Remote Asset Monitoring via Centralized Dashboards | Enterprise |

Plus long-form articles: *OSDU Adoption: Building the AI-Ready Data Foundation for Energy*, *Optimizing the Crude Oil Supply Chain in Canada*.

---

## 3. Navigation

Palantir's header is spare: a wordmark, a handful of links, one square `Get Started` button. Mirror that.

```
Logo    Platform ▾   Services ▾   Sectors ▾   Impact   Company ▾        [ Get Started ]
```

- **Platform** → Amplifi (featured), DREX, Scaida, Authentify, Voice AI
- **Services** → the 4 service pillars
- **Sectors** → the 7 industries
- **Impact** → Case Studies (flat link — borrows Palantir's `/impact/` framing)
- **Company** → About, Careers, Alliances, Security, Media, Blogs

Mega-menu on a `#F3F3F3` panel with hairline dividers, 10px uppercase column headers, no rounded corners.

**Footer:** four columns (Platform / Services / Company / Legal) + the three office locations with phone numbers, `info@` and `support@` emails, and social links.

---

## 4. Homepage Composition

1. **Hero** — muted autoplay video backdrop, light-weight headline. Rewrite of *"Hunt Powerful Insights by unifying unstructured and structured Data."* Two square CTAs: `Get Started` / `Book a Demo`.
2. **Eyebrow: OUR PLATFORM** — the 5 products as hairline-bordered cards with looping clips.
3. **Eyebrow: WHAT WE DO** — 4 service pillars.
4. **Metrics band** — dark `#1E2124` section. *Current site ships placeholder stats — real numbers needed (see Open Questions).*
5. **Eyebrow: LATEST IMPACT** — 3 featured case studies.
6. **Eyebrow: SECTORS** — 7 industries as a compact hairline grid.
7. **Partners** — Databricks, Microsoft, Fivetran. Monochrome logos.
8. **Testimonials** — "What our partners say about us."
9. **Contact CTA** — square-bordered form band.

---

## 5. Page Templates (5 reusable)

- **Product** — hero w/ video · Problem · Solution · Features grid · Benefits · Use cases · Sample output · Demo CTA
- **Service** — hero · sub-offerings grid · Success Chronicles · expert profile · FAQ accordion · whitepaper CTA
- **Sector** — hero · solution areas grid · case studies · related resources · contact band
- **Article** (case study / blog) — MDX, wide measure, hairline pull-quotes, related items
- **Legal** — single column, generous measure

---

## 6. Build Order

1. **Foundation** — Next.js scaffold, Tailwind theme tokens, fonts, `Container`/`Section`/`Eyebrow`/`Button`/`Card` primitives, header + footer, motion wrappers
2. **Homepage** — full composition; this ratifies the design language before it multiplies
3. **Templates** — the 5 templates against one real page each
4. **Content fan-out** — remaining 35 pages + MDX pipeline for case studies/blogs/jobs
5. **Polish** — SEO metadata, OG images, sitemap, redirects, `prefers-reduced-motion`, WCAG AA contrast, Lighthouse pass, form wiring

---

## 7. Assets Needed

- Logo in SVG (current site's is a raster bitmap)
- Leadership headshots — 10 named people, consistent treatment. Palantir uses none; consider a text-only leadership list.
- Short looping video clips for hero + product sections (or license abstract data-viz footage)
- Product screenshots for Amplifi, DREX, Scaida, Authentify
- Partner logos in monochrome SVG (Databricks, Microsoft, Fivetran)

---

## 8. Open Questions

1. **Real metrics.** The current About page ships unfilled placeholders for clients, years, team size, locations. Palantir-grade design needs real numbers or the band gets cut.
2. **Accent color.** Recommend deriving one from the existing logo and using it at <5% surface area.
3. **Forms.** Where should contact/demo submissions go — email, HubSpot, Salesforce?
4. **Job listings.** MDX-per-role, or feed from an ATS (Greenhouse/Lever)?
5. **Leadership photos.** Include headshots, or go text-only like Palantir?

---

## Reference: Company Facts

- **Mission:** "Accelerate the journey from data to decision support for our customers and deliver business value using data and AI."
- **Values:** Building Lasting Relationships · Beyond Duty Attitude · Benchmark Quality · Customer Centricity · Integrity
- **Leadership:** Kumar Surender Sinwar (Founder & CEO) · Karthik Jayaram (Chief AI & Product Advisor) · Michael Holzer (VP, US Operations & BD) · Vinay Sinwar (Head of India Ops) · Sulekha Yadav (Director, IT Service Delivery) · Tejo Adusumilli (Director, Healthtech) · Arjun Banga (Director, Energy & Resources) · Mahesh Shankar (Head of Engineering) · Rinku Sinwar (Head of Finance) · Hanna Deo (Manager, HR & Corporate Services)
- **Offices:** Surrey BC · Calgary AB · Houston TX · Jaipur, Rajasthan
- **Contact:** info@thoughtswinsystems.com · support@thoughtswinsystems.com · CA +1 (604) 496-1799 · US +1 (281) 849-3150 · IN +91 9001965135
- **Partners:** Databricks, Microsoft, Fivetran
