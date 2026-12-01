// Offline projection of a tubular trefoil. The depth buffer clips hidden wires.
// Run with `node scripts/generate-network.mjs` to regenerate the static artwork.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const width = 640;
const height = 500;
const tau = 2 * Math.PI;
const turns = 600;
const slices = 124;
const depth = new Float32Array(width * height).fill(-Infinity);

const add = (a, b) => a.map((v, i) => v + b[i]);
const sub = (a, b) => a.map((v, i) => v - b[i]);
const scale = (a, n) => a.map((v) => v * n);
const unit = (a) => scale(a, 1 / Math.hypot(...a));
const dot = (a, b) => a.reduce((total, v, i) => total + v * b[i], 0);
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const fmt = (n) => Number(n.toFixed(1));
const clamp = (n) => Math.max(0, Math.min(1, n));

function center(t) {
  const radius = 1.13 + 0.5 * Math.cos(3 * t + 0.1);
  return [
    radius * Math.cos(2 * t),
    radius * Math.sin(2 * t),
    0.65 * Math.sin(3 * t + 0.1),
  ];
}

function orient([x, y, z]) {
  const tilt = 0.58;
  const twist = 0.38;
  const up = y * Math.cos(tilt) - z * Math.sin(tilt);
  return [
    x * Math.cos(twist) - up * Math.sin(twist),
    x * Math.sin(twist) + up * Math.cos(twist),
    y * Math.sin(tilt) + z * Math.cos(tilt),
  ];
}

function point(t, v) {
  const axis = center(t);
  const tangent = unit(sub(center(t + 0.0001), center(t - 0.0001)));
  const side = unit(cross(tangent, [0, 0, 1]));
  const up = cross(side, tangent);
  const roll = 1.2 * t + 0.34 * Math.sin(3 * t);
  // The oval cross section opens into broad lit faces and folds into narrow edges.
  const thick = 0.35 + 0.045 * Math.sin(3 * t + 0.8);
  const a = thick * (1 + 0.13 * Math.cos(2 * v - 2 * roll)) * Math.cos(v);
  const b = thick * (0.96 + 0.12 * Math.cos(2 * v - 2 * roll)) * Math.sin(v);
  return orient(add(axis, add(scale(side, a), scale(up, b))));
}

const mesh = Array.from({ length: turns }, (_, i) =>
  Array.from({ length: slices }, (_, j) =>
    point((tau * i) / turns, (tau * j) / slices),
  ),
);
const all = mesh.flat();
const xs = all.map((p) => p[0]);
const ys = all.map((p) => p[1]);
const minX = Math.min(...xs),
  maxX = Math.max(...xs);
const minY = Math.min(...ys),
  maxY = Math.max(...ys);
const zoom = Math.min(552 / (maxX - minX), 395 / (maxY - minY));
const camera = ([x, y, z]) => [
  320 + (x - (minX + maxX) / 2) * zoom * 1.19,
  243 - (y - (minY + maxY) / 2) * zoom,
  z * zoom,
];
const screen = mesh.map((row) => row.map(camera));

function rasterize(a, b, c) {
  const denom = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
  if (Math.abs(denom) < 0.0001) return;
  const left = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])));
  const right = Math.min(width - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
  const top = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])));
  const bottom = Math.min(height - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
  for (let y = top; y <= bottom; y++)
    for (let x = left; x <= right; x++) {
      const u =
        ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / denom;
      const v =
        ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / denom;
      const w = 1 - u - v;
      if (Math.min(u, v, w) < 0) continue;
      const index = y * width + x;
      depth[index] = Math.max(depth[index], u * a[2] + v * b[2] + w * c[2]);
    }
}

for (let i = 0; i < turns; i++)
  for (let j = 0; j < slices; j++) {
    const a = screen[i][j],
      b = screen[(i + 1) % turns][j];
    const c = screen[(i + 1) % turns][(j + 1) % slices],
      d = screen[i][(j + 1) % slices];
    rasterize(a, b, c);
    rasterize(a, c, d);
  }

const palette = [
  "#182857",
  "#223a89",
  "#294bb7",
  "#335ee4",
  "#4275ff",
  "#648bff",
  "#87a8ff",
  "#b1c8ff",
  "#d1dfff",
  "#eef4ff",
];
const rowInk = palette.map(() => []);
const railInk = palette.map(() => []);
const nodeInk = palette.map(() => []);
const light = unit([-0.48, 0.84, 0.34]);
const get = (i, j) => mesh[(i + turns) % turns][(j + slices) % slices];
const visible = ([x, y, z]) =>
  z >= depth[Math.round(y) * width + Math.round(x)] - 1.65;
const xy = (p) => `${fmt(p[0])} ${fmt(p[1])}`;

// Broad tonal bands underneath the wires distinguish the outward and inward folds.
const bodyColors = [
  "#0c1020",
  "#10152a",
  "#131932",
  "#171e40",
  "#1b2551",
  "#202d61",
  "#263671",
  "#2c3d82",
  "#314693",
  "#384ea3",
  "#3e56b6",
  "#465fc4",
  "#4e69d0",
  "#5875dc",
  "#6382e8",
];
const body = bodyColors.map(() => []);
function toneAt(x, y) {
  const index = y * width + x,
    z = depth[index];
  if (!Number.isFinite(z)) return -1;
  let dx = depth[index + 1] - z,
    dy = depth[index + width] - z;
  if (Math.abs(dx) > 4) dx = z - depth[index - 1];
  if (Math.abs(dy) > 4) dy = z - depth[index - width];
  const n = unit([
    Number.isFinite(dx) ? -dx : 0,
    Number.isFinite(dy) ? dy : 0,
    1,
  ]);
  const diffuse = clamp(dot(n, light));
  const sheen = clamp(dot(n, [-0.44, 0.48, 0.76])) ** 10;
  const fade = clamp(0.65 + (0.32 * z) / 95);
  return Math.round(
    clamp((0.55 * diffuse + 0.48 * sheen) * fade) * (bodyColors.length - 1),
  );
}
for (let y = 0; y < height; y++) {
  let previous = -1,
    start = 0;
  for (let x = 0; x <= width; x++) {
    const tone = x === width ? -1 : toneAt(x, y);
    if (tone === previous) continue;
    if (previous >= 0)
      body[previous].push(`M${start - 0.5} ${y}h${x - start + 0.08}`);
    start = x;
    previous = tone;
  }
}

for (let i = 0; i < turns; i++) {
  for (let j = 0; j < slices; j++) {
    const p = screen[i][j];
    if (!visible(p)) continue;
    const normal = unit(
      cross(
        sub(get(i, j + 1), get(i, j - 1)),
        sub(get(i + 1, j), get(i - 1, j)),
      ),
    );
    const outward = Math.sign(
      dot(normal, sub(get(i, j), orient(center((tau * i) / turns)))),
    );
    const n = scale(normal, outward);
    if (n[2] < -0.07) continue;
    const incidence = clamp(dot(n, light));
    const rim = (1 - clamp(n[2])) ** 2;
    const lum = clamp(
      0.14 +
        0.74 * incidence +
        0.25 * rim +
        0.12 * Math.sin((3 * tau * i) / turns + 0.4),
    );
    const index = Math.round(lum * (palette.length - 1));
    const next = screen[i][(j + 1) % slices];
    const along = screen[(i + 1) % turns][j];
    if (i % 3 === 0 && visible(next))
      rowInk[index].push([i * slices + j, p, next]);
    if (j % 4 === 0 && visible(along))
      railInk[index].push([j * turns + i, p, along]);
    if (i % 2 === 0 && j % 2 === 0) nodeInk[Math.min(index + 1, 9)].push(p);
  }
}

const paths = (groups, colors = palette) =>
  groups
    .map((group, i) =>
      group.length ? `<path stroke="${colors[i]}" d="${group.join("")}"/>` : "",
    )
    .join("");
const pair = (x, y) => `${x}${y < 0 ? "" : " "}${y}`;
function joinSegments(group) {
  let prevX, prevY;
  const output = [];
  for (const [, from, to] of group.sort((a, b) => a[0] - b[0])) {
    const x = Math.round(from[0] * 10),
      y = Math.round(from[1] * 10);
    const endX = Math.round(to[0] * 10),
      endY = Math.round(to[1] * 10);
    if (x !== prevX || y !== prevY) output.push(`M${pair(x, y)}l`);
    else output.push(" ");
    output.push(pair(endX - x, endY - y));
    prevX = endX;
    prevY = endY;
  }
  return output;
}
function joinNodes(group) {
  let x = 0,
    y = 0;
  return group.map((p) => {
    const nx = Math.round(p[0] * 10),
      ny = Math.round(p[1] * 10);
    const command = `m${pair(nx - x, ny - y)}h0`;
    x = nx;
    y = ny;
    return command;
  });
}
const wires = (groups, w, o, encode = joinSegments) =>
  `<g transform="scale(.1)" fill="none" stroke-width="${w * 10}" opacity="${o}" stroke-linecap="round">${paths(groups.map(encode))}</g>`;
const filaments = [];
const junctions = [];
for (let k = 0; k < 5; k++) {
  let penDown = false;
  const strand = [];
  for (let i = 0; i <= turns; i++) {
    const t = (tau * i) / turns;
    const p = camera(point(t, k * 1.7 + t + 0.6 * Math.sin(2 * t + k)));
    if (!visible(p)) {
      penDown = false;
      continue;
    }
    strand.push(`${penDown ? "L" : "M"}${xy(p)}`);
    penDown = true;
    if ((i + 11 * k) % 91 === 0)
      junctions.push(`<circle cx="${fmt(p[0])}" cy="${fmt(p[1])}" r="2.2"/>`);
  }
  filaments.push(`<path d="${strand.join("")}"/>`);
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="500" viewBox="0 0 640 500" fill="none">
<title>Neural field</title><desc>A folded cobalt network loops through itself. Fine curves and nodes trace its three-dimensional surface.</desc>
<g stroke="#7d9edc" opacity=".23" stroke-width=".8"><path d="M52 73h8m-4-4v8m520-4h8m-4-4v8M52 422h8m-4-4v8m520-4h8m-4-4v8"/></g>
<g stroke="#768dc4" stroke-width=".75" opacity=".32" stroke-dasharray="1 7"><path d="M25 248h590M320 25v446"/></g>
<g stroke-width="1.08">${paths(body, bodyColors)}</g>
${wires(rowInk, 0.64, 0.9)}${wires(railInk, 0.5, 0.65)}${wires(nodeInk, 1.46, 0.98, joinNodes)}
<g stroke="#a0bdff" stroke-width=".9" opacity=".78">${filaments.join("")}</g>
<g fill="#e0eaff" stroke="#607dff" stroke-width="1">${junctions.join("")}</g>
</svg>\n`;

const target = new URL("../public/art/", import.meta.url);
mkdirSync(fileURLToPath(target), { recursive: true });
writeFileSync(new URL("neural-field.svg", target), svg);
