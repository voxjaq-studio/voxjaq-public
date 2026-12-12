/*
 * VOXJAQ visuals.
 *
 * ?mode=hero   Dark, looping animation for the homepage background video:
 *              a floor plan draws itself, extrudes into a building, while
 *              code and layout panels float around it (design × development).
 *              window.renderAt(seconds) renders one deterministic frame.
 * ?mode=still  Light "clay" architectural renders of the demo models.
 *              window.renderView(model, view) renders one image.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const params = new URLSearchParams(location.search);
const W = Number(params.get('w') || 1280);
const H = Number(params.get('h') || 720);
const PR = Number(params.get('pr') || 1);

const C = {
  navy: 0x101a2b,
  navy2: 0x1b2740,
  emerald: 0x008f5a,
  emeraldBright: 0x2fbf86,
  offwhite: 0xf7f7f2,
  clay: 0xf2f1ec,
  glass: 0x1d2a40,
};

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(PR);
renderer.setSize(W, H);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const envTex = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                   */
/* ------------------------------------------------------------------ */

const clayMat = (color = C.clay) => new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0 });
const glassMat = () =>
  new THREE.MeshStandardMaterial({ color: 0x3a4a63, roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.82, envMapIntensity: 1.4 });

/** Box with its base at y0 (so it can be "extruded" by scaling y). */
function box(w, h, d, x, y0, z, mat) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(0, h / 2, 0);
  const m = new THREE.Mesh(g, mat);
  m.position.set(x, y0, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function tree(x, z, s = 1, mat = clayMat(0xe9e8e1)) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.16 * s, 2.2 * s, 8), mat);
  trunk.position.y = 1.1 * s;
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5 * s, 5), mat);
  crown.position.y = 3.1 * s;
  crown.scale.set(1, 1.15, 1);
  [trunk, crown].forEach((m) => ((m.castShadow = true), (m.receiveShadow = true), g.add(m)));
  g.position.set(x, 0, z);
  return g;
}

/* ------------------------------------------------------------------ */
/* Models                                                             */
/* ------------------------------------------------------------------ */

/** Cantilevered two-storey residence with pool. Returns parts for animation. */
function residence({ glass = true } = {}) {
  const root = new THREE.Group();
  const clay = clayMat();
  const parts = { ground: new THREE.Group(), upper: new THREE.Group(), site: new THREE.Group() };

  // Site: terrace slab, pool, trees
  parts.site.add(box(26, 0.35, 16, 1, 0, 0.5, clay));
  const water = new THREE.Mesh(
    new THREE.BoxGeometry(9, 0.05, 3.2),
    new THREE.MeshStandardMaterial({ color: 0x4fb995, roughness: 0.15, metalness: 0.1 }),
  );
  water.position.set(6.2, 0.33, 6.4);
  water.receiveShadow = true;
  parts.site.add(water);
  parts.site.add(tree(-10, 6, 1), tree(-11, -4, 0.85), tree(13, -5, 1.1));

  // Ground floor: solid service volume + glazed living volume
  parts.ground.add(box(6, 3.2, 9, -4, 0.35, 0, clay));
  parts.ground.add(box(0.35, 3.2, 9, 6.8, 0.35, 0, clay)); // end wall
  parts.ground.add(box(8, 0.3, 9, 3, 3.25, 0, clay)); // first floor slab over living
  if (glass) {
    parts.ground.add(box(7.6, 2.9, 0.08, 3, 0.35, 4.3, glassMat()));
    parts.ground.add(box(7.6, 2.9, 0.08, 3, 0.35, -4.3, glassMat()));
  }
  // Upper floor: cantilevered box with a long ribbon window
  parts.upper.add(box(15, 0.35, 7.6, 3.5, 3.55, -0.6, clay)); // floor
  parts.upper.add(box(15, 0.35, 7.6, 3.5, 6.55, -0.6, clay)); // roof
  parts.upper.add(box(15, 3.0, 0.35, 3.5, 3.9, -4.2, clay)); // back wall
  parts.upper.add(box(0.35, 3.0, 7.6, -3.85, 3.9, -0.6, clay));
  parts.upper.add(box(0.35, 3.0, 7.6, 10.85, 3.9, -0.6, clay));
  parts.upper.add(box(15, 0.9, 0.35, 3.5, 3.9, 3.05, clay)); // front parapet
  parts.upper.add(box(15, 0.55, 0.35, 3.5, 6.0, 3.05, clay)); // front fascia
  if (glass) parts.upper.add(box(14.3, 1.55, 0.08, 3.5, 4.8, 3.0, glassMat()));

  root.add(parts.site, parts.ground, parts.upper);

  // 2D plan outline (ground-floor walls and openings), drawn at y≈0.36
  const y = 0.37;
  const seg = [
    // service volume
    [-7, -4.5, -1, -4.5], [-1, -4.5, -1, 4.5], [-1, 4.5, -7, 4.5], [-7, 4.5, -7, -4.5],
    [-7, 0, -3, 0], [-3, 0, -3, -4.5], [-5, 0, -5, 4.5],
    // living volume (glazed)
    [-1, 4.3, 6.8, 4.3], [-1, -4.3, 6.8, -4.3], [6.8, -4.5, 6.8, 4.5],
    // upper floor footprint (dashed effect via short segments)
    ...Array.from({ length: 15 }, (_, i) => [-4 + i, 3.05, -3.5 + i, 3.05]),
    ...Array.from({ length: 6 }, (_, i) => [10.85, 3.05 - i * 1.25, 10.85, 2.55 - i * 1.25]),
    // pool
    [1.7, 4.8, 10.7, 4.8], [10.7, 4.8, 10.7, 8], [10.7, 8, 1.7, 8], [1.7, 8, 1.7, 4.8],
    // terrace edge
    [-12, -7.5, 14, -7.5], [14, -7.5, 14, 8.5], [14, 8.5, -12, 8.5], [-12, 8.5, -12, -7.5],
  ];
  const pos = new Float32Array(seg.length * 6);
  seg.forEach(([x1, z1, x2, z2], i) => pos.set([x1, y, z1, x2, y, z2], i * 6));
  const planGeo = new THREE.BufferGeometry();
  planGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  parts.plan = new THREE.LineSegments(planGeo, new THREE.LineBasicMaterial({ color: C.emerald }));
  parts.planSegments = seg.length;
  root.add(parts.plan);

  root.userData.parts = parts;
  return root;
}

/** Open pavilion: roof slab with a courtyard opening, slender columns, glass room. */
function pavilion() {
  const root = new THREE.Group();
  const clay = clayMat();
  root.add(box(30, 0.4, 24, 0, 0, 0, clay));
  // Roof slab around a courtyard opening (4 pieces)
  const ry = 4.2;
  root.add(box(22, 0.45, 6, 0, ry, -6, clay));
  root.add(box(22, 0.45, 6, 0, ry, 6, clay));
  root.add(box(6, 0.45, 6, -8, ry, 0, clay));
  root.add(box(6, 0.45, 6, 8, ry, 0, clay));
  // Columns
  for (const x of [-10.5, -5.25, 0, 5.25, 10.5]) {
    for (const z of [-8.5, 8.5]) root.add(box(0.28, 3.8, 0.28, x, 0.4, z, clay));
  }
  for (const z of [-3, 3]) for (const x of [-10.5, 10.5]) root.add(box(0.28, 3.8, 0.28, x, 0.4, z, clay));
  // Enclosed room (glass) and a solid core
  root.add(box(9, 3.8, 0.08, 4.5, 0.4, -3, glassMat()));
  root.add(box(0.08, 3.8, 6, 9, 0.4, -6, glassMat()));
  root.add(box(4, 3.8, 3, -6.5, 0.4, -6.5, clay));
  // Courtyard: tree and a low bench
  root.add(tree(0, 0, 1.15));
  root.add(box(4, 0.45, 0.9, 0, 0.4, 2.2, clay));
  // Low landscape walls
  root.add(box(10, 0.9, 0.3, -9, 0.4, 11.5, clay));
  root.add(tree(-13, -9, 0.9), tree(13.5, 9, 1));
  return root;
}

/* ------------------------------------------------------------------ */
/* Still renders (light clay style)                                   */
/* ------------------------------------------------------------------ */

function stillScene(model) {
  const scene = new THREE.Scene();
  const bg = 0xe9e8e2;
  scene.background = new THREE.Color(bg);
  scene.fog = new THREE.Fog(bg, 60, 120);
  scene.environment = envTex;
  scene.environmentIntensity = 0.3;
  const hemi = new THREE.HemisphereLight(0xffffff, 0xcfcabd, 0.55);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff3e2, 3.4);
  sun.position.set(-18, 26, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.camera.left = -30;
  sun.shadow.camera.right = 30;
  sun.shadow.camera.top = 30;
  sun.shadow.camera.bottom = -30;
  sun.shadow.radius = 2.5;
  sun.shadow.bias = -0.0004;
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: bg, roughness: 1, envMapIntensity: 0 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const m = model === 'pavilion' ? pavilion() : residence();
  if (m.userData.parts) m.userData.parts.plan.visible = false;
  scene.add(m);
  return { scene, model: m };
}

const views = {
  residence: {
    front: { pos: [22, 9, 30], look: [2, 3, 0], fov: 34 },
    aerial: { pos: [-26, 34, 30], look: [1, 0, 0], fov: 32 },
    street: { pos: [17, 2.2, 15], look: [2, 4.2, -1], fov: 46 },
    detail: { pos: [17.5, 5.2, 8.5], look: [8.5, 5, 1], fov: 38 },
  },
  pavilion: {
    front: { pos: [26, 10, 28], look: [0, 2, 0], fov: 34 },
    aerial: { pos: [-30, 30, -24], look: [0, 1, 0], fov: 34 },
    eye: { pos: [12, 1.7, 14], look: [-2, 2.8, 0], fov: 52 },
  },
};

window.renderView = (modelName, viewName) => {
  const { scene, model } = stillScene(modelName);
  const v = views[modelName][viewName];
  const cam = new THREE.PerspectiveCamera(v.fov, W / H, 0.1, 500);
  cam.position.set(...v.pos);
  cam.lookAt(...v.look);
  renderer.render(scene, cam);
  return true;
};

/** Ground-floor plan of the residence as a 2D architectural drawing (the "2D" in 2D → 3D). */
window.renderPlan = () => {
  const cv = document.createElement('canvas');
  cv.width = W * PR;
  cv.height = H * PR;
  const g = cv.getContext('2d');
  const S = (cv.height / 19) ; // px per metre
  const ox = cv.width / 2 - 1 * S;
  const oy = cv.height / 2 - 0.5 * S;
  const X = (x) => ox + x * S;
  const Y = (z) => oy + z * S;
  g.fillStyle = '#f7f7f2';
  g.fillRect(0, 0, cv.width, cv.height);
  // grid
  g.strokeStyle = '#e6e6dd';
  g.lineWidth = 1 * PR;
  for (let x = -30; x <= 30; x++) {
    g.beginPath(); g.moveTo(X(x), 0); g.lineTo(X(x), cv.height); g.stroke();
    g.beginPath(); g.moveTo(0, Y(x)); g.lineTo(cv.width, Y(x)); g.stroke();
  }
  const navy = '#101a2b';
  const wall = (x1, z1, x2, z2, t = 0.3) => {
    g.fillStyle = navy;
    g.fillRect(X(Math.min(x1, x2)) - (x1 === x2 ? (t * S) / 2 : 0), Y(Math.min(z1, z2)) - (z1 === z2 ? (t * S) / 2 : 0),
      Math.max(Math.abs(x2 - x1) * S, t * S), Math.max(Math.abs(z2 - z1) * S, t * S));
  };
  const line = (pts, w = 1.5, dash = []) => {
    g.strokeStyle = navy; g.lineWidth = w * PR; g.setLineDash(dash.map((d) => d * PR));
    g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(X(x), Y(z)) : g.moveTo(X(x), Y(z)))); g.stroke(); g.setLineDash([]);
  };
  // terrace edge
  line([[-12, -7.5], [14, -7.5], [14, 8.5], [-12, 8.5], [-12, -7.5]], 1.2);
  // pool
  g.fillStyle = 'rgba(0,143,90,0.16)';
  g.fillRect(X(1.7), Y(4.8), 9 * S, 3.2 * S);
  line([[1.7, 4.8], [10.7, 4.8], [10.7, 8], [1.7, 8], [1.7, 4.8]], 1.5);
  // walls (poché)
  wall(-7, -4.5, -1, -4.5); wall(-7, 4.5, -1, 4.5); wall(-7, -4.5, -7, 4.5); wall(-1, -4.5, -1, -1.2); wall(-1, 1.2, -1, 4.5);
  wall(-7, 0, -4.2, 0, 0.15); wall(-3, 0, -3, -4.5, 0.15); wall(-5, 1, -5, 4.5, 0.15);
  wall(6.8, -4.5, 6.8, 4.5, 0.35);
  // glazing to living space (double lines)
  for (const z of [-4.3, 4.3]) { line([[-1, z - 0.06], [6.8, z - 0.06]], 1.2); line([[-1, z + 0.06], [6.8, z + 0.06]], 1.2); }
  // door swings
  g.strokeStyle = navy; g.lineWidth = 1 * PR;
  g.beginPath(); g.arc(X(-4.2), Y(0), 0.9 * S, 0, Math.PI / 2); g.stroke();
  // stair
  for (let i = 0; i < 9; i++) line([[4.2 + i * 0.28, -4.2], [4.2 + i * 0.28, -2.6]], 1);
  line([[4.2, -2.6], [6.7, -2.6]], 1);
  // upper floor overhang (dashed)
  line([[-4, -4.2], [11, -4.2], [11, 3.0], [-4, 3.0]], 1.4, [10, 7]);
  // labels
  g.fillStyle = navy;
  g.font = `600 ${13 * PR}px Helvetica, Arial, sans-serif`;
  g.textAlign = 'center';
  const label = (t, x, z) => g.fillText(t, X(x), Y(z));
  label('LIVING / DINING', 2.8, 0.4); label('KITCHEN', -2, -2.3); label('STUDY', -5, -2.3); label('WC', -6, 2.8); label('ENTRY', -3, 2.8);
  label('POOL', 6.2, 6.6); label('TERRACE', -7.5, 7.2);
  g.font = `500 ${11 * PR}px Helvetica, Arial, sans-serif`;
  g.fillStyle = '#535c6c';
  label('UPPER FLOOR ABOVE', 9.2, 2.4);
  // dimension line
  line([[-7, -6.2], [6.8, -6.2]], 1);
  line([[-7, -6.5], [-7, -5.9]], 1); line([[6.8, -6.5], [6.8, -5.9]], 1);
  g.fillStyle = navy; label('13 800', -0.1, -6.45);
  // north arrow + title
  g.textAlign = 'left';
  g.font = `700 ${15 * PR}px Helvetica, Arial, sans-serif`;
  g.fillText('GROUND FLOOR PLAN', 34 * PR, cv.height - 40 * PR);
  g.font = `500 ${11 * PR}px Helvetica, Arial, sans-serif`;
  g.fillStyle = '#535c6c';
  g.fillText('HILLSIDE RESIDENCE · CONCEPT · 1:200', 34 * PR, cv.height - 22 * PR);
  // draw to the WebGL canvas via a fullscreen textured quad
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  scene.add(quad);
  renderer.render(scene, new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1));
  return true;
};

/* ------------------------------------------------------------------ */
/* Hero animation (dark)                                              */
/* ------------------------------------------------------------------ */

const T = 10; // loop length in seconds
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, t) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

function makePanel(kind, w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = Math.round((640 * h) / w);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
  );
  mesh.userData = { canvas, tex, kind };
  return mesh;
}

// Deterministic "code" lines: [indent, width, colour]
const codeLines = Array.from({ length: 16 }, (_, i) => {
  const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  const indent = [0, 1, 2, 2, 1, 2, 3, 3, 2, 1, 0, 1, 2, 2, 1, 0][i];
  return [indent, 0.18 + r * 0.45, i % 5 === 0 ? '#2fbf86' : i % 3 === 0 ? '#8ea2c4' : 'rgba(247,247,242,0.55)'];
});

function drawPanel(mesh, t) {
  const { canvas, tex, kind } = mesh.userData;
  const g = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  g.clearRect(0, 0, w, h);
  g.fillStyle = 'rgba(19,30,50,0.82)';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(47,191,134,0.55)';
  g.lineWidth = 3;
  g.strokeRect(1.5, 1.5, w - 3, h - 3);
  // window bar
  g.fillStyle = 'rgba(247,247,242,0.08)';
  g.fillRect(0, 0, w, 34);
  ['#f7f7f2', '#f7f7f2', '#2fbf86'].forEach((c, i) => {
    g.globalAlpha = i === 2 ? 0.9 : 0.35;
    g.fillStyle = c;
    g.beginPath();
    g.arc(22 + i * 20, 17, 6, 0, Math.PI * 2);
    g.fill();
  });
  g.globalAlpha = 1;

  const cyc = (t % T) / T;
  if (kind === 'code') {
    // lines "type" in over the loop and reset seamlessly behind a fade
    const shown = 16 * smooth(0.02, 0.7, cyc);
    const fade = 1 - smooth(0.86, 1, cyc);
    codeLines.forEach(([ind, len, col], i) => {
      const k = clamp(shown - i);
      if (k <= 0) return;
      g.globalAlpha = fade;
      g.fillStyle = col;
      g.fillRect(28 + ind * 26, 56 + i * 24, (w - 80) * len * k, 9);
    });
    // caret
    const ci = Math.min(15, Math.floor(shown));
    if (fade > 0.5 && Math.floor(t * 2) % 2 === 0) {
      g.fillStyle = '#2fbf86';
      g.fillRect(28 + codeLines[ci][0] * 26 + (w - 80) * codeLines[ci][1] + 6, 52 + ci * 24, 3, 17);
    }
    g.globalAlpha = 1;
  } else if (kind === 'layout') {
    // wireframe page layout assembling (design)
    const k = (a, b) => smooth(a, b, cyc) * (1 - smooth(0.88, 1, cyc));
    g.strokeStyle = 'rgba(247,247,242,0.5)';
    g.lineWidth = 2;
    g.globalAlpha = k(0.05, 0.2);
    g.fillStyle = '#2fbf86';
    g.fillRect(30, 60, 70, 10);
    g.fillStyle = 'rgba(247,247,242,0.75)';
    g.fillRect(30, 84, w * 0.5 * k(0.08, 0.3), 22);
    g.fillRect(30, 114, w * 0.38 * k(0.12, 0.34), 22);
    g.globalAlpha = k(0.2, 0.4);
    g.strokeRect(w * 0.62, 60, w * 0.32, 110);
    g.beginPath();
    g.moveTo(w * 0.62, 60);
    g.lineTo(w * 0.94, 170);
    g.moveTo(w * 0.94, 60);
    g.lineTo(w * 0.62, 170);
    g.stroke();
    g.fillStyle = '#2fbf86';
    g.fillRect(30, 150, 110 * k(0.3, 0.45), 26);
    for (let i = 0; i < 3; i++) {
      g.globalAlpha = k(0.35 + i * 0.08, 0.55 + i * 0.08);
      g.strokeRect(30 + i * ((w - 60) / 3), 200, (w - 60) / 3 - 14, h - 230);
    }
    g.globalAlpha = 1;
  } else if (kind === 'mobile') {
    const k = (a, b) => smooth(a, b, cyc) * (1 - smooth(0.88, 1, cyc));
    g.globalAlpha = k(0.1, 0.3);
    g.fillStyle = '#2fbf86';
    g.fillRect(24, 56, 40, 8);
    g.fillStyle = 'rgba(247,247,242,0.75)';
    g.fillRect(24, 76, (w - 48) * k(0.15, 0.35), 18);
    g.fillRect(24, 100, (w - 90) * k(0.2, 0.4), 18);
    g.strokeStyle = 'rgba(247,247,242,0.5)';
    g.lineWidth = 2;
    g.globalAlpha = k(0.3, 0.5);
    g.strokeRect(24, 136, w - 48, h * 0.3);
    g.globalAlpha = k(0.45, 0.6);
    g.fillStyle = '#2fbf86';
    g.fillRect(24, 150 + h * 0.3, 90, 26);
    g.globalAlpha = k(0.5, 0.7);
    g.strokeRect(24, 196 + h * 0.3, w - 48, h * 0.18);
    g.globalAlpha = 1;
  }
  tex.needsUpdate = true;
}

let hero;
function buildHero() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(C.navy);
  scene.fog = new THREE.Fog(C.navy, 45, 95);

  scene.environment = envTex;
  scene.environmentIntensity = 0.35;
  scene.add(new THREE.HemisphereLight(0xcfd8ea, 0x0b1220, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.0);
  key.position.set(-16, 24, 18);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26 });
  key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x2fbf86, 0.9);
  rim.position.set(20, 8, -20);
  scene.add(rim);

  // floor + construction grid
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400),
    new THREE.MeshStandardMaterial({ color: 0x131f33, roughness: 1 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const grid = new THREE.GridHelper(120, 60, 0x24324d, 0x1c2840);
  grid.position.y = 0.01;
  scene.add(grid);

  const model = residence();
  const p = model.userData.parts;
  // Edge overlays so the building reads as a "wireframe" while it extrudes.
  const edgeMat = new THREE.LineBasicMaterial({ color: C.emeraldBright, transparent: true });
  const solids = [];
  for (const grp of [p.site, p.ground, p.upper]) {
    grp.traverse((o) => {
      if (o.isMesh) {
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 20), edgeMat);
        o.add(e);
        o.material = o.material.clone();
        o.material.transparent = true;
        o.userData.baseOpacity = o.material.opacity;
        solids.push(o);
      }
    });
  }
  scene.add(model);

  const panels = [
    Object.assign(makePanel('code', 10, 6.8), { base: [-24, 9.5, -4], ry: 0.75, ph: 0 }),
    Object.assign(makePanel('layout', 11, 7), { base: [9, 13.5, -17], ry: -0.35, ph: 1 }),
    Object.assign(makePanel('mobile', 3.8, 7.2), { base: [20, 5.2, 9], ry: -0.95, ph: 2 }),
  ];
  panels.forEach((m) => scene.add(m));

  const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 300);
  // Shift the image so the building sits right of centre, leaving room for the headline.
  cam.setViewOffset(W, H, -W * 0.2, H * 0.1, W, H);
  hero = { scene, cam, p, solids, panels, edgeMat };
}

window.renderAt = (t) => {
  if (!hero) buildHero();
  const { scene, cam, p, solids, panels, edgeMat } = hero;
  const tt = t % T;
  const TAU = Math.PI * 2;

  // plan draws on, and un-draws at the end of the loop
  const planIn = smooth(0.0, 2.2, tt);
  const planOut = smooth(9.0, 10.0, tt);
  const nSeg = Math.round(p.planSegments * planIn * (1 - planOut));
  p.plan.geometry.setDrawRange(0, nSeg * 2);

  // extrusion: site, ground floor, then upper floor; retracts at the end
  const retract = 1 - smooth(8.3, 9.6, tt);
  const e = (a, b) => Math.max(0.001, smooth(a, b, tt) * retract);
  p.site.scale.y = e(1.4, 2.6);
  p.ground.scale.y = e(1.9, 3.6);
  p.upper.scale.y = e(3.0, 4.9);
  p.site.visible = p.site.scale.y > 0.01;
  p.ground.visible = p.ground.scale.y > 0.01;
  p.upper.visible = p.upper.scale.y > 0.01;

  // surfaces fade in after the wireframe
  const solid = smooth(4.2, 5.8, tt) * (1 - smooth(7.8, 8.8, tt));
  solids.forEach((o) => (o.material.opacity = o.userData.baseOpacity * solid));
  edgeMat.opacity = 0.95 - 0.55 * solid;

  // floating panels
  panels.forEach((m) => {
    drawPanel(m, tt + m.ph * 0.4);
    m.position.set(m.base[0], m.base[1] + Math.sin((TAU * tt) / T + m.ph) * 0.6, m.base[2]);
    m.rotation.y = m.ry + Math.sin((TAU * tt) / T + m.ph) * 0.05;
  });

  // camera: slow periodic orbit so the loop is seamless
  const a = 0.62 + 0.22 * Math.sin((TAU * tt) / T);
  const r = 52 + 2 * Math.cos((TAU * tt) / T);
  cam.position.set(Math.sin(a) * r + 2, 15 + 2 * Math.sin((TAU * tt) / T + 1), Math.cos(a) * r);
  cam.lookAt(2, 3.2, 0);
  renderer.render(scene, cam);
  return true;
};

window.ready = true;
