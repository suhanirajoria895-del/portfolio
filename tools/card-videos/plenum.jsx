// Plenum card video, 1600 × 800. The screen is the live prototype in an iframe, driven through window.plenum,
// so the UI in the film is always the real one and its playhead runs on the recorder's clock.
import { useEffect, useRef, useState } from "react";
import { Lockup, Sc, Words, assetsReady, union, useAt, useTimeline } from "./lib.jsx";

const W = 1440, H = 900, S0 = 0.72, L = 282, T = 76; // iframe size, its scale on the stage, and where it sits
const CUES = [300, 1700, 3100, 4600, 7700, 10200, 12500];
const END = 13700;

/** A box in iframe px → the same box in stage px (before the camera moves). */
const toStage = (r, pad = 0) => ({ x: L + S0 * (r.x - pad), y: T + S0 * (r.y - pad), w: S0 * (r.w + pad * 2), h: S0 * (r.h + pad * 2) });

export default function Plenum() {
  const s = useTimeline(CUES, END);
  const frame = useRef(null);
  const [cam, setCam] = useState({ tx: 0, ty: 0, k: 1 });
  const [cut, setCut] = useState(0);

  useEffect(() => {
    window.__ready = new Promise((res) => {
      frame.current.addEventListener("load", () => assetsReady().then(() => setTimeout(res, 800)), { once: true });
    });
  }, []);

  const win = () => frame.current.contentWindow;
  const doc = () => frame.current.contentDocument;
  const aim = (box, k, px, py) => setCam({ k, tx: px - k * (box.x + box.w / 2), ty: py - k * (box.y + box.h / 2) });

  // 0 and 3: rest on Walk the visit, a little before the film clash.
  useEffect(() => {
    if (s === 0 || s === 3) { setCam({ tx: 0, ty: 0, k: 1 }); win()?.plenum?.setMode("walk"); win()?.plenum?.select(0); win()?.plenum?.seek(150); }
  }, [s]);

  // 4: push in on the model and play the visit; the clash appears at 3:40.
  useAt(s, 4, 0, () => {
    const pins = doc().querySelectorAll(".pin");
    const box = toStage(union([pins[1], doc().querySelector(".visitor")].map((el) => el.getBoundingClientRect())), 150);
    aim(box, 1.55, 800, 420);
    let t = 150;
    const id = setInterval(() => { t += 2.6; win().plenum.moveTo(t); if (t >= 236) clearInterval(id); }, 1000 / 30);
  });

  // 5: move to the issue card: one owner, one reason.
  useAt(s, 5, 0, () => {
    const box = toStage(union([doc().querySelector(".issue.card").getBoundingClientRect()]), 16);
    aim(box, 600 / box.h, 1130, 400);
  });

  // 6: cut to After opening.
  useAt(s, 6, 0, () => { win().plenum.setMode("after"); setCut((n) => n + 1); setCam({ k: 0.9, tx: 800 - 0.9 * (L + (W * S0) / 2), ty: 470 - 0.9 * (T + (H * S0) / 2) }); });

  return (
    <main className="stage stage--plenum" data-s={s} style={{ width: 1600, height: 800 }}>
      <Sc s={s} from={1} to={1} className="kt"><p><Words>Every layer. One *store.*</Words></p></Sc>
      <Sc s={s} from={2} to={2} className="kt"><p><Words>Walk it before it's *built.*</Words></p></Sc>

      <div className="cam" style={{ transform: `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.k})` }}>
        <Sc s={s} from={3} to={6} className="cs-screen pl-screen" style={{ left: L, top: T, width: W * S0, height: H * S0 }}>
          <iframe ref={frame} title="Plenum prototype" src="/work/spatial/live/index.html?t=150&issue=1" width={W} height={H} style={{ transform: `scale(${S0})` }} tabIndex={-1} />
          {cut > 0 && <i key={cut} className="cut" />}
        </Sc>
      </div>

      <Sc s={s} from={4} to={4} className="pl-cap pl-cap--top"><p><Words>Every clash, at its *second.*</Words></p></Sc>
      <Sc s={s} from={5} to={5} className="pl-cap pl-cap--left"><p><Words>One owner. One *reason.*</Words></p></Sc>
      <Sc s={s} from={6} to={6} className="pl-cap pl-cap--top"><p><Words>Then measure the *real* visit.</Words></p></Sc>

      <Lockup s={s} from={7} mark={<img src="/work/spatial/live/plenum-icon.svg" alt="" />} name="Plenum" tag="Live prototype" />
    </main>
  );
}
