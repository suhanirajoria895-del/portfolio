# Suhani Rajoria — portfolio site

Personal UX portfolio for Suhani Rajoria (final-year B.Des UX Design, MIT ADT University, minor in Graphic Design). Live on Vercel (`suhani-design.vercel.app`), repo `suhanirajoria895-del/portfolio`, branch `main`. Vercel deploys from `main`.

## Current goal

Applying for the **Demandbase UX Intern** role (agentic "pipeline AI" B2B platform, Hyderabad). The posting asks for proof of: design-to-code (Figma → React, GitHub, live demos), AI-native interaction patterns ("clear, human, and effective" AI), accessibility (WCAG), and design systems/components. CoSell is the hero project for this.

## Run / build

- `npm run dev` (Vite, port 5173). `.claude/launch.json` has a `portfolio` config.
- `npm run build` must pass before every commit.
- Multi-page Vite build (`vite.config.js`): `index.html` (home), `work/cosell/`, `work/paywise/` (+ `work/paywise/demo/`), `work/steadytrack/`, `work/spatial/` (Throughline).

## Structure

- `src/App.jsx` → `DeskHero` + `Sections` + `RoadFooter` (the homepage).
- `src/components/TwilightHero.jsx` + `src/twilight-hero.css` — landing hero: twilight sky (`public/hero/sky.webp`), frosted nav pill bar, a deckled paper card (`paper.webp` via `border-image`, so the edges stay crisp at any size) with Suhani's own copy ("Curiosity, with a purpose." + her two-sentence intro), tool logos (Simple Icons; Adobe Ps/Ai drawn as tiles because Simple Icons has no Adobe marks), Suhani's photo (`suhani.webp`) with washi tape and a "Hi, I'm Suhani" note in Patrick Hand (print, not cursive), and twinkling sparkles. All assets were made by Suhani. The card sits in an open airmail envelope (`envelope-flap.webp` behind it, `envelope.webp` pocket in front, sized off `--env` in `.th-stage`) and opens on load (3s, skipped for reduced motion or a URL hash): the sealed envelope arrives mid-screen, `seal.webp` glows, the flap lifts, the card rises out and the envelope sinks to rest; the envelope's lower part runs off the bottom of the hero. `DeskHero.jsx` (desk photo hero) and `GridHero.jsx` are unused.
- `src/components/RoadFooter.jsx` + `src/road-footer.css` — footer (`id="contact"`): twilight indigo panel ("Let's talk about what comes next.", email / LinkedIn / Behance with coloured ↗ rings) over a playable parallax drive through Hyderabad (assets in `public/footer/`). F1 start-light gantry starts the drive (or click the road); steering-wheel cursor; mouse up/down, ↑/↓ or taps switch lanes; cones only; a speech bubble with a random line from `OOPS` pops on a crash (Hyderabadi slang, F1 radio, designer jokes — no "laws"/heuristics, no lines implying a passenger). Base bar: © line + "Driver: me. Pit crew: AI. Pit stops: too many to count." Image prompts for the assets are in `design-assets/footer-game-prompts.md`.
- `src/components/Sections.jsx` + `src/sections.css` — homepage sections (the "What I do" panel was removed): Case studies (stacking cards: an edited short film on top, then the eyebrow (number · category), name, question, tags, Tools / Year and the pill below; films loop continuously and muted with no play/pause button (Suhani asked for that), pausing only off screen and never autoplaying for reduced motion; a "Live prototype ↗" link sits next to the pill, not on the film), Experience (Wysbrx, ABDA only — no education card), Skillset (periodic table of skills; "Dh Dev handoff", no "vibe coding"), About (bento: photo `public/assets/about-suhani.webp`, story, Currently, Off-screen), (old Contact section removed; the footer is the contact block).
- `src/portfolio/content.js` — site text/data (work list with `cover` keys, experience, contact, skills). `src/portfolio/Site.jsx`, `NameHero.jsx`, `Collage.jsx` etc. are old unused versions.
- `src/components/covers/` — project cover art used in the hero carousel and homepage cards:
  - `CosellCover.jsx` — HTML/CSS editorial cover (laptop with real `approval.webp`, phone with real `m-morning.webp`), scales via container units.
  - `PaywiseCover.jsx` — photo (`public/work/paywise/cover-photo.webp`) with the live Paywise pause screen mapped onto the phone via `matrix3d` (`stage.js` → `quadMatrix`, `useStageFit`), thumb redrawn on top.
  - `SteadyTrackCover.jsx` — sage editorial cover using the glove flat-lay render (`public/work/steadytrack/renders/flatlay.jpg`) with the live `SessionScreen` mapped onto the phone.
- `tools/card-videos/` — the stages and frame-exact recorder for the card films (`public/work/<project>/card.mp4` + `card-poster.webp`). See its README; re-record after UI changes. Not part of the site build. Paywise and SteadyTrack use big kinetic headlines and zooms; CoSell uses the same style with its own lines ("Every marketplace. One calm inbox."), a zoom into the money-at-risk card, a clicked approval and the web + mobile apps. No seller names in any film: the CoSell stage rewrites the prototype's greeting to "Good morning!" and the shop to "Your shop" inside the film (`anonymise()` in `tools/card-videos/cosell.jsx`). Suhani tried a different-style CoSell film and preferred this one.
- Case studies: `src/work/cosell/`, `src/work/paywise/`, `src/work/steadytrack/` (each has its own CSS; CoSell also `Story.jsx`, `Chapters.jsx`, `story.css`, `DesignSystem.jsx`).

## Project 4: Throughline (spatial experience design platform)

Working name **Throughline** (name not final; one constant `NAME` in the case study, `PRODUCT_NAME` in the prototype). On the resume it is "Spatial Experience Design Platform". Concept: a collaborative B2B SaaS where a team (experience, spatial, content, technical designers, producer, operator) designs a physical space (flagship store, exhibition, pop-up) and the visitor's journey through it on one shared model, simulates the visit, and measures the real visit after opening. Core interaction "Walk the visit": a playhead runs one visitor (or a crowd per hour) through the model; clashes between layers (film longer than the stay, sound bleed, blocked accessible route, queue on the path, glare, late device) appear at that second and route to one owner. AI is a design partner: predictions as ranges with confidence, "Why this?", never moves the team's work. Brief: `docs/scene-brief.md`. Interview kit: `docs/spatial-interview-kit.md`. Big tech is the target (Microsoft, Amazon, Oracle, Salesforce, IBM).

- **Prototype repo:** `C:\Users\suhan\OneDrive\Desktop\spatial` (React + TS + Vite, own git, not on GitHub yet). Glass HUD over a generated 3D render of the store (`public/model.webp`, overlay in its pixel coordinates in `src/data.ts`), timeline dock, live teammate cursors and comment pins, Inter Tight. Deep links `?t=225&flag=film-long&crowd=1&sound=0`. Dev: `spatial` config in `.claude/launch.json` (port 5190). Build for the site: `MSYS_NO_PATHCONV=1 npx vite build --base=/work/spatial/demo/ --outDir dist-portfolio --emptyOutDir`, then copy into `public/work/spatial/demo/`. Re-capture `screen-visit|crowd|route.webp` with headless Edge at 1440×900 ×2 from `localhost:5190`.
- **Case study:** `work/spatial/index.html` → `src/work/spatial/` (`CaseStudy.jsx`, `case.css`, `UX.jsx` cost-of-change curve / research signal track / floor-plan IA / metro-map user flows / x-ray of the main screen / edge cases, `Visuals.jsx` hotspots + bars + scroll hook, `SystemMap.jsx`, `World3D.jsx` three.js live model, lazy-loaded). `tour.css`, `Depth.jsx`, `Diagrams.jsx` are older passes, no longer imported. Cover is a poster (tag pills, tilted product screen over the dusk-valley render, title bottom-left, name/role bottom-right, no hero buttons). Five rooms (see Page structure below); each opens with a descriptive headline, then several beats. UX work runs through every section; never a section called "UX" or template headings. Sidebar is the floor plan of the rooms (approved); otherwise plain: no L-numbers, no level headers, no HUD rows, no scroll cues.
- **Style rules from Suhani for this page:** palette comes from the cover (showroom wall): light sage-to-misty-blue animated gradient background, frosted white glass cards, deep green-black ink, sage-teal and misty-blue accents; no navy/orange (too close to Paywise and SteadyTrack). Cover = generated showroom photo with HTML title on the wall and brand on the totem (`showroom.webp`). Research = layered case-file folders with recent sources (2023+), not old museum studies. One sans only, Instrument Sans (no serif, no italics, she reads them as cursive; no monospace/uppercase "HUD" text); high-contrast text (no faint grey); no gallery or exhibition objects (ticket, acrylic wall, vitrine were rejected; the product is for any physical space, not exhibitions); layouts must hold up at a narrow ~900 px window; plain human copy, no philosophical one-liners; new kinds of diagrams rather than standard personas, wireframes or tables.
- **Page structure (2026-12-02 restructure, after Suhani's senior-designer audit):** the page is laid out like the visit it designs. Five rooms: Entrance (one-line statement + the live 3D "lift the layers" model first), The problem (five-specialists photo, research case file, install-week hotspots, cost curve, tool landscape), The model (team + permission matrix, floor-plan IA), The walk (scroll-played visit, live prototype + crowd/accessible deck, issue anatomy, severity, metro flows, edge cases), Exit (planned vs real, 3 trade-offs, AI does/never, one "Next" line). Sidebar is a floor plan of the five rooms with a visitor dot (`.plan` in `flow.css`); a frosted playhead along the top runs "Visit 0:00 / 6:00" as you scroll (`.ph`). Cut for being repeated or template-like: Glance bento, collage, Five W's, goals, field notes, findings→decisions map, layer fan, system map, accessibility cards, 4 of 7 trade-offs, "What happens next". Those components still exist in `Blocks.jsx`/`SystemMap.jsx` but aren't imported. Page went from ~35,000px / 2,900 words to ~26,000px / 1,900 words.
- **Product screens:** Suhani is redesigning the prototype screens herself; don't re-capture or rebuild the demo until she says. The prototype source was moved to the green-black + mint palette and Instrument Sans (uncommitted in `../spatial`).
- **No AI-looking visuals (Suhani):** generated renders like the floating layer planes were rejected; use real photos (layer cards use `layer-*.webp` from Unsplash).
- **Photos of spaces must look real and varied (Suhani):** use real Unsplash photos (`real-*.webp`, `team.webp`), not generated images in the case-study palette. ChatGPT only for concept renders and 3D objects (`glass-layers.webp`).
- **Visuals:** all generated in ChatGPT via the browser pane (realistic, cinematic dusk-valley pavilion, store renders, exploded layers, aperture, dawn lake) and saved in `public/work/spatial/`; three Unsplash context photos credited (`ctx-*.webp`). Suhani rejected flat/cartoon visuals, "AI-looking" layouts, Space Grotesk/Archivo/Inter Tight for the case study, and curvy decorative lines.
- **Research honesty:** no invented interviews or quotes (Suhani asked; declined). Research = cited desk research (Sandifer 1997 dwell time, British Museum evaluation, Service Graphics on late changes, K-array/Wellcome on sound bleed, Smithsonian/NPS exhibit development phases) + empathy map and journey map labelled "working assumption". Add a "What I heard" section only from real interview notes.
- **Status (2026-12-02):** committed and pushed to `main` (live at `/work/spatial/`), not linked from the homepage yet. Name still "Throughline" (not final). Live code: `CaseStudy.jsx`, `Blocks.jsx`, `Space3D.jsx` (screen tour, visit walk on the store model, screen deck, cursor tilt), `UX.jsx`, `CaseFile.jsx`, `FlowPath.jsx`, `SystemMap.jsx`, `World3D.jsx`, `Visuals.jsx`, styles `case.css` + `flow.css`. `Depth.jsx`, `Diagrams.jsx`, `tour.css` and the unused generated images in `public/work/spatial/` stay local and uncommitted. Still generated (consider swapping for real photos): `showroom.webp` (cover), `before-apart.webp`, `before-install.webp`, `planned-vs-real.webp`, `model.webp`. Next: Suhani redesigns the prototype screens, then re-capture `screen-*.webp` / `frame-*.webp` and rebuild the demo; link the project from the homepage.

## CoSell prototype (separate repo)

- Source: `C:\Users\suhan\OneDrive\Desktop\cosell` (React 19 + TypeScript + Vite + Tailwind), public at https://github.com/suhanirajoria895-del/cosell-prototype and linked from the case study. Indigo palette (`--c-primary: 79 70 229`), purple sidebar layout with frosted-glass cards, marketplaces named Marketplace A/B/C.
- After UI changes, re-capture screens with headless Edge at 2x: desktop to `public/work/cosell/*.webp`, phone screens (cropped out of the frame) to `public/work/cosell/ios/*.webp`.
- Its build is copied into `public/work/cosell/demo/`. Rebuild with hash routing and an absolute base, and disable Git Bash path mangling:
  ```
  cd ../cosell
  MSYS_NO_PATHCONV=1 VITE_HASH_ROUTER=1 npx vite build --base=/work/cosell/demo/ --outDir dist-portfolio --emptyOutDir
  ```
  then replace `public/work/cosell/demo/` with `dist-portfolio/`. Demo URL: `/work/cosell/demo/index.html#/login`. Before copying, delete unused images from `dist-portfolio/scene/` (keep only `hero-*.webp` and `co-flat.webp`).
- Capture with headless Edge from the dev server (`localhost:5180`) at `--window-size=1440,900 --force-device-scale-factor=2 --force-prefers-reduced-motion --virtual-time-budget=8000`. Without reduced motion the count-up numbers show 0. Phone screens: `/app?s=today|why|voice|recap|lock` at 1440x1000, crop the screen box `(687,95)-(1075,927)` × 2.
- Home adapts to three illustrative sellers (`src/data/businesses.ts`, `src/state/business.tsx`): Meera (handloom, Jaipur), Vikram (40s, brass decor, Moradabad; opens in Hindi with larger text) and Kabir (Gen Z streetwear drops, Bengaluru). The shop name in the top bar is the switcher; `?shop=handloom|decor|streetwear` opens one directly. Each seller has a natural product-photo banner (no people), stats, approvals, activity, Co's memory and "Next from Co". Layout, type and the indigo base never change.
- Phone screens use the same tokens as the web (light canvas with soft washes, navy text and buttons, indigo tab bar). No hardcoded hex colours; use `src/theme.css` tokens.
- Co is the product, not a character: Co's icon (`CoMark`) is the CoSell logo plus a state badge (pink dot = needs you, green tick = done). Suhani rejected every mascot (headphones orb, cute faces, 3D glass, tag character, sparkle). In storyboards Co appears only on her phone (screen glow, notification, buttons), never floating in the room.

## Each case study has its own visual world (Suhani: no two projects should look the same)

- CoSell: clean product-led SaaS, indigo and frosted glass (`src/work/cosell/V2.jsx`).
- Paywise: **a scam case file under review** (approved by Suhani). Manila paper page, typed labels in Courier Prime on `<samp>` (the site font rule skips `samp`), a folder cover with a paper-clipped photo and a PAUSED stamp, the before storyboard as a cork evidence board with pins and red string, the after storyboard as a filed report stamped RESOLVED, the framing as a case-summary form, the three scam levers as Exhibits A–C with redacted caller lines, the brand as an identity card with paint chips. `src/work/paywise/V2.jsx` + `v2.css`; v2.css also repaints the old navy/mint bands as paper.
- SteadyTrack: not decided yet. Proposed "the score" (sheet-music staves, tempo marks, the week as bars of music); Suhani hasn't approved it. Its current V2 blocks reuse the CoSell template and should be redone once a direction is chosen.
- Throughline (project 4, spatial): its own world, light sage-to-misty-blue gradient, frosted glass, Instrument Sans. See "Project 4: Throughline" above. There is no "Envoy".

## Case study visual reference (Paywise, SteadyTrack, the spatial project and any new project)

Follow the visual approach of batchmate Savni Borde's portfolio (`C:\Users\suhan\Downloads\Savni Borde - Portfolio '26.pdf`; page renders in the scratchpad `savni/`). CoSell has been redone this way; do the same for Paywise, SteadyTrack and the fourth project (the spatial experience project).

- Each project gets its own brand world: mark, palette, type and a poster-style cover.
- One idea per block, short headlines, image-led layouts, little text.
- Problem framing up front: a 4-panel storyboard of the user's day before the product, then a framing block (Who / What gets in the way / Why tools don't fix it / How might we / design goals marked as targets, not results). Mirror it with an "after" storyboard in the solution.
- Storyboards and people are semi-realistic comic illustrations (clean dark-brown linework, 2–3 tone cel shading, flat pastel backgrounds), generated in ChatGPT, with the same character kept across panels. Label personas and scenarios as illustrative.
- Process artefacts (journeys, blueprints, competitor tables) are styled in the project's own palette, not plain tables.
- Show phones and screens from the live prototype; add feature close-ups cropped from real captures.
- Borrow principles only: never copy Savni's layouts, stamp-frame storyboards, mascots, wordmarks, images or text.
- CoSell's new pieces live in `src/work/cosell/V2.jsx` + `v2.css` (assets in `public/work/cosell/v2/`); reuse that structure for the other projects.

## Style and wording rules (from Suhani)

- Homepage is a twilight theme matching the footer (asked for by Suhani): night-sky page (`#221c3d` → `#1b1633` with sunset glows and a star field), cream text `#fff4e8`, peach `#ffb46b` accents, coral `#ff6b5a` / pink `#ff8fb8` in gradients. Block tones: `is-dark` = sunset gradient (night text), `is-butter` = frosted glass, `is-pine` = dusk `#342a5e`, `is-ink` = deep night. The theme is the last block of `src/sections.css`; the hero adds a dusk wash and fades to night at the bottom. Project cards are the original stacking cards (Suhani wants them kept), now with the film on top and the facts below, max 1080px wide with a short 5:2 film panel (she found the video too tall) and the text below in two columns: eyebrow + name + question left; tags, Tools/Year and the pill right. Everything left-aligned; she dislikes right-aligned text there. The cover components are no longer used on the cards. Keep things minimal, not over-colourful.
- Hero nav is fixed, so it stays on screen down the whole homepage (one white bar once scrolled: name left, plain links right, the link for the section in view in rust). It is a frosted pill bar (cream glass on the sky): Home, Work, About, Play (a plain pill like the others, no icon or colour; scrolls to the footer and starts the race via a `rf:play` window event), Resume. No Contact link and no "Open to 2027 roles" pill.
- Suhani doesn't drink chai — don't mention it. She dislikes cursive/italic display type in the footer, cliché lines ("big dreams"), and copy that names UX laws or heuristics.
- CoSell: say **recommendation**, never "suggestion". Use **click(s)**, not tap(s), in CoSell, Paywise and SteadyTrack copy ("Finger taps" in SteadyTrack is an exercise name — leave it).
- All three projects are from 2026.
- Case study facts: no "Achievement" and no Timeline on any project; no Team row on CoSell and Paywise.
- SteadyTrack: never say "hardware" (use "wearable").
- Trade-off sections are titled "Trade-offs: design decisions and reasoning" (never "what I gave up").
- Never invent facts, metrics, quotes or test results. Use visible `[TODO: …]` placeholders.
- Don't name specific marketplaces in CoSell case-study copy (use "Marketplace A/B/C"); real competitor tools can be named with citations.
- Case study writing is factual and sharp, like a senior product designer: no emotional scenes, composite stories, philosophical lines or dramatic one-liners. Interactive sections are welcome.
- No "Figma to code" section on Paywise. Don't present code as the only way she prototypes.
- Plain, short sentences. Avoid "leverage", "seamless", "robust", "empower", etc.
- Don't reuse other people's illustrations or copy reference portfolios' text/visuals.
- Suhani's title across the site is **Product Designer** (page titles, About lead, Role rows). Resume: `public/resume.pdf`, Product Designer version.
- Push only when Suhani says so; she usually says "push it". Commit messages end with the Co-Authored-By line.

## Never commit

`public/assets/66.png`, `public/work/paywise-cover.png`, `public/work/steadytrack/Futuristic Fingerless Glove…png`, `.impeccable/config.json`, scratch files like `cover-test.html`, `public/__axe.min.js`. `design-assets/` is gitignored (it holds image/cover prompts).

## CoSell case study brief (in progress)

Brief file: `C:\Users\suhan\Downloads\CoSell_case_study_brief.md` (copy into `docs/`). Phase A (case study page) is **built but uncommitted**:

- Hero: outcome-led h1, tags, Timeline, Quick read / Full story toggle.
- Numbered citations `<Cite n />` → Sources section (`Story.jsx`, 8 sources), scope box.
- Research findings with "Design implication"; competitor table with Opportunity column; persona avatar (no stock photo), numbers labelled as estimates.
- Journey Today / With CoSell toggle; principles with "Seen in"; "When Co acts, asks, stops" diagram; Considered vs chosen cards.
- Price-card iteration (industry designer feedback) with Before/After and a live After card; Ask Co chapter; severity system (Info/Watch/Urgent/Critical); new sections 07 Accessibility, 08 Design to code, 10 Sources. Section index 01–10.
- Accessibility: axe-core (WCAG 2.2 AA) now 0 violations on the page (contrast tokens darkened: `--muted #5f5f69`, `--good #15704a`; scroll regions focusable). Run axe with all `[data-reveal]` set to `.in` first, or hidden elements get skipped.

**Phase B (not started):** redesign the CoSell product UI in `../cosell`: decisions-first home ("Needs your decision" ranked by money at risk, "Handled for you", KPI strip, agent status), redesigned price card with the severity system across stock/returns/ads, "Why this?" drawer, activity log, palette refresh; rebuild demo and refresh screenshots. Then apply the same structure to Paywise and SteadyTrack.

**Next planned extra project:** a small public "AI UX patterns" component kit (React + TS) built from CoSell's components, with a live demo and GitHub repo.

## Open TODOs (need Suhani's input)

- Confirm the industry-designer feedback wording, and the "40 observations" count.
- Accessibility audit of the prototype itself.
- Real LinkedIn URL in `content.js` (currently linkedin.com). `public/resume.pdf` is live (Suhani approved publishing it with her phone number); hero nav links to it.
- Run the Paywise wording test (`design-assets/paywise-test-script.md`), then add a "What I heard, what I changed" section from the real results only.
- Paywise persona illustrations for Sunita and Rohan (prompts in `design-assets/paywise-people-prompts.md`); the page and prototype use letter avatars until then.
- CoSell screenshots still show "Suggested by Co" and real marketplace names; need re-export.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
