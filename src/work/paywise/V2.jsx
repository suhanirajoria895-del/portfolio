import { useState } from "react";
import { ArrowRight, Check, PhoneCall } from "lucide-react";
import { PwMark } from "./demo/screens.jsx";

/*
 * Paywise's own visual world: a scam case file under review. Manila paper, typed labels (<samp>, so the
 * site-wide font rule leaves the typewriter face alone), redacted caller lines, an evidence board, exhibits
 * A–C and stamps. Navy ink, amber only for the pause.
 * Illustrations in /work/paywise/v2/ are generated in ChatGPT (prompts: design-assets/case-study-image-prompts.md).
 * Until a file exists, its slot shows a labelled placeholder.
 */

const V = "/work/paywise/v2/";
const DEMO = "/work/paywise/demo/";

function Art({ name, alt = "", className = "", label }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return (
      <div className={`cf-ph ${className}`} role="img" aria-label={alt || "Illustration coming soon"}>
        <samp>{label || name}</samp>
      </div>
    );
  }
  return <img className={className} src={`${V}${name}.webp`} alt={alt} loading="lazy" onError={() => setMissing(true)} />;
}

/** A rubber stamp. */
const Stamp = ({ children, tone = "amber", className = "" }) => <span className={`cf-stamp is-${tone} ${className}`}>{children}</span>;

/* ───────── cover: the case file ───────── */

export function Poster() {
  return (
    <section className="cf-cover" aria-labelledby="cf-title">
      <div className="cf-cover__tab"><samp>Case file 02</samp></div>
      <div className="cf-cover__sheet">
        <dl className="cf-cover__fields">
          {[["Case", "Digital arrest scams on UPI"], ["Filed", "2026 · India"], ["Reviewed by", "Suhani Rajoria, UX"]].map(([k, v]) => (
            <div key={k}><dt><samp>{k}</samp></dt><dd><samp>{v}</samp></dd></div>
          ))}
        </dl>
        <h1 id="cf-title" className="cf-cover__word">Paywise</h1>
        <p className="cf-cover__line">
          A <mark>10-second pause</mark> inside the UPI apps people already use. Only when a payment looks like a scam.
        </p>
        <a className="cf-cover__btn" href={DEMO} target="_blank" rel="noreferrer">Open the prototype <ArrowRight size={16} /></a>
        <figure className="cf-cover__photo">
          <span className="cf-clip" aria-hidden="true" />
          <Art name="pw-x2" label="Cover image · pw-x2" alt="A younger hand gently stops an older hand before it presses pay" />
          <figcaption><samp>Fig. 1 · the moment before pay</samp></figcaption>
        </figure>
        <Stamp className="cf-cover__stamp">Paused</Stamp>
      </div>
    </section>
  );
}

/* ───────── evidence board (before) / filed report (after) ───────── */

const BEFORE = [
  ["pw-b1", "16:10", "Call received", "A video call from someone dressed as police. Her name is \"linked to a case\"."],
  ["pw-b2", "17:30", "Told to stay silent", "Stay on the call. Tell no one, not even her son."],
  ["pw-b3", "18:45", "Payment made", "\"Transfer it for verification.\" One click and the money is gone."],
  ["pw-b4", "21:00", "Call ends", "Nobody knew until it was too late."],
];
const AFTER = [
  ["pw-a1", "18:45", "Payment paused", "Same payment. Paywise pauses it for 10 seconds and says why."],
  ["pw-a2", "18:46", "Rohan called", "One click calls someone outside the scam call."],
  ["pw-a3", "18:50", "Payment cancelled", "Rohan recognises the script. Nothing left her account."],
  ["pw-a4", "Next week", "Back to normal", "Paywise is invisible again. Normal payments stay as fast as before."],
];

export function Storyboard({ which = "before" }) {
  if (which === "after") return <Filed />;
  return (
    <figure className="cf-board" data-reveal>
      <div className="cf-board__head">
        <samp>Evidence board · one afternoon</samp>
        <Stamp tone="red">Unreported</Stamp>
      </div>
      <svg className="cf-board__string" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M12 9 C 26 22, 30 4, 37 12 S 55 26, 63 11 S 80 4, 88 14" />
      </svg>
      <ol className="cf-board__pins">
        {BEFORE.map(([img, t, what, cap], i) => (
          <li key={img} style={{ "--i": i }}>
            <span className="cf-pin" aria-hidden="true" />
            <div className="cf-polaroid">
              <Art name={img} label={`Exhibit ${i + 1} · ${img}`} />
              <p><samp>{t}</samp> {what}</p>
            </div>
            <p className="cf-board__cap">{cap}</p>
          </li>
        ))}
      </ol>
      <figcaption className="cf-note"><samp>Note:</samp> illustrated scenario based on the digital-arrest script in the research. Sunita is an archetype, not a participant.</figcaption>
    </figure>
  );
}

function Filed() {
  return (
    <figure className="cf-filed" data-reveal>
      <div className="cf-filed__head">
        <samp>Report · the same afternoon, with Paywise</samp>
        <Stamp tone="green">Resolved</Stamp>
      </div>
      <ol className="cf-filed__rows">
        {AFTER.map(([img, t, what, cap], i) => (
          <li key={img} style={{ "--i": i }}>
            <samp className="cf-filed__t">{t}</samp>
            <Art name={img} label={`Panel · ${img}`} />
            <div><b>{what}</b><p>{cap}</p></div>
          </li>
        ))}
      </ol>
      <figcaption className="cf-note"><samp>Note:</samp> each step maps to a screen in the prototype.</figcaption>
    </figure>
  );
}

/* ───────── case summary (framing) ───────── */

export function Framing() {
  return (
    <div className="cf-form" data-reveal>
      <div className="cf-form__head"><samp>Form 1 · Case summary</samp><samp>Page 1 of 1</samp></div>
      <dl className="cf-form__fields">
        {[
          ["Who", "People who pay by UPI every day, targeted by scam calls that last hours."],
          ["What gets in the way", "Authority, urgency and isolation. The caller keeps them scared, rushed and alone."],
          ["Why tools don't fix it", "Today's warnings rate the payee's number. Nothing responds to the pressure on the person paying."],
        ].map(([k, v]) => (
          <div key={k}><dt><samp>{k}</samp></dt><dd>{v}</dd></div>
        ))}
      </dl>
      <div className="cf-form__q">
        <samp>Question for this case</samp>
        <p>How might we help people stop and think at the moment a scam pushes them to pay, <mark>without slowing down</mark> the thousands of normal payments they make?</p>
      </div>
      <div className="cf-form__goals">
        <samp>Targets set (not measured results)</samp>
        <ul>
          {[["Zero change", "for normal payments"], ["10 seconds", "only when it looks wrong"], ["One click", "to someone outside the call"]].map(([a, b]) => (
            <li key={a}><span className="cf-box" aria-hidden="true" /><b>{a}</b> {b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────── exhibits A–C: the pause against the script ───────── */

const LEVERS = [
  {
    id: "A",
    lever: "Authority",
    script: "This is the Cyber Cell. You are under investigation.",
    move: "A plain fact, not a warning",
    detail: "Police, courts and banks never ask you to move money to clear your name.",
    sheet: { title: "Police never ask for money.", rows: ["No officer takes payment over a call", "Banks never ask you to move savings"] },
    status: "proposed",
  },
  {
    id: "B",
    lever: "Urgency",
    script: "Pay in the next 10 minutes or a warrant is issued.",
    move: "A 10-second pause",
    detail: "The countdown gives back the time the caller took away. Normal payments never see it.",
    sheet: { title: "Let's take 10 seconds.", rows: ["Never paid this person", "Much more than you usually send"] },
    status: "built",
  },
  {
    id: "C",
    lever: "Isolation",
    script: "Do not tell your family. It will affect the case.",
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
    <div className="cf-ex" data-reveal>
      <div className="cf-ex__head">
        <div>
          <samp className="cf-ex__k">Finding that shaped Paywise</samp>
          <h3>Every scam pulls three levers. The pause answers each one.</h3>
          <p>A generic warning says "be careful". Paywise answers the specific pressure the caller is using. Open an exhibit.</p>
        </div>
        <Art name="pw-x1" className="cf-ex__art" label="Scam-script illustration · pw-x1" />
      </div>
      <div className="cf-ex__files" role="tablist" aria-label="Exhibits">
        {LEVERS.map((x, n) => (
          <button key={x.id} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)} style={{ "--n": n }}>
            <samp>Exhibit {x.id}</samp>
            <b>{x.lever}</b>
          </button>
        ))}
      </div>
      <div className="cf-ex__sheet" key={L.id}>
        <div className="cf-ex__said">
          <samp>Caller, transcript</samp>
          <p className="cf-redact" tabIndex={0}><span>"{L.script}"</span></p>
          <small>Hover or focus to read the redacted line.</small>
        </div>
        <div className="cf-ex__answer">
          <samp>Paywise answers with</samp>
          <div className="cf-sheet" aria-hidden="true">
            <PwMark size={22} />
            <b>{L.sheet.title}</b>
            {L.sheet.rows.map((r, k) => (
              <span key={r} className={L.id === "C" && k === 0 ? "btn" : "row"}>
                {L.id === "C" && k === 0 ? <PhoneCall size={13} /> : <Check size={13} />} {r}
              </span>
            ))}
          </div>
          <p><b>{L.move}.</b> {L.detail}</p>
          <Stamp tone={L.status === "built" ? "green" : "amber"} className="cf-ex__stamp">{L.status === "built" ? "In prototype" : "Proposed"}</Stamp>
        </div>
      </div>
    </div>
  );
}

/* ───────── brand: an identity card ───────── */

const SWATCHES = [
  ["Paywise blue", "#1B3F8F", "#fff"],
  ["Deep navy", "#122E6E", "#fff"],
  ["Pause amber", "#F5A524", "#16171D"],
  ["Manila", "#EFE5CF", "#122E6E"],
];

export function Brand() {
  return (
    <div className="cf-id" data-reveal>
      <div className="cf-id__card">
        <div className="cf-id__top"><samp>Identity card</samp><samp>No. PW-02</samp></div>
        <div className="cf-id__body">
          <span className="cf-id__mark"><PwMark size={84} light /></span>
          <div>
            <p className="cf-id__word">Paywise</p>
            <dl>
              <div><dt><samp>Mark</samp></dt><dd>A shield with a tick: protection, not policing. Most payments pass.</dd></div>
              <div><dt><samp>Type</samp></dt><dd>Plus Jakarta Sans for the product. A typewriter face only in this case file.</dd></div>
              <div><dt><samp>Rule</samp></dt><dd>Amber appears only when a payment is paused.</dd></div>
            </dl>
          </div>
        </div>
      </div>
      <ul className="cf-id__chips" aria-label="Palette">
        {SWATCHES.map(([n, hex, ink], k) => (
          <li key={n} style={{ background: hex, color: ink, "--r": `${(k - 1.5) * 3}deg` }}><b>{n}</b><samp>{hex}</samp></li>
        ))}
      </ul>
    </div>
  );
}
