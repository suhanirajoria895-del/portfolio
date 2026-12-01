import { useEffect, useRef, useState } from "react";

/* One visitor path that runs down the whole case study and draws itself as you scroll.
   Each section heading is a stop on it. */
export default function FlowPath() {
  const svgRef = useRef(null);
  const [d, setD] = useState("");
  const [stops, setStops] = useState([]);
  const [len, setLen] = useState(1);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const build = () => {
      const main = svgRef.current?.parentElement;
      if (!main) return;
      const top = main.getBoundingClientRect().top + window.scrollY;
      const heads = [...main.querySelectorAll(".pt__n")].map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - main.getBoundingClientRect().left + r.width / 2, y: r.top + window.scrollY - top + r.height / 2 };
      });
      if (!heads.length) return;
      const pts = heads;
      let path = `M${pts[0].x},${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i];
        // Drop from each number into the left gutter, run down beside the content, curve into the next number.
        const g = i % 2 ? 26 : 44;
        path += ` C${a.x},${a.y + 90} ${g},${a.y + 60} ${g},${a.y + 200} L${g},${b.y - 200} C${g},${b.y - 60} ${b.x},${b.y - 90} ${b.x},${b.y}`;
      }
      setD(path);
      setStops(heads);
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(document.body);
    const t = setTimeout(build, 1500);
    return () => { ro.disconnect(); clearTimeout(t); };
  }, []);

  useEffect(() => {
    const p = svgRef.current?.querySelector(".fp__draw");
    if (p) setLen(p.getTotalLength() || 1);
  }, [d]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setProg(1); return; }
    const on = () => {
      const main = svgRef.current?.parentElement;
      if (!main) return;
      const r = main.getBoundingClientRect();
      const v = (window.innerHeight * 0.6 - r.top) / r.height;
      setProg(Math.min(1, Math.max(0, v)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <svg ref={svgRef} className="fp" aria-hidden="true">
      <path d={d} className="fp__ghost" />
      <path d={d} className="fp__draw" style={{ strokeDasharray: len, strokeDashoffset: len * (1 - prog) }} />
    </svg>
  );
}
