import { useState } from "react";

/* ─────────────────────────────────────────────────────────────
   Cost of change: as a project moves on, changes cost more.
   Problems between layers tend to surface late, at install.
   Shape after the MacLeamy curve used in architecture practice.
   ───────────────────────────────────────────────────────────── */
const PHASES = ["Brief", "Concept", "Design", "Documents", "Build", "Install", "Open"];

export function CostCurve() {
  const [hover, setHover] = useState(5);
  const W = 1000, H = 360, L = 60, R = 30, T = 30, B = 60;
  const x = (i) => L + (i / (PHASES.length - 1)) * (W - L - R);
  const cost = [0.05, 0.08, 0.15, 0.27, 0.48, 0.78, 0.95];
  const found = [0.02, 0.05, 0.12, 0.18, 0.35, 0.9, 0.55];
  const y = (v) => T + (1 - v) * (H - T - B);
  const line = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
  return (
    <div className="cc">
      <svg viewBox={`0 0 ${W} ${H}`} className="cc__svg" role="img" aria-label="Cost of making a change rises through the project. Problems between layers are mostly found at install, close to the most expensive point.">
        {PHASES.map((p, i) => (
          <g key={p} onMouseEnter={() => setHover(i)} style={{ cursor: "pointer" }}>
            <rect x={x(i) - 60} y={T} width={120} height={H - T - B} fill="transparent" />
            <line x1={x(i)} x2={x(i)} y1={T} y2={H - B} className={`cc__grid ${hover === i ? "is-on" : ""}`} />
            <text x={x(i)} y={H - B + 30} textAnchor="middle" className={`cc__lab ${hover === i ? "is-on" : ""}`}>{p}</text>
          </g>
        ))}
        <path d={`${line(cost)} L${x(6)},${H - B} L${x(0)},${H - B} Z`} className="cc__area" />
        <path d={line(cost)} className="cc__cost" />
        <path d={line(found)} className="cc__found" />
        {found.map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r={i === 5 ? 9 : 5} className={`cc__dot ${i === 5 ? "is-peak" : ""}`} />
        ))}
        <circle cx={x(hover)} cy={y(cost[hover])} r={6} className="cc__cdot" />
      </svg>
      <div className="cc__legend">
        <span><i className="is-cost" />Cost of making a change</span>
        <span><i className="is-found" />When problems between layers are usually found</span>
      </div>
      <div className="cc__read">
        <b>{PHASES[hover]}</b>
        <span>{hover < 3 ? "Changes are cheap. But each layer is still in a different file, so nobody sees the clashes." : hover < 5 ? "Drawings and orders are locked. Changes now mean rework and new quotes." : hover === 5 ? "Everything meets in the room for the first time. This is where most clashes are found, and fixing them costs the most." : "The space is open. Fixes mean closing areas or living with the problem."}</span>
      </div>
      <p className="cc__src">Curve shape after the MacLeamy curve, widely used in architecture. Illustrative, not measured.</p>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Research signal track: findings pinned where they hit the project.
   ───────────────────────────────────────────────────────────── */
const SIGNALS = [
  {
    at: 1, stat: "~1 min", t: "People give a display about a minute",
    d: "A science museum study measured about 1.4 minutes per exhibit; families close to 2, others under 1. A British Museum evaluation measured 33 to 47 seconds at single displays.",
    imp: "Every screen, film and demo has to fit the time people actually stay.",
    src: [["Sandifer 1997", "https://tigerweb.towson.edu/csandife/scied1997.pdf"], ["British Museum evaluation", "https://digital.wpi.edu/downloads/0g354h83h?locale=en"]],
  },
  {
    at: 3, stat: "Late", t: "Sound bleed is usually fixed late",
    d: "Open layouts join rooms without acoustic separation. Practitioner checklists ask designers to plan spacing and speaker placement early; otherwise teams add barriers or directional speakers on site.",
    imp: "Sound needs to be visible on the plan while it can still be moved.",
    src: [["K-array guide", "https://www.k-array.com/en/environment/multimedia-exhibitions"], ["Wellcome Collection AV checklist", "https://wellcomecollection.org/audiovisual-work"]],
  },
  {
    at: 4, stat: "Handoffs", t: "Every phase hands work to a new team",
    d: "Development guides describe a sequence like architecture: concept, schematic design, design development, documentation, then build and install. Each phase produces drawings and lists for the next team.",
    imp: "One model should carry through every handoff instead of being redrawn.",
    src: [["Smithsonian guide", "https://exhibits.si.edu/wp-content/uploads/2020/03/Guide-to-Exhibit-Development-Updated-with-Accessibility-Page-2-25-20.pdf"], ["NPS production charts", "https://www.nps.gov/subjects/hfc/upload/EX-PD-Prod-Charts-R.pdf"]],
  },
  {
    at: 5, stat: "Fixed date", t: "The opening date doesn't move",
    d: "Producers name late content changes as one of the biggest causes of last-minute stress, because the space has to open on its date even when design or technical problems appear.",
    imp: "Changes need a shared timeline and a clear owner, not email threads.",
    src: [["Service Graphics", "https://www.servicegraphics.co.uk/inspiration/de-risking-exhibition-delivery-in-museums"]],
  },
];

export function SignalTrack() {
  const [o, setO] = useState(0);
  const s = SIGNALS[o];
  return (
    <div className="st2">
      <div className="st2__track">
        <span className="st2__rail" aria-hidden="true" />
        {PHASES.map((p, i) => <span key={p} className="st2__phase" style={{ left: `${(i / (PHASES.length - 1)) * 100}%` }}>{p}</span>)}
        {SIGNALS.map((x, i) => (
          <button key={x.t} className={`st2__pin ${o === i ? "is-on" : ""}`} style={{ left: `${(x.at / (PHASES.length - 1)) * 100}%`, "--row": i % 2 }} onClick={() => setO(i)} aria-pressed={o === i}>
            <b>{x.stat}</b><span>{x.t}</span>
          </button>
        ))}
      </div>
      <div className="st2__card" key={o}>
        <div>
          <h4>{s.t}</h4>
          <p>{s.d}</p>
          <p className="st2__src">{s.src.map(([l, h]) => <a key={h} href={h} target="_blank" rel="noreferrer">{l} ↗</a>)}</p>
        </div>
        <div className="st2__imp"><span>What it means for the design</span><p>{s.imp}</p></div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Information architecture drawn as a floor plan.
   Rooms are screens, doors are the ways between them.
   ───────────────────────────────────────────────────────────── */
const ROOMS = [
  { id: "ws", x: 0, y: 0, w: 3, h: 2, t: "Workspace", d: "Projects, templates, team", kind: "lobby" },
  { id: "setup", x: 3, y: 0, w: 2, h: 2, t: "Project setup", d: "Import CAD model, zones, roles" },
  { id: "model", x: 5, y: 0, w: 5, h: 4, t: "Model canvas", d: "The store with every layer on top. The main room.", kind: "main" },
  { id: "layers", x: 5, y: 4, w: 2, h: 2, t: "Layers", d: "Plan, sound, light, content, crowd, route" },
  { id: "time", x: 7, y: 4, w: 3, h: 2, t: "Visit timeline", d: "Play, scrub, one playhead" },
  { id: "issues", x: 10, y: 0, w: 2, h: 3, t: "Issue queue", d: "Clashes with owner, reason, fix" },
  { id: "comments", x: 10, y: 3, w: 2, h: 3, t: "Comments", d: "Threads pinned to objects" },
  { id: "ready", x: 0, y: 2, w: 3, h: 2, t: "Readiness", d: "Producer's build and vendor board" },
  { id: "operate", x: 0, y: 4, w: 5, h: 2, t: "After opening", d: "Planned vs real, zone insights", kind: "late" },
  { id: "sim", x: 3, y: 2, w: 2, h: 2, t: "Simulation", d: "One visitor or a crowd per hour" },
];
const DOORS = [[3, 1, "v"], [5, 1, "v"], [6, 4, "h"], [8.5, 4, "h"], [10, 1.5, "v"], [10, 4.5, "v"], [1.5, 2, "h"], [4, 2, "h"], [5, 3, "v"], [2.5, 4, "h"]];

export function FloorIA() {
  const [hot, setHot] = useState("model");
  const U = 80;
  const room = ROOMS.find((r) => r.id === hot);
  return (
    <div className="fia">
      <svg viewBox={`-10 -10 ${12 * U + 20} ${6 * U + 20}`} className="fia__svg" role="img" aria-label="The product's structure drawn as a floor plan. The model canvas is the main room; setup, simulation, layers, timeline, issues, comments, readiness and the after-opening view open off it.">
        {ROOMS.map((r) => (
          <g key={r.id} className={`fia__room ${hot === r.id ? "is-on" : ""} ${r.kind ? `is-${r.kind}` : ""}`} onMouseEnter={() => setHot(r.id)} onFocus={() => setHot(r.id)} tabIndex={0}>
            <rect x={r.x * U} y={r.y * U} width={r.w * U} height={r.h * U} />
            <text x={r.x * U + 14} y={r.y * U + 28}>{r.t}</text>
          </g>
        ))}
        {DOORS.map(([dx, dy, o], i) => (
          <line key={i} className="fia__door" x1={o === "v" ? dx * U : dx * U - 16} x2={o === "v" ? dx * U : dx * U + 16} y1={o === "v" ? dy * U - 16 : dy * U} y2={o === "v" ? dy * U + 16 : dy * U} />
        ))}
        <path className="fia__path" d={`M${1.5 * U},${1 * U} H${4 * U} V${1 * U} H${7.5 * U} V${2 * U} H${11 * U} V${1.5 * U}`} />
      </svg>
      <div className="fia__info">
        <span>Room</span>
        <b>{room.t}</b>
        <p>{room.d}</p>
        <em>The dashed line is the most common route: workspace, setup, model, issues.</em>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   User flows as a metro map. Lines are flows, stations are steps,
   interchanges are where one person hands work to another.
   ───────────────────────────────────────────────────────────── */
const LINES = [
  { id: "visit", name: "Walk the visit", who: "Experience designer", color: "#f3a35b", y: 70, stops: ["Open project", "Pick visitor or crowd", "Play or scrub", "See, hear, feel", "Issue appears", "Assign owner"] },
  { id: "fix", name: "Issue to fix", who: "Owner, any role", color: "#8fb8ff", y: 190, stops: ["Gets issue", "Reads why", "Changes layer", "Re-simulate", "Clash gone?", "Resolved"] },
  { id: "open", name: "After opening", who: "Operator", color: "#5fc4b0", y: 310, stops: ["Space opens", "Counts arrive", "Compare to plan", "Gap too big?", "Propose change", "Simulate again"] },
];

export function MetroFlows() {
  const [line, setLine] = useState(null);
  const X = (i) => 80 + i * 168;
  return (
    <div className="metro">
      <div className="metro__keys">
        {LINES.map((l) => (
          <button key={l.id} aria-pressed={line === l.id} onClick={() => setLine(line === l.id ? null : l.id)} style={{ "--c": l.color }}>
            <i /><b>{l.name}</b><span>{l.who}</span>
          </button>
        ))}
      </div>
      <svg viewBox="0 0 1000 380" className="metro__svg" role="img" aria-label="Three user flows drawn as metro lines with shared interchange stations where work passes between people.">
        {/* interchanges */}
        <path className="metro__link" d={`M${X(5)},70 V190 H${X(0)}`} />
        <path className="metro__link" d={`M${X(5)},190 V310`} />
        <path className="metro__link" d={`M${X(5)},310 V350 H40 V70 H${X(0)}`} />
        {LINES.map((l) => (
          <g key={l.id} className={`metro__line ${line && line !== l.id ? "is-dim" : ""}`}>
            <path d={`M${X(0)},${l.y} H${X(5)}`} style={{ stroke: l.color }} />
            {l.stops.map((s, i) => {
              const inter = i === 5 || (l.id === "fix" && i === 0);
              return (
                <g key={s} transform={`translate(${X(i)},${l.y})`}>
                  <circle r={inter ? 11 : 8} className={inter ? "is-inter" : ""} style={{ stroke: l.color }} />
                  <text y={i % 2 ? 34 : -22} textAnchor="middle">{s}</text>
                </g>
              );
            })}
          </g>
        ))}
      </svg>
      <p className="metro__note">Big white stations are interchanges: an issue raised on the first line becomes the start of someone else's work on the second. After opening, real data loops back to the start.</p>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   X-ray: the main screen with the reasoning behind each part.
   ───────────────────────────────────────────────────────────── */
const XRAY = [
  { x: 42, y: 40, t: "A real model, not a diagram", d: "Everyone recognises the space at once. Only spatial designers read floor plans fluently." },
  { x: 54, y: 22, t: "Teammates in the room", d: "Live cursors and pinned threads show who is working on what, so two people don't fix the same clash." },
  { x: 86, y: 30, t: "Issues with a reason", d: "Each clash names the two layers, one owner, a confidence range and a possible fix." },
  { x: 12, y: 30, t: "Layers you switch on", d: "Sound, accessible route and crowd sit on top of the model only when you need them." },
  { x: 55, y: 88, t: "One playhead for everything", d: "Zone, light, sound and content tracks move together, so a clash always has a time and a place." },
];

export function XRay() {
  const [o, setO] = useState(0);
  return (
    <div className="xr">
      <div className="xr__img">
        <img src="/work/spatial/screen-visit.webp" alt="The main screen: the store model with layers, issues and the visit timeline." loading="lazy" />
        {XRAY.map((p, i) => (
          <button key={p.t} className={`xr__pin ${o === i ? "is-on" : ""}`} style={{ left: `${p.x}%`, top: `${p.y}%` }} onMouseEnter={() => setO(i)} onFocus={() => setO(i)} onClick={() => setO(i)} aria-label={p.t}>{i + 1}</button>
        ))}
      </div>
      <div className="xr__notes">
        {XRAY.map((p, i) => (
          <button key={p.t} className={`xr__note ${o === i ? "is-on" : ""}`} onMouseEnter={() => setO(i)} onClick={() => setO(i)}>
            <span>{i + 1}</span><b>{p.t}</b><p>{p.d}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Edge cases, drawn in the product's own style.
   ───────────────────────────────────────────────────────────── */
export function EdgeCases() {
  return (
    <div className="edge">
      <div className="edge__card">
        <span className="edge__tag">No clashes</span>
        <div className="edge__ui"><b>Visit played · 12:40</b><p>No issues on this visit.</p><small>Try a crowd of 200 an hour. Most queue problems only show up at peak.</small></div>
        <p>A clean run isn't the end. The empty state points to the test that finds what one visitor can't.</p>
      </div>
      <div className="edge__card">
        <span className="edge__tag is-warn">Two people, one object</span>
        <div className="edge__ui"><b>Rohan is moving Plinth B</b><p>Your change to Plinth B is waiting.</p><small>Apply after Rohan · Discuss</small></div>
        <p>Edits never silently overwrite each other. The second person sees who is working and chooses.</p>
      </div>
      <div className="edge__card">
        <span className="edge__tag is-crit">Model import failed</span>
        <div className="edge__ui"><b>3 walls couldn't be read</b><p>The rest of the model is ready.</p><small>Show on plan · Re-import file</small></div>
        <p>A partial import still opens. Problems are shown on the plan, not in an error log.</p>
      </div>
      <div className="edge__card">
        <span className="edge__tag">Low confidence</span>
        <div className="edge__ui"><b>Stay in Discovery: 30 s to 4 min</b><p>Not enough data for this layout.</p><small>Treat as a rough guide</small></div>
        <p>When the model is unsure, the range gets wider and the product says so, instead of guessing a number.</p>
      </div>
    </div>
  );
}
