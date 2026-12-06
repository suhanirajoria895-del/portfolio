import { lazy, Suspense, useMemo, useRef, useState } from "react";
import { useActiveId, useRevealAll } from "../cosell/hooks.js";
import { Hotspots, StayBars, useScrollProgress } from "./Visuals.jsx";
import SystemMap from "./SystemMap.jsx";
import { CostCurve, FloorIA, MetroFlows } from "./UX.jsx";
import { Exploded, Corridor, Deck } from "./Space3D.jsx";
import CaseFile from "./CaseFile.jsx";
import FlowPath from "./FlowPath.jsx";
import {
  Stage, Head, Glance, Collage, FiveW, Goals, FieldNotes, Landscape, FindingsMap,
  LayerFan, Team, IssueAnatomy, Severity, EdgeFloat, Tradeoffs, AiRules, Access,
} from "./Blocks.jsx";
const World3D = lazy(() => import("./World3D.jsx"));

const A = "/work/spatial/";
const NAME = "Plenum";
const DEMO = "/work/spatial/live/index.html";

const PARTS = [
  ["cover", "Cover"],
  ["tools", "Problem"],
  ["wrong", "Research"],
  ["layers", "Idea"],
  ["walk", "Main screen"],
  ["fixes", "Issue flow"],
  ["build", "Structure"],
  ["calls", "Decisions"],
  ["after", "After launch"],
];

export default function CaseStudy() {
  useRevealAll();
  const ids = useMemo(() => PARTS.map(([id]) => id), []);
  const active = useActiveId(ids);
  return (
    <div className="tr">
      <aside className="tr-dir" aria-label="Sections">
        <a href="/#projects" className="tr-back">← All work</a>
        <div className="tr-dir__brand"><span className="tr-mark" aria-hidden="true" />{NAME}</div>
        <nav>
          <ol className="tr-lift">
            {PARTS.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a></li>
            ))}
          </ol>
        </nav>
      </aside>
      <main>
        <Cover />
        <Glance />
        <div className="flow">
          <FlowPath />
          <Problem />
          <Research />
          <Idea />
          <MainScreen />
          <IssueFlow />
          <Structure />
          <Decisions />
          <After />
        </div>
        <footer className="tr-foot">
          <p>People, brands and numbers in this case study are illustrative. Concept renders were generated for this project; photos of real spaces are from Unsplash.</p>
          <a href="/#projects">← Back to all work</a>
        </footer>
      </main>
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

/* 01 */
function Problem() {
  return (
    <Part id="tools" n={1} label="Problem" title="Five specialists shape one space. Nobody sees the visit until opening week."
      intro="A store, an office floor, a hospital wing or a hotel lobby is designed by a handful of specialists. Each owns one layer of the space and works in a tool made for that layer. Nobody's tool shows what a visitor will actually see, hear and walk past.">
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
      <W className="beat"><Collage /></W>
      <W className="beat">
        <Sub title="Who, what, where, when, and why it breaks" />
        <FiveW />
      </W>
      <W className="beat"><Goals /></W>
    </Part>
  );
}

/* 02 */
function Research() {
  return (
    <Part id="wrong" n={2} label="Research" title="The expensive problems sit between two layers, and they show up late."
      intro="I started with desk research: recent studies on noise and attention, construction reports on late changes, and work on measuring how people use stores. I also looked at the tools teams already use. Three findings shaped the product.">
      <W><CaseFile /></W>
      <W className="beat">
        <Sub title="Clashes live between layers, so reviews of one layer miss them">Typical clashes I collected from the research, and why each one slips through.</Sub>
        <FieldNotes />
      </W>
      <W className="beat">
        <Sub title="A change costs more every week, and clashes are found at the worst time" />
        <CostCurve />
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
        <Sub title="Every tool is good at one layer. None joins them." />
        <Landscape />
      </W>
      <W className="beat">
        <Sub title="From findings to design decisions" />
        <FindingsMap />
      </W>
    </Part>
  );
}

/* 03 */
function Idea() {
  return (
    <Part id="layers" n={3} label="Idea" title="Put every layer on one model, and run a visitor through it."
      intro="The clock is a visitor. Press play and they walk through the space. When they reach a spot where two layers don't work together, the team sees it at that second, in that place.">
      <W className="beat">
        <Sub title="Five layers, five owners">Each layer belongs to one person. The visitor is the only thing that crosses all of them.</Sub>
        <LayerFan />
      </W>
      <Stage>
        <W>
          <Sub title="Lift the layers yourself">A live 3D version built for this case study. Drag the slider to separate the layers; the labels show who is working where.</Sub>
          <div className="w3d-wrap" data-reveal>
            <Suspense fallback={<div className="w3d" />}><World3D /></Suspense>
          </div>
        </W>
      </Stage>
      <W className="beat">
        <Sub title="Six roles, one shared model">Everyone works on the same model, but only edits their own layer.</Sub>
        <Team />
      </W>
      <W className="beat">
        <Sub title="How the whole system connects">Hover a part to see what it feeds. The dashed line is the loop back from real visits.</Sub>
        <SystemMap />
      </W>
    </Part>
  );
}

/* 04 */
function MainScreen() {
  const [live, setLive] = useState(false);
  return (
    <Part id="walk" n={4} label="Main screen" title="Press play. A visitor walks the store, second by second."
      intro="The model sits in the middle. Layers on the left, the visit on the right, one timeline underneath. Scroll and the camera moves through each part.">
      <Stage className="is-tall">
        <Exploded />
        <div className="tr-wrap"><Sub title="Walk the visit">Scroll, and one visitor walks the store from the door to the exit. Each issue appears at the second and the spot where it happens.</Sub></div>
        <Corridor />
      </Stage>
      <W className="beat">
        <Sub title="Try it">The full prototype, running here. Space plays the visit; drag the timeline to move through it. Plan and After opening are at the top.</Sub>
        <div className="tr-demo" data-reveal>
          {live ? (
            <iframe src={DEMO} title={`${NAME} live prototype`} loading="lazy" />
          ) : (
            <button className="tr-demo__start" onClick={() => setLive(true)}>
              <img src={`${A}screen-crowd.webp`} alt="" />
              <span className="tr-demo__play"><b>▶</b>Start the prototype<small>Runs in this page. Nothing to install.</small></span>
            </button>
          )}
        </div>
      </W>
    </Part>
  );
}

/* 05 */
function IssueFlow() {
  return (
    <Part id="fixes" n={5} label="Issue flow" title="Every clash goes to one owner, with the reason attached."
      intro="Finding a clash is only useful if the right person fixes it. An issue carries everything that person needs, so they don't have to ask anyone.">
      <W>
        <Sub title="Anatomy of an issue" />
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
    </Part>
  );
}


/* 06 */
function Structure() {
  return (
    <Part id="build" n={6} label="Structure" title="The model is the main room. Everything else opens off it."
      intro="I drew the product's structure as a floor plan, because that is how the people using it think. Hover a room to see what's inside.">
      <W><FloorIA /></W>
      <W className="beat">
        <Sub title="Two more ways to walk the visit">Switch from one visitor to a crowd, or turn on the accessible route.</Sub>
        <Deck />
      </W>
      <W className="beat">
        <Sub title="Edge cases">What the product does when things don't go to plan.</Sub>
        <EdgeFloat />
      </W>
    </Part>
  );
}

const DECISIONS = [
  { t: "A model you read, not a 3D editor", considered: ["Full 3D editor", "2D floor plan only"], chose: "Import the real model from CAD and put layers on top.", why: "Everyone recognises a model. Only spatial designers read plans easily. Editing walls stays in CAD, where it already happens.", cost: "You can't move walls here; changes come back through a new import." },
  { t: "One playhead for every layer", considered: ["A separate view per layer", "A list of issues"], chose: "A timeline under the model that moves every layer together.", why: "A clash only exists at a moment. Moving through time makes that moment visible to everyone.", cost: "Less room for the model on small laptops." },
  { t: "One owner per issue", considered: ["Send to the whole team", "Producer sorts everything"], chose: "Send each issue to the owner of the layer, who can bring others in.", why: "Sending everything to everyone creates noise nobody acts on.", cost: "If the rule picks the wrong owner, the fix waits. Reassigning takes one step." },
  { t: "Estimates as ranges", considered: ["One predicted number", "Hide estimates"], chose: "A range with a confidence level and a reason on every flag.", why: "One number looks more certain than the model is. A range keeps the team's judgement in charge.", cost: "Ranges are slower to compare at a glance." },
  { t: "Severity in words, not only colour", considered: ["Coloured pins only"], chose: "Watch, urgent and critical as words, shapes and colours.", why: "Pins sit on a busy model and have to work for colour-blind people and on bright screens.", cost: "Pins take a little more space." },
];

/* 07 */
function Decisions() {
  return (
    <Part id="calls" n={7} label="Decisions" title="Trade-offs: design decisions and reasoning"
      intro="What I chose, what I turned down, and what each choice costs.">
      <Stage>
        <W><Tradeoffs items={DECISIONS} /></W>
      </Stage>
      <W className="beat">
        <Sub title="Where AI fits, and where it stops">The AI estimates. People decide.</Sub>
        <AiRules />
      </W>
      <W className="beat">
        <Sub title="Accessible in the space, and in the tool" />
        <Access />
      </W>
    </Part>
  );
}

/* 08 */
function After() {
  return (
    <Part id="after" n={8} label="After launch" title="Real visits flow back into the same model."
      intro="Door counts and ceiling sensors send anonymous totals back to the model. The operator sees where real visits differ from the plan, and the team can change a layer and test again. Nobody is tracked as an individual, and the product says so on screen.">
      <W>
        <Dolly src="planned-vs-real.webp" alt="The same rooms split in two: the planned path on the left, real visitors and their paths on the right." caption="Planned path on the left. The real visit, from anonymous ceiling counts, on the right. Concept render." />
      </W>
      <W className="beat">
        <Sub title="Planned against real, zone by zone">Time spent per area (illustrative).</Sub>
        <div data-reveal><StayBars rows={[["Arrival", 75, 40], ["Discovery", 90, 20], ["Interactive", 240, 310], ["Showcase", 100, 85]]} /></div>
      </W>
      <W className="beat">
        <Sub title="What happens next" />
        <ol className="stops" data-reveal>
          <li><span>Measure</span><b>Is it working?</b><p>How many issues are found before install. How long an issue waits for an owner. How often teams re-test after a change.</p></li>
          <li><span>Watch</span><b>What could go wrong</b><p>Wrong estimates lose trust fast. CAD files differ a lot between studios. It's one more tool for busy teams.</p></li>
          <li><span>Next</span><b>Test it with real teams</b><p>Calls with spatial and retail designers about install week, then a usability test of the prototype with two of them.</p></li>
        </ol>
      </W>
    </Part>
  );
}
