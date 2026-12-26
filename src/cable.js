// A cable drawn as light. Messages run along it as short pulses.
import * as THREE from 'three';

const AT_ONCE = 5;

/** A way along straight lines with round corners. */
export function route(points, r = 0.18, steps = 7) {
  const p = points.map((q) => new THREE.Vector3(...q));
  const out = [p[0]];
  for (let i = 1; i < p.length - 1; i++) {
    const [a, b] = [p[i - 1], p[i + 1]].map((q) => {
      const way = q.clone().sub(p[i]);
      return way.setLength(Math.min(r, way.length() / 2)).add(p[i]);
    });
    const bend = new THREE.QuadraticBezierCurve3(a, p[i], b);
    for (let k = 0; k <= steps; k++) out.push(bend.getPoint(k / steps));
  }
  out.push(p[p.length - 1]);
  return out.map((q) => q.toArray());
}

export function cable(points, { r = 0.017, rest = 0x142a63, seg = 110, tail = 0.2, head = 0.0045 } = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
  const long = curve.getLength();
  const uniforms = {
    uAt: { value: new Float32Array(AT_ONCE).fill(-9) },
    uHue: { value: Array.from({ length: AT_ONCE }, () => new THREE.Color()) },
    uRest: { value: new THREE.Color(rest) },
  };
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(curve, seg, r, 8),
    new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying float vS; varying vec3 vN, vE; void main() { vS = uv.x; vec4 e = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vE = -e.xyz; gl_Position = projectionMatrix * e; }',
      fragmentShader: `varying float vS; varying vec3 vN, vE; uniform float uAt[${AT_ONCE}]; uniform vec3 uHue[${AT_ONCE}], uRest;
        void main() {
          float f = 1.0 - abs(dot(normalize(vN), normalize(vE)));
          vec3 c = uRest * (0.7 + 1.6 * f * f);
          for (int i = 0; i < ${AT_ONCE}; i++) {
            float d = (uAt[i] - vS) * ${long.toFixed(3)};
            float head = exp(-min(d * d / ${head.toFixed(5)}, 40.0));
            float tail = step(0.0, d) * exp(-max(d, 0.0) / ${tail.toFixed(3)});
            c += uHue[i] * (head * 6.0 + tail * 1.5);
          }
          gl_FragColor = vec4(c, 1.0);
        }`,
    }),
  );
  tube.renderOrder = 3;
  tube.frustumCulled = false;
  let n = 0;
  return {
    mesh: tube,
    curve,
    rest: uniforms.uRest.value,
    clear() {
      n = 0;
      uniforms.uAt.value.fill(-9);
    },
    /** Show a message at `k` of the way. */
    put(k, hue, power = 1) {
      if (n >= AT_ONCE || k < 0 || k > 1) return;
      uniforms.uAt.value[n] = k;
      uniforms.uHue.value[n].copy(hue).multiplyScalar(power);
      n++;
    },
  };
}
/** Colours of light. */
export const HUE = Object.fromEntries(Object.entries({ blue: 0x7ea2ff, green: 0x2fe08a, red: 0xff4a38, amber: 0xffa62b, white: 0xdfe8ff }).map(([k, v]) => [k, new THREE.Color(v)]));
