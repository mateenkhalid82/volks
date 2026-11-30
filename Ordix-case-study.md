# Case Study: Ordix™ (ordix.org): Motion & Interaction, Full Depth

**URL:** https://ordix.org (EN) · https://ordix.org/lv/ (LV)
**Reviewed:** 27 Nov 2026, from the screen recording (110 s, 1920×1040, Chrome/Windows) plus the live source (`index.html`, AJAX page body, `style.css?v=11`, `common.js?v=16`)
**Built by:** Vahrushev Branding & Design (credit in the HTML comment and footer)
**Client:** SIA ARC Transport (Latvia), logistics optimization consultancy
**Pages:** Home (one long scroll story), Contacts, Request an audit, Cookies policy

Every number below comes from the source code unless it is marked *(video)*. Sizes in px are computed at a 1920 px wide window, where the base font is `1.25vw` = **24 px**.

---

## Contents
1. Executive summary
2. Technology stack
3. What the recording shows (timeline)
4. Design tokens: colour, type, grid, easing
5. Global systems (the engine)
   - 5.1 Preloader (first visit)
   - 5.2 Page transition (later visits): the 3-layer swoosh
   - 5.3 Smooth scroll engine
   - 5.4 Scroll-driven animation engine (`.prlx`, `data-*`)
   - 5.5 "Come-in" one-shot triggers
   - 5.6 Path-paint (the hand-drawn brush wipes)
   - 5.7 Custom cursor
6. Navbar: intro, hover, open/close, logo video
7. Buttons: the CTA anatomy and every hover
8. Section-by-section teardown (scroll, timing, hover)
9. Drag, swipe and hover on cards
10. Footer
11. Cookie banner
12. Inner pages (Contacts, Request an audit)
13. Mobile / portrait differences
14. Accessibility, performance, SEO
15. Strengths, weaknesses
16. Blueprint for the recreation (code-ready)

---

## 1. Executive summary

Ordix is a **one-page scroll story** for a logistics consultancy. It is hand-coded (no framework, no CMS front end) with **anime.js 4**, **Snap.svg**, **Swiper 11** and a ~83 KB custom script.

The whole site rests on four ideas:
1. **Cartoon characters on video.** A man in an orange suit (hero, pointing guy, prefooter guy, loader runner, logo animation), plus flat illustrations on cards.
2. **Brush strokes as transitions.** Huge SVG paths with a thick stroke "paint" over the screen as you scroll (hero → section 2, card stack, How-It-Works cards, footer).
3. **Squash-and-stretch springs.** Almost everything lands with a CSS `linear()` spring: lines of text start `scale3d(0.8, 1.9)` and pop to `1,1`; cards squash `0.95 × 1.1` then settle; buttons squeeze `1.15 × 0.84` on hover.
4. **Sticky scrolling scenes.** Sections pin (`position: sticky`) while cards stack, letters drop in, or a fan of cards deals itself.

The palette is only five colours: pastel paper, dark brown, orange, white and a darker brown for panels.

---

## 2. Technology stack

| Layer | What | Notes |
|---|---|---|
| Markup | Static PHP shell, page body fetched by AJAX | `/index.php?ajaxRequest=true&url=<path>` → injected into `#siteContent` |
| Routing | `history.pushState` on every `.magic-link` | Custom SPA router; `popstate` reloads the body |
| Animation | **anime.js 4.4.1** (`anime.animate`, `anime.stagger`) | Menus, loader, table lines, cursor picture |
| SVG morph | **Snap.svg** + `bezier-easing` | Preloader blob shapes |
| Slider | **Swiper 11** | Testimonials, `freeMode`, `grabCursor` |
| Fonts | Google Fonts: **Poppins 700/800**, **Instrument Serif 400** | `display=swap` |
| Video | HEVC `.mov` (Safari, alpha) + `.webm` (others, alpha) | Transparent-background character videos |
| Images | `.avif` cards, `.png` How-It-Works, `.jpg` testimonials | |
| Analytics | GA4 (`G-J8H7D3NDJ1`) with Consent Mode v2 default **denied**, Cloudflare Insights | |
| Scroll | **Custom lerp scroll** (no Lenis/Locomotive) | See 5.3 |

---

## 3. What the recording shows (timeline)

| Time *(video)* | What happens |
|---|---|
| 0:00–0:08 | Hero at rest. The navbar pill is centred. The **SCROLL** ticker runs at the bottom left. The cursor dot is orange. |
| ~0:06 | Hovering the navbar: the **MENU** and **REQUEST AN AUDIT** buttons fade; the hovered button squeezes. |
| 0:08–0:11 | First scroll: an **orange brush stroke** paints across the hero (zig-zag path), then a pastel stroke covers it, revealing "LOGISTICS COSTS ARE RISING". |
| 0:11–0:30 | **Problem card stack.** 5 white cards (Trucks / Packaging / Pallets / Printed materials / Paper processes) rise one at a time, tilted (15°, −10°, 15°, −20°, 20°) and straightening as they arrive; an orange or brown brush paints over the old card. |
| ~0:30 | "Most companies lose 5–20%…" sticky summary. |
| 0:30–0:34 | A dark-brown rounded panel scales in: "WE OPTIMIZE WHAT ALREADY WORKS" with the pointing-guy video and an orange hand-drawn loop + arrow drawn by scroll. |
| 0:34–0:42 | **How It Works.** Heading pinned on the left; 4 dark-brown cards stack on the right, each wiped off by a thick orange brush as the next one arrives. |
| 0:42–0:46 | **Who It's For.** Giant letters "WHO IT'S FOR" drop from different heights and land with a bounce; then 5 white cards **deal out like a hand of cards**. |
| 0:46–0:52 | **"So, why not do it internally?"** Desk illustration video; 5 huge lines (NO TIME, NO OUTSIDE BENCHMARK…) each get an orange squiggle underline drawn by scroll. |
| 0:52–0:56 | **Who We Are.** Orange "WHO WE ARE" words pop in one by one; CEO photo; orange loop + arrow drawn. |
| 0:56–0:66 | **Testimonials** on dark brown: the levitating yoga man; orange cards fly in tilted; **drag/swipe** tilts all cards; **hover** lifts and rotates a card and reveals the photo with a brush-stroke mask. |
| 0:66–0:72 | **Prefooter.** The guy video plays and points to a big **REQUEST AN AUDIT** button; orange "burst" lines on hover. |
| 0:72–0:76 | **Footer** slides up with a brown brush stroke over orange. |
| 0:76–0:92 | Scrolls back up: animations play in reverse (scroll-linked ones) or reset when scrolling up (`data-recovery-comein='up'`). |
| ~0:96–1:50 | Page reload: the navbar starts as a small white pill holding only the logo and **widens** to full; the hero video plays the guy turning to point at "OPTIMIZATION" while the word's letter-spacing tightens. |

---

## 4. Design tokens

### 4.1 Colour (exact, from `:root`)

| Token | Hex | Used for |
|---|---|---|
| `--pastel` | `#EDE8E6` | Page background, light paper |
| `--brown` | `#47220E` | Body text, headings, outlines |
| `--brown-bg` | `#3B1A14` | Dark panels, filled buttons, menu-open navbar, footer stroke |
| `--orange` | `#FFA125` | Accent: cursor, brush strokes, testimonial cards, footer, loader bar, text selection |
| `--white` | `#FFFFFF` | Navbar, problem cards, Who-It's-For cards |
| `--grey` | `#D9D9D9` | Unused on home |
| `theme-color` meta | `#2F0610` | Mobile browser chrome |
| Fader overlay | `/img/shader-offset2.webp`, 117 px tile, `mix-blend-mode: color-dodge`, opacity 0.26 (hero) / 0.56 (menu open) | A grain/noise texture |
| `::selection` | `--orange` | |
| Nav divider | `#462721` | 1 px line between dropdown items |

### 4.2 Typography

| Class | Font | Weight | Letter-spacing | Case |
|---|---|---|---|---|
| `.poppins-extrabold` | Poppins | 800 | **−0.06em** | UPPERCASE |
| `.poppins-bold` | Poppins | 700 | −0.06em | UPPERCASE |
| `.instrument-serif-regular` | Instrument Serif | 400 | −0.01em | as written |

Base: `* { font-size: var(--font-size) }` with `--font-size: 1.25vw` (landscape) / `3.5vw` (portrait). **Every size is in `em` of that base**, so the whole layout scales with the window width.

| Element | Size (em) | ≈ px @1920 | Line-height |
|---|---|---|---|
| Hero H1 "WE DELIVER…" | 4.95 | 119 | 0.88 |
| Hero sub (serif) | 3.5 | 84 | 0.9 |
| "LOGISTICS COSTS ARE RISING" | 5 | 120 | 0.85 |
| Its serif side note | 0.49 of H2 | 59 | 0.8 |
| Card title (serif) | `7dvh` | ~73 | 0.9 |
| Card descriptor | `1.7dvh` | ~18 | 0.9 |
| "Most companies lose 5–20%…" | 3.8 | 91 | 0.85 |
| "WE OPTIMIZE WHAT ALREADY WORKS" | 7.7 | 185 | 0.9 |
| "No need to…" list (serif) | 2.3 | 55 | — |
| Services list | 1 | 24 | 1.1 |
| "HOW IT WORKS" | 7.3 | 175 | 0.8 |
| How-It-Works card head (serif) | 4 | 96 | — |
| "WHO IT'S FOR" | 8.7 | 209 | — |
| Who-It's-For card head (serif) | 2 | 48 | 0.9 |
| "NO TIME" etc. | 5.5 | 132 | 0.8 |
| "WHO WE ARE" | 11.5 | 276 | 0.85 |
| "WHAT CLIENTS SAY…" | 6.5 | 156 | 0.9 |
| Testimonial name (serif) | 3 | 72 | — |
| Footer section title (serif) | 3 (landscape) | 72 | 1.1 |
| CTA button | `0.72rem` | 11.5 | 1 |
| Navbar buttons | `0.78rem` | 12.5 | 1 |
| Prefooter CTA | `1.2rem` × 1.7 | ~33 | 1 |

**Pattern:** a heavy, tightly-tracked UPPERCASE Poppins headline next to a soft, lowercase Instrument Serif line. This contrast is the brand's voice.

### 4.3 Grid

An **8-column** grid (7 in portrait) driven by CSS variables:

```css
--content-margins: 0.781vw;   /* 15px @1920 */
--grid-col-gap:    0.546vw;   /* 10.5px */
--grid-col-width:  calc(var(--body-width)/8 - var(--grid-col-gap) - var(--content-margins)*2/8 + var(--grid-col-gap)/8);
--w-x1 … --w-x8:   n columns + (n-1) gaps
--lft-x1 … --lft-x8: left offset of column n
```
Most text blocks sit at `margin-left: var(--lft-x2)` with `width: var(--w-x6)`, so content starts at column 2. A debug overlay `.grid-grid` exists in the DOM (invisible).

### 4.4 Easing library (all in `:root`)

| Token | Curve | Where it's used |
|---|---|---|
| `--ease-spring-mini` | `linear()` spring, ~16% overshoot, settles by ~60% | Text line reveals (2 s), card fan (0.6 s), card hover (0.8 s), button squeeze, cookie box |
| `--ease-spring-hard` | `linear()` spring, ~41% overshoot | Card squeeze, letters, "Who we are", testimonials fly-in (1.4 s), input focus |
| `--ease-spring` | `linear()` spring, ~30% overshoot | Defined, spare |
| `--ease-bounce` | `linear()` bounce (1.66 peak) | How-It-Works card land, letter land |
| Button fill | `cubic-bezier(0.31, 0.88, 0.52, 1)` | 0.7 s fill rise |
| Button text roll | `cubic-bezier(0.17, 1, 0.32, 1)` | 0.8 s text swap |
| Squiggle draw | `cubic-bezier(.65, 0, .35, 1)` 0.5 s / erase `ease-in` 0.35 s | Underline links |
| Menu | `outElastic(1, 0.4)` open height, `inOutQuint` width, `outElastic(0.65, 0.6)` items, `inOutCubic` close | Navbar |
| Plus the full Penner set | `--ease-in-quad` … `--ease-in-out-circ` | Helpers |

Full spring curves (copy as-is):
```css
--ease-spring-mini: linear(0,0.033 1.5%,0.142 3.3%,0.726 9.6%,0.946 12.5%,1.087 15.4%,1.13 16.9%,1.155 18.5%,1.163 20.3%,1.152 22.3%,1.015 32.1%,0.988 35.2%,0.975 38.4%,0.975 42.4%,1.004 58.1%,1);
--ease-spring-hard: linear(0,0.01 0.7%,0.046 1.5%,0.192 3.2%,0.391 4.8%,0.954 8.8%,1.201 11%,1.347 13%,1.388 14%,1.41 15.1%,1.411 15.9%,1.4 16.8%,1.342 18.6%,1.256 20.3%,1.013 24.5%,0.913 26.7%,0.857 28.6%,0.831 30.6%,0.833 32.1%,0.851 33.7%,1.024 41.6%,1.055 43.8%,1.069 46%,1.061 49.3%,0.991 57.1%,0.972 61.4%,0.974 64.8%,1.011 76.7%,0.996 91.2%,1);
--ease-bounce: linear(0,1.422 3.8%,1.661 5.2%,0.717 9%,0.564 10.4%,1.287 15.4%,0.81 20.6%,1.126 25.8%,0.917 31%,1.055 36.2%,0.964 41.4%,1.024 46.6%,0.984 51.8%,1.01 57%,1);
```

### 4.5 Shape

| Thing | Radius |
|---|---|
| Navbar pill | `1.6rem` |
| All buttons | `100px` (full pill) |
| Problem cards / How-It-Works cards | `1.5em` (36 px) |
| Who-It's-For cards | `1.1em` |
| Testimonial cards | `1.2em` |
| CEO photo | `1.9em` |
| Dark panels (We Optimize, Testimonials) | grows `0 → 5em` on scroll |
| Footer | grows `0 → 3.5em` on scroll (top corners only) |
| Inputs | `100px`; textarea `1.5em` |

No drop shadows anywhere. Depth comes from rotation, scale and overlap.

---

## 5. Global systems

### 5.1 Preloader (first visit only)
- Full-screen `.loader-layout` (z 20).
- A **running-man video** (`running-loader.webm`, alpha, `50vmin` tall) runs along an **orange progress bar** (`0.5vw` tall) at the vertical centre.
- Counts every `.magic-preload` image/video on the page. The bar moves `translateX(-110% → -45%)` as assets load (CSS `transition: transform linear 0.3s`), and a big orange counter (`4em`) shows **0–55 %**.
- When loading reaches 55 %: 330 ms delay, then **1000 ms linear** both for the counter (55 → 100 %) and for the bar to `0%`.
- Then the bar fades, the runner exits `translateX(0 → 75%)` in **400 ms linear** and pauses; the counter fades in 150 ms; the loader hides after **1800 ms**.
- The cursor shows "Loading..." text in orange and blinks (`cursorPreloaderAnim2`, 0.4 s) until the loader is done.
- Timeline after load: loader closes at **+1100 ms**, page animations start at **+1900 ms**, cookie banner at **+5900 ms** (desktop) / **+7000 ms** (mobile).

### 5.2 Page transition: the 3-layer swoosh
Used on every internal link after the first visit (`.magic-link` → AJAX).
- Three SVG blobs, each `3 × viewport-height` wide, stacked: **white** (`.pbg-3`), **orange** (`.pbg-2`), **dark brown** (`.pbg-1`, extended with a solid `::after`).
- Each blob is a Snap.svg path that **morphs** through 3 shapes (rounded-left pill → square → concave curve) while moving.
- **Open (cover):** each layer `translateX(100vw + 0.5vh → −0.511vh)`, **1070 ms `outSine`**, staggered **90 ms** (white, then orange, then brown). Morph forward at 1170 ms, `mina.easeout`.
- **Close (reveal):** reverse direction, **1070 ms `inOutSine`**, stagger **100 ms** then **230 ms**, morph backward `mina.easeinout`.
- Minimum loader time `P = 1400 ms`. Scroll is locked (`ht.disable()`) while it runs.

### 5.3 Smooth scroll engine (class `mt`)
A custom lerp scroller. Wheel and touch are intercepted (`preventDefault`) and the page is moved with `window.scrollTo` every frame.

| Setting | Value |
|---|---|
| Lerp factor (normal) | **0.08** per frame |
| Lerp factor (anchor links) | **0.035** (slower, cinematic) |
| Wheel multiplier | 1.8 |
| Touch multiplier | 4.5 |
| Delta curve | `|Δ|^0.9 × viewportFactor`, capped at **16 % of viewport height** per wheel tick |
| Viewport factor | `innerHeight / 900`, clamped 0.75–2.2 |
| Stops when | the remaining distance is < 0.5 px |
| Ctrl+wheel | passed through (browser zoom) |
| Horizontal areas | `data-custom-scroll-axis="horizontal"` lets native sideways swipe through (testimonials) |

While moving, `<html>` gets class `scrolling`. Every frame it calls the animation engine (5.4).

### 5.4 Scroll-driven animation engine (`.prlx`)
Any element with class `prlx` is animated by **scroll progress `r` from 0 to 1**, configured with `data-*` attributes:

| Attribute | Meaning |
|---|---|
| `data-begin` / `data-end` | Where the progress starts/ends. `%` of viewport (default 0% / 100%), or px, vh, vw |
| `data-someonesborders=".sel"` | Measure the range on **another** element (a hidden tracker div) |
| `data-parentborders` | Measure on the closest ancestor |
| `data-beginfrombottom`, `data-enduptotop` | Use the element's bottom edge / top edge |
| `data-reverse="true"` | Progress runs 1 → 0 |
| `data-translate="x,y,z"` | `translate3d` × r |
| `data-rotate="x,y,z,deg"` | `rotate3d` × r |
| `data-scale="x,y,z"` | `scale3d(1 + (s-1)·r)` |
| `data-skew`, `data-opacity`, `data-opacitystart` | |
| `data-width/-from`, `data-height/-from` | |
| `data-borderradius` / `-from` | Animated radius |
| `data-inset` | Animated `clip-path: inset()` |
| `data-fontblur` | Blur text via `text-shadow` |
| `data-path-paint` + `data-tracker` + `data-trackerfrom/to` + `data-min-stroke/max-stroke` | Brush stroke drawn by scroll (5.6) |
| `data-texttyping` | Scrambled-letter typing effect (`/ - \ |` spinner) |
| `data-pixelation` | Canvas pixelate-in of an image |
| `data-spliteandanimate` | Split into lines, then animate when it comes in |
| `data-mobile="false"`, `data-portrait="false"`, `data-minwidth` | Turn off per device |
| `data-mirror` | Animate symmetrically around the viewport centre |

Sections with `.section-prlx` are hidden (`opacity 0`, `pointer-events none`) when completely off-screen, which saves paint time.

### 5.5 "Come-in" one-shot triggers
When a `.prlx` element's range is first entered, it gets class **`come-in`**, which starts CSS transitions/keyframes. With `data-recovery-comein="up"` the class is **removed when you scroll back up past it**, so the animation replays next time you scroll down.

**The signature line reveal** (used for hero lines, headings, lists):
```css
.line-animation{
  transform-origin:0 0;
  transform:translate3d(0,1.5em,0) scale3d(0.8,1.9,1); opacity:0;
  transition:transform 2s var(--ease-spring-mini), opacity .4s ease-in-out;
}
.line-animation:nth-child(n){ transition-delay: calc(var(--start-delay) + (n-1)*0.1s); }
.come-in .line-animation{ transform:none; opacity:1; }
```
The text starts **squashed thin and stretched tall** (0.8 × 1.9), 1.5em low, and springs to normal. Each line is 100 ms behind the one above.

### 5.6 Path-paint: the brush strokes
Class `ne`: an SVG `<path>` (`fill:none`, `stroke-linecap:round`) whose
- `stroke-dasharray = (length × progress) totalLength`, so it draws along the path, and
- `stroke-width = minStroke + (maxStroke − minStroke) × progress`, so **the brush gets fatter as it draws** and ends up covering the whole area.

The paths are big zig-zags (`viewBox 0 0 1320 670`, `preserveAspectRatio="none"`), so a stroke of ~120–210 units fills the screen. Each one has a separate **portrait** path for mobile.

| Where | Colour | Stroke (min→max) | Range |
|---|---|---|---|
| Hero → section 2, layer 1 | orange | 10 → 120 | 100 % of the hero tracker |
| Hero → section 2, layer 2 | pastel | 10 → 210 | 110 % → 120 % |
| Problem cards (over the previous card) | orange / brown alternating | 40 → 120 | while the next card arrives |
| How-It-Works cards | orange | 12 → 100, **runs 1 → 0** (erases) | per card |
| Loops/arrows (We Optimize, Who We Are) | orange | 2–3 fixed | 20 % → 20 % |
| "No time" underlines | orange | 2 fixed | 10 % → 40 % |
| Footer | dark brown over orange | 10 → 130 | 10 % → −5 % |

### 5.7 Custom cursor (desktop, `pointer: fine` only)
- A **90×90 container** that follows the mouse with easing **`pos += (target − pos) / 4`** every frame (offset −47, −46 px).
- Inside: an **orange disc** made from a 100 px circle at `scale(0.13)` ≈ **13 px**.
- Over anything with `.cursor-pointer` → class `cursor-accent` → the disc shrinks to `scale(0.05)` ≈ **5 px** (transition **0.4 s ease-in-out**).
- Mouse down → the whole cursor `scale(0.5)` in **0.1 s**.
- While loading → "Loading..." label + blink.
- The real system cursor stays visible; the orange dot trails behind it.

---

## 6. Navbar

**Structure:** a centred white pill (`width: --w-x4` ≈ 4 columns, radius `1.6rem`, padding `0.6vw 0.7vw`), with a grid of `1fr auto 1fr`:
`[MENU] [LV]  ………  Ordix logo  ………  [REQUEST AN AUDIT]`
It sits `0.5vw` from the top, fixed, z 15. There is **no hide-on-scroll**: it stays the whole time.

### 6.1 Intro reveal (after the loader)
1. Starts as a **small pill only one column wide** (`--w-x1`), containing just the logo; side buttons at opacity 0; grid columns `0 1fr 0`.
2. `introReveal()`: width grows to natural size in **700 ms `outQuint`**.
3. At **450 ms**, the grid columns restore; MENU fades in (350 ms linear, delay 450), LV (delay 475), REQUEST AN AUDIT (delay 500).

### 6.2 Logo hover
Hovering "Ordix" swaps the SVG logo for a **transparent video** (`logo-animation.webm`, 7.4em wide) that plays once and then switches back to the SVG. Ignored while the menu is open.

### 6.3 Menu open (desktop)
On clicking **MENU** (it becomes **CLOSE**):

| t (ms) | What | Duration / ease |
|---|---|---|
| 0 | Orange **"echo"** pill behind the navbar widens to 6 columns | 800, `inOutQuint` |
| 19 | Navbar widens to 6 columns and turns **dark brown** `#3B1A14` | 800, `inOutQuint` |
| 19 | MENU and REQUEST AN AUDIT buttons turn white with brown text; logo turns white; LV pill fills white | 350–500, linear |
| 731 | Echo pill grows in height (orange edge shows below the navbar like a shadow) | 1300, `outElastic(1, 0.4)` |
| 769 | Dropdown height opens | 1300, `outElastic(1, 0.4)` |
| 769 + 10 ms stagger | 6 nav items fall in from `translateY(-25vw)` | 700, `outElastic(0.65, 0.6)` |
| 0 | Grain overlay (`shader-offset2.webp`, color-dodge) fades to 0.56 over the page | 900, `outQuad` |

Dropdown items: Logistics Challenges · How can we help · Who it's for · Who we are · Testimonials · Contacts. Orange uppercase, 1.2em, centred, 1 px `#462721` dividers. Anchor links smooth-scroll at lerp 0.035 and close the menu.

**Close:** items fly up (180 ms `inQuart`), height closes (500 ms `inOutCubic`), then width and colours return after 450 ms (600 ms `inOutQuint`). A click outside the navbar also closes it.

### 6.4 Dropdown link hover: the squiggle
`.squiggle` SVG under each link. On hover, one of **4 hand-drawn wave paths** is picked at random (never the same twice in a row) and drawn with `stroke-dashoffset` **0.5 s `cubic-bezier(.65,0,.35,1)`**; on leave it **continues off the end** (offset → −length) in 0.35 s `ease-in`. Stroke white (orange in the footer), width 2.2, round caps.

---

## 7. Buttons

### 7.1 Anatomy (all pill buttons share it)
```html
<a class="mp-hero-cta">
  <span class="…-border"></span>          <!-- 1.5px ring, z 3 -->
  <span class="…-bg"><span></span></span> <!-- fill that rises, z 1 -->
  <div class="…-txt-wrap"><span class="…-txt">
     <span data-btn="Request an audit">Request an audit</span>  <!-- ::after = copy 220% below -->
  </span></div>
  <svg class="burst-svg left">3 lines</svg><svg class="burst-svg right">3 lines</svg>
</a>
```
Default: background `--brown-bg`, text white, padding `1.2em 1.8em`, Poppins 800, −0.06em tracking, radius 100px.

### 7.2 Hover (desktop only, `@media (pointer:fine)`)
Four things run together:
1. **Squeeze:** `mp-cta-squeeze 0.9s` — 0 % `scale(1,1)` → 18 % **`scale(1.15, 0.84)`** (ease-in) → 100 % `scale(1,1)` on `--ease-spring-mini`. A jelly squish.
2. **Fill rises:** the inner span goes `translateY(105%) → 0` and its top corners go from `50% 50% 0 0` (a dome) to `0` (flat). Duration **0.7 s** (transform) / **0.9 s** (radius), `cubic-bezier(0.31, 0.88, 0.52, 1)`. Fill colour: pastel (hero CTA), white (navbar buttons), dark brown (LV pill), orange (footer CTA).
3. **Text roll:** the label slides `translateY(-220%)` in **0.8 s `cubic-bezier(0.17,1,0.32,1)`** and its `::after` copy (in brown) rolls up from below.
4. **Burst lines** (CTA only): 3 small orange lines on each side (like "!" sparks) animate `line-snake 0.25s`, delayed 0.25 s: the dash grows to 6.3 then slides off and fades out.

On leave everything plays back with the same transitions (no squeeze on leave).

| Button | Default | Hover fill / text |
|---|---|---|
| Hero CTA | brown-bg / white | pastel / brown |
| Navbar MENU | brown-bg / pastel | white / brown |
| Navbar REQUEST AN AUDIT | brown-bg / white | white / brown |
| Navbar LV | white, brown ring / brown | brown-bg / white |
| (menu open) MENU / AUDIT | white / brown | brown-bg / white, white ring |
| Prefooter CTA | brown-bg, **2.5px** ring, text 1.7× bigger | pastel / brown |
| Footer CTA | transparent, orange ring / orange | orange / brown-bg |
| Audit form SEND | brown-bg / white | white / brown-bg |

Touch devices: no hover effects; the border ring is hidden.

---

## 8. Section-by-section teardown

### 8.1 Hero `.mainpage-hero` (sticky, 100 vh)
- Background pastel + grain overlay at 0.26.
- **Text block** at column 2, `padding-top: 5em`:
  - H1 in 3 lines: "WE DELIVER / LOGISTICS / OPTIMIZATION" (brown, 119 px, lh 0.88)
  - Serif sub: "Where hidden costs / become visible savings" (84 px)
  - CTA "REQUEST AN AUDIT", pushed right to column 4
- **Load animation** (`body.dataLoaded`): each line starts `translate(0, 4vw) scale(0.8, 1.9)`, opacity 0, `transform-origin 0 0`, and springs in over **2 s `--ease-spring-mini`** (opacity 0.4 s). Delays: H1 lines **0.4 / 0.5 / 0.6 s**, sub lines **0.7 / 0.8 s**, button **1.0 s**.
- **Character video** (`hero2-hi.webm`, 24 fps, plays once, `45.7vw` wide, at `left: 53vw`): the man stands arms crossed, then turns and **points at "OPTIMIZATION"**. At **frame 60** the word gets `hero-optimization-word-ready`: its letter-spacing animates **0.018em → −0.06em in 0.85 s** `cubic-bezier(0.51,0.36,0.7,1)`, as if he pulls the word tight. When the video ends, a still `.avif` fades in (0.7 s) to replace it.
- **Scroll ticker** bottom-left: vertical "SCROLL | SCROLL | SCROLL" with 1 px × 2em separators, 0.8rem, `writing-mode: sideways-lr`, looping `translateY(-33.333% → 0)` over **6 s linear infinite**. Container is 11rem tall with overflow hidden.
- **On scroll:** the inner wrap scales **1 → 1.05**; then two brush paths paint over it (orange, then pastel) to wipe into section 2.

### 8.2 "Logistics costs are rising" + problem card stack
- Heading sticky, vertically centred: H2 "LOGISTICS COSTS ARE / RISING" (120 px) with a small serif aside "But you don't clearly / see where the losses occur".
- Line reveal on come-in: start delay 0.3 s, H2 lines `+0.1 s`; serif lines start 0.5 s and move 2em.
- **5 sticky cards** (`70dvh` tall, ratio 1:1.263, white, radius 1.5em), `margin-top: 20em` apart, each pinned at the centre so they **stack on top of each other**:

| # | Title (serif) | Start tilt | Brush over it as next card comes |
|---|---|---|---|
| 1 | Trucks leave partially empty | 15° | orange |
| 2 | Overpayment for packaging | −10° | brown |
| 3 | Inefficent pallet usage | 15° | orange |
| 4 | Excess printed materials | −20° | brown |
| 5 | Manual, paperbased processes | 20° | — |

- Each card **rotates from its tilt to 0°** as it scrolls in (`data-rotate`, `data-reverse`, `data-begin 20%`, `data-end 0`).
- On arriving it gets `come-in` → **`card-squeeze 0.9s --ease-spring-hard`**: squash to `scale(0.95, 1.1)` while moving up 2em, then spring.
- Card layout: illustration (ratio 1.345:1), serif title (7dvh), Poppins descriptor (1.7dvh).
- **Summary** below, sticky: "MOST COMPANIES LOSE 5–20% OF THEIR LOGISTICS BUDGET, QUIETLY AND CONTINUOUSLY." (91 px, centred).

### 8.3 "We optimize what already works" (dark panel)
- Dark brown panel that **grows rounded corners and shrinks** as it enters and leaves: radius `0 → 5em`, scale `0.98`, with an inner counter-scale `1.0204` so the content doesn't shrink. (Landscape only.)
- H3 orange 185 px. The word "already" holds a transparent **pointing-guy video** (20em wide).
- An orange hand-drawn **loop and arrow** (2 px stroke) draws itself between 20 % and 20 % of the viewport.
- Two lists with line reveals:
  - White serif: "No need to change carriers. / No complex IT implementation. / No disruption to your business." (delay 0.3 s, move 3em)
  - White uppercase: "( Packaging efficency ) ( Pallet optimization ) ( Truck load maximization ) ( Backhaul and partial-load utilization ) ( Digitalization of documentation ) ( Shipment and warehouse processes )" (delay 0)

### 8.4 How It Works (sticky stack)
- Left column, pinned: "HOW IT WORKS" (175 px, lh 0.8) and a small paragraph.
- Right: **4 dark-brown cards**, each `3 columns` square, `20vh` apart, sticky at centre.
- Each card rotates **±20° → 0** while arriving, then lands with **`card-unbounce 0.9s`**: squash to `scale(1.09, 0.9)`, move up 1em, bounce (`--ease-bounce`).
- Each card has a PNG illustration, serif head (96 px, orange), description, and number "(01)"–"(04)" from a CSS counter.
- When the next card covers it, a thick **orange brush erases** it (path-paint 12→100, progress 1→0).

Cards: Analysis · Loss identification · Optimization plan · Implementation.

### 8.5 Who It's For
- **Falling letters:** "WHO IT'S FOR" (209 px) is split into 12 letters. Each letter wrapper starts at a different height (`--top`: 70, 40, 15, 50, 90, 60, 70, 30, 20, 10, 50, 90 dvh) and is **sticky at 50 dvh**, so letters arrive one by one at random-looking moments and line up. On come-in each plays **`letter-comein 0.9s`**: squash to `scale(1.29, 0.7)`, up 0.4em, bounce.
- Then pinned for **280 dvh**: a description paragraph (4 columns, centred) and a **deck of 5 white cards** (`17vw` wide, ratio 1.28, radius 1.1em, an icon at the top).
- **The card fan:** 5 invisible trackers split the scroll into 5 steps. At each step a class changes CSS variables (`--no`, `--card-rotate`, `--card-position-y`, `--card-center`), and every card moves with **`transform 0.6s --ease-spring-mini`**. Result: cards are dealt from the centre one by one and spread into a slightly messy row (rotations between −4° and +4°, y-offsets between −2em and 3em). They start at `scale 0.85`, opacity 0.
- **Hover:** a card lifts `-10%` and rotates (−9°, −2°, 0°, 5°, 6° by position) in **0.8 s spring**.

Cards: Cosmetics producers · Medicine & Pharmaceutical Companies · Furniture Manufacturers · Building Material Suppliers · Food Producers.

### 8.6 "So, why not do it internally?"
- Looping desk-chaos video (`why-not-do-it.mp4`, 4 columns wide).
- Serif H3 (53 px), split into lines and revealed on come-in.
- 5 huge lines (132 px): NO TIME · NO OUTSIDE BENCHMARK · TOO CLOSE TO THE PROCESS · URGENT WORK ALWAYS WINS · HIDDEN INEFFICIENCIES STAY HIDDEN.
  - Each goes opacity **0.7 → 1** at 0–10 % of the screen.
  - Each gets an **orange hand-drawn underline** (one of the 4 squiggles) drawn from 10 % to 40 %.
- Closing serif line: "That is why an external perspective often finds savings internal teams miss."

### 8.7 Who We Are (sticky to the bottom)
- Pinned so that the **bottom of the block sits at the bottom of the screen**.
- "WHO WE ARE" orange, **276 px**, split into words. On come-in each word plays **`letter-whoWeAre-comein 1.9s --ease-spring-hard`**, starting 0.9em low and opacity 0, squash `1.1 × 0.85` at 18 %, then spring. Delay **0.1 s + 0.025 s per word**.
- CEO photo on the right (4 columns, radius 1.9em), name "CEO, INETA PELŠE" in orange at the bottom left of the photo.
- Orange loop + arrow (3 px) drawn by scroll.
- Serif paragraph (36 px) at the bottom left.

### 8.8 Testimonials (dark panel)
- Same rounded-corner panel trick as 8.3.
- "WHAT CLIENTS SAY ABOUT WORKING WITH US" orange, 156 px.
- **Levitating yoga man** (`yoga.png`, 24.8rem) floats on a **10 s loop** with 7 keyframes (x ±0.4, y up to −1 unit of `0.7em`), `cubic-bezier(0.45,0,0.55,1)`.
- **Card row** (Swiper): a blank first slide for the left margin, then 4 orange cards (`3 cols × 0.75` wide, ratio 0.865, radius 1.2em): serif name (72 px), role, quote, number "(01)".
- **Fly-in:** on come-in each card goes from `translate(0, 20%) scale(0.8) rotate(7°)` to rest in **1.4 s `--ease-spring-hard`**, staggered **0.1 s**.
- Drag and hover: see section 9.

### 8.9 Prefooter
- The prefooter **guy video** (`prefooter4.webm`, `86dvh − 4em` tall) is centred. It **plays when you scroll down** into it, and **resets to frame 0 when you scroll back up**.
- He points down to a big centred **REQUEST AN AUDIT** button (1.2rem base, text 1.7×, 2.5 px ring, bigger burst lines).

---

## 9. Drag, swipe and hover on cards

| Interaction | Element | Effect |
|---|---|---|
| **Drag / swipe** | Testimonials (Swiper `slidesPerView:'auto'`, `freeMode:true`, `grabCursor:true`) | Free momentum scroll. On `touchStart` all cards get `swipe-active`. While moving, the container gets `swiper-left` or `swiper-right` → **every card** goes `scale(0.9) rotate(±3.5°) skew(∓2°)` in **0.8 s spring**, staggered 0.02 s. On release they spring back. Feels like the cards lean into the drag. |
| **Hover** | Testimonial card (not while dragging) | Lifts `-10%` and rotates by position (−9°, −2°, 0°, 5°, 6°), 0.8 s spring |
| **Hover** | Testimonial photo | The person's photo is **revealed through a brush-stroke mask**: an SVG `<mask>` path (stroke 1 → 109/150/170) draws in over **0.6 s easeOutCubic**; on leave the tail chases the head and it erases. Each card has its own path (zig-zag or spiral). |
| **Hover** | Who-It's-For card | Lift and rotate (as above) |
| **Hover** | Any `.cursor-pointer` | Cursor dot shrinks 13 → 5 px |
| **Hover** | Logo | Logo video plays once |
| **Hover** | Footer and dropdown links | Random squiggle draws under the text |
| **Hover** | Pill buttons | Squeeze + fill + text roll + bursts |
| **Focus** | Audit form inputs | `input-splash 0.9s`: squash `1.1 × 0.9` then spring |
| **Click/hold** | Anywhere | Cursor scales to 0.5 |

---

## 10. Footer
- **Orange** background, radius `1.5em / 1.3em` at the top only, `margin-top: 5em`. Corners grow `0 → 3.5em` as it scrolls in.
- A **dark-brown brush stroke** paints across it (path-paint 10→130, 10 % to −5 %).
- Landscape grid: `[2 cols] [auto] [3 cols]`:
  - Row 1: huge **Ordix** logo (orange) | Contacts (+371 26816446, info@ordix.org)
  - Row 2: Social networks (Facebook, Instagram) + Cookies (policy, settings) | Company details (SIA ARC Transport, Reg. No., VAT, address, bank, SWIFT, IBAN)
  - Row 4: © 2026 Ordix | Made by Vahrushev Branding & Design
- Section titles in serif (72 px); links Poppins 800 with squiggle underline.
- A hidden footer CTA (`opacity:0`) exists in the markup.

---

## 11. Cookie banner
- Appears **5.9 s** after first load (7 s on mobile). Dark overlay `rgba(0,0,0,.7)` fades in over 0.7 s.
- Box (`4 columns`, pastel, centred) slides up from below with **1.7 s `--ease-spring-mini`**.
- Collapsed: "WE USE COOKIES" + text + **Deny / Settings / Accept** pills (brown, 1.9em radius).
- Settings: 4 rows (Essential locked, Statistics, Marketing, Functional) with "+/−" to expand the explanation and toggle switches (0.3 s slide, 15 px travel). Buttons: Allow All / Deny All / Save.
- Saved in `localStorage.cookieConsent`; updates GA Consent Mode; deletes `_ga` cookies when statistics is denied.

---

## 12. Inner pages

| Page | Content | Motion |
|---|---|---|
| **Contacts** `/contacts/` | Video, H1 "CONTACTS" (9em), email/phone text with orange underline links, "Or you can:" + CTA, footer | Lines spring in: start 0.4 s, step 0.11 s, from `translate(0, 7vw) scale(0.5, 1.9)`. Links: underline `scaleX 0→1` 0.35 s from the left, out to the right. |
| **Request an audit** `/request-an-audit/` | Title "REQUEST AN AUDIT" (4em), form: NAME · SURNAME · COMPANY NAME · EMAIL · PHONE · NOTES, **SEND REQUEST** | Fields spring in from `10vw` down, 0.11 s step, in pairs. Pill inputs, centred uppercase placeholder text. Validation marks errors with an icon; email regex, phone 8–15 digits. Sent by `fetch` to `/ajax_contact_form.php`; success: white card fades in over 0.8 s "Your request has been successfully sent / We will get in touch with you shortly". |
| **Cookies** `/cookies/` | Text policy | — |

---

## 13. Mobile / portrait differences
- Layout switches on **orientation**, not width: `--font-size: 3.5vw`, **7-column** grid, margins `2.4vw`, gap `1.1vw`.
- Custom cursor hidden; all hovers off; button rings hidden.
- Smooth scroll still runs (touch × 4.5).
- Navbar full width; the menu opens by **height only** (1820 ms `outElastic`), items fall 75vw instead of 25vw.
- Hero: character on top (cropped, `right: -15vw`), text below at 3.3em; the hero video **pauses at frame 42** and shows the still.
- Problem cards: `--card-height: 7 cols × 1.263`.
- How It Works: heading on top, centred cards below.
- Who It's For: no fan, cards stacked vertically, no rotation.
- Rounded-panel scaling (`data-portrait="false"`) turned off.
- Every brush stroke has its own tall portrait path.
- Testimonial cards are 90 % of 6 columns.

---

## 14. Accessibility, performance, SEO

**Good**
- `lang`, canonical, `hreflang` (en, lv, x-default), Open Graph image and **OG video**.
- `aria-expanded`, `aria-controls`, `aria-hidden` on the menu.
- GA Consent Mode v2 defaults to denied; IP anonymised.
- Off-screen sections get `opacity:0` and no pointer events.

**Weak**
- **No `prefers-reduced-motion`** handling. Everything moves, including the scroll itself.
- Wheel scrolling is hijacked (`preventDefault`), so keyboard and assistive scrolling feel inconsistent with the mouse.
- The page body comes in by AJAX, so crawlers that don't run JS see an empty page. `meta keywords` is still present.
- Viewport meta blocks zoom (`maximum-scale=1`).
- Many headings are `h3` with no `h2`; card titles are `div`s.
- Images have no `loading="lazy"`; the preloader waits for all `.magic-preload` assets.
- Typos in live copy: "Inefficent", "efficency", "idenvtify", "Medicne", "audi".
- Testimonials look like **placeholder content** (generic names/companies).
- Debug borders (`border:1px solid red/yellow/blue/green/violet`) are in the CSS, cancelled by `.how-it-works * {border:none}`.

---

## 15. Strengths and weaknesses

### Strengths
| # | Strength |
|---|---|
| 1 | A tiny palette (5 colours) and 2 fonts make a very recognisable brand |
| 2 | One consistent motion language: squash-and-stretch springs everywhere |
| 3 | Brush-stroke wipes turn section changes into a story instead of hard cuts |
| 4 | Character videos with transparent backgrounds give personality cheaply |
| 5 | Everything scales with `vw`/`em`, so the layout is identical at any desktop size |
| 6 | Scroll-linked effects reverse properly when scrolling up |
| 7 | Rich micro-interactions: button squish, text roll, burst lines, random squiggles, masked photo reveals |

### Weaknesses
| # | Weakness | Impact |
|---|---|---|
| 1 | No reduced-motion mode | Discomfort for motion-sensitive users |
| 2 | Scroll hijacking | Some users dislike the delayed feel; trackpads feel heavy |
| 3 | AJAX-only content | Weak SEO, no content without JS |
| 4 | Preloader waits for every asset | Slow first paint on mobile |
| 5 | Copy typos and placeholder testimonials | Hurts trust |
| 6 | Zoom disabled | Accessibility failure |

---

## 16. Blueprint for the recreation

### 16.1 Stack choice (smallest that matches)
- Plain HTML/CSS/JS, the same as the original. Add **anime.js 4** only for the navbar sequence; everything else is CSS transitions + a small scroll loop.
- Replace the custom smooth scroll with **Lenis** (or keep native scroll) and drive the effects from `scrollY`.
- Skip Snap.svg: do the page-transition blobs with a CSS `clip-path` or 3 rounded divs.
- Swiper for the testimonials (or native `scroll-snap` + pointer events for the lean effect).

### 16.2 Tokens
```css
:root{
  --pastel:#EDE8E6; --brown:#47220E; --brown-bg:#3B1A14; --orange:#FFA125; --white:#FFF;
  --font-size:1.25vw;                       /* portrait: 3.5vw */
  --content-margins:.781vw; --grid-col-gap:.546vw;
  --ease-spring-mini: linear(0,0.033 1.5%,0.142 3.3%,0.726 9.6%,0.946 12.5%,1.087 15.4%,1.13 16.9%,1.155 18.5%,1.163 20.3%,1.152 22.3%,1.015 32.1%,0.988 35.2%,0.975 38.4%,0.975 42.4%,1.004 58.1%,1);
  --ease-spring-hard: /* see 4.4 */;
  --ease-bounce:      /* see 4.4 */;
}
.display{font:800 1em/0.88 'Poppins',sans-serif;letter-spacing:-.06em;text-transform:uppercase}
.serif{font:400 1em/0.9 'Instrument Serif',serif;letter-spacing:-.01em}
```

### 16.3 The 6 reusable pieces
1. **`.line-animation` + `.come-in`** (5.5): an IntersectionObserver adds `come-in`; remove it when the element leaves at the bottom to replay.
2. **Scroll progress helper:** `p = clamp((scrollY - start) / (end - start), 0, 1)` per element, read from `data-begin`/`data-end`; apply rotate/scale/radius.
3. **Brush stroke:**
   ```js
   const L = path.getTotalLength();
   path.style.strokeDasharray = `${L*p} ${L}`;
   path.style.strokeWidth = min + (max-min)*p;
   ```
4. **Pill button:** border + rising-dome fill + `data-btn` text roll + `mp-cta-squeeze` keyframe (section 7).
5. **Squiggle underline:** 4 path variants, random pick, `stroke-dashoffset` draw/erase.
6. **Cursor dot:** `pos += (target-pos)/4` per frame; `scale(.13)` → `scale(.05)` on links.

### 16.4 Build order
1. Tokens, fonts, grid, navbar (static) and buttons with hover
2. Hero with line reveals and the ticker
3. Problem card stack (sticky + rotate + squeeze) and brush wipes
4. Dark panels with growing radius
5. How It Works stack
6. Who It's For letters and the card fan
7. Why-not section underlines
8. Who We Are, testimonials (Swiper + lean + mask reveal)
9. Prefooter, footer, cookie banner
10. Navbar open/close sequence, preloader, page transition
11. Portrait layout, then add `prefers-reduced-motion` (turn springs into fades and stop scroll-linked motion)

### 16.5 Rules
- The Ordix name, logo, character videos, illustrations, the CEO photo and the copy belong to Ordix / Vahrushev. Use them only for a private learning copy; replace them with your own art and text for anything public.
- Do better than the original: support reduced motion, allow zoom, render the content in the HTML (no AJAX-only body), lazy-load images, fix the typos.
