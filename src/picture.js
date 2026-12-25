// From light to picture: ambient shade in corners, glow around lamps, tone mapping. The scene is drawn
// in high dynamic range first, so lamps can be brighter than white.
import * as THREE from 'three';

const triangle = new THREE.BufferGeometry();
triangle.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

/** One full-screen step. */
function pass(uniforms, fragmentShader, more) {
  const m = new THREE.Mesh(
    triangle,
    new THREE.ShaderMaterial({
      uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...more,
      vertexShader: 'varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `varying vec2 vUv;\n${fragmentShader}`,
    }),
  );
  m.frustumCulled = false;
  return { uniforms, mesh: m };
}
const target = (more) => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false, ...more });
const u = (value) => ({ value });

const TOE = 0.006;
/** The colour that comes out as `hex` after the film curve below. */
export function seen(hex) {
  const c = new THREE.Color(hex);
  const before = (v) => (v + Math.sqrt(v * v + 4 * v * TOE)) / 2;
  return c.setRGB(before(c.r), before(c.g), before(c.b), THREE.LinearSRGBColorSpace);
}

const EYE = /* glsl */ `
uniform sampler2D tDepth;
uniform vec4 uEye;
uniform vec2 uClip;
float depthAt(vec2 at) { return uClip.x * uClip.y / (uClip.y - texture2D(tDepth, at).r * (uClip.y - uClip.x)); }
vec3 eyeAt(vec2 at) { float d = depthAt(at); return vec3(((at * 2.0 - 1.0) * uEye.xy + uEye.zw) * d, -d); }`;

export function createPicture(renderer, { quality }) {
  const small = quality > 1 ? {} : { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat }; // half the memory, a little coarser
  const scene = target({ depthBuffer: true, samples: 4, depthTexture: new THREE.DepthTexture(1, 1, THREE.UnsignedIntType), ...small });
  const part = quality > 1 ? 2 : 3; // the shade is this much smaller than the picture
  const [shadeA, shadeB] = [target({ format: THREE.RGFormat }), target({ format: THREE.RGFormat })];
  const glows = Array.from({ length: 5 }, () => target());
  const eye = { tDepth: u(scene.depthTexture), uEye: u(new THREE.Vector4()), uClip: u(new THREE.Vector2()) };

  // How much of the surroundings each point can see (ground-truth ambient occlusion, Jimenez et al. 2016).
  const shade = pass(
    { ...eye, uTexel: u(new THREE.Vector2()), uReach: u(0.55), uScale: u(new THREE.Vector2()) },
    /* glsl */ `${EYE}
    uniform vec2 uTexel, uScale;
    uniform float uReach;
    void main() {
      vec3 p = eyeAt(vUv);
      float d = -p.z;
      gl_FragColor = vec4(1.0, d, 0.0, 1.0);
      if (d > 26.0) return;
      vec3 l = p - eyeAt(vUv - vec2(uTexel.x, 0.0)), r = eyeAt(vUv + vec2(uTexel.x, 0.0)) - p;
      vec3 b = p - eyeAt(vUv - vec2(0.0, uTexel.y)), t = eyeAt(vUv + vec2(0.0, uTexel.y)) - p;
      vec3 n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(b.z) < abs(t.z) ? b : t));
      vec3 v = normalize(-p);
      p += n * d * 0.0012;
      vec2 span = min(uReach * uScale / d, vec2(0.16));
      float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float start = fract(spin * 7.31 + dot(gl_FragCoord.xy, vec2(0.7548777, 0.5698403)));
      float seen = 0.0;
      for (int s = 0; s < SLICES; s++) {
        float a = (float(s) + spin) * 3.14159265 / float(SLICES);
        vec2 way = vec2(cos(a), sin(a));
        vec3 flat3 = vec3(way, 0.0);
        vec3 side = flat3 - dot(flat3, v) * v;
        vec3 axis = normalize(cross(flat3, v));
        vec3 pn = n - axis * dot(n, axis);
        float len = length(pn) + 1e-5;
        float cn = clamp(dot(pn, v) / len, 0.0, 1.0);
        float g = sign(dot(side, pn)) * acos(cn);
        float low0 = cos(g + 1.5707963), low1 = cos(g - 1.5707963);
        float h0 = low0, h1 = low1;
        for (int i = 0; i < STEPS; i++) {
          float k = (float(i) + start) / float(STEPS);
          vec2 at = way * span * (k * k + 0.012);
          vec3 d0 = eyeAt(vUv + at) - p, d1 = eyeAt(vUv - at) - p;
          float l0 = length(d0), l1 = length(d1);
          h0 = max(h0, mix(low0, dot(d0, v) / l0, clamp(2.0 - 2.0 * l0 / uReach, 0.0, 1.0)));
          h1 = max(h1, mix(low1, dot(d1, v) / l1, clamp(2.0 - 2.0 * l1 / uReach, 0.0, 1.0)));
        }
        float a0 = -acos(h1), a1 = acos(h0);
        seen += len * (cn + 2.0 * a0 * sin(g) - cos(2.0 * a0 - g) + cn + 2.0 * a1 * sin(g) - cos(2.0 * a1 - g)) * 0.25;
      }
      gl_FragColor.r = mix(clamp(seen / float(SLICES), 0.03, 1.0), 1.0, smoothstep(14.0, 26.0, d));
    }`,
    { defines: { SLICES: quality > 1 ? 3 : 2, STEPS: quality > 1 ? 4 : 3 } },
  );
  const blur = pass(
    { tMap: u(null), uWay: u(new THREE.Vector2()) },
    /* glsl */ `uniform sampler2D tMap; uniform vec2 uWay;
    void main() {
      vec2 mid = texture2D(tMap, vUv).rg;
      float sum = mid.r, all = 1.0;
      for (int i = -4; i <= 4; i++) {
        if (i == 0) continue;
        vec2 s = texture2D(tMap, vUv + uWay * float(i)).rg;
        float w = exp(-float(i * i) * 0.09) * max(0.0, 1.0 - abs(s.g - mid.g) * 26.0 / mid.g);
        sum += s.r * w;
        all += w;
      }
      gl_FragColor = vec4(sum / all, mid.g, 0.0, 1.0);
    }`,
  );

  // Glow: only what is brighter than white, spread over ever smaller copies.
  const down = pass(
    { tMap: u(null), uTexel: u(new THREE.Vector2()), uFirst: u(0) },
    /* glsl */ `uniform sampler2D tMap; uniform vec2 uTexel; uniform float uFirst;
    vec4 tap(vec2 o) {
      vec3 c = min(texture2D(tMap, vUv + o * uTexel).rgb, vec3(40.0));
      if (uFirst > 0.0) {
        float top = max(c.r, max(c.g, c.b));
        c *= smoothstep(1.0, 2.6, top);
        return vec4(c, 1.0) / (1.0 + top);
      }
      return vec4(c, 1.0);
    }
    void main() {
      vec4 c = tap(vec2(0.0)) * 4.0 + tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0));
      gl_FragColor = vec4(c.rgb / c.a, 1.0);
    }`,
  );
  const up = pass(
    { tMap: u(null), uTexel: u(new THREE.Vector2()) },
    /* glsl */ `uniform sampler2D tMap; uniform vec2 uTexel;
    vec3 tap(float x, float y) { return texture2D(tMap, vUv + vec2(x, y) * uTexel).rgb; }
    void main() {
      gl_FragColor = vec4((tap(-2.0, 0.0) + tap(2.0, 0.0) + tap(0.0, -2.0) + tap(0.0, 2.0) + 2.0 * (tap(-1.0, 1.0) + tap(1.0, 1.0) + tap(-1.0, -1.0) + tap(1.0, -1.0))) / 12.0, 1.0);
    }`,
    { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true },
  );

  const finish = pass(
    { ...eye, tScene: u(scene.texture), tShade: u(shadeA.texture), tGlow: u(glows[0].texture), uShade: u(1), uGlow: u(0.05), uExposure: u(1), uHalf: u(new THREE.Vector2()) },
    /* glsl */ `${EYE}
    uniform sampler2D tScene, tShade, tGlow;
    uniform float uShade, uGlow, uExposure;
    uniform vec2 uHalf;
    float shadeAt() {
      // The shade is smaller than the picture: take the texels that lie at the same depth.
      float d = depthAt(vUv);
      vec2 cell = vUv / uHalf - 0.5, base = floor(cell), f = cell - base;
      float sum = 0.0, all = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 o = vec2(float(i & 1), float(i >> 1));
        vec2 s = texture2D(tShade, (base + o + 0.5) * uHalf).rg;
        vec2 k = mix(1.0 - f, f, o);
        float w = (k.x * k.y + 0.002) / (0.004 + abs(s.g - d) / d);
        sum += s.r * w;
        all += w;
      }
      return sum / all;
    }
    vec3 film(vec3 c) {
      // Colours stay true: the darkest tones deepen a little, and highlights roll off as in the Khronos neutral curve.
      c = c * c / (c + ${TOE});
      float peak = max(c.r, max(c.g, c.b));
      if (peak < 0.76) return c;
      float to = 1.0 - 0.0576 / (peak - 0.52);
      c *= to / peak;
      return mix(c, vec3(to), 1.0 - 1.0 / (0.15 * (peak - to) + 1.0));
    }
    void main() {
      vec3 c = texture2D(tScene, vUv).rgb;
      #ifdef SHADE
        // Lamps and sunlit faces keep their light; shaded corners lose it.
        float s = mix(1.0, shadeAt(), uShade);
        float light = dot(c, vec3(0.3, 0.5, 0.2));
        c *= mix(s, 1.0, smoothstep(0.35, 1.6, light) * 0.65);
      #endif
      c = film((c + texture2D(tGlow, vUv).rgb * uGlow) * uExposure);
      gl_FragColor = linearToOutputTexel(vec4(c, 1.0));
      // Half a step of noise keeps soft gradients free of bands.
      gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
    }`,
    { defines: quality > 0 ? { SHADE: 1 } : {} },
  );

  const run = (p, to) => {
    renderer.setRenderTarget(to);
    renderer.render(p.mesh, flat);
  };
  let [w, h] = [1, 1];
  return {
    scene,
    finish: finish.uniforms,
    shade: shade.uniforms,
    resize(width, height) {
      [w, h] = [width, height];
      scene.setSize(w, h);
      const [hw, hh] = [Math.ceil(w / part), Math.ceil(h / part)];
      shadeA.setSize(hw, hh);
      shadeB.setSize(hw, hh);
      finish.uniforms.uHalf.value.set(1 / hw, 1 / hh);
      shade.uniforms.uTexel.value.set(1 / w, 1 / h);
      glows.forEach((g, i) => g.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
    },
    /** Let the graphics driver translate the shaders of all steps in the background. */
    async compile() {
      renderer.setRenderTarget(shadeA);
      const steps = [shade, blur, down, up].map((p) => renderer.compileAsync(p.mesh, flat));
      renderer.setRenderTarget(null);
      await Promise.all([...steps, renderer.compileAsync(finish.mesh, flat)]);
    },
    /** Draw `world` as seen by `camera` on the screen. */
    draw(world, camera) {
      const shadows = renderer.shadowMap.autoUpdate;
      renderer.setRenderTarget(scene);
      renderer.render(world, camera);
      const p = camera.projectionMatrix.elements;
      eye.uEye.value.set(1 / p[0], 1 / p[5], p[8] / p[0], p[9] / p[5]);
      eye.uClip.value.set(camera.near, camera.far);
      renderer.shadowMap.autoUpdate = false;
      if (quality > 0 && finish.uniforms.uShade.value > 0) {
        shade.uniforms.uScale.value.set(p[0] / 2, p[5] / 2);
        run(shade, shadeA);
        blur.uniforms.tMap.value = shadeA.texture;
        blur.uniforms.uWay.value.set(1 / shadeA.width, 0);
        run(blur, shadeB);
        blur.uniforms.tMap.value = shadeB.texture;
        blur.uniforms.uWay.value.set(0, 1 / shadeA.height);
        run(blur, shadeA);
      }
      glows.forEach((g, i) => {
        const from = i ? glows[i - 1] : scene;
        down.uniforms.tMap.value = from.texture;
        down.uniforms.uTexel.value.set(1 / from.width, 1 / from.height);
        down.uniforms.uFirst.value = i ? 0 : 1;
        run(down, g);
      });
      const clear = renderer.autoClear;
      renderer.autoClear = false;
      for (let i = glows.length - 1; i > 0; i--) {
        up.uniforms.tMap.value = glows[i].texture;
        up.uniforms.uTexel.value.set(1 / glows[i].width, 1 / glows[i].height);
        run(up, glows[i - 1]);
      }
      renderer.autoClear = clear;
      run(finish, null);
      renderer.shadowMap.autoUpdate = shadows;
    },
  };
}
