import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useActiveId, useRevealAll } from "../cosell/hooks.js";
import { Hotspots, StayBars, useScrollProgress } from "./Visuals.jsx";
import { CostCurve, FloorIA, MetroFlows } from "./UX.jsx";
import { Exploded, Corridor, Deck } from "./Space3D.jsx";
import CaseFile from "./CaseFile.jsx";
import FlowPath from "./FlowPath.jsx";
import {
  Stage, Head, Landscape, Team, IssueAnatomy, Severity, EdgeFloat, Tradeoffs, AiRules,
} from "./Blocks.jsx";
const World3D = lazy(() => import("./World3D.jsx"));

const A = "/work/spatial/";
const NAME = "Throughline"; // working name
const DEMO = "/work/spatial/demo/index.html";

/*
 * The page is laid out like the visit it designs: five rooms, a floor-plan sidebar with a visitor dot,
 * and a playhead along the top that runs from the door (0:00) to the exit as you read.
 */
const ROOMS = [
  ["entrance", "Entrance"],
  ["problem", "The problem"],
  ["model", "The model"],
  ["walk", "The walk"],
  ["exit", "Exit"],
];
const VISIT_SECONDS = 360;

export default function CaseStudy() {
  useRevealAll();
  const ids = useMemo(() => ROOMS.map(([id]) => id), []);
  const active = useActiveId(ids);
  return (
    <div className="tr">
      <Playhead />
      <aside className="tr-dir" aria-label="Rooms">
        <a href="/#projects" className="tr-back">← All work</a>
        <div className="tr-dir__brand"><span className="tr-mark" aria-hidden="true" />{NAME}</div>
        <Plan active={active} />
      </aside>
      <main>
        <Cover />
        <Entrance />
        <div className="flow">
          <FlowPath />
          <Problem />
          <Model />
          <Walk />
          <Exit />
        </div>
        <footer className="tr-foot">
          <p>People, brands and numbers in this case study are illustrative. Concept renders were generated for this project; photos of real spaces are from Unsplash.</p>
          <a href="/#projects">← Back to all work</a>
        </footer>
      </main>
    </div>
  );
}

/** The sidebar as a floor plan: five rooms joined by doorways, and a visitor dot in the room you're reading. */
function Plan({ active }) {
  const at = Math.max(0, ROOMS.findIndex(([id]) => id === active));
  return (
    <nav className="plan" aria-label="Case study rooms">
      <ol>
        {ROOMS.map(([id, label], i) => (
          <li key={id} className={i < at ? "is-past" : ""}>
            <a href={`#${id}`} aria-current={active === id ? "true" : undefined}>
              <span className="plan__room" aria-hidden="true">{i === at && <i className="plan__dot" />}</span>
              {label}
            </a>
          </li>
        ))}
      </ol>
      <p className="plan__note">You are walking the case study the way a visitor walks a space.</p>
    </nav>
  );
}

/** A thin playhead along the top: reading the page plays one visit, from the door to the exit. */
function Playhead() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setP(h > 0 ? Math.min(1, scrollY / h) : 0);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const s = Math.round(p * VISIT_SECONDS);
  return (
    <div className="ph" aria-hidden="true">
      <div className="ph__track"><i style={{ width: `${p * 100}%` }} /><b style={{ left: `${p * 100}%` }} /></div>
      <span className="ph__t">Visit {Math.floor(s / 60)}:{String(s % 60).padStart(2, "0")} / 6:00</span>
    </div>
  );
}

function Part({ id, n, label, title, intro, children }) {
  return (
    <section id={id} className="pt" aria-labelledby={`${id}-h`}>
      <div className="tr-wrap"><Head id={id} n={n} label={label} title={title} intro={intro} /></div>
      {children}
    </section>
  );
}

const W = ({ children, className = "" }) => <div className={`tr-wrap ${className}`}>{children}</div>;
const Sub = ({ title, children }) => (
  <div className="beat__h" data-reveal><h3>{title}</h3>{children && <p>{children}</p>}</div>
);

function Dolly({ src, alt, caption, children }) {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  return (
    <figure className="tr-dolly" ref={ref} data-reveal>
      <div className="tr-dolly__frame">
        <img src={`${A}${src}`} alt={alt} loading="lazy" style={{ "--z": 1.12 - p * 0.12, "--y": `${(0.5 - p) * 24}px` }} />
        {children}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Cover() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  return (
    <section id="cover" className="cv2" ref={ref} aria-labelledby="cover-h">
      <div className="cv2__room">
       <div className="cv2__zoom" style={{ "--z": 1.1 + p * 0.06 }}>
        <img src={`${A}showroom.webp`} alt="A minimal brand space: a backlit sage-to-blue wall, a screen showing a 3D store model, a chair, a pouf and a frosted totem." />
        <div className="cv2__wall">
          <span className="cv2__logo"><i aria-hidden="true" />{NAME}</span>
          <h1 id="cover-h">Plan how people move through a space, before it's built</h1>
          <dl className="cv2__meta">
            <div><dt>Designer</dt><dd>Suhani Rajoria</dd></div>
            <div><dt>Role</dt><dd>Product design, solo</dd></div>
            <div><dt>Type</dt><dd>B2B SaaS, web app</dd></div>
            <div><dt>Year</dt><dd>2026</dd></div>
          </dl>
        </div>
        <div className="cv2__totem" aria-hidden="true">
          <i />
          <b>{NAME}</b>
          <span>Spatial experience platform</span>
          <ul><li>Stores</li><li>Offices</li><li>Clinics</li><li>Hotels</li><li>Venues</li></ul>
          <em>2026</em>
        </div>
       </div>
      </div>
      <a className="cv2__demo" href={DEMO} target="_blank" rel="noreferrer">Open the live prototype ↗</a>
    </section>
  );
}

/* Entrance: what it is, and the live model before anything else */
function Entrance() {
  return (
    <section id="entrance" className="pt pt--entrance" aria-labelledby="entrance-h">
      <W>
        <div className="en" data-reveal>
          <h2 id="entrance-h"><b>{NAME}</b> is a shared workspace where the people who design a physical space plan it together, <mark>walk the visit before it's built</mark>, and check it after it opens.</h2>
          <p>Stores, offices, clinics and hotels are designed by specialists who each work in their own tool. Problems between their work show up on site, in the last week. I designed one model they all work on, with a visitor who walks through it and shows where the layers clash.</p>
        </div>
      </W>
      <Stage>
        <W>
          <Sub title="Lift the layers yourself">A live 3D model built for this case study. Drag the slider to separate the layers; the labels show who works on each one.</Sub>
          <div className="w3d-wrap" data-reveal>
            <Suspense fallback={<div className="w3d" />}><World3D /></Suspense>
          </div>
        </W>
      </Stage>
    </section>
  );
}

/* 01 */
function Problem() {
  return (
    <Part id="problem" n={1} label="The problem" title="Five specialists shape one space. Nobody sees the visit until opening week."
      intro="A store, an office floor, a hospital wing or a hotel lobby is designed by a handful of specialists. Each owns one layer and works in a tool made for that layer. The expensive problems sit between two layers, and they show up late.">
      <W>
        <div className="pin" data-reveal>
          <img src={`${A}before-apart.webp`} alt="Five designers at separate desks in a dim studio, each in their own tool." loading="lazy" />
          {[["Spatial designer", "Floor plan in CAD", 16, 50, 6, 18], ["Content designer", "Films in a video editor", 38, 37, 30, 8], ["Technical designer", "Light and sound in show control", 60, 34, 54, 12], ["Producer", "Budget in a spreadsheet", 80, 66, 66, 84], ["Experience designer", "The visit on sticky notes", 89, 28, 76, 4]].map(([who, what, px, py, tx, ty], i) => (
            <div key={who} className="pin__item" style={{ "--px": `${px}%`, "--py": `${py}%`, "--tx": `${tx}%`, "--ty": `${ty}%`, "--i": i }}>
              <span className="pin__dot" />
              <svg className="pin__line" aria-hidden="true"><line x1={`${px}%`} y1={`${py}%`} x2={`${tx + 8}%`} y2={`${ty + 6}%`} /></svg>
              <div className="pin__tag"><b>{who}</b><span>{what}</span></div>
            </div>
          ))}
          <p className="pin__cap">Five people, five tools. None of them shows the visit.</p>
        </div>
      </W>
      <W className="beat">
        <Sub title="What the research says">Desk research: recent studies on noise and attention, construction reports on late changes, and work on measuring how people use stores.</Sub>
        <CaseFile />
      </W>
      <W className="beat">
        <Sub title="What install week looks like">Click the pins. Each problem sits between two layers.</Sub>
        <Hotspots
          src={`${A}before-install.webp`}
          alt="The store at night during installation, with ladders, cables, floor tape and a spotlight on a display."
          caption="Concept render. Each problem sits between two layers, and each one is found on site."
          spots={[
            { x: 70, y: 30, title: "A spotlight washes out the screen", body: "Lights were aimed in the lighting plan. The screen was placed in the content plan. Nobody saw both together.", layers: "Light and content" },
            { x: 46, y: 80, title: "The queue crosses the main walkway", body: "Floor tape goes down on site, after the layout is final. Queue space was never planned.", layers: "Visitor flow and space" },
            { x: 77, y: 44, title: "Counters narrow the route", body: "Each counter fits the plan. Together they leave less room than a wheelchair needs.", layers: "Space and access" },
            { x: 19, y: 40, title: "A four-minute film in a 90-second room", body: "The film was edited to tell the full story. Visitors walk past before the product appears.", layers: "Content and visitor flow" },
          ]}
        />
      </W>
      <W className="beat">
        <Sub title="A change costs more every week, and clashes are found at the worst time" />
        <CostCurve />
      </W>
      <W className="beat">
        <Sub title="Every tool is good at one layer. None joins them." />
        <Landscape />
      </W>
    </Part>
  );
}

/* 02 */
function Model() {
  return (
    <Part id="model" n={2} label="The model" title="Put every layer on one model, and run a visitor through it."
      intro="The clock is a visitor. Press play and they walk through the space. When they reach a spot where two layers don't work together, the team sees it at that second, in that place.">
      <W>
        <Sub title="Six roles, one shared model">Everyone works on the same model, but only edits their own layer.</Sub>
        <Team />
      </W>
      <W className="beat">
        <Sub title="The model is the main room. Everything else opens off it.">I drew the product's structure as a floor plan, because that is how the people using it think. Hover a room to see what's inside.</Sub>
        <FloorIA />
      </W>
    </Part>
  );
}

/* 03 */
function Walk() {
  const [live, setLive] = useState(false);
  return (
    <Part id="walk" n={3} label="The walk" title="Press play. A visitor walks the store, second by second."
      intro="The model sits in the middle. Layers on the left, the visit on the right, one timeline underneath. Every clash appears at the second and the spot where it happens, and goes to one owner.">
      <Stage className="is-tall">
        <Exploded />
        <div className="tr-wrap"><Sub title="Walk the visit">Scroll, and one visitor walks the store from the door to the exit.</Sub></div>
        <Corridor />
      </Stage>
      <W className="beat">
        <Sub title="Try it, as one visitor, a crowd, or on the accessible route">The full prototype runs here. Space plays the visit; drag the timeline to move through it.</Sub>
        <div className="tr-demo" data-reveal>
          {live ? (
            <iframe src={DEMO} title={`${NAME} live prototype`} loading="lazy" />
          ) : (
            <button className="tr-demo__start" onClick={() => setLive(true)}>
              <img src={`${A}frame-budget.webp`} alt="" />
              <span className="tr-demo__play"><b>▶</b>Start the prototype<small>Runs in this page. Nothing to install.</small></span>
            </button>
          )}
        </div>
        <div className="beat"><Deck /></div>
      </W>
      <W className="beat">
        <Sub title="Every clash goes to one owner, with the reason attached">An issue carries everything that person needs, so they don't have to ask anyone.</Sub>
        <IssueAnatomy />
      </W>
      <W className="beat">
        <Sub title="Three levels, so the team knows what can wait" />
        <Severity />
      </W>
      <W className="beat">
        <Sub title="How work moves between people">Three flows drawn as metro lines. Interchanges are where one person hands work to another.</Sub>
        <MetroFlows />
      </W>
      <W className="beat">
        <Sub title="When things don't go to plan" />
        <EdgeFloat />
      </W>
    </Part>
  );
}

const DECISIONS = [
  { t: "A model you read, not a 3D editor", considered: ["Full 3D editor", "2D floor plan only"], chose: "Import the real model from CAD and put layers on top.", why: "Everyone recognises a model. Only spatial designers read plans easily. Editing walls stays in CAD, where it already happens.", cost: "You can't move walls here; changes come back through a new import." },
  { t: "One owner per issue", considered: ["Send to the whole team", "Producer sorts everything"], chose: "Send each issue to the owner of the layer, who can bring others in.", why: "Sending everything to everyone creates noise nobody acts on.", cost: "If the rule picks the wrong owner, the fix waits. Reassigning takes one step." },
  { t: "Estimates as ranges", considered: ["One predicted number", "Hide estimates"], chose: "A range with a confidence level and a reason on every flag.", why: "One number looks more certain than the model is. A range keeps the team's judgement in charge.", cost: "Ranges are slower to compare at a glance." },
];

/* 04 */
function Exit() {
  return (
    <Part id="exit" n={4} label="Exit" title="Real visits flow back into the same model."
      intro="Door counts and ceiling sensors send anonymous totals back to the model. The operator sees where real visits differ from the plan, and the team can change a layer and test again. Nobody is tracked as an individual, and the product says so on screen.">
      <W>
        <Dolly src="planned-vs-real.webp" alt="The same rooms split in two: the planned path on the left, real visitors and their paths on the right." caption="Planned path on the left. The real visit, from anonymous ceiling counts, on the right. Concept render." />
      </W>
      <W className="beat">
        <Sub title="Planned against real, zone by zone">Time spent per area (illustrative).</Sub>
        <div data-reveal><StayBars rows={[["Arrival", 75, 40], ["Discovery", 90, 20], ["Interactive", 240, 310], ["Showcase", 100, 85]]} /></div>
      </W>
      <Stage>
        <W>
          <Sub title="Trade-offs: design decisions and reasoning">What I chose, what I turned down, and what each choice costs.</Sub>
          <Tradeoffs items={DECISIONS} />
        </W>
      </Stage>
      <W className="beat">
        <Sub title="Where AI fits, and where it stops">The AI estimates. People decide.</Sub>
        <AiRules />
      </W>
      <W className="beat">
        <p className="tr-next" data-reveal><b>Next:</b> calls with spatial and retail designers about install week, then a usability test of the prototype with two of them.</p>
      </W>
    </Part>
  );
}
