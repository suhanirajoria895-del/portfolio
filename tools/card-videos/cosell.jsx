// CoSell card film, 1600 × 800 (cropped to 1600 × 640). Its own style, unlike the Paywise and SteadyTrack films:
// a night clock runs while Co's real overnight activity stacks up as notifications, a sunrise wipe reveals the
// live dashboard, captions are lower-thirds, and it ends on a mosaic of the three sellers and a white logo card.
import { useEffect, useRef, useState } from "react";
import { Cursor, Sc, assetsReady, union, useAt, useTimeline } from "./lib.jsx";

const DEMO = "/work/cosell/demo/index.html";
const W = 1440, H = 900, S0 = 0.72, L = 282, T = 76; // main iframe size, scale and position on the stage
const CUES = [300, 1900, 5600, 7300, 8800, 11100, 13500];
const END = 15000;

// Co's activity, word for word from the prototype's "Since you logged off last night" list.
const NIGHT = [
  ["1:05 AM", 65, "Synced 37 new orders across 3 marketplaces"],
  ["3:20 AM", 200, "Paused ads on 2 sold-out dupattas"],
  ["4:30 AM", 270, "Matched Block-print dupatta price on Marketplace A at ₹649"],
  ["7:40 AM", 460, "Restock alert sent for Jute tote bag"],
];
const SHOPS = [
  ["handloom", "Meera", "Handloom · Jaipur"],
  ["decor", "Vikram", "Brass decor · Moradabad"],
  ["streetwear", "Kabir", "Streetwear · Bengaluru"],
];

/** Smallest elements in `doc` whose own text contains `text`. */
const find = (doc, text) =>
  [...doc.querySelectorAll("h1,h2,h3,h4,p,span,button,a,div")].filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.includes(text)));
const toStage = (r, pad = 0) => ({ x: L + S0 * (r.x - pad), y: T + S0 * (r.y - pad), w: S0 * (r.w + pad * 2), h: S0 * (r.h + pad * 2) });

/** Minutes after 9 PM, as a clock face. */
const clock = (m) => {
  const t = (21 * 60 + m) % (24 * 60), h = Math.floor(t / 60), mm = t % 60;
  return { hm: `${((h + 11) % 12) + 1}:${String(mm).padStart(2, "0")}`, ap: h < 12 ? "AM" : "PM" };
};

function Typed({ text, on, speed = 42 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setN((k) => (k >= text.length ? k : k + 1)), speed);
    return () => clearInterval(t);
  }, [on]);
  return <>{text.slice(0, n)}<i className="caret" aria-hidden="true" /></>;
}

export default function Cosell() {
  const s = useTimeline(CUES, END);
  const frame = useRef(null);
  const [cam, setCam] = useState({ tx: 0, ty: 0, k: 1 });
  const [cur, setCur] = useState({ x: 1520, y: 900, show: false, click: false });
  const [min, setMin] = useState(0);
  const [cut, setCut] = useState(0);

  useEffect(() => {
    const frames = [...document.querySelectorAll("iframe")];
    window.__ready = Promise.all(frames.map((f) => new Promise((r) => f.addEventListener("load", r, { once: true }))))
      .then(() => assetsReady()).then(() => new Promise((r) => setTimeout(r, 900)));
  }, []);

  // 2: the clock runs from 9 PM to 9 AM in about 3.6 seconds.
  useEffect(() => {
    if (s !== 2) return;
    const t = setInterval(() => setMin((m) => Math.min(720, m + 6)), 30);
    return () => clearInterval(t);
  }, [s]);
  useEffect(() => { if (s === 0) { setMin(0); setCam({ tx: 0, ty: 0, k: 1 }); } }, [s]);

  const doc = () => frame.current.contentDocument;
  const aim = (box, k, px, py) => {
    const c = { k, tx: px - k * (box.x + box.w / 2), ty: py - k * (box.y + box.h / 2) };
    setCam(c);
    return c;
  };

  // 4: push in on the money-at-risk card.
  useAt(s, 4, 0, () => {
    const box = toStage(union([...find(doc(), "Losing about"), ...find(doc(), "See Co")].map((el) => el.getBoundingClientRect())), 40);
    aim(box, Math.min(1.9, 1100 / box.w), 800, 400);
  });
  // 5: cut to the approval, frame the guardrails and Approve, then click it.
  const approve = useRef(null);
  useAt(s, 5, 0, () => { frame.current.contentWindow.location.hash = "#/approvals/apr-101"; setCut((n) => n + 1); });
  useAt(s, 5, 180, () => {
    const btn = find(doc(), "Approve").find((el) => el.closest("button"))?.closest("button");
    approve.current = btn;
    const box = toStage(union([...find(doc(), "Guardrails checked"), btn].map((el) => el.getBoundingClientRect())), 26);
    const k = 470 / box.h;
    const c = aim(box, k, 1080, 380);
    const b = toStage(union([btn.getBoundingClientRect()]));
    setCur({ x: 1520, y: 900, show: true, click: false });
    setTimeout(() => setCur({ x: c.tx + k * (b.x + b.w / 2) - 4, y: c.ty + k * (b.y + b.h / 2) - 2, show: true, click: false }), 700);
  });
  useAt(s, 5, 2000, () => { setCur((c) => ({ ...c, click: true })); approve.current?.click(); });
  useAt(s, 6, 0, () => setCur((c) => ({ ...c, show: false })));
  // 7: behind the end card, send the prototype home again for the next take.
  useAt(s, 7, 0, () => { frame.current.contentWindow.location.hash = "#/"; });

  const c = clock(min);
  const shown = NIGHT.filter(([, at]) => min >= at);
  return (
    <main className="stage stage--cosell" data-s={s} style={{ width: 1600, height: 800 }}>
      {/* night */}
      <Sc s={s} from={0} to={2} className="cn-night"><i className="cn-stars" /></Sc>
      <Sc s={s} from={1} to={2} className="cn-clock">
        <b>{c.hm}</b><span>{c.ap}</span>
      </Sc>
      <Sc s={s} from={1} to={2} className="cn-say">
        <p><Typed text="While Meera sleeps," on={s >= 1} /></p>
        <p className="b"><Typed text="Co runs the shop." on={s >= 2} /></p>
      </Sc>
      <Sc s={s} from={2} to={2} className="cn-stack">
        {shown.map(([t, , txt]) => (
          <div key={t} className="cn-note">
            <span className="cn-mark"><img src="/work/cosell/cosell-mark.png" alt="" /><i /></span>
            <div><small>Co · {t}</small><p>{txt}</p></div>
          </div>
        ))}
      </Sc>

      {/* morning: the live dashboard */}
      <Sc s={s} from={3} to={5} className="cn-day" />
      <div className="cam" style={{ transform: `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.k})` }}>
        <Sc s={s} from={3} to={5} className="cn-screen" style={{ left: L, top: T, width: W * S0, height: H * S0 }}>
          <iframe ref={frame} title="CoSell prototype" src={`${DEMO}#/`} width={W} height={H} style={{ transform: `scale(${S0})` }} tabIndex={-1} />
          {cut > 0 && <i key={cut} className="cut" />}
        </Sc>
      </div>
      <Sc s={s} from={2} to={2} className="cn-sun" />
      <Sc s={s} from={3} to={3} className="cn-pill cn-pill--time"><b>9:00 AM</b> 3 need you</Sc>
      <Sc s={s} from={4} to={4} className="cn-third"><b>Co ranks</b> what needs you by money at risk.</Sc>
      <Sc s={s} from={5} to={5} className="cn-third"><b>Nothing changes</b> without your yes.</Sc>

      {/* every seller */}
      <Sc s={s} from={6} to={6} className="cn-mosaic">
        <p className="cn-mosaic__t">Same Co. <b>Different sellers.</b></p>
        <div className="cn-tiles">
          {SHOPS.map(([id, who, what], i) => (
            <figure key={id} className="cn-tile" style={{ "--i": i }}>
              <div className="cn-tile__win"><iframe title={`${who}'s dashboard`} src={`${DEMO}?shop=${id}#/`} width={W} height={H} tabIndex={-1} /></div>
              <figcaption><b>{who}</b>{what}</figcaption>
            </figure>
          ))}
        </div>
        <span className="cn-pill cn-pill--kind">Web app + mobile app</span>
      </Sc>

      {/* end card */}
      <Sc s={s} from={7} className="cn-end">
        <img src="/work/cosell/cosell-mark.png" alt="" />
        <b>CoSell</b>
        <span><i />Live prototype</span>
      </Sc>
      <Cursor {...cur} />
    </main>
  );
}
