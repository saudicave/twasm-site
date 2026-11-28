# Apple's Web Design Language: What Makes It Simple and Impressive, and How to Translate It for Twasm (توسّم)

Method note: research done 2026-11-28. Most of the evidence below comes from the live HTML and CSS of apple.com product pages, downloaded and parsed directly: iPhone 18 Pro (EN + sa-ar), Apple Vision Pro, AirPods Pro, MacBook Pro, the iPhone hub, and the RTL stylesheets for sa-ar. Secondary sources are cited inline. "Observed in source" means I read it in Apple's shipped code or markup. "Inference" means my own interpretation. Claims I could not verify are marked **[UNVERIFIED]**.

Primary URLs used:
- EN page: https://www.apple.com/iphone-18-pro/
- AR page: https://www.apple.com/sa-ar/iphone-18-pro/
- EN CSS: https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css
- AR RTL CSS: https://www.apple.com/mideast/iphone-18-pro/a/built/styles/overview.rtl.built.css and https://www.apple.com/mideast/iphone-18-pro/a/styles/overview.rtl.css
- Other pages: https://www.apple.com/apple-vision-pro/, https://www.apple.com/airpods-pro/, https://www.apple.com/macbook-pro/, https://www.apple.com/iphone/

---

## 1. Structure and rhythm: how a page is paced

### Takeaway
An Apple product page is a long sequence of named "chapters." Each chapter has one short headline and one dominant media object. The order is fixed: hero, then highlights, then design and close-up, then feature chapters (each a mini-story), then the upgrade/switch argument, the ecosystem, the shopping reasons, and finally values. Most of the impact comes from repetition, one idea per chapter, and generous padding, not from layout variety.

### Cited Findings
- The iPhone 18 Pro page has 23 top-level content sections, in this order: Media Hero, Highlights, AIO (All-in-one design), AIO Alt, Product Viewer, Pro Camera, Pro Video, Battery, Performance, Upgrader, Switch, Android Values, iOS, Intro (family), Siri AI, iOS + Apple Intelligence, Connectivity, Accessories, Incentive, Incentive Alt, Environment, Values, Index. Each section is its own `data-anim-scroll-group`. Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- Chapters follow a fixed headline pattern: a plain eyebrow label ("Pro camera system", "Battery life", "Performance") above a short, witty h2 ("Variable aperture. If you know, you pro.", "There's a new Pro in charge.", "Bigger vapor chamber. Let the heat drop."). Detail goes into h3 cards ("Pro controls.", "8x optical-quality zoom."). Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- AirPods Pro follows the same arc: hero claim ("The world's best in-ear Active Noise Cancellation."), "Get the highlights.", "Take a closer look." (product viewer), then feature chapters (Intelligent noise control, Audio performance, Personalized listening, Fitness, Hearing Health…), then "Why Apple is the best place to buy AirPods." Observed in source — [apple.com/airpods-pro](https://www.apple.com/airpods-pro/)
- Vision Pro uses the same template: hero, "Take a closer look.", use-case chapters (Entertainment, Productivity, Photos and Videos, Connection, Apps), then platform (visionOS, Technology, Values), accessories, developers. Observed in source — [apple.com/apple-vision-pro](https://www.apple.com/apple-vision-pro/)
- Section padding is controlled with modifier classes such as `no-pad`, `no-pad-top`, `no-pad-bottom`, and `preserve-pad-bottom`. Spacing is a system with deliberate exceptions where a chapter should flow into the next, not ad hoc per section. Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- **Dark/light alternation, as of 2026.** The iPhone 18 Pro page is almost entirely `theme-dark`, from the hero through Accessories. Within the dark stretch, `background-alt` alternates between pure black and a near-black gray to separate chapters. Only the commerce and values tail (Incentive, Environment, Values) switches to light `background-alt`. So the "alternation" is subtle tonal steps within one mood, plus one hard switch to light for the business-like end. Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- Core palette in the page CSS: `#000`, `rgb(29,29,31)` / `#1d1d1f`, `rgb(245,245,247)` / `#f5f5f7`, `rgb(232,232,237)`, secondary text `#6e6e73` / `#86868b`, a single action blue `#0071e3` (links on dark use `#2997ff`). Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- Layout breakpoints: 734px (small), 1068px (medium), 1440px/1441px (large/xlarge), plus 480px. The 734 and 1068 queries dominate, with roughly 393 and 229 occurrences. Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- A third-party analysis argues that this long-scroll format "collapses under its own weight" for companies without Apple's resources, and that copycats hide specs in a separate tab, which alienates technical buyers. — [webtrends.pages.dev analysis](https://webtrends.pages.dev/posts/apple-product-page-design-analysis) (secondary blog; treat as opinion)

### Inferences
- The rule is one chapter, one claim, one hero visual. Each chapter's h2 makes sense with no context, so a skimmer reading only the headlines gets the whole pitch.
- Apple's "simplicity" is really strict consistency. The same 4–5 section templates repeat (media hero, type lockup + media, card gallery, compare/upgrader, tile grid). Repetition lowers cognitive load, so the visuals can carry the novelty.
- For Twasm: a creative agency doesn't need 23 chapters. A realistic arc is 6–8 chapters: a sculptural hero (one carved object or mark), a short manifesto line, three to four "work chapters" (one case study per screen, one claim each), a process or craft chapter (the chisel and stone metaphor), a client and values strip, then a closing call to action. Use tonal steps within one dark-stone or limestone mood rather than hard black/white flips. Save the single strong contrast change for the closing CTA.

### Gaps
- Exact whitespace ratios and pixel heights per section were not measured. That needs rendered-page measurement, and I parsed static HTML/CSS only.

---

## 2. Typography (Latin and Arabic)

### Takeaway
Apple uses very few type styles: semibold (600) display headlines with slightly negative tracking that tightens as size grows, a 17px/1.47 body, and a 21px intro. On the Arabic site the system swaps in SF Pro AR Display/Text, sets tracking to exactly 0, loosens line-height for Arabic headlines, and right-aligns blocks. The scale stays the same. Script-specific overrides do the rest.

### Cited Findings
- Media-hero headline: 56px, line-height 1.0714, weight 600, letter-spacing −0.005em, SF Pro Display. Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- "Elevated" headline: 64px, line-height 1.0625, weight 600, letter-spacing −0.009em. Section header headline: 48px, line-height 1.083, 600, −0.003em. Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- Largest sizes in the iPhone 18 Pro CSS: 96px (1 use), 89px, 80px (2). The most common sizes are 17px (86 uses), 14px (74), 12px (51), 21px (34), 19px (32), 28px (24). The giant sizes are rare accents and the reading sizes dominate. Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- Other Apple stylesheets use the same pattern: 96px / line-height 1.0417 / 600 / −0.015em on desktop, dropping to 48px / −0.003em on small screens, and 80px / 1.05 / 600 / −0.015em at a narrower breakpoint. — [Apple CSS via search, e.g. iPhone 12 main.built.css](https://www.apple.com/v/iphone-12/g/built/styles/main.built.css); [apple.com.cn MacBook Pro 13 CSS](https://www.apple.com.cn/v/macbook-pro-13/p/built/styles/overview.built.css)
- Body: 17px, line-height 1.4706, weight 400, letter-spacing −0.022em, SF Pro Text. Intro: 21px, line-height 1.381, +0.011em, SF Pro Display (19px on smaller screens). Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- Optical-size split: SF Pro Display for large type, SF Pro Text for small type. Tracking goes negative on big headlines and toward or above zero on small text. Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- Arabic font stack in Apple's CSS: `SF Pro AR, SF Pro AR Display, SF Pro Display, SF Pro Gulf, …` for headlines and `SF Pro AR, SF Pro AR Text, SF Pro Text, SF Pro Gulf, …` for text. "SF Pro AR" is Apple's web name for its Arabic companion, and "SF Pro Gulf" is a regional fallback (its exact nature is **[UNVERIFIED]**). Every Arabic override sets `letter-spacing: 0` / `0em`. Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css), [overview.rtl.css](https://www.apple.com/mideast/iphone-18-pro/a/styles/overview.rtl.css)
- The sa-ar page is `lang="ar-SA" dir="rtl"`. The RTL CSS raises line-height on large Arabic headlines (for example `line-height: 1.341667` on the XXL battery headline and `1.3` on the vapor-chamber headline, versus about 1.07 in Latin). It sets `text-align: right` on compare grids and callouts, and keeps some media blocks `direction: ltr` so cropping and composition don't mirror. Observed in source — [overview.rtl.css](https://www.apple.com/mideast/iphone-18-pro/a/styles/overview.rtl.css)
- Apple describes SF Arabic as a contemporary take on Naskh with nine weights and variable optical sizes that adjust spacing and proportions by point size, designed to pair with SF Pro. — [Apple Fonts](https://developer.apple.com/fonts/)
- Licensing: Apple's downloadable SF fonts may only be used to mock up UIs for Apple platforms by registered developers, with no embedding or redistribution. Twasm cannot legally self-host SF Pro or SF Arabic on its own website. — [Apple Fonts](https://developer.apple.com/fonts/)
- Product names stay in Latin script inside Arabic headlines ("iPhone 18 Pro", "Pro", "Android", "Apple Trade In"). Observed in source — [apple.com/sa-ar/iphone-18-pro](https://www.apple.com/sa-ar/iphone-18-pro/)

### Inferences
- What makes it look premium: one family, essentially one headline weight (600), tight but not crushed tracking, and size used as the only hierarchy signal. There is no decorative type, no underlines, no all caps, and few colors.
- Arabic lessons that apply directly to Twasm:
  1. Never apply negative letter-spacing to Arabic. It breaks joining. Apple forces 0.
  2. Give Arabic display lines about 1.25–1.35 line-height, versus about 1.05 for Latin, because Arabic has taller ascenders and descenders and dots.
  3. Keep one scale and override per script with `:lang(ar)`, rather than designing two systems.
  4. Latin brand or product names can sit inside Arabic lines without being forced into Arabic.
- Typeface substitutes for Twasm (Apple's fonts are off-limits): pick a contemporary Naskh-or-Kufi grotesque with a full weight range and a matched Latin. Candidates include IBM Plex Sans Arabic, Noto Sans/Kufi Arabic, Readex Pro, Alexandria, or a commercial Saudi foundry face. Given the carved-stone identity, a slightly geometric or Kufi-leaning display face for headlines plus a neutral Naskh-grotesque for text mirrors Apple's Display/Text split. **[Recommendation, not sourced]**

### Gaps
- I could not render the Arabic page to measure line lengths in characters. In Latin, Apple's copy blocks are typically capped at narrow column widths, but I did not extract specific max-width values per text block.
- Whether "SF Pro AR" on the web is the same design as the downloadable "SF Arabic" is **[UNVERIFIED]**. Naming suggests so.

---

## 3. Imagery: the "hero object" approach

### Takeaway
Every chapter centers on one object rendered or photographed against a flat background that matches the section, usually black or near-black for Pro products. Materials are shown through extreme close-ups and controlled specular highlights. The media is cut into start and end frames so the static image is a finished composition in its own right.

### Cited Findings
- Media is organized per chapter as `startframe` / `endframe` stills plus a video in between. Each still is served at `_small`, `_medium`, and `_large` sizes, with `_2x` variants. On iPhone 18 Pro, `.jpg` appears 1,157 times in the markup and `.png` (for transparent product cut-outs) 193 times. Example: `/v/iphone-18-pro/e/images/overview/media-hero/hero_startframe__ck15fj8f67hy_small.jpg`. Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- The MacBook Pro page serves AVIF images (for example `mbp_proled_xdr__…_large.avif`, `_small_2x.avif`). Apple is moving at least some pages to AVIF, while the iPhone, AirPods, and Vision Pro pages still use JPG/PNG. Observed in source — [apple.com/macbook-pro](https://www.apple.com/macbook-pro/)
- A 2026 third-party teardown of the apple.com homepage also found only `.jpg`/`.png` filenames, with no stated WebP/AVIF. — [Harvv teardown, Oct 2026](https://harvv.com/research/apple-com) (vendor report, small sample)
- Each chapter's section background matches the product shot's background (`theme-dark`, `background-alt` gray `rgb(29,29,31)` vs `#000`). The object appears to float with no visible edge. Observed in source (CSS backgrounds) — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- "Take a closer look." / product-viewer sections exist on iPhone (section-product-viewer), AirPods Pro, and Vision Pro. The object is presented for inspection from several angles and in several colors. Observed in source — [AirPods Pro](https://www.apple.com/airpods-pro/), [Vision Pro](https://www.apple.com/apple-vision-pro/)

### Inferences
- How "tactile" is achieved (inferred from watching the pages, not from documentation): a single key light that rakes across brushed or blasted metal, so the texture shows in the highlight's falloff. A dark falloff to the background. Macro framing where the object exceeds the viewport. Slow rotational reveals. Matching the section background to the render background is what makes it feel "studio."
- For Twasm the hero object can be literal: a carved stone mark, a relief of the توسّم wordmark, or a chiselled fragment. Shoot or render it under one raking light on a flat limestone, basalt, or sandstone-toned field that matches the CSS background exactly. Use macro crops of chisel marks, grain, and fracture edges as the agency's equivalent of "titanium close-ups." That transfers the method (one object, one light, matched field, macro material) without borrowing Apple's look, which is glossy product, cool palette, and black.
- Export a start frame and an end frame for every animated moment. The start frame is the poster, LCP image, and reduced-motion state. The end frame is the resting state after the video finishes.

### Gaps
- I found no authoritative public source, such as an interview with Apple's photography or CGI team, describing their lighting or render pipeline. Lighting observations above are inference.

---

## 4. Motion: scroll-linked media, pinning, and restraint

### Takeaway
In 2026 Apple's product-page motion is mostly short, muted, scroll-triggered videos plus CSS keyframe reveals, all declared with data attributes relative to viewport positions. In the static markup I inspected, the famous canvas image-sequence "flipbook" does not appear. Motion is gated by a site-wide `reduced-motion` class and an "enhanced" capability flag, and every video has a play/pause control.

### Cited Findings
- Videos are `<video preload="none" muted playsinline data-inline-media …>`, with no `autoplay` attribute. JavaScript starts them when they enter the viewport. iPhone 18 Pro has 13 videos, AirPods Pro 15, Vision Pro 26. None of these pages contains a static `<canvas>` element. Observed in source — [iPhone 18 Pro](https://www.apple.com/iphone-18-pro/), [AirPods Pro](https://www.apple.com/airpods-pro/), [Vision Pro](https://www.apple.com/apple-vision-pro/)
- Playback is scroll-positioned through JSON keyframes. Examples include `data-inline-media-load-keyframe='{"start": "t - 150vh", "end": "b + 100vh"}'` (start downloading 1.5 screens early), `data-inline-media-play-keyframe='{"start": "a0t - 70vh", "end": "a0b"}'`, `data-inline-media-pause-on-exit="true"`, and `data-inline-media-reset-on-exit="true"`. Observed in source — [apple.com/apple-vision-pro](https://www.apple.com/apple-vision-pro/)
- Video plugins are listed per element: `ObjectFitFix, AnimLoad, AnimPlayReset, ViewportSourceBaseRes, PlayPauseButtonDisable, PlayProgress`. `ViewportSourceBaseRes` picks the file resolution by viewport. Observed in source — [apple.com/apple-vision-pro](https://www.apple.com/apple-vision-pro/)
- Scroll-linked transforms are declared the same way: `data-anim-keyframe='{"anchors":[…], "start":"a0t - 100vh", "end":"a0b - min(40h, 40vh)", "y":["0","max(-10h, -10vh)"], "disabledWhen": ["no-enhanced"]}'`. That is a gentle parallax of about 10vh, turned off when the device isn't "enhanced." Simple reveal: `data-anim-keyframe='{"start":"t - 70vh","cssClass":"animate"}'`, which adds a class when the element is 70% of a viewport away. Observed in source — [Vision Pro](https://www.apple.com/apple-vision-pro/), [iPhone 18 Pro](https://www.apple.com/iphone-18-pro/)
- Reduced motion: `html.reduced-motion` appears about 76 times in the iPhone 18 Pro CSS. It removes transitions (`transition:none`) and forces static images (`--load-static-image:true` on start/end frames). Some keyframes declare `"disabledWhen": ["reduced-motion"]`. Native `@media (prefers-reduced-motion)` is also used to kill ribbon animations. Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css), [Vision Pro](https://www.apple.com/apple-vision-pro/)
- Sticky/pinned: `position:sticky` appears 8 times in the iPhone 18 Pro CSS, and videos carry a `pin-offset` class. Pinning is used sparingly, a few times per page, not in every chapter. Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- Easing and durations in the CSS: `ease-in-out` (102 uses), `linear` (82, mostly for scroll-scrubbed values), `ease-out` (44). Custom curves include `cubic-bezier(0,0,0.5,1)`, `cubic-bezier(0.33,1,0.68,1)`, `cubic-bezier(0.45,0,0.55,1)`, and one springy `cubic-bezier(0.3,2,0.5,1)`. UI transitions are short (100ms, 160ms, 200ms, 250ms, 400ms), and decorative intro animations run about 0.6–0.8s (ribbon drop `.8s ease-in-out`). Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- Play/pause controls: every animation gets an accessible label, for example "Play animation of AirPods Pro 3 …" and "Play Highlights Gallery", via `data-inline-media-control="PlayPause"`. Observed in source — [apple.com/airpods-pro](https://www.apple.com/airpods-pro/)
- Historical canvas technique: earlier Apple pages, such as AirPods Pro in 2019, drew numbered JPG frames onto a fixed canvas and mapped scroll fraction to frame index using requestAnimationFrame and preloaded `Image()` objects. CSS-Tricks reports Apple served a fallback, about 8 of 111 requests and 347 KB of 2.6 MB on slow 3G mobile. — [CSS-Tricks, Jurn van Wissen, May 2020](https://css-tricks.com/lets-make-one-of-those-fancy-scrolling-animations-used-on-apple-product-pages/)
- In 2019 the AirPods Pro page transferred 65.4 MB over 1,578 requests on desktop, versus 2.4 MB / 79 requests at 320px width and 4.4 MB / 66 requests at 1024px+ with reduced motion. That shows Apple's motion layer is adaptive and droppable. — [Holger Bartel, "AirPods Pro Page Performance," 30 Oct 2019](https://foobartel.com/articles/airpods-pro-page-performance)
- Apple's HIG motion guidance (paraphrased): motion should be purposeful and brief and should respect Reduce Motion. The page body did not render through my fetch tool, so this is **[paraphrase, not quoted verbatim]**. — [Apple HIG: Motion](https://developer.apple.com/design/human-interface-guidelines/motion)

### Inferences
- What Apple does not animate: body text, navigation, headlines beyond a simple fade or rise, background colors (except tonal section changes), cursors, and page transitions. There is no scroll-jacking, since native scroll drives everything. Most "motion" is pre-rendered video. The DOM itself moves very little, which is why the pages feel calm despite being media-heavy.
- The move from canvas frame sequences to short scroll-triggered MP4s with start and end stills is a cost decision. One 2 MB MP4 replaces hundreds of JPG frames. **[Inference; Apple has not published its rationale]**
- For Twasm: use 2–4 short pre-rendered "stone" videos (a chisel strike revealing the mark, dust settling, light sweeping across relief) at 3–6 s each, muted, playsinline, loaded about one screen early, played on entry, paused on exit, each with a start-frame poster and a visible pause button. Do one pinned moment at most, for the hero. Everything else gets a 0.6–0.8 s ease-out rise or fade. Respect `prefers-reduced-motion` by showing the end frame.

### Gaps
- Canvas or WebGL may still be created at runtime by Apple's JavaScript on some pages. I inspected static HTML/CSS only, so "no canvas" applies to markup, not necessarily runtime **[UNVERIFIED for runtime]**.
- Whether Apple still scrubs video `currentTime` to scroll on any current page was not confirmed.

---

## 5. Interaction patterns

### Takeaway
Interaction is minimal and predictable: a global nav, a sticky local nav with the product name and one Buy button, galleries with explicit controls, "Take a closer look" viewers, color swatches, compare/upgrader widgets, and modals for depth ("tap to explore"). Every gallery and video has a play/pause control.

### Cited Findings
- The iPhone hub has a page title plus sub-nav (model links, Compare, Accessories, Shop iPhone, iOS). Each model card has exactly two CTAs, "Learn more" and "Buy." Taglines are short ("Powerful, durable, and delightful.", "Feature stacked. Value packed."). — [apple.com/iphone](https://www.apple.com/iphone/)
- Depth is deferred to modals (`data-modal-open`, 15 on iPhone 18 Pro) and gallery cards (`data-ac-gallery-item`, 43). Detail stays off the main scroll. Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- An "Upgrader" compare widget lets you pick your current phone and see the differences (`data-upgrader-item-type`, 78 items). It turns spec comparison into a personal question, "Worth the upgrade? You bet." Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- A color-nav component (`colornav`) exists in the CSS. Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- One accent blue (`#0071e3`) is reserved for action (buttons and links). Observed in source — [overview.built.css](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)
- A 2026 teardown of the apple.com homepage criticized vague "Learn more" links without context (5 instances), 8 tile links without accessible names, and about 6% of mobile tap targets under 44px. Even Apple's minimalism has accessibility costs. — [Harvv teardown, Oct 2026](https://harvv.com/research/apple-com) (vendor report)

### Inferences
- For Twasm: a single sticky bar with the wordmark, 3–4 links, and one primary CTA ("ابدأ مشروعك" / "تواصل معنا") in the one accent color. Each case study is a card that opens a full case page or modal, so the home page stays a "trailer." A "tap to explore" equivalent could be a carved-relief project grid where hovering or tapping lifts a stone tile. Use real link text instead of a bare "اعرف المزيد."

### Gaps
- I did not test the color picker's behavior in a live browser.

---

## 6. Technical implementation and performance

### Takeaway
Apple's trick is not one exotic technique. It's adaptive delivery: responsive stills at three sizes plus 2x, viewport-chosen MP4 resolutions, lazy loading triggered by scroll keyframes, a `no-js` static fallback, and a reduced-motion path. That lets the same page weigh a few MB on a phone and much more on a desktop.

### Cited Findings
- The hero video ships in tiers: `small.mp4` (0.51 MB), `medium.mp4` (1.32 MB), `large.mp4` (1.95 MB), `large_2x.mp4` (7.45 MB). No WebM, no xlarge. Observed via HTTP HEAD on `https://www.apple.com/105/media/us/iphone-18-pro/2026/591df885-5ee2-4173-86e6-401021249f7c/anim/hero/` — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- The long-form product film is served as HLS (`.m3u8`). Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- Images use `<picture>` with a 1×1 GIF placeholder `source` plus `data-lazy`. Real sources are swapped in by JS, and a `<noscript>` `<picture>` provides the real images without JS. The page starts as `html class="no-js"`. iPhone 18 Pro has 363 `<picture>` elements and no native `loading="lazy"`. Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- `data-download-area-keyframe='{"disabledWhen": "js"}'` is used throughout. Image download is scheduled by scroll area. Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- Raw HTML weight: about 867 KB (EN) and 896 KB (AR) for iPhone 18 Pro. Page CSS is about 1.7 MB (EN) and 1.55 MB (AR) uncompressed. These are heavy documents even before media. Observed by download, 2026-11-28 (uncompressed bytes) — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)
- The apple.com homepage in Oct 2026 measured a median of about 1.7 MB mobile / 1.6 MB desktop, with real-user LCP p75 of 1.4 s, INP 127 ms, and CLS 0.00. The Lighthouse mobile performance score was 57, with about 152 KiB unused JS and 39 KiB unused CSS. This is the homepage, not a product page. — [Harvv teardown](https://harvv.com/research/apple-com) (vendor; the PDF version reports 4.5 MB median, a conflict noted by the search summary)

### Inferences
- A small studio can reproduce the pattern with modern native tools:
  - `<video muted playsinline preload="none" poster="start.avif">` with 2–3 encoded sizes chosen by `matchMedia`, played and paused via IntersectionObserver.
  - CSS scroll-driven animations (`animation-timeline: view()`) for reveals.
  - `position: sticky` for one pinned hero.
  - AVIF/WebP stills with `srcset`.
  - A `prefers-reduced-motion` branch that shows the end frame.
  - A total budget of about 3–5 MB on desktop and about 1.5 MB on mobile.
- If a scrubbed sequence is wanted, such as a stone rotating as you scroll, use 60–90 WebP/AVIF frames on canvas for the hero only, desktop only, with a single still fallback on mobile. That's the 2019 Apple approach, scaled down.

### Gaps
- I could not measure total transferred bytes for the 2026 iPhone 18 Pro page in a real browser.

---

## 7. Copywriting principles (English and Arabic)

### Takeaway
Headlines are short (two to eight words), declarative, often two-beat ("X. Y."), and frequently built on a twisted idiom or pun. The Arabic site transcreates rather than translates: it replaces English puns with Arabic rhyme (saj'), idioms, and colloquial-but-elegant phrasing, while keeping product names in Latin.

### Cited Findings
- EN to AR headline pairs from the iPhone 18 Pro page, observed in source ([EN](https://www.apple.com/iphone-18-pro/), [AR](https://www.apple.com/sa-ar/iphone-18-pro/)):
  - "Get the highlights." → "الجديد، بالمختصر المفيد." (an idiom with internal rhyme instead of a literal translation)
  - "Variable aperture. If you know, you pro." → "فتحة عدسة متغيرة. المحترف بقدراتها يعترف." (pun replaced by rhyme: محترف / يعترف)
  - "Such a control freak." → "تحكّم واسع الصلاحيات." (the slang pun becomes a dignified bureaucratic idiom)
  - "Fully scene. Fully heard." → "أروع، على مدّ السمع والنظر." (a homophone pun becomes the Arabic idiom "مدّ البصر" extended to hearing)
  - "There's a new Pro in charge." → "حتى في الشحن Pro." (keeps "Pro" as a Latin word inside the Arabic)
  - "Bigger vapor chamber. Let the heat drop." → "حجرة بخار أكبر. تخفّض الحرارة بكل برودة." (wordplay on برودة: "coolly" / "coldness")
  - "Worth the upgrade? You bet." → "يستحق الترقية؟ بلا شك." (the question-answer rhythm is preserved)
  - Arabic sometimes collapses a long English headline. "Connectivity. Peace of mind in your pocket." appears in AR simply as "الاتصال."
- Other 2026 taglines: "Pro further.", "Hello, hello." (iPhone Duo), "Feature stacked. Value packed.", "Powerful, durable, and delightful." — [apple.com/iphone](https://www.apple.com/iphone/)
- Secondary analyses describe Apple headlines as short and confident (for example "Light. Years ahead."), using reworked idioms applied to the product, one-word sentences and sentences starting with "And"/"But," a reader focus on "you/your," and small, defensible claims. — [Practical Ecommerce](https://www.practicalecommerce.com/product-page-headlines-drive-conversions), [Enchanting Marketing](https://enchantingmarketing.com/write-like-apple), [Inc., Jeff Haden](https://www.inc.com/jeff-haden/the-2-words-apple-uses-most-often-to-sell-products-might-surprise-you.html) (secondary marketing blogs; the "you/your" frequency figure is **[UNVERIFIED]**)
- Ken Segall, Apple's agency creative director for 12 years and the person who named iMac and worked on "Think different," frames simplicity as an organizational discipline in *Insanely Simple* (2012). One pillar is "Think Brutal," meaning honest, small-group critique. — [Wikipedia: Ken Segall](https://en.wikipedia.org/wiki/Ken_Segall), [Farnam Street on Insanely Simple](https://fs.blog/insanely-simple/), [9to5Mac](https://9to5mac.com/2016/06/03/ken-segall-simplicity/)

### Inferences
- Copy formula worth adopting for Twasm in Arabic: an eyebrow that names the topic plainly ("الهوية البصرية", "الحملات"), then a headline of two or three short beats using Arabic rhyme, jinas (paronomasia), or a reworked proverb, then one line of plain explanation. The brand name itself is wordplay: توسّم means discerning, reading signs, seeing the mark in someone. So the copy can play with سِمة (trait), وسم (mark, brand), نحت (carving), حجر (stone), and أثر (trace or impact). For example: "نحتنا الفكرة حتى بانت سِمتها." / "كل علامة… لها وسم." **[illustrative drafts, not sourced]**
- Apple's Arabic register is Modern Standard Arabic with light, warm idioms, never dialect. For a Saudi agency a slightly more local warmth is possible, but Apple shows that elegance comes from rhythm, not slang.
- Write Arabic first, then adapt the English. Don't translate English puns.

### Gaps
- I found no first-party Apple source (interview or talk) on how its Arabic localization team works.

---

## 8. Critiques, and what a small studio can realistically replicate

### Takeaway
The approach is criticized for weight (historically 65 MB on one page), length, opaque data cost, and template sameness. Apple can afford it because of custom tooling, CGI budgets, and an audience that already wants the product. A small agency should copy the discipline (one idea per screen, a tiny type system, one hero object, matched backgrounds, adaptive motion with fallbacks) and skip the scale.

### Cited Findings
- The 2019 AirPods Pro page was called a "web perf fail" at 65.4 MB on desktop. The same author conceded it behaves like an "interactive application" and called it "well crafted." He asked for a data-cost warning. — [Holger Bartel, 2019](https://foobartel.com/articles/airpods-pro-page-performance)
- CSS-Tricks notes that a 148-frame sequence makes a heavy page, roughly 55.8 MB across several instances, and recommends fallbacks or opt-in controls. — [CSS-Tricks, 2020](https://css-tricks.com/lets-make-one-of-those-fancy-scrolling-animations-used-on-apple-product-pages/)
- The long-scroll format is argued to fail for companies without Apple's resources, and imitators hide specs and alienate technical readers. — [webtrends.pages.dev](https://webtrends.pages.dev/posts/apple-product-page-design-analysis) (opinion)
- Apple.com homepage in 2026: Lighthouse mobile 57, unused JS/CSS, vague "Learn more" links, small tap targets. — [Harvv, Oct 2026](https://harvv.com/research/apple-com) (vendor report)
- Repetition in the commerce tail: the "Why Apple is the best place to shop iPhone." block appears twice in the iPhone 18 Pro markup (two variants, likely toggled for upgrader vs Android-switcher audiences), and the page closes with five or more commerce and values sections. Observed in source — [apple.com/iphone-18-pro](https://www.apple.com/iphone-18-pro/)

### Inferences
What Twasm can realistically replicate, roughly cheapest to most expensive:
1. **Type discipline (free).** One Arabic/Latin pair, about six styles total, one headline weight, Arabic tracking 0, line-height around 1.3.
2. **One idea per screen (free).** Each section gets one claim and one visual, with an eyebrow plus a two-beat headline.
3. **Matched-field object photography (low cost).** Photograph or render a carved stone mark under one raking light on a background color you also use in CSS.
4. **Tonal section rhythm (free).** Basalt, then a slightly lighter tone, then limestone for the closing, instead of black/white flips.
5. **Short scroll-triggered videos with start and end stills, plus a pause button (moderate).** Use 2–4 clips, under 2 MB each on desktop and under 600 KB on mobile.
6. **One pinned or scrubbed hero moment (moderate to high).** Desktop only, with a static fallback.
7. **Skip:** 20-plus chapters, product viewers, upgrade calculators, and any decoration that competes with the work. For an agency, the portfolio is the "product."

Avoid copying the look: no SF fonts (licensing), no Apple blue `#0071e3`, no `#f5f5f7`/`#1d1d1f` gray pairing, no "Get the highlights" or "Take a closer look" phrasing, no glossy floating devices. Twasm's palette, texture (stone grain), and Arabic-first voice should be the signature. Only the underlying principles should carry over.

### Gaps
- No 2025–2026 published critique specifically of the current iPhone 18 Pro or Vision Pro pages' weight or length was found.
- No direct statements from Apple's web marketing team about design rationale were found, so all "why" explanations are inference.
