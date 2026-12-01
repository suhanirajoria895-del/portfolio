# SCENE — project brief

Portfolio project 4 · 2026 · Working name (final name TBD: shortlist Mise, Throughline, Dwell)

## One line

SCENE helps teams design, simulate and measure how people experience physical spaces, by joining the space and the visitor's journey through time in one shared, collaborative model.

## The problem

People design physical spaces as static plans, but visitors experience them as a journey over time. Each role works in its own tool: the spatial designer in CAD, content in decks and video tools, the technical designer in show-control software, the producer in spreadsheets. No tool shows what a visitor sees, hears and does, moment by moment, as they move through the space. Problems that sit between these layers stay hidden until the space is built, when they cost the most to fix. After opening, nobody checks whether the experience works as planned.

**Problem statement:** Teams design a space in separate layers (space, content, technology, production), but people experience it all at once while moving. With no shared view of the journey over time, cross-layer problems are found late, and the real experience is never measured against the plan.

**How might we** let every role on a team see, test and improve a visitor's journey through space and time, together, before and after the space is built?

### Hypotheses to test in research (not facts)

- Cross-layer problems surface late (install week or opening) and are expensive to fix.
- Examples: content longer than the time visitors stay in a zone; sound bleeding between zones; a queue blocking the main path; an accessible route blocked by a fixture; screens washed out by lighting; the producer learning about new equipment days before opening.
- Teams have no shared view of the visitor journey today.
- Nobody measures planned vs real visitor behaviour after opening.

## Hero scenario

A flagship experience store for a technology brand, with four zones: Arrival, Discovery, Interactive experience, Showcase. The team must design the layout, visitor movement, installations, lighting, sound, content and transitions, then run the store and improve it.

Breadth (short cards only, not designed in depth): a hospital outpatient wing, an office floor.

## Users

| Role | Responsibility | Main view in SCENE |
|---|---|---|
| Experience designer | Visitor journey and pacing | Journey and timeline |
| Spatial designer | The environment, objects, routes | Plan and clearances |
| Content designer | Screens and media | Content per moment, duration vs stay time |
| Technical designer | Interactive systems, light and sound cues | Devices, triggers, cues |
| Producer | Coordinates the build | Readiness, schedule, budget, vendors |
| Operator (store manager) | Runs the space after opening | Planned vs real visit, insights |

## Product: the loop

1. **Design** — every role builds the space and the experience on one shared canvas: a 2D plan plus a timeline.
2. **Simulate** — "Walk the visit": drop a visitor on the plan and press play. The timeline shows what they see, hear and touch. Conflict flags appear and go to the role that owns them. Simulated crowds show queues and how long people stay.
3. **Open and measure** — anonymous, aggregated data (door counts, sensors) flows back into the same model: planned vs real visit.
4. **Improve** — change the layout or content and simulate again.

## Signature interaction

**Walk the visit.** One playable moment that shows space, time, content and systems together, with conflicts routed to owners. This is the hero of the case study and the live prototype.

## AI: a quiet design partner

AI supports the work but is not the headline (CoSell already shows AI as an operator).

- Visitor simulation: predicted queues and time spent per zone, shown as ranges with confidence.
- Conflict check: cross-layer clashes, each with "Why this?" and an owner.
- First draft from the brief: an editable starting layout and path, never final.
- Content timing: suggested durations based on predicted time in each zone.
- Production spec: a build list for the producer to review.

Rules: suggestions appear in place on the canvas; accept, edit or dismiss; AI never moves the designer's objects without asking.

## What big tech should see

- Real-time collaboration: presence, comments pinned to objects, @mentions to roles, version history, permissions.
- Accessibility on two levels: in the space (accessible routes, sensory-quiet zones, captions) and in the tool (keyboard-first canvas, screen-reader labels, WCAG 2.2 AA).
- Platform layer: workspaces, templates per space type, a reusable asset library, handoff to production, the operate phase.
- Trust and privacy: visitor data is anonymous and aggregated, and the product says so clearly.
- A documented design system for canvas objects, flags, role views and the timeline.

## Scope

**In:** Walk the visit (deep); one view per role; producer readiness board; workspace and project setup with roles; planned vs real (2–3 screens); breadth cards.

**Out:** a real 3D engine (renders for presentation only); detailed CAD or engineering; running lights and sound on the day; ticketing.

## Research plan (week 1)

- Interview 4–5 people: spatial or retail designers, experience or event agency staff, museum or store operations staff, spatial design students or faculty at MIT ADT.
- Ask how they plan visitor flow, lighting and content today, which tools they use, where it breaks, and when problems are found.
- Collect real artefacts (plans, cue sheets, run sheets) with permission.
- Competitors to cite: Vectorworks Spotlight (layouts, lighting and AV plots), pedestrian simulators (AnyLogic, Pedestrian Dynamics), Buro Happold SmartMove (people-flow consulting), SiMUSation (research framework), plus whatever interviewees use.
- Kill or adjust signal: if teams already catch cross-layer problems early, narrow the focus to what still breaks.

## Testing (week 4)

Usability test the live prototype with 2–3 interviewees. Report only real findings. `[TODO: results]`

## Timeline

| Week | Work |
|---|---|
| 1 | Brief, research, competitor scan |
| 2 | Journeys, flows, information architecture, roles and permissions |
| 3 | UI and design system, Walk the visit |
| 4 | Live React prototype, usability test |
| 5 | Case study, cover, storyboards |

## Case study outline

Poster cover → before storyboard (a team juggling six tools, problems found at install) → problem framing (who, what gets in the way, why tools don't fix it, how might we, design goals as targets) → research and competitors → insight → the loop → Walk the visit → role views → collaboration and permissions → AI as design partner → accessibility → planned vs real → after storyboard → test results → trade-offs: design decisions and reasoning → breadth cards → design system.

## Resume line

SCENE — collaborative platform to design, simulate and measure how people experience physical spaces. Real-time multi-role canvas, visitor simulation and conflict detection, accessible by design. Live prototype.
