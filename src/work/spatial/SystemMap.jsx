import { useState } from "react";

/*
  Systems map: how inputs, the shared model, simulation, ownership and real-world data
  feed each other. Hover or focus a node to trace what it depends on and what it drives.
*/
const NODES = {
  roles: { col: 0, row: 0, t: "Six roles", d: "Experience, spatial, content, technical, producer, operator" },
  cad: { col: 0, row: 1, t: "CAD model", d: "Imported geometry: walls, fixtures, routes" },
  assets: { col: 0, row: 2, t: "Content & cues", d: "Films, screen loops, light and sound cues" },
  model: { col: 1, row: 1, t: "Shared model", d: "One model, every layer, one clock", hub: true },
  sim: { col: 2, row: 0, t: "Visitor simulation", d: "One visitor or a crowd per hour, as ranges" },
  clash: { col: 2, row: 1, t: "Clash detection", d: "Layers checked against each other at every second" },
  access: { col: 2, row: 2, t: "Accessibility checks", d: "Clear width, quiet zones, captions" },
  issue: { col: 3, row: 1, t: "Owned issue", d: "One owner, layers, confidence, fix" },
  build: { col: 4, row: 0, t: "Build & install", d: "Readiness board and vendor handoff" },
  open: { col: 4, row: 1, t: "Opening", d: "The space goes live" },
  sensors: { col: 4, row: 2, t: "Anonymous counts", d: "Door counts and ceiling sensors, aggregated" },
};
const EDGES = [
  ["roles", "model"], ["cad", "model"], ["assets", "model"],
  ["model", "sim"], ["model", "clash"], ["model", "access"],
  ["sim", "clash"], ["clash", "issue"], ["access", "issue"],
  ["issue", "model", "fix"], ["issue", "build"], ["build", "open"], ["open", "sensors"],
  ["sensors", "model", "learn"],
];

export default function SystemMap() {
  const [hot, setHot] = useState(null);
  const linked = (id) => !hot || id === hot || EDGES.some(([a, b]) => (a === hot && b === id) || (b === hot && a === id));
  const edgeOn = ([a, b]) => !hot || a === hot || b === hot;
  const cx = (c) => 70 + c * 215;
  const cy = (r) => 60 + r * 120;
  return (
    <div className="smap" data-reveal>
      <svg className="smap__lines" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
        {EDGES.map(([a, b, kind]) => {
          const A = NODES[a], B = NODES[b];
          const loop = kind === "fix" || kind === "learn";
          const y = kind === "learn" ? 300 : kind === "fix" ? 6 : null;
          const d = loop
            ? `M${cx(A.col)},${cy(A.row)} V${y} H${cx(B.col)} V${cy(B.row)}`
            : `M${cx(A.col)},${cy(A.row)} H${(cx(A.col) + cx(B.col)) / 2} V${cy(B.row)} H${cx(B.col)}`;
          return <path key={a + b} d={d} className={`${loop ? "is-loop" : ""} ${edgeOn([a, b]) ? "is-on" : ""}`} vectorEffect="non-scaling-stroke" />;
        })}
      </svg>
      <div className="smap__grid">
        {Object.entries(NODES).map(([id, n]) => (
          <button
            key={id}
            className={`smap__node ${n.hub ? "is-hub" : ""} ${linked(id) ? "" : "is-dim"}`}
            style={{ gridColumn: n.col + 1, gridRow: n.row + 1 }}
            onMouseEnter={() => setHot(id)} onMouseLeave={() => setHot(null)}
            onFocus={() => setHot(id)} onBlur={() => setHot(null)}
          >
            <b>{n.t}</b><span>{n.d}</span>
          </button>
        ))}
      </div>
      <ul className="smap__legend mono">
        <li><i className="is-flow" />Flow</li>
        <li><i className="is-loop" />Feedback loop: fixes go back into the model; real counts update it after opening</li>
      </ul>
    </div>
  );
}
