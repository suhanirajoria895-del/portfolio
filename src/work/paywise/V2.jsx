import { useState } from "react";
import { ArrowRight, BadgeCheck, Hourglass, DoorClosed, PhoneCall, Check } from "lucide-react";
import { PwMark } from "./demo/screens.jsx";

/*
 * Second pass on the Paywise case study, in the same visual approach as CoSell's V2:
 * a poster cover, before/after storyboards, a framing block, the pause designed against the scam script,
 * and a brand band. Illustrations in /work/paywise/v2/ are generated in ChatGPT
 * (prompts: design-assets/case-study-image-prompts.md). Until a file exists, its slot shows a placeholder.
 */

const V = "/work/paywise/v2/";
const DEMO = "/work/paywise/demo/";

/** An illustration slot that shows a labelled placeholder until the generated image is added. */
function Art({ name, alt = "", className = "", label }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return (
      <div className={`pw2-ph ${className}`} role="img" aria-label={alt || "Illustration coming soon"}>
        <span>{label || name}</span>
      </div>
    );
  }
  return <img className={className} src={`${V}${name}.webp`} alt={alt} loading="lazy" onError={() => setMissing(true)} />;
}

/* ───────── poster cover ───────── */

export function Poster() {
  return (
    <section className="pw2-poster" aria-labelledby="pw2-title">
      <div className="pw2-poster__top rk-mono">
        <span>Case study 02 · Payment safety</span>
        <span>UPI · India · 2026</span>
      </div>
      <h1 id="pw2-title" className="pw2-poster__word">
        Pay<span className="pw2-ring" aria-hidden="true"><i /></span>wise
      </h1>
      <div className="pw2-poster__row">
        <p className="pw2-poster__line">
          A <b>10-second pause</b> inside the UPI apps people already use. Only when a payment looks like a scam.
        </p>
        <Art name="pw-x2" className="pw2-poster__art" label="Cover image · pw-x2" alt="A younger hand gently stops an older hand before it presses pay" />
        <a className="pw2-poster__btn" href={DEMO} target="_blank" rel="noreferrer">Try the prototype <ArrowRight size={16} /></a>
      </div>
    </section>
  );
}

/* ───────── storyboards ───────── */

const BEFORE = [
  ["pw-b1", "4:10 PM", "A video call from someone dressed as police. Her name is \"linked to a case\"."],
  ["pw-b2", "5:30 PM", "She is told to stay on the call and tell no one, not even her son."],
  ["pw-b3", "6:45 PM", "\"Transfer it for verification.\" One click and the money is gone."],
  ["pw-b4", "9:00 PM", "The call ends. Nobody knew until it was too late."],
];
const AFTER = [
  ["pw-a1", "6:45 PM", "Same payment. Paywise pauses it for 10 seconds and says why."],
  ["pw-a2", "6:46 PM", "One click calls Rohan, someone outside the scam call."],
  ["pw-a3", "6:50 PM", "Rohan recognises the script. She cancels. Nothing left her account."],
  ["pw-a4", "Next week", "Paywise is invisible again. Normal payments stay as fast as before."],
];

export function Storyboard({ which = "before" }) {
  const panels = which === "before" ? BEFORE : AFTER;
  return (
    <figure className={`pw2-story is-${which}`} data-reveal>
      <p className="pw2-story__label rk-mono">{which === "before" ? "Before · one afternoon" : "After · the same afternoon"}</p>
      <ol className="pw2-story__grid">
        {panels.map(([img, time, cap], i) => (
          <li key={img} style={{ "--i": i }}>
            <Art name={img} label={`Panel · ${img}`} />
            <p className="pw2-story__time">{time}</p>
            <p className="pw2-story__cap">{cap}</p>
          </li>
        ))}
      </ol>
      <figcaption className="rk-note">
        {which === "before"
          ? "Illustrated scenario based on the digital-arrest script in the research. Sunita is an archetype, not a participant."
          : "Each step maps to a screen in the prototype."}
      </figcaption>
    </figure>
  );
}

/* ───────── framing ───────── */

export function Framing() {
  return (
    <div className="pw2-frame" data-reveal>
      <div className="pw2-frame__grid">
        {[
          ["Who", "People who pay by UPI every day, and are targeted by scam calls that last hours."],
          ["What gets in the way", "Authority, urgency and isolation. The caller keeps them scared, rushed and alone."],
          ["Why tools don't fix it", "Today's warnings rate the payee's number. Nothing responds to the pressure on the person paying."],
        ].map(([k, v]) => (
          <div key={k}><p className="rk-mono">{k}</p><p>{v}</p></div>
        ))}
      </div>
      <p className="rk-mono pw2-frame__k">How might we</p>
      <p className="pw2-frame__q">
        Help people stop and think at the moment a scam pushes them to pay, <em>without slowing down</em> the thousands of normal
        payments they make?
      </p>
      <ul className="pw2-goals" aria-label="Design goals">
        {[["Zero change", "for normal payments"], ["10 seconds", "only when it looks wrong"], ["One click", "to someone outside the call"]].map(([a, b]) => (
          <li key={a}><b>{a}</b><span>{b}</span></li>
        ))}
      </ul>
      <p className="rk-note">Design goals I set for the concept. Targets, not measured results.</p>
    </div>
  );
}

/* ───────── designed against the script ───────── */

const LEVERS = [
  {
    id: "authority",
    Icon: BadgeCheck,
    lever: "Authority",
    script: "\"This is the Cyber Cell. You are under investigation.\"",
    move: "A plain fact, not a warning",
    detail: "Police, courts and banks never ask you to move money to clear your name.",
    sheet: { title: "Police never ask for money.", rows: ["No officer can take payment over a call", "\"Digital arrest\" does not exist in law"] },
    status: "proposed",
  },
  {
    id: "urgency",
    Icon: Hourglass,
    lever: "Urgency",
    script: "\"Pay in the next 10 minutes or a warrant is issued.\"",
    move: "A 10-second pause",
    detail: "The countdown gives back the time the caller took away. Normal payments never see it.",
    sheet: { title: "Let's take 10 seconds.", rows: ["Never paid this person", "Much more than you usually send"] },
    status: "built",
  },
  {
    id: "isolation",
    Icon: DoorClosed,
    lever: "Isolation",
    script: "\"Do not tell your family. It will affect the case.\"",
    move: "One question, then one call",
    detail: "\"Has anyone told you to keep this payment secret?\" A yes routes straight to the trusted person.",
    sheet: { title: "Has anyone told you to keep this secret?", rows: ["Yes, call Rohan now", "No, show me why this paused"] },
    status: "proposed",
  },
];

export function AgainstScript() {
  const [i, setI] = useState(1);
  const L = LEVERS[i];
  return (
    <div className="pw2-script" data-reveal>
      <div className="pw2-script__head">
        <Art name="pw-x1" className="pw2-script__art" label="Scam-script illustration · pw-x1" />
        <div>
          <p className="rk-mono">The idea that shaped Paywise</p>
          <h3>Every scam pulls three levers. The pause answers each one.</h3>
          <p className="rk-body">A generic warning says "be careful". Paywise answers the specific pressure the caller is using.</p>
        </div>
      </div>
      <div className="pw2-script__body">
        <div className="pw2-script__tabs" role="tablist" aria-label="Scam levers">
          {LEVERS.map((x, n) => (
            <button key={x.id} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)}>
              <x.Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              <span><b>{x.lever}</b><small>{x.move}</small></span>
            </button>
          ))}
        </div>
        <div className="pw2-script__out" key={L.id}>
          <p className="pw2-script__said"><span className="rk-mono">The caller says</span>{L.script}</p>
          <div className="pw2-sheet" aria-hidden="true">
            <PwMark size={22} />
            <b>{L.sheet.title}</b>
            {L.sheet.rows.map((r, k) => (
              <span key={r} className={L.id === "isolation" && k === 0 ? "pw2-sheet__btn" : "pw2-sheet__row"}>
                {L.id === "isolation" && k === 0 ? <PhoneCall size={13} /> : <Check size={13} />} {r}
              </span>
            ))}
          </div>
          <p className="pw2-script__move"><b>{L.move}.</b> {L.detail}</p>
          <p className={`pw2-tag is-${L.status}`}>{L.status === "built" ? "In the prototype" : "Proposed next, not yet in the prototype"}</p>
        </div>
      </div>
    </div>
  );
}

/* ───────── brand ───────── */

const SWATCHES = [
  ["Paywise blue", "#1B3F8F", "#fff"],
  ["Deep navy", "#122E6E", "#fff"],
  ["Pause amber", "#F5A524", "#16171D"],
  ["Mist", "#E2E9F7", "#122E6E"],
];

export function Brand() {
  return (
    <div className="pw2-brand" data-reveal>
      <div className="pw2-brand__mark">
        <PwMark size={88} light />
        <p className="pw2-brand__word">Paywise</p>
        <ol>
          <li><span>1</span>A shield: protection, not policing</li>
          <li><span>2</span>A tick: most payments pass</li>
          <li><span>3</span>Amber only for the pause</li>
        </ol>
      </div>
      <div className="pw2-brand__type">
        <p className="aa" aria-hidden="true">Aa</p>
        <p className="rk-mono">Plus Jakarta Sans</p>
        <p>Calm, plain and readable at large sizes for older eyes.</p>
      </div>
      <ul className="pw2-brand__sw" aria-label="Palette">
        {SWATCHES.map(([n, hex, ink]) => (
          <li key={n} style={{ background: hex, color: ink }}><b>{n}</b><span>{hex}</span></li>
        ))}
      </ul>
    </div>
  );
}
