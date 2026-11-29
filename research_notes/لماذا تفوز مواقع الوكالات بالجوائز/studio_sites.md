# Award-winning studio sites (2022–2026): how each site works as one connected system

Scope note: This research used about 20 tool calls. Codrops (tympanus.net) returned HTTP 403 to every fetch, so its articles appear only as search snippets. I did not open the live sites in a browser, so there are no first-hand screen observations. Everything below comes from Awwwards pages, studio-written Awwwards case studies, and search snippets. Studio-written case studies are self-reported. Coverage is uneven: Igloo Inc, Unseen Studio, Immersive Garden, Locomotive, Exo Ape and Lusion are documented well. Bruno Simon, Active Theory, Obys, Darkroom, Basement and Dogstudio are documented only partly. 14islands, Cuberto, Resn, Aristide Benoist and Utsubo were not researched (see Gaps).

## First impression: loader, intro, hero and the first 5 seconds

### Takeaway
The best-documented winners don't treat the intro as a progress bar. They treat it as the first scene of the same world, rendered live, so it flows straight into the site. Igloo Inc's intro is generated in code and leads into the scroll. Unseen's home is a full 3D "room" with sound.

### Cited Findings
- **Igloo Inc (abeto + Bureaux, 2024):** The team worried that an outdoor igloo opening would clash with the brand's future-forward tone. Their fix was a real-time, tech-styled intro animation made from code and custom shaders that "flows into the rest of the site" — [Awwwards: Igloo Inc Case Study](https://awwwards.com/igloo-inc-case-study.html)
- Igloo Inc: the intro is rendered in-engine, not pre-rendered as video. This keeps file size down while showing at high resolution on every device — [Awwwards: Igloo Inc Case Study](https://awwwards.com/igloo-inc-case-study.html)
- Igloo Inc is a short experience with three sections. The team named "keeping users engaged over a short, three-section scroll" as a challenge — [Awwwards: Igloo Inc Case Study](https://awwwards.com/igloo-inc-case-study.html)
- **Unseen Studio (2023):** The home scene uses baked lighting, instanced grass moved by noise "wind", a planar reflection with a fluid simulation that reacts to the mouse, falling cherry-blossom particles, and a final pass of chromatic aberration and vignette. The palette is calming pink and mixes dreamy and realistic elements — [Awwwards: Unseen Studio SOTM Feb 2023](https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html)
- Unseen: ambient audio, with a main track written for the site, is part of the first impression — [Awwwards: Unseen SOTM](https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html)
- **Exo Ape (2022):** the signature first-view element is large header photography in a magazine-style layout, set in Lausanne sans serif. The studio says every site needs "a memorable standout element" — [Awwwards: Exo Ape SOTM May 2022](https://awwwards.com/exo-ape-wins-site-of-the-month-may-2022.html)
- **Locomotive (2023):** the team deliberately avoided "excessive animation and gadgets" in favour of subtle motion. A pixel lazy-loader is part of the loading language — [Awwwards: Reinventing Locomotive](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html)
- **Immersive Garden (2025):** the design is described as "minimalistic yet atmospheric", with a bas-relief 3D motif built on natural forms and textures. The case study doesn't describe the loader or hero — [Awwwards: Immersive Garden new website](https://www.awwwards.com/case-study-immersive-gardens-new-website.html)
- **Active Theory:** an Awwwards inspiration entry is titled "Active Theory interactive intro page", which shows the intro itself is interactive. V4 (2018) opened on a real-time WebGL alley with work playing on translucent screens. V5 was a tour of real-time environments from Venice Beach to Amsterdam's canals — [Search summary of Awwwards Active Theory v4/v5 pages](https://www.awwwards.com/sites/active-theory-v5)
- **Basement Studio:** Awwwards has an inspiration entry for its loading animation — [Awwwards: loading animation basement studio](https://www.awwwards.com/inspiration/loading-animation-basement-studio)

### Inferences
- The pattern across them: the intro belongs to the world rather than sitting in front of it. It runs in real time in the same engine, it is short, and it hands off to the scroll without a hard cut. Exo Ape and Locomotive show a non-WebGL route to the same result: one bold element (big photography, or a typeface) plus restrained motion.

### Gaps
- No first-hand "first 5 seconds" timing for Lusion, Obys, Dogstudio, Darkroom, Basement, Bruno Simon 2025 or Active Theory V6. I didn't open the sites in a browser. Codrops was blocked.

## Signature idea and its metaphor, and how it repeats across nav, menu, cursor, hovers, transitions, case studies, about, contact, 404, footer and mobile

### Takeaway
The best winners pick one physical metaphor and reuse it as the navigation system itself. Igloo Inc uses ice: each project is an ice block, transitions use frost, links are particles. Unseen is a house of rooms: page changes are camera walks, contact is an archway, projects is a dive underwater. Immersive Garden uses bas-relief: the menu is 3D Roman numerals. Locomotive uses rail-car glyphs and a custom typeface: transitions are letter shuffles.

### Cited Findings
**Igloo Inc: ice and technology (Site of the Year 2024)**
- Projects: each portfolio project is "a unique ice block", generated procedurally by simulating ice crystal growth inside a base shape (cube, cylinder). This stops project items looking repetitive — [Awwwards: Igloo case study](https://awwwards.com/igloo-inc-case-study.html)
- Links and footer area: the links section is an interactive particle simulation that forms a different shape for each selected external link. Particles change colour with speed and glow as they morph — [Awwwards: Igloo case study](https://awwwards.com/igloo-inc-case-study.html)
- Transitions: scene transitions combine chromatic aberration, "tech displacement" and a frost effect — [Awwwards: Igloo case study](https://awwwards.com/igloo-inc-case-study.html)
- UI: glitch effects run as WebGL shaders, not HTML/CSS masking. Text scrambles shift letters by offsetting an SDF texture, which avoids style recalculation — [Awwwards: Igloo case study](https://awwwards.com/igloo-inc-case-study.html)
- Sound: music and SFX are synced to the particle movement to make the link interaction "playful and satisfying" — [Awwwards: Igloo case study](https://awwwards.com/igloo-inc-case-study.html)
- Jury framing (snippet): "an immersive 3d experience with an easy to navigate, scroll interaction" — [Awwwards Annual 2024 search snippet](https://www.awwwards.com/annual-awards-2024/site-of-the-year)

**Unseen Studio: a dream home of rooms (SOTD Feb 6 2023, SOTM Feb 2023)**
- Navigation: moving between pages "feels like walking through a physical space". Camera moves follow a custom curve modelled in Blender — [Awwwards: Unseen SOTM](https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html)
- Contact: an archway leads to the contact page — [Awwwards: Unseen SOTM](https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html)
- Projects: getting there involves a "diving underwater" effect. Project content sits outside the fog and camera frustum until needed and scrolls along the Z-axis in a seamless loop — [Awwwards: Unseen SOTM](https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html)
- "Unseen World" page: an infinite draggable grid with pixelated 90s cursors recreated in 3D and a wireframe interactive globe — [Awwwards: Unseen SOTM](https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html)
- Studio intent: a "home rather than a portfolio", somewhere people want to come back to. The studio called the rebrand from GC "an evolution" — [Awwwards: Unseen SOTM](https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html)

**Immersive Garden: bas-relief and atmosphere (SOTD Jan 7 2025, SOTM Jan 2025; studio won Studio of the Year 2024)**
- Menu: Roman numerals rendered in 3D, one per menu section, act as visual anchors, with "one-click" navigation — [Awwwards: Immersive Garden case study](https://www.awwwards.com/case-study-immersive-gardens-new-website.html)
- Hidden "Backstage" section: technical breakdowns, design rationale, challenges and solutions, easter eggs and microinteractions. This is the site's way of showing craft in place of a standard about page — [Awwwards: Immersive Garden case study](https://www.awwwards.com/case-study-immersive-gardens-new-website.html)
- Case studies: detailed and arranged for clarity while staying immersive. The team spent "more time spent removing unnecessary elements than adding new ones" — [Awwwards: Immersive Garden case study](https://www.awwwards.com/case-study-immersive-gardens-new-website.html)
- Awards dates: [Awwwards: Immersive Garden website](https://www.awwwards.com/sites/immersive-garden-website); Studio of the Year 2024: [Awwwards Annual 2024 Studio of the Year](https://www.awwwards.com/annual-awards-2024/studio-of-the-year)

**Locomotive: rail-car glyphs and a custom typeface (SOTM March 2023)**
- Identity: the train logo was dropped for a glyph system based on printed symbols on European and Canadian rail cars. The custom typeface is PP Locomotive New (a variant of PP Editorial New, made with Pangram Pangram), and its glyphs hide inside jokes and agency data — [Awwwards: Reinventing Locomotive](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html)
- Transitions: a "letter shuffle" effect plus a pixel lazy-loader, with seamless page transitions between case studies — [same](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html)
- Case studies are deliberately light: a short description, two images and a URL, with minimal filtering. Visitors are pushed to the live product — [same](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html)
- Team page: staff were phone-scanned (Polycam) into 3D models that dance (Mixamo). The team embraced the glitchy "early GTA-style" look. More than 3,000 people played with them, averaging over a minute — [same](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html)
- Contact: "L.I.S.A." (Locomotive's Interactive Super Assistant) replaces a contact form. It parodies AI culture and isn't real AI: it's custom copy plus Google Cloud text-to-speech — [same](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html)
- The whole system uses two typefaces and four styles. The site got more than 30,000 visits in under 40 days — [same](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html)
- Locomotive had five consecutive Awwwards Agency of the Year jury votes and more than 100 awards since 2018 — [same](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html); Agency of the Year 2020 — [Awwwards Annual 2020](https://www.awwwards.com/annual-awards-2020/agency-of-the-year)

**Exo Ape: space, orbit and gravity (SOTM May 2022)**
- Brand values (curiosity, exploration, creativity) appear as abstract space shapes with orbiting motion, gravity and radiating glows — [Awwwards: Exo Ape SOTM](https://awwwards.com/exo-ape-wins-site-of-the-month-may-2022.html)
- Story/about page: scroll-driven chapters explain the name, using video and scrollable image sequences in Canvas (CGI by Holographik) — [same](https://awwwards.com/exo-ape-wins-site-of-the-month-may-2022.html)
- Transitions: route-based (Nuxt), so the site feels like a native app. The work page has an overview mode whose transition gives "a sense of direction while adding a subtle moment of delight". Case studies get their own assets, animations and transitions — [same](https://awwwards.com/exo-ape-wins-site-of-the-month-may-2022.html)
- Exo Ape's Ottografie 2025 won a Webby for Best Navigation/Structure (2026) — [Webby 2026 Ottografie](https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-navigationstructure/363523/ottografie)

**Bruno Simon: the portfolio as a drivable game (2019 original; 2025 rebuild)**
- For 2025 Simon "decided to keep the same core concept, but make it ten times better" five years after the original. The source is public (brunosimon/folio-2025, MIT) — [GeekNews summary](https://news.hada.io/topic?id=24963); [Codrops snippet: "How I Ended up Turning my Portfolio into a Game"](https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/)
- Original case study (2019): [Bruno Simon on Medium](https://medium.com/@bruno_simon/bruno-simon-portfolio-case-study-960402cc259b); [Awwwards: Bruno's portfolio case study](https://www.awwwards.com/brunos-portfolio-case-study.html)

**Active Theory: the portfolio as a showcase for its own engine**
- Every site, game and installation is built on Hydra, the in-house WebGL framework. V6 (SOTD Feb 6 2024, score 7.95) added "new rendering techniques, AI chat and multiplayer" — [Awwwards: Active Theory v6](https://www.awwwards.com/sites/active-theory-v6)

**Darkroom Engineering (ex Studio Freight): the product is the smoothness**
- Darkroom made Lenis, the open-source smooth scroll library. The Lenis site ("Smooth scroll as it should be") was scored for Awwwards SOTD at 7.37 — [Awwwards: lenis 2](https://www.awwwards.com/sites/lenis-2); [Lenis README](https://cdn.jsdelivr.net/npm/lenis@1.3.8/README.md)
- Immersive Garden lists Lenis in its own 2025 stack, which shows how widely the tool has spread — [Awwwards: Immersive Garden case study](https://www.awwwards.com/case-study-immersive-gardens-new-website.html)

### Inferences
- The repeatable recipe: (1) pick one material or space metaphor (ice, a house, bas-relief, rail glyphs, orbit); (2) make each project an instance of it (an ice block, a room, a numeral); (3) make the page transition a physical event in that world (frost, a camera walk, a dive, a letter shuffle); (4) make the "boring" pages (contact, team, links) the most playful places (archway, dancing scans, L.I.S.A., particle links). Cursor and 404 treatment are seldom documented. Unseen's 3D 90s cursors are the only cursor detail found.
- Locomotive and Exo Ape show the metaphor can live in type and motion rather than WebGL.

### Gaps
- 404 pages, footers, cursor states and mobile versions are almost entirely undocumented in the sources reached. They need hands-on browsing.
- Lusion v3's signature interaction, Obys, Dogstudio, Basement's own site, Darkroom's homepage and Bruno Simon 2025's in-world project and contact representations are not described here, because Codrops returned 403 and I didn't browse the sites.

## Techniques, stack and how performance stayed acceptable

### Takeaway
The stacks are Three.js (or an in-house engine) on a light framework (Svelte, Nuxt, Vue, a custom setup), with GSAP and often Lenis. The performance wins come from asset pipelines (KTX2, DRACO, gltf-transform, custom geometry and VDB exporters, baked lighting, instancing) and from moving UI effects into shaders. Framework choice matters less than these.

### Cited Findings
- **Igloo Inc stack:** Houdini, Blender, Figma, Three.js, three-mesh-bvh, Svelte, GSAP, Vite, vanilla JS, DaVinci Resolve (sound) — [Awwwards: Igloo case study](https://awwwards.com/igloo-inc-case-study.html)
- Igloo performance: a custom VDB volume exporter produces files "smaller than typical website images". Custom geometry exporters were built, along with strategies for loading textures and compiling shaders both up front and in the background. Development happened in the browser so low-end performance could be measured continuously. The UI was built in WebGL to avoid the cost of CSS clipping and masking — [same](https://awwwards.com/igloo-inc-case-study.html)
- Igloo quotes: "Iterating directly in the browser makes it easier to explore options and prototype effects, often leading to better results." "Implementing UI in WebGL can unlock a range of high-performance effects." — [same](https://awwwards.com/igloo-inc-case-study.html)
- **Unseen stack:** an in-house frontend framework on customised WordPress, Three.js, troika-three-text, KTX2 textures, DRACO glTF, and Blender camera paths. Every main page is its own Three.js scene. During a transition both scenes render to render targets and a fragment-shader "transition pass" blends them while the cameras stay in sync — [Awwwards: Unseen SOTM](https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html)
- **Immersive Garden stack:** three.js, Blender, Houdini, ZBrush, Vue, Nuxt, GSAP, Lenis, Strapi, Node.js and Vercel. Performance came from server-side KTX compression, channel-packed textures and an automated gltf-transform export pipeline with Blender scripts, aiming to minimise GPU load and memory use — [Awwwards: Immersive Garden case study](https://www.awwwards.com/case-study-immersive-gardens-new-website.html)
- **Exo Ape stack:** Nuxt, Storyblok headless CMS, nuxt/image, Vercel static builds triggered by webhook, CSS keyframes, and GSAP based on After Effects motion studies. Performance came from next-gen image formats and a CDN — [Awwwards: Exo Ape SOTM](https://awwwards.com/exo-ape-wins-site-of-the-month-may-2022.html)
- **Locomotive stack (2023 case study):** Polycam, Blender, Mixamo, THREE.js and Google Cloud TTS. The article doesn't mention Locomotive Scroll, Taxi or Charcoal for this version. An older Awwwards case study says a previous studio site ran on their in-house CMS, Charcoal — [Reinventing Locomotive](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html); [Locomotive SOTM case study (older)](https://awwwards.com/locomotive-by-locomotive-wins-site-of-the-month-june-a-case-study.html)
- **Bruno Simon 2025 stack (secondary summary):** Three.js with WebGL/WebGPU through TSL, Rapier physics and Howler.js audio — [GeekNews](https://news.hada.io/topic?id=24963). Utsubo's blog covers the 2026 Three.js WebGPU context (a vendor source) — [Utsubo: Three.js 2026](https://www.utsubo.com/blog/threejs-2026-what-changed)
- **Active Theory:** Hydra, an in-house JS framework. Its Mira app was described as adapting to every platform from one codebase (Developer score 8.33) — [Awwwards: Mira](https://www.awwwards.com/sites/mira)
- Codrops snippet: Forged.build is a studio site built on WebGPU (Oct 2025) — [Codrops Oct 2025 archive](https://tympanus.net/codrops/2025/10/)

### Inferences
- The shared performance playbook: bake the lighting, instance anything repeated, compress textures (KTX2) and meshes (DRACO, gltf-transform), compile shaders in the background, use procedural generation instead of many assets, and render UI effects in shaders. Exo Ape shows the same rigour on an image-heavy, non-WebGL site, through CDN, image service and static build.

### Gaps
- No Lighthouse or Core Web Vitals numbers were found for any studio site. The case studies give no metrics.

## Awards: year and type, plus what jury, reviewers and studios said

### Takeaway
2023 SOTY was Lusion v3 (also Developer SOTY). 2024 SOTY was Igloo Inc by abeto with Bureaux (also Developer SOTY). Immersive Garden was Studio of the Year 2024. Awwwards site pages carry numeric scores but no written jury comments, so the "why" comes mostly from studio case studies.

### Cited Findings
- **Lusion v3:** SOTD Oct 2 2023, score 8.25 (Design 8.26, Usability 7.95, Creativity 8.65, Content 8.26). Developer Award 8.41, with Animations/Transitions 10.00, WPO 9.00, Responsive 8.40, Accessibility 7.40, Semantics/SEO 7.60. Its description reads "Our 3rd version of our portfolio featuring some of our latest work, experiments and thought process." — [Awwwards: Lusion v3](https://awwwards.com/sites/lusion-v3)
- Lusion v3 won Site of the Year 2023 and Developer Site of the Year 2023 — [Awwwards Annual 2023 SOTY](https://awwwards.com/annual-awards-2023/site-of-the-year); [Developer SOTY 2023](https://www.awwwards.com/annual-awards-2023/developer-site-of-the-year). Lusion Labs was SOTD on June 1 2023 (score 7.58) — [Awwwards: Lusion Labs](https://www.awwwards.com/sites/lusion-labs). Lusion's own about page lists 58 Awwwards honours, including 10 SOTD and one SOTY (per search snippet) — [lusion.co/about](https://lusion.co/about). It also won a 2024 Webby in Professional Services/Self-Promotion — [Webby 2024 Lusion](https://winners.webbyawards.com/2024/websites-and-mobile-sites/general-desktop-mobile-sites/professional-services-self-promotion/281405/lusion)
- **Igloo Inc:** Site of the Year 2024 and Developer Site of the Year 2024, with abeto credited as studio — [Awwwards Developer SOTY 2024](https://awwwards.com/annual-awards-2024/developer-site-of-the-year). The Webby 2026 entry lists Bureaux as entrant, with Abeto credited (Best Visual Design – Aesthetic) — [Webby 2026 Igloo Inc](https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-visual-design-aesthetic/361001/igloo-inc). Agency credit varies by source.
- **Immersive Garden:** website SOTD Jan 7 2025 and SOTM Jan 2025. The studio won Studio of the Year 2024 and 2020 — [Awwwards: IG website](https://www.awwwards.com/sites/immersive-garden-website); [Studio of the Year 2024](https://www.awwwards.com/annual-awards-2024/studio-of-the-year)
- **Unseen Studio:** SOTD Feb 6 2023 and SOTM Feb 2023 — [Awwwards: Unseen SOTM](https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html); [Awwwards: unseen-studio](https://awwwards.com/sites/unseen-studio)
- **Locomotive:** SOTM March 2023 for the studio site (the profile also shows a June 2019 SOTM for an earlier version) — [Reinventing Locomotive](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html); [Awwwards: Locomotive profile](https://www.awwwards.com/locomotive/)
- **Exo Ape:** SOTM May 2022 — [Awwwards](https://awwwards.com/exo-ape-wins-site-of-the-month-may-2022.html)
- **Active Theory V6:** SOTD Feb 6 2024, score 7.95 — [Awwwards: v6](https://www.awwwards.com/sites/active-theory-v6)
- **Obys:** SOTD Jan 9 2020 (outside the 2022–2026 window), score 7.69, Dev 7.45. Tags: Minimal, Typography, Interaction Design. No written jury comments — [Awwwards: Obys](https://www.awwwards.com/sites/obys)
- **Basement Studio:** its own services page lists client-project SOTDs in 2024 (KidSuper Jan 9, Daylight Jun 18, Next.js Conf Sep 16). These are client work, not its own site — [basement.studio/services](https://basement.studio/services)
- Awwwards site pages show only numeric scores and no written jury comments (seen on the Lusion v3 and Obys pages) — [Lusion v3](https://awwwards.com/sites/lusion-v3); [Obys](https://www.awwwards.com/sites/obys)

### Inferences
- Lusion v3 scored a perfect 10 for Animations/Transitions but only 7.40 for Accessibility. Juries reward motion craft heavily, and accessibility is the weak spot even on the year's top site.

### Gaps
- Dogstudio (dogstudio.co), 14islands, Cuberto, Resn, Aristide Benoist, Utsubo, Darkroom's homepage and Basement's own site: award dates for their own sites were not verified in this session.
- The written jury rationale for the 2023 and 2024 SOTY winners wasn't retrievable (the annual page returned 404 on fetch). The only text is one snippet for Igloo.

## Criticisms (performance, accessibility, gimmickry) and how the best avoided them

### Takeaway
The available sources contain little explicit criticism. The scores themselves show the weak spot: accessibility and semantics lag far behind animation scores. The studios' own answers are restraint (Locomotive, Immersive Garden), real-time and procedural assets instead of heavy video (Igloo), and testing on low-end devices.

### Cited Findings
- Accessibility 7.40 and Semantics/SEO 7.60, against Animations 10.00, on 2023's Site of the Year — [Awwwards: Lusion v3](https://awwwards.com/sites/lusion-v3)
- Obys: Accessibility 7.33, Markup 7.33 — [Awwwards: Obys](https://www.awwwards.com/sites/obys)
- Locomotive explicitly rejected "excessive animation and gadgets" and kept case studies to two images plus a link — [Reinventing Locomotive](https://AWWWARDS.com/case-study-reinventing-locomotive-r.html)
- Immersive Garden named "Minimalism vs. Complexity" as its main challenge and spent more time removing than adding — [Awwwards: IG case study](https://www.awwwards.com/case-study-immersive-gardens-new-website.html)
- Igloo tuned for "smooth playback on low-end devices". The team also warned that procedural approaches "need to be chosen carefully, since setting them up can take a significant amount of time" — [Awwwards: Igloo case study](https://awwwards.com/igloo-inc-case-study.html)
- Exo Ape argues animation should "reduce cognitive load", not just decorate (self-reported) — [Awwwards: Exo Ape SOTM](https://awwwards.com/exo-ape-wins-site-of-the-month-may-2022.html)

### Inferences
- The ones that avoid gimmickry tie each effect to a navigational job. Frost marks a scene change. A camera walk marks a page change. A letter shuffle marks a route change. Ice blocks keep projects distinct. In each case the effect carries information instead of decorating the page.

### Gaps
- No independent criticism (developer threads, accessibility audits, X/Twitter posts) was found within the call budget. No reduced-motion or no-WebGL fallback behaviour was documented for any site.
