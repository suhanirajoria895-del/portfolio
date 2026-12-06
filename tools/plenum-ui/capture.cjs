// Captures the case-study screenshots from the built page at 1440 × 900, 2x.
// Run from the repo root: node tools/plenum-ui/capture.cjs
const { chromium } = require('playwright');
const path = require('path');
const page = 'file://' + path.resolve(__dirname, '../../public/work/spatial/live/index.html');
const out = f => path.resolve(__dirname, '../../public/work/spatial', f);
const SHOTS = [
  ['', 'screen-visit.png'],
  ['?t=400&crowd=1&issue=4', 'screen-crowd.png'],
  ['?mode=plan', 'screen-plan.png'],
  ['?mode=after&hour=19', 'screen-after.png'],
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  p.on('pageerror', e => console.log('pageerror:', e.message));
  for (const [q, f] of SHOTS) { await p.goto(page + q); await p.waitForTimeout(700); await p.screenshot({ path: out(f) }); console.log(f); }
  await b.close();
})();
