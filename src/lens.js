import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Model, S, TAU, clamp, mesh, part, surf, surfaced, turned } from './kit.js';

// The lens of the camera: six glasses in four groups with nine aperture blades in the middle, as in a real
// f/1.4 lens. A wedge of the barrel can open to show the inside. The lens looks along +z and sits on z = 0.03.

export const BLACK = surf(0x1a1c20, 0.5, 0.36, 0.2, 0.1); // anodised
const FACE = surf(0x26292e, 0.15, 0.52, 0.3);
const SATIN = surf(0x2f3338, 0.75, 0.3, 0.08, 0.35);
const SHINE = surf(0xb9bec4, 1, 0.24, 0.02, 0.1);
// Where the barrel is cut open its bare metal shows.
const BARE = surf(0xc3c9ce, 0.85, 0.36, 0.06, 0.25);
const BRASS = surf(0xd6a344, 0.9, 0.32, 0.06, 0.25);

/** Profile of a ring with a small chamfer on every edge. */
export const band = (ri, ro, z0, z1, c = 0.01) => [[ri + c, z0], [ro - c, z0], [ro, z0 + c], [ro, z1 - c], [ro - c, z1], [ri + c, z1], [ri, z1 - c], [ri, z0 + c], [ri + c, z0]];

export function extruded(shape, z0, z1, bevel = 0.012, curve = 10) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: z1 - z0 - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: curve,
  });
  return g.translate(0, 0, z0 + bevel);
}

/** Knurled ring. Its ends are bevelled, so every tooth catches the light. */
function knurl(ri, ro, z0, z1, deep = 0.012, bevel = 0.008, teeth = 118) {
  const s = new THREE.Shape();
  const step = TAU / teeth;
  for (let i = 0; i < teeth; i++) {
    for (const [f, r] of [[0, ro - deep], [0.22, ro], [0.58, ro], [0.8, ro - deep]]) {
      const a = (i + f) * step;
      s[i || f ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
  }
  s.closePath();
  s.holes.push(new THREE.Path().absarc(0, 0, ri, 0, TAU, true));
  return extruded(s, z0, z1, bevel, 64);
}

/** Thread between two heights: the steps of its profile, going up. */
const thread = (r, deep, z0, z1, n) => Array.from({ length: n }, (_, i) => [[r + deep, z0 + ((i + 0.25) / n) * (z1 - z0)], [r, z0 + ((i + 0.75) / n) * (z1 - z0)]]).flat();

// Each ring of the barrel as a closed outline [radius, z], anticlockwise from its inner lower corner.
const RINGS = [
  // Focus ring, with the filter thread inside its front edge
  [[[0.462, 0.66], [0.497, 0.66], [0.505, 0.668], [0.505, 1.565], [0.512, 1.572], [0.512, 1.592], [0.504, 1.6], [0.434, 1.6], [0.426, 1.592], [0.426, 1.55], ...thread(0.426, -0.011, 1.55, 1.47, 4), [0.414, 1.46], [0.44, 1.454], [0.44, 0.95], [0.462, 0.945]], BLACK, BARE],
  // Rear barrel with the mount thread
  [[[0.225, -0.055], [0.25, -0.055], ...thread(0.25, 0.012, -0.052, 0.022, 4), [0.25, 0.03], [0.445, 0.03], [0.47, 0.045], [0.495, 0.075], [0.495, 0.64], [0.462, 0.64], [0.462, 0.1], [0.27, 0.1], [0.24, 0.06], [0.225, 0.05]], BLACK, BARE],
  // Focusing thread
  [[[0.44, 0.4], [0.45, 0.4], ...thread(0.45, 0.011, 0.41, 0.925, 14), [0.45, 0.935], [0.44, 0.935]], BRASS, BRASS],
  // Holder of the front glasses and the ring that keeps them in
  [[[0.3, 0.87], [0.438, 0.87], [0.438, 1.395], [0.418, 1.395], [0.418, 1.278], [0.366, 1.262], [0.366, 1.056], [0.334, 1.052], [0.334, 0.915], [0.3, 0.905]], BLACK, BARE],
  [[[0.392, 1.4], [0.437, 1.4], [0.437, 1.45], [0.406, 1.45], [0.392, 1.434]], BLACK, BARE],
  // Holder of the blades
  [[[0.318, 0.695], [0.438, 0.695], [0.438, 0.8], [0.43, 0.8], [0.43, 0.725], [0.318, 0.725]], BLACK, BARE],
  // Holder of the rear glasses
  [[[0.25, 0.135], [0.438, 0.135], [0.438, 0.66], [0.266, 0.66], [0.266, 0.485], [0.313, 0.475], [0.313, 0.345], [0.302, 0.33], [0.302, 0.155], [0.25, 0.15]], BLACK, BARE],
];
const KNURLS = [[0.518, 1.215, 1.562], [0.529, 0.7, 1.085], [0.533, 0.17, 0.515]];

// The glasses: radius, then for the front and the back face [middle, how far the edge lies behind it].
const GLASSES = [
  [0.415, [1.47, 0.11], [1.33, 0.045]],
  [0.362, [1.255, 0.125], [1.06, 0]],
  [0.33, [1.06, 0], [1.03, 0.11]],
  [0.262, [0.52, -0.09], [0.47, 0]],
  [0.31, [0.47, 0], [0.285, -0.08]],
  [0.3, [0.262, 0.045], [0.125, -0.045]],
];
export const BACK_GLASS = 0.125; // where light leaves the lens
export const F_MIN = 1.4;
/** Radius of the hole for an f-number. */
export const holeAt = (f) => 0.284 * (F_MIN / f) ** 0.8;

/** Words set around a circle, as engraved on a lens front. */
const engraved = (words) => (c) => {
  c.fillStyle = '#e8ecee';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.translate(512, 512);
  words.forEach(([text, at]) => {
    const widths = [...text].map((ch) => c.measureText(ch).width + 6);
    let a = at - widths.reduce((s, w) => s + w, 0) / 2 / 440;
    [...text].forEach((ch, i) => {
      a += widths[i] / 2 / 440;
      c.save();
      c.rotate(a);
      c.fillText(ch, 0, -440);
      c.restore();
      a += widths[i] / 2 / 440;
    });
  });
};
/** A scale printed around the barrel. */
const scale = (marks, repeat) => (c, w, h) => {
  c.fillStyle = '#e8ecee';
  c.textAlign = 'center';
  const step = w / (marks.length * repeat);
  for (let i = 0; i < marks.length * repeat; i++) {
    c.fillText(marks[i % marks.length], (i + 0.5) * step, 62);
    c.fillRect((i + 0.5) * step - 2, 84, 4, h - 84);
  }
};

/** Clear glass: seen by its edge, by its coloured reflections, and a little more where the eye grazes it. */
function glasses(group) {
  const curve = (r, z, sag, up) => {
    const p = Array.from({ length: 21 }, (_, i) => new THREE.Vector2((i / 20) * r, z - sag * (i / 20) ** 2));
    return new THREE.LatheGeometry(up ? p.reverse() : p, 72).rotateX(Math.PI / 2);
  };
  const faces = [[], []];
  const rims = [];
  GLASSES.forEach(([r, front, back], i) => {
    const glued = (z) => GLASSES.some((g, k) => k !== i && (g[1][0] === z || g[2][0] === z));
    if (!glued(front[0])) faces[i % 2].push(curve(r, ...front, true));
    faces[i % 2].push(curve(r, ...back, false));
    rims.push(new THREE.LatheGeometry([new THREE.Vector2(r, back[0] - back[1]), new THREE.Vector2(r, front[0] - front[1])], 72).rotateX(Math.PI / 2));
  });
  const add = (geometry, material, order) => {
    const m = mesh(geometry, material);
    m.castShadow = m.receiveShadow = false;
    m.renderOrder = order;
    group.add(m);
    return m;
  };
  add(mergeGeometries(rims), new THREE.MeshStandardMaterial({ color: 0xb4d3da, roughness: 0.6, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false }), 2);
  add(
    mergeGeometries(faces.flat()),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vN, vV; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }',
      fragmentShader: `varying vec3 vN, vV;
        void main() { float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(mix(vec3(0.03, 0.055, 0.09), vec3(0.26, 0.38, 0.46), f), 0.07 + 0.6 * f * f * f); }`,
    }),
    3,
  );
  // Two kinds of coating: one shines blue and violet, the other amber and green.
  faces.forEach((list, i) => {
    const film = [330, 210][i];
    add(
      mergeGeometries(list),
      new THREE.MeshPhysicalMaterial({
        color: 0x000000, metalness: 0, roughness: 0.03, ior: 1.7, transparent: true, blending: THREE.AdditiveBlending, envMapIntensity: 1.5, side: THREE.DoubleSide,
        iridescence: 1, iridescenceIOR: 1.75, iridescenceThicknessMaximum: film, iridescenceThicknessMinimum: film, depthWrite: false,
      }),
      4,
    );
  });
  // What light does between the front glasses: a thin rainbow at the edge and faint coloured spots that wander.
  const flare = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uLook: { value: new THREE.Vector2() }, uPower: { value: 1 } },
    vertexShader: 'varying vec2 vAt; void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vAt; uniform vec2 uLook; uniform float uPower;
      float spot(vec2 at, float size) { vec2 d = (vAt - at) / size; return exp(-dot(d, d)); }
      void main() {
        float r = length(vAt) / ${GLASSES[0][0].toFixed(3)};
        float side = smoothstep(-0.15, 0.95, dot(normalize(vAt + 1e-5), normalize(uLook + 1e-5)) * -1.0) * min(1.0, length(uLook) * 1.6);
        vec3 ring = vec3(smoothstep(0.025, 0.0, abs(r - 0.93)), smoothstep(0.022, 0.0, abs(r - 0.955)), smoothstep(0.03, 0.0, abs(r - 0.98)));
        vec3 c = ring * vec3(0.5, 0.42, 0.95) * side;
        c += vec3(0.30, 0.02, 0.03) * spot(-uLook * 0.26, 0.085) + vec3(1.0, 0.42, 0.16) * spot(-uLook * 0.27, 0.02);
        c += vec3(0.10, 0.012, 0.03) * spot(-uLook * 0.12 + vec2(0.05, 0.09), 0.11) + vec3(0.02, 0.05, 0.13) * spot(uLook * 0.1 - vec2(0.03, 0.12), 0.14);
        gl_FragColor = vec4(c * uPower, 1.0);
      }`,
  });
  add(curve(GLASSES[0][0], ...GLASSES[0][1], true), flare, 5);
  return flare;
}

export function createLens({ lettering, font, small }) {
  const group = new THREE.Group();
  const planes = [new THREE.Plane(), new THREE.Plane()];
  const clip = { clippingPlanes: planes, clipIntersection: true, clipShadows: true };

  // The barrel, and the two faces that show when a wedge of it is taken away.
  const barrel = new Model();
  const faces = [new Model(), new Model()];
  const lay = (profile, surface, seg = small ? 72 : 112) => barrel.put(turned(profile, seg), surface, 0, 0, 0, Math.PI / 2);
  const cutFace = (outline, surface) => {
    const g = new THREE.ShapeGeometry(new THREE.Shape(outline.map(([r, z]) => new THREE.Vector2(r, z)))).rotateX(Math.PI / 2);
    faces[1].put(g, surface);
    const back = g.toNonIndexed();
    const p = back.attributes.position;
    const n = back.attributes.normal;
    for (let i = 0; i < p.count; i += 3) {
      const [x, y, z] = [p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1)];
      p.setXYZ(i + 1, p.getX(i + 2), p.getY(i + 2), p.getZ(i + 2));
      p.setXYZ(i + 2, x, y, z);
    }
    for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
    faces[0].put(back, surface);
  };
  for (const [outline, skin, metal] of RINGS) {
    lay([...outline, outline[0]], skin);
    cutFace(outline, metal);
  }
  for (const [r, z0, z1] of KNURLS) {
    barrel.put(knurl(0.465, r, z0, z1), BLACK).put(knurl(0.465, r - 0.001, z1 - 0.004, z1 + 0.008, 0.012, 0.004), SHINE);
    cutFace([[0.505, z0], [r - 0.006, z0], [r - 0.006, z1], [0.505, z1]], BARE);
  }
  // Smooth bands between the knurled rings carry the scales.
  lay([[0.516, 1.092], [0.517, 1.1], [0.509, 1.2], [0.504, 1.206]], SATIN);
  lay([[0.52, 0.522], [0.521, 0.53], [0.508, 0.632], [0.496, 0.64]], SATIN);
  lay([[0.513, 1.571], [0.513, 1.592], [0.5045, 1.6005], [0.4335, 1.6005]], FACE);
  for (const [r, a, z] of [[0.506, 2.2, 1.15], [0.492, 2.5, 0.12]]) {
    barrel.put(turned([[0.014, 0], [0.014, 0.032], [0.031, 0.032], [0.035, 0.036], [0.035, 0.08], [0.031, 0.084], [0, 0.084]], 18), S.steel, Math.cos(a) * r, Math.sin(a) * r, z, 0, 0, a - Math.PI / 2);
  }
  group.add(barrel.mesh(surfaced(new THREE.MeshStandardMaterial({ roughness: 1, ...clip }))));
  const cuts = faces.map((m) => {
    const g = new THREE.Group();
    g.add(m.mesh());
    group.add(g);
    return g;
  });

  const print = (geometry, w, h, size, draw) => {
    const map = lettering(w, h, (c) => {
      c.font = `600 ${size}px ${font}`;
      draw(c, w, h);
    });
    const m = mesh(geometry, new THREE.MeshStandardMaterial({ map, roughness: 0.6, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, ...clip }));
    m.castShadow = m.receiveShadow = false;
    group.add(m);
  };
  const wrap = (r0, r1, z0, z1) => new THREE.CylinderGeometry(r1, r0, z1 - z0, 96, 1, true).rotateX(Math.PI / 2).translate(0, 0, (z0 + z1) / 2);
  print(wrap(0.5178, 0.5098, 1.1, 1.2), 2048, 128, 54, scale(['0.2', '0.3', '0.5', '1', '2', '∞'], 3));
  print(wrap(0.5218, 0.5088, 0.53, 0.632), 2048, 128, 54, scale(['16', '11', '8', '5.6', '4', '2.8', '2', '1.4'], 2));
  print(new THREE.RingGeometry(0.42, 0.512, 96).translate(0, 0, 1.6015), 1024, 1024, 50, engraved([['25 mm  1:1.4', 0], ['C-MOUNT', Math.PI]]));

  const flare = glasses(group);

  // Aperture: each blade swings on its own pin.
  const iris = new THREE.Group();
  iris.scale.set(0.86, 0.86, 1);
  iris.position.z = 0.19;
  group.add(iris);
  const PIN = 0.445;
  const BLADES = 9;
  const RI = 0.345;
  const leaf = new THREE.Shape();
  leaf.absarc(0, 0, 0.5, -0.12, 2.35, false);
  leaf.absarc(0, 0, RI, 2.35, -0.12, true);
  const blade = mergeGeometries([
    part(new THREE.ExtrudeGeometry(leaf, { depth: 0.002, bevelEnabled: false, curveSegments: 40 }), surf(0x9aa2a9, 0.9, 0.34, 0.05, 0.4), -PIN),
    part(turned([[0.014, 0], [0.014, 0.018], [0.01, 0.022], [0, 0.022]], 16), S.steel, 0, 0, 0.002, Math.PI / 2),
  ]);
  const blades = new THREE.InstancedMesh(blade, surfaced(new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide })), BLADES);
  blades.receiveShadow = true;
  blades.frustumCulled = false;
  iris.add(blades);
  const at = new THREE.Matrix4();
  const spin = new THREE.Matrix4();

  // The wedge opens towards the viewer: its middle and half its width, as angles around the axis.
  const MIDDLE = 0.47;
  const HALF = 0.98;
  const look = new THREE.Vector3();
  return {
    group,
    /** Set the radius of the hole. */
    setHole(r) {
      // The inner edge of a blade is a circle; swinging it by `turn` brings it closer to the axis.
      const turn = 2 * Math.asin(clamp((RI - r / 0.86) / (2 * PIN), 0, 1));
      for (let i = 0; i < BLADES; i++) {
        const a = (i / BLADES) * TAU;
        blades.setMatrixAt(i, at.makeTranslation(Math.cos(a) * PIN, Math.sin(a) * PIN, 0.542 + i * 0.0035).multiply(spin.makeRotationZ(a + turn)));
      }
      blades.instanceMatrix.needsUpdate = true;
    },
    /** Open the wedge by `k`, 0 to 1. Call this once the lens stands where it will be drawn; the viewer looks along -z. */
    update(k) {
      const [a, b] = [MIDDLE - HALF * k, MIDDLE + HALF * k];
      cuts[0].rotation.z = a;
      cuts[1].rotation.z = b;
      cuts[0].visible = cuts[1].visible = k > 0.002;
      group.updateWorldMatrix(true, true);
      planes[0].setComponents(Math.sin(a), -Math.cos(a), 0, 0).applyMatrix4(group.matrixWorld);
      planes[1].setComponents(-Math.sin(b), Math.cos(b), 0, 0).applyMatrix4(group.matrixWorld);
      look.set(0, 0, 1).transformDirection(at.copy(group.matrixWorld).invert());
      flare.uniforms.uLook.value.set(look.x, look.y).divideScalar(Math.max(0.35, look.z));
      flare.uniforms.uPower.value = clamp(look.z * 2.4);
    },
  };
}
