import { useEffect, useRef, useState } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 0 → 1 as the element scrolls through the viewport. */
export function useScrollProgress(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (reduced()) { setP(1); return; }
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const v = (vh - r.top) / (vh + r.height);
        setP(Math.min(1, Math.max(0, v)));
      }
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [ref]);
  return p;
}

/** Photo with numbered hotspots; click one to read it. */
export function Hotspots({ src, alt, spots, caption }) {
  const [open, setOpen] = useState(0);
  return (
    <figure className="tl-hot" data-reveal>
      <div className="tl-hot__img">
        <img src={src} alt={alt} loading="lazy" />
        {spots.map((s, i) => (
          <button
            key={s.title}
            className="tl-hot__pin"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-pressed={open === i}
            aria-label={`${i + 1}. ${s.title}`}
            onClick={() => setOpen(i)}
          >{i + 1}</button>
        ))}
      </div>
      <div className="tl-hot__panel" aria-live="polite">
        <p className="tl-label">Found at install week · {open + 1} of {spots.length}</p>
        <h3>{spots[open].title}</h3>
        <p>{spots[open].body}</p>
        <p className="tl-hot__layers">{spots[open].layers}</p>
        <div className="tl-hot__nav">
          {spots.map((s, i) => (
            <button key={s.title} aria-label={`Show ${s.title}`} aria-pressed={open === i} onClick={() => setOpen(i)} />
          ))}
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Five layers that pull apart as you scroll, joined by the visitor path. */
export function LayerStack() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const spread = Math.min(1, Math.max(0, (p - 0.15) / 0.45));
  const layers = [
    ["Budget", "Producer", "#6b6b2a"],
    ["Content", "Content designer", "#c2410c"],
    ["Light", "Technical designer", "#d99a00"],
    ["Sound", "Technical designer", "#2557d6"],
    ["Floor plan", "Spatial designer", "#1f7a8c"],
  ];
  return (
    <div className="tl-stack" ref={ref}>
      <div className="tl-stack__scene" style={{ "--s": spread }}>
        {layers.map(([name, owner, c], i) => (
          <div key={name} className="tl-stack__layer" style={{ "--i": i, "--c": c }}>
            <LayerArt kind={name} c={c} />
            <span className="tl-stack__tag"><b>{name}</b>{owner}</span>
          </div>
        ))}
        <svg className="tl-stack__thread" viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="5" y1="0" x2="5" y2="100" />
        </svg>
      </div>
      <p className="tl-stack__note">Scroll: every layer of the space, stacked on one model and joined by one visitor's path.</p>
    </div>
  );
}

function LayerArt({ kind, c }) {
  const path = "M8,52 C26,52 30,20 52,22 S78,48 92,30";
  return (
    <svg viewBox="0 0 100 70" aria-hidden="true">
      <rect x="2" y="2" width="96" height="66" rx="3" fill="rgba(255,255,255,0.72)" stroke={c} strokeOpacity="0.5" />
      {kind === "Floor plan" && <g stroke="#16171b" strokeWidth="0.8" fill="none"><rect x="8" y="8" width="84" height="54" /><path d="M30 8 V28 M30 42 V62 M58 8 V30 M58 40 V62 M78 62 V46" /></g>}
      {kind === "Sound" && <g fill="none" stroke={c}>{[6, 12, 18, 24].map((r) => <circle key={r} cx="64" cy="20" r={r} strokeOpacity={1 - r / 30} />)}</g>}
      {kind === "Light" && <g fill={c} fillOpacity="0.25">{[20, 46, 72].map((x) => <path key={x} d={`M${x} 6 L${x - 9} 52 L${x + 9} 52 Z`} />)}</g>}
      {kind === "Content" && <g fill={c} fillOpacity="0.8">{[[12, 10, 26, 6], [40, 14, 18, 5], [70, 10, 20, 5]].map(([x, y, w, h]) => <rect key={x} x={x} y={y} width={w} height={h} rx="1" />)}</g>}
      {kind === "Budget" && <g fill={c} fillOpacity="0.7">{[18, 30, 24, 40, 34, 46].map((h, i) => <rect key={i} x={14 + i * 12} y={60 - h} width="7" height={h} rx="1" />)}</g>}
      <path d={path} fill="none" stroke="#ff5a1f" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const PATH = [[6, 50], [26, 50], [26, 22], [44, 18], [44, 40], [58, 34], [70, 26], [72, 44], [86, 44], [96, 60]];
const MARKS = [[44, 18, "Film longer than the stay"], [52, 30, "Sound bleed"], [58, 34, "Route blocked"], [70, 26, "Queue on the path"]];

/** A small floor plan where one visitor walks the route on a loop and issues light up as they pass. */
export function MiniPlan() {
  const [t, setT] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    if (reduced()) { setT(0.62); return; }
    let raf = 0; let start = 0; let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (ref.current) io.observe(ref.current);
    const step = (now) => {
      if (!start) start = now;
      if (visible) setT(((now - start) / 12000) % 1);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  const seg = t * (PATH.length - 1);
  const i = Math.min(PATH.length - 2, Math.floor(seg));
  const k = seg - i;
  const x = PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * k;
  const y = PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * k;
  const d = PATH.map((p, j) => `${j ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  const done = PATH.slice(0, i + 1).map((p) => p.join(",")).concat(`${x},${y}`).join(" ");
  return (
    <div className="tl-mini" ref={ref}>
      <svg viewBox="0 0 100 66" role="img" aria-label="A visitor walks through four zones; issues light up as they pass them.">
        <defs>
          <pattern id="mgrid" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0 H0 V4" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.3" /></pattern>
        </defs>
        <rect width="100" height="66" fill="url(#mgrid)" />
        {[["Arrival", 2, "#24304a"], ["Discovery", 28, "#2d2440"], ["Interactive", 54, "#3a2a20"], ["Showcase", 80, "#1f3229"]].map(([n, x0, c], j) => (
          <g key={n}>
            <rect x={x0} y="4" width={j === 3 ? 16 : 26} height="58" fill={c} opacity="0.85" />
            <text x={x0 + 1.6} y="60" fontSize="2.6" fill="rgba(255,255,255,0.5)" letterSpacing="0.3">{n.toUpperCase()}</text>
          </g>
        ))}
        <g stroke="#e9e6df" strokeWidth="0.7" fill="none"><rect x="2" y="4" width="94" height="58" /><path d="M28 4 V20 M28 30 V62 M54 4 V24 M54 36 V62 M80 62 V48" /></g>
        <path d={d} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" />
        <polyline points={done} fill="none" stroke="#ff5a1f" strokeWidth="1" strokeLinejoin="round" />
        {MARKS.map(([mx, my, label]) => {
          const hit = Math.hypot(mx - x, my - y) < 9;
          return (
            <g key={label} transform={`translate(${mx},${my})`} className={hit ? "is-hit" : ""}>
              <circle r={hit ? 4.2 : 0} fill="#ff5a1f" opacity="0.22" />
              <rect x="-1.6" y="-1.6" width="3.2" height="3.2" transform="rotate(45)" fill={hit ? "#ff5a1f" : "#6d6a63"} />
              {hit && <text x="3.6" y="-2.6" fontSize="2.6" fill="#fff">{label}</text>}
            </g>
          );
        })}
        <circle cx={x} cy={y} r="2.8" fill="#ff5a1f" opacity="0.25" />
        <circle cx={x} cy={y} r="1.3" fill="#ff5a1f" stroke="#fff" strokeWidth="0.4" />
      </svg>
      <div className="tl-mini__bar"><span style={{ width: `${t * 100}%` }} /></div>
    </div>
  );
}

/** Planned vs real stay per zone; bars grow when shown. */
export function StayBars({ rows }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduced()) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const max = Math.max(...rows.flatMap((r) => [r[1], r[2]]));
  return (
    <div className={`tl-bars ${on ? "is-on" : ""}`} ref={ref}>
      {rows.map(([zone, plan, real]) => (
        <div className="tl-bars__row" key={zone}>
          <span className="tl-bars__zone">{zone}</span>
          <div className="tl-bars__track">
            <span className="is-plan" style={{ "--w": `${(plan / max) * 100}%` }}><i>Planned {plan}s</i></span>
            <span className="is-real" style={{ "--w": `${(real / max) * 100}%` }}><i>Real {real}s</i></span>
          </div>
        </div>
      ))}
    </div>
  );
}
