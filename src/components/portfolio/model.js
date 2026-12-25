/*
 * The 3D scene on the Portfolio page: a simplified model of the apartment
 * building standing on a phone.
 *
 * This file is only downloaded after the page has loaded, and never on slow
 * or data-saving connections (see Stage.jsx). Units are metres. The
 * building's shape and the final camera were measured from the finished
 * render, so the last frame lines up with exterior.webp.
 */
import {
  BoxGeometry,
  BufferGeometry,
  Camera,
  Color,
  DirectionalLight,
  DoubleSide,
  EdgesGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Path,
  PCFShadowMap,
  Scene,
  Shape,
  Vector2,
  WebGLRenderer,
} from 'three';

const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => x * x * (3 - 2 * x);
const range = (t, a, b) => smooth(clamp((t - a) / (b - a)));

/* Camera that took the finished render (its image is 1920 x 1080 px). */
const SHOT = { pos: [43.738, -32.745, 5.456], yaw: 0.8007, pitch: 0.03866, roll: -0.00097, focal: 2642.4, dist: 50 };
/* Opening view. `focal` is worked out from the screen size in setCamera. */
const OPEN = { target: [10.45, 4.4, 3.4], yaw: 0.42, pitch: -0.42, dist: 62 };

/* ---------- Building ---------- */

/** Collects shapes by material so the whole building is a handful of draws. */
function collector() {
  const solids = {};
  const edges = [];
  const push = (key, geo, outline) => {
    (solids[key] ??= []).push(geo.index ? geo.toNonIndexed() : geo);
    if (outline) edges.push(new EdgesGeometry(geo));
  };
  const join = (list, names) => {
    const out = new BufferGeometry();
    for (const [name, size] of names) {
      const total = list.reduce((n, g) => n + g.attributes[name].array.length, 0);
      const data = new Float32Array(total);
      let at = 0;
      for (const g of list) {
        data.set(g.attributes[name].array, at);
        at += g.attributes[name].array.length;
      }
      out.setAttribute(name, new Float32BufferAttribute(data, size));
    }
    return out;
  };
  return {
    push,
    solid: (key) => join(solids[key], [['position', 3], ['normal', 3]]),
    outline: () => join(edges, [['position', 3]]),
  };
}

/** x = along the front, y = towards the back, z = up. */
function buildApartment(c) {
  const box = (key, x0, x1, y0, y1, z0, z1) => {
    const g = new BoxGeometry(x1 - x0, z1 - z0, y1 - y0);
    g.translate((x0 + x1) / 2, (z0 + z1) / 2, -(y0 + y1) / 2);
    c.push(key, g, key === 'wall' || key === 'brick');
  };

  // A wall with window openings. dir 'x' runs along the front, 'y' along a side.
  const wall = (key, dir, u0, u1, z0, z1, d0, d1, holes = []) => {
    const pts = (list) => list.map(([x, y]) => new Vector2(x, y));
    const shape = new Shape(pts([[u0, z0], [u1, z0], [u1, z1], [u0, z1]]));
    for (const [a, b, lo, hi] of holes) shape.holes.push(new Path(pts([[a, lo], [a, hi], [b, hi], [b, lo]])));
    const g = new ExtrudeGeometry(shape, { depth: d1 - d0, bevelEnabled: false });
    if (dir === 'x') g.translate(0, 0, -d1);
    else g.applyMatrix4(new Matrix4().set(0, 0, 1, d0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 0, 1));
    c.push(key, g, true);

    const mid = (d0 + d1) / 2;
    const part = (k, a, b, lo, hi, e) =>
      dir === 'x' ? box(k, a, b, mid - e, mid + e, lo, hi) : box(k, mid - e, mid + e, a, b, lo, hi);
    for (const [a, b, lo, hi, panes = 2] of holes) {
      const w = 0.035;
      part('glass', a, b, lo, hi, 0.01);
      part('frame', a, b, lo, lo + w * 2, 0.04);
      part('frame', a, b, hi - w * 2, hi, 0.04);
      for (let i = 0; i <= panes; i++) {
        const x = lerp(a + w, b - w, i / panes);
        part('frame', x - w, x + w, lo, hi, 0.04);
      }
    }
  };

  const L = 20.9; // length
  const D = 10.37; // depth
  const TOP = 9.96;
  const F = 1.466; // how far the upper floors stand forward
  const O = 0.67;

  // Sides and back
  const side = [];
  for (const z of [1.25, 4.3, 7.33]) side.push([1.97, 3.52, z, z + 1.53], [4.97, 5.7, z + 0.5, z + 1.45, 1], [6.7, 8.25, z, z + 1.53]);
  wall('wall', 'y', 0.12, D, 0.48, TOP, L - 0.18, L, side);
  wall('wall', 'y', 0.12, D, 0.48, TOP, 0, 0.18, side);
  box('brick', L - 0.18, L + 0.02, 0.12, D, 0, 0.48);
  box('brick', -0.02, 0.18, 0.12, D, 0, 0.48);
  wall('wall', 'x', 0.18, L - 0.18, 0, TOP, D - 0.18, D);

  // Ground floor and entrance
  wall('wall', 'x', 4.46, 9.05, 0.48, 3.48, 0, 0.18, [[5.6, 8.04, 1.48, 2.98, 3]]);
  wall('wall', 'x', 11.63, 16.44, 0.48, 3.48, 0, 0.18, [[12.9, 15.32, 1.48, 2.98, 3]]);
  box('brick', 4.46, 9.05, -0.02, 0.18, 0, 0.48);
  box('brick', 11.63, 16.44, -0.02, 0.18, 0, 0.48);
  wall('wall', 'x', 9.05, 11.63, 0.4, 3.48, -0.45, -0.3, [[9.55, 11.25, 0.45, 3.2]]);
  box('wall', 9.05, 9.2, -0.3, 0, 0.4, 3.48);
  box('wall', 11.48, 11.63, -0.3, 0, 0.4, 3.48);
  for (let i = 0; i < 3; i++) box('wall', 8.95, 11.73, -0.45 - 0.3 * (3 - i), -0.3, 0.13 * i, 0.13 * (i + 1));

  // Upper floors
  wall('wall', 'x', 4.46, 9.0, 3.48, TOP, -F, -F + 0.18, [[5.65, 8.06, 4.5, 5.99, 3], [5.65, 8.03, 7.5, 9.04, 3]]);
  wall('wall', 'x', 11.68, 16.44, 3.48, TOP, -F, -F + 0.18, [[12.87, 15.26, 4.5, 5.99, 3], [12.94, 15.34, 7.5, 9.04, 3]]);
  for (const x of [4.46, 16.26]) box('wall', x, x + 0.18, -F + 0.18, 1.3, 3.48, TOP - 0.02);
  box('wall', 4.64, 16.26, -F + 0.18, 0.1, 3.48, 3.6);

  // Balconies, mirrored left and right
  for (const left of [false, true]) {
    const X = (a, b) => (left ? [L - b, L - a] : [a, b]);
    const holes = [];
    for (const z of [0.48, 3.77, 6.9]) {
      holes.push([...X(18.2, 19.8), z + 0.85, z + 2.3], [...X(16.95, 17.85), z + 0.03, z + 2.25, 1]);
    }
    wall('wall', 'x', ...X(16.44, L - 0.18), 0.48, TOP - 0.02, 1.22, 1.36, holes);
    box('brick', ...X(20.1, L), 0, 0.12, 0, 6.5);
    box('brick', ...X(16.44, 20.1), -0.02, 0.12, 0, 0.48);
    box('wall', ...X(16.44, 20.1), 0.12, 1.22, 0.3, 0.46);
    box('wall', ...X(16.44, 20.1), 0, 1.22, 3.3, 3.77);
    box('wall', ...X(16.44, 20.1), -F, 1.22, 6.5, 6.89);
    box('brick', ...X(16.44, L + O), -F, -F + 0.3, 9.23, TOP);
    box('brick', ...X(20.1, L + O), -F, -F + 0.3, 6.5, 9.23);
    box('brick', ...X(L + O - 0.2, L + O), -F + 0.3, 1.2, 6.5, TOP);
    box('brick', ...X(L, L + O - 0.2), 1.0, 1.2, 6.5, TOP);
    box('wall', ...X(20.1, L + O - 0.2), -F + 0.3, 1.0, 6.5, 6.7);
    box('wall', ...X(16.44, L + O - 0.2), -F + 0.3, 1.2, TOP - 0.2, TOP - 0.02);
    for (const [z, y] of [[0.5, 0.05], [3.77, 0.05], [6.89, -F + 0.08]]) {
      for (let i = 0; i < 5; i++) box('metal', ...X(16.46, 20.1), y, y + 0.05, z + 0.06 + i * 0.2, z + 0.1 + i * 0.2);
      for (let i = 0; i <= 5; i++) box('metal', ...X(16.48 + i * 0.715, 16.52 + i * 0.715), y, y + 0.04, z, z + 0.88);
    }
  }
  box('wall', 0.18, L - 0.18, 0.18, D - 0.18, TOP - 0.2, TOP - 0.03);

  // Stair tower
  wall('brick', 'x', 9.0, 11.68, 3.48, 13.06, -1.814, -1.6, [[9.81, 10.8, 4.05, 12.47, 1]]);
  box('brick', 9.0, 9.2, -1.6, 4.85, 3.48, 13.06);
  box('brick', 11.48, 11.68, -1.6, 4.85, 3.48, 13.06);
  box('brick', 9.2, 11.48, 4.65, 4.85, TOP, 13.06);
  box('brick', 9.2, 11.48, -1.6, 4.65, 12.86, 13.04);
  box('brick', 9.2, 11.48, -1.6, -0.3, 3.48, 3.6);
  for (const z of [6.55, 9.75]) box('metal', 9.81, 10.8, -1.76, -1.68, z, z + 0.18);

  // Roof railing
  const rail = (x0, x1, y0, y1) => {
    const alongY = x1 - x0 < 0.1;
    const n = Math.round(Math.max(x1 - x0, y1 - y0) / 1.05);
    box('metal', x0, x1, y0, y1, 10.9, 10.96);
    box('metal', x0, x1, y0, y1, 10.5, 10.53);
    for (let i = 0; i <= n; i++) {
      const x = lerp(x0, x1 - 0.05, i / n);
      const y = lerp(y0, y1 - 0.05, i / n);
      if (alongY) box('metal', x0, x1, y, y + 0.05, TOP - 0.02, 10.93);
      else box('metal', x, x + 0.05, y0, y1, TOP - 0.02, 10.93);
    }
  };
  rail(-0.2, 8.98, -1.2, -1.15);
  rail(11.7, 20.72, -1.2, -1.15);
  rail(20.7, 20.75, -1.15, 10.3);
  rail(-0.2, -0.15, -1.15, 10.3);
  rail(-0.2, 20.75, 10.28, 10.33);
}

/* ---------- Phone ---------- */

function slab(x0, x1, y0, y1, r, depth, bevel) {
  const s = new Shape();
  s.moveTo(x0 + r, y0);
  s.lineTo(x1 - r, y0);
  s.absarc(x1 - r, y0 + r, r, -Math.PI / 2, 0);
  s.lineTo(x1, y1 - r);
  s.absarc(x1 - r, y1 - r, r, 0, Math.PI / 2);
  s.lineTo(x0 + r, y1);
  s.absarc(x0 + r, y1 - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x0, y0 + r);
  s.absarc(x0 + r, y0 + r, r, Math.PI, Math.PI * 1.5);
  const g = new ExtrudeGeometry(s, {
    depth,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 14,
  });
  g.rotateX(-Math.PI / 2);
  return g;
}

function buildPhone() {
  const phone = new Group();
  const mats = [];
  const add = (geo, color, y, opts = {}) => {
    const mat = new MeshStandardMaterial({ color, roughness: 0.6, transparent: true, ...opts });
    const mesh = new Mesh(geo, mat);
    mesh.position.y = y;
    mesh.receiveShadow = true;
    mats.push(mat);
    phone.add(mesh);
  };
  add(slab(-6.6, 27.5, -5.4, 13.0, 2.6, 0.75, 0.22), 0x3a465b, -1.25, { roughness: 0.35 });
  add(slab(-6.4, 27.3, -5.2, 12.8, 2.4, 0.02, 0), 0x080d16, -0.29, { roughness: 0.4 }); // bezel
  add(slab(-5.75, 26.65, -4.55, 12.15, 1.85, 0.02, 0), 0x007f4f, -0.27);
  // Side buttons, on the long edge facing the viewer
  for (const [a, b] of [[1.2, 3.4], [4.2, 6.4]]) {
    const g = new BoxGeometry(b - a, 0.34, 0.3);
    g.translate((a + b) / 2, 0.38, 5.62);
    add(g, 0x55637b, -1.25, { roughness: 0.35 });
  }
  // On the screen: a path to the door, parking bays, camera slot and home bar
  const flat = (x0, x1, y0, y1, color, r = 0.12) => add(slab(x0, x1, y0, y1, r, 0.02, 0), color, -0.24);
  flat(8.9, 11.8, -4.55, 0.5, 0xd9ddd2);
  flat(-4.6, 8.3, -3.9, -3.75, 0x7fc7a5, 0.05);
  flat(12.4, 25.5, -3.9, -3.75, 0x7fc7a5, 0.05);
  for (let i = 0; i < 4; i++) flat(22.6, 25.6, 0.6 + i * 2.6, 0.75 + i * 2.6, 0x7fc7a5, 0.05);
  flat(-5.3, -4.5, 1.9, 5.7, 0x080d16, 0.39);
  flat(26.05, 26.3, 1.2, 6.4, 0xf7f7f2, 0.12);
  // Model-maker's trees
  for (const [x, y, s] of [[-2.6, -2.2, 1.15], [-3.1, 8.6, 1.5], [2.4, -3.0, 0.8], [17.2, -3.0, 0.85], [24.2, -2.4, 1.2], [24.4, 11.0, 1.05]]) {
    const mat = new MeshStandardMaterial({ color: 0xf3f3ec, roughness: 1, flatShading: true, transparent: true });
    const m = new Mesh(new IcosahedronGeometry(s, 1), mat);
    m.position.set(x, s * 1.35, -y);
    m.castShadow = true;
    const t = new Mesh(new BoxGeometry(0.16, s, 0.16), mat);
    t.position.set(x, s * 0.3, -y);
    phone.add(m, t);
    mats.push(mat);
  }
  return { phone, mats };
}

/* ---------- Scene ---------- */

export function createModel(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // nothing in the scene moves relative to the sun
  renderer.shadowMap.needsUpdate = true;

  const scene = new Scene();
  scene.add(new HemisphereLight(0xffffff, 0x8fa39a, 1.35));
  const sun = new DirectionalLight(0xfff1de, 2.5);
  sun.position.set(19, 27, 18);
  sun.target.position.set(10.45, 0, -5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 90 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  // The building starts as a white model. `paint` is the height the real
  // materials have climbed to, with a green line at the edge.
  const paint = { value: -1 };
  const material = (color, clay = 0xf6f6f0, opts = {}) => {
    const m = new MeshStandardMaterial({ color, roughness: 1, side: DoubleSide, ...opts });
    m.onBeforeCompile = (s) => {
      s.uniforms.uPaint = paint;
      s.uniforms.uClay = { value: new Color(clay) };
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vUp;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvUp = transformed.y;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vUp;\nuniform float uPaint;\nuniform vec3 uClay;')
        .replace('#include <color_fragment>', 'diffuseColor.rgb = mix(uClay, diffuseColor.rgb, step(vUp, uPaint));')
        .replace(
          '#include <emissivemap_fragment>',
          'totalEmissiveRadiance += vec3(0.0, 0.75, 0.42) * (1.0 - smoothstep(0.0, 0.16, abs(vUp - uPaint)));',
        );
    };
    return m;
  };
  const c = collector();
  buildApartment(c);
  const parts = {
    wall: material(0xe0d3c2),
    brick: material(0xa04a30),
    frame: material(0xf4f2ee),
    glass: material(0x5d6f7c, 0x9fb0b4, { roughness: 0.35 }),
    metal: material(0x23282f, 0x6b7787),
  };
  for (const [key, mat] of Object.entries(parts)) {
    const mesh = new Mesh(c.solid(key), mat);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
  }
  const lines = new LineBasicMaterial({ color: 0x101a2b, transparent: true, opacity: 0.3 });
  scene.add(new LineSegments(c.outline(), lines));

  const { phone, mats } = buildPhone();
  scene.add(phone);

  /* Camera built by hand so it can match the render exactly. */
  const cam = new Camera();
  cam.matrixAutoUpdate = false;
  cam.matrixWorldAutoUpdate = false;
  const dir = (yaw, pitch) => [-Math.sin(yaw) * Math.cos(pitch), Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch)];
  const shotTarget = SHOT.pos.map((v, i) => v + dir(SHOT.yaw, SHOT.pitch)[i] * SHOT.dist);

  let W = 1;
  let H = 1;
  let frame = null;

  function setCamera(k, turn) {
    // k: 0 = opening view, 1 = exactly where the finished render was taken
    const yaw = lerp(OPEN.yaw + turn, SHOT.yaw, k);
    const pitch = lerp(OPEN.pitch, SHOT.pitch, k);
    const roll = SHOT.roll * k;
    const dist = lerp(OPEN.dist, SHOT.dist, k);
    const target = OPEN.target.map((v, i) => lerp(v, shotTarget[i], k));
    const openFocal = Math.min(1.7 * W, 1.75 * H);
    const scale = frame.width / 1920;
    const focal = Math.exp(lerp(Math.log(openFocal), Math.log(SHOT.focal * scale), k));
    const cx = lerp(W / 2, frame.x + frame.width / 2, k);
    const cy = lerp(H * frame.openY, frame.y + frame.height / 2, k);

    const f = dir(yaw, pitch);
    const r0 = [Math.cos(yaw), Math.sin(yaw), 0];
    const u0 = [r0[1] * f[2] - r0[2] * f[1], r0[2] * f[0] - r0[0] * f[2], r0[0] * f[1] - r0[1] * f[0]];
    const r = r0.map((v, i) => v * Math.cos(roll) + u0[i] * Math.sin(roll));
    const u = u0.map((v, i) => v * Math.cos(roll) - r0[i] * Math.sin(roll));
    const p = target.map((v, i) => v - f[i] * dist);
    const [R, U, B, P] = [r, u, f, p].map((v) => [v[0], v[2], -v[1]]);
    const near = 5;
    const far = 200;
    cam.matrixWorld.set(R[0], U[0], -B[0], P[0], R[1], U[1], -B[1], P[1], R[2], U[2], -B[2], P[2], 0, 0, 0, 1);
    cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    cam.projectionMatrix.set(
      (2 * focal) / W, 0, 1 - (2 * cx) / W, 0,
      0, (2 * focal) / H, (2 * cy) / H - 1, 0,
      0, 0, -(far + near) / (far - near), (-2 * far * near) / (far - near),
      0, 0, -1, 0,
    );
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  }

  return {
    /** `picture` is where the finished render sits on screen, in pixels. */
    resize(width, height, picture) {
      W = width;
      H = height;
      frame = picture;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(W, H, false);
    },
    /** t: 0 to 1 through the scene. turn: small pointer-driven rotation. */
    draw(t, turn = 0) {
      const gone = range(t, 0.3, 0.72);
      paint.value = lerp(-0.4, 13.6, range(t, 0.12, 0.8));
      lines.opacity = 0.3 * (1 - range(t, 0.5, 0.95));
      phone.visible = gone < 0.999;
      phone.position.y = -gone * 7;
      for (const m of mats) m.opacity = 1 - gone;
      setCamera(range(t, 0, 1), turn * (1 - range(t, 0, 0.6)));
      renderer.render(scene, cam);
    },
    dispose() {
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      sun.shadow.map?.dispose();
      renderer.dispose();
    },
  };
}
