# Case Study: VW.com (Volkswagen of America): Full Depth

**URL:** https://www.vw.com/en.html
**Reviewed:** 25 Nov 2026 (desktop 800px + mobile 375px)
**Market:** United States: English (`/en/`) and Spanish (`/es/`). Links to vw.ca for Canada.
**Pages examined:** about 30 pages plus 4 interactive tools (Builder, Inventory, Dealer Search, Offers)

---

## Contents
1. Executive summary
2. Business goals and audience
3. Brand, voice and messaging
4. Information architecture
5. Global UI (header, mega-menu, footer)
6. Homepage teardown
7. Model line-up and model pages (all 10 models)
8. Category pages (SUV, EV)
9. Shopping tools: Builder, Inventory, Offers, Dealer Search
10. Shopping and finance content
11. Owners and services
12. Brand and community pages
13. Visual design system
14. Mobile experience
15. Technology stack and performance
16. SEO
17. Accessibility, privacy and legal
18. Conversion strategy (how the site sells)
19. Strengths, weaknesses and recommendations
20. Blueprint for the recreation

---

## 1. Executive summary

VW.com is a **large, content-heavy automotive marketing and commerce site**. It is built on Adobe Experience Manager (AEM) and VW Group's **"Feature App" micro-frontend platform**, where interactive tools are separate React apps placed inside AEM pages.

It succeeds on **brand voice, clear calls to action, open pricing and owner support**. It struggles with **page weight, repeated content, loading states that show nothing until you enter a ZIP code, and a very large menu**.

Overall it is a polished, safe, corporate site: strong in content and consistency, weaker in speed and focus.

---

## 2. Business goals and audience

### Goals (in priority order, judged from the CTAs)
1. **Generate dealer leads.** "Search Inventory", "Find a Dealer" and "Build My Deal" appear everywhere.
2. **Drive configuration.** "Build your [model]" appears on every model hero.
3. **Promote offers and finance.** ZIP-based offers, VW Credit and the payment estimator.
4. **Retain owners.** The myVW app, online service booking, Carefree Coverage.
5. **Build the brand.** "People's car", U.S. Soccer, artists, heritage.
6. **Extra revenue.** DriverGear merchandise, the parts store, the tire store, accessories.

### Audience segments
| Segment | Hook on the site | Main entry point |
|---|---|---|
| Families | Atlas: 7 seats, 17 cupholders, AirConsole games; ID. Buzz: 3 rows | Homepage hero, SUV line-up |
| Enthusiasts | GTI ("original hot hatch"), Golf R 328 hp, Jetta GLI | Performance filter, hero slide 2 |
| Value / first-time buyers | Jetta $23,995, Taos $26,500, First-time Buyer Program, college-grad deal | Models grid, Purchase Programs |
| EV-curious | ID.4 291-mi range, 2-yr Electrify America Pass+, EV guide articles | EV line-up, "Introduction to EVs" |
| Used buyers | CPO: 100+ point inspection, 2 yr/24k warranty | Certified Pre-Owned |
| Existing owners | myVW app, recalls, manuals, Carefree Maintenance | Owners hub |
| Special groups | Military, Foreign Business Professionals, Driver Access ($1,000) | Purchase Programs / Benefits |
| Business | Fleet sales | Fleet link |
| Spanish speakers | Full `/es/` mirror | Language switch in footer |

---

## 3. Brand, voice and messaging

**Core idea:** *"Volkswagen, it's the people's car."* Every brand page connects back to **people and community**.

| Brand line | Where |
|---|---|
| "Why VW? We're glad you asked. We're about people." | Why VW |
| "We're all writing the Volkswagen story together" | Homepage |
| "Drivers like you write our story" / "Shaped by the People" | History |
| "We're sort of the 'people's people,' you know?" | Mission |
| "Drivers wanted.®" (the classic tagline, brought back) | DriverGear |
| "Bringing luxury to the people" | Why VW, Tiguan |

**How the voice works:**
- **Conversational asides:** "Fancy that.", "Nice.", "Glad you asked.", "(it's okay to stare)"
- **Self-aware humour:** "Good looks to impress the pickiest neighbors.", "Rear legroom for the lankiest teenagers."
- **Pairs of short phrases:** "Looks bold, is bold.", "Big on comfort, bigger on style."
- **Speaks to "you":** "Room for the whole family, related or not."
- **Each model has its own tone:**
  - Atlas: family and luxury
  - GTI: "A little aggressive? Maybe."
  - Jetta: "Hello, Jetta!"
  - Taos: "Get away with it"
  - Tiguan: a fun fact (the name blends *tiger* and *iguana*, from a magazine contest)
  - ID. Buzz: "personality for miles"

**Recurring proof points** (repeated across about 80% of pages):
- Carefree Coverage (2 years of free maintenance)
- IQ.DRIVE driver assistance
- Lower cost of maintenance than rivals
- "Assembled locally in Chattanooga, TN" (Atlas, ID.4)

---

## 4. Information architecture

```
vw.com/en
├── Models ─────────── All · SUV · Sedan · Compact · EV · /models/<name>.html (10 models)
├── Shop ───────────── Offers · Inventory · Builder · Financing & Leasing · Protection Plans
│                      · Purchase Programs (First-time, Military, Foreign Professionals)
│                      · CPO · Accessories · Fleet · Intro to EVs (article hub)
├── Owners ─────────── About My Vehicle (manuals, recalls, warning lights, software, videos, warranty)
│                      · Service & Maintenance (schedule, coverage, roadside, collision, express, EV, towing, financing)
│                      · Parts & Accessories (parts.vw.com, tires)
│                      · My Financial Account (VW Credit)
│                      · Apps & Connected (myVW, plans, SiriusXM)
│                      · Ownership Benefits (EV benefits, Driver Access, CPO)
├── About VW ───────── Mission & Values · History · Shaped by the People · Brand & Community
│                      · DriverGear · U.S. Soccer · Newsroom · Corporate
└── Utility ────────── Dealer Search · Help & Support (contact) · Why VW · Search · Account (myVW login)
```

**URL pattern:** `/en/<section>/<sub>/<page>.html`. These are flat, readable AEM paths. Feature apps add state to the URL: `builder.html/__app/atlas/se.app?modelYear-app=2027&trimName-app=SE&exteriorId-app=...`

**Depth:** at most 4 levels. Every inner page has breadcrumbs.

---

## 5. Global UI

### 5.1 Header
- **Desktop:** `[VW roundel] Menu · Offers · Find a Dealer · Search Inventory ........ [🔍] [👤]`
- **Mobile:** `[VW roundel] ........ [🔍] [👤] [☰]`
- White and sticky. Turns transparent over dark hero images (white logo and text).
- Only 4 text links, so the header stays very light. Everything else is in the mega-menu.

### 5.2 Mega-menu
- A full-screen overlay with 4 tabs (Models / Shop / Owners / About VW), each with grouped columns.
- **60+ links in total.** The Owners tab alone has 6 groups and about 35 links.

### 5.3 In-page anchor bar (homepage only)
A sticky secondary nav: *Back to Top · Watch the Video · Offers · Explore VW Models · Shaped by the People · DriverGear · Ownership*

### 5.4 Footer (about 45 links)
| Column | Links |
|---|---|
| Company | Why VW, Contact, Help Center, Careers, Corporate, Newsroom, US Media, Decarbonization Statements |
| Vehicles | SUVs, EVs, Compacts, Sedans, CPO |
| Shopping | Build & Price, Offers, Find a Dealer, Financing & Leasing, Fleet, Carefree Shopping |
| Owners | About My Vehicle, Schedule Service, Apps, Benefits, Recalls, Roadside, TDI Emissions Lookup, IUVP, Driver Accessibility |
| Social | Facebook, Instagram, X, YouTube, TikTok, LinkedIn |
| Language | English / Español |
| Legal | AdChoices, Privacy, Terms, "Do Not Sell or Share", Cookie Settings, CA Consumer Notice, EV Battery Label, Disconnect Remote Access, Emergency Responder guidance |

---

## 6. Homepage teardown

| # | Block | Content | Components | CTAs |
|---|---|---|---|---|
| 1 | Hero carousel | 2 slides: **2027 Atlas** ("Be yourself around the reimagined…") and **2027 Golf GTI** ("It's ready when you are", 241 hp / 273 lb-ft) | Full-bleed image, H1 over the image, pause button + pill progress dots | Meet the [model] (outline-white pill) · Search Inventory (filled-white pill) |
| 2 | Video row | "Room for the whole family" (NBC100 partner) · "Imagine a world of having it all" | Video cards, YouTube feature app | Watch the Video |
| 3 | Launch teaser | "Wake up, the all-new 2027 Atlas Cross Sport is dropping" | Image + copy | See the 2027 Atlas Cross Sport |
| 4 | Offers | ZIP-based offers carousel | Special-offers feature app | View offers |
| 5 | Model carousel | "Volkswagen innovation never stops. So let's go." | Models-carousel feature app | Per-model links |
| 6 | Brand pillars | Drive with confidence · Shop smart · Stay connected | 3-column cards | Learn more ×3 |
| 7 | Shaped by the People | Community storytelling | Image + copy | Watch the stories |
| 8 | DriverGear | Merchandise | Image + copy | Shop now |
| 9 | Owner support | Manuals, guides, scheduling, recalls | Image + copy, footnote | Visit Owners Section |
| 10 | Footer | — | — | — |

**Observation:** the carousel shows each slide in several DOM copies (one per breakpoint plus loop clones). As a result the homepage has **6 `<h1>` elements** and the hero text is repeated, which is bad for SEO and screen readers.

---

## 7. Models

### 7.1 Line-up and key specs

| Model | Year | Type | Starting MSRP | Headline specs | Hero line |
|---|---|---|---|---|---|
| **Jetta** | 2027 | Compact sedan | $23,995 | 158 hp / 184 lb-ft · 29/40 mpg · 14.1 cu ft trunk · 37.4" rear legroom | "Hello, Jetta!" |
| **Taos** | 2027 | Compact SUV (5 seat) | $26,500 | 174 hp · 27/35 mpg · 65.9 cu ft · 400 W audio | "Get away with it" |
| **Tiguan** | 2027 | Compact family SUV | $31,205 | 201 hp std / 268 hp avail · 69.8 cu ft · 15" screen · 1,800 lb tow | "Adventure is waiting" |
| **Jetta GLI** | 2027 | Sports sedan | $33,795 | 228 hp / 258 lb-ft · 36 psi boost · DCC | "The road's wide open" |
| **Golf GTI** | 2027 | Hot hatch | $34,905 | 241 hp / 273 lb-ft · 0–60 5.8 s · 32.9 psi · 12.9" screen | "Never settle." |
| **Atlas Cross Sport** | 2026 (2027 teased) | 2-row crossover SUV | $38,300 | 269 hp / 273 lb-ft · 77.6 cu ft · IIHS Top Safety Pick | "That turbo engine means business" |
| **Atlas** | 2027 | 3-row family SUV | $41,610 | 282 hp / 258 lb-ft · 95.4 cu ft · 5,000 lb tow · 29 hwy | "Big on comfort, bigger on style" |
| **ID.4** | 2026 | Electric SUV | $45,095 | 291-mi range · 0–60 <5 s (AWD) · 12.9" screen · built in Chattanooga | "The future of driving is here" |
| **Golf R** | 2026 | Performance AWD hatch | $49,455 | 328 hp · R-Performance 4MOTION · Euro Styling pkg | "Grabbing attention" |
| **ID. Buzz** | 2025 | Electric bus / van | $59,995 | 145.5 cu ft · 0–60 6 s (AWD) · 7 seats · two-tone paint | "Room for big adventures" |

**Atlas trims (from the Builder):** SE $41,610 · SE with Technology $45,610 · SEL R-Line $52,110 · SEL Premium R-Line $56,610

### 7.2 Models index page (`/en/models.html`)
- H1 "Models" with filter chips: **+ SUV · + Sedan · + Performance · + Electric · Open filter layer**
- A grid of model cards. Each card has:
  - a badge (**New** in purple, **Electric**, **View Offers** in yellow)
  - a studio image of the car on light grey
  - the model name
  - "MSRP starting at $X" with an ⓘ tooltip
- Below the grid: links to the category pages (SUVs / Sedans / Compacts / EVs)

### 7.3 Model page template (the same on all 10 models)

| Order | Section | Atlas example |
|---|---|---|
| 1 | **Hero:** full-screen image/video, H1, "Build your X" + "Search Inventory", "Scroll down" cue | "The 2027 Atlas. Big on comfort, bigger on style." |
| 2 | **Spec strip:** 4–6 big numbers with small labels | $41,610 · 282 hp · 95.4 cu ft · 5,000 lbs · 29 mpg |
| 3 | Breadcrumb + in-page tabs (Overview / **Offers**) | — |
| 4 | **Intro:** emotional headline + paragraph | "Inside your 2027 Atlas SUV, life can be beautiful" |
| 5 | **Fullscreen gallery / video** ("Enable fullscreen mode") | Exterior and interior media |
| 6 | **Feature stories:** alternating media and text blocks | AirConsole games, redesigned exterior, driver assistance, 15" display + AI voice, luxury |
| 7 | **Feature grid with category tabs** ("All (18) · Design (11) · Performance (2) · Technology (5)"), each tile opens a detail layer | 18 tiles |
| 8 | **Connectivity tabs** | Device Charging · App-Connect · In-Vehicle Premium · myVW |
| 9 | **Cross-sell** to the sibling model | → Atlas Cross Sport |
| 10 | **Carefree Coverage** block | 2 yr / 20k mi free maintenance |
| 11 | **Why VW** brand block | — |
| 12 | **Competitor comparison table** | vs Honda Pilot, Subaru Ascent, Hyundai Palisade |
| 13 | **Trim comparison** selector | 4 trims |
| 14 | Partner offer | Costco $1,250 / $1,000 |
| 15 | DriverGear collection | "Shop Atlas Collection" |
| 16 | **"Here's what's next"**: 3 cards | Build · Find a dealer · See more SUVs |
| 17 | Footnotes / legal | Numbered disclaimers |

**Variations by model:**
- **ID.4:** the spec strip is about benefits (range, charging pass, Black Package, screen, IQ.DRIVE, maintenance) rather than numbers.
- **Golf R:** the strip uses verb phrases ("Drive with Power", "Get Performance", "Reduce Weight").
- **GTI:** adds performance numbers (0–60, turbo psi) and a story about Clubsport ArtVelours seats and paddle shifters.
- **Jetta / GLI / Taos:** the hero has 2 copy variants that rotate (A/B-style).

**Atlas competitor table:**

| | VW Atlas | Honda Pilot | Subaru Ascent | Hyundai Palisade |
|---|---|---|---|---|
| Starting MSRP | $41,610 | $42,395 | $40,795 | $39,735 |
| 3rd-row legroom | **34.1 in** | 32.5 | 31.7 | 32.1 |
| Max cargo | **95.4 cu ft** | 87 | 75.6 | 86.7 |
| EPA city/hwy | **22/29** | 19/27 | 19/26 | 19/26 |
| HP / torque | 282/258 | 285/262 | 260/277 | 287/260 |
| 15" screen | **Available** | No | No | No |

VW shows this table even though the Atlas loses on price (vs. Subaru and Hyundai) and on horsepower. That honesty makes the table more believable.

---

## 8. Category pages

### SUV line-up (`/en/suv.html`)
- Hero "The Volkswagen SUV Lineup" + "Build Your SUV"
- One long block per SUV, ordered by price (Taos → Tiguan → Atlas Cross Sport → Atlas → ID.4…)
- Each block: year label, name, starting MSRP, a full paragraph, "Explore" + "Build" buttons

### EV line-up (`/en/electric-vehicles.html`)
- "Your modern drive, in VW electric vehicles energized for life."
- ID. Buzz and ID.4 blocks
- **EV Calculator**, plus Carefree Coverage, Safe & Secure and Vehicle Service Protection
- "We're proud to assemble each ID.4 in Chattanooga, Tennessee. That's the state we're in…" (a pun)

### Intro to EVs (`/en/electric-vehicles/introduction-to-electric-vehicles.html`)
An **article hub** that answers buyers' worries:
- Range anxiety
- Why switch
- How batteries work
- EV warranty
- Common misconceptions
- Fuel economy
- Auto shops in the EV era

This is content marketing aimed at search, sitting next to the shopping funnel.

---

## 9. Shopping tools (the "Feature Apps")

### 9.1 Builder / configurator (`/en/builder.html/__app/<model>.app`)
- **Step tabs:** All Models · Trim · Engine · Exterior · Interior · Wheels · Packages · Accessories · Summary
- **Layout:** the car render on the left (grey silhouette placeholder while loading), choices on the right, and a **sticky bottom bar with the running price** (e.g. **$43,135** for the Atlas SE including destination) + "Next Step →"
- **Trim cards:** name, "MSRP starting at", New/View Offers badges, a row of engine/transmission chips (Gas · Automatic · All Wheel Drive), and a "Compare variants" link
- **Exterior step:** colour swatches grouped as "Top coat – metallic / pearlescent", the colour name + "No additional cost", then wheels
- The URL stores the whole configuration (model, year, trim, colour codes), so a build can be shared or bookmarked
- A legal disclaimer sits under every step

### 9.2 Inventory search
- **Landing** (`/en/inventory.html`): hero "Each Volkswagen is something special. Find yours." + horizontal carousels of models (**SUVs and EVs**, **Sedans and Compacts**), each with "View Inventory".
- **Results:**
  1. **A ZIP modal first:** "Set your location: To find dealers, inventory, and special offers near you, we'll need your zip code."
  2. Header: "**209 results** starting from $24,167" (Jetta, ZIP 10001, 50 mi) + "Saved vehicles (0)" with a heart counter
  3. **Filter chips:** Model · New vehicle · ZIP/radius · + Add filter. Sort options: Price ↑ / Price ↓ / Distance ↑
  4. A **"Spotlight Dealer"** banner pins one dealer's car to the top
  5. **Vehicle card:**
     - image carousel (8 dots) and a heart to save
     - trim name and VIN
     - **Total MSRP**, with "Dealer sets final purchase price."
     - **"Build My Deal"** chip
     - colour, horsepower, fuel type, city/hwy EPA
     - stock status
     - dealer name and address
- **Issue:** the spotlight car appears again as the first normal result (a duplicate listing).

### 9.3 Offers (`/en/offers.html`)
- "Current Offers" + a ZIP field at top right
- Shows **skeleton loader cards** until regional offers load; nothing useful appears without a ZIP

### 9.4 Dealer Search (`/en/dealer-search.html`)
- H1 "VW Dealer Search", then a **full-width map** (North America) with **clustered numbered markers** (36, 65, 99+…)
- A floating panel: "Dealer search: type at least 3 characters" + geolocate button + "Show Filter"
- About 600 dealers nationwide (stated on the Shop page)

### 9.5 Other tools
- EV Calculator
- Payment estimator (VW Credit feature app)
- Black Book trade-in tool
- Online finance application
- Online service scheduling
- Parts store (parts.vw.com)
- Tire store

---

## 10. Shopping and finance content

| Page | Key content |
|---|---|
| **Carefree Shopping** (`/shop.html`) | "Shop how you want: click, call or come by." 600+ dealers. A tool grid: Builder, Inventory, Finance Application, Black Book Trade-In, Service Scheduling, Parts Store, Tire Store, DriverGear |
| **Financing & Leasing** | "Log in or register for My Account". Paths: Lease a VW / Lease a VW EV / end-of-lease · Finance a VW / EV / CPO · Protection plans · Insurance quote · Manage account · Lease timeline · Vehicle worth · FAQs |
| **Purchase Programs** | First-time Buyer · Military ("At ease behind the wheel") · Foreign Business Professionals ("your U.S. welcome wagon") · college-grad "double deal" |
| **Certified Pre-Owned** | Eligibility: ≤6 model years and ≤75k miles. 2 yr / 24k CPO warranty starting after the 4 yr / 50k NVLW · EV battery 8 yr / 100k (restores capacity to at least 70%) · $50 deductible · transferable (private sale) · 100+ point inspection (EVs get a Battery Health report) · CARFAX · 2 yr roadside · 3-month SiriusXM |
| **Costco partnership** | $1,250 (Executive) / $1,000 (Gold Star) on the 2026 Atlas; can be combined with VW discounts |

---

## 11. Owners and services

**Owners hub** (`/owners-and-services.html`): "Our commitment to and passion for supporting Volkswagen owners is an unwavering part of our mission."

Main blocks:
- Schedule service (24/7 online)
- Ownership benefits
- Connectivity and apps
- Learn about your vehicle
- IQ.DRIVE

### Carefree Coverage (standard on MY2020+)
| Coverage | Term |
|---|---|
| Scheduled Carefree Maintenance | 2 years (first 2 services; every 10k mi / 12 mo) |
| New Vehicle Limited Warranty | 4 yr / 50,000 mi |
| Roadside Assistance | 3 yr / 36,000 mi, 24/7 |
| High-Voltage Battery Warranty (EV) | 8 yr / 100,000 mi |
| Connected services | Remote Access, Safe & Secure, Vehicle Insights (myVW+) |

### myVW app
- Active coverages tracker
- Maintenance alerts, recall notices
- Dealer scheduling, service history and receipts
- One-tap roadside assistance
- Model-specific video playlists, a Virtual Assistant, a **dashboard warning-light scanner** (camera-based)
- Shop: offers, Wi-Fi Hotspot, Premium Speech subscriptions

### Driver Access Program
Up to **$1,000** reimbursement for accessibility modifications: hand controls, reduced-effort braking, pedal/steering extensions, adaptive controls, lifts. Must be claimed within 1 year of purchase.

### Help & Support (`/contact.html`)
| Channel | Details |
|---|---|
| Help Center | Searchable articles by category |
| VW Financial Services | 1-800-428-4034, Mon–Fri 8am–8pm ET |
| Customer CARE ("Creating A Relationship with Everyone") | 1-800-822-8987, Mon–Fri 8am–7pm ET |
| Chat | **"Temporarily unavailable and returning January 2027"** |

---

## 12. Brand and community pages

| Page | Content |
|---|---|
| **Why VW** | "Putting people first" → line-up → **IQ.DRIVE** carousel (Travel Assist, ACC, Active Blind Spot, Rear Traffic Alert, Front Assist, Emergency Assist, Lane Assist) → Carefree → Warranty → myVW+ → social |
| **Mission & Values** | "It takes drive to make change." Community first; **U.S. Soccer presenting partner** (Extended National Teams); artist collaborations (e.g. a Hispanic Heritage Month collaboration with an LA-based artist) |
| **Our History** | The Beetle arriving in New York → Bus → Rabbit → Jetta → GTI → Tiguan → Atlas → ID. Buzz. Volkswagen timeline. "Shaped by the People" |
| **Shaped by the People** | "Over the years, Volkswagen vehicles have been filled with many things: friends, surfboards, reels, entrepreneurs, dogs, and families." Real-owner stories, college-grad offer, model shortcuts, "share your VW story" on social |
| **Brand & Community** | Mission, DriverGear, heritage, "Assembled locally in Chattanooga" |
| **DriverGear** | Official merchandise store: Atlas Collection, "Drivers wanted.®" collection, Winter Collection, Men's / Women's / Lifestyle |

---

## 13. Visual design system

### 13.1 Typography (measured)
| Role | Font | Weight | Size |
|---|---|---|---|
| Display / H1 hero | `vw-head` | **200 (Light)** | about 44px desktop, about 36px mobile |
| Page H1 | `vw-head` | 200 | about 31px |
| Section H2 | `vw-head` | 200–400 | about 24–32px |
| Bold sub-heads ("Models", "Set your location") | `vw-head` | 700 | about 24–28px |
| Body | `vw-text` | 400 | 14–16px |
| Labels / chips / legal | `vw-text` | 400/700 | 11–13px |
| Extra scripts | `vw-text-ar` (Arabic), `roboto-vi` (Vietnamese) | | |

**Pattern:** a light, airy display headline + bold body/sub-text. Headings mix weights ("**4** variants", "**1** Wheel": number light, word bold).

### 13.2 Colour
| Token | Value | Usage |
|---|---|---|
| `--vw-navy-900` | `#1B2236` (measured) | Headings |
| `--vw-navy-800` | `#293043` (measured) | Body text |
| `--vw-blue` | about `#001E50` | Logo, primary filled buttons ("Next Step", "Search Inventory" on light) |
| `--vw-purple` | `#7A37B5` (measured) | "New" badge, saved-vehicles counter |
| `--vw-yellow` | about `#FFD100` | "View Offers" badge |
| `--vw-bg` | warm light grey, about `#F2F1EE` | Page background (offers, builder, inventory) |
| `--vw-surface` | `#FFFFFF` | Cards |
| `--vw-border` | about `#C2C6CC` | Card outlines, inputs |
| `--vw-brown-accent` | about `#8A6A4F` | Selected card outline / active tab in the builder |
| `--vw-white` | `#FFFFFF` | Text on hero media |

### 13.3 Shape and spacing
- **Buttons:** fully rounded pills (`border-radius: 100px`), about 44–48px tall, 16px text. Variants: filled navy, filled white, outline white, outline navy
- **Chips / badges:** pills, 24–32px tall
- **Cards:** about 8–12px radius, 1px border, no heavy shadows
- **Inputs:** about 8px radius, floating label ("Zip code"), leading icon
- Lots of whitespace: about 64–120px section padding on desktop

### 13.4 Component inventory
| Component | Where |
|---|---|
| Sticky header (transparent over hero) | Global |
| Mega-menu overlay with tabs | Global |
| Hero carousel (pause + pill progress) | Home |
| Fullscreen hero with scroll cue | Model pages |
| Spec strip (big value / small label) | Model pages |
| Media + text alternating story block | Model, brand pages |
| Tabbed feature grid with counts + detail layer | Model pages |
| Comparison table (horizontal scroll, "1-3/3" pager) | Model, CPO |
| Model card (badge, image, name, MSRP ⓘ) | Models, builder |
| Filter chips (+ / ✓) + "Open filter layer" side panel | Models, inventory, builder |
| Step tab bar + sticky price footer | Builder |
| Colour swatch picker (grouped) | Builder |
| Inventory result card (image carousel, VIN, specs, dealer) | Inventory |
| Location modal | Inventory, offers |
| Skeleton loader cards | Offers, inventory |
| Map with clustered markers + floating search panel | Dealer search |
| "Here's what's next" 3-card row | Model pages |
| Footnote superscripts → legal layer | Global |
| Breadcrumbs | All inner pages |
| Cookie banner (Settings / Required Only / Accept All) | Global |

### 13.5 Imagery and motion
- **Hero:** cinematic lifestyle photos and video (cars in context, golden-hour light)
- **Cards:** studio cut-outs, ¾ front angle, on a light neutral background
- **Builder:** 360° renders
- **Motion:** gentle fades and slides, autoplaying muted hero video with a pause control, smooth carousel transitions. Nothing flashy.

---

## 14. Mobile experience (375px)
- Header shrinks to logo + search + account + hamburger
- The hero image fills the width; the headline drops below the image on a dark background (white text, about 36px light)
- Carousel controls: pause button + pill progress dots, centred
- **CTAs stack as full-width pills:** outline ("Meet the Golf GTI") above filled white ("Search Inventory")
- Grids collapse to 1 column; comparison tables scroll sideways
- The cookie banner covers about 40% of the first mobile screen until dismissed

---

## 15. Technology and performance

### Stack (from page source)
| Layer | Technology |
|---|---|
| CMS | **Adobe Experience Manager** (`/etc.clientlibs/…`, `.html` paths) |
| Front-end platform | VW Group **"NGW" (`vwa-ngw18`)** design platform, React SPA bundles (`reactspa.*.js`) |
| Micro-frontends | **Feature Hub / Feature Apps** (`feature-app.io`, `vwonehub.io`): models carousel, special offers, YouTube, payment estimator (vwcredit.com), builder, inventory, dealer search are each separate apps |
| Assets | `assets.volkswagen.com` CDN, responsive `<picture>` elements (59 on the Atlas page) |
| Monitoring | Adobe RUM (`helix-rum-js`), `smetric.volkswagen.com` analytics |
| Tag management | `lighthouselabs.eu` bootstrap |
| Third parties | 13 hosts on the homepage, including ad/measurement tags (requests to openai.com subdomains were also seen) |

### Measurements
| Metric | Value |
|---|---|
| Homepage requests | about 50 (22 scripts) |
| Homepage DOM nodes | about 1,545 |
| Homepage LCP (warm cache, fast connection) | about 2.0 s |
| Load event | about 1.9 s |
| Raw HTML size, model pages | **840 KB – 1.1 MB** (ID. Buzz 1,068 KB, Tiguan 1,087 KB) |
| Raw HTML size, other pages | 320–640 KB |
| Images on the Atlas page | 81 `<img>`, **0 with `loading="lazy"`** (lazy loading is done in JS instead) |
| Videos on the Atlas page | 4 |

**Verdict:** the HTML is very heavy because AEM includes every breakpoint and carousel copy in the server HTML. Hero text appears **4 times** on the Jetta, GLI, Taos and Tiguan pages. Feature apps load after the page, so you see loading states (spinners, skeletons, grey silhouettes) for 1–4 s.

---

## 16. SEO
- **Titles:** consistent pattern `"<Year> VW <Model>: <Category Keyword> | Volkswagen"` (e.g. "2027 VW Atlas: 7 Seat 3 Row Family SUV | Volkswagen")
- **Meta descriptions:** keyword-rich, e.g. "Shop the 2027 Atlas Family SUV. 7 seats and 3 rows of fun…"
- **Canonical** links on each page
- **hreflang:** en-US, es-US, en-CA (vw.ca), fr-CA, linking the whole North American network
- **Structured data:** JSON-LD `WebSite` + `Organization` + **`FAQPage`** (e.g. "Does the 2026 Atlas have a 3rd row?"), which can earn FAQ rich results
- **Content hub:** EV articles target informational searches
- **Weaknesses:**
  - Multiple `<h1>` elements on the homepage (6) because of the carousel copies
  - Repeated hero text
  - The OG image is the generic VW logo, not a model photo
  - Some FAQ schema still mentions the 2026 model while the page is about the 2027

---

## 17. Accessibility, privacy and legal
**Accessibility (good):**
- `lang="en"`, "Skip to main content" / "Skip to footer" links
- Every homepage image had an `alt` attribute (0 missing out of 18)
- Carousel and video pause controls
- Phone links marked "Opens a phone link"; external links marked "Opens an external link"
- The Driver Access Program

**Accessibility (needs work):**
- Duplicate headings and text read aloud twice by screen readers
- Light 200-weight headlines over busy images can fail contrast
- Loading states with no text

**Privacy:**
- Cookie banner with 3 choices (Settings / Required Only / Accept All)
- CCPA "Do Not Sell or Share" link, California Consumer Notice, AdChoices
- "How to Disconnect Remote Vehicle Access", a notable safety and privacy page

**Legal load:** every claim has a numbered footnote (MSRP, EPA, "Dramatization", "Only drive and park where permitted…"). Required pages also include the EV battery label, TDI emissions lookup, IUVP and emergency-responder guidance.

---

## 18. Conversion strategy: how the site sells

1. **Two-path CTAs everywhere:** explore (Meet / Build) + buy (Search Inventory). Low-commitment and high-commitment options always sit side by side.
2. **No dead ends:** every model page ends with "Here's what's next" (Build · Dealer · Related line-up).
3. **Price shown early:** MSRP on cards, spec strips and the builder footer. A running total in the builder keeps you engaged.
4. **Reducing risk:** Carefree Coverage, warranty, IQ.DRIVE and "lower maintenance cost" repeat across about 80% of pages.
5. **Social proof and authority:** IIHS Top Safety Pick, a named-competitor table, NBC100 and U.S. Soccer partnerships.
6. **Personalisation by ZIP:** offers, inventory and dealers all need a location, and the ZIP becomes the first data point for a lead.
7. **Programs for specific groups:** military, first-time buyers, college grads, foreign professionals, Costco members, accessibility.
8. **Cross-selling:** sibling models (Atlas → Cross Sport), DriverGear collections on model pages, accessories.
9. **Hand-off to the dealer:** "Build My Deal", the Spotlight Dealer and "Dealer sets final purchase price". The site creates leads; the dealer closes the sale.
10. **Keeping owners:** the myVW app, maintenance alerts and service offers bring owners back toward their next purchase.

---

## 19. Strengths, weaknesses and recommendations

### Strengths
| # | Strength |
|---|---|
| 1 | A distinctive, consistent, likable voice across about 30 pages |
| 2 | A strict model-page template, so the site is easy to learn and scale |
| 3 | Open pricing and a fair competitor comparison |
| 4 | A complete funnel: research → configure → inventory → deal → dealer → ownership |
| 5 | A very deep owner section and the myVW app |
| 6 | Good SEO basics (titles, canonicals, hreflang, FAQ schema) |
| 7 | Inclusive programs (Driver Access, Spanish site, military, first-time buyers) |

### Weaknesses
| # | Weakness | Impact |
|---|---|---|
| 1 | HTML of 840 KB–1.1 MB per model page, with hero text duplicated 2–4× | Slow on mobile networks, SEO noise |
| 2 | 6 `<h1>` elements on the homepage | SEO and screen-reader confusion |
| 3 | Offers and inventory show nothing useful without a ZIP | Visitors may leave at the gate |
| 4 | Feature apps show spinners, skeletons and silhouettes for 1–4 s | Feels slow; layout can shift |
| 5 | Mega-menu with 60+ links | Too many choices |
| 6 | Model pages of 15–17 sections | Key actions buried, much repetition |
| 7 | The spotlight dealer car is listed twice in inventory | Looks sloppy |
| 8 | Live chat is down until January 2027 | A support gap during the holiday sales season |
| 9 | Year labels mixed on the same pages (2025 Buzz, 2026 ID.4, 2027 Atlas) | Slightly confusing |

### Recommendations
1. Render one responsive hero instead of a copy per breakpoint, and keep a single `<h1>` per page.
2. Show national offers and inventory by default, and ask for a ZIP only to refine the results.
3. Server-render the first screen of each feature app, or use matching skeletons to prevent layout shift.
4. Cut model pages to about 8 sections: hero → specs → 3 stories → features → compare → next steps.
5. Make the mega-menu shorter: around 6 top links per tab, with "See all".
6. Remove duplicate listings in inventory.

---

## 20. Blueprint for the recreation

### Pages to build (MVP)
1. **Home:** header, hero carousel, launch teaser, model carousel, 3 pillars, community, merchandise, owners block, footer
2. **Models index:** filter chips + model card grid (10 models, data from a JSON file)
3. **Model detail** (one template driven by data): hero, spec strip, story blocks, tabbed features, comparison table, next steps
4. *(Optional)* **Builder:** step tabs, trim cards, colour swatches, sticky price bar
5. *(Optional)* **Inventory results:** filter chips, result cards, sorting

### Design tokens (stand-ins for the proprietary fonts)
```css
:root{
  --font-head: "Inter", "Manrope", system-ui, sans-serif; /* use weight 200/300 for display */
  --font-text: "Inter", system-ui, sans-serif;
  --navy-900:#1B2236; --navy-800:#293043; --blue:#001E50;
  --purple:#7A37B5; --yellow:#FFD100;
  --bg:#F2F1EE; --surface:#FFFFFF; --border:#C2C6CC;
  --radius-pill:100px; --radius-card:12px;
}
```

### Data model (one JSON file drives cards, the models page and the detail template)
```json
{ "slug":"atlas", "name":"Atlas", "year":2027, "type":"SUV", "badges":["New"],
  "msrp":41610, "tagline":"Big on comfort, bigger on style.",
  "specs":[{"value":"282 hp","label":"Turbocharged engine"},{"value":"95.4 cu ft","label":"Max cargo"}],
  "trims":[{"name":"SE","msrp":41610},{"name":"SE with Technology","msrp":45610}] }
```

### Rules
- Use your own photos (royalty-free car imagery) and your own logo. The VW roundel, VW Head/Text fonts, photography and model names are Volkswagen trademarks or copyrighted material. That's fine for a private learning project, but not for a public site.
- Do better than the original on its weak points: one `<h1>`, no duplicated DOM, native lazy-loading, prices visible without a ZIP.
