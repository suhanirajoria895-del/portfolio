"""Builds the Plenum product screen into public/work/spatial/live/index.html."""
import json, pathlib
here = pathlib.Path(__file__).parent
out = here.parent.parent / "public" / "work" / "spatial" / "live" / "index.html"
pts = json.loads((here / "points.json").read_text())
out.write_text((here / "template.html").read_text().replace("__POINTS__", json.dumps(pts)))
print("built", out)
