// The factory hall around the machines: floor, wall, windows, columns, lamps, racks.
import * as THREE from 'three';
import { lampLit } from './light.js';
import { seen } from './picture.js';
import { Model, S, canvasTexture, grain, mesh, rod, seeded, surf, surfaced, tone, turned } from './kit.js';

const WALL = -9.2;
const [LEFT, RIGHT] = [-22, 54];

/** Epoxy floor: cast joints, wear, and a blurred reflection of what stands on it. */
function floorMaterial(mirror) {
  const m = new THREE.MeshStandardMaterial({ color: 0x3b4146, roughness: 0.4, metalness: 0 });
  m.defines.MIRROR = mirror ? 1 : 0;
  m.onBeforeCompile = (s) => {
    s.uniforms.grainMap = grain();
    s.uniforms.tMirror = { value: mirror?.texture ?? null };
    s.uniforms.uScreen = floorScreen;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vFloor;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFloor = (modelMatrix * vec4(position, 1.0)).xz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D grainMap, tMirror;\nuniform vec2 uScreen;\nvarying vec2 vFloor;')
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float cloud = texture2D(grainMap, vFloor * 0.017).a + texture2D(grainMap, vFloor * 0.071 + 0.31).a - 1.0;
        float speck = texture2D(grainMap, vFloor * 0.9).a - 0.5;
        // Wheels and shoes polish the aisle and leave marks across it.
        float marks = texture2D(grainMap, vFloor.yx * vec2(0.05, 0.022) + 0.17).b - 0.5;
        float aisle = smoothstep(2.6, 3.4, vFloor.y) * (1.0 - smoothstep(4.6, 5.4, vFloor.y));
        diffuseColor.rgb *= 1.0 + cloud * 0.26 + speck * 0.1 - max(marks, 0.0) * 0.5 * (0.25 + aisle);
        vec2 near = abs(fract(vFloor / 3.6 + 0.22) - 0.5) * 3.6;
        vec2 fine = fwidth(vFloor);
        vec2 cut = 1.0 - smoothstep(vec2(0.006), vec2(0.014) + fine, near);
        float joint = max(cut.x * min(1.0, 0.02 / fine.x), cut.y * min(1.0, 0.02 / fine.y));
        diffuseColor.rgb *= 1.0 - 0.5 * joint;`,
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(roughness + cloud * 0.24 + speck * 0.12 + joint * 0.4 - aisle * 0.05, 0.12, 1.0);')
      .replace(
        '#include <opaque_fragment>',
        `#if MIRROR
          float facing = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float strong = (0.05 + 0.75 * pow(1.0 - facing, 4.0)) * (1.2 - roughnessFactor);
          float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
          vec3 seen = vec3(0.0);
          vec2 at = vec2(1.0 - gl_FragCoord.x / uScreen.x, gl_FragCoord.y / uScreen.y);
          for (int i = 0; i < 9; i++) {
            float r = sqrt((float(i) + 0.5) / 9.0), a = float(i) * 2.3999632 + spin;
            seen += textureLod(tMirror, at + vec2(cos(a), sin(a)) * r * vec2(0.007, 0.02) * (0.5 + roughnessFactor), 1.6).rgb;
          }
          outgoingLight = mix(outgoingLight, seen / 9.0, strong * (1.0 - joint));
        #endif
        #include <opaque_fragment>`,
      );
  };
  return lampLit(m);
}
const floorScreen = { value: new THREE.Vector2(1, 1) };

function wall() {
  const m = new Model();
  const panel = surf(0xdfe3e3, 0.1, 0.5, 0.25);
  // Ribbed sheet, folded along x.
  const ribs = (y0, y1, surface) => {
    const p = [];
    const n = [];
    const pitch = 0.42;
    const face = (x0, z0, x1, z1) => {
      const l = Math.hypot(x1 - x0, z1 - z0);
      const [nx, nz] = [-(z1 - z0) / l, (x1 - x0) / l];
      p.push(x0, y0, z0, x1, y0, z1, x1, y1, z1, x0, y0, z0, x1, y1, z1, x0, y1, z0);
      for (let i = 0; i < 6; i++) n.push(nx, 0, nz);
    };
    for (let x = LEFT; x < RIGHT; x += pitch) {
      face(x, WALL, x + 0.27, WALL);
      face(x + 0.27, WALL, x + 0.3, WALL + 0.05);
      face(x + 0.3, WALL + 0.05, x + 0.39, WALL + 0.05);
      face(x + 0.39, WALL + 0.05, x + pitch, WALL);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
    m.put(g, surface);
  };
  ribs(0.55, 3.5, panel);
  ribs(5.9, 9, panel);
  const wide = RIGHT - LEFT;
  const mid = (LEFT + RIGHT) / 2;
  m.box(surf(0x9ba19f, 0, 0.85, 0.9), wide, 0.55, 0.16, mid, 0.275, WALL + 0.02, 0.02);
  m.box(S.alu, wide, 0.08, 0.14, mid, 3.52, WALL + 0.05);
  m.box(S.alu, wide, 0.08, 0.14, mid, 5.9, WALL + 0.05);
  m.box(tone(S.white, 0xc3cacc), wide, 0.05, 0.09, mid, 4.7, WALL + 0.03);
  for (let x = LEFT; x <= RIGHT; x += 1.4) m.box(tone(S.white, 0xc3cacc), 0.06, 2.4, 0.1, x, 4.7, WALL + 0.03, 0.006);

  // Compressed air, water and cables along the wall.
  for (const [y, r, color] of [[3.02, 0.06, 0x3f6fae], [2.84, 0.045, 0x4c8a69], [2.68, 0.035, 0xb9bec0]]) {
    m.rod(tone(S.white, color), r, wide, mid, y, WALL + 0.2, 'x', 14);
    for (let x = LEFT + 1; x < RIGHT; x += 3.5) m.box(S.alu, 0.05, 0.14, 0.2, x, y, WALL + 0.14, 0.006);
  }
  m.box(S.alu, wide, 0.02, 0.34, mid, 3.24, WALL + 0.24, 0.004);
  for (const z of [0.07, 0.41]) m.box(S.alu, wide, 0.09, 0.014, mid, 3.28, WALL + z, 0.004);
  m.rod(S.black, 0.05, wide, mid, 3.29, WALL + 0.2, 'x', 8);
  m.rod(tone(S.black, 0x4a4f55), 0.035, wide, mid, 3.28, WALL + 0.31, 'x', 8);
  return m;
}

/** Steel column: an H section on a bolted plate, with a guard against forklifts. */
function column() {
  const m = new Model();
  const paint = tone(S.grey, 0xb4bcc0);
  for (const z of [-0.17, 0.17]) m.box(paint, 0.34, 9, 0.03, 0, 4.5, z, 0.006);
  m.box(paint, 0.022, 9, 0.32, 0, 4.5, 0, 0.004);
  m.box(paint, 0.62, 0.04, 0.62, 0, 0.02, 0, 0.008);
  for (const x of [-0.24, 0.24]) for (const z of [-0.24, 0.24]) {
    m.put(turned([[0.032, 0], [0.032, 0.03], [0, 0.03]], 6), S.steel, x, 0.04, z);
    m.rod(S.steel, 0.016, 0.07, x, 0.08, z, 'y', 10);
  }
  for (let i = 0; i < 6; i++) m.box(i % 2 ? S.charcoal : tone(S.yellow, 0xe3a81c), 0.4, 0.17, 0.42, 0, 0.13 + i * 0.17, 0, 0.02);
  return m;
}

function rack(seed) {
  const m = new Model();
  const random = seeded(seed);
  const post = tone(S.blue, 0x3a5a96);
  const beam = tone(S.white, 0xd9772c);
  const [w, h, d] = [3.2, 3.1, 1];
  for (const x of [-w / 2, 0, w / 2]) for (const z of [-d / 2, d / 2]) m.box(post, 0.09, h, 0.07, x, h / 2, z);
  for (const y of [0.12, 1.12, 2.12]) {
    for (const z of [-d / 2, d / 2]) m.box(beam, w, 0.11, 0.05, 0, y, z);
    m.box(tone(S.grey, 0xb39a74), w - 0.1, 0.03, d, 0, y + 0.07, 0, 0.004);
    let x = -w / 2 + 0.14;
    while (x < w / 2 - 0.5) {
      const [bw, bh] = [0.34 + random() * 0.4, 0.26 + random() * 0.44];
      if (random() < 0.8) {
        const paper = random() < 0.62;
        const s = surf(paper ? [0xb99468, 0xad875b, 0xc4a177][(random() * 3) | 0] : [0x5a7391, 0x8f9a9f, 0x6f7f78][(random() * 3) | 0], 0, paper ? 0.88 : 0.5, 0.6);
        m.box(s, bw, bh, 0.6 + random() * 0.2, x + bw / 2, y + 0.085 + bh / 2, 0.08 * random(), 0.012);
        if (paper) m.box(surf(0xd8c7a2, 0, 0.4), 0.07, 0.004, 0.7, x + bw / 2, y + 0.087 + bh, 0, 0.001).box(surf(0xf1f1ec, 0, 0.7), 0.13, 0.09, 0.004, x + bw * 0.68, y + 0.085 + bh * 0.62, 0.43, 0.001);
      }
      x += bw + 0.05 + random() * 0.12;
    }
  }
  return m;
}

/** Row of switch cabinets with doors, handles and vents. */
function cabinets(n) {
  const m = new Model();
  const body = tone(S.white, 0xcfd3d0);
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * 0.86;
    m.box(S.charcoal, 0.84, 0.12, 0.5, x, 0.06, 0);
    m.box(body, 0.85, 2.02, 0.54, x, 1.13, 0, 0.012);
    m.box(body, 0.78, 1.92, 0.02, x, 1.13, 0.28, 0.008);
    m.box(S.charcoal, 0.03, 0.2, 0.03, x + 0.33, 1.2, 0.3, 0.008);
    for (let k = 0; k < 6; k++) m.box(S.charcoal, 0.3, 0.012, 0.008, x, 0.38 + k * 0.035, 0.292, 0.002);
    m.put(rod(0.018, 0.02, 14), [S.green, S.red, S.yellow][i % 3], x - 0.2, 1.82, 0.295, Math.PI / 2);
    m.put(rod(0.018, 0.02, 14), S.white, x - 0.1, 1.82, 0.295, Math.PI / 2);
    m.box(tone(S.yellow, 0xf2c21a), 0.1, 0.1, 0.004, x + 0.2, 1.8, 0.291, 0.001);
  }
  return m;
}

function extinguisher() {
  const m = new Model();
  m.put(turned([[0.075, 0], [0.085, 0.02], [0.085, 0.36], [0.07, 0.43], [0.03, 0.47], [0.03, 0.5], [0, 0.5]], 24), S.red);
  m.rod(S.black, 0.035, 0.06, 0, 0.52, 0).box(S.black, 0.03, 0.03, 0.14, 0, 0.56, 0.03, 0.008);
  m.hose(S.black, [[0.02, 0.54, 0.03], [0.1, 0.5, 0.06], [0.11, 0.3, 0.07], [0.1, 0.12, 0.07]], 0.013);
  return m;
}

export function createHall({ X, names, quality, small }) {
  const scene = new THREE.Scene();
  scene.background = seen(0x0c1017);
  scene.fog = new THREE.Fog(0, 11, 44);
  scene.fog.color.copy(scene.background);

  const statics = wall();
  for (let x = -14; x <= 49; x += 7) statics.add(column(), x, 0, -7.4);
  for (const [i, x] of [-7.2, 6.4, 14.6, 23.2, 31, 38.6].entries()) statics.add(rack(31 + i), x, 0, -8.3);
  for (const [n, x] of [[3, 1.2], [2, 10.6], [4, 19.4], [2, 27.2], [3, 34.6]]) statics.add(cabinets(n), x, 0, -8.7);
  for (const x of [-3.5, 7, 21, 35]) statics.add(extinguisher(), x + 0.36, 0.6, -7.2);
  // Roof beams with the lamp rails under them.
  for (let x = -14; x <= 49; x += 7) statics.box(tone(S.grey, 0xb4bcc0), 0.2, 0.42, 22, x, 7.7, 1.5, 0.01);
  for (const z of [-6, -2.6, 0.8, 4.2]) statics.box(S.alu, RIGHT - LEFT, 0.05, 0.09, 16, 6.92, z, 0.006);
  const still = statics.mesh(lampLit(surfaced(new THREE.MeshStandardMaterial({ roughness: 1 }))));
  still.castShadow = false;
  scene.add(still);

  const glow = (color, power) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), toneMapped: false });
  const sky = canvasTexture(8, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    for (const [at, color] of [[0, '#16243c'], [0.55, '#2c4568'], [0.86, '#56718f'], [1, '#7f8f9c']]) g.addColorStop(at, color);
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
  const windows = new THREE.Mesh(new THREE.PlaneGeometry(RIGHT - LEFT, 2.34), new THREE.MeshBasicMaterial({ map: sky }));
  windows.position.set((LEFT + RIGHT) / 2, 4.7, WALL + 0.01);
  scene.add(windows);
  const lamps = new Model();
  for (const z of [-6, -2.6, 0.8, 4.2]) for (let x = -12; x <= 48; x += 3) lamps.box(S.white, 2.3, 0.05, 0.13, x, 6.84, z, 0.01);
  const tubes = new THREE.Mesh(lamps.geometry, glow(0xffe9cc, 6));
  scene.add(tubes);

  // Walkway lines and names, painted on the floor and worn by use.
  const paint = (w, d, x, z, color, map) => {
    const worn = new THREE.MeshStandardMaterial({ color, ...(map && { map }), roughness: 0.55, transparent: true, depthWrite: false });
    worn.onBeforeCompile = (s) => {
      s.uniforms.grainMap = grain();
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vFloor;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFloor = (modelMatrix * vec4(position, 1.0)).xz;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D grainMap;\nvarying vec2 vFloor;')
        .replace('#include <alphatest_fragment>', 'diffuseColor.a *= 0.9 - 0.5 * smoothstep(0.52, 0.66, texture2D(grainMap, vFloor * 0.16).a * 0.6 + texture2D(grainMap, vFloor * 1.3).a * 0.4);');
    };
    const m = mesh(new THREE.PlaneGeometry(w, d), lampLit(worn), x, 0.004, z);
    m.rotation.x = -Math.PI / 2;
    m.castShadow = false;
    scene.add(m);
    return m;
  };
  paint(RIGHT - LEFT, 0.1, 16, 2.9, 0xe6ad1b);
  paint(RIGHT - LEFT, 0.1, 16, 4.9, 0xe6ad1b);
  for (const [k, text] of Object.entries(names)) {
    const map = canvasTexture(1024, 128, (c) => {
      c.fillStyle = '#ffffff';
      c.font = '800 92px "Archivo Variable", sans-serif';
      if ('fontStretch' in c) c.fontStretch = 'expanded';
      c.textAlign = 'center';
      c.fillText(text, 512, 98, 1000);
    });
    paint(5.6, 0.7, X[k] + 0.2, 3.9, 0xffffff, map);
  }

  // The floor shows the hall upside down. The mirror camera stands under it, turned the right way round.
  const mirror = quality > 1 ? new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 0 }) : null;
  const floor = mesh(new THREE.PlaneGeometry(RIGHT - LEFT, 40), floorMaterial(mirror), 16, 0, 5);
  floor.rotation.x = -Math.PI / 2;
  floor.castShadow = false;
  scene.add(floor);
  const under = new THREE.PerspectiveCamera();
  under.matrixAutoUpdate = false;

  const lamp = new THREE.SpotLight(0xffe6c8, 560, 0, 0.62, 0.75, 2);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  lamp.shadow.camera.near = 3;
  lamp.shadow.camera.far = 20;
  lamp.shadow.bias = -0.0004;
  lamp.shadow.normalBias = 0.02;
  lamp.shadow.radius = small ? 9 : 20;
  const edge = new THREE.SpotLight(0x8fb4ff, 130, 0, 0.7, 0.8, 2);
  for (const l of [lamp, edge]) l.layers.enable(4); // the small camera of the hand station sees only layer 4
  scene.add(lamp, lamp.target, edge, edge.target);

  return {
    scene, mirror,
    resize(w, h) {
      floorScreen.value.set(w, h);
      mirror?.setSize(Math.ceil(w / 2), Math.ceil(h / 2));
    },
    /** Keep the lamp and its shadow over the station in view. */
    light(x) {
      lamp.target.position.set(x, 0.9, 0);
      lamp.position.set(x - 3.6, 8.6, 5.2);
      edge.target.position.set(x, 1.2, 0);
      edge.position.set(x + 4.6, 5.6, -5.4);
    },
    reflect(renderer, camera) {
      if (!mirror) return;
      under.projectionMatrix.copy(camera.projectionMatrix);
      under.projectionMatrix.elements[8] *= -1;
      under.projectionMatrixInverse.copy(under.projectionMatrix).invert();
      const e = under.matrix.copy(camera.matrixWorld).elements;
      e[0] *= -1; // x axis mirrored in the floor, then turned round
      e[2] *= -1;
      for (const i of [5, 9, 13]) e[i] *= -1;
      under.matrixWorldNeedsUpdate = true;
      under.updateMatrixWorld();
      const shadows = renderer.shadowMap.autoUpdate;
      renderer.shadowMap.autoUpdate = false;
      floor.visible = false;
      renderer.setRenderTarget(mirror);
      renderer.render(scene, under);
      renderer.setRenderTarget(null);
      floor.visible = true;
      renderer.shadowMap.autoUpdate = shadows;
    },
  };
}
