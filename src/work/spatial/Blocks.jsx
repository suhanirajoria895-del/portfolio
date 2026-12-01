import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "./Visuals.jsx";
import { useTilt } from "./Space3D.jsx";

const A = "/work/spatial/";
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Progress through a tall section while its inner panel is sticky: 0 at the top, 1 at the end. */
export function useStickyProgress(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      setP(span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0);
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [ref]);
  return p;
}

/* A dark panel that opens up from a rounded inset to full width as it scrolls in.
   This is the transition between light and dark parts of the page. */
export function Stage({ children, className = "" }) {
  const ref = useRef(null);
  const [g, setG] = useState(1);
  useEffect(() => {
    if (reduced()) { setG(0); return; }
    let raf = 0;
    const tick = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      // 1 while the top edge enters from below, 0 once it reaches the upper fifth of the screen;
      // the same in reverse as the bottom edge leaves.
      const inG = Math.min(1, Math.max(0, (r.top - vh * 0.2) / (vh * 0.6)));
      const outG = Math.min(1, Math.max(0, (vh * 0.8 - r.bottom) / (vh * 0.6)));
      setG(Math.max(inG, outG));
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className={`stage ${className}`} style={{ "--g": g }}>
      <div className="stage__bg" aria-hidden="true" />
      <div className="stage__in">{children}</div>
    </div>
  );
}

/* Section opening: chapter label, a real headline, a short intro. Words rise in. */
export function Head({ id, n, label, title, intro }) {
  const words = title.split(" ");
  return (
    <header className="hd" data-reveal>
      <p className="hd__eye"><span className="pt__n">{String(n).padStart(2, "0")}</span>{label}</p>
      <h2 id={`${id}-h`}>{words.map((w, i) => <span key={i} style={{ "--i": i }}>{w}&nbsp;</span>)}</h2>
      {intro && <p className="hd__intro">{intro}</p>}
    </header>
  );
}

/* ── At a glance: statement, overview and a bento of the project ── */
export function Glance() {
  return (
    <section className="gl tr-wrap" aria-label="Project overview">
      <div className="gl__top" data-reveal>
        <p className="gl__big"><b>Throughline</b> is a shared workspace where the people who design a physical space plan it together, <mark>walk the visit before it's built</mark>, and check it after it opens.</p>
        <div className="gl__over">
          <span>Project overview</span>
          <p>Stores, offices, clinics and hotels are designed by specialists who each work in their own tool. Problems between their work show up on site, in the last week. I designed one model they all work on, with a visitor who walks through it and shows where the layers clash.</p>
        </div>
      </div>
      <figure className="gl__hero" data-reveal {...useTilt(4)}>
        <img src={`${A}frame-arrive.webp`} alt="The product: the store model in the middle, layers on the left, what the visitor sees on the right, one timeline underneath." loading="lazy" />
      </figure>
      <ol className="gl__three" data-reveal>
        <li><b>Plan together</b><p>Every specialist works on one model of the space, each on their own layer.</p></li>
        <li><b>Walk the visit</b><p>Play a visitor through the space and see where two layers clash, at that second.</p></li>
        <li><b>Check after opening</b><p>Anonymous counts flow back into the same model, zone by zone.</p></li>
      </ol>
    </section>
  );
}

/* ── Problem: floating collage around one sentence ── */
export function Collage() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const y = (k) => ({ "--y": `${(0.5 - p) * k}px` });
  return (
    <div className="col" ref={ref}>
      <div className="col__mid">
        <h3>Every kind of space has the same blind spot.</h3>
        <p>The layers are planned in separate tools and meet for the first time on site.</p>
      </div>
      <figure className="col__t is-a" style={y(80)}><img src={`${A}real-office.webp`} alt="An office atrium with glass walkways." loading="lazy" /><figcaption>Office floor</figcaption></figure>
      <figure className="col__t is-b" style={y(-60)}><img src={`${A}real-clinic.webp`} alt="A clinic waiting area with chairs and a reception window." loading="lazy" /><figcaption>Clinic</figcaption></figure>
      <figure className="col__t is-c" style={y(110)}><img src={`${A}real-retail.webp`} alt="A store with a wooden arched ceiling." loading="lazy" /><figcaption>Store</figcaption></figure>
      <figure className="col__t is-d" style={y(-70)}><img src={`${A}real-airport.webp`} alt="An airport check-in hall." loading="lazy" /><figcaption>Airport</figcaption></figure>
      <div className="col__chip is-stat" style={y(-40)}><b>12.4%</b><span>of contract value can go to field rework (ASCE, 2026)</span></div>
      <div className="col__chip is-pill" style={y(60)}><i />Install week</div>
      <div className="col__chip is-curve" style={y(-90)} aria-hidden="true">
        <svg viewBox="0 0 120 50"><path d="M4 46 C40 44 60 36 76 22 S104 6 116 4" /><circle cx="116" cy="4" r="4" /></svg>
        <span>Cost of a change</span>
      </div>
      <div className="col__chip is-toggle" style={y(30)} aria-hidden="true"><span>Sound layer</span><i /></div>
      <div className="col__chip is-also" style={y(-20)}>Also campuses, stations, venues</div>
    </div>
  );
}

/* ── Problem: the five W's on a curved rail ── */
const WS = [
  ["Who", "Experience, spatial, content and technical designers, a producer, and the operator who runs the space after it opens."],
  ["What", "Each plans one layer of the same space: walls and fixtures, light, sound, films and screens, the flow of people."],
  ["Where", "Any space people walk through. Stores, offices, clinics, hotels, venues."],
  ["When", "From the first concept to opening week, and every day after."],
  ["Why it breaks", "Each layer lives in its own file. Clashes between them only show up when everything meets on site."],
];
export function FiveW() {
  return (
    <div className="fw" data-reveal>
      <div className="fw__rail">
        <span className="fw__label">Five W's</span>
        <ol>
          {WS.map(([k, v], i) => (
            <li key={k} style={{ "--i": i }}><i /><b>{k}</b><p>{v}</p></li>
          ))}
        </ol>
      </div>
      <div className="fw__side">
        <div className="fw__tile is-a"><b>5</b><span>layers, planned in five different files</span></div>
        <div className="fw__tile is-b"><b>On site</b><span>where clashes between layers are found today</span></div>
        <figure className="fw__photo"><img src={`${A}real-fitout.webp`} alt="A large interior under fit-out, with scaffolding and bare walls. Photo: Unsplash." loading="lazy" /></figure>
        <div className="fw__hmw">
          <span>How might we</span>
          <p>let the whole team see the visit, and fix clashes while they are still drawings, not walls?</p>
        </div>
      </div>
    </div>
  );
}

export function Goals() {
  const G = [
    ["Find clashes before install", "Every clash between two layers is visible on the model, at the second it happens."],
    ["One owner for every issue", "No issue is sent to the whole team. One person owns it and can bring others in."],
    ["People stay in charge", "Estimates come as ranges with a reason. Nothing moves without someone choosing it."],
    ["Works for every visitor", "The accessible route and quiet areas are layers that get checked like any other."],
  ];
  return (
    <div className="goals" data-reveal>
      <p className="goals__k">Design goals <span>Targets, not results</span></p>
      <ol>{G.map(([t, d], i) => <li key={t}><span>{i + 1}</span><b>{t}</b><p>{d}</p></li>)}</ol>
    </div>
  );
}

/* ── Research: annotated photo + notebook pages with highlights ── */
export function FieldNotes() {
  return (
    <div className="fn" data-reveal>
      <figure className="fn__photo">
        <img src={`${A}real-openoffice.webp`} alt="An open-plan office with rows of desks and glass meeting rooms at the back." loading="lazy" />
        <svg className="fn__mark" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M3 46 C10 38 32 38 40 44 C46 50 40 58 26 59 C12 60 0 54 3 46 Z" />
          <path d="M50 58 C60 50 84 52 88 62 C92 72 74 80 60 78 C48 76 44 64 50 58 Z" className="is-b" />
          <path d="M40 52 C44 56 46 58 50 62" className="is-line" />
        </svg>
        <span className="fn__tag" style={{ left: "4%", top: "28%" }}>Meeting rooms</span>
        <span className="fn__tag is-b" style={{ left: "64%", top: "82%" }}>Focus desks</span>
        <figcaption>Annotated for this project: glass meeting rooms sit a few metres from focus desks. Background speech like this is what the 2023 studies measured. Photo: Unsplash.</figcaption>
      </figure>
      <div className="fn__pads">
        <div className="pad">
          <b>Clashes between layers</b>
          <ul>
            <li><mark>A film longer than the time people stay</mark></li>
            <li>Sound reaching a quiet area</li>
            <li>A spotlight landing on a screen</li>
            <li><mark className="is-b">A fixture narrowing the accessible route</mark></li>
            <li>A queue forming on the main walkway</li>
          </ul>
        </div>
        <div className="pad is-r">
          <b>Why they get missed</b>
          <ul>
            <li>Each layer is in a different file</li>
            <li><mark>Reviews happen one layer at a time</mark></li>
            <li>Nobody owns the gap between two layers</li>
            <li><mark className="is-b">The full space is only seen on site</mark></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ── Research: where today's tools sit ── */
const TOOLS = [
  { t: "CAD and BIM", e: "AutoCAD, Revit", x: 14, y: 22 },
  { t: "Show control", e: "Light, sound and media cues", x: 30, y: 36 },
  { t: "Crowd simulation", e: "Oasys MassMotion, PTV Viswalk", x: 40, y: 16 },
  { t: "Whiteboards", e: "Miro, FigJam", x: 62, y: 30 },
  { t: "Footfall analytics", e: "Door counters, zone sensors", x: 26, y: 80 },
];
export function Landscape() {
  return (
    <div className="ls" data-reveal>
      <div className="ls__map">
        <span className="ls__ax is-x">One layer<b>Every layer</b></span>
        <span className="ls__ax is-y">Before opening<b>After opening</b></span>
        {TOOLS.map((d, i) => (
          <div key={d.t} className="ls__dot" style={{ left: `${d.x}%`, top: `${d.y}%`, "--i": i }}><i /><b>{d.t}</b><span>{d.e}</span></div>
        ))}
        <div className="ls__us" style={{ left: "84%" }}><b>Throughline</b><span>Every layer, before and after opening</span></div>
      </div>
      <p className="cap">Where today's tools sit. Positions are my reading of each category, not a measurement. Each tool is good at its own layer; none joins them.</p>
    </div>
  );
}

/* ── Research: each finding, straight to what it changed ── */
const LEDGER = [
  ["Late changes ripple into five trades", ["One model for every layer", "One owner per issue"]],
  ["Background sound changes how people think", ["Sound as a visible layer", "A visitor who walks through it"]],
  ["Most spaces only count people at the door", ["Real visits back into the model"]],
  ["Every layer lives in its own file", ["One model for every layer", "A visitor who walks through it"]],
];
export function FindingsMap() {
  return (
    <ol className="lg">
      {LEDGER.map(([f, out], i) => (
        <li key={f} className="lg__row" data-reveal style={{ "--i": i }}>
          <span className="lg__n">{String(i + 1).padStart(2, "0")}</span>
          <p className="lg__f">{f}</p>
          <span className="lg__arrow" aria-hidden="true"><i /></span>
          <ul className="lg__out" aria-label="What it changed">{out.map((o) => <li key={o}>{o}</li>)}</ul>
        </li>
      ))}
    </ol>
  );
}

/* ── Idea: the layers fan out from a stack as you scroll ── */
const LAYERS = [["space", "Space", "Walls, fixtures, routes", "Spatial designer"], ["light", "Light", "Fixtures, scenes, cues", "Technical designer"], ["sound", "Sound", "Speakers, levels by zone", "Technical designer"], ["content", "Content", "Screens, films, loops", "Content designer"], ["crowd", "People", "One visitor or a crowd", "Experience designer"]];
export function LayerFan() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const k = reduced() ? 1 : Math.min(1, Math.max(0, (p - 0.15) / 0.4));
  return (
    <div className="fan" ref={ref} style={{ "--k": k }}>
      {LAYERS.map(([key, t, d, o], i) => (
        <figure key={key} className="fan__card" style={{ "--i": i - 2 }}>
          <img src={`${A}layer-${key}.webp`} alt="" />
          <figcaption><b>{t}</b><span>{d}</span><em>{o}</em></figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ── Idea: who works in it ── */
const ROLES = [["Experience designer", "The visit and the people"], ["Spatial designer", "Walls, fixtures, routes"], ["Content designer", "Films, screens, loops"], ["Technical designer", "Light, sound, devices"], ["Producer", "Budget, vendors, dates"], ["Operator", "The space after opening"]];
const PERM_COLS = ["Space", "Light", "Sound", "Content", "People"];
const PERM = [[0, 0, 0, 0, 1], [1, 0, 0, 0, 0], [0, 0, 0, 1, 0], [0, 1, 1, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]];
export function Team() {
  return (
    <div className="team" data-reveal>
      <figure className="team__photo">
        <img src={`${A}team.webp`} alt="A team in a meeting room looking at a wall screen. Photo: Unsplash." loading="lazy" />
        <ul className="team__roles">{ROLES.map(([r], i) => <li key={r} style={{ "--i": i }}>{r}</li>)}</ul>
      </figure>
      <div className="team__perm">
        <span>Who can change what</span>
        <table>
          <thead><tr><th scope="col"><span className="sr">Role</span></th>{PERM_COLS.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>
            {ROLES.map(([r], i) => (
              <tr key={r}><th scope="row">{r}</th>{PERM_COLS.map((c, j) => (
                <td key={c}>{PERM[i][j] ? <i className="is-edit" aria-label="Edits" /> : <i className="is-view" aria-label="Comments" />}</td>
              ))}</tr>
            ))}
          </tbody>
        </table>
        <p className="team__key"><i className="is-edit" />Edits <i className="is-view" />Comments</p>
      </div>
    </div>
  );
}

/* ── Issue flow: anatomy of one issue ── */
export function IssueAnatomy() {
  const L = [["Severity in words", "Urgent, not only a colour"], ["The two layers", "Where the clash sits"], ["When and where", "A second and a zone on the model"], ["One owner", "Sent to one person, not the team"]];
  const R = [["The reason", "Plain sentences with the numbers"], ["How sure it is", "Shown as a source or a range"], ["A possible fix", "Accept, edit or dismiss"], ["Hand over", "Comment or reassign in one step"]];
  return (
    <div className="ia" data-reveal>
      <ol className="ia__notes">{L.map(([t, d], i) => <li key={t} style={{ "--r": i }}><b>{t}</b><span>{d}</span></li>)}</ol>
      <article className="ia__card" aria-label="Example issue" {...useTilt(6)}>
        <div className="ia__top"><span className="sev is-urgent">◆ Urgent</span><span className="ia__own"><i>TD</i>Technical designer</span></div>
        <h4>Sound bleeds into the quiet zone</h4>
        <p className="ia__meta">Sound × Zone · 4:22 · Discovery</p>
        <div className="ia__sec"><span>Why this?</span><p>The speaker array in Interactive peaks at 78 dB. With no wall between zones, Discovery reaches about 66 dB, above the 62 dB set for film audio.</p></div>
        <p className="ia__conf">Estimated from a simple distance model</p>
        <div className="ia__sec"><span>Possible fix</span><p>Add an acoustic screen at the zone edge, or cap the array at 70 dB.</p></div>
        <div className="ia__btns"><button type="button">Accept</button><button type="button">Edit</button><button type="button">Dismiss</button></div>
      </article>
      <ol className="ia__notes is-r">{R.map(([t, d], i) => <li key={t} style={{ "--r": i }}><b>{t}</b><span>{d}</span></li>)}</ol>
    </div>
  );
}

export function Severity() {
  const S = [
    ["watch", "○", "Watch", "Worth a look before the next review. Example: a queue that may form at peak."],
    ["urgent", "◆", "Urgent", "Fix before documents are locked. Example: a film longer than the stay."],
    ["critical", "▲", "Critical", "Blocks opening. Example: the accessible route is too narrow."],
  ];
  return (
    <div className="sv" data-reveal>
      <div className="sv__bar" aria-hidden="true" />
      {S.map(([k, g, t, d]) => (
        <div key={k} className={`sv__step is-${k}`}><span className={`sev is-${k}`}>{g} {t}</span><p>{d}</p></div>
      ))}
      <p className="cap sv__cap">Each level has a word, a shape and a colour, so it reads on a busy model, on a bright screen and for people who don't see colour well.</p>
    </div>
  );
}

/* ── Structure: edge cases as floating states over the model ── */
export function EdgeFloat() {
  const E = [
    ["No clashes", "", "Visit played · 12:40", "No issues on this visit.", "Try a crowd of 200 an hour", "A clean run is not the end. The empty state points to the test that finds what one visitor can't."],
    ["Two people, one object", "is-warn", "Rohan is moving Plinth B", "Your change to Plinth B is waiting.", "Apply after Rohan · Discuss", "Edits never silently overwrite each other. The second person sees who is working and chooses."],
    ["Model import failed", "is-crit", "3 walls couldn't be read", "The rest of the model is ready.", "Show on plan · Re-import", "A partial import still opens. Problems are shown on the plan, not in an error log."],
    ["Low confidence", "", "Stay in Discovery: 30 s to 4 min", "Not enough data for this layout.", "Treat as a rough guide", "When the estimate is unsure, the range gets wider and the product says so."],
  ];
  return (
    <div className="ef" data-reveal>
      {E.map(([tag, k, b, p, a, why], i) => (
        <div key={tag} className="ef__item" style={{ "--i": i }}>
          <div className="ef__toast"><span className={`ef__tag ${k}`}>{tag}</span><b>{b}</b><p>{p}</p><small>{a}</small></div>
          <p className="ef__why">{why}</p>
        </div>
      ))}
    </div>
  );
}

/* ── Decisions: trade-offs as an editorial list ── */
export function Tradeoffs({ items }) {
  return (
    <ol className="to">
      {items.map((d, i) => (
        <li key={d.t} className="to__row" data-reveal>
          <span className="to__n">{String(i + 1).padStart(2, "0")}</span>
          <h3>{d.t}</h3>
          <div className="to__no"><span>Turned down</span>{d.considered.map((c) => <s key={c}>{c}</s>)}</div>
          <div className="to__yes"><span>Chose</span><p>{d.chose}</p><small>{d.why}</small></div>
          <div className="to__cost"><span>What it costs</span><p>{d.cost}</p></div>
        </li>
      ))}
    </ol>
  );
}

export function AiRules() {
  return (
    <div className="ai" data-reveal>
      <div className="ai__col">
        <span>What the AI does</span>
        <p>Estimates how long people stay and how crowds build</p>
        <p>Says which two layers clash, and why</p>
        <p>Puts suggestions on the model, where you can accept, edit or dismiss them</p>
      </div>
      <div className="ai__col is-no">
        <span>What it never does</span>
        <p>Moves anyone's work without asking</p>
        <p>Shows one number when it is unsure</p>
        <p>Tracks a visitor as a person</p>
      </div>
    </div>
  );
}

export function Access() {
  const L = [
    ["Route", "The accessible route is its own layer, checked against a clear-width target set for each project."],
    ["Quiet", "Sound levels are checked against quiet areas, for people who need a calm part of the space."],
    ["Keyboard", "The whole visit plays and scrubs from the keyboard. Every pin is a labelled control."],
    ["Severity", "Issue levels use words and shapes as well as colour."],
  ];
  return (
    <ul className="acc" data-reveal>
      {L.map(([k, d]) => <li key={k}><b>{k}</b><p>{d}</p></li>)}
    </ul>
  );
}
