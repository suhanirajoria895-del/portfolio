// CoSell card film, 1600 × 800 (cropped to 1600 × 640). Its own style, unlike the Paywise and SteadyTrack films:
// product-led and phone-first. The real lock-screen notification arrives at night, the camera opens it to show
// why Co recommends the change, the web approval joins the phone and gets approved, then three kinds of shop
// appear, and it ends on a white logo card. No seller names: any seller could be the one watching.
import { useEffect, useRef, useState } from "react";
import { Cursor, Sc, assetsReady, useAt, useTimeline } from "./lib.jsx";

const DEMO = "/work/cosell/demo/index.html";
const IOS = "/work/cosell/ios/";
const CUES = [300, 2700, 5000, 7400, 10500, 13000];
const END = 14600;

// The approval window shows the prototype from just below its top bar (which carries the account name).
const AW = 1440, AH = 900, AS = 0.6, ATOP = 112; // iframe size, scale, and px cropped off its top
const AX = 120, AY = 150; // where the window sits on the stage
// The shop tiles start below each dashboard's greeting.
const TTOP = 330;

// Co's overnight work, word for word from the prototype's activity list.
const NIGHT = [
  ["1:05 AM", "Synced 37 new orders across 3 marketplaces"],
  ["3:20 AM", "Paused ads on 2 sold-out dupattas"],
  ["4:30 AM", "Matched a price on Marketplace A"],
];
const SHOPS = [["handloom", "Handloom", "Jaipur"], ["decor", "Brass decor", "Moradabad"], ["streetwear", "Streetwear drops", "Bengaluru"]];

/** Elements in `doc` whose own text contains `text`. */
const find = (doc, text) =>
  [...doc.querySelectorAll("h1,h2,h3,h4,p,span,button,a,div")].filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.includes(text)));

export default function Cosell() {
  const s = useTimeline(CUES, END);
  const frame = useRef(null);
  const [cur, setCur] = useState({ x: 1520, y: 900, show: false, click: false });
  const [approved, setApproved] = useState(false);

  useEffect(() => {
    const frames = [...document.querySelectorAll("iframe")];
    window.__ready = Promise.all(frames.map((f) => new Promise((r) => f.addEventListener("load", r, { once: true }))))
      .then(() => assetsReady()).then(() => new Promise((r) => setTimeout(r, 900)));
  }, []);
  useEffect(() => { if (s === 0) setApproved(false); }, [s]);

  // 4: the cursor finds Approve in the web app and clicks it; the phone then shows the day's wrap-up.
  const btn = useRef(null);
  useAt(s, 4, 500, () => {
    const doc = frame.current.contentDocument;
    btn.current = find(doc, "Approve").find((el) => el.closest("button"))?.closest("button");
    const r = btn.current.getBoundingClientRect();
    setCur({ x: 1520, y: 900, show: true, click: false });
    setTimeout(() => setCur({ x: AX + AS * (r.x + r.width / 2) - 4, y: AY + AS * (r.y - ATOP + r.height / 2) - 2, show: true, click: false }), 60);
  });
  useAt(s, 4, 1700, () => { setCur((c) => ({ ...c, click: true })); setApproved(true); });
  useAt(s, 4, 1760, () => btn.current?.click()); // behind the "Approved" cover, so the next item never flashes
  useAt(s, 5, 0, () => setCur((c) => ({ ...c, show: false })));
  useAt(s, 6, 0, () => { frame.current.contentWindow.location.hash = "#/approvals/apr-101"; });

  const phoneSrc = s <= 1 ? "m-lock" : s <= 3 ? "m-why" : approved ? "m-recap" : "m-why";
  return (
    <main className="stage stage--cosell" data-s={s} style={{ width: 1600, height: 800 }}>
      <div className={`cs-bg${s >= 3 ? " day" : ""}`} />

      {/* the phone: the one object that stays on screen from night to morning */}
      <div className={`cs-phone cs-phone--s${Math.min(s, 5)}`}>
        <div className="cs-phone__screen">
          {["m-lock", "m-why", "m-recap"].map((id) => (
            <img key={id} className={phoneSrc === id ? "on" : ""} src={`${IOS}${id}.webp`} alt="" />
          ))}
        </div>
      </div>

      {/* night */}
      <Sc s={s} from={1} to={1} className="cs-line cs-line--night"><small>11:30 PM</small><p>Your shop doesn't sleep.<br /><b>Neither does Co.</b></p></Sc>
      <Sc s={s} from={1} to={1} className="cs-chips">
        {NIGHT.map(([t, txt], i) => (
          <div key={t} className="cs-chip" style={{ "--i": i }}><img src="/work/cosell/cosell-mark.png" alt="" /><span><small>{t}</small>{txt}</span></div>
        ))}
      </Sc>
      {/* 2: the notification opens into the reasons */}
      <Sc s={s} from={2} to={2} className="cs-line cs-line--why"><small>7:52 AM</small><p>Every recommendation<br /><b>shows its why.</b></p></Sc>

      {/* 3–4: web and mobile, one decision */}
      <Sc s={s} from={3} to={4} className="cs-win" style={{ left: AX, top: AY, width: AW * AS, height: (AH - ATOP) * AS }}>
        <iframe ref={frame} title="CoSell approval" src={`${DEMO}#/approvals/apr-101`} width={AW} height={AH} style={{ transform: `translateY(${-ATOP * AS}px) scale(${AS})` }} tabIndex={-1} />
        {approved && <div className="cs-done"><i /><b>Approved</b><p>Co updates Marketplace B within 2 minutes.<br />You can undo for 24 hours.</p></div>}
      </Sc>
      <Sc s={s} from={3} to={3} className="cs-third"><b>Web or phone,</b> it's the same decision.</Sc>
      <Sc s={s} from={4} to={4} className="cs-third"><b>Nothing changes</b> without your yes.</Sc>

      {/* 5: any kind of shop */}
      <Sc s={s} from={5} to={5} className="cs-shops">
        <p className="cs-shops__t">Built for <b>any online seller.</b></p>
        <div className="cs-tiles">
          {SHOPS.map(([id, kind, city], i) => (
            <figure key={id} className="cs-tile" style={{ "--i": i }}>
              <div className="cs-tile__win"><iframe title={`${kind} shop`} src={`${DEMO}?shop=${id}#/`} width={AW} height={AH} style={{ transform: `translateY(${-TTOP * 0.325}px) scale(0.325)` }} tabIndex={-1} /></div>
              <figcaption><b>{kind}</b>{city}</figcaption>
            </figure>
          ))}
        </div>
      </Sc>

      {/* end card */}
      <Sc s={s} from={6} className="cs-end">
        <img src="/work/cosell/cosell-mark.png" alt="" />
        <b>CoSell</b>
        <p>An AI co-pilot for online sellers</p>
        <span><i />Live prototype</span>
      </Sc>
      <Cursor {...cur} />
    </main>
  );
}
