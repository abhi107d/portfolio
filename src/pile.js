// Flanges that tip off the end of a belt and fall into a crate: rigid bodies against the crate, the edge they tip
// over and each other. Extended position based dynamics (Müller et al., Detailed Rigid Body Simulation, 2020).
import * as THREE from 'three';
import { TAU } from './kit.js';

const PLATE = 0.09; // thickness of the disc
const TALL = 0.17; // with its hub
const HUB = 0.47; // hub radius, as a share of the disc's
const LOW = 0.058; // centre of mass above the lower face
const STEP = 1 / 400;
const GRAVITY = 9.8;

const [A, B, C, D, E, F, G] = Array.from({ length: 7 }, () => new THREE.Vector3());
const [Q, R] = [new THREE.Quaternion(), new THREE.Quaternion()];

/** Points spread over the surface of a flange, seen from its centre of mass. */
function skin(r) {
  const out = [];
  const ring = (radius, y, n, turn = 0) => {
    for (let i = 0; i < n; i++) out.push(new THREE.Vector3(Math.cos(((i + turn) / n) * TAU) * radius, y - LOW, Math.sin(((i + turn) / n) * TAU) * radius));
  };
  ring(r, 0, 16);
  ring(r, PLATE, 16, 0.5);
  ring(r * HUB, TALL, 8);
  return out;
}

/** How deep a point (from the centre of mass, in the flange's own axes) is inside it; `n` gets the shortest way out. */
function inside(r, p, n) {
  const y = p.y + LOW;
  const out = Math.hypot(p.x, p.z);
  if (y <= 0 || y >= TALL || out >= r) return 0;
  const hub = r * HUB;
  const top = out < hub ? TALL : PLATE;
  if (y >= top) return 0;
  const side = (y < PLATE ? r : hub) - out;
  const up = top - y;
  if (side < y && side < up) n.set(p.x / (out || 1), 0, p.z / (out || 1));
  else n.set(0, up < y ? 1 : -1, 0);
  return Math.min(side, up, y);
}

class Body {
  p = new THREE.Vector3(); // centre of mass
  q = new THREE.Quaternion();
  v = new THREE.Vector3();
  w = new THREE.Vector3();
  p0 = new THREE.Vector3();
  q0 = new THREE.Quaternion();
  quiet = 0;
  still = false;
  touched = false; // now
  landed = false; // ever, in the crate
  constructor(r) {
    this.r = r;
    this.skin = skin(r);
    this.axial = 2 / (r * r); // inverse inertia about its axis ...
    this.across = 1 / ((r * r) / 4 + (TALL * TALL) / 14); // ... and across it, for a mass of 1
  }
  /** How easily a push along n at the offset r moves the body. */
  ease(r, n) {
    if (this.still) return 0;
    G.crossVectors(r, n).applyQuaternion(R.copy(this.q).conjugate());
    return 1 + (G.x * G.x + G.z * G.z) * this.across + G.y * G.y * this.axial;
  }
  push(r, n, much) {
    if (this.still) return;
    this.p.addScaledVector(n, much);
    G.crossVectors(r, n).applyQuaternion(R.copy(this.q).conjugate());
    G.set(G.x * this.across, G.y * this.axial, G.z * this.across).applyQuaternion(this.q).multiplyScalar(much * 0.5);
    const { x, y, z, w } = this.q;
    this.q.set(x + G.x * w + G.y * z - G.z * y, y + G.y * w + G.z * x - G.x * z, z + G.z * w + G.x * y - G.y * x, w - G.x * x - G.y * y - G.z * z).normalize();
  }
}

/**
 * A crate standing on the floor in front of an edge. Its own axes: z points away from the edge, x along it, y up,
 * with the origin on the floor in the middle. `wide` and `deep` are half the inside; `edge` is where parts tip over.
 */
export function createPile({ at, turn = 0, wide, deep, rim, floor = 0.034, edge, most, onLeave }) {
  const frame = new THREE.Object3D();
  frame.position.fromArray(at);
  frame.rotation.y = turn;
  frame.updateMatrix();
  const back = frame.quaternion.clone().conjugate();
  const bodies = [];

  /** Move `a` along n (and `b` the other way) until they no longer overlap, with friction. */
  function settle(a, la, b, lb, n, depth, grip) {
    A.copy(la).applyQuaternion(a.q);
    if (b) B.copy(lb).applyQuaternion(b.q);
    // In a stack the lower part gives way less, which keeps the heap calm.
    const share = b ? (b.p.y < a.p.y - 0.02 ? 0.25 : b.p.y > a.p.y + 0.02 ? 4 : 1) : 0;
    const ease = a.ease(A, n) + (b ? b.ease(B, n) * share : 0);
    if (!ease) return;
    // Stop what moves in at once, but let what already overlaps come apart slowly.
    C.copy(A).add(a.p).sub(D.copy(la).applyQuaternion(a.q0).add(a.p0));
    if (b) C.sub(B).sub(b.p).add(D.copy(lb).applyQuaternion(b.q0).add(b.p0));
    const much = Math.min(depth, Math.max(0, -C.dot(n)) + 0.0012) / ease;
    a.push(A, n, much);
    b?.push(B, n, -much * share);
    a.touched = true;
    if (b) b.touched = true;
    // Friction: undo the sliding since the last step, as far as the pressure allows.
    A.copy(la).applyQuaternion(a.q);
    C.copy(A).add(a.p).sub(D.copy(la).applyQuaternion(a.q0).add(a.p0));
    if (b) {
      B.copy(lb).applyQuaternion(b.q);
      C.sub(B).sub(b.p).add(D.copy(lb).applyQuaternion(b.q0).add(b.p0));
    }
    C.addScaledVector(n, -C.dot(n));
    const slid = C.length();
    if (slid < 1e-7) return;
    C.multiplyScalar(-1 / slid);
    const loose = a.ease(A, C) + (b ? b.ease(B, C) * share : 0);
    const hold = Math.min(slid / loose, much * grip);
    a.push(A, C, hold);
    b?.push(B, C, -hold * share);
  }

  const [UP, IN, OUT, LEFT, RIGHT] = [[0, 1, 0], [0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0]].map((v) => new THREE.Vector3(...v));
  // From the edge a plate leads down behind the rim.
  const slope = (deep + edge.z) / (edge.y - rim); // sideways per unit of height, negative
  const LIP = new THREE.Vector3(0, -slope, 1).normalize();

  function walls(a) {
    for (const l of a.skin) {
      const at = E.copy(l).applyQuaternion(a.q).add(a.p);
      if (at.z < edge.z && at.y > edge.y - 0.12) {
        if (at.y < edge.y) settle(a, l, null, null, UP, edge.y - at.y, 0.1);
        continue;
      }
      if (at.y < floor) {
        settle(a, l, null, null, UP, floor - at.y, 0.2);
        a.landed = true;
      }
      if (at.z > deep) settle(a, l, null, null, IN, at.z - deep, 0.08);
      if (at.x > wide) settle(a, l, null, null, LEFT, at.x - wide, 0.08);
      else if (at.x < -wide) settle(a, l, null, null, RIGHT, -wide - at.x, 0.08);
      const line = at.y > rim ? -deep + (at.y - rim) * slope : -deep;
      if (at.z < line) settle(a, l, null, null, at.y > rim ? LIP : OUT, (line - at.z) * (at.y > rim ? LIP.z : 1), 0.08);
    }
    // The edge itself, against the underside of the part.
    if (a.p.z > edge.z + 0.5) return;
    for (let i = -2; i <= 2; i++) {
      E.set(a.p.x + i * 0.13, edge.y, edge.z).sub(a.p).applyQuaternion(Q.copy(a.q).conjugate());
      const depth = inside(a.r, E, F);
      if (depth) settle(a, E.clone(), null, null, F.applyQuaternion(a.q).negate().clone(), depth, 0.1);
    }
  }
  const local = new THREE.Vector3();
  const normal = new THREE.Vector3();
  function pair(a, b) {
    for (const l of a.skin) {
      local.copy(l).applyQuaternion(a.q).add(a.p).sub(b.p).applyQuaternion(Q.copy(b.q).conjugate());
      const depth = inside(b.r, local, normal);
      if (!depth) continue;
      settle(a, l, b, local, normal.applyQuaternion(b.q), depth, 0.12);
      // A hard knock wakes the parts underneath, and the heap finds a new balance.
      if (!a.landed) [b.still, b.quiet] = [false, 0];
      if (!b.landed) [a.still, a.quiet] = [false, 0];
      a.landed = b.landed = true;
    }
  }

  function step(h) {
    for (const a of bodies) {
      if (a.still) continue;
      a.p0.copy(a.p);
      a.q0.copy(a.q);
      a.v.y -= GRAVITY * h;
      a.p.addScaledVector(a.v, h);
      const turning = a.w.length();
      if (turning > 1e-6) a.q.premultiply(Q.setFromAxisAngle(A.copy(a.w).divideScalar(turning), turning * h)).normalize();
      a.touched = false;
    }
    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i];
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j];
        if ((a.still && b.still) || a.p.distanceToSquared(b.p) > (a.r + b.r + 0.06) ** 2) continue;
        pair(a, b);
        pair(b, a);
      }
    }
    for (const a of bodies) {
      if (a.still) continue;
      walls(a);
      // Speeds follow from what really moved.
      a.v.subVectors(a.p, a.p0).divideScalar(h);
      Q.copy(a.q).multiply(R.copy(a.q0).conjugate());
      a.w.set(Q.x, Q.y, Q.z).multiplyScalar((Q.w < 0 ? -2 : 2) / h);
      if (a.touched) {
        a.v.multiplyScalar(1 - 3 * h);
        a.w.multiplyScalar(1 - (a.landed ? 12 : 1) * h);
      }
      const calm = a.touched && a.v.lengthSq() < 0.004 && a.w.lengthSq() < 0.06;
      a.quiet = calm ? a.quiet + h : 0;
      if (a.quiet < 0.2) continue;
      a.quiet = 0;
      if (a.p.y < rim + 0.08) {
        a.still = true;
        a.v.set(0, 0, 0);
        a.w.set(0, 0, 0);
      } else {
        // Hung up on the edge or on the heap: a knock, as from the running belt, and it slides on.
        a.v.set(0, 0.5, 1);
        for (const b of bodies) b.still = false;
      }
    }
  }

  function show(a) {
    const { position, quaternion } = a.item.mesh;
    position.set(0, -LOW, 0).applyQuaternion(a.q).add(a.p).applyMatrix4(frame.matrix);
    quaternion.multiplyQuaternions(frame.quaternion, a.q);
  }

  return {
    bodies,
    /** Hand over a part that is about to leave the belt, with its speed. */
    take(item, r, speed) {
      const a = new Body(r);
      a.item = item;
      a.q.multiplyQuaternions(back, item.mesh.quaternion);
      a.p.copy(item.mesh.position).sub(frame.position).applyQuaternion(back).add(A.set(0, LOW, 0).applyQuaternion(a.q));
      a.v.copy(speed).applyQuaternion(back);
      a.fresh = true;
      bodies.push(a);
      return a;
    },
    update(dt) {
      if (!dt || bodies.every((a) => a.still)) return;
      const n = Math.ceil(dt / STEP);
      for (let i = 0; i < n; i++) {
        step(dt / n);
        // A full crate loses its lowest part, unseen, at the moment the next one hits the heap.
        const last = bodies.at(-1);
        if (last.fresh && last.landed) {
          last.fresh = false;
          if (bodies.length > most) {
            const lowest = bodies.slice(0, -1).reduce((a, b) => (b.p.y < a.p.y ? b : a));
            bodies.splice(bodies.indexOf(lowest), 1);
            onLeave(lowest.item);
            for (const a of bodies) [a.still, a.quiet] = [false, 0];
          }
        }
      }
      bodies.forEach(show);
    },
    /** Let some parts fall in before anybody looks. */
    fill(items, r) {
      items.forEach((item, i) => {
        const s = (k) => Math.sin(i * 12.9 + k * 78.2);
        item.mesh.position.set(s(1) * 0.05, rim + 0.25, s(2) * 0.05).applyMatrix4(frame.matrix);
        item.mesh.rotation.set(s(3) * 0.35, s(4) * 3, s(5) * 0.35);
        this.take(item, r, A.set(0, 0, 0)).fresh = false;
        for (let t = 0; t < 2 && !bodies.every((a) => a.still); t += 0.05) this.update(0.05);
        for (const a of bodies) a.still = true;
      });
    },
  };
}
