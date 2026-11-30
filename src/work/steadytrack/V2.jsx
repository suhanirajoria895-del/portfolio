import { useState } from "react";
import { Bluetooth, Flame, Mic, Play, Moon, Waves } from "lucide-react";

/*
 * Second pass on the SteadyTrack case study, in the same visual approach as CoSell's V2:
 * before/after storyboards, a framing block, the tremor-adaptive app (a 2026 concept), and a brand band.
 * Illustrations in /work/steadytrack/v2/ are generated in ChatGPT
 * (prompts: design-assets/case-study-image-prompts.md). Until a file exists, its slot shows a placeholder.
 */

const V = "/work/steadytrack/v2/";

/** An illustration slot that shows a labelled placeholder until the generated image is added. */
function Art({ name, alt = "", className = "", label }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return (
      <div className={`st2-ph ${className}`} role="img" aria-label={alt || "Illustration coming soon"}>
        <span>{label || name}</span>
      </div>
    );
  }
  return <img className={className} src={`${V}${name}.webp`} alt={alt} loading="lazy" onError={() => setMissing(true)} />;
}

/* ───────── storyboards ───────── */

const BEFORE = [
  ["st-b1", "Monday", "A printed exercise sheet and a rubber ball. She isn't sure she's doing it right."],
  ["st-b2", "Tuesday", "Her hand shakes, the ball rolls away. Nothing tells her if the movement counted."],
  ["st-b3", "Clinic day", "\"How did practice go?\" She tries to remember. The physio hears a filtered story."],
  ["st-b4", "Two weeks on", "The sheet sits on a shelf. The routine has quietly stopped."],
];
const AFTER = [
  ["st-a1", "Monday", "The glove lights up and the app counts her in. A session feels like an invitation."],
  ["st-a2", "Mid-session", "The light shows which finger to move, in time with the beat."],
  ["st-a3", "Clinic day", "Sessions sync, so the physio sees real grip and motion trends."],
  ["st-a4", "Two weeks on", "She shows her family her streak. The rhythm is still going."],
];

export function Storyboard({ which = "before" }) {
  const panels = which === "before" ? BEFORE : AFTER;
  return (
    <figure className={`st2-story is-${which}`}>
      <p className="k">{which === "before" ? "Before · practising alone" : "After · the same week with SteadyTrack"}</p>
      <ol className="st2-story__grid">
        {panels.map(([img, when, cap], i) => (
          <li key={img} style={{ "--i": i }}>
            <Art name={img} label={`Panel · ${img}`} />
            <p className="st2-story__when">{when}</p>
            <p className="st2-story__cap">{cap}</p>
          </li>
        ))}
      </ol>
      <figcaption className="st2-note">
        {which === "before"
          ? "Illustrated scenario built from our interviews. Shanta is a persona, not a participant."
          : "Each step maps to a screen or glove behaviour in the concept."}
      </figcaption>
    </figure>
  );
}

/* ───────── framing ───────── */

export function Framing() {
  return (
    <div className="st2-frame">
      <div className="st2-frame__grid">
        {[
          ["Who", "People with early to mid Parkinson's who practise hand exercises at home, mostly alone."],
          ["What gets in the way", "Tremor and stiffness, repetitive routines, and no one to say whether a movement was right."],
          ["Why tools don't fix it", "Exercise sheets give no feedback. Most apps assume steady hands and small tap targets."],
        ].map(([k, v]) => (
          <div key={k}><p className="k">{k}</p><p>{v}</p></div>
        ))}
      </div>
      <p className="k st2-frame__k">How might we</p>
      <p className="st2-frame__q">
        Make daily hand therapy feel like a rhythm people <span>want to keep</span>, with feedback at home and progress their physio
        can see?
      </p>
      <ul className="st2-goals" aria-label="Design goals">
        {[["One big button", "to start a session"], ["Feedback on the hand", "not only on the screen"], ["Trends for the physio", "not memory"]].map(([a, b]) => (
          <li key={a}><b>{a}</b><span>{b}</span></li>
        ))}
      </ul>
      <p className="st2-note">Design goals for the concept. Targets, not measured results.</p>
    </div>
  );
}

/* ───────── tremor-adaptive app ───────── */

const DAYS = [
  {
    id: "steady",
    label: "Steady day",
    hz: "Tremor low",
    why: "The full home screen: today's session, streak and steadiness.",
  },
  {
    id: "shaky",
    label: "Shaky day",
    hz: "Tremor higher than her usual",
    why: "Targets double in size, secondary stats step back, and buttons need a press-and-hold instead of a tap, so a shake can't trigger them.",
  },
  {
    id: "hard",
    label: "Hard day",
    hz: "Tremor much higher than usual",
    why: "Two choices only: a gentle 5-minute session, or rest. Voice works for both. Resting doesn't break her streak.",
  },
];

function Phone({ day }) {
  return (
    <div className={`st2-ph-phone is-${day}`} aria-hidden="true">
      <div className="st2-ph-phone__bar"><b>9:41</b><span /></div>
      {day !== "hard" && (
        <header className="st2-app-head">
          <span className="av">S</span>
          <div><small>Good morning</small><b>Shanta</b></div>
          <span className="chip"><Bluetooth size={12} /> Glove on</span>
        </header>
      )}
      {day === "hard" ? (
        <div className="st2-app-hard">
          <p>Your hands need it gentle today.</p>
          <span className="big"><Play size={22} /> Gentle 5-min session</span>
          <span className="big alt"><Moon size={22} /> Rest today</span>
          <span className="voice"><Mic size={14} /> Or say "start" or "rest"</span>
        </div>
      ) : (
        <>
          <div className="st2-app-card">
            <small>Today's session</small>
            <b>Open & close · Finger taps</b>
            {day === "steady" && <small>12 min · Level 2</small>}
            <span className={`cta${day === "shaky" ? " hold" : ""}`}>{day === "shaky" ? "Press and hold to start" : "Start session"}</span>
          </div>
          {day === "steady" && (
            <div className="st2-app-row">
              <div><Flame size={14} /><b>6 days</b><small>streak</small></div>
              <div><Waves size={14} /><b>+12%</b><small>steadiness</small></div>
            </div>
          )}
          {day === "shaky" && <p className="st2-app-calm">Shorter today: 8 minutes, slower beat.</p>}
        </>
      )}
    </div>
  );
}

export function Adaptive() {
  const [d, setD] = useState(0);
  const day = DAYS[d];
  return (
    <div className="st2-adapt">
      <div className="st2-adapt__head">
        <div>
          <p className="k">New in the 2026 revision · concept, not tested</p>
          <h2 className="sc__h small">An app that <span>reads the tremor</span> and simplifies itself</h2>
          <p className="sc__p">
            The glove already measures tremor to track progress. The app can use the same reading at the start of each day, so
            the screen gets simpler on the days her hands find hardest.
          </p>
        </div>
        <Art name="st-x1" className="st2-adapt__art" label="Concept illustration · st-x1" />
      </div>
      <div className="st2-adapt__body">
        <div className="st2-adapt__stage"><Phone day={day.id} /></div>
        <div className="st2-adapt__side">
          <div className="st2-adapt__tabs" role="tablist" aria-label="Choose a day">
            {DAYS.map((x, n) => (
              <button key={x.id} type="button" role="tab" aria-selected={n === d} onClick={() => setD(n)}>
                <span className="lvl" style={{ "--n": n }} aria-hidden="true"><i /><i /><i /></span>
                {x.label}
              </button>
            ))}
          </div>
          <p className="st2-adapt__hz"><Waves size={16} /> Glove reading: {day.hz}</p>
          <p className="st2-adapt__why" key={day.id}>{day.why}</p>
          <ul className="st2-adapt__rules">
            <li>Compared with her own usual, never a fixed number.</li>
            <li>She can always switch back to the full screen.</li>
            <li>The physio sees how often hard days happen.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ───────── brand ───────── */

const SWATCHES = [
  ["Night navy", "#0F1B3D", "#fff"],
  ["Beat amber", "#FFB547", "#0F1B3D"],
  ["Sage", "#8FA37E", "#0F1B3D"],
  ["Linen", "#EEF1E7", "#0F1B3D"],
];

export function Brand() {
  return (
    <div className="st2-brand">
      <div className="st2-brand__mark">
        <span className="st2-beat" aria-hidden="true"><i /><i /><i /></span>
        <p className="st2-brand__word">SteadyTrack</p>
        <ol>
          <li><span>1</span>Rings: the beat she moves to</li>
          <li><span>2</span>Amber only for "move now"</li>
          <li><span>3</span>Sage: calm, not clinical</li>
        </ol>
      </div>
      <div className="st2-brand__type">
        <p className="aa" aria-hidden="true">Aa</p>
        <p className="k">Plus Jakarta Sans · Poppins</p>
        <p>Large, round and plain, for low vision and older eyes.</p>
      </div>
      <ul className="st2-brand__sw" aria-label="Palette">
        {SWATCHES.map(([n, hex, ink]) => (
          <li key={n} style={{ background: hex, color: ink }}><b>{n}</b><span>{hex}</span></li>
        ))}
      </ul>
    </div>
  );
}
