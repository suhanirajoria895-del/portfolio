import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/*
  A live 3D model of the flagship store. Visitors walk the planned path, the five
  layers (plan, sound, light, content) lift off the model as you scroll, issues pulse
  where layers clash, and the team works inside it: each person's cursor hovers over
  the layer they own.
*/

const ZONES = [
  { name: "Arrival", x: -15, w: 9, color: 0x8fb8ff },
  { name: "Discovery", x: -5, w: 11, color: 0xb49cff },
  { name: "Interactive", x: 6.5, w: 11, color: 0xf3a35b },
  { name: "Showcase", x: 16, w: 8, color: 0x5fc4b0 },
];
const PATH = [
  [-19, 3], [-15, 2.6], [-13, -1], [-7, -2.6], [-4, 1.8], [0.6, 0.2], [5, -2.2], [8.5, 2.2], [14.5, -0.5], [18.5, 1], [20, 3.6],
];
const ISSUES = [
  { at: [-6, 1.2, -3.2], label: "Film longer than the stay", sev: 0xf39a5b },
  { at: [0.6, 1.2, 0.2], label: "Route blocked", sev: 0xff6b6b },
  { at: [5.5, 1.2, -1.2], label: "Queue on the path", sev: 0xe6c46a },
  { at: [16, 2.4, -3.4], label: "Glare on screen", sev: 0xe6c46a },
];
const TEAM = [
  { name: "Aanya · Experience", color: "#b49cff", at: [-13, 3.4, 1], layer: 0 },
  { name: "Rohan · Spatial", color: "#5fc4b0", at: [1, 3.2, 2], layer: 0 },
  { name: "Sam · Technical", color: "#8fb8ff", at: [7, 5.2, -2], layer: 1 },
  { name: "Lea · Content", color: "#f3a35b", at: [-5, 7.4, -3], layer: 3 },
  { name: "Ishaan · Producer", color: "#d8d08a", at: [15, 4.6, 2], layer: 2 },
];

export default function World3D() {
  const mount = useRef(null);
  const labels = useRef(null);
  const [lift, setLift] = useState(0.6);
  const liftRef = useRef(0.6);
  liftRef.current = lift;

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    renderer.shadowMap.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x070b11, 40, 90);
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);

    scene.add(new THREE.HemisphereLight(0x9fc4ff, 0x0b0f14, 0.55));
    const key = new THREE.DirectionalLight(0xffe2c4, 1.4);
    key.position.set(-12, 24, 14);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -30, right: 30, top: 20, bottom: -20 });
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6fa8ff, 0.8);
    rim.position.set(18, 10, -20);
    scene.add(rim);

    const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.05, ...o });
    const store = new THREE.Group();
    scene.add(store);

    // Plinth + floor
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(44, 1.2, 14), mat(0x1a222c, { roughness: 0.9 }));
    plinth.position.y = -0.7;
    plinth.receiveShadow = true;
    store.add(plinth);
    ZONES.forEach((z) => {
      const f = new THREE.Mesh(new THREE.BoxGeometry(z.w - 0.2, 0.12, 11.6), mat(0xcfc6b8, { roughness: 0.35, metalness: 0.1 }));
      f.position.set(z.x, 0, 0);
      f.receiveShadow = true;
      store.add(f);
      const tint = new THREE.Mesh(new THREE.PlaneGeometry(z.w - 0.6, 11), new THREE.MeshBasicMaterial({ color: z.color, transparent: true, opacity: 0.07 }));
      tint.rotation.x = -Math.PI / 2;
      tint.position.set(z.x, 0.07, 0);
      store.add(tint);
    });

    // Walls (back wall + partitions with openings), cut front
    const wallM = mat(0xe9e3d8, { roughness: 0.7 });
    const wall = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallM);
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      store.add(m);
    };
    wall(40, 3.6, 0.3, 0.5, 1.8, -5.9);
    wall(0.3, 3.6, 12, -19.5, 1.8, 0);
    wall(0.3, 3.6, 12, 20.2, 1.8, 0);
    [-10.5, 1, 12].forEach((x) => { wall(0.3, 3.6, 4.4, x, 1.8, -3.8); wall(0.3, 3.6, 3.2, x, 1.8, 4.3); });

    // Film wall (curved, emissive)
    const film = new THREE.Mesh(
      new THREE.CylinderGeometry(7, 7, 2.6, 48, 1, true, Math.PI * 0.82, Math.PI * 0.36),
      new THREE.MeshStandardMaterial({ color: 0x2b1a3d, emissive: 0xd0703a, emissiveIntensity: 0.9, side: THREE.DoubleSide })
    );
    film.position.set(-5, 1.6, 1.4);
    store.add(film);
    // Touch wall
    const touch = new THREE.Mesh(new THREE.BoxGeometry(6, 1.6, 0.15), new THREE.MeshStandardMaterial({ color: 0x1b2a44, emissive: 0x6f8fff, emissiveIntensity: 0.8 }));
    touch.position.set(6.5, 1.6, -5.6);
    store.add(touch);
    // Furniture
    const white = mat(0xf4efe6, { roughness: 0.3 });
    [[-6, 0.35, 1.8, 3, 0.5, 1], [-3.5, 0.35, 3.4, 3, 0.5, 1], [8.5, 0.55, 1.6, 4, 1, 1.4], [-15.5, 0.55, -3, 3, 1, 1.2]].forEach(([x, y, z, w, h, d]) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), white);
      b.position.set(x, y, z); b.castShadow = true; store.add(b);
    });
    const hero = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1.2, 40), white);
    hero.position.set(16, 0.6, -1.5); hero.castShadow = true; store.add(hero);
    const prod = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.1, 16, 40), mat(0xd9dde2, { metalness: 0.9, roughness: 0.2 }));
    prod.position.set(16, 1.7, -1.5); store.add(prod);
    const blocker = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1, 1.2), white);
    blocker.position.set(1, 0.5, 0.3); blocker.castShadow = true; store.add(blocker);

    // Light cones over the showcase
    [[14.8, -1.5], [16, -2.8], [17.2, -1.5]].forEach(([x, z]) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.9, 3.2, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd7a8, transparent: true, opacity: 0.1, depthWrite: false }));
      cone.position.set(x, 2, z); store.add(cone);
      const spot = new THREE.PointLight(0xffc489, 6, 6, 2); spot.position.set(x, 3.4, z); store.add(spot);
    });
    const glowA = new THREE.PointLight(0xff8a4a, 10, 12, 2); glowA.position.set(-5, 2, 0); store.add(glowA);
    const glowB = new THREE.PointLight(0x7f9fff, 8, 10, 2); glowB.position.set(6.5, 2, -3.5); store.add(glowB);

    // Visitor path: glowing tube
    const curve = new THREE.CatmullRomCurve3(PATH.map(([x, z]) => new THREE.Vector3(x, 0.12, z)));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 260, 0.07, 8, false), new THREE.MeshBasicMaterial({ color: 0xf3a35b }));
    store.add(tube);

    // Visitors
    const people = [];
    const bodyM = mat(0xdfe6ec, { roughness: 0.6 });
    for (let i = 0; i < 14; i++) {
      const p = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.7, 4, 10), i === 0 ? mat(0xf3a35b, { emissive: 0xf3a35b, emissiveIntensity: 0.6 }) : bodyM);
      body.position.y = 0.6; body.castShadow = true; p.add(body);
      store.add(p);
      people.push({ g: p, off: i / 14, lane: (Math.random() - 0.5) * 1.2 });
    }

    // Floating layers
    const layerColors = [0xe8eef3, 0x8fb8ff, 0xf3a35b, 0xb49cff];
    const layers = layerColors.map((c, i) => {
      const g = new THREE.Group();
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(40, 12), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.06, side: THREE.DoubleSide, depthWrite: false }));
      plane.rotation.x = -Math.PI / 2;
      g.add(plane);
      const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(40, 12)), new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.55 }));
      edge.rotation.x = -Math.PI / 2;
      g.add(edge);
      if (i === 1) {
        [1.5, 3, 4.5].forEach((r) => {
          const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.05, 64), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.6, side: THREE.DoubleSide }));
          ring.rotation.x = -Math.PI / 2; ring.position.set(6.5, 0.01, -3); g.add(ring);
        });
      }
      if (i === 3) {
        [[-5, -3, 5], [6.5, -5, 4], [16, -5, 2.6], [-15, -5, 2]].forEach(([x, z, w]) => {
          const s = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.9), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
          s.rotation.x = -Math.PI / 2; s.position.set(x, 0.01, z); g.add(s);
        });
      }
      if (i === 0) {
        const pts = [];
        [-19.5, -10.5, 1, 12, 20.2].forEach((x) => { pts.push(new THREE.Vector3(x, 0, -6), new THREE.Vector3(x, 0, 6)); });
        g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.5 })));
      }
      scene.add(g);
      return g;
    });

    // Issues
    const issueMeshes = ISSUES.map((s) => {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), new THREE.MeshStandardMaterial({ color: s.sev, emissive: s.sev, emissiveIntensity: 0.9 }));
      m.position.set(...s.at);
      scene.add(m);
      return m;
    });

    // Team cursors (positions in 3D, labels in HTML)
    const teamDots = TEAM.map((p) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), new THREE.MeshBasicMaterial({ color: p.color }));
      m.position.set(...p.at);
      scene.add(m);
      return m;
    });

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);

    const v = new THREE.Vector3();
    const clock = new THREE.Clock();
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = reduced ? 4 : clock.getElapsedTime();
      const L = liftRef.current;

      const ang = -0.55 + Math.sin(t * 0.08) * 0.35;
      camera.position.set(Math.sin(ang) * 46, 22 + L * 8, Math.cos(ang) * 46);
      camera.lookAt(0, 2 + L * 4, 0);

      layers.forEach((g, i) => { g.position.y = 3.8 + i * (0.6 + L * 3.2); g.visible = L > 0.02; });
      people.forEach((p, i) => {
        const u = (p.off + t * 0.018) % 1;
        const pt = curve.getPointAt(u);
        p.g.position.set(pt.x, 0, pt.z + (i ? p.lane : 0));
        p.g.visible = i === 0 || u < 0.98;
      });
      issueMeshes.forEach((m, i) => { m.rotation.y = t * 1.2; m.position.y = ISSUES[i].at[1] + Math.sin(t * 2 + i) * 0.15; });
      prod.rotation.y = t * 0.6;
      teamDots.forEach((m, i) => {
        const b = TEAM[i].at;
        m.position.set(b[0] + Math.sin(t * 0.7 + i) * 1.6, b[1] + (TEAM[i].layer ? L * 3.2 * TEAM[i].layer * 0.6 : 0), b[2] + Math.cos(t * 0.5 + i * 2) * 1.1);
      });

      renderer.render(scene, camera);

      // project HTML labels
      const box = labels.current;
      if (box) {
        const w = el.clientWidth, h = el.clientHeight;
        const place = (node, obj) => {
          v.copy(obj.position); v.project(camera);
          node.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px)`;
        };
        const nodes = box.children;
        teamDots.forEach((m, i) => place(nodes[i], m));
        issueMeshes.forEach((m, i) => place(nodes[TEAM.length + i], m));
      }
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      renderer.dispose();
      scene.traverse((o) => { o.geometry?.dispose?.(); if (o.material) [].concat(o.material).forEach((m) => m.dispose()); });
      el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="w3d">
      <div className="w3d__stage" ref={mount} role="img" aria-label="Live 3D model of the store: visitors walk an amber path through four zones, four layers float above it, issues pulse where layers clash, and five team members' cursors move over the layers they own." />
      <div className="w3d__labels" ref={labels} aria-hidden="true">
        {TEAM.map((p) => <span key={p.name} className="w3d__cursor" style={{ "--c": p.color }}><i />{p.name}</span>)}
        {ISSUES.map((s) => <span key={s.label} className="w3d__issue">{s.label}</span>)}
      </div>
      <div className="w3d__hud mono">
        <span>● Live · 5 people on this project</span>
        <label>
          Layers
          <input type="range" min="0" max="1" step="0.01" value={lift} onChange={(e) => setLift(Number(e.target.value))} aria-label="Separate the layers from the model" />
        </label>
      </div>
    </div>
  );
}
