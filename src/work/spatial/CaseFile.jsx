import { useState } from "react";

/* Research as a layered case file: each finding is a real document with a tab, its source
   stamped on it. Click a tab to bring that file to the front. */
const FILES = [
  {
    tab: "Late changes", color: "#cfe8d8", ink: "#0e2a21", stamp: "Construction Executive · ASCE 2026",
    title: "One late change touches five trades",
    body: "In commercial fit-outs, moving a single wall during construction affects framing, drywall, electrical, fire protection and finishes. Late changes amplify rework and squeeze the schedule. Studies of field rework have put its cost as high as 12.4% of contract value when change orders and quality issues are combined.",
    takeaway: "Clashes have to be caught while they are still drawings, not walls.",
    links: [["Construction Executive, fit-out pitfalls", "https://constructionexec.com/article/five-common-pitfalls-in-commercial-fit-outs-and-how-to-avoid-them/"], ["ASCE, cost of field rework (2026)", "https://www.asce.org/publications-and-news/civil-engineering-source/article/2026/01/22/how-much-does-field-rework-in-construction-actually-cost"]],
  },
  {
    tab: "Noise", color: "#c9dcf4", ink: "#10233f", stamp: "J. Managerial Psychology 2023",
    title: "Background speech changes how people think",
    body: "A 2023 experiment found that irrelevant speech in an open office pushed people toward rushed, urgent thinking and away from careful analysis, which lowered task performance. Another 2023 study found distraction rises with the number of people talking nearby.",
    takeaway: "Sound has to be a visible layer on the plan, checked against quiet areas.",
    links: [["Mayiwar & Hærem 2023", "https://www.emeraldinsight.com/insight/content/doi/10.1108/JMP-03-2023-0140/full/html"], ["Yadav et al. 2023", "https://arxiv.org/abs/2304.12817"]],
  },
  {
    tab: "After opening", color: "#e3efd9", ink: "#24331a", stamp: "University of Essex",
    title: "Most spaces only count people at the door",
    body: "Research on in-store analytics notes that most retail measurement stops at footfall counts and transaction totals. A zone-based system that combined camera analytics with kiosk logs showed how people actually used each area of a store.",
    takeaway: "Real visits should flow back into the same model, zone by zone, so the plan can be checked.",
    links: [["Essex zone-based retail analytics", "https://repository.essex.ac.uk/43344/1/2026144410.pdf"]],
  },
];

export default function CaseFile() {
  const [o, setO] = useState(0);
  return (
    <div className="cf" data-reveal>
      <div className="cf__desk">
        <div className="cf__tabs" role="tablist" aria-label="Research findings">
          {FILES.map((f, i) => (
            <button key={f.tab} role="tab" aria-selected={o === i} onClick={() => setO(i)} style={{ "--c": f.color, "--ink": f.ink, "--i": i }}>{f.tab}</button>
          ))}
        </div>
        <div className="cf__stack">
          {FILES.map((f, i) => {
            const depth = (i - o + FILES.length) % FILES.length;
            return (
              <article key={f.tab} className="cf__file" role="tabpanel" aria-hidden={depth !== 0} style={{ "--c": f.color, "--ink": f.ink, "--d": depth }}>
                <span className="cf__no">File 0{i + 1} / 0{FILES.length}</span>
                <h4>{f.title}</h4>
                <p>{f.body}</p>
                <span className="cf__stamp">{f.stamp}</span>
              </article>
            );
          })}
        </div>
        <aside className="cf__receipt" key={o}>
          <span>What this means</span>
          <p>{FILES[o].takeaway}</p>
          <hr />
          <span>Sources</span>
          {FILES[o].links.map(([l, h]) => <a key={h} href={h} target="_blank" rel="noreferrer">{l} ↗</a>)}
        </aside>
      </div>
      <p className="cf__note">Desk research from recent studies and industry writing on fit-outs, workplaces and stores.</p>
    </div>
  );
}
