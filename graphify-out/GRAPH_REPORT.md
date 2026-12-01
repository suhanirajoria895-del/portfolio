# Graph Report - Portfolio website  (2026-12-02)

## Corpus Check
- 78 files · ~104,263 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .css 31, (none) 2)

## Summary
- 1988 nodes · 6276 edges · 74 communities (69 shown, 5 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 865 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bd4b606f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- index-w8oO25wv.js
- hb
- paywise/CaseStudy.jsx
- u
- PRD: Homepage v2, same twilight vibe with more personality
- SteadyTrack Case Study
- Project Context (CLAUDE.md)
- dm
- Ye
- q
- hm
- package.json
- Site Content Data
- rb
- pt
- m
- CoSell Case Study Data
- GridHero.jsx
- steadytrack.jsx
- Xy
- jh
- Blocks.jsx
- uy
- screens.jsx
- o
- Old Homepage Components
- r
- h
- ny
- TwilightHero.jsx
- CoSell Brief Chapters
- Demo.jsx
- gl
- cx
- paywise/Extras.jsx
- World3D.jsx
- u
- bl
- vr
- r
- index-BAFp9rPa.js
- wl
- vy
- Header Cluster
- record.cjs
- mr
- ar
- Site.jsx
- lucide-react
- fl
- README.md
- RoadFooter.jsx
- SCENE — project brief
- SystemMap.jsx
- Mh
- Diagrams.jsx
- Dh
- xh
- react
- i1
- ph
- Throughline: interview kit
- uv
- cosell/Extras.jsx
- spatial/CaseStudy.jsx
- CaseStudy
- Space3D.jsx
- UX.jsx
- Visuals.jsx
- Collage.jsx
- cp

## God Nodes (most connected - your core abstractions)
1. `jh()` - 401 edges
2. `hb()` - 400 edges
3. `r()` - 68 edges
4. `o()` - 64 edges
5. `gm()` - 60 edges
6. `vr()` - 52 edges
7. `q()` - 50 edges
8. `react` - 47 edges
9. `hm()` - 41 edges
10. `ny()` - 40 edges

## Surprising Connections (you probably didn't know these)
- `PRD: Homepage v2, same twilight vibe with more personality` --references--> `RoadFooter()`  [INFERRED]
  docs/PRD-homepage-v2.md → src/components/RoadFooter.jsx
- `CoSell case study page (index.html)` --shares_data_with--> `Plus Jakarta Sans + Mukta fonts`  [INFERRED]
  work/cosell/index.html → public/work/cosell/demo/index.html
- `Paywise()` --calls--> `Device()`  [EXTRACTED]
  tools/card-videos/paywise.jsx → src/work/paywise/demo/screens.jsx
- `Paywise()` --calls--> `PwMark()`  [EXTRACTED]
  tools/card-videos/paywise.jsx → src/work/paywise/demo/screens.jsx
- `src/data/projects.js (project data)` --semantically_similar_to--> `src/portfolio/content.js site data`  [AMBIGUOUS] [semantically similar]
  README.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Multi-page Vite build entry pages** — claude_multi_page_vite_build, index_homepage, work_cosell_index_cosell_case_study_page, work_paywise_index_paywise_case_study_page, work_paywise_demo_index_paywise_prototype_page, work_steadytrack_index_steadytrack_case_study_page [EXTRACTED 1.00]
- **Evidence for Demandbase UX Intern application** — claude_demandbase_ux_intern_goal, claude_cosell_case_study, claude_axe_accessibility, claude_cosell_prototype, claude_ai_ux_patterns_kit [INFERRED 0.85]
- **Hero carousel project covers** — claude_gridhero, claude_cosellcover, claude_paywisecover, claude_steadytrackcover [INFERRED 0.85]

## Communities (74 total, 5 thin omitted)

### Community 0 - "index-w8oO25wv.js"
Cohesion: 0.02
Nodes (121): _0, _2, a0, a1, aa, Ad, ag, aj (+113 more)

### Community 1 - "hb"
Cohesion: 0.05
Nodes (84): hb(), Af(), ah(), ap(), ar(), Bu(), bv(), D() (+76 more)

### Community 2 - "paywise/CaseStudy.jsx"
Cohesion: 0.09
Nodes (47): Analysis(), ARTICLES, CALL, CALL_TIMES, CaseStudy(), Chips(), Countdown(), CountUp() (+39 more)

### Community 3 - "u"
Cohesion: 0.12
Nodes (64): _1(), _4(), a4, ac(), b4(), ba(), bj, c4() (+56 more)

### Community 4 - "PRD: Homepage v2, same twilight vibe with more personality"
Cohesion: 0.08
Nodes (23): 1. Goal, 2. References and what to take, 3. Assets (all generated for this project), 4.1 Hero: a card that types her roles, 4.2 Doodle strip, 4.3 Work (case studies), 4.4 Graphic design: "The pin board", 4.5 Experience (+15 more)

### Community 5 - "SteadyTrack Case Study"
Cohesion: 0.10
Nodes (45): AppScreens(), HomeScreen(), Nav(), NOTES, Phone(), ProgressScreen(), SessionScreen(), ShareScreen() (+37 more)

### Community 6 - "Project Context (CLAUDE.md)"
Cohesion: 0.05
Nodes (45): AI UX patterns component kit (planned), src/App.jsx homepage (GridHero + Sections), axe-core WCAG 2.2 AA audit (0 violations), Numbered citations (Cite) and Sources section, src/portfolio/content.js site data, CoSell case study (src/work/cosell), CoSell case study Phase A (built, uncommitted), CoSell product UI redesign Phase B (not started) (+37 more)

### Community 7 - "dm"
Cohesion: 0.11
Nodes (64): As(), $c(), cn(), co(), dm(), Do(), El(), Fe() (+56 more)

### Community 8 - "Ye"
Cohesion: 0.06
Nodes (65): a2(), Ab(), as(), b2(), c2(), dd(), e0(), e2() (+57 more)

### Community 9 - "q"
Cohesion: 0.10
Nodes (41): Be(), bN, cj, ej, f1, gN(), ic(), ig() (+33 more)

### Community 10 - "hm"
Cohesion: 0.10
Nodes (40): Ao(), br(), Bs(), bx(), cm(), cs(), cy(), De() (+32 more)

### Community 11 - "package.json"
Cohesion: 0.06
Nodes (42): dependencies, @fontsource/anton@^5.3.0, @fontsource/caveat@^5.3.0, @fontsource/cormorant-garamond@^5.3.0, @fontsource/dancing-script@^5.3.0, @fontsource/instrument-serif@^5.3.0, @fontsource/inter-tight@^5.3.0, @fontsource/jost@^5.3.0 (+34 more)

### Community 12 - "Site Content Data"
Cohesion: 0.21
Nodes (15): About(), CardFilm(), Count(), ELEMENTS, Experience(), GROUPS, Head(), reduced() (+7 more)

### Community 13 - "rb"
Cohesion: 0.10
Nodes (28): bd(), db(), fb(), Gp(), be(), rb(), ae(), Ga() (+20 more)

### Community 14 - "pt"
Cohesion: 0.16
Nodes (24): Ai(), am(), bm(), bo(), ch(), Gl(), ho(), ih() (+16 more)

### Community 15 - "m"
Cohesion: 0.15
Nodes (26): Ca(), cr(), Da(), Dc(), dr(), hr(), Hy(), il() (+18 more)

### Community 16 - "CoSell Case Study Data"
Cohesion: 0.05
Nodes (59): AFFINITY, Analysis(), BREAKS, CAPS, CaseStudy(), Chips(), CONTROLS, Define() (+51 more)

### Community 17 - "GridHero.jsx"
Cohesion: 0.12
Nodes (18): @phosphor-icons/react@^2.1.10, @phosphor-icons/react, CosellCover(), M, PaywiseCover(), QUAD, THUMB, quadMatrix() (+10 more)

### Community 18 - "steadytrack.jsx"
Cohesion: 0.31
Nodes (18): anonymise(), Cosell(), CUES, find(), toStage(), assetsReady(), Cursor(), focus() (+10 more)

### Community 19 - "Xy"
Cohesion: 0.11
Nodes (35): Au(), Av(), Bn(), cu(), dx(), ex(), fo(), gg() (+27 more)

### Community 20 - "jh"
Cohesion: 0.04
Nodes (111): jh(), Aa(), ad(), ah(), ai(), Am(), as(), av() (+103 more)

### Community 21 - "Blocks.jsx"
Cohesion: 0.17
Nodes (16): Access(), AiRules(), LayerFan(), LAYERS, LEDGER, PERM, PERM_COLS, reduced() (+8 more)

### Community 22 - "uy"
Cohesion: 0.26
Nodes (18): Al(), an(), at(), ax(), by(), Ea(), Ei(), no() (+10 more)

### Community 23 - "screens.jsx"
Cohesion: 0.22
Nodes (23): Avatar(), CollectFlow(), CompanionHome(), HostHeader(), HostPayee(), HostPin(), HostSuccess(), MAP (+15 more)

### Community 24 - "o"
Cohesion: 0.10
Nodes (50): ay(), bc(), Bt(), cf(), ci(), ct(), df(), Du() (+42 more)

### Community 25 - "Old Homepage Components"
Cohesion: 0.22
Nodes (9): Contact(), Projects(), Tools(), Work(), heroImage, projects, services, tools (+1 more)

### Community 26 - "r"
Cohesion: 0.15
Nodes (22): ao(), Ca(), Da(), ec(), et(), fs(), hd(), ie() (+14 more)

### Community 27 - "h"
Cohesion: 0.10
Nodes (31): bh(), Cl(), e(), Cv(), Fd(), fx(), g(), h() (+23 more)

### Community 28 - "ny"
Cohesion: 0.19
Nodes (22): A(), ba(), Cc(), ge(), iy(), lc(), Lu(), Mc() (+14 more)

### Community 29 - "TwilightHero.jsx"
Cohesion: 0.28
Nodes (7): NAV, play(), shouldOpen(), SPARKLES, SPY, TOOLS, TwilightHero()

### Community 30 - "CoSell Brief Chapters"
Cohesion: 0.20
Nodes (12): ActsOrAsks(), AfterCard(), BeforeCard(), ConsideredChosen(), DesignToCode(), FIXES, PriceIteration(), SevBadge() (+4 more)

### Community 31 - "Demo.jsx"
Cohesion: 0.15
Nodes (5): @fontsource-variable/plus-jakarta-sans@^5.3.0, react-dom@^19.0.0, @fontsource-variable/plus-jakarta-sans, react-dom, STAGES

### Community 32 - "gl"
Cohesion: 0.10
Nodes (46): Be(), bf(), bi(), br(), Dt(), ed(), en(), _f() (+38 more)

### Community 33 - "cx"
Cohesion: 0.18
Nodes (12): cx(), Ds(), dv(), ev(), Gi(), hx(), iy(), Jc() (+4 more)

### Community 34 - "paywise/Extras.jsx"
Cohesion: 0.14
Nodes (14): SignalMeter(), Synthesis(), BET, CAN, CanWont(), EDGES, NoPair(), Pause() (+6 more)

### Community 35 - "World3D.jsx"
Cohesion: 0.29
Nodes (5): World3D, ISSUES, PATH, TEAM, ZONES

### Community 36 - "u"
Cohesion: 0.18
Nodes (45): ac(), Ce(), cr(), e0(), a(), c(), d(), e() (+37 more)

### Community 37 - "bl"
Cohesion: 0.13
Nodes (11): _b(), bb(), bl(), jb(), kp(), ob, Qp(), Tb() (+3 more)

### Community 38 - "vr"
Cohesion: 0.07
Nodes (44): af(), ay(), Bc(), Bl(), Bu(), ci(), De(), dr() (+36 more)

### Community 39 - "r"
Cohesion: 0.10
Nodes (33): cd(), cs(), cy(), df(), di(), ds(), Eu(), fe() (+25 more)

### Community 40 - "index-BAFp9rPa.js"
Cohesion: 0.07
Nodes (30): a1, Av, Bh(), bv, dn, Ev, Fh, Gh() (+22 more)

### Community 41 - "wl"
Cohesion: 0.24
Nodes (22): an(), Bo(), ch(), dh(), fh(), Fo(), gd(), Js() (+14 more)

### Community 42 - "vy"
Cohesion: 0.23
Nodes (13): au(), dy(), ee(), ef(), fr(), gu(), Ku(), sr() (+5 more)

### Community 44 - "record.cjs"
Cohesion: 0.22
Nodes (7): { chromium }, clock(), DPR, film(), path, { spawn, execFileSync }, STAGES

### Community 45 - "mr"
Cohesion: 0.14
Nodes (22): _0(), A0(), at(), d0(), ei(), Fc(), Fm(), In() (+14 more)

### Community 46 - "ar"
Cohesion: 0.21
Nodes (17): Kl(), ar(), c0(), cl(), dl(), el(), i0(), Jo() (+9 more)

### Community 50 - "Site.jsx"
Cohesion: 0.15
Nodes (26): about, aboutPhoto, contact, experience, hero, recommendations, skills, stats (+18 more)

### Community 51 - "lucide-react"
Cohesion: 0.40
Nodes (5): lucide-react, Demo(), IDS, readHash(), SCREENS

### Community 52 - "fl"
Cohesion: 0.27
Nodes (11): fl(), go(), ir(), Is(), jh(), Kd(), kh(), nh() (+3 more)

### Community 54 - "RoadFooter.jsx"
Cohesion: 0.11
Nodes (12): App(), GAP, LAMPS, LANES, OOPS, PARALLAX, reduced(), RoadFooter() (+4 more)

### Community 55 - "SCENE — project brief"
Cohesion: 0.12
Nodes (16): AI: a quiet design partner, Case study outline, Hero scenario, Hypotheses to test in research (not facts), One line, Product: the loop, Research plan (week 1), Resume line (+8 more)

### Community 56 - "SystemMap.jsx"
Cohesion: 0.50
Nodes (3): EDGES, NODES, SystemMap()

### Community 57 - "Mh"
Cohesion: 0.22
Nodes (11): Mh(), ae(), At(), D(), K(), lt(), qt(), R() (+3 more)

### Community 58 - "Diagrams.jsx"
Cohesion: 0.15
Nodes (7): FLOWS, IA, LANES, MOOD, PAIN, PHASES, RINGS

### Community 59 - "Dh"
Cohesion: 0.41
Nodes (12): Ch(), Dh(), B(), C(), ct(), D(), lt(), N() (+4 more)

### Community 60 - "xh"
Cohesion: 0.20
Nodes (9): Ah(), C(), jo(), Lh(), r(), Ro(), wh, xh() (+1 more)

### Community 61 - "react"
Cohesion: 0.08
Nodes (15): react, DeskHero(), NAV, play(), CHARACTERS, MOBILE_SET, NameHero(), NAV (+7 more)

### Community 62 - "i1"
Cohesion: 0.32
Nodes (8): l1, c1(), Dv(), f1(), Fe(), i1(), o1(), Vi()

### Community 63 - "ph"
Cohesion: 0.25
Nodes (3): Ho(), ph(), Uh()

### Community 64 - "Throughline: interview kit"
Cohesion: 0.33
Nodes (5): After each call, LinkedIn message, Questions, Throughline: interview kit, Who

### Community 65 - "uv"
Cohesion: 1.00
Nodes (3): uv(), e(), t()

### Community 66 - "cosell/Extras.jsx"
Cohesion: 0.09
Nodes (29): Header(), AskCo(), CoMark(), Logo(), LogoMark(), COLOR_GROUPS, DesignSystem(), ICONS (+21 more)

### Community 67 - "spatial/CaseStudy.jsx"
Cohesion: 0.16
Nodes (26): Collage(), EdgeFloat(), FieldNotes(), FindingsMap(), FiveW(), Goals(), Head(), IssueAnatomy() (+18 more)

### Community 68 - "CaseStudy"
Cohesion: 0.25
Nodes (4): Glance(), CaseStudy(), Cover(), FlowPath()

### Community 71 - "Space3D.jsx"
Cohesion: 0.25
Nodes (14): useStickyProgress(), MainScreen(), at(), clamp(), Corridor(), Deck, Exploded(), fmt() (+6 more)

### Community 72 - "UX.jsx"
Cohesion: 0.22
Nodes (6): DOORS, LINES, PHASES, ROOMS, SIGNALS, XRay

### Community 73 - "Visuals.jsx"
Cohesion: 0.36
Nodes (8): LayerArt(), LayerStack(), MARKS, MiniPlan(), PATH, reduced(), StayBars(), useScrollProgress()

### Community 74 - "Collage.jsx"
Cohesion: 0.28
Nodes (6): checklist, Collage(), menu, nav, Piece(), photos

### Community 76 - "cp"
Cohesion: 1.00
Nodes (3): cp(), a(), t()

## Ambiguous Edges - Review These
- `src/portfolio/content.js site data` → `src/data/projects.js (project data)`  [AMBIGUOUS]
  README.md · relation: semantically_similar_to

## Knowledge Gaps
- **8 isolated node(s):** `Old unused Site/NameHero/Collage components`, `/src/work/cosell/main.jsx entry script`, `/src/work/paywise/demo/main.jsx entry script`, `/src/work/paywise/main.jsx entry script`, `/src/work/steadytrack/main.jsx entry script` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 443 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `hb()` connect `hb` to `index-w8oO25wv.js`, `cx`, `gl`, `dm`, `r`, `hm`, `cp`, `rb`, `pt`, `m`, `ar`, `mr`, `Xy`, `fl`, `jh`, `uy`, `o`, `h`?**
  _High betweenness centrality (0.228) - this node is a cross-community bridge._
- **Are the 42 inferred relationships involving `jh()` (e.g. with `A0()` and `ah()`) actually correct?**
  _`jh()` has 42 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Old unused Site/NameHero/Collage components`, `/src/work/cosell/main.jsx entry script`, `/src/work/paywise/demo/main.jsx entry script` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `index-w8oO25wv.js` be split into smaller, more focused modules?**
  _Cohesion score 0.016761904761904763 - nodes in this community are weakly interconnected._
- **Why does `jh()` connect `jh` to `hb`, `u`, `hm`, `m`, `Xy`, `r`, `ny`, `gl`, `u`, `vr`, `r`, `index-BAFp9rPa.js`, `wl`, `vy`, `mr`, `ar`, `Dh`, `ph`, `uv`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Are the 50 inferred relationships involving `hb()` (e.g. with `ah()` and `bh()`) actually correct?**
  _`hb()` has 50 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `src/portfolio/content.js site data` and `src/data/projects.js (project data)`?**
  _Edge tagged AMBIGUOUS (relation: semantically_similar_to) - confidence is low._