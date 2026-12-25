// Light for the machines: what they reflect, and how their shadows fall.
import * as THREE from 'three';
import { seeded } from './kit.js';

/** Turn a scene of glowing shapes into light that comes from all around. */
export function surround(renderer, scene, { blur = 0.01, at = [0, 0, 0], size = 256 } = {}) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const { texture } = pmrem.fromScene(scene, blur, 0.1, 100, { size, position: new THREE.Vector3(...at) });
  pmrem.dispose();
  scene.traverse((o) => {
    o.geometry?.dispose();
    o.material?.dispose();
  });
  return texture;
}

/** A factory hall in the evening, seen only in reflections: rows of lamps, dim windows and dark machines. */
export function hallLight(renderer) {
  const scene = new THREE.Scene();
  const random = seeded(21);
  const box = (w, h, d, x, y, z, color, power, side = THREE.FrontSide) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side }));
    m.position.set(x, y, z);
    scene.add(m);
  };
  box(46, 9, 28, 0, 4.5, 0, 0x8a97a6, 0.16, THREE.BackSide);
  box(46, 0.1, 28, 0, 0, 0, 0x7d8588, 0.1); // floor
  box(46, 0.1, 28, 0, 8.9, 0, 0x5d6770, 0.08); // roof
  // Lamps are small and strong, so metal shows them as bright lines.
  for (const z of [-5, -0.6, 4]) for (let i = -5; i <= 5; i++) box(2.7, 0.06, 0.34, i * 4 + z * 0.3, 7.6, z, 0xffeed8, 17);
  // A wide soft light over the machine, and evening sky in the windows.
  box(4.6, 0.06, 1.8, -2.6, 6.4, 3.2, 0xfff0dc, 5);
  for (let i = -5; i <= 5; i++) box(3.4, 2.4, 0.1, i * 4, 5.2, -13.8, 0x6f9be0, 1.5);
  for (let i = -5; i <= 5; i++) box(3.4, 2.4, 0.1, i * 4, 5.6, 13.8, 0x7fa4d8, 0.7);
  for (let i = -2; i <= 2; i++) box(0.1, 3.2, 3.4, 22.8, 5, i * 5, 0x86aef0, 2.6);
  for (let i = 0; i < 46; i++) {
    const a = random() * Math.PI * 2;
    const r = 7 + random() * 5;
    const h = 0.7 + random() * 2.4;
    box(0.5 + random() * 2.6, h, 0.5 + random() * 1.8, Math.cos(a) * r * 1.7, h / 2, Math.sin(a) * r, [0x20262c, 0x39424a, 0x566069, 0xb9bfc2, 0x2743a8][(random() * 5) | 0], 0.14);
  }
  return surround(renderer, scene, { at: [0, 1.5, 0], blur: 0.006 });
}

/** Rows of ceiling lamps along x, as light on whatever this material covers. */
export const LAMPS = { rows: [-6, -2.6, 0.8, 4.2], y: 6.84, light: { value: new THREE.Color(1, 0.86, 0.68).multiplyScalar(1.7) } };
export function lampLit(material) {
  const before = material.onBeforeCompile;
  material.onBeforeCompile = (s, r) => {
    before.call(material, s, r);
    s.uniforms.uLamps = LAMPS.light;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vAt, vFace;')
      .replace('#include <fog_vertex>', '#include <fog_vertex>\nvAt = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvFace = mat3(modelMatrix) * objectNormal;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vAt, vFace;\nuniform vec3 uLamps;')
      .replace(
        '#include <lights_fragment_begin>',
        `#include <lights_fragment_begin>
        {
          float sum = 0.0;
          vec3 face = normalize(vFace);
          for (int i = 0; i < ${LAMPS.rows.length}; i++) {
            vec2 to = vec2(${LAMPS.y.toFixed(2)} - vAt.y, ${LAMPS.rows[0].toFixed(1)} + ${(LAMPS.rows[1] - LAMPS.rows[0]).toFixed(1)} * float(i) - vAt.z);
            float d2 = dot(to, to) + 0.25;
            sum += (max(0.0, dot(face.yz, to)) + 0.16 * abs(face.x) * sqrt(d2)) / d2;
          }
          // Not every lamp is as bright as the next one.
          sum *= 0.62 + 0.3 * sin(vAt.x * 0.52 + 1.0) * sin(vAt.x * 0.23 + 0.4);
          irradiance += uLamps * sum;
        }`,
      );
  };
  material.customProgramCacheKey = () => `lamps ${before}`;
  return material;
}

/**
 * Shadows with a sharp foot and a soft end, as under a real lamp: the further the edge that casts the
 * shadow, the wider the blur. `light.shadow.radius` is the widest blur, in texels of the shadow map.
 */
export function softenShadows(taps) {
  const chunk = THREE.ShaderChunk.shadowmap_pars_fragment;
  const from = chunk.indexOf('shadow = (', chunk.indexOf('interleavedGradientNoise( gl_FragCoord.xy )'));
  const to = chunk.indexOf('* 0.2;', from) + 6;
  if (from < 0 || to < from) return; // another version of three.js: keep its own shadows
  const search = Math.ceil(taps / 2);
  THREE.ShaderChunk.shadowmap_pars_fragment = `${chunk.slice(0, from)}
				float lit = 0.0;
				for ( int i = 0; i < ${search}; i ++ ) lit += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, ${search}, phi ) * radius, shadowCoord.z ) );
				if ( lit < ${search.toFixed(1)} ) {
					vec2 beyond = vec2( 0.0 );
					for ( int i = 0; i < ${search}; i ++ ) {
						vec2 at = shadowCoord.xy + vogelDiskSample( i, ${search}, phi ) * radius;
						beyond += vec2( texture( shadowMap, vec3( at, shadowCoord.z - 0.009 ) ), texture( shadowMap, vec3( at, shadowCoord.z - 0.04 ) ) );
					}
					vec3 hit = 1.0 - vec3( lit, beyond ) / ${search.toFixed(1)};
					// Mean distance to whatever blocks the light, from how much of it lies beyond each depth.
					float far = ( ( hit.x - hit.y ) * 0.08 + ( hit.y - hit.z ) * 0.45 + hit.z ) / hit.x;
					radius = max( radius * clamp( far, 0.0, 1.0 ), texelSize * 0.9 );
					shadow = 0.0;
					for ( int i = 0; i < ${taps}; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, ${taps}, phi ) * radius, shadowCoord.z ) );
					shadow /= ${taps.toFixed(1)};
				}
				${chunk.slice(to)}`;
}
