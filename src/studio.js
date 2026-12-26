// A small photo studio for "More projects". One hidden canvas draws every scene, and each card copies its own
// picture from it, so five drawings need only one connection to the graphics card.
import * as THREE from 'three';
import { canvasTexture, lerp } from './kit.js';
import { hallLight } from './light.js';
import { createPicture } from './picture.js';

const DARK = 0x0a1017;

export function createStudio(quality) {
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, depth: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.info.autoReset = false;
  const environment = hallLight(renderer);
  const glow = canvasTexture(256, 256, (c) => {
    const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, '#2a3b55');
    g.addColorStop(0.42, '#172232');
    g.addColorStop(1, '#0a1017');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
  });

  // One picture for every size of card; cards of nearly the same size share one.
  let pictures = [];
  const studio = {
    canvas,
    renderer,
    environment,
    quality,
    /** Get ready for cards of these sizes, in pixels. */
    sizes(list) {
      const spare = pictures;
      pictures = [];
      for (const [w, h] of [...list].sort((a, b) => b[0] * b[1] - a[0] * a[1])) {
        if (pictures.some((p) => fits(p, w, h))) continue;
        const p = spare.pop() ?? { picture: createPicture(renderer, { quality }) };
        if (p.w !== w || p.h !== h) p.picture.resize(w, h);
        pictures.push(Object.assign(p, { w, h }));
      }
      for (const p of spare) p.picture.resize(2, 2);
      const [W, H] = [Math.max(...pictures.map((p) => p.w)), Math.max(...pictures.map((p) => p.h))];
      if (canvas.width !== W || canvas.height !== H) renderer.setSize(W, H, false);
    },
    /** Let the graphics driver translate the shaders of a scene in the background. */
    async compile(scene, camera) {
      const { picture } = pictures[0];
      await picture.compile();
      renderer.setRenderTarget(picture.scene);
      const done = renderer.compileAsync(scene, camera);
      renderer.setRenderTarget(null);
      await done;
    },
    /** Draw a scene for a card of w x h pixels, and copy it to the whole of `c`. */
    shoot(scene, camera, w, h, c) {
      const p = pictures.find((q) => fits(q, w, h)) ?? pictures[0];
      renderer.info.reset();
      renderer.setViewport(0, 0, p.w, p.h);
      p.picture.draw(scene, camera);
      c.drawImage(canvas, 0, canvas.height - p.h, p.w, p.h, 0, 0, c.canvas.width, c.canvas.height);
    },
    /**
     * An empty stage with its lights. `reach` is how far from the middle shadows are drawn, `far` where the floor
     * gets lost in the dark.
     */
    stage({ key = [-3.4, 6, 4.2], reach = 2.6, middle = [0, 0.3, 0], near = 7, far = 15, power = 2.7, env = 0.5, floor = 0, tint = 0x1a222d, back = [0, 2.2, -6.5, 20, 11] } = {}) {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(DARK);
      scene.fog = new THREE.Fog(DARK, near, far);
      scene.environment = environment;
      scene.environmentIntensity = env;
      const sun = new THREE.DirectionalLight(0xfff0dd, power);
      sun.position.set(key[0], key[1], key[2]).add(new THREE.Vector3(...middle));
      sun.target.position.set(...middle);
      sun.castShadow = true;
      const map = quality > 1 ? 2048 : 1024;
      sun.shadow.mapSize.set(map, map);
      Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0.5, far: 16 });
      sun.shadow.radius = quality > 1 ? 4 : 2.6;
      sun.shadow.bias = -0.0004;
      sun.shadow.normalBias = 0.014;
      const rim = new THREE.DirectionalLight(0x86a4ff, 1.7);
      rim.position.set(3.4, 4.6, -5.5);
      const soft = new THREE.DirectionalLight(0xdfe8ff, 0.5);
      soft.position.set(4, 2.4, 6);
      scene.add(sun, sun.target, rim, soft);
      if (floor !== null) {
        const ground = new THREE.Mesh(new THREE.CircleGeometry(far, 48), new THREE.MeshStandardMaterial({ color: tint, roughness: 0.55 }));
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = floor;
        ground.receiveShadow = true;
        scene.add(ground);
      }
      if (back) {
        // A soft light on the wall behind, so dark parts keep their outline.
        const wall = new THREE.Mesh(new THREE.PlaneGeometry(back[3], back[4]), new THREE.MeshBasicMaterial({ map: glow, fog: false, depthWrite: false }));
        wall.position.set(back[0], back[1], back[2]);
        scene.add(wall);
      }
      return { scene, sun, rim, soft };
    },
  };
  return studio;
}
const fits = (p, w, h) => p.w >= w * 0.94 && p.h >= h * 0.94 && p.w * p.h < w * h * 1.5;

/**
 * The camera of a card. It turns around `at`, drifts a little, and follows the pointer by a few degrees.
 * `shift` moves the subject across the picture: 0.2 puts it a fifth of the width to the right.
 */
export function createView({ fov = 26, ease = 3 } = {}) {
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.3, 40);
  const to = new THREE.Vector3();
  let [clock, px, py] = [0, 0, 0];
  return {
    camera,
    /** `turn` and `tilt` in radians; `far` is the distance. */
    set({ at, turn, tilt, far, shift = [0, 0] }, w, h, dt = 0, pointer, follow = 1) {
      clock += dt;
      const on = pointer?.on && !pointer.touch;
      const k = 1 - Math.exp(-ease * dt);
      px = lerp(px, on ? (pointer.x / w) * 2 - 1 : 0, k);
      py = lerp(py, on ? (pointer.y / h) * 2 - 1 : 0, k);
      const a = turn + (px * 0.07 + Math.sin(clock * 0.31) * 0.018) * follow;
      const b = tilt + (py * 0.045 + Math.sin(clock * 0.23 + 1) * 0.01) * follow;
      to.set(...at);
      camera.position.set(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)).multiplyScalar(far).add(to);
      camera.lookAt(to);
      camera.aspect = w / h;
      camera.setViewOffset(w, h, -shift[0] * w, -shift[1] * h, w, h);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
    },
  };
}
