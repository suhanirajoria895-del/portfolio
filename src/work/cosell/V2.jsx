import { useState } from "react";
import { CoMark } from "./CoMark.jsx";

/*
 * Second pass on the CoSell case study: problem storyboard and framing, the "with Co" day,
 * one product shaped around three sellers, and the new home-screen features.
 * Images in /work/cosell/v2/ are generated illustrations or captures of the live prototype.
 */

const V = "/work/cosell/v2/";
const DEMO_BASE = "/work/cosell/demo/index.html#/";

/* ───────── storyboard ───────── */

const BEFORE = [
  ["p1", "2:10 AM", "A rival drops their price. Her copper bottle loses the top listing spot while she sleeps."],
  ["p2", "7:30 AM", "Three dashboards, three logins. No single place shows what changed overnight."],
  ["p3", "12:00 PM", "She finds out by noon: 2 orders since 2 AM, on a day that usually brings 7."],
  ["p4", "10:30 PM", "Payout day. Fees are checked line by line, by hand."],
];

const AFTER = [
  ["w1", "2:10 AM", "The phone stays dark. Co spots the price drop and drafts a fix; nothing changes without her."],
  ["w2", "7:30 AM", "A 20-second brief, read aloud while she packs orders."],
  ["w3", "7:40 AM", "One click to approve the new price. Undo stays open for 24 hours."],
  ["w4", "10:30 PM", "Parcels packed, wrong fees already flagged. Co keeps watching overnight."],
];

export function Storyboard({ which = "before" }) {
  const panels = which === "before" ? BEFORE : AFTER;
  return (
    <figure className="v2-story" data-reveal>
      <ol className="v2-story__grid">
        {panels.map(([img, time, cap], i) => (
          <li key={img} className="v2-story__panel" style={{ "--i": i }}>
            <img src={`${V}${img}.webp`} alt="" width="613" height="613" loading="lazy" />
            <p className="v2-story__time">{time}</p>
            <p className="v2-story__cap">{cap}</p>
          </li>
        ))}
      </ol>
      <figcaption className="cs-note">
        {which === "before"
          ? "Storyboard: one day for Meera, a handloom seller in Jaipur, before CoSell. Illustrated scenario, not a research participant."
          : "The same day with Co. Every step maps to a screen in the prototype."}
      </figcaption>
    </figure>
  );
}

/* ───────── problem framing ───────── */

export function Framing() {
  return (
    <div className="v2-frame" data-reveal>
      <div className="v2-frame__grid">
        {[
          ["Who", "Sellers who run a small shop on two or three marketplaces, mostly on their own."],
          ["What gets in the way", "Each marketplace has its own dashboard, fees and deadlines, so problems surface late."],
          ["Why tools don't fix it", "The data already exists. Sellers lack time to watch it, and repricers change prices without asking."],
        ].map(([k, v]) => (
          <div key={k} className="v2-frame__cell">
            <p className="cs-mono">{k}</p>
            <p>{v}</p>
          </div>
        ))}
      </div>
      <div className="v2-hmw">
        <p className="cs-mono">How might we</p>
        <p className="v2-hmw__q">
          How might an AI agent watch every marketplace and fix routine problems, while the seller still decides anything that
          costs money?
        </p>
      </div>
      <ul className="v2-goals" aria-label="Design goals">
        {[
          ["One screen", "not three dashboards"],
          ["Hours, not days", "to catch a loss"],
          ["Nothing changes", "without a yes"],
        ].map(([a, b]) => (
          <li key={a}>
            <b>{a}</b>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <p className="cs-note">Design goals I set for the concept. They are targets, not measured results.</p>
    </div>
  );
}

/* ───────── one product, three sellers ───────── */

const SELLERS = [
  {
    id: "handloom",
    name: "Meera",
    shop: "Meera Handloom · Jaipur",
    who: "Block-print textiles. Runs the shop alone.",
    watch: "Price undercuts and festival stock",
    lang: "English",
    text: "Standard",
  },
  {
    id: "decor",
    name: "Vikram",
    shop: "Agarwal Brassworks · Moradabad",
    who: "Family brass business, newer to selling online.",
    watch: "Brass sheet costs, damaged deliveries",
    lang: "Hindi",
    text: "Larger",
  },
  {
    id: "streetwear",
    name: "Kabir",
    shop: "Second Lap · Bengaluru",
    who: "Streetwear drops that sell out in hours.",
    watch: "Sizes selling out mid-drop",
    lang: "English",
    text: "Standard",
  },
];

export function Sellers() {
  const [i, setI] = useState(0);
  const s = SELLERS[i];
  return (
    <div className="v2-sellers" data-reveal>
      <div className="v2-sellers__people" role="tablist" aria-label="Choose a seller">
        {SELLERS.map((p, k) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={k === i}
            className="v2-person"
            onClick={() => setI(k)}
          >
            <img src={`${V}who-${p.name.toLowerCase()}.webp`} alt="" width="560" height="560" loading="lazy" />
            <span className="v2-person__name">{p.name}</span>
            <span className="v2-person__shop">{p.shop}</span>
          </button>
        ))}
      </div>

      <div className="v2-sellers__stage">
        <div className="v2-sellers__screen">
          <img key={s.id} src={`${V}shop-${s.id}.webp`} alt={`CoSell home for ${s.name}`} width="2880" height="1800" loading="lazy" />
        </div>
        <dl className="v2-sellers__facts">
          <div>
            <dt>Seller</dt>
            <dd>{s.who}</dd>
          </div>
          <div>
            <dt>Co watches</dt>
            <dd>{s.watch}</dd>
          </div>
          <div>
            <dt>Opens in</dt>
            <dd>
              {s.lang}, {s.text.toLowerCase()} text
            </dd>
          </div>
          <a className="cs-protolink" href={`${DEMO_BASE}?shop=${s.id}`} target="_blank" rel="noreferrer">
            <span className="dot" /> Open {s.name}'s dashboard <span aria-hidden="true">↗</span>
          </a>
        </dl>
      </div>
      <p className="cs-note">
        Illustrative sellers. The layout, components and indigo base never change. The photo, accent glow, what Co watches,
        its memory and the opening language and text size do.
      </p>
    </div>
  );
}

/* ───────── what's new on home ───────── */

const FEATURES = [
  ["greet", "Morning brief, read aloud", "A 20-second summary in English or Hindi, for when her hands are busy packing.", "wide"],
  ["health", "One health score", "A single score and how it moved this week. Nothing else competes with it.", ""],
  ["loss", "A loss that keeps counting", "The costliest problem shows money lost since it started, updated every second.", "wide"],
  ["night", "The night at a glance", "Every overnight action on a 9 PM to 9 AM track. Click a dot to find it in the list.", "tall"],
  ["learned", "What Co has learned", "Co's assumptions in plain words. She can correct or forget any of them.", "wide"],
  ["next", "Next from Co", "What Co plans for the rest of the day. Anything can be skipped before it runs.", ""],
];

export function NewOnHome() {
  return (
    <div className="v2-feat" data-reveal>
      {FEATURES.map(([img, t, d, size]) => (
        <figure key={img} className={`v2-feat__tile ${size ? `is-${size}` : ""}`}>
          <div className="v2-feat__img">
            <img src={`${V}f-${img}.webp`} alt="" loading="lazy" />
          </div>
          <figcaption>
            <h4>{t}</h4>
            <p>{d}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}


/* ───────── brand: one poster band for the mark, type and colour, one strip for Co ───────── */

const SWATCHES = [
  ["Indigo", "#4F46E5", "#fff"],
  ["Night", "#14142B", "#fff"],
  ["Periwinkle", "#A5B4FC", "#14142B"],
  ["Eyelet pink", "#FF9CCF", "#14142B"],
];

export function Brand() {
  return (
    <div className="v2-brand" data-reveal>
      <div className="v2-poster">
        <div className="v2-poster__mark">
          <img src={`${V}logo-512.png`} alt="CoSell logo" width="512" height="512" />
          <p className="v2-poster__word">CoSell</p>
          <ol className="v2-poster__key">
            <li><span>1</span>Her price tag, in front</li>
            <li><span>2</span>Co's tag, behind it</li>
            <li><span>3</span>The eyelet: Co needs you</li>
          </ol>
        </div>
        <div className="v2-poster__type">
          <p className="aa" aria-hidden="true">Aa</p>
          <p className="cs-mono">Plus Jakarta Sans</p>
          <p className="w">Bold · Semibold · Medium</p>
        </div>
        <ul className="v2-poster__sw" aria-label="Palette">
          {SWATCHES.map(([n, hex, ink]) => (
            <li key={n} style={{ background: hex, color: ink }}>
              <b>{n}</b>
              <span>{hex}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="v2-co">
        <div className="v2-co__copy">
          <h3>Co is the product, not a character</h3>
          <p>One mark for the app and the agent inside it. A badge on the mark shows when Co needs her, and when a job is done.</p>
        </div>
        <ul className="v2-co__faces" aria-label="Co's states">
          {[["needsYou", "Needs you"], ["done", "Done"]].map(([st, t]) => (
            <li key={st}>
              <CoMark state={st} size={56} />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
