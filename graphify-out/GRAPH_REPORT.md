# Graph Report - digital-metrya-docs  (2026-11-30)

## Corpus Check
- Corpus is ~46,350 words - fits in a single context window. You may not need a graph.

## Summary
- 178 nodes · 222 edges · 10 communities (9 shown, 1 thin omitted)
- Extraction: 78% EXTRACTED · 22% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Landing Page & Enquiry Flow
- Brand System & Documentation
- Visual Brand Assets
- Static Build Script
- Website Strategy & Typography
- Wedding & Graduation Previews
- Package Manifest
- Album Invitation Showcase
- Vercel Deployment Config

## God Nodes (most connected - your core abstractions)
1. `04-design-direction Design Direction` - 12 edges
2. `Digital Metrya Brand Sheet (brand/brand-sheet.jpg)` - 12 edges
3. `01-brand-system Brand Guidelines v1` - 11 edges
4. `Digital Metrya Landing Page (index.html)` - 10 edges
5. `Tamirat & Deborah Wedding Invitation Page (public/wedding/index.html)` - 10 edges
6. `00-README Website Build Pack Index` - 9 edges
7. `02-strategy Website Strategy` - 9 edges
8. `03-sitemap-and-copy Sitemap & Copy Specification` - 9 edges
9. `05-tech-and-build-plan Tech & Build Plan` - 7 edges
10. `07-marketing-launch Marketing & Launch Plan` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Public Brand Sheet (public/brand/brand-sheet.jpg)` --semantically_similar_to--> `Digital Metrya Brand Sheet (brand/brand-sheet.jpg)`  [INFERRED] [semantically similar]
  public/brand/brand-sheet.jpg → brand/brand-sheet.jpg
- `Horizontal Reference Logo (docs/logo-horizontal-reference.png)` --semantically_similar_to--> `Horizontal Logo (brand/logo-horizontal.png)`  [INFERRED] [semantically similar]
  docs/logo-horizontal-reference.png → brand/logo-horizontal.png
- `Public Horizontal Logo (public/brand/logo-horizontal.png)` --semantically_similar_to--> `Horizontal Logo (brand/logo-horizontal.png)`  [INFERRED] [semantically similar]
  public/brand/logo-horizontal.png → brand/logo-horizontal.png
- `Selamawit Tesfaye Graduation Invitation Preview UI (samples)` --semantically_similar_to--> `Selamawit Tesfaye Graduation Invitation Preview UI`  [INFERRED] [semantically similar]
  samples/demo-album-invit.jpg → public/samples/demo-album-invit.jpg
- `Tamirat and Deborah Wedding Invitation Hero UI (samples JPG)` --semantically_similar_to--> `Tamirat and Deborah Wedding Invitation Hero UI (JPG)`  [INFERRED] [semantically similar]
  samples/demo-tamirat-deborah.jpg → public/samples/demo-tamirat-deborah.jpg

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Digital Metrya Brand Color Palette** — brand_brand_sheet_color_primary_6d28d9, brand_brand_sheet_color_secondary_a78bfa, brand_brand_sheet_color_accent_ede9fe [EXTRACTED 1.00]
- **Digital Metrya Core Brand Visual Assets** — brand_brand_sheet_asset, brand_logo_horizontal_asset, brand_icon_only_asset, brand_app_icon_asset, brand_logo_mark_asset, brand_logo_asset [EXTRACTED 1.00]
- **Public Brand Directory Mirrors** — public_brand_app_icon_asset, public_brand_brand_sheet_asset, public_brand_icon_only_asset, public_brand_logo_horizontal_asset, public_brand_logo_mark_asset, public_brand_logo_asset [INFERRED 0.95]
- **Digital Metrya Brand & Invitation Platform Showcase** — public_samples_digital_metrya_couple_brand_identity, public_samples_digital_metrya_couple_brand_promo_graphic, public_samples_tamirat_deborah_phone_mockup_promo, public_samples_demo_album_invit_graduation_preview_ui [EXTRACTED 1.00]
- **AASTU ECSF Yigebahal Album Launch Invitation Flow** — public_samples_demo_album_invit_aastu_album_envelope_cover, public_samples_demo_album_invit_wax_seal_open_cta, public_samples_demo_yigebahal_album_jpg_card_generator_ui, public_samples_demo_yigebahal_album_jpg_event_details_card [INFERRED 0.95]
- **Tamirat and Deborah Wedding Invitation & Promo Mockup** — public_samples_demo_tamirat_deborah_jpg_wedding_hero_ui, public_samples_demo_tamirat_deborah_png_wedding_hero_ui, public_samples_tamirat_deborah_phone_mockup_promo [EXTRACTED 1.00]

## Communities (10 total, 1 thin omitted)

### Community 0 - "Landing Page & Enquiry Flow"
Cohesion: 0.07
Nodes (33): Digital Metrya Schema.org ProfessionalService & Open Graph Metadata, Event Enquiry Form & /api/enquiry + Telegram Handler (handleEnquiry), Hero 3 Overlapping Mobile Mockups Stage, Amharic/English Bilingual i18n Dictionary & Language Toggle, Digital Metrya Landing Page (index.html), Live Sample Projects (Tamirat & Deborah, Yigebahal, Habesha Graduation), Nael Goh @font-face Declarations & CSS Design Tokens, Invitation Packages (Essential 6,000, Signature 11,500, Royal 16,500, Imperial 24,500 ETB) & Add-ons (+25 more)

### Community 1 - "Brand System & Documentation"
Cohesion: 0.10
Nodes (24): 00-README Website Build Pack Index, Brand Color Tokens (#6D28D9, #A78BFA, #EDE9FE, #24104F, #FFFFFF), 01-brand-system Brand Guidelines v1, Brand Identity & Mobile Phone + Quill Symbol, 12-Column Grid & Spacing Tokens, Warm, Jargon-Free Brand Voice, EN | Amharic Language Switch & Microcopy Rules, 03-sitemap-and-copy Sitemap & Copy Specification (+16 more)

### Community 2 - "Visual Brand Assets"
Cohesion: 0.11
Nodes (23): App Icon (brand/app-icon.png), Simplified White Smartphone and Quill Nib Emblem, Digital Metrya Brand Sheet (brand/brand-sheet.jpg), Accent Brand Color #EDE9FE, Primary Brand Color #6D28D9, Secondary Brand Color #A78BFA, Brand Pillars: Ideas, Content, Impact, Stacked Logo Layout Variant (+15 more)

### Community 3 - "Static Build Script"
Cohesion: 0.09
Nodes (18): brandSources, copyDirToPublic(), fontDir, fs, path, publicBrandDir, publicDir, publicSamplesDir (+10 more)

### Community 4 - "Website Strategy & Typography"
Cohesion: 0.12
Nodes (19): Pre-Coding Open Decisions Checklist, Typography System (Poppins, Inter, Noto Sans Ethiopic), Target Audience Segments (Couples, Parents, Graduates, Authors/Businesses), Conversion Targets (4% Order Clicks, 40% Demo Opens), 02-strategy Website Strategy, 6 Launch Occasions, Package Offer Structure (Simple, Signature, Custom), Phased Build Plan (Phases 0-8) (+11 more)

### Community 5 - "Wedding & Graduation Previews"
Cohesion: 0.14
Nodes (15): Bilingual Amharic-English Switcher Pattern, Traditional Ethiopian Geometric Border Motif, Graduation Melody Audio Player Widget, Selamawit Tesfaye Graduation Invitation Preview UI, Wedding RSVP and Schedule Action Pattern, Tamirat and Deborah Wedding Invitation Hero UI (JPG), Tamirat and Deborah Wedding Invitation Hero UI (PNG), Digital Metrya Brand Identity (Purple Quill Logo & digitalmetrya.com) (+7 more)

### Community 6 - "Package Manifest"
Cohesion: 0.17
Nodes (11): author, dependencies, description, keywords, license, name, scripts, build (+3 more)

### Community 7 - "Album Invitation Showcase"
Cohesion: 0.25
Nodes (9): AASTU ECSF Album Launch Sealed Envelope Cover UI, Musical Note Wax Seal & Open Invitation CTA, AASTU ECSF Yigebahal Digital Invitation Card Generator UI (JPG), Yigebahal Album Launch Event Card (5 Dec 2026, Mekanisa Mekane Yesus), Single vs Multiple Card Batch Generation Mode, AASTU ECSF Yigebahal Digital Invitation Card Generator UI (PNG), AASTU ECSF Album Launch Sealed Envelope Cover UI (samples), AASTU ECSF Yigebahal Digital Invitation Card Generator UI (samples JPG) (+1 more)

### Community 8 - "Vercel Deployment Config"
Cohesion: 0.25
Nodes (7): buildCommand, cleanUrls, framework, outputDirectory, rewrites, trailingSlash, version

## Knowledge Gaps
- **46 isolated node(s):** `Brand Identity & Mobile Phone + Quill Symbol`, `12-Column Grid & Spacing Tokens`, `Warm, Jargon-Free Brand Voice`, `Launch Sitemap & Dynamic Routes`, `SEO Title, Meta, H1 & OG Image Rules` (+41 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 83 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `00-README Website Build Pack Index` connect `Brand System & Documentation` to `Website Strategy & Typography`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Digital Metrya Brand Sheet (brand/brand-sheet.jpg)` (e.g. with `Smartphone and Quill Emblem with Swoosh and Sparkles` and `Icon Only Asset (brand/icon-only.png)`) actually correct?**
  _`Digital Metrya Brand Sheet (brand/brand-sheet.jpg)` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Brand Identity & Mobile Phone + Quill Symbol`, `12-Column Grid & Spacing Tokens`, `Warm, Jargon-Free Brand Voice` to the rest of the system?**
  _46 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Landing Page & Enquiry Flow` be split into smaller, more focused modules?**
  _Cohesion score 0.07308377896613191 - nodes in this community are weakly interconnected._
- **Why does `01-brand-system Brand Guidelines v1` connect `Brand System & Documentation` to `Website Strategy & Typography`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Tamirat & Deborah Wedding Invitation Page (public/wedding/index.html)` (e.g. with `Live Sample Projects (Tamirat & Deborah, Yigebahal, Habesha Graduation)` and `Tamirat & Deborah Wedding Page (wedding/index.html)`) actually correct?**
  _`Tamirat & Deborah Wedding Invitation Page (public/wedding/index.html)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Brand System & Documentation` be split into smaller, more focused modules?**
  _Cohesion score 0.1028225806451613 - nodes in this community are weakly interconnected._