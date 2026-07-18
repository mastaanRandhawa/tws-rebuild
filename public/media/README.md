# Media assets

Drop a file named `<id>.<ext>` into this folder and it appears on the site automatically — no code change needed.

- **Images** — `.avif` `.webp` `.jpg` `.png` `.svg` (first match wins). Export at the listed pixel size.
- **Videos** — `.webm` and `.mp4` (ship both). Muted, seamless loop, 8–15s, no audio track.
- **Posters** — every video needs `<id>-poster.jpg`. It is what reduced-motion users see.

**Status: 0/42 required assets supplied.**

28 slots currently show *interim generated artwork* — abstract SVGs built from the brand palette, not real assets. They are marked `interim` below and should still be replaced. 28/52 slots are non-empty in total.

Until a file exists the site renders a labelled placeholder at the exact aspect ratio, so nothing shifts when the real asset lands.

## `/`

| Status | File | Size | What it should be |
|---|---|---|---|
| needed | `home-hero.mp4` | 1920&times;1080 | **Homepage hero loop** — Muted ambient loop behind the headline, 8–15s, seamless. Abstract data motion, pipelines, or slow drone over infrastructure. Must stay legible under text — low contrast, no busy centre. Falls back to the hairline grid if absent. |
| needed | `home-platform.mp4` | 1600&times;900 | **Platform overview reel** — Short product reel cutting between Amplifi, DREX, Scaida and Authentify interfaces. Screen-recorded UI is fine; no voiceover. |
| needed | `home-positioning.jpg` | 1000&times;1250 | **Positioning portrait** — Portrait-orientation shot for the dark 'Most AI pilots fail on data' band. Engineers at work, a control room, or an operations floor. Will sit on #1E2124 — shoot or grade dark. |

## `/amplifi/`

| Status | File | Size | What it should be |
|---|---|---|---|
| needed | `product-amplifi-hero.mp4` | 1920&times;1080 | **Amplifi — hero loop** — Ambient loop for the Amplifi hero. Enterprise AI platform. Same treatment as the homepage hero: low contrast, seamless, no centre detail. |
| interim | `product-amplifi-ui.jpg` | 2000&times;1250 | **Amplifi — interface** — Real screenshot of the Amplifi interface at 2x. Crop to the part that demonstrates what it does — Enterprise AI platform. Redact any client data before export. |

## `/drex/`

| Status | File | Size | What it should be |
|---|---|---|---|
| needed | `product-drex-hero.mp4` | 1920&times;1080 | **DREX — hero loop** — Ambient loop for the DREX hero. Engineering document extraction. Same treatment as the homepage hero: low contrast, seamless, no centre detail. |
| interim | `product-drex-ui.jpg` | 2000&times;1250 | **DREX — interface** — Real screenshot of the DREX interface at 2x. Crop to the part that demonstrates what it does — Engineering document extraction. Redact any client data before export. |

## `/scaida/`

| Status | File | Size | What it should be |
|---|---|---|---|
| needed | `product-scaida-hero.mp4` | 1920&times;1080 | **Scaida — hero loop** — Ambient loop for the Scaida hero. Medical imaging AI. Same treatment as the homepage hero: low contrast, seamless, no centre detail. |
| interim | `product-scaida-ui.jpg` | 2000&times;1250 | **Scaida — interface** — Real screenshot of the Scaida interface at 2x. Crop to the part that demonstrates what it does — Medical imaging AI. Redact any client data before export. |

## `/authentify/`

| Status | File | Size | What it should be |
|---|---|---|---|
| needed | `product-authentify-hero.mp4` | 1920&times;1080 | **Authentify — hero loop** — Ambient loop for the Authentify hero. Deepfake detection. Same treatment as the homepage hero: low contrast, seamless, no centre detail. |
| interim | `product-authentify-ui.jpg` | 2000&times;1250 | **Authentify — interface** — Real screenshot of the Authentify interface at 2x. Crop to the part that demonstrates what it does — Deepfake detection. Redact any client data before export. |

## `/voice-ai/`

| Status | File | Size | What it should be |
|---|---|---|---|
| needed | `product-voice-ai-hero.mp4` | 1920&times;1080 | **Voice AI — hero loop** — Ambient loop for the Voice AI hero. Conversational interface. Same treatment as the homepage hero: low contrast, seamless, no centre detail. |
| interim | `product-voice-ai-ui.jpg` | 2000&times;1250 | **Voice AI — interface** — Real screenshot of the Voice AI interface at 2x. Crop to the part that demonstrates what it does — Conversational interface. Redact any client data before export. |

## `/services/data-services/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `service-data-services.jpg` | 1600&times;900 | **Data Services — visual** — Supporting image for Data Services. Architecture diagram, dashboard, or team-at-work shot. Avoid stock-photo handshakes. |

## `/services/advanced-analytics/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `service-advanced-analytics.jpg` | 1600&times;900 | **Advanced Analytics — visual** — Supporting image for Advanced Analytics. Architecture diagram, dashboard, or team-at-work shot. Avoid stock-photo handshakes. |

## `/services/digital-enterprise-services/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `service-digital-enterprise-services.jpg` | 1600&times;900 | **Digital & Enterprise Services — visual** — Supporting image for Digital & Enterprise Services. Architecture diagram, dashboard, or team-at-work shot. Avoid stock-photo handshakes. |

## `/services/it-services/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `service-it-services.jpg` | 1600&times;900 | **Managed Services — visual** — Supporting image for Managed Services. Architecture diagram, dashboard, or team-at-work shot. Avoid stock-photo handshakes. |

## `/sectors/energy-2/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `sector-energy.jpg` | 1600&times;1067 | **Energy — sector image** — Environment shot for energy: real operating context, not metaphor. Operational excellence across the asset lifecycle. |

## `/sectors/finance/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `sector-finance.jpg` | 1600&times;1067 | **Finance — sector image** — Environment shot for finance: real operating context, not metaphor. Decisions that stand up to audit. |

## `/sectors/healthcare/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `sector-healthcare.jpg` | 1600&times;1067 | **Healthcare — sector image** — Environment shot for healthcare: real operating context, not metaphor. Clinical time back to clinical work. |

## `/sectors/infrastructure/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `sector-infrastructure.jpg` | 1600&times;1067 | **Infrastructure — sector image** — Environment shot for infrastructure: real operating context, not metaphor. Assets that report their own condition. |

## `/sectors/retail/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `sector-retail.jpg` | 1600&times;1067 | **Retail — sector image** — Environment shot for retail: real operating context, not metaphor. Understand the customer you already have. |

## `/sectors/utilities/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `sector-utilities.jpg` | 1600&times;1067 | **Utilities — sector image** — Environment shot for utilities: real operating context, not metaphor. Match supply to a demand curve that keeps moving. |

## `/natural-resources/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `sector-natural-resources.jpg` | 1600&times;1067 | **Natural Resources — sector image** — Environment shot for natural resources: real operating context, not metaphor. From exploration data to production decisions. |

## `/case-study/intelligent-power-demand-forecast/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `case-intelligent-power-demand-forecast.jpg` | 1600&times;900 | **Case study — Utilities** — Header image for "Intelligent power demand forecast to minimize the order-consumption gap". Client site, the delivered interface, or the asset class involved. Confirm client permission before use. |

## `/case-study/barrier-free-electronic-tolling-system-for-efficient-road-usage/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `case-barrier-free-electronic-tolling-system-for-efficient-road-usage.jpg` | 1600&times;900 | **Case study — Infrastructure** — Header image for "Barrier-free electronic tolling for efficient road usage". Client site, the delivered interface, or the asset class involved. Confirm client permission before use. |

## `/case-study/automation-data-extraction-reading-reporting-and-data-entry-for-account-payables/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `case-automation-data-extraction-reading-reporting-and-data-entry-for-account-payables.jpg` | 1600&times;900 | **Case study — Finance** — Header image for "Automating extraction, reading, and data entry for accounts payable". Client site, the delivered interface, or the asset class involved. Confirm client permission before use. |

## `/case-study/enable-data-analytics-and-reporting-using-azure-services/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `case-enable-data-analytics-and-reporting-using-azure-services.jpg` | 1600&times;900 | **Case study — Enterprise** — Header image for "Enabling data analytics and reporting with Azure services". Client site, the delivered interface, or the asset class involved. Confirm client permission before use. |

## `/case-study/enhance-radiology-screening-processes-leveraging-deep-learning-technology/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `case-enhance-radiology-screening-processes-leveraging-deep-learning-technology.jpg` | 1600&times;900 | **Case study — Healthcare** — Header image for "Enhancing radiology screening with deep learning". Client site, the delivered interface, or the asset class involved. Confirm client permission before use. |

## `/case-study/utilize-computer-vision-to-personalize-customer-service-experience/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `case-utilize-computer-vision-to-personalize-customer-service-experience.jpg` | 1600&times;900 | **Case study — Retail** — Header image for "Computer vision to personalize the customer service experience". Client site, the delivered interface, or the asset class involved. Confirm client permission before use. |

## `/case-study/customer-360-view-that-explains-buying-behavior-and-churn-across-segments/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `case-customer-360-view-that-explains-buying-behavior-and-churn-across-segments.jpg` | 1600&times;900 | **Case study — Retail & Finance** — Header image for "A customer 360 view that explains buying behavior and churn". Client site, the delivered interface, or the asset class involved. Confirm client permission before use. |

## `/case-study/asset-management-program/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `case-asset-management-program.jpg` | 1600&times;900 | **Case study — Energy** — Header image for "Asset management program for a premium energy client". Client site, the delivered interface, or the asset class involved. Confirm client permission before use. |

## `/case-study/enable-customer-remote-monitoring-of-assets-through-centralized-dashboards-2/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `case-enable-customer-remote-monitoring-of-assets-through-centralized-dashboards-2.jpg` | 1600&times;900 | **Case study — Enterprise** — Header image for "Remote asset monitoring through centralized dashboards". Client site, the delivered interface, or the asset class involved. Confirm client permission before use. |

## `/blogs/osdu-adoption-ai-ready-data-foundation-for-energy/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `blog-osdu-adoption-ai-ready-data-foundation-for-energy.jpg` | 1600&times;900 | **Article header** — Header image for the article. Diagrams and charts work better than photography here. |

## `/blogs/optimizing-the-crude-oil-supply-chain-in-canada/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `blog-optimizing-the-crude-oil-supply-chain-in-canada.jpg` | 1600&times;900 | **Article header** — Header image for the article. Diagrams and charts work better than photography here. |

## `/blogs/why-most-ai-pilots-never-reach-production/`

| Status | File | Size | What it should be |
|---|---|---|---|
| interim | `blog-why-most-ai-pilots-never-reach-production.jpg` | 1600&times;900 | **Article header** — Header image for the article. Diagrams and charts work better than photography here. |

## `/about-us-2/`

| Status | File | Size | What it should be |
|---|---|---|---|
| needed | `about-team.jpg` | 1920&times;1080 | **Team / office** — Wide shot of the team or an office. Candid over posed. Used at the top of the About page. |
| optional | `leader-kumar-surender-sinwar.jpg` | 800&times;800 | **Kumar Surender Sinwar** — Square headshot, consistent crop and background across all ten. Founder & Chief Executive Officer. Leave every slot empty rather than filling some — the list is designed to read well without photos. |
| optional | `leader-karthik-jayaram.jpg` | 800&times;800 | **Karthik Jayaram** — Square headshot, consistent crop and background across all ten. Chief AI and Product Advisor. Leave every slot empty rather than filling some — the list is designed to read well without photos. |
| optional | `leader-michael-holzer.jpg` | 800&times;800 | **Michael Holzer** — Square headshot, consistent crop and background across all ten. VP, US Operations & Business Development. Leave every slot empty rather than filling some — the list is designed to read well without photos. |
| optional | `leader-vinay-sinwar.jpg` | 800&times;800 | **Vinay Sinwar** — Square headshot, consistent crop and background across all ten. Head of India Operations. Leave every slot empty rather than filling some — the list is designed to read well without photos. |
| optional | `leader-sulekha-yadav.jpg` | 800&times;800 | **Sulekha Yadav** — Square headshot, consistent crop and background across all ten. Director, IT Service Delivery. Leave every slot empty rather than filling some — the list is designed to read well without photos. |
| optional | `leader-tejo-adusumilli.jpg` | 800&times;800 | **Tejo Adusumilli** — Square headshot, consistent crop and background across all ten. Director, Healthtech Services. Leave every slot empty rather than filling some — the list is designed to read well without photos. |
| optional | `leader-arjun-banga.jpg` | 800&times;800 | **Arjun Banga** — Square headshot, consistent crop and background across all ten. Director, Energy & Resources. Leave every slot empty rather than filling some — the list is designed to read well without photos. |
| optional | `leader-mahesh-shankar.jpg` | 800&times;800 | **Mahesh Shankar** — Square headshot, consistent crop and background across all ten. Head of Engineering. Leave every slot empty rather than filling some — the list is designed to read well without photos. |
| optional | `leader-rinku-sinwar.jpg` | 800&times;800 | **Rinku Sinwar** — Square headshot, consistent crop and background across all ten. Head of Finance. Leave every slot empty rather than filling some — the list is designed to read well without photos. |
| optional | `leader-hanna-deo.jpg` | 800&times;800 | **Hanna Deo** — Square headshot, consistent crop and background across all ten. Manager, HR and Corporate Services. Leave every slot empty rather than filling some — the list is designed to read well without photos. |

## `/careers/`

| Status | File | Size | What it should be |
|---|---|---|---|
| needed | `careers-culture.jpg` | 1600&times;1067 | **Culture image** — People actually working — pairing at a screen, a whiteboard, the Jaipur or Surrey office. Sets the tone for candidates. |

## `/media/`

| Status | File | Size | What it should be |
|---|---|---|---|
| needed | `media-press.jpg` | 1600&times;900 | **Press image** — Approved press photo — leadership headshot at speaking engagement, or office exterior. Downloadable by journalists. |

## `/alliances/`

| Status | File | Size | What it should be |
|---|---|---|---|
| needed | `partner-databricks.jpg` | 500&times;200 | **Databricks logo** — Databricks wordmark as monochrome SVG, cleared for partner use. Sits on white and on #F3F3F3. |
| needed | `partner-microsoft.jpg` | 500&times;200 | **Microsoft logo** — Microsoft wordmark as monochrome SVG, cleared for partner use. Sits on white and on #F3F3F3. |
| needed | `partner-fivetran.jpg` | 500&times;200 | **Fivetran logo** — Fivetran wordmark as monochrome SVG, cleared for partner use. Sits on white and on #F3F3F3. |

## Notes

- **Hero videos** fall back to the animated hairline grid when absent, not to a placeholder box — a hero never shows an empty slot behind live text.
- **Leadership headshots are all-or-nothing.** The About page only switches to the photo layout once all ten exist; a mix of photos and blanks looks worse than the text list, which is a deliberate design choice.
- Keep client-identifying detail out of product screenshots and case-study images. Confirm permission before publishing anything showing a client site.
