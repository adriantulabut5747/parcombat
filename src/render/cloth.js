// Coats, tails, hair, ropes, chains: points on strings, pulled by weight, wind and the body, pushed out of the body.
// This runs for a hundred points and more, twice a frame, for both fighters: flat arrays and plain numbers, nothing thrown away.
import { V, Q } from '../anim/rig.js';
const { sqrt, sin, cos, max, min } = Math;
const flat = (a) => Float64Array.from(a.flat());

export class Cloth {
  constructor(rig, chains) {
    this.rig = rig; this.t = 0; this.first = true; const I = rig.ix;
    this.ch = chains.map((c) => {
      const n = c.b.length, rest = c.b.map((i) => rig.bind[i]), par = rig.parent[c.b[0]], bp = rig.bind[par]; for (const i of c.b) rig.dyn[i] = 1;
      const len = Float64Array.from(rest.map((p, i) => (i ? V.dist(p, rest[i - 1]) : 0)));
      return { ...c, n, rest, len, par, loc: flat(rest.map((p) => V.sub(p, bp))), x: flat(rest), o: flat(rest), g: flat(rest), dir: rest.map((p, i) => (i < n - 1 ? V.unit(V.sub(rest[i + 1], p)) : null)), arm: par === I.wpnR || par === I.wpnL };
    });
    for (const c of this.ch) if (c.link != null) { const m = this.ch[c.link]; c.side = Float64Array.from(c.rest.map((p, i) => (m.rest[i] ? V.dist(p, m.rest[i]) : 0))); }
    this.wall = 1e3; // how far out the side walls stand, in this fighter's own measure
    this.foe = null; // what hangs on a weapon feels the other's body: [x, y, z, r] in the world
    const lb = rig.legR ?? 1; const B = (a, b, r) => [I[a], I[b], r];
    this.caps = [B('hips', 'chest', 0.125), B('thighR', 'shinR', 0.112 * lb), B('thighL', 'shinL', 0.112 * lb), B('shinR', 'footR', 0.082 * lb), B('shinL', 'footL', 0.082 * lb), B('armR', 'foreR', 0.07), B('armL', 'foreL', 0.07)];
    this.cp = new Float64Array(this.caps.length * 8); this.headR = (rig.headR ?? 0.27) + 0.01; this.headOff = rig.headOff ?? [0.012, 0.225, 0];
  }

  reset() { this.first = true; }
  carry(x0, y0, z0, a0, x1, y1, z1, a1) { // the body was mirrored: the cloth keeps its place on it
    if (this.first) return; const s = this.rig.size, c = cos(a1 - a0), n = sin(a1 - a0); x0 /= s; y0 /= s; z0 /= s; x1 /= s; y1 /= s; z1 /= s;
    for (const q of this.ch) for (const a of [q.x, q.o]) for (let i = 0; i < a.length; i += 3) { const x = a[i] - x0, z = a[i + 2] - z0; a[i] = c * x + n * z + x1; a[i + 1] += y1 - y0; a[i + 2] = c * z - n * x + z1; }
  }

  // px,pz,yaw: where the fighter stands (already turned to face +x); wind: [x,y,z]
  step(px, py, pz, yaw, wind, dt = 1, ground = 0) {
    const { rig, ch, cp, foe } = this; const { P, R } = rig; const size = rig.size; this.t += dt / 60; const T = this.t;
    const yc = cos(yaw), ys = sin(yaw), ox = px / size, oy = py / size, oz = pz / size, floor = ground / size;
    // the body as capsules, turned into the world
    const NC = this.caps.length; for (let i = 0; i < NC; i++) { const [ia, ib, r] = this.caps[i], a = P[ia], b = P[ib], k = i * 8; const ax = yc * a[0] + ys * a[2] + ox, ay = a[1] + oy, az = yc * a[2] - ys * a[0] + oz; const dx = yc * b[0] + ys * b[2] + ox - ax, dy = b[1] + oy - ay, dz = yc * b[2] - ys * b[0] + oz - az; cp[k] = ax; cp[k + 1] = ay; cp[k + 2] = az; cp[k + 3] = dx; cp[k + 4] = dy; cp[k + 5] = dz; cp[k + 6] = 1 / (dx * dx + dy * dy + dz * dz || 1); cp[k + 7] = r; }
    const hl = V.add(P[rig.ix.head], Q.rot(R[rig.ix.head], this.headOff)); const hx = yc * hl[0] + ys * hl[2] + ox, hy = hl[1] + oy, hz = yc * hl[2] - ys * hl[0] + oz;
    // where each point would sit if it were stiff
    for (const c of ch) {
      const rp = P[c.par], q = R[c.par], l = c.loc, g = c.g, qx = q[0], qy = q[1], qz = q[2], qw = q[3];
      for (let j = 0; j < g.length; j += 3) { const a = l[j], b = l[j + 1], d = l[j + 2]; const tx = 2 * (qy * d - qz * b), ty = 2 * (qz * a - qx * d), tz = 2 * (qx * b - qy * a); const x = rp[0] + a + qw * tx + qy * tz - qz * ty, y = rp[1] + b + qw * ty + qz * tx - qx * tz, z = rp[2] + d + qw * tz + qx * ty - qy * tx; g[j] = yc * x + ys * z + ox; g[j + 1] = y + oy; g[j + 2] = yc * z - ys * x + oz; }
      if (this.first) { c.x.set(g); c.o.set(g); }
      else { const dx = g[0] - c.x[0], dy = g[1] - c.x[1], dz = g[2] - c.x[2]; if (dx * dx + dy * dy + dz * dz > 0.3025) for (let j = 0; j < g.length; j += 3) { c.x[j] += dx; c.x[j + 1] += dy; c.x[j + 2] += dz; c.o[j] += dx; c.o[j + 1] += dy; c.o[j + 2] += dz; } } // a jump across the stage: carry the cloth along, do not stretch it
    }
    const W = this.wall, steps = this.first ? 40 : 2, hh = 1 / 14400; const wx = wind[0], wy = wind[1], wz = wind[2]; const NQ = ch.length;
    for (let s = 0; s < steps; s++) {
      const gust = 0.6 + 0.5 * sin(T * 1.7 + s * 0.02) + 0.35 * sin(T * 4.3), wv0 = gust;
      for (let q = 0; q < NQ; q++) {
        const c = ch[q], x = c.x, od = c.o, g = c.g, n = c.n, len = c.len, damp = 1 - c.damp, wv = c.wind * wv0, rad = c.rad;
        { const k = this.first ? 1 : 1 / (steps - s); for (let j = 0; j < 3; j++) { od[j] = x[j]; x[j] += (g[j] - x[j]) * k; } }
        const gy = -9.8 * c.grav + wy * wv, a1 = T * 7.1 + q * 1.3, a2 = T * 11.7 + q * 2.1;
        for (let i = 1, j = 3; i < n; i++, j += 3) {
          const fl = sin(a1 + i * 0.9) * 0.35 + sin(a2 - i) * 0.2; const x0 = x[j], y0 = x[j + 1], z0 = x[j + 2];
          const vx = max(-0.12, min(0.12, (x0 - od[j]) * damp)), vy = max(-0.12, min(0.12, (y0 - od[j + 1]) * damp)), vz = max(-0.12, min(0.12, (z0 - od[j + 2]) * damp));
          const nx = x0 + vx + wx * wv * hh * (1 + fl), ny = y0 + vy + gy * hh, nz = z0 + vz + (wz * wv + wx * fl * wv * 0.4) * hh; const st = c.stiff * (1 - 0.6 * (i - 1) / n) * 0.25;
          od[j] = x0; od[j + 1] = y0; od[j + 2] = z0; x[j] = nx + (g[j] - nx) * st; x[j + 1] = ny + (g[j + 1] - ny) * st; x[j + 2] = nz + (g[j + 2] - nz) * st;
        }
        const lk = c.link != null ? ch[c.link] : null, m = lk?.x, ml = m ? min(m.length, x.length) : 0;
        for (let it = 0; it < 2; it++) {
          for (let i = 1, j = 3; i < n; i++, j += 3) {
            const dx = x[j] - x[j - 3], dy = x[j + 1] - x[j - 2], dz = x[j + 2] - x[j - 1]; const l = sqrt(dx * dx + dy * dy + dz * dz) || 1e-6; const f = (len[i] - l) / l;
            if (i === 1) { x[j] += dx * f; x[j + 1] += dy * f; x[j + 2] += dz * f; } else { const e = f * 0.75, h = f * 0.25; x[j] += dx * e; x[j + 1] += dy * e; x[j + 2] += dz * e; x[j - 3] -= dx * h; x[j - 2] -= dy * h; x[j - 1] -= dz * h; }
          }
          for (let j = 3, i = 1; j < ml; j += 3, i++) { const dx = x[j] - m[j], dy = x[j + 1] - m[j + 1], dz = x[j + 2] - m[j + 2]; const l = sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, L = c.side[i]; if (l > L * 1.04 || l < L * 0.55) { const f = ((l > L ? L * 1.04 : L * 0.55) - l) / l * 0.5; x[j] += dx * f; x[j + 1] += dy * f; x[j + 2] += dz * f; m[j] -= dx * f; m[j + 1] -= dy * f; m[j + 2] -= dz * f; } }
        }
        const hr = this.headR + rad;
        for (let j = 3; j < x.length; j += 3) {
          let X = x[j], Y = x[j + 1], Z = x[j + 2];
          if (Y < floor + rad) { Y = floor + rad; od[j] += (X - od[j]) * 0.4; od[j + 2] += (Z - od[j + 2]) * 0.4; }
          if (foe && c.arm) for (const f of foe) { let ex = X - f[0], ey = Y - f[1], ez = Z - f[2]; const l = sqrt(ex * ex + ey * ey + ez * ez), r = f[3] + rad; if (l < r) { const b = r - l; ey += b * 0.55; ez += b * 0.75; const k = min(r / (sqrt(ex * ex + ey * ey + ez * ez) || 1e-6), 6); X = f[0] + ex * k; Y = f[1] + ey * k; Z = f[2] + ez * k; od[j] += (X - od[j]) * 0.8; od[j + 1] += (Y - od[j + 1]) * 0.8; od[j + 2] += (Z - od[j + 2]) * 0.8; } }
          if (!c.nohit) {
            for (let k = 0; k < NC * 8; k += 8) {
              const ax = X - cp[k], ay = Y - cp[k + 1], az = Z - cp[k + 2], bx = cp[k + 3], by = cp[k + 4], bz = cp[k + 5]; let t = (ax * bx + ay * by + az * bz) * cp[k + 6]; t = t < 0 ? 0 : t > 1 ? 1 : t; const ex = ax - bx * t, ey = ay - by * t, ez = az - bz * t; const l2 = ex * ex + ey * ey + ez * ez, r = cp[k + 7] + rad;
              if (l2 < r * r && l2 > 1e-12) { const l = sqrt(l2), f = (r - l) / l; X += ex * f; Y += ey * f; Z += ez * f; od[j] += (X - od[j]) * 0.12; od[j + 2] += (Z - od[j + 2]) * 0.12; }
            }
            const ex = X - hx, ey = Y - hy, ez = Z - hz, l2 = ex * ex + ey * ey + ez * ez; if (l2 < hr * hr && l2 > 1e-12) { const l = sqrt(l2), f = (hr - l) / l; X += ex * f; Y += ey * f; Z += ez * f; }
          }
          if (X > W) X = W - (X - W) * 0.1; else if (X < -W) X = -W - (X + W) * 0.1;
          x[j] = X; x[j + 1] = Y; x[j + 2] = Z;
        }
      }
    }
    // whatever pushed or tore at a strand: at the end of the step it is no longer than it was made
    for (const c of ch) { const x = c.x, od = c.o, len = c.len; for (let i = 1, j = 3; i < c.n; i++, j += 3) { const dx = x[j] - x[j - 3], dy = x[j + 1] - x[j - 2], dz = x[j + 2] - x[j - 1], l = sqrt(dx * dx + dy * dy + dz * dz), L = len[i] * 1.08; if (l > L) { const f = L / l - 1; x[j] += dx * f; x[j + 1] += dy * f; x[j + 2] += dz * f; od[j] += dx * f; od[j + 1] += dy * f; od[j + 2] += dz * f; } } }
    this.first = false;
    // points -> bones, back in the fighter's own space
    for (const c of ch) {
      const x = c.x, n = c.n; let q = R[c.par], wx = x[0] - ox, wz = x[2] - oz, lx = yc * wx - ys * wz, ly = x[1] - oy, lz = yc * wz + ys * wx;
      for (let i = 0, j = 0; i < n; i++, j += 3) {
        const b = c.b[i]; P[b] = [lx, ly, lz];
        if (i < n - 1) { // the bone turns by the shortest way to where the next point is
          wx = x[j + 3] - ox; wz = x[j + 5] - oz; const kx = yc * wx - ys * wz, ky = x[j + 4] - oy, kz = yc * wz + ys * wx; let dx = kx - lx, dy = ky - ly, dz = kz - lz; const l = sqrt(dx * dx + dy * dy + dz * dz) || 1; dx /= l; dy /= l; dz /= l; lx = kx; ly = ky; lz = kz;
          const v = c.dir[i], qx = q[0], qy = q[1], qz = q[2], qw = q[3], tx = 2 * (qy * v[2] - qz * v[1]), ty = 2 * (qz * v[0] - qx * v[2]), tz = 2 * (qx * v[1] - qy * v[0]); const nx = v[0] + qw * tx + qy * tz - qz * ty, ny = v[1] + qw * ty + qz * tx - qx * tz, nz = v[2] + qw * tz + qx * ty - qy * tx;
          let cx = ny * dz - nz * dy, cy = nz * dx - nx * dz, cz = nx * dy - ny * dx, w = 1 + nx * dx + ny * dy + nz * dz; if (w < 1e-5) { const e = Q.between([nx, ny, nz], [dx, dy, dz]); cx = e[0]; cy = e[1]; cz = e[2]; w = e[3]; } else { const k = 1 / sqrt(cx * cx + cy * cy + cz * cz + w * w); cx *= k; cy *= k; cz *= k; w *= k; }
          q = [w * qx + cx * qw + cy * qz - cz * qy, w * qy - cx * qz + cy * qw + cz * qx, w * qz + cx * qy - cy * qx + cz * qw, w * qw - cx * qx - cy * qy - cz * qz];
        }
        R[b] = q;
      }
    }
  }
}
