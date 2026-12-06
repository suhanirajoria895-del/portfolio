import { useEffect, useRef, useState } from "react";
import { useStickyProgress } from "./Blocks.jsx";

/* Spatial, scroll-driven views of the product: the screen pulled apart into layers,
   a walk down a corridor of moments, a deck of screens, and a cursor tilt. */

const A = "/work/spatial/";
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* Cursor tilt: spread onto any element. */
export function useTilt(max = 8) {
  const onMouseMove = (e) => {
    if (reduced()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ty", `${x * max}deg`);
    el.style.setProperty("--tx", `${-y * max}deg`);
  };
  const onMouseLeave = (e) => { e.currentTarget.style.setProperty("--ty", "0deg"); e.currentTarget.style.setProperty("--tx", "0deg"); };
  return { onMouseMove, onMouseLeave };
}

/* ── The main screen, toured: a camera moves to each part in turn ── */
const STOPS = [
  { cx: 50, cy: 50, s: 1, t: "The main screen", d: "One model in the middle, layers on the left, the visit on the right, one timeline underneath." },
  { cx: 42, cy: 44, s: 1.5, t: "The space, as one model", d: "A 3D model of the real store, so everyone recognises it. Zones, issues and the visitor's path sit on top of it." },
  { cx: 10, cy: 68, s: 2.6, t: "Layers you switch on", d: "Each layer has one owner. Sound, the accessible route and the crowd appear only when you need them." },
  { cx: 88, cy: 40, s: 2.2, t: "What the visitor sees and hears", d: "At this second: what is on screen, the sound level, the light. Below it, the selected issue with its reason and owner." },
  { cx: 82, cy: 4, s: 2.8, t: "Working together, live", d: "Teammates' avatars, comments and sharing sit in the top bar. Live cursors on the model show who is working where." },
  { cx: 60, cy: 89, s: 1.9, t: "One playhead for every layer", d: "Zone, content, sound and light move together. Diamonds mark issues; space plays the visit." },
];
export function Exploded() {
  const ref = useRef(null);
  const p = useStickyProgress(ref);
  const i = Math.min(STOPS.length - 1, Math.floor(p * STOPS.length));
  const raw = STOPS[i];
  const lim = 50 / raw.s; // keep the frame filled: never pan past the image edge
  const st = { ...raw, cx: clamp(raw.cx, lim, 100 - lim), cy: clamp(raw.cy, lim, 100 - lim) };
  return (
    <div className="tour" ref={ref}>
      <div className="tour__pin">
        <div className="tour__frame">
          <img src={`${A}screen-visit.webp`} alt="The main screen of the product." style={{ transformOrigin: `${st.cx}% ${st.cy}%`, transform: `translate(${50 - st.cx}%, ${50 - st.cy}%) scale(${st.s})` }} />
          <div className="tour__vignette" aria-hidden="true" />
        </div>
        <div className="tour__cap" key={i}>
          <span>{String(i + 1).padStart(2, "0")} / {String(STOPS.length).padStart(2, "0")}</span>
          <h3>{st.t}</h3>
          <p>{st.d}</p>
          <div className="tour__dots" aria-hidden="true">{STOPS.map((x, j) => <i key={x.t} className={j === i ? "is-on" : ""} />)}</div>
        </div>
      </div>
    </div>
  );
}

/* ── Walk the visit: a visitor crosses the store model as you scroll ── */
const PATH = [[200, 662, 0], [330, 640, 30], [430, 602, 50], [430, 602, 90], [640, 560, 130], [640, 560, 220], [700, 610, 250], [700, 610, 290], [860, 522, 320], [1030, 452, 350], [1030, 452, 520], [1100, 540, 545], [1100, 540, 610], [1330, 420, 640], [1330, 420, 720], [1505, 436, 760]];
const ISSUES = [
  { t: 220, x: 657, y: 470, sev: "urgent", title: "Film is longer than the stay", d: "The film runs 4:00; people stay 1 to 2 minutes here.", who: "Content designer" },
  { t: 260, x: 800, y: 430, sev: "urgent", title: "Sound bleeds into the quiet zone", d: "About 66 dB reaches the film area; the target is 62.", who: "Technical designer" },
  { t: 320, x: 858, y: 545, sev: "critical", title: "Accessible route is blocked", d: "A plinth leaves 0.8 m; the route needs 0.9 m.", who: "Spatial designer" },
  { t: 440, x: 1060, y: 462, sev: "watch", title: "Queue blocks the main path", d: "At peak, about 9 people wait for 4 places.", who: "Experience designer" },
  { t: 600, x: 1205, y: 488, sev: "watch", title: "Device added after budget lock", d: "A floor projector needs power and a quote.", who: "Producer" },
  { t: 680, x: 1300, y: 300, sev: "watch", title: "Spotlights wash out a screen", d: "Re-aim the spots 15° down.", who: "Technical designer" },
];
const VW = 1672, VH = 941, LEN = 760;
const at = (t) => {
  for (let k = 1; k < PATH.length; k++) {
    const [ax, ay, at0] = PATH[k - 1], [bx, by, bt] = PATH[k];
    if (t <= bt) { const f = bt === at0 ? 1 : (t - at0) / (bt - at0); return [ax + (bx - ax) * f, ay + (by - ay) * f]; }
  }
  return PATH[PATH.length - 1];
};
const zoneOf = (t) => (t < 100 ? "Arrival" : t < 300 ? "Discovery" : t < 620 ? "Interactive" : "Showcase");
export function Corridor() {
  const ref = useRef(null);
  const p = useStickyProgress(ref);
  const t = reduced() ? LEN : Math.round(clamp((p - 0.04) / 0.92) * LEN);
  const [vx, vy] = at(t);
  const walked = [...PATH.filter((w) => w[2] <= t).map(([x, y]) => `${x},${y}`), `${vx},${vy}`].join(" ");
  const seen = ISSUES.filter((x) => x.t <= t);
  const last = seen[seen.length - 1];
  return (
    <div className="cor" ref={ref}>
      <div className="cor__pin">
        <div className="cor__stage">
          <img src={`${A}model.webp`} alt="A 3D cutaway of the store with four zones, from the entrance on the left to the showcase on the right." />
          <svg viewBox={`0 0 ${VW} ${VH}`} className="cor__svg" aria-hidden="true">
            <polyline points={PATH.map(([x, y]) => `${x},${y}`).join(" ")} className="cor__ghost" />
            <polyline points={walked} className="cor__walked" />
            {seen.map((x) => <circle key={x.title} cx={x.x} cy={x.y} r="14" className={`cor__pinpt is-${x.sev} ${x === last ? "is-last" : ""}`} />)}
            <circle cx={vx} cy={vy} r="30" className="cor__halo" />
            <circle cx={vx} cy={vy} r="11" className="cor__me" />
          </svg>
          {last && (
            <div className="cor__card" key={last.title} style={{ left: `${(last.x / VW) * 100}%`, top: `${(last.y / VH) * 100}%` }}>
              <span className={`sev is-${last.sev}`}>{last.sev === "critical" ? "▲" : last.sev === "urgent" ? "◆" : "○"} {last.sev[0].toUpperCase() + last.sev.slice(1)}</span>
              <b>{last.title}</b>
              <p>{last.d}</p>
              <em>To: {last.who}</em>
            </div>
          )}
        </div>
        <div className="cor__hud">
          <span className="cor__clock">{fmt(t)}</span>
          <span className="cor__zone">{zoneOf(t)}</span>
          <span className="cor__count">{seen.length} of {ISSUES.length} issues found</span>
        </div>
        <div className="cor__bar" aria-hidden="true">
          {ISSUES.map((x) => <i key={x.title} className={`is-${x.sev}`} style={{ left: `${(x.t / LEN) * 100}%` }} />)}
          <b style={{ left: `${(t / LEN) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/* ── Two product views as a deck of screens in space ── */
const DECK = [
  ["screen-plan.webp", "Plan", "Each element on the model shows its owner, its status and what Plenum predicts for it. The schedule flags a device that arrives after install starts."],
  ["screen-crowd.webp", "A crowd", "At 120 visitors an hour the same model fills with people. The selected issue keeps its reason, its range and one owner."],
  ["screen-after.webp", "After opening", "Anonymous counts show the real path and the real stay per zone next to what was predicted. A gap gets a reason and an owner."],
];
export function Deck() {
  const [o, setO] = useState(0);
  const tilt = useTilt(6);
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => setO((v) => (v + 1) % DECK.length), 5000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="dk" data-reveal>
      <div className="dk__stage" {...tilt}>
        {DECK.map(([src, t, d], j) => (
          <button key={src} className={`dk__card ${o === j ? "is-front" : "is-back"}`} onClick={() => setO(j)} aria-label={`Show ${t}`} aria-pressed={o === j}>
            <img src={`${A}${src}`} alt={`${t}. ${d}`} loading="lazy" />
          </button>
        ))}
      </div>
      <div className="dk__text" key={o}>
        <span>{o + 1} / {DECK.length}</span>
        <h4>{DECK[o][1]}</h4>
        <p>{DECK[o][2]}</p>
        <div className="dk__dots">{DECK.map(([, t], j) => <button key={t} aria-pressed={o === j} onClick={() => setO(j)}>{t}</button>)}</div>
      </div>
    </div>
  );
}
