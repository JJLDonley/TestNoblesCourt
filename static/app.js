"use strict";
const FIGURES = {
squire: { f: ["M0,-8.3 L6.7,-5.7 C7,1.2 4.6,5.8 0,8.6 C-4.6,5.8 -7,1.2 -6.7,-5.7 Z"], k: ["M-6.6,2.2 L0,-2.6 L6.6,2.2"] },
knight: { f: ["M-1.9,-8.4 L0.1,-6.2 C5,-6 7.2,-1.8 6.8,3.4 L6.3,7.2 L-4.6,7.2 C-4.4,4.2 -1.3,3.2 -0.3,0.4 C-1.9,1.5 -3.5,1.4 -4.6,2.9 L-6.9,2.4 L-7.6,-0.4 L-4.1,-4.7 Z"], c: ["M-3.3,-2.7 a1,1 0 1 0 2,0 a1,1 0 1 0 -2,0 Z"], k: ["M1.6,-3.8 C4,-2.4 4.4,0.8 3.6,3.6"] },
herald: { z: 0.86, f: ["M-0.8,-8.6 L0.8,-8.6 L0.8,8.6 L-0.8,8.6 Z", "M-6.6,-6.9 L6.6,-6.9 L6.6,-5.3 L-6.6,-5.3 Z", "M-5.7,-5.3 L5.7,-5.3 L5.7,5 L2.9,2.5 L0,5 L-2.9,2.5 L-5.7,5 Z"], c: ["M0,-4 L2.3,-1.4 L0,1.2 L-2.3,-1.4 Z"] },
consort: { f: ["M-6.9,3.6 L-7.7,-3.4 L-3.9,-0.6 L0,-6.6 L3.9,-0.6 L7.7,-3.4 L6.9,3.6 Z", "M-6.8,4.6 L6.8,4.6 L6.5,7 L-6.5,7 Z", "M-1.2,-7.2 a1.2,1.2 0 1 0 2.4,0 a1.2,1.2 0 1 0 -2.4,0 Z"], c: ["M0,-1.8 L1.5,0.5 L0,2.6 L-1.5,0.5 Z"] },
assassin: { f: ["M0,-8.6 C5.4,-6.8 7,-0.8 7,5.4 L3.6,7.2 L-3.6,7.2 L-7,5.4 C-7,-0.8 -5.4,-6.8 0,-8.6 Z"], c: ["M0,-4.8 C3.4,-3.6 4.4,0 3.4,2.8 C2.4,5 -2.4,5 -3.4,2.8 C-4.4,0 -3.4,-3.6 0,-4.8 Z"], r: ["M-2.8,-0.4 L-0.6,0.6 L-2.4,1.3 Z", "M2.8,-0.4 L0.6,0.6 L2.4,1.3 Z"] },
wall: { f: ["M-7.2,7 L-7.2,-6.6 L-4.2,-6.6 L-4.2,-3.8 L-1.5,-3.8 L-1.5,-6.6 L1.5,-6.6 L1.5,-3.8 L4.2,-3.8 L4.2,-6.6 L7.2,-6.6 L7.2,7 Z"], k: ["M-7.2,-0.5 L7.2,-0.5 M-7.2,3.2 L7.2,3.2 M-3,-0.5 L-3,-3.8 M3,-0.5 L3,-3.8 M0,-0.5 L0,3.2 M-4.8,-0.5 L-4.8,3.2 M4.8,-0.5 L4.8,3.2 M-3,3.2 L-3,7 M3,3.2 L3,7"], kw: 0.75 },
mill: { f: ["M-2.3,0 L2.3,0 L3.8,7.4 L-3.8,7.4 Z", ...[45, 135, 225, 315].map((rot) => ({ d: "M-0.5,-1 L-0.5,-7.4 L2.9,-7.4 L2.9,-2.4 L0.5,-2.4 L0.5,-1 Z", rot, at: [0, -1.4] }))], c: ["M-1.1,7.4 L-1.1,5 A1.1,1.1 0 0 1 1.1,5 L1.1,7.4 Z", "M-0.8,-1.4 a0.8,0.8 0 1 0 1.6,0 a0.8,0.8 0 1 0 -1.6,0 Z"] },
blight: { l: ["M0.2,7.4 C0.8,3.6 -0.6,1.4 0,-1.6 C0.4,-3.8 1.6,-5 1.4,-7.4", "M0,1.6 C-2.4,0.6 -4.4,-0.4 -6.6,-0.2", "M-3.4,0 C-4,-2 -5,-3.4 -6.4,-4.2", "M0,-1.6 C-1.2,-3.4 -2.4,-4.6 -2.4,-6.8", "M0.2,3 C2.6,1.6 4.4,1.6 6.8,2", "M3.4,1.7 C4.2,-0.4 5.6,-1.6 6.4,-3.8", "M0.4,-3 C2,-3.4 3.4,-4.4 4,-6"], f: ["M-3.6,7.5 C-1.4,6.8 -0.9,5.4 -0.8,3.6 L1.2,3.6 C1.2,5.4 1.8,6.8 3.8,7.5 Z"] },
ferry: { f: ["M-8,2.2 C-5.6,3.2 5.6,3.2 8,2.2 L5.8,6.8 L-5.8,6.8 Z", "M-4.6,1.9 C-4.8,-3.8 3,-3.8 2.8,1.9 C0.4,2.2 -2.2,2.2 -4.6,1.9 Z"], k: ["M-2.3,1.8 C-2.4,0 -2.2,-1.2 -1.7,-2.2 M0.4,1.8 C0.5,0 0.3,-1.2 -0.1,-2.2"], kw: 0.7, l: ["M6.8,-7 L4,2.4"] },
};
const HOUSE = { R3: "red", R4: "red", R5: "red", W3: "white", W4: "white", W5: "white",
L: "white", O: "ink", Wall: "ink", Mill: "ink", Blight: "ink", Ferry: "ink" };
const RANGE = { R3: 3, R4: 4, R5: 5, W3: 3, W4: 4, W5: 5, L: 2, O: 6 };
const IS_DECREE = (k) => ["Wall", "Mill", "Blight", "Ferry"].includes(k);
const THEMES = {
figures: {
title: "Nobles’ Court", emblem: true, pieces: FIGURES,
names: { R3: "Red Squire", R4: "Red Knight", R5: "Red Herald",
W3: "White Squire", W4: "White Knight", W5: "White Herald",
L: "Consort", O: "Assassin", Wall: "Wall", Mill: "Mill", Blight: "Blight", Ferry: "Ferry" },
short: { R3: "Squire", R4: "Knight", R5: "Herald", W3: "Squire", W4: "Knight", W5: "Herald",
L: "Consort", O: "Assassin", Wall: "Wall", Mill: "Mill", Blight: "Blight", Ferry: "Ferry" },
icon: { R3: "squire", R4: "knight", R5: "herald", W3: "squire", W4: "knight", W5: "herald",
L: "consort", O: "assassin", Wall: "wall", Mill: "mill", Blight: "blight", Ferry: "ferry" },
players: ["Host", "Guest"],
words: { alliance: "alliance", Alliance: "Alliance", alliances: "alliances", feud: "feud", feuds: "feuds",
crown: "Crown", bonus: "Alliance bonus", summon: "summon", Summon: "Summon", wild: "unleashed" },
effects: {
Wall: "Cancels every alliance along its row and its column. A Mill cannot turn it.",
Mill: "When placed, turns the 8 surrounding pieces one step clockwise around it.",
Blight: "Pieces on the 8 surrounding intersections cannot form alliances.",
Ferry: "Carries any piece in the field one step in any direction (the Ferry stays behind), or removes a Decree along with itself.",
L: "Allies with every Squire, Knight and Herald of either player. Each such alliance belongs to that piece's owner.",
O: "Traps enemy pieces on the 8 surrounding intersections. While its Consort is in the field it is unleashed: it can capture any enemy piece, and any enemy piece can capture it.",
},
rank: "Cannot stop inside the other house's lands. Captures a feuding rival (same rank, other house) by landing on it.",
},
};
THEMES.houses = { ...THEMES.figures, blue: true, names: { ...THEMES.figures.names, W3: "Blue Squire", W4: "Blue Knight", W5: "Blue Herald" } };
const second = () => (theme.blue ? "blue" : "white"), Second = () => (theme.blue ? "Blue" : "White");
const Motion = (() => {
const still = window.matchMedia("(prefers-reduced-motion: reduce)");
const AROUND = [[-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0]];
let before = null;
let move = null;
let hand = 0;
const same = (a, b) => a && b && a.kind === b.kind && a.owner === b.owner;
const find = (tiles, x, y) => tiles.find((t) => t.x === x && t.y === y);
function update(S) {
const n = S.log.length, prev = before;
before = { n, tiles: S.tiles, lines: new Set(S.alliances.map(String)), tail: n ? JSON.stringify(S.log[n - 1]) : "" };
if (prev && prev.n === n && prev.tail === before.tail) return;
move = null;
if (!prev || n !== prev.n + 1) return;
const d = S.log[n - 1].desc;
if (!d || d.type === "skip") return;
const byHand = performance.now() - hand < 3000;
hand = 0;
const slides = new Map(), drops = new Set(), ghosts = [], key = (x, y) => `${x},${y}`;
const from = d.type === "march" ? d.from : d.type === "ferry_piece" ? d.at : null;
if (from && !byHand) slides.set(key(...d.to), from);
if (d.at && !byHand && d.type !== "ferry_decree") drops.add(key(...d.at));
if (d.type === "opening") for (const t of S.tiles) drops.add(key(t.x, t.y));
if (d.type === "decree" && d.kind === "Mill") AROUND.forEach(([dx, dy], i) => {
const [ox, oy] = AROUND[(i + 7) % 8], x = d.at[0] + dx, y = d.at[1] + dy, px0 = d.at[0] + ox, py0 = d.at[1] + oy;
const now = find(S.tiles, x, y);
if (now && same(now, find(prev.tiles, px0, py0))) slides.set(key(x, y), [px0, py0]);
});
const gone = d.type === "ferry_decree" ? d.at : d.type === "march" ? d.to : null;
const old = gone && find(prev.tiles, ...gone);
if (old) ghosts.push(old);
let far = 0;
if (from) far = Math.hypot(d.to[0] - from[0], d.to[1] - from[1]);
const land = still.matches || byHand ? 0 : from ? 190 + 28 * far : 150;
move = { start: performance.now(), lines: prev.lines, land, slides, drops, ghosts, turn: slides.size > 0 && !from };
setTimeout(() => { clack(); if (old) play("capture", 0.8, 0.09); }, Math.max(0, land - 12));
if (move.turn) setTimeout(() => clack(0.45), land + 230);
}
function run(node, frames, opts) {
const elapsed = performance.now() - move.start;
const a = node.animate(frames, { fill: "backwards", ...opts });
a.currentTime = elapsed;
}
const active = () => move && !still.matches && performance.now() - move.start < move.land + 400;
function tile(node, t, cell) {
if (!active()) return false;
const k = `${t.x},${t.y}`, from = move.slides.get(k);
if (from) {
const dx = (from[0] - t.x) * cell, dy = (t.y - from[1]) * cell;
run(node, [{ transform: `translate(${dx}px,${dy}px)` }, { transform: "translate(0,0)" }],
move.turn ? { delay: move.land, duration: 240, easing: "ease-in-out" } : { duration: move.land, easing: "cubic-bezier(.4,0,.3,1)" });
return true;
}
if (move.drops.has(k)) {
node.style.transformBox = "fill-box"; node.style.transformOrigin = "center";
run(node, [{ transform: "scale(1.35)", opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: "scale(1)", opacity: 1 }],
{ duration: move.land, easing: "cubic-bezier(.5,0,.8,.6)" });
return true;
}
return false;
}
const isNew = (h) => !move || !move.lines.has(String(h));
function after(node) {
if (active()) run(node, [{ opacity: 0 }, { opacity: 1 }], { delay: move.land + (move.turn ? 240 : 0), duration: 120 });
}
function ghost(draw) {
if (!active()) return;
for (const t of move.ghosts) run(draw(t), [{ opacity: 1 }, { opacity: 0 }], { delay: move.land - 40, duration: 90, fill: "both" });
}
const remaining = () => (move ? Math.max(0, move.land + (move.turn ? 260 : 60) - (performance.now() - move.start)) : 0);
let ctx = null;
let on = localStorage.getItem("game-sound") !== "off";
const files = {}, samples = {};
const record = (list) => Object.assign(files, list);
const fetchAll = () => { for (const [k, url] of Object.entries(files)) if (!(k in samples)) { samples[k] = null; fetch(url).then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).then((b) => { samples[k] = b; }).catch(() => {}); } };
function play(name, level = 0.8, wait = 0, speed = 1, always = false) {
if (!(on || always) || !ctx || ctx.state !== "running" || !samples[name]) return false;
const s = ctx.createBufferSource(), g = ctx.createGain();
s.buffer = samples[name]; s.playbackRate.value = speed; g.gain.value = level; s.connect(g).connect(ctx.destination); s.start(ctx.currentTime + wait);
return true;
}
const unlock = () => { ctx = ctx || new AudioContext(); fetchAll(); if (ctx.state === "suspended") ctx.resume(); };
for (const e of ["pointerdown", "keydown"]) document.addEventListener(e, unlock);
const VOICES = {
sharp: { hits: [[0, .5, 1.12], [4.2, 1, 1]], snap: [3400, 1.5, 1.0], m: [[1130, .34, 7], [1720, .55, 6.5], [2480, .7, 5.5], [3350, .62, 4.5], [4600, .42, 3.2], [6300, .26, 2.2], [310, .3, 13], [540, .2, 9]] },
soft: { hits: [[0, .4, 1.05], [5.5, 1, 1]], snap: [2300, 1.0, 1.4], m: [[860, .42, 9], [1340, .6, 8], [1980, .6, 6.5], [2750, .4, 5], [3900, .2, 3.5], [5400, .08, 2.4], [240, .42, 18], [430, .28, 12]] },
};
function render(name, rate) {
const v = VOICES[name], out = new Float32Array(Math.ceil(rate * 0.16)), near = (x, by) => x * (1 + (Math.random() * 2 - 1) * by), all = near(1, .025);
for (const [ms, strength, bright] of v.hits) {
const at = Math.round(rate * (ms ? near(ms, .2) : 0) / 1000), n = out.length - at, rise = rate * .00012;
for (const [f, a, last] of v.m) {
const w = 2 * Math.PI * near(f, .02) * all * bright / rate, k = -1000 / (near(last, .12) * rate), g = near(a, .18) * strength, turn = Math.random() * .6;
for (let i = 0; i < n; i++) { const e = Math.exp(i * k); if (e < 1e-4) break; out[at + i] += g * e * Math.min(1, i / rise) * Math.sin(w * i + turn); }
}
const [f, a, last] = v.snap, q = 2 * Math.sin(Math.PI * Math.min(f * all * bright, rate / 6.5) / rate); let low = 0, band = 0;
for (let i = 0; i < Math.min(n, rate * .02); i++) { const x = (Math.random() * 2 - 1) * Math.exp(-1000 * i / (last * rate)); low += q * band; band += q * (x - low - 1.1 * band); out[at + i] += a * strength * band; }
}
for (const [ms, a] of [[9, .04], [15, .025], [23, .012]]) { const d = Math.round(rate * ms / 1000); let y = 0; for (let i = out.length - 1; i >= d; i--) { y += .5 * (out[i - d] - y); out[i] += a * y; } }
let top = 0; for (const x of out) top = Math.max(top, Math.abs(x));
const end = rate * .02; for (let i = 0; i < out.length; i++) out[i] *= .85 / top * Math.min(1, (out.length - i) / end);
return out;
}
const between = (a, b, t) => (Array.isArray(a) ? a.map((x, i) => between(x, b[i], t)) : a > 0 && b > 0 ? a * (b / a) ** t : a + (b - a) * t);
[.25, .5, .75].forEach((t, i) => { const a = VOICES.sharp, b = VOICES.soft; VOICES[`mid${i + 1}`] = { hits: between(a.hits, b.hits, t), snap: between(a.snap, b.snap, t), m: between(a.m, b.m, t) }; });
const KINDS_OF = { shogi: ["sharp", "mid1", "mid2", "mid3", "soft"] };
let voice = localStorage.getItem("game-voice"), ready = {}, lately = "";
if (!KINDS_OF[voice]) voice = "shogi";
function clack(level = 0.8, wait = 0) {
if (!on || !ctx || ctx.state !== "running") return;
const all = KINDS_OF[voice], kinds = all.length > 1 ? all.filter((k) => k !== lately) : all, name = lately = kinds[Math.floor(Math.random() * kinds.length)];
const made = ready[name] = ready[name] || Array.from({ length: 5 }, () => { const x = render(name, ctx.sampleRate), b = ctx.createBuffer(1, x.length, ctx.sampleRate); b.copyToChannel(x, 0); return b; });
const s = ctx.createBufferSource(), g = ctx.createGain();
s.buffer = made[Math.floor(Math.random() * made.length)]; g.gain.value = level * (.92 + Math.random() * .16); s.connect(g).connect(ctx.destination); s.start(ctx.currentTime + wait);
}
function setVoice(v) { voice = v; localStorage.setItem("game-voice", v); setSound(true); }
function setSound(v) {
on = v; localStorage.setItem("game-sound", v ? "on" : "off");
if (v) { unlock(); setTimeout(() => clack(), 60); }
}
const placed = () => { hand = performance.now(); };
return { placed, update, tile, after, isNew, ghost, remaining, setSound, setVoice, render, voice: () => voice, record, play, soundOn: () => on };
})();
const SVGNS = "http://www.w3.org/2000/svg";
const CELL = 36, C = 350, px = (x) => C + x * CELL, py = (y) => C - y * CELL;
const KINDS = ["R3", "R4", "R5", "W3", "W4", "W5", "L", "O", "Wall", "Mill", "Blight", "Ferry"];
const DECREES = ["Wall", "Mill", "Blight", "Ferry"], CIRCLE = KINDS.slice(0, 6);
const store = { get: (k) => { try { return localStorage.getItem("emblem-" + k); } catch (e) { return null; } },
set: (k, v) => { try { localStorage.setItem("emblem-" + k, v); } catch (e) {  } } };
let theme = THEMES[store.get("pieces")] || THEMES.houses;
const W = (k) => theme.words[k];
function el(tag, attrs, parent) {
const e = document.createElementNS(SVGNS, tag);
for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v);
if (parent) parent.appendChild(e);
return e;
}
const col = (name, owner) => `var(--${name}${owner})`;
function drawGlyph(g, kind, owner, r) {
const plain = theme.blue, house = plain && kind === "L" ? "ink" : HOUSE[kind], disc = col("disc", owner);
const fill = plain && house !== "ink" ? `var(--${house === "white" ? "blue" : "red"}0)` : col(house === "white" || (plain && owner) ? (owner ? "white" : "ink") : house, owner);
const d = theme.pieces[theme.icon[kind]], s = el("g", { transform: `scale(${r / 10 * (theme.blue && d.z || 1)})` }, g);
const at = (q) => (q.d ? { d: q.d, transform: `translate(${(q.at || [0, 0]).join(",")}) rotate(${q.rot})` } : { d: q });
if (theme.ring && !IS_DECREE(kind)) el("circle", { r: 8.6, fill: "none", stroke: fill, "stroke-width": 0.55 }, s);
for (const q of d.f) el("path", { ...at(q), fill }, s);
for (const q of d.l || []) el("path", { ...at(q), fill: "none", stroke: fill, "stroke-width": 1.25, "stroke-linecap": "round" }, s);
for (const q of d.k || []) el("path", { ...at(q), fill: "none", stroke: disc, "stroke-width": d.kw || 1.3 }, s);
for (const q of d.c || []) el("path", { ...at(q), fill: disc }, s);
for (const q of d.r || []) el("path", { ...at(q), fill: col("red", owner) }, s);
}
function drawPiece(parent, kind, owner, cx, cy, r, opt = {}) {
const g = el("g", { transform: `translate(${cx},${cy})`, class: `piece p${owner}` }, parent);
const shape = (cls, grow = 0) => IS_DECREE(kind)
? el("rect", { x: -(r + grow) * 0.9, y: -(r + grow) * 0.9, width: (r + grow) * 1.8, height: (r + grow) * 1.8, rx: r * 0.12, class: cls }, g)
: el("circle", { r: r + grow, class: cls }, g);
shape(opt.stuck ? "disc stuck" : "disc");
if (!opt.stuck) { shape("turned", -r * 0.13); shape("gloss"); }
drawGlyph(opt.stuck ? el("g", { opacity: 0.45 }, g) : g, kind, owner, r);
if (opt.wild) el("circle", { r: r + 2, class: "wild" }, g);
return g;
}
function pieceIcon(kind, owner, size = 40) {
const s = el("svg", { viewBox: "0 0 40 40", width: size, height: size, "aria-hidden": "true" });
drawPiece(s, kind, owner, 20, 20, 17);
return s;
}
function pile(kind, owner, n) {
const r = 17, step = IS_DECREE(kind) ? 9 : 6, s = el("svg", { viewBox: "0 0 40 52", "aria-hidden": "true", class: IS_DECREE(kind) && n > 1 ? "squares" : "" });
for (let i = 0; i < n; i++) {
const y = 18 + i * step;
if (i === n - 1) drawPiece(s, kind, owner, 20, y, r);
else if (IS_DECREE(kind)) el("rect", { x: 20 - r * 0.9, y: y - r * 0.9, width: r * 1.8, height: r * 1.8, rx: r * 0.12, class: `disc under p${owner}` }, s);
else el("circle", { cx: 20, cy: y, r, class: `disc under p${owner}` }, s);
}
return s;
}
function drawEmblem(parent, r) {
const g = el("g", { transform: `translate(${C},${C}) scale(${r / 10})` }, parent);
const part = (d, fill, opacity = 0.8) => el("path", { d, fill, opacity }, g);
part("M0,-5 L-6.6,-5 L-6.6,0 L0,0 Z M0,0 L6.6,0 C6.4,4.6 4,7.8 0,10 Z", "var(--land-red)");
part("M0,-5 L6.6,-5 L6.6,0 L0,0 Z M0,0 L-6.6,0 C-6.4,4.6 -4,7.8 0,10 Z", "var(--land-white)");
el("path", { d: "M-6.6,-5 L6.6,-5 L6.6,0 C6.4,4.6 4,7.8 0,10 C-4,7.8 -6.4,4.6 -6.6,0 Z", fill: "none", stroke: "var(--line)", "stroke-width": 0.9, "stroke-linejoin": "round", opacity: 0.5 }, g);
part("M-4.8,-6.2 L-5.6,-10.4 L-2.7,-8.4 L0,-11.6 L2.7,-8.4 L5.6,-10.4 L4.8,-6.2 Z", "var(--line)", 0.42);
}
const pointName = ([x, y]) => String.fromCharCode(73 - x) + (9 - y);
const playable = (x, y) => x * x + y * y <= 80;
const isHall = (x, y) => (x === 0 && Math.abs(y) === 8) || (y === 0 && Math.abs(x) === 8);
const land = (x, y) => isHall(x, y) ? "hall" : (x === 0 || y === 0 || Math.abs(x) + Math.abs(y) >= 7) ? "wild" : x * y > 0 ? "red" : "white";
function drawGround(svg, big = true) {
const g = el("g", { class: "ground" }, svg), R = 9.3 * CELL;
const poly = (pts, cls) => el("polygon", { points: pts.map(([x, y]) => `${px(x)},${py(y)}`).join(" "), class: cls }, g);
el("circle", { cx: C, cy: C, r: R, class: "face" }, g);
const id = `clip${drawGround.n = (drawGround.n || 0) + 1}`;
el("circle", { cx: C, cy: C, r: R }, el("clipPath", { id }, g));
el("image", { class: "texture", href: "static/assets/board-wood.png", x: C - R, y: C - R, width: 2 * R, height: 2 * R, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#${id})` }, g);
el("circle", { cx: C, cy: C, r: R, class: "tint" }, g);
const art = el("image", { class: "art", width: 700, height: 700, "data-big": big ? "1" : "" }, g);
dressBoard(art, skinNow());
const lands = { red: [[[0, 0], [7, 0], [0, 7]], [[0, 0], [-7, 0], [0, -7]]], white: [[[0, 0], [-7, 0], [0, 7]], [[0, 0], [7, 0], [0, -7]]] };
poly(lands.red[0], "land-red"); poly(lands.red[1], "land-red");
poly(lands.white[0], "land-white"); poly(lands.white[1], "land-white");
if (theme.emblem) drawEmblem(g, CELL * 0.72);
const sharp = "";
const grid = el("g", { class: "grid" + sharp }, g);
for (let i = -8; i <= 8; i++) {
if (!i) continue;
const m = Math.floor(Math.sqrt(80 - i * i));
el("line", { x1: px(-m), y1: py(i), x2: px(m), y2: py(i) }, grid);
el("line", { x1: px(i), y1: py(-m), x2: px(i), y2: py(m) }, grid);
}
if (!sharp) for (const [name, both] of Object.entries(lands)) {
const over = el("g", { class: `grid on-${name}` }, g);
for (const [, [ax], [, by]] of both.map(([o, a, b]) => [o, a, b])) for (let i = 1; i < 7; i++) {
const sx = Math.sign(ax), sy = Math.sign(by);
el("line", { x1: px(0), y1: py(sy * i), x2: px(sx * (7 - i)), y2: py(sy * i) }, over);
el("line", { x1: px(sx * i), y1: py(0), x2: px(sx * i), y2: py(sy * (7 - i)) }, over);
}
}
el("path", { class: "mid", d: `M${px(-8)},${C} H${px(8)} M${C},${py(8)} V${py(-8)}` }, el("g", { class: "grid" + sharp }, g));
for (const [x, y] of [[0, 8], [8, 0], [0, -8], [-8, 0]]) { el("circle", { cx: px(x), cy: py(y), r: CELL * 0.47, class: "hall" }, g);
const q = CELL * 0.35;
for (const s of [1, -1]) {
const [a, b] = x ? [q, 0] : [0, q];
el("path", { d: `M${px(x) - a},${py(y) - b} A${q},${q} 0 0 ${s > 0 ? 1 : 0} ${px(x) + a},${py(y) + b} Z`, class: (x || s) * (y || s) > 0 ? "hall-red" : "hall-white" }, g);
}
el("circle", { cx: px(x), cy: py(y), r: CELL * 0.35, class: "hall in" }, g); }
el("circle", { cx: C, cy: C, r: 4.5, class: "centre" }, g);
el("circle", { cx: C, cy: C, r: R, class: "rim" }, g);
}
function drawPosition(svg, P) {
for (const [x1, y1, x2, y2, o] of P.alliances) for (const c of ["h-out", "h-in"]) el("line", { x1: px(x1), y1: py(y1), x2: px(x2), y2: py(y2), class: `${c} p${o}` }, svg);
for (const t of P.tiles) drawPiece(svg, t.kind, t.owner, px(t.x), py(t.y), CELL * 0.46, { stuck: t.stuck, wild: t.kind === "O" && P.tiles.some((l) => l.kind === "L" && l.owner === t.owner) });
}
function thumbnail(tiles) {
const svg = el("svg", { viewBox: "0 0 700 700", class: "board thumb", "aria-hidden": "true" });
drawGround(svg, false);
for (const [x, y, k, o] of tiles) drawPiece(svg, k, o, px(x), py(y), CELL * 0.6);
return svg;
}
class Board {
constructor(svg, { onPoint = () => {}, onHover = () => {}, onGrab, names = false } = {}) {
this.side = 1; this.names = names;
this.lay = new Map();
this.svg = svg; this.onPoint = onPoint; this.onHover = onHover; this.onGrab = onGrab;
this.build();
}
px(x) { return C + this.side * x * CELL; }
py(y) { return C - this.side * y * CELL; }
face(owner) { const side = owner ? -1 : 1; if (side !== this.side) { this.side = side; this.lay = new Map(); this.build(); } }
build() {
this.svg.innerHTML = "";
drawGround(this.svg);
this.layers = {}; this.pts = {};
if (this.names) {
const g = el("g", { class: "names", "aria-hidden": "true" }, this.svg), text = (x, y, t) => { el("text", { x, y, "text-anchor": "middle", "dominant-baseline": "central" }, g).textContent = t; };
for (let i = -8; i <= 8; i++) { text(this.px(i), 2 * C + 15, pointName([i, 0])[0]); text(-15, this.py(i), pointName([0, i]).slice(1)); }
}
for (const n of ["harm", "last", "pieces", "marks", "ideas", "hover", "click"]) this.layers[n] = el("g", { class: n }, this.svg);
for (let x = -8; x <= 8; x++) for (let y = -8; y <= 8; y++) {
if (!playable(x, y)) continue;
const c = el("circle", { cx: this.px(x), cy: this.py(y), r: CELL * 0.49, class: "pt" }, this.layers.click);
this.pts[`${x},${y}`] = c;
c.addEventListener("pointerdown", (e) => this.onGrab && this.onGrab(e, { type: "tile", x, y }));
c.addEventListener("click", () => this.onPoint(x, y));
c.addEventListener("mouseenter", () => this.onHover([x, y]));
c.addEventListener("mouseleave", () => this.onHover(null));
}
}
places(P) {
const out = new Map(), now = new Map();
if (store.get("loose") !== "on") return out;
const landed = {};
P.log.forEach((e, i) => { const d = e.desc, p = d && (d.to || d.at); if (p) landed[`${p[0]},${p[1]}`] = i; });
const fresh = [];
for (const t of P.tiles) { const at = `${t.x},${t.y}`, key = `${at},${t.kind},${t.owner},${landed[at]}`, was = this.lay.get(key); if (was) { now.set(key, was); out.set(at, was); } else fresh.push([t, at, key]); }
for (const [t, at, key] of fresh) {
let n = 2166136261; for (const c of key) n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0;
n = Math.imul(n ^ (n >>> 15), 2246822507) >>> 0;
const turn = (n % 3600) / 3600 * 2 * Math.PI, far = CELL * (0.07 + 0.085 * ((n >>> 12) % 1000) / 1000);
let dx = far * Math.cos(turn), dy = far * Math.sin(turn);
for (let k = 0; k < 3; k++) for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
const o = out.get(`${t.x + ax},${t.y + ay}`);
if (!o) continue;
const gx = this.side * ax * CELL + o[0] - dx, gy = -this.side * ay * CELL + o[1] - dy, d = Math.hypot(gx, gy), over = CELL * 0.94 - d;
if (over > 0) { dx -= gx / d * over; dy -= gy / d * over; }
}
now.set(key, [dx, dy]); out.set(at, [dx, dy]);
}
this.lay = now;
return out;
}
draw(P, { selected, targets = [], open = [], blocking = [], help = null } = {}) {
const L = this.layers;
for (const k of ["harm", "last", "pieces", "marks"]) L[k].innerHTML = "";
Motion.update(P);
for (const h of P.alliances) {
const [x1, y1, x2, y2, o] = h, seg = { x1: this.px(x1), y1: this.py(y1), x2: this.px(x2), y2: this.py(y2) }, g = el("g", {}, L.harm);
el("line", { ...seg, class: `h-out p${o}` }, g);
el("line", { ...seg, class: `h-in p${o}` }, g);
if (Motion.isNew(h)) Motion.after(g);
}
const last = P.log.length ? P.log[P.log.length - 1].desc : null;
if (last && last.from) {
el("line", { x1: this.px(last.from[0]), y1: this.py(last.from[1]), x2: this.px(last.to[0]), y2: this.py(last.to[1]), class: "trail" }, L.last);
el("circle", { cx: this.px(last.from[0]), cy: this.py(last.from[1]), r: 4, class: "origin" }, L.last);
}
const lay = this.places(P);
const wild = [0, 1].map((o) => P.tiles.some((t) => t.kind === "L" && t.owner === o && !t.waiting));
const put = (t) => {
const g = el("g", {}, L.pieces);
const [dx, dy] = lay.get(`${t.x},${t.y}`) || [0, 0];
drawPiece(g, t.kind, t.owner, this.px(t.x) + dx, this.py(t.y) + dy, CELL * 0.46, { stuck: t.stuck, wild: t.kind === "O" && wild[t.owner] });
return g;
};
Motion.ghost(put);
const moving = [];
for (const t of P.tiles) { const g = put(t); if (Motion.tile(g, t, this.side * CELL)) moving.push(g); }
for (const g of moving) L.pieces.appendChild(g);
const at = last && (last.to || last.at);
const off = this.off = (p) => lay.get(`${p[0]},${p[1]}`) || [0, 0];
if (at) el("circle", { cx: this.px(at[0]) + off(at)[0] + CELL * 0.34, cy: this.py(at[1]) + off(at)[1] - CELL * 0.34, r: CELL * 0.13, class: "lastdot" }, L.marks);
for (const k of ["last", "marks"]) for (const n of L[k].children) Motion.after(n);
for (const [list, cls] of [[open, "hall-open"], [blocking, "hall-blocked"]]) for (const [x, y] of list) el("circle", { cx: this.px(x), cy: this.py(y), r: CELL * 0.6, class: cls }, L.marks);
if (selected) el("circle", { cx: this.px(selected[0]) + off(selected)[0], cy: this.py(selected[1]) + off(selected)[1], r: CELL * 0.58, class: "selected" }, L.marks);
if (help) for (const [list, cls] of [[help.allies, "near-ally"], [help.foes, "near-foe"]]) for (const t of list) el("circle", { cx: this.px(t.x) + off([t.x, t.y])[0], cy: this.py(t.y) + off([t.x, t.y])[1], r: CELL * 0.57, class: cls }, L.marks);
for (const [x, y] of targets)
if (help && help.bonds.has(`${x},${y}`) && !P.tiles.some((t) => t.x === x && t.y === y)) el("circle", { cx: this.px(x), cy: this.py(y), r: CELL * 0.27, class: "target bond" }, L.marks);
else el("circle", { cx: this.px(x), cy: this.py(y), ...(P.tiles.some((t) => t.x === x && t.y === y) ? { r: CELL * 0.56, class: "capture" } : { r: CELL * 0.17, class: "target" }) }, L.marks);
}
grabbable(keys) { for (const [k, c] of Object.entries(this.pts)) c.classList.toggle("grab", keys.has(k)); }
at(sx, sy) {
const m = this.svg.getScreenCTM(), x = this.side * Math.round(((sx - m.e) / m.a - C) / CELL), y = this.side * Math.round((C - (sy - m.f) / m.d) / CELL);
return playable(x, y) ? [x, y] : null;
}
screen(x, y) { const m = this.svg.getScreenCTM(); return [m.e + this.px(x) * m.a, m.f + this.py(y) * m.d, m.a]; }
landing(p) {
if (this.mark) this.mark.remove();
this.mark = p && el("circle", { cx: this.px(p[0]), cy: this.py(p[1]), r: CELL * 0.58, class: "selected" }, this.layers.ideas);
}
hoverDots(points) {
this.layers.hover.innerHTML = "";
for (const [x, y] of points) el("circle", { cx: this.px(x), cy: this.py(y), r: CELL * 0.14, class: "hint" }, this.layers.hover);
}
explain(from, pieces, cls) {
for (const t of pieces) if (from) el("line", { x1: this.px(from[0]), y1: this.py(from[1]), x2: this.px(t.x) + this.off([t.x, t.y])[0], y2: this.py(t.y) + this.off([t.x, t.y])[1], class: cls }, this.layers.hover); else el("circle", { cx: this.px(t.x) + this.off([t.x, t.y])[0], cy: this.py(t.y) + this.off([t.x, t.y])[1], r: CELL * 0.57, class: cls }, this.layers.hover);
}
ideas(list) {
const L = this.layers.ideas, taken = {};
L.innerHTML = "";
list.map((e, i) => [e, i]).reverse().forEach(([e, i]) => {
const d = e.desc, to = d.to || d.at;
if (!to) return;
const g = el("g", { opacity: i ? 0.62 : 1, class: "idea" }, L), from = d.type === "march" ? d.from : d.type === "ferry_piece" ? d.at : null;
const x2 = this.px(to[0]), y2 = this.py(to[1]);
if (from) {
const x1 = this.px(from[0]), y1 = this.py(from[1]), len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
const head = i ? 10 : 13, ex = x2 - ux * head, ey = y2 - uy * head;
el("line", { x1: x1 + ux * 4, y1: y1 + uy * 4, x2: ex, y2: ey, "stroke-width": i ? 3 : 5 }, g);
el("path", { d: `M${x2},${y2} L${ex - uy * head * 0.55},${ey + ux * head * 0.55} L${ex + uy * head * 0.55},${ey - ux * head * 0.55} Z` }, g);
} else {
if (d.type !== "ferry_decree") drawPiece(g, d.kind, e.player, x2, y2, CELL * 0.4);
el("circle", { cx: x2, cy: y2, r: CELL * 0.5, class: "ring", "stroke-width": i ? 2 : 3.5 }, g);
}
});
list.forEach((e, i) => {
const to = e.desc.to || e.desc.at;
if (!to) return;
const n = taken[to] = (taken[to] || 0) + 1, x = this.px(to[0]) - CELL * 0.36, y = this.py(to[1]) - CELL * 0.36 + (n - 1) * 15, g = el("g", { class: "idea" }, L);
el("circle", { cx: x, cy: y, r: 7.5, class: "num" }, g);
el("text", { x, y: y + 3.8, "text-anchor": "middle" }, g).textContent = i + 1;
});
}
}
function describeMove(e) {
const d = e.desc, n = (k) => theme.names[k] || k, c = pointName;
switch (d.type) {
case "march": return `${theme.short[e.piece]} ${c(d.from)} → ${c(d.to)}${e.captured ? ` takes ${n(e.captured)}` : ""}`;
case "summon": return `${W("Summon")} ${n(d.kind)} at ${c(d.at)}`;
case "decree": return `${n(d.kind)} placed at ${c(d.at)}`;
case "ferry_decree": return `${n("Ferry")} clears ${c(d.at)}`;
case "ferry_piece": return `${n("Ferry")} carries ${c(d.at)} → ${c(d.to)}`;
case "opening": return `Opening: ${n(d.kind)}`;
case "skip": return `Skips the ${W("bonus")}`;
default: return "Passes";
}
}
function inSight(tiles, x, y, gone) {
const on = new Map(tiles.filter((t) => !gone || t.x !== gone[0] || t.y !== gone[1]).map((t) => [`${t.x},${t.y}`, t]));
return [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => {
for (let a = x + dx, b = y + dy; playable(a, b) && !isHall(a, b); a += dx, b += dy) { const t = on.get(`${a},${b}`); if (t) return t; }
return null;
});
}
const allied = (a, b) => (a === "L" ? CIRCLE.includes(b) : b === "L" ? CIRCLE.includes(a) : CIRCLE.includes(a) && CIRCLE.includes(b) && alliesOf(a).includes(b));
function alliesAt(P, t, x, y) {
if (isHall(x, y) || (t.kind !== "L" && !CIRCLE.includes(t.kind))) return [];
const rest = P.tiles.filter((q) => (q.x !== t.x || q.y !== t.y) && (q.x !== x || q.y !== y)), near = (a, b) => rest.some((q) => q.kind === "Blight" && Math.max(Math.abs(q.x - a), Math.abs(q.y - b)) === 1);
const walled = (o) => rest.some((q) => q.kind === "Wall" && !isHall(q.x, q.y) && (o.x === x ? q.x === x : q.y === y));
return near(x, y) ? [] : inSight(rest, x, y).filter((o) => o && allied(t.kind, o.kind) && (t.kind === "L" || o.kind === "L" || o.owner === t.owner) && !walled(o) && !near(o.x, o.y));
}
function whyNot(P, t, x, y) {
const at = (a, b) => P.tiles.find((q) => q.x === a && q.y === b), name = (q) => `${theme.names[q.kind]} at ${pointName([q.x, q.y])}`, there = at(x, y), k = t.kind;
if (there === t) return null;
if (!isHall(t.x, t.y)) { const o = P.tiles.find((q) => q.kind === "O" && q.owner !== t.owner && !isHall(q.x, q.y) && Math.max(Math.abs(q.x - t.x), Math.abs(q.y - t.y)) === 1); if (o) return { text: `It can't move. The ${name(o)} has it trapped.`, pieces: [o] }; }
const wild = (o) => P.tiles.some((q) => q.kind === "L" && q.owner === o && !isHall(q.x, q.y));
const takes = (q) => q.owner !== t.owner && !IS_DECREE(q.kind) && ((CIRCLE.includes(k) && q.kind === foeOf(k)) || (q.kind === "O" && wild(q.owner)) || (k === "O" && wild(t.owner)));
const seen = new Set([`${t.x},${t.y}`]);
let edge = [[t.x, t.y]], reached = false;
for (let i = 0; i < RANGE[k] && !reached; i++) {
const next = [];
for (const [a, b] of edge) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
const c = a + dx, d = b + dy;
if (!playable(c, d) || seen.has(`${c},${d}`)) continue;
seen.add(`${c},${d}`);
if (c === x && d === y) reached = true;
if (!at(c, d)) next.push([c, d]);
}
edge = next;
}
if (!reached) return Math.abs(x - t.x) + Math.abs(y - t.y) <= RANGE[k] ? { text: "Other pieces are in the way." } : null;
if (isHall(x, y)) return { text: "Pieces can't move into a Hall." };
if (there && !takes(there)) return { text: there.owner === t.owner || IS_DECREE(there.kind) ? "That place is taken." : `It can't capture the ${name(there)}. ${CIRCLE.includes(k) ? `It captures ${theme.names[foeOf(k)]}s.` : ""}` };
const L = land(x, y);
if (CIRCLE.includes(k) && ((L === "red" && k[0] === "W") || (L === "white" && k[0] === "R"))) return { text: `${k[0] === "R" ? "Red" : theme.blue ? "Blue" : "White"} pieces can't stop in the ${L === "white" && theme.blue ? "blue" : L} lands.` };
const rest = P.tiles.filter((q) => q !== t && q !== there), feud = (a, b) => CIRCLE.includes(a.kind) && b.kind === foeOf(a.kind), me = { ...t, x, y };
const facing = inSight(rest, x, y).find((q) => q && feud(me, q));
if (facing) return { text: `It would face the ${name(facing)} in feud.`, pieces: [facing] };
if (isHall(t.x, t.y)) return null;
const [e, w, n, s] = inSight([...rest, me], t.x, t.y);
for (const [a, b] of [[e, w], [n, s]]) if (a && b && feud(a, b)) return { text: `It has to stay between the ${name(a)} and the ${name(b)}. They're in feud.`, pieces: [a, b].filter((q) => q !== me) };
return null;
}
const alliesOf = (k) => { const i = CIRCLE.indexOf(k); return [CIRCLE[(i + 5) % 6], CIRCLE[(i + 1) % 6]]; };
const foeOf = (k) => CIRCLE[(CIRCLE.indexOf(k) + 3) % 6];
const aboutPiece = (k) => (RANGE[k] ? `Moves up to ${RANGE[k]} steps. ` : "") + (CIRCLE.includes(k)
? `${W("Alliance")} with ${alliesOf(k).map((q) => theme.names[q]).join(" and ")}; ${W("feuds")} with ${theme.names[foeOf(k)]}.` : theme.effects[k]);
let SKINS = [];
const rgb = (h) => { h = h.slice(1); if (h.length === 3) h = [...h].map((c) => c + c).join(""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a, b, t) => "#" + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
function readable(a, b, want) {
const to = lum(b) < 0.18 ? "#ffffff" : "#000000";
let c = a.slice(0, 7);
for (let t = 0.1; contrast(c, b) < want && t <= 1; t += 0.1) c = mix(a, to, t);
return c;
}
function blueOf(red) {
const [r, g, b] = [1, 3, 5].map((i) => parseInt(red.slice(i, i + 2), 16) / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b);
const l = Math.min(0.6, (hi + lo) / 2 + 0.09), s = Math.min(0.5, hi === lo ? 0 : (hi - lo) / (1 - Math.abs(hi + lo - 1))) * 0.68, h = 214;
const q = s * Math.min(l, 1 - l), f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - q * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0"); };
return `#${f(0)}${f(8)}${f(4)}`;
}
function skinVars(s) {
const c = s.colors, dark = lum(c.board) < 0.12, neon = s.board.style === "neon";
const host = c.white_stone.slice(0, 7), guest = c.black_stone.slice(0, 7);
const red = c.land_red || mix(c.board, neon ? c.danger || "#ff3d6e" : "#c23a28", neon ? 0.3 : dark ? 0.42 : 0.58);
const white = c.land_white || mix(c.board, neon ? c.board_line : "#fffaf0", neon ? 0.16 : s.board.style === "wood" ? 0.66 : dark ? 0.24 : 0.62);
const blue = typeof theme !== "undefined" && theme.blue;
const sea = blue ? c.land_blue || blueOf(red) : white;
const on = (land) => (neon ? c.board_line : mix(land, lum(land) > 0.2 ? "#1c1208" : "#ffffff", 0.5));
const rim = (edge) => (contrast(edge, c.surface) < 2.4 ? mix(edge, lum(c.surface) < 0.18 ? "#ffffff" : "#000000", 0.42) : edge);
const mark = readable(c.candidate_best, c.board, 2.4);
return {
bg: c.background, surface: c.surface, alt: c.surface_alt, border: c.border, text: c.text,
muted: readable(c.text_muted, c.surface, 4.5), accent: c.accent, "accent-text": c.accent_text, hover: c.hover, danger: readable(c.danger, c.surface, 4.5),
board: c.board, line: c.board_line, "line-w": s.board.line, "land-red": red, "land-white": sea,
"line-red": c.line_red || on(red), "line-white": c.line_white || on(white), "hall-line": c.hall_line || c.board_line,
rim0: rim(c.white_stone_edge), rim1: rim(c.black_stone_edge), lift: s.dark ? "0 2px 10px rgba(0, 0, 0, .28)" : "0 1px 2px rgba(60, 40, 15, .06), 0 5px 16px rgba(60, 40, 15, .06)",
hall: c.hall || mix(c.board, c.board_line, neon ? 0.25 : 0.3), tint: s.board.tint,
disc0: host, disc1: guest, edge0: c.white_stone_edge, edge1: contrast(c.black_stone_edge, c.board) < 1.6 ? mix(c.black_stone_edge, "#ffffff", 0.45) : c.black_stone_edge,
ink0: readable(guest, host, 7), ink1: mix(guest, "#f8f4ea", 0.84), red0: blue ? mix(c.piece_red || "#bf2d24", "#000000", 0.06) : c.piece_red || "#bf2d24", red1: c.piece_red_dark || readable("#e2493c", guest, 3.6),
white0: "#ffffff", white1: host, blue0: c.piece_blue || "#2459b4", blue1: c.piece_blue_dark || readable("#8db9ff", guest, 3.6), stuck0: mix(host, "#8a857a", 0.42), stuck1: mix(guest, "#a8a398", 0.5),
mark, "mark-text": lum(mark) > 0.35 ? "#000000" : "#ffffff", last: c.last_move, shadow: s.stones.shadow,
wr0: c.winrate_white, wr1: c.winrate_black, best: readable(c.candidate_best, c.surface, 4.5), bad: readable(c.candidate_bad, c.surface, 4.5),
good: readable(c.candidate_good, c.surface, 4.5), graph: readable(c.graph_line, c.surface, 3),
radius: `${s.radius}px`, bw: `${s.border}px`,
};
}
function paper(p) {
const layers = [], { grain = 0, fibers = 0, vignette = 0, stains = 0, seed = 1 } = p;
const noise = (freq, a, sd) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' seed='${sd}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .25 0 0 0 0 .17 0 0 0 0 .08 0 0 0 ${a * 3} ${-a}'/></filter><rect width='320' height='320' filter='url(#n)'/></svg>`)}")`;
let r = seed * 7919;
const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < stains; i++) {
const R = 60 + 70 * rnd(), k = p.stain_color, x = 100 * rnd(), y = 100 * rnd();
layers.push(`radial-gradient(circle at ${x}% ${y}%, ${k}0d ${R - 8}px, ${k}30 ${R - 4}px, ${k}3c ${R}px, ${k}00 ${R + 4}px)`);
}
if (vignette) layers.push(`radial-gradient(ellipse at center, transparent 55%, rgba(60,35,10,${vignette * 0.45}) 120%)`);
if (grain) layers.push(noise(0.8, Math.min(0.2, grain * 1.8), seed));
if (fibers) layers.push(noise("0.012 0.35", fibers * 0.13, seed + 1));
return layers.join(",");
}
function scene(name, c) {
const tile = (w, hh, body, more = "") => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${hh}'>${body}</svg>`)}") ${more}`;
let r = 48271;
const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, many = (n, f) => Array.from({ length: n }, f).join("");
if (name === "petals") return tile(520, 520, many(16, () => `<path d='M0,0 C-7,-6 -7,-17 -2,-21 L0,-18 L2,-21 C7,-17 7,-6 0,0 Z' fill='#f3a9c0' opacity='${0.25 + 0.4 * rnd()}' transform='translate(${40 + 440 * rnd()} ${40 + 440 * rnd()}) rotate(${360 * rnd()}) scale(${0.5 + 0.6 * rnd()})'/>`));
if (name === "stars") return tile(600, 600, many(70, () => `<circle cx='${600 * rnd()}' cy='${600 * rnd()}' r='${0.4 + 1.1 * rnd() ** 3}' fill='${rnd() < 0.2 ? "#ffd890" : "#cfdcff"}' opacity='${0.25 + 0.6 * rnd()}'/>`));
if (name === "snow") return tile(480, 480, many(46, () => `<circle cx='${480 * rnd()}' cy='${480 * rnd()}' r='${0.7 + 1.8 * rnd()}' fill='#eceff4' opacity='${0.06 + 0.16 * rnd()}'/>`));
if (name === "waves") return tile(60, 30, [0, 15, 30, 45, 60].map((y) => (y % 30 ? [30, -30, 90] : [0, 60]).map((x) => [30, 21, 12, 4].map((q) => `<circle cx='${x}' cy='${y}' r='${q}' fill='${q === 30 ? c.background : "none"}' stroke='${c.border}' stroke-opacity='.55'/>`).join("")).join("")).join(""));
if (name === "coffee") return `url(${new URL("static/assets/coffee.webp", document.baseURI)}) center / cover no-repeat`;
if (name === "mesh") return tile(44, 44, `<path d='M0,.5 H44 M.5,0 V44' stroke='${c.accent}' stroke-opacity='.07'/>`);
if (name === "scan") return tile(4, 4, `<rect width='4' height='1.5' fill='${c.accent}' opacity='.05'/>`);
if (name === "horizon") return tile(1600, 380, `<defs><linearGradient id='g' x2='0' y2='1'><stop stop-color='${c.accent}' stop-opacity='0'/><stop offset='1' stop-color='${c.accent}' stop-opacity='.34'/></linearGradient></defs><g stroke='url(#g)' fill='none'>${many(33, (_, i) => `<path d='M${800 + (i - 16) * 22},0 L${800 + (i - 16) * 190},380.1'/>`)}</g><g stroke='${c.accent}'>${many(10, (_, i) => `<path d='M0,${4 + 3.7 * i * i} H1600' stroke-opacity='${0.05 + 0.025 * i}'/>`)}</g>`, "center bottom / 100% 380px no-repeat");
return null;
}
function wear(node, s) {
for (const [k, v] of Object.entries(skinVars(s))) node.style.setProperty(`--${k}`, v);
node.dataset.board = s.board.style;
node.dataset.stones = s.stones.style;
node.dataset.shadow = s.stones.shadow > 0 ? "on" : "off";
node.dataset.boardShadow = s.board.shadow ? "on" : "off";
node.classList.toggle("mono", s.mono);
node.style.colorScheme = s.dark ? "dark" : "light";
node.dataset.lift = ["high-contrast", "sumi-e", "terminal"].includes(s.id) ? "off" : "on";
node.style.setProperty("--paper", [scene(s.scene, s.colors), s.background === "paper" && paper(s.paper)].filter(Boolean).join(",") || "none");
node.dataset.art = s.art ? "on" : "off";
for (const e of node.querySelectorAll(".board .art")) if (node.matches(".skin") || !e.closest(".skin")) dressBoard(e, s);
}
function dressBoard(e, s) {
if (s.art) e.setAttribute("href", `static/assets/${theme.blue ? "boards-blue" : "boards"}/${s.art}${e.dataset.big ? "" : "-small"}.webp`); else e.removeAttribute("href");
}
const skinNow = () => SKINS.find((s) => s.id === store.get("skin")) || SKINS[0];
function wearSkin(id) {
if (id) store.set("skin", id);
wear(document.documentElement, skinNow());
}
const GRADES = { best: "Best move", good: "Good", inaccuracy: "Inaccuracy", mistake: "Mistake", blunder: "Blunder", forced: "Only move" };
const RANKED = () => "rank piece";
class Game {
constructor(id) {
this.id = id; this.title = "Game"; this.G = null; this.R = null;
this.view = null; this.positions = null; this.sel = null; this.hover = null; this.tab = "moves";
const svg = el("svg", { viewBox: "0 0 700 700", class: "board", role: "img", "aria-label": "Board" });
this.boardBox = h("div", { class: `boardbox${store.get("names") === "on" ? " named" : ""}` }, svg);
this.seats = [0, 1].map((o) => h("section", { class: "seat", "data-seat": o }));
this.status = h("div", { class: "status" }); this.acts = h("div", { class: "row acts" }); this.info = h("p", { class: "info" });
this.pick = h("div", { class: "pick", hidden: true });
this.tray = h("section", { class: "tray", "aria-label": "Your pieces", hidden: true });
this.moves = h("ol", { class: "moves" }); this.review = h("div", { class: "review" });
this.nav = h("div", { class: "stepper" }, [["First", "⏮", () => 0], ["Back", "◀", () => this.at() - 1], ["Next", "▶", () => this.at() + 1], ["Last", "⏭", () => this.G.log.length]]
.map(([n, s, f]) => h("button", { "aria-label": n, title: n, onclick: () => this.G && this.step(f()) }, s)));
this.tabs = h("div", { class: "rooms", role: "tablist" }); this.body = h("div", { class: "tabbody" });
$main.append(this.boardBox, this.tray, h("aside", {}, this.versus = h("div", { class: "versus" }, this.seats[0], this.seats[1]), h("div", { class: "between" }, this.status, this.pick, this.acts, this.info), h("section", { class: "panel notes" }, this.tabs, this.nav, this.body)));
this.board = new Board(svg, { onPoint: (x, y) => this.point(x, y), onHover: (p) => { this.hover = p; this.hint(); }, onGrab: (e, sel) => this.grab(e, sel), names: store.get("names") === "on" });
this.keys = (e) => {
if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey || !this.G) return;
const to = { ArrowLeft: this.at() - 1, ArrowRight: this.at() + 1, Home: 0, End: this.G.log.length }[e.key];
if (to !== undefined) { e.preventDefault(); this.step(to); }
if (e.key === "Escape") { this.sel = null; this.draw(); }
};
document.addEventListener("keydown", this.keys);
}
leave() { this.letGo(); document.removeEventListener("keydown", this.keys); }
say() {}
hello() {}
redraw() { this.board.build(); if (this.G) this.draw(); }
receive(m) {
if (m.t === "game" && m.id === this.id) {
const was = this.G;
if (!was || was.version !== m.version) this.letGo();
this.G = m; this.got = performance.now();
if (was && was.version !== m.version) { this.sel = null; this.positions = null; if (this.view !== null && (this.view > m.log.length || (was.ended === null && m.ended === null && m.seat !== null))) this.view = null; }
if (was && !was.ended && m.ended) { this.view = null; if (m.how !== "abort") { toast(resultText(m.result, m.how) + "."); this.tab = "review"; } }
if (!was && m.ended && m.how !== "abort") this.tab = "review";
this.title = `${m.players[0].name} – ${m.players[1].name}`;
this.draw(); header();
}
if (m.t === "review" && m.id === this.id) { this.R = m; if (this.G) this.draw(); }
}
at() { return this.view === null ? this.G.log.length : this.view; }
async step(i) {
const n = this.G.log.length;
i = Math.max(0, Math.min(n, i));
if (i < n && (!this.positions || this.positions.length !== n + 1)) {
return;
}
this.view = i >= this.G.log.length ? null : i;
this.sel = null;
this.draw();
}
pos() { return this.view === null || !this.positions ? this.G : { ...this.positions[this.view], log: this.G.log.slice(0, this.view), legal: [] }; }
myMove() { return this.view === null && this.G.legal.length > 0; }
targets(sel) {
const m = new Map();
if (sel) for (const a of this.G.legal) {
if (sel.type === "tile" && a.type === "march" && a.from[0] === sel.x && a.from[1] === sel.y) m.set(a.to.join(), a);
if (sel.type === "reserve" && ((["summon", "decree"].includes(a.type) && a.kind === sel.kind) || (sel.kind === "Ferry" && a.type.startsWith("ferry")))) m.set(a.at.join(), a);
if (sel.type === "ferry" && a.type === "ferry_piece" && a.at[0] === sel.x && a.at[1] === sel.y) m.set(a.to.join(), a);
}
return m;
}
play(a) { this.sel = null; this.say("move", { n: this.G.log.length, action: a.id }); this.draw(); }
movable(sel) { return this.G && this.myMove() && this.targets(sel).size > 0; }
grab(e, sel) {
if (e.button || !e.isPrimary || store.get("drag") === "off" || !this.movable(sel)) return;
this.letGo();
const P = this.pos(), tile = sel.type === "tile" && P.tiles.find((t) => t.x === sel.x && t.y === sel.y), start = [e.clientX, e.clientY], stop = new AbortController(), on = { signal: stop.signal };
const drag = this.drag = { stop, node: null };
const move = (ev) => {
if (ev.pointerId !== e.pointerId) return;
if (!drag.node) {
if (Math.hypot(ev.clientX - start[0], ev.clientY - start[1]) < 6) return;
const size = this.board.screen(0, 0)[2] * 36 * 1.15;
drag.node = document.body.appendChild(h("div", { class: "carried" }, pieceIcon(tile ? tile.kind : sel.kind, P.toMove, size)));
this.sel = sel; this.draw(); $main.classList.add("carrying");
}
drag.node.style.transform = `translate(${ev.clientX}px, ${ev.clientY}px)`;
const at = this.board.at(ev.clientX, ev.clientY);
this.board.landing(at && this.targets(this.sel).has(at.join()) ? at : null);
};
const up = (ev) => {
if (ev.pointerId !== e.pointerId) return;
stop.abort();
if (!drag.node) { this.drag = null; return; }
window.addEventListener("click", (c) => { c.stopPropagation(); c.preventDefault(); }, { capture: true, once: true, signal: AbortSignal.timeout(60) });
const at = ev.type === "pointerup" && this.board.at(ev.clientX, ev.clientY), a = at && this.sel && this.targets(this.sel).get(at.join());
if (!a) { this.letGo(); this.sel = null; return this.draw(); }
const [x, y] = this.board.screen(...at), before = this.G.version;
drag.node.style.transform = `translate(${x}px, ${y}px)`;
this.point(...at);
if (this.sel) return this.letGo();
Motion.placed();
setTimeout(() => { if (this.drag === drag && this.G.version === before) { this.letGo(); this.draw(); } }, 1500);
};
window.addEventListener("pointermove", move, on);
window.addEventListener("pointerup", up, on); window.addEventListener("pointercancel", up, on);
}
letGo() {
if (this.drag) { this.drag.stop.abort(); if (this.drag.node) this.drag.node.remove(); this.drag = null; }
this.board.landing(null); $main.classList.remove("carrying");
}
point(x, y) {
if (!this.G) return;
if (!this.myMove()) { this.hint([x, y]); return; }
const a = this.targets(this.sel).get(`${x},${y}`);
if (a && this.sel.type === "reserve" && this.sel.kind === "Ferry") {
const clear = this.G.legal.find((b) => b.type === "ferry_decree" && b.at[0] === x && b.at[1] === y);
if (clear) return this.play(clear);
this.sel = { type: "ferry", x, y };
} else if (a) return this.play(a);
else if (this.sel && this.refusal(x, y) && !this.G.legal.some((b) => b.type === "march" && b.from[0] === x && b.from[1] === y)) { this.hint([x, y]); return; }
else this.sel = this.G.legal.some((b) => b.type === "march" && b.from[0] === x && b.from[1] === y) ? { type: "tile", x, y } : null;
this.draw();
}
held() {
const s = this.sel, P = this.pos();
if (!s || s.type === "ferry") return null;
return s.type === "tile" ? P.tiles.find((t) => t.x === s.x && t.y === s.y) : IS_DECREE(s.kind) ? null : { kind: s.kind, owner: P.toMove };
}
refusal(x, y) { const t = this.G.hints && this.sel && this.sel.type === "tile" && this.held(); return t && !this.targets(this.sel).has(`${x},${y}`) ? whyNot(this.pos(), t, x, y) : null; }
help(targets) {
const t = this.G.hints && this.held(), P = this.pos();
if (!t) return null;
const on = P.tiles.filter((q) => !IS_DECREE(q.kind) && (q.x !== t.x || q.y !== t.y)), now = t.x === undefined ? [] : alliesAt(P, t, t.x, t.y);
return { allies: on.filter((q) => allied(t.kind, q.kind) && (q.owner === t.owner || q.kind === "L" || t.kind === "L")), foes: CIRCLE.includes(t.kind) ? on.filter((q) => q.kind === foeOf(t.kind)) : [],
bonds: new Set(t.x === undefined ? [] : [...targets.keys()].filter((k) => alliesAt(P, t, ...k.split(",").map(Number)).some((q) => !now.includes(q)))) };
}
draw() {
const G = this.G, P = this.pos(), t = this.targets(this.sel);
const open = this.myMove() && !this.sel && !this.looking ? [...new Set(G.legal.filter((a) => a.type === "summon" && CIRCLE.includes(a.kind)).map((a) => a.at.join()))].map((k) => k.split(",").map(Number)) : [];
const blocking = this.hallBlocks() ? G.tiles.filter((q) => q.waiting && q.owner === G.toMove).map((q) => [q.x, q.y]) : [];
const mine = G.seat ?? G.face ?? (App.me ? G.players.findIndex((p) => p.name === App.me.name) : -1), low = mine === 0 ? 0 : 1;
this.board.face(low);
if (this.versus.lastChild !== this.seats[low]) this.versus.append(this.seats[low]);
this.board.draw(P, { open, blocking, selected: this.sel && this.sel.x !== undefined ? [this.sel.x, this.sel.y] : null, targets: [...t.keys()].map((k) => k.split(",").map(Number)), help: this.help(t) });
const e = this.evalNow();
this.board.ideas(this.tab === "review" && (G.ended || this.open) && e && e.ideas && P.phase !== "opening" ? e.ideas.slice(0, 3) : []);
this.board.grabbable(new Set(this.myMove() && store.get("drag") !== "off" ? G.legal.filter((a) => a.type === "march").map((a) => a.from.join()) : []));
this.drawSeats(P); this.drawStatus(P); this.hint(); this.drawTabs();
}
evalNow() { return this.R && this.R.evals[this.at()]; }
drawSeats(P) {
const usable = new Set(this.myMove() ? this.G.legal.filter((a) => ["summon", "decree", "ferry_decree", "ferry_piece"].includes(a.type)).map((a) => a.kind) : []);
const mine = this.G.seat !== null && !this.G.ended ? this.G.seat : null;
this.tray.hidden = mine === null; $main.classList.toggle("live", mine !== null);
for (const o of [0, 1]) {
const p = this.G.players[o], ch = this.G.ratingChange && this.G.ratingChange[o];
const piles = (tray) => KINDS.map((k) => {
const n = P.reserve[o][k];
if (!n) return h("span", { class: "pile none" });
const can = o === P.toMove && usable.has(k), on = this.sel && this.sel.type === "reserve" && this.sel.kind === k;
const props = { class: `pile${can ? (this.looking ? " still" : " usable") : ""}${on ? " on" : ""}`, title: `${theme.names[k]}, ${n} left`, onmouseenter: () => this.tell(theme.names[k], (o === mine && CIRCLE.includes(k) && this.hallBlocks() ? "Not now: you still have a piece at a Hall. " : "") + aboutPiece(k)) };
const face = [pile(k, o, n), tray ? h("span", { class: "left" }, n) : null];
return can ? h("button", { ...props, onpointerdown: (e) => this.grab(e, { type: "reserve", kind: k }), "aria-label": `${theme.names[k]}, ${n} left`, onclick: () => { this.sel = on ? null : { type: "reserve", kind: k }; this.draw(); } }, face) : h("span", props, face);
});
this.seats[o].classList.toggle("turn", !this.G.ended && this.G.toMove === o);
fill(this.seats[o], h("div", { class: "name" }, stone(o), person(p, !p.anon), ch ? h("small", {}, ch > 0 ? `+${ch}` : ch) : null, null, this.G.handicap && this.G.handicap.gives[o] ? h("small", { class: "gives", title: `Handicap: started with ${this.G.handicap.gives[o]} Decree${this.G.handicap.gives[o] > 1 ? "s" : ""} fewer` }, `handicap ${this.G.handicap.gives[o]}`) : null, h("span", { class: "clock", "data-clock": o })), h("div", { class: "piles" }, piles(false)));
if (o === mine) fill(this.tray, piles(true));
}
}
hallBlocks() { return this.myMove() && !this.looking && this.G.phase === "bonus" && this.G.tiles.some((t) => t.owner === this.G.toMove && t.waiting); }
bonusText(P) {
const has = (l) => l.some((k) => P.reserve[P.toMove][k]), can = [has(DECREES) ? "issue a Decree" : null, this.hallBlocks() ? (has(["L", "O"]) ? `${W("summon")} the ${theme.names.L} or ${theme.names.O}` : null) : `${W("summon")} any piece from your Palace to an open Hall`].filter(Boolean);
return `New ${W("alliance")}! You may ${can.join(", or ")}.${this.hallBlocks() ? " Other pieces must wait: you still have one at a Hall (dashed red)." : ""}`;
}
drawStatus(P) {
const G = this.G, mine = this.myMove(), other = G.seat === null ? null : G.players[1 - G.seat], now = this.view === null;
let head, sub = "";
if (G.ended) {
const m = (G.endReason || "").match(/(\d+)-(\d+)$/), w = G.result;
head = G.how === "abort" ? "Called off" : w === -1 ? "Draw" : [stone(w), `${G.players[w].name} won ${RESULT[G.how]()}`];
sub = G.how === "abort" ? "" : m ? `${W("Alliance") === "Alliance" ? "Alliances" : "Alliances"} across the Royal Roads: ${m[1]} to ${m[2]}.` : "";
} else {
head = G.removing ? [stone(0), G.seat === 0 ? "Remove one of Guest’s Decrees" : `${G.players[0].name} removes one of ${G.seat === 1 ? "your" : "Guest’s"} Decrees`] : [stone(G.toMove), mine || (G.legal.length && !now) ? "Your move" : `${G.players[G.toMove].name} to move`];
sub = G.removing ? (G.seat === 0 ? (G.removeBy === null ? "" : `You have one minute. After that, a ${theme.names[GIVEN_UP.find((k) => G.decrees[1].includes(k))]} goes.`) : "") : G.phase === "opening" ? (G.removed ? `Host removed ${G.seat === 1 ? "your" : "Guest’s"} ${theme.names[G.removed]}. ` : "") + (mine ? `Choose the ${RANKED()} you both start with.` : "The opening is being chosen.") + (G.openBy !== null && G.time.kind !== "days" ? " The clocks start after that." : "")
: !mine ? (other && !other.online ? `${other.name} is not connected.` : "") : G.phase === "bonus" ? this.bonusText(P) : `Move a piece${G.legal.some((a) => a.type === "summon") ? `, or ${W("summon")} one at a circled Hall` : ". Every Hall is taken, so nothing new can come in"}.`;
}
if (now && this.count && this.count.n === G.log.length && !G.ended) sub = this.count.text;
if (!now) sub = `Looking at move ${this.view} of ${G.log.length}.`;
fill(this.status, h("h1", {}, head), h("p", { class: "muted" }, sub || "\u00a0"));
const opening = mine && G.phase === "opening";
const cut = G.removing && G.seat === 0 && now;
this.pick.hidden = !opening && !cut;
this.pick.classList.toggle("four", cut && new Set(G.decrees[1]).size === 4);
fill(this.pick, cut ? DECREES.filter((k) => G.decrees[1].includes(k)).map((k) => h("button", { title: theme.effects[k], onclick: () => this.say("remove", { kind: k }) }, P.reserve[1][k] > 1 ? pile(k, 1, P.reserve[1][k]) : pieceIcon(k, 1, 32), theme.names[k])) : opening ? G.legal.map((a) => h("button", { onclick: () => this.play(a) }, pieceIcon(a.kind, 1, 32), theme.names[a.kind])) : null);
const skip = mine && G.legal.find((a) => a.type === "skip"), B = [];
if (G.seat !== null && !G.ended) {
if (skip) B.push(h("button", { class: "primary", onclick: () => this.play(skip) }, "End turn"));
const what = G.log.length || G.contest ? "Resign" : "Call off", asking = (on) => () => { this.unsure = on; this.draw(); };
if (!this.unsure) B.push(h("button", { onclick: G.local && what === "Call off" ? () => this.say("resign") : asking(true) }, what));
else B.splice(0, B.length, h("span", {}, `${what} this game?`), h("button", { class: "primary", onclick: () => { this.unsure = false; this.say("resign"); } }, what), h("button", { onclick: asking(false) }, "Keep playing"));
}
if (G.how === "abort") B.push(h("button", { class: "primary", onclick: () => this.say("rematch") }, "Rematch"));
if (!now && !G.ended) B.push(h("button", { onclick: () => this.step(G.log.length) }, "Back to the game"));
fill(this.acts, B);
}
hasReview() { return this.G.ended && this.G.how !== "abort"; }
settings() { return settingRows(this); }
drawTabs() {
const G = this.G, list = [["moves", "Moves"], null].filter(Boolean);
if (this.hasReview()) list.push(["review", "Review"]);
list.push(["settings", "Settings"]);
if (!list.some(([k]) => k === this.tab)) this.tab = "moves";
fill(this.tabs, list.map(([k, n]) => h("button", { role: "tab", "aria-selected": String(k === this.tab), onclick: () => { this.tab = k; this.options = null; this.draw(); } }, n)));
this.nav.hidden = this.tab === "chat" || this.tab === "settings";
const [a, b, c, d] = this.nav.children, i = this.at(), n = G.log.length;
a.disabled = b.disabled = i === 0; c.disabled = d.disabled = i >= n;
const show = this.tab === "settings" ? this.options = this.options || this.settings() : { moves: this.moves, review: this.review }[this.tab];
if (this.body.firstChild !== show) fill(this.body, show);
if (this.tab === "moves") this.drawMoves(this.moves);
if (this.tab === "review") this.drawReview();
}
drawMoves(box) {
const g = (this.R && this.R.grades) || [], i = this.at();
fill(box, this.G.log.map((e, k) => h("li", { class: k + 1 === i ? "on" : "", onclick: () => this.step(k + 1) }, h("span", { class: "no" }, k + 1), stone(e.player), h("span", {}, describeMove(e)),
g[k + 1] && !["good", "forced"].includes(g[k + 1].name) ? h("em", { class: `g-${g[k + 1].name}` }, GRADES[g[k + 1].name]) : null)));
const row = box.children[i - 1], view = this.body;
if (row) view.scrollTop = row.offsetTop - view.offsetTop - view.clientHeight / 2; else view.scrollTop = 0;
}
drawReview() {
const R = this.R, n = this.G.log.length + 1, known = R ? R.evals.slice(0, -1).filter(Boolean).length : 0, i = this.at(), box = this.review;
const ask = () => this.say("review", { id: this.G.gameId || this.id });
if (!R) return fill(box);
const parts = [], e = R.evals[i], g = R.grades[i];
if (this.job && this.job.all) parts.push(h("p", { class: "muted" }, `Looking at the game: ${this.job.done} of ${this.job.total} positions.`), h("progress", { max: this.job.total, value: this.job.done }));
else if (known < n - 1 && (this.open || R.running)) parts.push(h("p", { class: "muted" }, `Looking at the game: ${known} of ${n - 1} positions.`), h("progress", { max: n - 1, value: known }));

const svg = el("svg", { viewBox: `0 0 ${Math.max(1, n - 1)} 100`, preserveAspectRatio: "none", class: "graph", role: "img", "aria-label": "Win chance during the game" });
el("rect", { width: Math.max(1, n - 1), height: 100, class: "wr1" }, svg);
const pts = R.evals.map((q, k) => q && [k, 100 - q.host * 100]).filter(Boolean);
if (pts.length > 1) el("path", { d: `M${pts[0][0]},100 ${pts.map((p) => `L${p[0]},${p[1]}`).join(" ")} L${pts[pts.length - 1][0]},100 Z`, class: "wr0" }, svg);
el("line", { x1: 0, x2: n, y1: 50, y2: 50, class: "half" }, svg);
el("line", { x1: i, x2: i, y1: 0, y2: 100, class: "here" }, svg);
svg.addEventListener("click", (ev) => { const r = svg.getBoundingClientRect(); this.step(Math.round((ev.clientX - r.left) / r.width * (n - 1))); });
parts.push(svg);
if (e) parts.push(h("p", {}, stone(0), ` ${this.G.players[0].name} ${Math.round(e.host * 100)}%   `, stone(1), ` ${this.G.players[1].name} ${100 - Math.round(e.host * 100)}%`));
if (i) parts.push(h("p", {}, stone(this.G.log[i - 1].player), ` ${i}. ${describeMove(this.G.log[i - 1])} `, g ? h("em", { class: `g-${g.name}` }, GRADES[g.name] + (g.loss >= 0.01 ? `, lost ${Math.round(g.loss * 100)} points` : "")) : null));
if (e && e.ideas) {
const next = this.G.log[i] && JSON.stringify(this.G.log[i].desc);
parts.push(h("table", {}, h("tr", {}, h("th", {}, "What the AI would play"), h("th", {}, "Wins")), e.ideas.slice(0, 5).map((d, k) => h("tr", {}, h("td", {}, h("b", { class: "num" }, k + 1), " ", describeMove(d), JSON.stringify(d.desc) === next ? h("small", {}, " played") : null), h("td", {}, `${Math.round((d.player ? 1 - d.host : d.host) * 100)}%`)))));
}
fill(box, parts);
}
tell(name, text) { fill(this.info, h("b", {}, name + ". "), text); }
hint(p = this.hover) {
if (!this.G) return;
const P = this.pos(), t = p && P.tiles.find((q) => q.x === p[0] && q.y === p[1]);
this.board.hoverDots(t && !this.sel && this.myMove() ? [...this.targets({ type: "tile", x: p[0], y: p[1] }).keys()].map((k) => k.split(",").map(Number)) : []);
const held = p && this.G.hints && this.sel && this.sel.type === "tile" && this.held(), no = held && this.refusal(p[0], p[1]);
if (held && this.targets(this.sel).has(p.join())) this.board.explain(p, alliesAt(P, held, p[0], p[1]), "bond-line");
if (no) { this.board.explain(null, no.pieces || [], "near-foe strong"); this.tell("Not there", no.text); return; }
if (t) {
const caught = !IS_DECREE(t.kind) && P.tiles.some((o) => o.kind === "O" && o.owner !== t.owner && !o.waiting && !t.waiting && Math.max(Math.abs(o.x - t.x), Math.abs(o.y - t.y)) === 1);
this.tell(theme.names[t.kind], (caught ? `Trapped by the ${theme.names.O}. ` : t.stuck ? "Has no move right now. " : "") + aboutPiece(t.kind));
} else if (p) {
const L = land(...p), pieces = "pieces";
this.tell(pointName(p), p[0] === 0 && p[1] === 0 ? `The centre. A ${W("crown")} goes around it without touching it.` : { hall: "An open Hall. Either player may bring in a piece of any colour here.", wild: "Any piece may stop here.", red: `${Second()} ${pieces} cannot stop here.`, white: `Red ${pieces} cannot stop here.` }[L]);
} else fill(this.info, this.open || this.G.ended ? null : h("span", { class: "muted" }, "Point at a piece to see what it does."));
}
}
const AI_CONTRACT = 2;
const AI_KINDS = { Wall: 8, Mill: 9, Blight: 10, Ferry: 11 };
const AI_ERRORS = { "-1": "too short", "-2": "not a network", "-3": "made for another version", "-4": "of a shape this engine cannot run", "-5": "damaged", "-6": "too big for the memory" };
class Engine {
static async open(base, fast) {
const get = async (f) => { const r = await fetch(base + f); if (!r.ok) throw new Error(`could not load ${f}`); return r.arrayBuffer(); };
let code = fast === false ? null : await get("ai-relaxed.wasm?4b9d485d");
const relaxed = !!code && WebAssembly.validate(code);
if (!relaxed) { if (fast) throw new Error("this browser cannot run the fast build"); code = await get("ai.wasm?05c077bb"); }
const { exp, log, pow, cos, tanh } = Math;
const { instance } = await WebAssembly.instantiate(code, { env: { exp, log, pow, cos, tanh } });
const e = new Engine();
e.x = instance.exports; e.relaxed = relaxed;
if (e.x.ai_contract() !== AI_CONTRACT) throw new Error("the engine is from another version, please reload the page");
return e;
}
ints(at, n) { return Array.from(new Int32Array(this.x.memory.buffer, at, n)); }
floats(at, n) { return Array.from(new Float32Array(this.x.memory.buffer, at, n)); }
load(bytes) {
const p = this.x.ai_alloc(bytes.byteLength);
if (!p) throw new Error("not enough memory");
new Uint8Array(this.x.memory.buffer, p, bytes.byteLength).set(new Uint8Array(bytes));
const e = this.x.ai_load(p, bytes.byteLength);
this.x.ai_release(p);
if (e) throw new Error(`the network file is ${AI_ERRORS[e]}`);
}
set(decrees, actions) {
if (!this.x.ai_new(...decrees.slice(0, 2).flatMap((l) => [0, 1, 2, 3].map((i) => (i < l.length ? AI_KINDS[l[i]] : -1))))) throw new Error("those decree pieces are not allowed");
if (decrees[2] === "plain") this.x.ai_plain();
actions.forEach((a, i) => { if (!this.x.ai_play(a)) throw new Error(`move ${i + 1} is not legal`); });
}
legal() { const n = this.x.ai_legal(); return this.ints(this.x.ai_actions(), n); }
digest() {
const p = this.x.ai_alloc(512), n = this.x.ai_state(p), acts = Int32Array.from(this.legal()).sort();
const all = new Uint8Array(n + 4 * acts.length);
all.set(new Uint8Array(this.x.memory.buffer, p, n)); all.set(new Uint8Array(acts.buffer), n);
this.x.ai_release(p);
let c = -1;
for (const b of all) { c ^= b; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xEDB88320 : c >>> 1; }
return ~c >>> 0;
}
look() { const n = this.x.ai_eval(); return { actions: this.ints(this.x.ai_actions(), n), logits: this.floats(this.x.ai_logits(), n), out: this.floats(this.x.ai_outputs(), 4) }; }
begin(seed = 1) { if (!this.x.ai_begin(seed)) throw new Error("there is nothing to search"); }
search(visits, calls) { return this.x.ai_search(visits, calls); }
result() {
const n = this.x.ai_children(), actions = this.ints(this.x.ai_actions(), n), visits = this.ints(this.x.ai_visits(), n);
const values = this.floats(this.x.ai_values(), n), priors = this.floats(this.x.ai_priors(), n);
const moves = actions.map((action, i) => ({ action, visits: visits[i], value: values[i], prior: priors[i] })).sort((a, b) => b.visits - a.visits);
return { moves, line: this.ints(this.x.ai_actions(), this.x.ai_line(8)) };
}
}
const AI_NAMES = ["R3", "R4", "R5", "W3", "W4", "W5", "L", "O", "Wall", "Mill", "Blight", "Ferry"], AI_PASS = 111 * 289;
const AI_AROUND = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]], AI_STEPS = [];
for (let dx = -6; dx <= 6; dx++) for (let dy = -6; dy <= 6; dy++) { const m = Math.abs(dx) + Math.abs(dy); if (m >= 1 && m <= 6) AI_STEPS.push([dx, dy]); }
const aiPoint = (p) => [p % 17 - 8, Math.floor(p / 17) - 8];
function describeAction(a) {
const plane = Math.floor(a / 289), at = aiPoint(a % 289);
if (plane < 84) return { type: "march", from: at, to: [at[0] + AI_STEPS[plane][0], at[1] + AI_STEPS[plane][1]] };
if (plane < 87) return { type: "decree", kind: AI_NAMES[plane - 76], at };
if (plane === 87) return { type: "ferry_decree", kind: "Ferry", at };
if (plane < 96) return { type: "ferry_piece", kind: "Ferry", at, to: [at[0] + AI_AROUND[plane - 88][0], at[1] + AI_AROUND[plane - 88][1]] };
if (plane < 104) return { type: "summon", kind: AI_NAMES[plane - 96], at };
if (plane < 110) return { type: "opening", kind: AI_NAMES[plane - 104] };
return { type: plane === 110 ? "skip" : "pass" };
}
function notation(d) {
const f = (c) => `(${c[0]},${c[1]})`;
return { march: () => `${f(d.from)}-${f(d.to)}`, summon: () => `${d.kind} ${f(d.at)}`, decree: () => `+${d.kind} ${f(d.at)}`, ferry_decree: () => `+Ferry x${f(d.at)}`,
ferry_piece: () => `+Ferry ${f(d.at)}->${f(d.to)}`, opening: () => `open ${d.kind}`, skip: () => "skip", pass: () => "pass" }[d.type]();
}
Engine.prototype.board = function board() {
const p = this.x.ai_alloc(512), n = this.x.ai_state(p), b = Array.from(new Uint8Array(this.x.memory.buffer, p, n));
this.x.ai_release(p);
const v = this.ints(this.x.ai_actions(), this.x.ai_view()), k = 3 + 3 * v[2], free = new Set(v.slice(k + 1)), tiles = [], alliances = [];
const at = 313, pile = (o) => Object.fromEntries(AI_NAMES.map((name, i) => [name, b[289 + 12 * o + i]]));
for (let i = 0; i < 289; i++) if (b[i]) {
const [x, y] = aiPoint(i), kind = (b[i] - 1) % 12;
tiles.push({ x, y, owner: Math.floor((b[i] - 1) / 12), kind: AI_NAMES[kind], waiting: Math.abs(x) + Math.abs(y) === 8 && (!x || !y), stuck: kind < 8 && !free.has(i) });
}
for (let i = 3; i < k; i += 3) alliances.push([...aiPoint(v[i]), ...aiPoint(v[i + 1]), v[i + 2]]);
const toMove = b[at], end = b[at + 7], why = ["", "", `${toMove ? "Guest" : "Host"} summoned their last rank piece`, "both players passed", "turn limit reached"][end];
return { tiles, reserve: [pile(0), pile(1)], toMove, phase: ["opening", "main", "bonus", "over"][b[at + 1]], turn: b[at + 4] + 256 * b[at + 5], winner: b[at + 6] ? b[at + 6] - 2 : null,
endReason: end === 1 ? "Crown" : end ? `${why}; alliances across the Royal Roads ${v[0]}-${v[1]}` : "", alliances, roads: [v[0], v[1]] };
};
Engine.prototype.moves = function moves() { return this.legal().map((a) => ({ ...describeAction(a), id: a })); };
function entryOf(board, a) {
const desc = describeAction(a), e = { player: board.toMove, text: notation(desc), turn: board.turn, desc }, on = (c) => board.tiles.find((t) => t.x === c[0] && t.y === c[1]);
if (desc.type === "march") { e.piece = on(desc.from).kind; const t = on(desc.to); if (t) e.captured = t.kind; }
return e;
}
const Sgf = {
CODES: { R3: "RS", R4: "RK", R5: "RH", W3: "WS", W4: "WK", W5: "WH", L: "C", O: "A", Wall: "W", Mill: "M", Blight: "B", Ferry: "F" },
move({ desc: d, captured }) {
const p = pointName, put = () => `${Sgf.CODES[d.kind]}@${p(d.at)}`;
return { march: () => p(d.from) + (captured ? "x" : "-") + p(d.to), ferry_piece: () => `F@${p(d.at)}-${p(d.to)}`, summon: put, decree: put, ferry_decree: put,
opening: () => Sgf.CODES[d.kind], skip: () => "", pass: () => "pass" }[d.type]();
},
turns(log, crown) {
const out = [];
log.forEach((e, i) => {
const was = log[i - 1], bonus = was && was.player === e.player && was.desc.type !== "opening";
if (!bonus) out.push(["HG"[e.player], Sgf.move(e)]);
else if (e.desc.type !== "skip" || i === log.length - 1) out[out.length - 1][1] += `+${Sgf.move(e)}`;
});
if (crown && out.length) out[out.length - 1][1] += "#";
return out.map(([side, t]) => `\n;${side}[${t}]`).join("");
},
text: (s) => String(s).replace(/[\\\]:]/g, "\\$&"),
game(G) {
const gives = G.handicap ? G.handicap.gives[0] + G.handicap.gives[1] : 0, t = G.time, how = { ring: "Crown", last: "Roads", resign: "R", time: "T" }[G.how] || "";
const re = !G.ended ? "?" : G.how === "abort" ? "Void" : G.result === -1 ? "0" : `${"HG"[G.result]}+${how}`;
const info = [["PG", G.players[1].name], ["PH", G.players[0].name], G.players[1].rating && ["GR", G.players[1].rating], G.players[0].rating && ["HR", G.players[0].rating],
["DT", new Date(G.created * 1000).toISOString().slice(0, 10)], gives && ["HA", gives], ["lower", "high"].includes(G.court) && ["CT", G.court === "lower" ? "Lower" : "High"], t.main !== undefined && ["TM", t.main], t.kind === "byo" && ["OT", `${t.periods}x${t.period} byo-yomi`], t.kind === "fischer" && ["OT", `${t.inc} s a turn`],
["RE", re], G.how === "limit" && ["GC", "Turn limit reached"]].filter(Boolean);
const decrees = [1, 0].map((o) => `${"HG"[o]}D[${G.decrees[o].map((a) => Sgf.CODES[a]).join("")}]`).join("");
return `(;FF[4]CA[UTF-8]GM[99]RU[Nobles]VE[1]${decrees}${info.map(([k, v]) => `${k}[${Sgf.text(v)}]`).join("")}${Sgf.turns(G.log, G.ended && G.how === "ring")})\n`;
},
save(name, text) {
const a = document.createElement("a");
a.href = URL.createObjectURL(new Blob([text], { type: "application/x-go-sgf" })); a.download = `${name.replace(/[^\w-]+/g, "_")}.sgf`; a.click();
setTimeout(() => URL.revokeObjectURL(a.href), 10000);
},
};
const Free = {
KEEP: 30,
all() { try { const l = JSON.parse(localStorage.getItem("emblem-free")); return Array.isArray(l) ? l.map(Free.renew) : []; } catch (e) { return []; } },
renew(g) {
if (!g.decrees) { const old = Object.values(g).find((v) => Array.isArray(v) && v.length > 1 && Array.isArray(v[0]) && Array.isArray(v[1])) || [[], []]; g.decrees = old.map((l) => Array.isArray(l) ? l.map((k) => ({ R: "Wall", W: "Mill", K: "Blight", B: "Ferry" })[k[0]] || k) : l); }
return g;
},
save(g) { try { localStorage.setItem("emblem-free", JSON.stringify([g, ...Free.all().filter((x) => x.id !== g.id)].slice(0, Free.KEEP))); } catch (e) { toast("This browser does not let Nobles’ Court keep the game. It is gone when you close the page.", true); } },
open() { return Free.all().filter((g) => !g.ended); },
me: () => (App.me ? { ...App.me, online: true } : { name: "You", guest: true, bot: false, rating: "", online: true, role: "", house: null, crowns: 0, anon: true }),
players(g) { const bot = { ...g.bot, bot: true, guest: false, online: true, role: "", house: null, crowns: 0 }; return g.seat ? [bot, Free.me()] : [Free.me(), bot]; },
start(bot, side, decrees, hand = null, court = "royal", hints = false) {
const full = court === "lower" ? [] : [...DECREES];
if (court === "lower") decrees = [];
let seat = side === "random" ? Math.floor(Math.random() * 2) : side === "host" ? 0 : 1, gives = [0, 1];
if (hand === "auto") {
const gap = (parseInt(App.me && App.me.rating, 10) || 1200) - (parseInt(bot.rating, 10) || 1200), [least, host, guest] = handicapStep(gap);
seat = least ? (gap > 0 ? 0 : 1) : Math.floor(Math.random() * 2); gives = [4 - host, 4 - guest];
} else if (hand) { gives = [0, 0]; gives[hand > 0 ? seat : 1 - seat] = Math.abs(hand); }
const fewer = (l, n) => { const left = [...l]; for (const a of [...l].sort((a, b) => GIVEN_UP.indexOf(a) - GIVEN_UP.indexOf(b)).slice(0, n)) left.splice(left.indexOf(a), 1); return left; };
const g = { id: Math.random().toString(36).slice(2, 10) + Date.now().toString(36), created: Date.now() / 1000,
bot: { name: bot.name, rating: bot.rating, play: bot.play }, seat, court, hints, decrees: [...(seat ? [full, decrees] : [decrees, full]).map((l, o) => fewer(l, Math.max(0, l.length - 4 + gives[o]))), ...(court !== "royal" ? ["plain"] : [])], handicap: hand ? { asked: hand === "auto" ? "auto" : "set", gives, edge: null } : null, hand, actions: [], ended: null, winner: null, how: null };
Free.now = g; Free.save(g); go(`/free/${g.id}`);
},
find(id) { return Free.all().find((g) => g.id === id) || (Free.now && Free.now.id === id ? Free.now : null); },
};
const Brain = {
worker: null, net: null, waiting: null, count: 0, turn: Promise.resolve(),
ask(q) { const p = Brain.turn.then(() => Brain._ask(q)); Brain.turn = p.catch(() => null); return p; },
async _ask({ net, stop, told, ...q }) {
Brain.told = told || null;
if (stop && stop()) return null;
if (!Brain.worker) {
Brain.worker = new Worker("static/worker.js?e2b7831e"); Brain.net = null;
Brain.worker.onmessage = ({ data }) => { if (data.is === "thinking") return void (Brain.told && Brain.told(data.visits)); if (Brain.waiting && ["ready", "done", "error"].includes(data.is)) { const w = Brain.waiting; Brain.waiting = null; if (data.is === "error") w[1](new Error(data.text)); else w[0](data); } };
Brain.worker.onerror = () => { if (Brain.waiting) { Brain.waiting[1](new Error("the AI could not be loaded")); Brain.waiting = null; } Brain.worker = null; };
}
const say = (m) => new Promise((ok, no) => { Brain.waiting = [ok, no]; Brain.worker.postMessage(m); });
if (Brain.net !== net) {
Brain.net = null;
const nets = await (await fetch("static/ai/nets/nets.json?7dc2c26b")).json();
if (!nets[net]) throw new Error("the network of this bot is missing");
await say({ do: "load", net: nets[net].file }); Brain.net = net;
}
const r = await say({ do: "think", id: ++Brain.count, card: Card.on(), ...q });
if (r.broken) Card.failed();
if (told) told(r.visits);
return r;
},
warmed: new Set(),
async warm(net) {
if (Brain.warmed.has(net)) return;
Brain.warmed.add(net);
try {
const get = async (f) => { const r = await fetch("static/ai/" + f, { priority: "low" }); if (!r.ok) throw new Error(f); return r; };
const code = await (await get("ai-relaxed.wasm?4b9d485d")).arrayBuffer();
if (!WebAssembly.validate(code)) await (await get("ai.wasm?05c077bb")).arrayBuffer();
const nets = await (await get("nets/nets.json?7dc2c26b")).json();
if (nets[net]) await (await get("nets/" + nets[net].file)).arrayBuffer();
} catch (e) { Brain.warmed.delete(net); }
},
hush() { if (Brain.worker && Brain.waiting) Brain.worker.postMessage({ do: "stop" }); },
};
class FreeGame extends Game {
constructor(id) {
super(id);
this.g = Free.find(id); this.version = 0; this.left = false; this.title = "Free game";
if (!this.g) { fill($main, h("p", { class: "empty" }, "This game is not in this browser. Free games are only kept where they were played.")); return; }
Engine.open("static/ai/").then((e) => { if (this.left) return; this.rules = e; this.replay(); this.show(); this.next(); }, (e) => fill($main, h("p", { class: "empty" }, `The game could not be loaded: ${e.message}.`)));
}
hello() {  }
receive() {  }
redraw() { super.redraw(); }
leave() { this.left = true; Brain.hush(); super.leave(); }
replay() {
const { g, rules } = this;
rules.set(g.decrees, []);
this.positions = [rules.board()]; this.log = [];
for (const a of g.actions) this.push(a);
}
push(a) { const last = this.positions[this.positions.length - 1]; if (!this.rules.x.ai_play(a)) throw new Error("that move is not allowed"); this.log.push(entryOf(last, a)); this.positions.push(this.rules.board()); }
show() {
const { g } = this, now = this.positions[this.positions.length - 1], positions = this.positions;
super.receive({ t: "game", ...now, id: g.id, log: [...this.log], time: { kind: "none" }, ranked: false, private: true, room: null, clock: null, ended: g.ended, how: g.how, result: g.winner, undos: false, hints: store.get("help") !== "off", undoBy: null, decrees: g.decrees, handicap: g.handicap || null,
version: ++this.version, ratingChange: null, created: g.created, openBy: null, players: Free.players(g), watching: 0, seat: g.seat, legal: !g.ended && now.toMove === g.seat ? this.rules.moves() : [], contest: null, local: true, court: g.court || "royal" });
this.positions = positions;
if (g.ended && g.how !== "abort") this.finished();
}
finish(winner, how) { this.played = true; Object.assign(this.g, { ended: Date.now() / 1000, winner, how }); }
move(a) {
this.push(a); this.g.actions.push(a);
let only;
while ((only = this.rules.legal()).length === 1 && only[0] === AI_PASS) { this.push(AI_PASS); this.g.actions.push(AI_PASS); }
const now = this.positions[this.positions.length - 1];
if (now.phase === "over") this.finish(now.winner, now.endReason === "Crown" ? "ring" : now.endReason.includes("last rank") ? "last" : now.endReason.includes("passed") ? "passes" : "limit");
Free.save(this.g); this.show(); this.next();
}
async next() {
const { g } = this, n = g.actions.length, now = this.positions[n];
if (g.ended || this.left || now.toMove === g.seat) return;
const legal = this.rules.legal(), gone = () => this.left || !!g.ended || g.actions.length !== n, began = performance.now(), p = g.bot.play;
try {
let r;
const a = legal.length === 1 ? legal[0] : (r = await Brain.ask({ net: p.net, visits: p.visits, style: p.style, loose: p.loose, seconds: p.seconds || 12, told: (v) => this.counted(v, p.visits), decrees: g.decrees, actions: [...g.actions], stop: gone }) || {}).action;
await new Promise((ok) => setTimeout(ok, 600 - (performance.now() - began)));
if (!gone()) { if (r && r.moves && r.moves.length) Notes.keep(g, p.net, n, Notes.search(r, now.toMove)); this.move(a); }
} catch (e) {
if (!gone()) { toast(`The bot cannot move: ${e.message}.`, true); fill(this.acts, h("button", { class: "primary", onclick: () => this.next() }, "Try again"), h("button", { onclick: () => this.say("resign") }, "Resign")); }
}
}
say(what, m = {}) {
if (what === "move" && m.n === this.g.actions.length) this.move(m.action);
if (what === "resign") { if (this.g.actions.length) this.finish(1 - this.g.seat, "resign"); else this.finish(null, "abort"); Brain.hush(); Free.save(this.g); this.show(); }
if (what === "rematch") { const side = this.g.seat ? "host" : "guest"; Free.start(this.g.bot, side, myDecrees(side), this.g.hand || null, this.g.court || "royal", this.g.hints); }

}
async judge(actions, visits = 200, net = "champion", stop = () => this.left, seconds = 30) {
const E = this.rules, at = [...actions], forced = [];
const back = () => E.set(this.g.decrees, this.g.actions);
try {
E.set(this.g.decrees, at);
const first = E.board();
let legal;
while ((legal = E.legal()).length === 1) { forced.push(legal[0]); E.x.ai_play(legal[0]); at.push(legal[0]); }
const now = E.board();
let out;
if (now.phase === "over") out = { host: now.winner === -1 ? 0.5 : now.winner === 0 ? 1 : 0, sims: 0 };
else {
back();
const r = await Brain.ask({ net, visits, seconds, decrees: this.g.decrees, actions: at, stop });
if (!r) return null;
const host = (v) => ((now.toMove ? -v : v) + 1) / 2, total = r.moves.reduce((s, m) => s + m.visits, 0);
E.set(this.g.decrees, at);
out = { host: host(r.moves[0].value), sims: r.visits, ideas: r.moves.slice(0, 5).filter((m, i) => !i || m.visits >= 0.01 * total).map((m) => ({ ...entryOf(now, m.action), action: m.action, host: host(m.value), share: m.visits / total })) };
}
if (forced.length) out.ideas = [{ ...entryOf(first, forced[0]), action: forced[0], host: out.host, share: 1 }];
out.forced = forced.length > 0;
return out;
} finally { back(); }
}
grades(evals) {
return [null, ...this.g.actions.map((a, i) => {
const b = evals[i], c = evals[i + 1];
if (!b || !b.ideas) return null;
if (b.forced) return { name: "forced", loss: 0 };
if (a === b.ideas[0].action) return { name: "best", loss: 0 };
if (!c) return null;
const loss = Math.max(0, (this.positions[i].toMove ? -1 : 1) * (b.host - c.host));
return { name: loss >= 0.3 ? "blunder" : loss >= 0.2 ? "mistake" : loss >= 0.1 ? "inaccuracy" : "good", loss };
})];
}
}
const freeRows = () => { const done = Free.all().filter((g) => g.ended && g.how !== "abort"); return done.length ? h("table", { class: "list" }, h("tr", {}, ["Host", "Guest", "Result", "Moves"].map((t) => h("th", {}, t))),
done.map((g) => h("tr", {}, Free.players(g).map((p) => h("td", {}, person(p, !p.anon))), h("td", {}, h("a", { href: `/free/${g.id}`, "data-link": true }, resultText(g.winner, g.how))), h("td", {}, g.actions.length)))) : null; };
function pieceSections() {
const N = theme.names, s = theme.short, many = "pieces";
const H1 = W("alliance"), Hs = W("alliances"), PL = W("summon"), an = (w) => `${/^[aeiou]/i.test(w) ? "an" : "a"} ${w}`, pics = {};
const pic = (key, before, after) => { const box = h("div", { class: "pictures" }); (pics[key] = pics[key] || []).push([box, before, after]); return box; };
const wheelRule = (r, w) => h("ul", {}, [r, w].map((k) => h("li", {}, h("b", {}, N[k]), `: ${H1} with ${alliesOf(k).map((q) => N[q]).join(" and ")}. ${W("feud")[0].toUpperCase() + W("feud").slice(1)} with ${N[foeOf(k)]}.`)));
const basic = (r, w, n, first, ...pictures) => [r, s[r], [r, w], [["Movement", `${n} steps`], ["You have", `${3} red and 3 ${second()}`], ["Comes in", "at an open Hall, as your turn"]], [first, wheelRule(r, w)], pictures];
const decree = [["You bring", "up to 2"], ["Comes in", `as a bonus, after a new ${H1}`], ["Movement", "none"]], special = (n) => [["Movement", `${n} steps`], ["You have", "1"], ["Comes in", `at an open Hall, only as a bonus after a new ${H1}`]];
const list = (...items) => h("ul", {}, items.map((x) => h("li", {}, x)));
const parts = [
basic("R3", "W3", 3, `Squires are slow, so summon them close to where you need them.`, pic("R3", `Where a ${N.R3} can go. It can't stop in the ${second()} lands.`)),
basic("R4", "W4", 4, `Knights are quick enough to threaten pieces from a distance. To capture a feuding enemy, land on it. Captured pieces are out for good. Squires and Heralds capture the same way.`, pic("R4", `The red circle marks ${an(`enemy ${N.W4}`)} it can capture.`)),
basic("R5", "W5", 5, `Heralds cover the most ground, which makes them great for closing ${an(W("crown"))}. Your opponent knows that too, so watch out for them.`, pic("R5", `One ${N.R5} with both of its partners: two ${Hs}.`)),
["L", N.L, ["L"], special(2), [`The ${N.L} is allied with every ${s.R3}, ${s.R4} and ${s.R5}, red or ${second()}.`,
list(`That includes your opponent's pieces, so be careful where you put it. They get those ${Hs}, not you.`, `The two ${N.L}s don't form ${an(H1)} with each other.`, `It can stop in the red and the ${second()} lands.`,
`The only piece it can capture is an ${W("wild")} enemy ${N.O}, and that's also the only piece that can capture it.`, `As long as it's in the field, your ${N.O} is ${W("wild")}.`)], [pic("L", `The Host's ${N.L} helps both players here: Host gets one ${H1} and Guest gets two.`)]],
["O", N.O, ["O"], special(6), [`The ${N.O} forms no ${Hs}. It traps enemy ${many} instead.`,
list(`Enemy ${many} on the 8 intersections around it can't move, but their ${Hs} still count.`, "It can't trap a piece in a Hall, and it doesn't trap anything while it's in a Hall itself.", `A ${N.Mill} or a ${N.Ferry} can still move a trapped piece.`,
`Normally it can't capture or be captured. Once your ${N.L} is in the field, it's ${W("wild")}: it can take any enemy piece, but any of them can take it too.`)], [pic("O", "The grey pieces are trapped. The one at the top is too far away."), pic("O2", `${W("wild")[0].toUpperCase() + W("wild").slice(1)}: it can capture any enemy it can reach.`)]],
["Wall", N.Wall, ["Wall"], decree, [`A ${N.Wall} cancels every ${H1} in its row and its column, all the way across the board. That goes for both players.`,
list("It goes on any empty intersection except a Hall.", "It works from any distance, so you can keep it out of the way.", `A ${N.Mill} can't turn it or be placed next to it. Only a ${N.Ferry} can remove it.`)], [pic("Wall", "Before", `The ${N.Wall} on the right cancels everything in its row. The ${H1} going down isn't in its row or column, so it stays.`)]],
["Mill", N.Mill, ["Mill"], decree, [`When you place a ${N.Mill}, everything on the 8 intersections around it moves one step clockwise. It only turns once.`,
list(`It moves both players' ${many}, even trapped ones, and other Decrees.`, `You can't place it if that would push something off the board, onto a Hall or into the wrong colour's lands, or if it would touch a ${N.Wall} or a piece waiting in a Hall.`, `This can make new ${Hs}, or even close ${an(W("crown"))}.`)], [pic("Mill", "Before", `After: all three have moved, and two of them now form ${an(H1)}.`)]],
["Blight", N.Blight, ["Blight"], decree, [`Pieces on the 8 intersections around a ${N.Blight} can't form ${Hs}, whoever they belong to.`,
list("It goes on any empty intersection except a Hall.", `It works best next to a piece with several ${Hs}, because they all break at once.`, `The ${many} can still move, so your opponent can just walk away from it.`)], [pic("Blight", "Before", `After: both ${Hs} are gone, because they share the piece next to it.`)]],
["Ferry", N.Ferry, ["Ferry"], decree, [`A ${N.Ferry} can do one of two things.`,
list(h("span", {}, h("b", {}, "Carry: "), `move any piece in the field, yours or your opponent's, one step in any direction, diagonals included. The ${N.Ferry} stays on the spot it left.`), h("span", {}, h("b", {}, "Clear: "), `take any Decree off the board. You lose the ${N.Ferry} too.`),
"It can't carry a piece onto a Hall, onto another piece or into the wrong colour's lands.")], [pic("Ferry", "Before", `Carry: one step up, and the two are in line.`), pic("Ferry2", "Before", `Clear: the ${N.Wall} is gone, and the ${H1} is back.`)]],
];
http("examples").then((E) => { for (const [key, list] of Object.entries(pics)) for (const [box, before, after] of list) {
const e = E[key], draw = (P, text, show) => {
const [x0, y0, x1, y1] = e.view, svg = el("svg", { viewBox: `${px(x0) - 18} ${py(y1) - 18} ${(x1 - x0 + 1) * CELL} ${(y1 - y0 + 1) * CELL}`, class: "board example", role: "img", "aria-label": text });
drawGround(svg); drawPosition(svg, P);
if (show) for (const [x, y] of e.targets) el("circle", { cx: px(x), cy: py(y), ...(P.tiles.some((t) => t.x === x && t.y === y) ? { r: CELL * 0.56, class: "capture" } : { r: CELL * 0.17, class: "target" }) }, svg);
if (e.loop) e.loop.forEach(([x1, y1], i) => {
const [x2, y2] = e.loop[(i + 1) % e.loop.length], dx = Math.sign(x2 - x1), dy = Math.sign(y1 - y2), r = CELL * 0.5, w = (x1 === x2 ? Math.abs(y1 - y2) : Math.abs(x1 - x2)) < 2 ? 0.16 : 0.26;
const ex = px(x2) - dx * r, ey = py(y2) - dy * r, bx = ex - dx * CELL * w * 1.5, by = ey - dy * CELL * w * 1.5;
el("line", { x1: px(x1) + dx * r, y1: py(y1) + dy * r, x2: bx, y2: by, class: "loop" }, svg);
el("path", { d: `M${ex},${ey} L${bx - dy * CELL * w},${by + dx * CELL * w} L${bx + dy * CELL * w},${by - dx * CELL * w} Z`, class: "loop-tip" }, svg);
});
return h("figure", {}, svg, h("figcaption", {}, text));
};
fill(box, draw(e.before, before, e.show), after ? draw(e.after, after) : null);
} }, (e) => toast(e.message, true));
const nodes = parts.map(([id, name, kinds, facts, text, pictures]) => h("section", { class: "panel about-piece", id: `piece-${id}` },
h("div", {}, h("h3", {}, kinds.map((k) => pieceIcon(k, 0, 46)), name), h("div", { class: "facts" }, facts.map(([a, b]) => h("span", {}, `${a}: `, h("b", {}, b)))), text.map((x) => (typeof x === "string" ? h("p", {}, x) : x))), h("div", {}, pictures)));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches, group = (title, note, from, to) => [h("h2", { class: "group" }, title), h("p", {}, note), nodes.slice(from, to)];
const ring = W("crown"), loops = [["crown", `${an(ring)[0].toUpperCase()}${an(ring).slice(1)}: it goes around the centre, so it wins.`], ["aside", `Not ${an(ring)}: the centre is outside the loop.`], ["through", `Not ${an(ring)}: one side runs through the centre.`]];
return [h("h2", { class: "group" }, `The ${ring}`), h("p", {}, `${an(ring)[0].toUpperCase()}${an(ring).slice(1)} is a closed loop of your ${Hs} with the centre of the board somewhere inside. Close one and you win on the spot.`),
list("It can be any size or shape.", `${Hs[0].toUpperCase()}${Hs.slice(1)} that touch the centre or run through it can't be part of the loop.`, `A loop that doesn't go around the centre wins nothing, but its ${Hs} still count at the end.`),
h("div", { class: "pictures loops" }, loops.map(([key, text]) => pic(key, text))),
h("div", { class: "wild" }, pic("wild", `This is ${an(ring)} too. Follow the arrows: they wind all over the board and end up back where they started, with the centre inside.`)),
h("h2", { class: "group" }, "The pieces"), h("div", { class: "jump" }, parts.map(([, name, kinds], i) => h("button", { onclick: () => nodes[i].scrollIntoView({ behavior: still ? "auto" : "smooth" }) }, pieceIcon(kinds[0], 0, 26), name))),
group("The court", `Your main pieces. They differ in movement and in who they're allied with.`, 0, 3),
group("Consort and Assassin", `You have one of each. They aren't on the wheel.`, 3, 5),
group("Decrees", `Before the game, both players pick four, no more than two of the same kind. Host then chooses one of Guest's and removes it. Against a bot, Guest just picks three. Decrees block line of sight like any other piece, and they can't be captured.`, 5, 9)];
}
function courtWheel() {
const wheel = el("svg", { viewBox: "0 0 300 245", class: "court", role: "img", "aria-label": "Which pieces ally and which feud" }), at = CIRCLE.map((_, i) => [150 + 75 * Math.sin(i * Math.PI / 3), 112 - 75 * Math.cos(i * Math.PI / 3)]);
at.forEach((a, i) => { const b = at[(i + 1) % 6]; el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: "ally" }, wheel); });
for (let i = 0; i < 3; i++) el("line", { x1: at[i][0], y1: at[i][1], x2: at[i + 3][0], y2: at[i + 3][1], class: "foe" }, wheel);
CIRCLE.forEach((k, i) => { drawPiece(wheel, k, 0, ...at[i], 20); const s = Math.sign(Math.round(at[i][0] - 150)); el("text", { x: at[i][0] + s * 26, y: at[i][1] + (s ? 4 : i ? 34 : -26), "text-anchor": s ? (s > 0 ? "start" : "end") : "middle" }, wheel).textContent = theme.short[k]; });
return wheel;
}
const Pages = {
rules() {
const wheel = courtWheel();
const li = (...t) => h("li", {}, t);
$main.append(h("h1", {}, "How to play"), h("p", { class: "lead" }, `You rule, and the pieces are your nobles. To win, link them into a loop of ${W("alliances")} around the centre of the board. That loop is called a ${W("crown")}.`),
h("div", { class: "two" }, h("div", {}, h("h2", {}, "A turn"), h("ol", {}, li(`Move a piece, or ${W("summon")} a new one from your Palace to an open Hall.`), li(`Pieces move along the lines, one intersection per step. They can turn corners but can't jump over other pieces. You don't have to use all of your movement.`),
li(`Your pieces form an ${W("alliance")} when they connect with allied pieces in their line of sight: on the same line, with nothing in between. The wheel shows who is allied with whom.`), li(`Move a piece into a new ${W("alliance")} and you get a bonus: issue a Decree, or summon your ${theme.names.L} or ${theme.names.O}. If you have nothing waiting in a Hall, you can summon a Squire, Knight or Herald instead.`),
li(`Pieces across from each other on the wheel are in a ${W("feud")}. Enemies in a ${W("feud")} can capture each other. Feuding pieces can never be in line of sight of each other, even if both are yours. There has to be something between them.`)),
h("h2", {}, "Going first is a huge advantage"), h("p", {}, "Guest moves first, so Guest starts with three Decrees and Host with four."),
h("h2", {}, "The board"), h("ul", {}, li(`Red pieces can't stop in the ${second()} lands, and ${second()} pieces can't stop in the red lands.`), li("There are four Halls, and both players share them. Use any that's open. Once a piece leaves, it can't go back into a Hall. Halls also block line of sight."), li("Guest picks which piece both players start with, and moves first.")),
h("h2", {}, "If nobody closes a Crown"), h("p", {}, `The game also ends when someone summons the last of their Squires, Knights and Heralds. Whoever has more ${W("alliances")} crossing the Royal Roads, the two lines through the centre, wins.`)), h("div", {}, wheel, h("p", { class: "muted key" }, `The wheel. Thick lines: ${W("alliance")}. Thin red lines: ${W("feud")}.`))),
...pieceSections().flat(3),
h("p", { class: "muted" }, "Nobles’ Court uses the rules of Skud Pai Sho. You can find the original game at skudpaisho.com."));
return { title: "Rules" };
},
};
const Style = {
style(box) {
const demo = [[0, 8, "R3", 1], [-3, 2, "W4", 1], [3, 2, "R5", 1], [3, -3, "W3", 0], [-3, -3, "R4", 0], [-3, 5, "L", 0], [5, 4, "O", 1], [1, -5, "Mill", 0], [0, -8, "R3", 0]];
const skins = h("div", { class: "shelf", role: "group", "aria-label": "Skins", tabindex: -1 }), sets = h("div", { class: "sets" }), SETS = [["figures", "Figures"], ["houses", "Red and blue"]];
const board = h("div", {}), words = h("div", { class: "words" });
const mark = () => { for (const c of skins.querySelectorAll(".skin")) { const on = c.dataset.skin === skinNow().id; c.classList.toggle("on", on); c.setAttribute("aria-pressed", String(on)); } };
const show = () => { const svg = el("svg", { viewBox: "0 0 700 700", class: "board thumb", "aria-hidden": "true" }); fill(board, svg); new Board(svg).draw({ tiles: demo.map(([x, y, kind, owner]) => ({ x, y, kind, owner })), alliances: [], log: [] }); fill(words, h("h2", {}, skinNow().name), h("p", { class: "muted" }, skinNow().about)); mark(); };
const card = (s) => { const c = h("button", { class: "skin", "data-skin": s.id, title: s.about, onclick: () => { wearSkin(s.id); show(); drawSets(); } }, thumbnail(demo), h("b", {}, s.name)); wear(c, s); return c; };
const drawSkins = () => { const at = skins.scrollTop; fill(skins, [["Light", false], ["Dark", true]].map(([name, dark]) => [h("h3", {}, name), h("div", { class: "skins" }, SKINS.filter((s) => s.dark === dark).map(card))])); show(); skins.scrollTop = at; };
const drawSets = () => {
const was = theme;
fill(sets, SETS.map(([k, name]) => {
theme = THEMES[k];
const b = h("button", { class: "set", "aria-pressed": String(was === THEMES[k]), onclick: () => { store.set("pieces", k); theme = THEMES[k]; wearSkin(); drawSets(); drawSkins(); } }, h("span", {}, ["R3", "W4", "L"].map((p, i) => pieceIcon(p, i % 2, 30))), name);
theme = was;
return b;
}));
};
fill(box, h("p", { class: "muted" }, "Saved in this browser."), h("section", { class: "panel picker" }, h("div", { class: "chosen" }, board, words, sets, settingRows(null, drawSkins)), skins));
drawSets(); drawSkins();
const on = skins.querySelector(".on"); if (on) skins.scrollTop += on.getBoundingClientRect().top - skins.getBoundingClientRect().top - 60;
},
};
class About {
constructor() {
this.title = "About"; store.set("seen", "1");
const H1 = W("alliance"), Hs = W("alliances"), ring = W("crown"), N = theme.names, a = (w) => `${/^[aeiou]/i.test(w) ? "an" : "a"} ${w}`;
const start = () => h("button", { class: "primary", onclick: () => About.first() }, "Play your first game");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches, how = h("section", {});
const step = (key, title, text) => { const box = h("div", { class: "pictures" }); return { key, box, node: h("li", {}, h("h3", {}, title), h("p", {}, text), box) }; };
const steps = [
step("R3", "Summon your nobles", `On your turn, ${W("summon")} a piece at one of the four Halls, or move one that is already on the board.`),
step("R5", `Form ${Hs}`, `Your pieces form ${a(H1)} when they connect with allied pieces in their line of sight: on the same line, with nothing in between.`),
step("Mill", "Issue a Decree", `Every new ${H1} lets you give one more order, such as a Decree. The ${N.Mill}, for example, turns everything around it by one step.`),
step("crown", `Close the ${ring}`, `Join your ${Hs} into a loop around the centre. The moment it closes, you win.`)];
const fact = (name, ...text) => [h("dt", {}, name), h("dd", {}, text)], link = (href, text) => h("a", { href, "data-link": true }, text);
fill(how, h("h2", { class: "group" }, "How to play"), h("ol", { class: "steps" }, steps.map((s) => s.node)),
h("div", { class: "circle" }, courtWheel(), h("div", {}, h("h3", {}, "The wheel"), h("p", {}, `Pieces next to each other on the wheel are allied. Pieces across from each other are in ${a(W("feud"))}: enemies can capture each other, and two feuding pieces can never be in line of sight of each other.`),
h("p", {}, link("/rules", "Read the full rules"), ", with every piece explained."))));
$main.append(
h("section", { class: "hero" },
h("div", { class: "pitch" }, h("h1", {}, "Nobles’ Court"), h("p", { class: "lead" }, `A board game for two. You rule, and the pieces are your nobles. Order them into ${Hs}, and join those into a ${ring} around the centre before your rival does.`),
h("div", { class: "row" }, start(), h("button", { onclick: () => how.scrollIntoView({ behavior: still ? "auto" : "smooth" }) }, "How to play")),
h("p", { class: "muted" }, "Against a bot, in your browser. No account needed.")),
this.show = h("div", { class: "show" })),
h("section", { class: "words" }, h("h2", { class: "group" }, "What is Nobles’ Court?"),
h("p", {}, `A strategy game with no dice and no hidden pieces. Two rulers face each other, each with a court of the same ranks: Squires, Knights and Heralds in red and ${second()}, one ${N.L} and one ${N.O}. You can capture, but you win by building.`),
h("p", {}, "This is a test version. You play against bots, and after a game the strongest one can show you where it turned. The rules are those of Skud Pai Sho. You can find the original game at skudpaisho.com.")),
how,
h("section", {}, h("h2", { class: "group" }, "What to expect"), h("dl", { class: "facts-list" },
fact("Length", "Most games take about 25 turns, both players together. There's no clock here, so take your time."),
fact("Who goes first", "Guest. It's a huge advantage, so Guest starts with three Decrees and Host with four."),
fact("Your first games", "Learn in the Lower Court, move up to the High Court, then play the full game in the Royal Court. PageBot is the easiest bot. Once you beat it, try the next."),
fact("Getting better", "When a game is over, it opens in Review. SovereignBot goes through every move and shows what it would have played."),
fact("Your games", "They're saved in this browser only. Nothing you do here is sent anywhere."))),
h("div", { class: "row end" }, start(), h("a", { class: "button", href: "/play", "data-link": true }, "Choose a bot")));
http("examples").then((E) => { for (const { key, box } of steps) { const e = { ...E[key], ...({ R3: { view: [-7, -3, 8, 5] }, crown: { view: [-8, -4, 8, 4] } })[key] }; fill(box, About.picture(e, e.before, key === "Mill" ? "Before" : "", !!e.show), e.after ? About.picture(e, e.after, "After") : null); } }, (e) => toast(e.message, true));
fetch("static/assets/showcase.json?b3820bdc").then((r) => (r.ok ? r.json() : null)).then((G) => G && this.play(G), () => {});
}
leave() { clearTimeout(this.timer); }
receive() {}
static first() {
const bot = App.bots.find((b) => b.name === "PageBot");
if (bot && bot.play) Free.start(bot, "guest", myDecrees(), null, "lower"); else go("/play");
}
static picture(e, P, text, targets) {
const [x0, y0, x1, y1] = e.view, svg = el("svg", { viewBox: `${px(x0) - 18} ${py(y1) - 18} ${(x1 - x0 + 1) * CELL} ${(y1 - y0 + 1) * CELL}`, class: "board example", "aria-hidden": "true" });
drawGround(svg); drawPosition(svg, P);
if (targets) for (const [x, y] of e.targets) el("circle", { cx: px(x), cy: py(y), ...(P.tiles.some((t) => t.x === x && t.y === y) ? { r: CELL * 0.56, class: "capture" } : { r: CELL * 0.17, class: "target" }) }, svg);
return h("figure", {}, svg, text ? h("figcaption", {}, text) : null);
}
play(G) {
const svg = el("svg", { viewBox: "0 0 700 700", class: "board", role: "img", "aria-label": `A finished game: the winner's ${W("crown")} goes around the centre` }), board = new Board(svg, {}), end = G.frames.length - 1;
const words = h("p", { class: "said", "aria-live": "off" }), log = G.frames.map((f) => f.log[0]);
let at = end, going = false;
const draw = () => {
board.draw({ ...G.frames[at], log: log.slice(0, at + 1) });
if (at === end) for (const [x1, y1, x2, y2] of G.crown) { const l = el("line", { x1: px(x1), y1: py(y1), x2: px(x2), y2: py(y2), class: "crownline" }, board.layers.last); Motion.after(l); }
words.textContent = at === end ? `${theme.players[G.winner]} closes the ${W("crown")} and wins, on turn ${G.turns}.` : About.say(log[at], at ? G.frames[at - 1] : null, G.frames[at]);
watch.textContent = going ? "Pause" : at === end ? "Watch this game" : "Go on"; back.disabled = at === 0; next.disabled = at === end;
};
const tick = () => { this.timer = setTimeout(() => { at++; if (at === end) going = false; draw(); if (going) tick(); }, 1700); };
const stop = () => { going = false; clearTimeout(this.timer); }, to = (n) => { stop(); at = Math.max(0, Math.min(end, n)); draw(); };
const watch = h("button", { onclick: () => { if (going) { stop(); return draw(); } if (at === end) at = 0; going = true; draw(); tick(); } });
const back = h("button", { "aria-label": "One move back", onclick: () => to(at - 1) }, "‹"), next = h("button", { "aria-label": "One move on", onclick: () => to(at + 1) }, "›");
fill(this.show, svg, words, h("div", { class: "row" }, back, watch, next)); draw();
}
static say(e, before, now) {
const d = e.desc, who = theme.players[e.player], n = (k) => theme.names[k], old = new Set(before ? before.alliances.map(String) : []);
const made = now.alliances.some((x) => x[4] === e.player && !old.has(String(x))) ? ` A new ${W("alliance")}!` : "";
switch (d.type) {
case "opening": return `Both start with a ${n(d.kind)} at a Hall.`;
case "summon": return `${who} brings in a ${n(d.kind)}.${made}`;
case "march": return `${who} moves a ${n(e.piece)}${e.captured ? ` and takes a ${n(e.captured)}` : ""}.${made}`;
case "decree": return `${who} places a ${n(d.kind)} as a bonus.${made}`;
case "ferry_piece": case "ferry_decree": return `${who} uses a ${n("Ferry")} as a bonus.${made}`;
default: return `${who} skips the bonus.`;
}
}
}
const $main = document.getElementById("main");
const App = { me: null, page: null, bots: [], handicaps: [], start: null };
function h(tag, props, ...kids) {
const e = document.createElement(tag), own = props && props["data-link"];
for (const [k, v] of Object.entries(props || {})) {
if (v === null || v === undefined || v === false || k === "data-link") continue;
if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
else if (k === "class") e.className = v;
else if (k === "value") e.value = v;
else e.setAttribute(k, v === true ? "" : k === "href" && own ? `#${v}` : v);
}
for (const c of kids.flat(3)) if (c !== null && c !== undefined && c !== false) e.append(c);
return e;
}
const fill = (node, ...kids) => { node.replaceChildren(...kids.flat(3).filter((k) => k !== null && k !== undefined && k !== false)); return node; };
const stone = (owner) => h("span", { class: `stone s${owner}`, title: theme.players[owner] });
const person = (p) => h("span", { class: "person" }, p.name);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const ago = (t) => { const s = Date.now() / 1000 - t; return s < 60 ? "just now" : s < 3600 ? `${Math.floor(s / 60)} min ago` : s < 86400 ? `${Math.floor(s / 3600)} h ago` : new Date(t * 1000).toLocaleDateString([], { dateStyle: "medium" }); };
function toast(text, bad) {
const t = h("div", { class: bad ? "toast bad" : "toast" }, text);
document.getElementById("toasts").append(t);
setTimeout(() => t.remove(), 5000);
}
async function http(path) {
const r = await fetch({ "examples": "data/examples.json?c550d94b", "site": "data/site.json?abeffb33" }[path]);
if (!r.ok) throw new Error("This part of the page could not be loaded");
return r.json();
}
const RESULT = { ring: () => `by ${W("crown")}`, last: () => "on the Royal Roads", passes: () => "on the Royal Roads", limit: () => "on the Royal Roads", resign: () => "by resignation" };
const resultText = (winner, how) => (how === "abort" ? "Called off" : winner === -1 ? "Draw" : `${theme.players[winner]} won ${RESULT[how]()}`);
const GIVEN_UP = ["Ferry", "Mill", "Blight", "Wall"], handicapStep = () => [0, 4, 3];
const most = (side) => (side === "host" ? 4 : 3);
const myDecrees = (side = "guest") => {
try { const a = JSON.parse(store.get(`decrees-${side}`)); if (Array.isArray(a) && a.length <= most(side) && a.every((x) => DECREES.includes(x)) && DECREES.every((k) => a.filter((x) => x === k).length <= 2)) return a; } catch (e) {  }
return DECREES.slice(0, most(side));
};
function decreePicker(value, onchange, most = 0, all = 4) {
const count = Object.fromEntries(DECREES.map((k) => [k, value.filter((v) => v === k).length])), box = h("div", { class: "decrees" });
const draw = () => {
const total = Object.values(count).reduce((a, b) => a + b, 0);
fill(box, DECREES.map((k) => h("div", { class: "acc", title: theme.effects[k] }, pieceIcon(k, 0, 36), h("span", {}, theme.names[k]),
h("button", { type: "button", "aria-label": `Fewer ${theme.names[k]}`, disabled: !count[k], onclick: () => { count[k]--; draw(); } }, "−"), h("b", {}, count[k]),
h("button", { type: "button", "aria-label": `More ${theme.names[k]}`, disabled: count[k] >= 2 || total >= (most || all), onclick: () => { count[k]++; draw(); } }, "+"))),
total < all && !most ? h("small", { class: "error" }, `Choose ${all - total} more`) : null);
onchange(most || total === all ? DECREES.flatMap((k) => Array(count[k]).fill(k)) : null);
};
draw();
return box;
}
const EFFORT = {
visits: [800, 1, 30000, "Playouts", "How many positions the bot looks at before a move, 30000 at most. More makes it stronger and slower."],
seconds: [12, 1, 600, "Seconds a move", "The bot moves after this time, even if it hasn't done all its playouts. 600 at most."],
};
const within = (what, v, now) => { const [, least, most] = EFFORT[what], n = Math.round(Number(v)); return v === "" || !Number.isFinite(n) ? now : Math.max(least, Math.min(most, n)); };
const effort = (key, usual = {}) => Object.fromEntries(Object.keys(EFFORT).map((k) => [k, within(k, store.get(`${key}-${k}`) ?? "", usual[k] || EFFORT[k][0])]));
function effortBox(id, what, now, set) {
const box = h("input", { id, type: "number", class: "effort", min: EFFORT[what][1], max: EFFORT[what][2], step: 1, inputmode: "numeric", onchange: () => { now = within(what, box.value, now); box.value = now; set(now); } });
box.value = now;
return box;
}
const why = (note) => h("button", { type: "button", class: "why", "aria-label": note, "data-note": note }, "?");
const botList = (now, choose) => App.bots.map((b, i) => h("button", { class: "bot", "aria-pressed": String(b === now), onclick: () => choose(b) }, h("span", { class: "level" }, i + 1), h("b", {}, b.name), h("small", { class: "muted" }, b.about), h("span", { class: "updated" }, b.tag[0], h("span", {}, b.tag[1]))));
const openGames = () => { const open = Free.open().filter((g) => g.actions.length); return open.length ? h("div", { class: "left" }, open.slice(0, 5).map((g) => h("a", { class: "button", href: `/free/${g.id}`, "data-link": true }, `Go on against ${g.bot.name}, ${ago(g.created)}`))) : ""; };
const effortRows = (key, usual) => [h("div", { class: "efforts" }, Object.keys(EFFORT).map((k) => h("div", { class: "label" }, h("span", { class: "with-why" }, h("label", { for: `f-${k}` }, EFFORT[k][3]), why(EFFORT[k][4])), effortBox(`f-${k}`, k, effort(key, usual)[k], (n) => store.set(`${key}-${k}`, n))))),
Card.place(h("div", { class: "cardline" }), () => [Card.box("f-card"), h("label", { for: "f-card" }, "Use graphics card"), why(CARD_NOTE), h("small", { class: "muted", role: "status" }, Card.state)])];
const deviceNote = () => h("small", { class: "muted" }, "The bot runs on your device, so your device limits how fast and how strong it plays.");
const Card = {
ok: false, bad: false, asking: false, state: "", places: [],
async check(waits = [500, 2000, 6000]) {
if (!navigator.gpu || Card.ok || Card.bad || Card.asking) return;
Card.asking = true;
for (const wait of [...waits, null]) {
try { const a = await navigator.gpu.requestAdapter({ powerPreference: "high-performance" }); Card.ok = !!a && !(a.info && a.info.isFallbackAdapter); } catch (e) { Card.ok = false; }
if (Card.ok || wait === null) break;
await new Promise((f) => setTimeout(f, wait));
}
Card.asking = false;
if (Card.ok) { Card.show(); if (Card.on()) Card.test(); }
},
on: () => Card.ok && store.get("card") === "on",
place(node, make) { if (!Card.ok) Card.check(); Card.places = Card.places.filter((p) => p.node.isConnected).concat({ node, make }); fill(node, Card.ok ? make() : null); node.hidden = !Card.ok; return node; },
show() { for (const { node, make } of Card.places) { fill(node, Card.ok ? make() : null); node.hidden = !Card.ok; } },
box: (id) => { const b = h("input", { id, type: "checkbox", onchange: () => { store.set("card", b.checked ? "on" : "off"); Card.state = ""; if (b.checked) Card.test(); else Card.show(); } }); b.checked = Card.on(); return b; },
async test() {
if (Card.state) return;
Card.state = "Checking…"; Card.show();
let r = null;
try { r = await Brain.ask({ net: App.bots[App.bots.length - 1].play.net, visits: 100, seconds: 20, decrees: [[...DECREES], [...DECREES]], actions: [] }); } catch (e) {  }
if (!Card.ok || !Card.on()) return;
Card.state = r && r.card ? "Ready" : ""; Card.show();
},
failed() { if (!Card.ok) return; Card.ok = false; Card.bad = true; Card.state = ""; store.set("card", "off"); Card.show(); toast("The graphics card didn't work, so the bot uses the processor."); },
};
const CARD_NOTE = "Usually much faster, so the bot gets through more playouts in the same time. Turn it off if anything goes wrong.";
FreeGame.prototype.counted = function (done, most) {
if (this.left || this.g.ended) return;
this.count = { n: this.g.actions.length, text: `${done.toLocaleString("en")} of ${most.toLocaleString("en")} playouts` };
const line = this.status.querySelector("p");
if (line && this.view === null) line.textContent = this.count.text;
};
const COURTS = [["lower", "Lower Court", "Squires, Knights and Heralds"], ["high", "High Court", "Adds the Decrees"], ["royal", "Royal Court", "Adds the Consort and Assassin"]];
const OWN = {
rules: /^Nobles/, wrong: "This file isn't a Nobles’ Court game.", example: "(;FF[4]CA[UTF-8]GM[99]RU[Nobles]VE[1]…",
sets: ["HD", "GD"], exact: false, badSet: "The Decrees in the file are more than four, or more than two are the same.", ends: { Crown: "ring", Roads: "last", R: "resign", T: "time" },
picker: (value, set) => decreePicker(value, set, 4), key: (bot) => `bot-${bot.name}`, settings: () => null,
again(g) {
const { bot, seat, court } = g.again, at = COURTS.findIndex(([id]) => id === court), up = g.result.winner === seat && at >= 0 ? COURTS[at + 1] : null, side = seat ? "guest" : "host", other = seat ? "host" : "guest";
return up ? h("button", { class: "primary", onclick: () => { store.set("court", up[0]); Free.start(bot, side, myDecrees(side), null, up[0]); } }, `Next: ${up[1]}`)
: h("button", { class: "primary", onclick: () => Free.start(bot, other, myDecrees(other), null, court || "royal") }, "Rematch");
},
};
function sgfHelp() {
const c = (t) => h("code", {}, t), table = (head, rows) => h("div", { class: "scroll" }, h("table", { class: "list sgf" }, h("tr", {}, head.map((t) => h("th", {}, t))), rows.map((r) => h("tr", {}, r.map((x) => h("td", {}, x))))));
const N = theme.names, code = (k) => h("span", { class: "tilecode" }, pieceIcon(k, 0, 26), c(Sgf.CODES[k]), N[k]);
return [h("h2", { class: "group", id: "sgf" }, "SGF"),
h("p", {}, "SGF stands for Smart Game Format. It keeps game files small: only the moves are written down, so a whole game is a few hundred characters of plain text. You get the file with Download SGF on the review board."),
h("pre", { class: "sgf" }, "(;FF[4]CA[UTF-8]GM[99]RU[Nobles]VE[1]GD[WMB]HD[WMBF]PG[You]PH[SovereignBot]RE[G+Crown]\n;G[WK]\n;G[I1-H3]\n;H[WH@I1]\n;G[WH@A9]\n…\n;H[I17-J16+W@E5]\n…\n;G[J3-J6#])"),
h("h3", {}, "Intersections"), h("p", {}, "A letter from A to Q and a number from 1 to 17, as along the edges of the board. Guest's first piece starts at ", c("I1"), ", Host's at ", c("I17"), ". The centre is ", c("I9"), "."),
h("h3", {}, "Pieces"), h("div", { class: "codes" }, KINDS.map(code)),
h("h3", {}, "Turns"), h("p", {}, "Every turn starts with a semicolon and the player: ", c("G"), " for Guest, ", c("H"), " for Host."),
table(["Written", "Meaning"], [
[c(";G[WK]"), `The first turn: the piece both players start with, here a ${theme.names.W4}.`],
[c("WH@A9"), `Summon a ${theme.names.W5} at the Hall at A9.`],
[c("I1-H3"), "Move the piece at I1 to H3."],
[c("I17xH16"), "Move it there and capture what stands on H16."],
[c("+"), "The bonus, in the same turn. A bonus that wasn't used is left out."],
[c("+C@A9"), "As the bonus, summon the Consort at A9."],
[c("+W@E5"), "As the bonus, place a Wall at E5. Mill and Blight are written the same way."],
[c("+F@E5-F6"), "The Ferry goes to E5 and carries the piece there to F6."],
[c("+F@E5"), "The Ferry removes the Decree at E5."],
[c("#"), "This turn closed the Crown."]]),
h("h3", {}, "The first line"), table(["Written", "Meaning"], [
[[c("FF"), " ", c("CA"), " ", c("GM")], "The version of SGF, the character set, and 99 for a game without a number of its own in SGF."],
[[c("RU"), " ", c("VE")], "The rules, and the version of this format."], [[c("GD"), " ", c("HD")], "The Decrees of Guest and Host: W, M, B and F."],
[c("CT"), "The Court, Lower or High. The Royal Court is left out."],
[[c("PG"), " ", c("PH")], "The players, Guest and Host."], [c("DT"), "The date."],
[c("RE"), h("span", {}, "The result: winner and how, such as ", c("G+Crown"), ", ", c("H+Roads"), " or ", c("G+R"), " for a resignation. ", c("0"), " is a draw, ", c("?"), " an unfinished game.")]])];
}
function playPage() {
let court = store.get("court") || "";
if (!COURTS.some(([id]) => id === court)) court = freeRows() ? "royal" : "lower";
let bot = App.bots.find((b) => b.name === store.get("bot")) || App.bots[0], decrees;
const half = () => (side.value === "host" ? "host" : "guest");
const extra = () => (decrees.length === 3 ? GIVEN_UP.find((k) => !decrees.includes(k)) : null);
const start = h("button", { class: "primary", onclick: () => { store.set("bot", bot.name); store.set("side", side.value); store.set("court", court); if (court !== "lower") store.set(`decrees-${half()}`, JSON.stringify(decrees));
const seat = side.value === "random" ? ["host", "guest"][Math.floor(Math.random() * 2)] : side.value;
Free.start({ ...bot, play: { ...bot.play, ...effort(OWN.key(bot), bot.play) } }, seat, seat !== half() ? [...decrees, ...(extra() ? [extra()] : [])] : decrees, null, court); } });
const side = h("select", { id: "f-side" }, [["guest", `${theme.players[1]}, who moves first`], ["host", theme.players[0]], ["random", "Random"]].map(([v, t]) => h("option", { value: v }, t)));
side.value = store.get("side") || "guest";
const decreeBox = h("div", { class: "label" }), note = h("small", { class: "muted" }), efforts = h("div", { class: "label" });
const tell = () => { note.textContent = side.value === "random" && extra() ? `As Host you also get a ${theme.names[extra()]}.` : ""; };
const pick = () => { decrees = myDecrees(half()); fill(decreeBox, `Your Decrees, up to ${most(half())}`, decreePicker(decrees, (a) => { decrees = a; tell(); }, most(half())), note); };
side.onchange = pick; pick();
const courts = h("div", { class: "courts", role: "group", "aria-label": "Pieces in the game" });
const drawCourts = () => { fill(courts, COURTS.map(([id, name, what]) => h("button", { class: "size-pick", "aria-pressed": String(court === id), onclick: () => { court = id; drawCourts(); } }, h("b", {}, name), h("small", { class: "muted" }, what)))); decreeBox.hidden = court === "lower"; };
drawCourts();
const list = h("div", { class: "bots", role: "group", "aria-label": "Bots" });
const draw = () => {
fill(list, botList(bot, (b) => { bot = b; draw(); })); fill(efforts, effortRows(OWN.key(bot), bot.play));
fill(start, `Play ${bot.name}`); Brain.warm(bot.play.net);
};
$main.append(h("h1", {}, "Play against a bot"), openGames(), courts,
h("div", { class: "choose" }, list, h("section", { class: "panel setup" }, h("label", { for: "f-side" }, "You play", side), decreeBox, efforts, start, deviceNote())));
draw();
return { title: "Play" };
}
const Tree = {
grow(t, actions) { let n = t; for (const a of actions) { let c = n.k.find((x) => x.a === a); if (!c) n.k.push(c = { a, k: [] }); n = c; } return n; },
first(n) { const out = []; while (n.k.length) { n = n.k[0]; out.push(n.a); } return out; },
same: (a, b) => a.length === b.length && a.every((x, i) => x === b[i]),
ok: (n, deep = 0) => !!n && Array.isArray(n.k) && deep < 2000 && n.k.every((c) => Number.isInteger(c.a) && Tree.ok(c, deep + 1)),
lines(n, before = [], out = []) { if (!n.k.length) out.push(before); for (const c of n.k) Tree.lines(c, [...before, c.a], out); return out; },
of(g) {
if (!Tree.ok(g.tree)) { g.tree = { k: [] }; Tree.grow(g.tree, g.main ? g.main.actions : g.actions); if (g.main) Tree.grow(g.tree, g.actions); }
delete g.main;
return g;
},
};
const Lab = {
KEY: "emblem-review",
save(g) { Lab.now = g; try { localStorage.setItem(Lab.KEY, JSON.stringify(g)); } catch (e) {  } },
load() { if (Lab.now) return Lab.now; try { const g = JSON.parse(localStorage.getItem(Lab.KEY)); return g && Array.isArray(g.actions) && Array.isArray(g.decrees) ? Tree.of(g) : null; } catch (e) { return null; } },
open(g) { Lab.save(Tree.of({ created: Date.now() / 1000, names: ["Host", "Guest"], decrees: [[...DECREES], [...DECREES]], actions: [], at: g.actions && g.actions.length ? 1 : 0, result: null, ...g })); go("/review/board"); },
};
const outcome = (t) => { const m = /^([GH])\+(\w+)$/.exec(t || ""); return m && OWN.ends[m[2]] ? { winner: m[1] === "G" ? 1 : 0, how: OWN.ends[m[2]] } : t === "0" ? { winner: -1, how: "last" } : null; };
Sgf.read = (text, rules) => {
if (text.length > 200000) throw new Error("The file is too big.");
const top = { p: [], k: [] }, forks = [], tags = {};
let at = top;
for (let i = 0; i < text.length;) {
const c = text[i];
if (c === "(") forks.push(at);
if (c === ")" && forks.length) { at = forks.pop(); if (!forks.length) break; }
if (c === ";") { const n = { p: [], k: [] }; at.k.push(n); at = n; }
const m = /^([A-Z]{1,3})\s*\[/.exec(text.slice(i, i + 12));
if (!m) { i++; continue; }
if (at === top) throw new Error("This isn't an SGF file.");
i += m[0].length;
let v = "";
while (i < text.length && text[i] !== "]") { if (text[i] === "\\") i++; v += text[i++] || ""; }
i++;
at.p.push([m[1], v.trim()]);
while (/\s/.test(text[i] || "")) i++;
while (text[i] === "[") { i++; while (i < text.length && text[i] !== "]") i += text[i] === "\\" ? 2 : 1; i++; }
}
const nodes = top.k.length ? [top.k[0]] : [];
if (!nodes.length) throw new Error("This isn't an SGF file.");
for (const [k, v] of nodes[0].p) tags[k] = v;
if (!OWN.rules.test(tags.RU || "")) throw new Error(OWN.wrong);
const kinds = Object.fromEntries(DECREES.map((k) => [Sgf.CODES[k], k])), set = (t) => {
if (t === undefined && !OWN.exact) return [...DECREES];
const l = [...(t || "")].map((c) => kinds[c]);
if (l.length > 4 || (OWN.exact && l.length !== 4) || l.some((k) => !k || l.filter((q) => q === k).length > 2)) throw new Error(OWN.badSet);
return l;
};
const decrees = [set(tags[OWN.sets[0]]), set(tags[OWN.sets[1]]), ...(/^(Lower|High)$/.test(tags.CT || "") ? ["plain"] : [])];
const code = (b, a) => Sgf.move(entryOf(b, a)).replace("x", "-");
const line = (turns, side) => {
const actions = [], play = (a) => { rules.x.ai_play(a); actions.push(a); }, where = side ? "In a side line, turn" : "Turn";
rules.set(decrees, []);
let turn = 0;
for (const n of turns) for (const [k, v] of n.p) {
if (k !== "G" && k !== "H") continue;
turn++;
const b = rules.board(); if (b.phase === "bonus") play(rules.moves().find((m) => m.type === "skip").id);
if (rules.board().toMove !== (k === "G" ? 1 : 0)) throw new Error(`${where} ${turn}, ${v}: it's the other player's turn.`);
for (const part of v.replace(/#$/, "").split("+").filter(Boolean)) {
const b = rules.board(), a = rules.legal().find((x) => code(b, x) === part.replace("x", "-") && describeAction(x).type !== "skip");
if (a === undefined) throw new Error(`${where} ${turn}, ${v}: ${part} isn't a legal move there.`);
play(a);
}
}
return actions;
};
const ends = [], walk = (n, before) => { const l = [...before, n]; if (!n.k.length) ends.push(l); for (const c of n.k) walk(c, l); };
walk(nodes[0], []);
if (ends.length > 200) throw new Error("The file has too many side lines.");
const tree = { k: [] }, lines = ends.map((l, i) => line(l, i > 0));
for (const l of lines) Tree.grow(tree, l);
return { names: [tags.PH || "Host", tags.PG || "Guest"].map((s) => s.slice(0, 40)), decrees, actions: Tree.first(tree), tree, result: outcome(tags.RE) };
};
Sgf.tree = (G, g, rules, result) => {
const top = { k: [] };
for (const actions of Tree.lines(g.tree)) {
rules.set(g.decrees, []);
const log = [];
for (const a of actions) { log.push(entryOf(rules.board(), a)); rules.x.ai_play(a); }
const end = rules.board(), turns = [];
log.forEach((e, i) => {
const was = log[i - 1], bonus = was && was.player === e.player && was.desc.type !== "opening";
if (!bonus) turns.push(["HG"[e.player], Sgf.move(e)]);
else if (e.desc.type !== "skip" || i === log.length - 1) turns[turns.length - 1][1] += `+${Sgf.move(e)}`;
});
if (end.phase === "over" && end.endReason === "Crown" && turns.length) turns[turns.length - 1][1] += "#";
let n = top;
for (const [side, t] of turns) { const text = `${side}[${t}]`; let c = n.k.find((x) => x.t === text); if (!c) n.k.push(c = { t: text, k: [] }); n = c; }
}
const print = (n) => (n.k.length === 1 ? `\n;${n.k[0].t}${print(n.k[0])}` : n.k.map((c) => `\n(;${c.t}${print(c)})`).join(""));
return Sgf.game({ ...G, log: [], ...result }).replace(/\)\n$/, "") + print(top) + ")\n";
};
function reviewPage(arg) {
if (arg === "board" && Lab.load()) { store.set("reviewing", "on"); return new Study(); }
store.set("reviewing", "off");
const err = h("p", { class: "error", role: "alert" }), text = h("textarea", { id: "f-sgf", rows: 6, spellcheck: "false", placeholder: OWN.example });
const read = async (s) => { err.textContent = ""; try { Lab.open(Sgf.read(s, await Engine.open("static/ai/"))); } catch (e) { err.textContent = e.message; } };
const file = h("input", { type: "file", id: "f-file", accept: ".sgf,.txt", onchange: async () => { const f = file.files[0]; file.value = ""; if (f) read(f.size > 200000 ? "x".repeat(200001) : await f.text()); } });
const sides = [[...DECREES], [...DECREES]], start = h("button", { class: "primary", onclick: () => Lab.open({ decrees: sides.map((l) => [...l]) }) }, "Open the board");
const side = (o) => h("div", { class: "label" }, `${theme.players[o]}'s Decrees`, OWN.picker(sides[o], (a) => { sides[o] = a; start.disabled = sides.some((l) => !l); }));
const games = freeRows(), last = Lab.load();
const drop = h("section", { class: "panel setup flat", ondragover: (e) => e.preventDefault(), ondrop: async (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f && f.size <= 200000) read(await f.text()); } },
h("h2", {}, "Open a game"), h("label", { for: "f-file" }, "An SGF file", file), h("label", { for: "f-sgf" }, "Or paste it here", text), h("button", { class: "primary", onclick: () => read(text.value) }, "Open"), err);
$main.append(h("h1", {}, "Review"), ...(games ? [h("h2", { class: "group" }, "Your games"), h("div", { class: "scroll" }, games)] : []),
last && !last.from ? h("div", { class: "left" }, h("a", { class: "button", href: "/review/board", "data-link": true }, `Go on with ${last.names[1]} against ${last.names[0]}`)) : "",
h("div", { class: "openers" }, drop, h("section", { class: "panel setup flat" }, h("h2", {}, "Empty board"), side(1), side(0), start)));
$main.append(...sgfHelp());
return { title: "Review" };
}
Lab.of = (g, at) => Tree.of({ names: Free.players(g).map((p) => p.name), decrees: [...g.decrees], actions: [...g.actions], ...(Tree.ok(g.lines) && Tree.same(Tree.first(g.lines), g.actions) ? { tree: g.lines } : {}), at, created: g.created, notes: g.notes, from: g.id, again: { bot: g.bot, seat: g.seat, court: g.court }, result: { winner: g.winner, how: g.how } });
class Study extends Game {
constructor() {
super("review");
this.g = Lab.load(); this.open = true; this.left = false; this.title = "Review"; this.tab = "review"; this.turn = 0; this.seen = new Map();
this.net = Study.nets().some((b) => b.play.net === store.get("lab")) ? store.get("lab") : Study.nets()[0].play.net; this.job = null; this.most = effort("lab", { visits: 800, seconds: 30 });
this.R = { evals: [], grades: [], running: false };
if (Lab.kept && Lab.kept.g === this.g && Lab.kept.net === this.net) { this.seen = Lab.kept.seen; this.job = Lab.kept.job; }
Engine.open("static/ai/").then((e) => { if (this.left) return; this.rules = e; try { this.lay(Math.min(this.g.at || 0, this.g.actions.length)); } catch (x) { Lab.now = null; localStorage.removeItem(Lab.KEY); toast("That game could not be opened.", true); go("/review"); } },
(e) => fill($main, h("p", { class: "empty" }, `The board could not be loaded: ${e.message}.`)));
}
receive() {}
leave() { Lab.kept = { g: this.g, net: this.net, seen: this.seen, job: this.job }; this.left = true; this.turn++; Brain.hush(); super.leave(); }
at() { return this.view === null ? this.g.actions.length : this.view; }
lay(n) {
const { g, rules } = this;
this.letGo(); this.sel = null; this.sure = false; this.turn++; Brain.hush();
this.game = null;
if (this.side()) {
rules.set(g.decrees, []);
const actions = Tree.first(g.tree), pos = [rules.board()], all = [];
for (const a of actions) { all.push(entryOf(pos[pos.length - 1], a)); if (!rules.x.ai_play(a)) throw new Error("not legal"); pos.push(rules.board()); }
this.game = { actions, pos, log: all };
}
rules.set(g.decrees, []);
this.positions = [rules.board()]; const log = [];
let legal = n === 0 ? rules.moves() : [];
g.actions.forEach((a, i) => { log.push(entryOf(this.positions[i], a)); if (!rules.x.ai_play(a)) throw new Error("not legal"); this.positions.push(rules.board()); if (i + 1 === n) legal = rules.moves(); });
this.view = n === g.actions.length ? null : n;
if (this.job && (this.job.line !== this.key(g.actions.length) || (!this.job.all && this.job.at !== n))) this.job = null;
const now = this.positions[n];
if (now.phase === "over") legal = [];
g.at = n; Lab.save(g);
this.G = { ...now, id: "review", log, legal, time: { kind: "none" }, clock: null, ended: null, how: null, result: null, hints: store.get("help") !== "off", decrees: g.decrees, handicap: null, seat: null, face: g.again ? g.again.seat : null, version: this.turn, created: g.created, court: g.decrees[2] ? (g.decrees[0].length + g.decrees[1].length ? "high" : "lower") : "royal", players: g.names.map((name) => ({ name, anon: true, online: true })), local: true, watching: 0, contest: null };
this.mark(); this.draw(); this.think();
}
step(i) { this.lay(Math.max(0, Math.min(this.g.actions.length, i))); }
pos() { return { ...this.positions[this.at()], log: this.G.log.slice(0, this.at()), legal: this.G.legal }; }
myMove() { return this.G.legal.length > 0; }
hasReview() { return true; }
key(n) { return this.g.actions.slice(0, n).join(); }
mark() { this.seed(); this.R.evals = this.positions.map((_, i) => this.seen.get(this.key(i)) || null); this.R.grades = this.grades(this.R.evals);
const G = this.game; this.gameGrades = G ? FreeGame.prototype.grades.call({ g: G, positions: G.pos }, G.pos.map((_, i) => this.seen.get(G.actions.slice(0, i).join()) || null)) : null;
}
fork() { const game = Tree.first(this.g.tree), l = this.g.actions; let i = 0; while (i < l.length && l[i] === game[i]) i++; return i; }
side() { return this.fork() < this.g.actions.length; }
play(a) {
const { g } = this, n = this.at(), here = [...g.actions.slice(0, n), a.id];
if (g.actions[n] === a.id) return this.lay(n + 1);
g.actions = [...here, ...Tree.first(Tree.grow(g.tree, here))];
this.kept(); this.lay(n + 1);
}
jump(before, a) { const { g } = this, here = [...before, a]; g.actions = [...here, ...Tree.first(Tree.grow(g.tree, here))]; this.lay(here.length); }
toGame(n) { this.g.actions = Tree.first(this.g.tree); this.lay(n); }
back() { const { g } = this, n = this.fork(); g.actions = Tree.first(g.tree); this.lay(n); }
drop() {
const { g } = this, n = this.fork();
if (!this.sure) { this.sure = true; return this.draw(); }
const from = Tree.grow(g.tree, g.actions.slice(0, n));
from.k = from.k.filter((c) => c.a !== g.actions[n]);
g.actions = Tree.first(g.tree);
this.kept(); this.lay(n);
}
kept() { if (this.g.from) Free.note(this.g); }
drawMoves(box) {
const { g } = this, f = this.fork(), side = this.side(), at = this.at(), G = this.game || { actions: g.actions, pos: this.positions, log: this.G.log }, grades = this.gameGrades || this.R.grades, rows = [];
let on = null;
const row = (e, k, cls, here, go, x) => {
const li = h("li", { class: cls + (here ? " on" : ""), onclick: go }, h("span", { class: "no" }, k + 1), stone(e.player), h("span", {}, describeMove(e)), x && !["good", "forced"].includes(x.name) ? h("em", { class: `g-${x.name}` }, GRADES[x.name]) : null);
if (here) on = li;
rows.push(li);
};
const or = (pos, before, c) => { const e = entryOf(pos, c.a), more = Tree.first(c).length; rows.push(h("li", { class: "fork", title: "Go there", onclick: () => this.jump(before, c.a) }, h("span", { class: "no" }, before.length + 1), stone(e.player), h("span", {}, "Or: ", describeMove(e), h("small", {}, more ? ` and ${more} more` : "")))); };
let node = g.tree;
G.actions.forEach((a, k) => {
row(G.log[k], k, "", at === k + 1 && (!side || k < f), () => (side && k >= f ? this.toGame(k + 1) : this.step(k + 1)), grades[k + 1]);
if (side && k === f) {
let n = node;
for (let j = f; j < g.actions.length; j++) {
row(this.G.log[j], j, "side", at === j + 1, () => this.step(j + 1), this.R.grades[j + 1]);
if (j > f) for (const c of n.k) if (c.a !== g.actions[j]) or(this.positions[j], g.actions.slice(0, j), c);
n = n.k.find((c) => c.a === g.actions[j]);
}
}
for (const c of node.k) if (c.a !== a && !(side && k === f && c.a === g.actions[f])) or(G.pos[k], G.actions.slice(0, k), c);
node = node.k[0];
});
fill(box, rows);
const view = this.body;
view.scrollTop = on ? on.offsetTop - view.offsetTop - view.clientHeight / 2 : 0;
}
say() {}
async think() {
const turn = this.turn, n = this.at(), stop = () => this.left || turn !== this.turn, most = this.most.visits, quick = Math.min(200, most), all = this.g.actions.map((_, i) => i).concat(this.g.actions.length).reverse(), job = this.job;
try {
for (const visits of new Set([Math.min(100, most), quick])) if (!await this.look(n, visits, stop)) return;
if (job) {
for (const i of job.all ? [n, ...all.filter((i) => i !== n)] : [n]) {
for (const visits of job.all ? [most] : [400, 1600, 5000].filter((v) => v < most).concat(most)) if (!await this.look(i, visits, stop)) return;
job.done = all.filter((i) => { const e = this.seen.get(this.key(i)); return e && (!e.sims || e.sims >= most || e.short >= this.most.seconds); }).length; gently(this);
}
this.job = null; this.draw();
}
for (const i of all) if (!await this.look(i, quick, stop)) return;
} catch (e) { if (!stop()) { this.job = null; this.draw(); toast(`Nobles could not look at this: ${e.message}.`, true); } }
}
examine(all) {
this.job = this.job && this.job.all === all ? null : { all, done: 0, total: all ? this.g.actions.length + 1 : 1, line: this.key(this.g.actions.length), at: this.at() };
this.turn++; Brain.hush(); this.draw(); this.think();
}
async look(n, visits, stop) {
const seconds = this.most.seconds, key = this.key(n), was = this.seen.get(key);
if (was && (!was.sims || was.sims >= visits || (was.short && was.short >= this.most.seconds))) return !stop();
const e = await this.judge(this.g.actions.slice(0, n), visits, this.net, stop, seconds);
if (stop() || !e) return false;
if (e.sims && e.sims < visits) e.short = seconds;
if (!was || e.sims >= was.sims) this.seen.set(key, e); else was.short = e.short;
if (n <= this.fork()) { Notes.keep(this.g, this.net, n, Notes.pack(this.seen.get(key))); Lab.save(this.g); if (this.g.from) Free.note(this.g); }
this.mark(); gently(this);
return true;
}
seed() {
const { g } = this, known = (g.notes || {})[this.net] || {}, line = this.fork();
const G = this.game;
for (const [i, note] of Object.entries(known)) {
if (i <= line) { if (!this.seen.has(this.key(i))) this.seen.set(this.key(i), Notes.open(note, this.positions[i])); continue; }
const key = G && G.pos[i] ? G.actions.slice(0, i).join() : null;
if (key && !this.seen.has(key)) this.seen.set(key, Notes.open(note, G.pos[i]));
}
}
get looking() { const { g } = this, n = this.at(); return n < g.actions.length || (n > 0 && !this.side() && !!(g.result && g.result.how)); }
analysis(row) {
const again = () => { this.turn++; Brain.hush(); this.mark(); this.draw(); this.think(); };
const who = h("select", { id: "f-lab", onchange: () => { this.net = who.value; store.set("lab", who.value); this.seen.clear(); again(); } }, Study.nets().map((b) => h("option", { value: b.play.net }, b.name)));
who.value = this.net;
return [row("f-lab", "Analysis", who), ...Object.keys(EFFORT).map((k) => row(`f-lab-${k}`, k === "seconds" ? "Seconds a position" : EFFORT[k][3], effortBox(`f-lab-${k}`, k, this.most[k], (n) => { this.most = { ...this.most, [k]: n }; store.set(`lab-${k}`, n); again(); })))];
}
drawStatus() {
const { g, G } = this, P = this.pos(), n = this.at(), r = g.result, over = P.phase === "over", m = (P.endReason || "").match(/(\d+)-(\d+)$/);
const side = this.side(), ended = n === g.actions.length && !side && r && r.how, head = ended ? [r.winner === -1 ? "" : stone(r.winner), resultText(r.winner, r.how)] : over ? (P.winner === -1 ? "Draw" : [stone(P.winner), `${theme.players[P.winner]} wins${m ? "" : ` by ${W("crown")}`}`]) : [stone(P.toMove), `${theme.players[P.toMove]} to move`];
const sub = over ? (m ? `Alliances across the Royal Roads: ${m[1]} to ${m[2]}.` : "") : P.phase === "opening" && !g.actions.length ? `Choose the ${RANKED()} both start with.` : `Move ${n} of ${g.actions.length}${P.phase === "bonus" ? ", bonus" : ""}${side && n > this.fork() ? ", side line" : ""}.`;
fill(this.status, h("h1", {}, head), h("p", { class: "muted" }, sub || "\u00a0", side ? [" ", h("a", { href: "#/review/board", onclick: (e) => { e.preventDefault(); this.back(); } }, "Back to the game"), " · ", h("a", { href: "#/review/board", onclick: (e) => { e.preventDefault(); this.drop(); } }, this.sure ? "Press again to remove it" : "Remove this side line")] : null));
const opening = P.phase === "opening" && G.legal.length > 0 && !this.looking, skip = !this.looking && G.legal.find((a) => a.type === "skip");
this.pick.hidden = !opening;
fill(this.pick, opening ? G.legal.map((a) => h("button", { onclick: () => this.play(a) }, pieceIcon(a.kind, 1, 32), theme.names[a.kind])) : null);
fill(this.acts, skip ? h("button", { class: "primary", onclick: () => this.play(skip) }, "End turn") : null, g.again ? OWN.again(g) : null, g.actions.length ? [analysisButtons(this), h("button", { onclick: () => this.file() }, "Download SGF")] : null);
}
file() {
const { g, rules } = this, r = g.result, game = Tree.first(g.tree);
rules.set(g.decrees, []); for (const a of game) rules.x.ai_play(a);
const e = rules.board(), result = e.phase === "over" ? { ended: 1, result: e.winner, how: e.endReason === "Crown" ? "ring" : "last" } : r && r.how ? { ended: 1, result: r.winner, how: r.how } : {};
const text = Sgf.tree(this.G, g, rules, result);
rules.set(g.decrees, []); for (const a of g.actions.slice(0, this.at())) rules.x.ai_play(a);
Sgf.save(`${g.names[1]}-${g.names[0]}`, text);
}
}
Study.nets = () => App.bots.slice().reverse().filter((b, i, l) => l.findIndex((x) => x.play.net === b.play.net) === i);
Study.prototype.judge = FreeGame.prototype.judge;
Study.prototype.grades = FreeGame.prototype.grades;
const Notes = {
round: (x) => Math.round(x * 1e4) / 1e4,
pack: (e) => [Notes.round(e.host), e.sims, e.forced ? 1 : 0, e.short || 0, (e.ideas || []).map((d) => [d.action, Notes.round(d.host), Notes.round(d.share)])],
open: ([host, sims, forced, short, ideas], board) => ({ host, sims, forced: !!forced, ...(short ? { short } : {}), ...(ideas.length ? { ideas: ideas.map(([action, chance, share]) => ({ ...entryOf(board, action), action, host: chance, share })) } : {}) }),
search(r, toMove) {
const host = (v) => ((toMove ? -v : v) + 1) / 2, total = r.moves.reduce((s, m) => s + m.visits, 0);
return Notes.pack({ host: host(r.moves[0].value), sims: r.visits, ideas: r.moves.slice(0, 5).filter((m, i) => !i || m.visits >= 0.01 * total).map((m) => ({ action: m.action, host: host(m.value), share: m.visits / total })) });
},
keep(g, net, n, note) { const all = (g.notes = g.notes || {}), mine = (all[net] = all[net] || {}); if (!mine[n] || !note[1] || note[1] >= mine[n][1]) mine[n] = note; },
};
function gently(page) {
const on = document.activeElement;
if (!on || !on.matches("input, select") || !$main.contains(on)) page.draw(); else if (page.tab === "review") page.drawReview();
}
Free.note = (g) => { try { localStorage.setItem("emblem-free", JSON.stringify(Free.all().map((x) => (x.id === g.from ? { ...x, notes: g.notes, lines: g.tree } : x)))); } catch (e) {  } };
FreeGame.prototype.hasReview = () => false;
FreeGame.prototype.finished = function () {
const move = (at) => { if (this.left) return; Lab.save(Lab.of(this.g, at)); history.replaceState(null, "", "#/review/board"); route(); };
if (this.played) setTimeout(() => move(this.g.actions.length), 1200); else move(Math.min(1, this.g.actions.length));
};
const analysisButtons = (page) => [[false, "Analyze", "Look longer at this position."], [true, "Full analysis", "Look longer at every position of the game."]].map(([all, name, note]) => {
const on = page.job && page.job.all === all;
return h("button", { title: on ? "Stop" : note, "aria-pressed": String(!!on), onclick: () => page.examine(all) }, on ? "Stop" : name);
});
function settingRows(game, redraw = () => {}) {
const row = (id, name, input, note) => h("div", { class: "setrow" }, h("label", { for: id }, name), note ? h("button", { type: "button", class: "why", "aria-label": note, "data-note": note }, "?") : h("span"), input);
const flip = (key, then = () => {}, usual = "on") => { const b = h("input", { id: `g-${key}`, type: "checkbox", onchange: () => { store.set(key, b.checked ? "on" : "off"); then(b.checked); if (game) game.draw(); } }); b.checked = (store.get(key) || usual) !== "off"; return b; };
const sound = h("input", { id: "g-sound", type: "checkbox", onchange: () => (sound.checked ? Motion.setVoice("shogi") : Motion.setSound(false)) }); sound.checked = Motion.soundOn();
const skin = game && h("select", { id: "g-skin", onchange: () => { wearSkin(skin.value); game.redraw(); } }, SKINS.map((s) => h("option", { value: s.id }, s.name)));
if (skin) skin.value = skinNow().id;
return h("div", { class: "setrows" }, skin ? row("g-skin", "Board", skin) : null, OWN.settings(row, game, redraw), game && game.analysis ? game.analysis(row) : null,
game && game.g && game.g.bot && !game.g.ended ? Object.keys(EFFORT).map((k) => row(`g-${k}`, EFFORT[k][3], effortBox(`g-${k}`, k, game.g.bot.play[k] || EFFORT[k][0], (n) => { game.g.bot = { ...game.g.bot, play: { ...game.g.bot.play, [k]: n } }; Free.save(game.g); store.set(`${OWN.key(game.g.bot)}-${k}`, n); }), `${EFFORT[k][4]} Counts from the bot's next move.`)) : null, Card.place(h("div", { class: "setrow" }), () => [h("label", { for: "g-card" }, "Use graphics card", Card.state ? h("small", { class: "muted" }, ` ${Card.state}`) : null), why(CARD_NOTE), Card.box("g-card")]),
row("g-sound", "Piece sound", sound),
row("g-help", "Board hints", flip("help", (on) => { if (game) game.G.hints = on; }), "Marks partners and enemies of the piece you pick up, and says why a move isn't possible."),
row("g-loose", "Loose placement", flip("loose", undefined, "off"), "Pieces land slightly off centre, as if put down by hand."),
row("g-names", "Coordinates", flip("names", (on) => { if (game) { game.boardBox.classList.toggle("named", on); game.board.names = on; game.board.build(); } }, "off")),
row("g-drag", "Drag pieces", flip("drag"), "Pick a piece up and drop it where it goes. Clicking always works too."));
}
function settingsPage() {
const box = h("div", { class: "tabbody" });
$main.append(h("h1", {}, "Settings"), box); Style.style(box);
return { title: "Settings" };
}
function wayBack() {
const here = App.page instanceof FreeGame ? App.page.g : null, a = document.getElementById("back");
if (here && !here.ended) store.set("playing", here.id);
const g = !here && Free.open().find((x) => x.id === store.get("playing"));
a.hidden = !g;
if (g) a.href = `#/free/${g.id}`;
}
document.addEventListener("click", (e) => {
const page = App.page;
if (!e.target.closest('[data-nav="settings"]') || !(page instanceof Game) || e.ctrlKey || e.metaKey || e.shiftKey) return;
e.preventDefault(); page.tab = "settings"; page.options = null; page.draw(); page.tabs.scrollIntoView({ block: "nearest" });
});
document.addEventListener("click", (e) => {
if (!e.target.closest('[data-nav="review"]') || App.page instanceof Study || store.get("reviewing") !== "on" || !Lab.load() || e.ctrlKey || e.metaKey || e.shiftKey) return;
e.preventDefault(); go("/review/board");
});
function header() { document.title = App.page && App.page.title ? `${App.page.title} · Nobles’ Court` : "Nobles’ Court"; }
function go(path) { if (location.hash === `#${path}`) route(); else location.hash = path; }
function route() {
const [, page = "", arg = ""] = location.hash.slice(1).split("/");
if (App.page && App.page.leave) App.page.leave();
const make = { play: playPage, rules: () => Pages.rules(), settings: settingsPage, review: () => reviewPage(arg), free: () => new FreeGame(arg) }[page] || (() => new About()), at = page in { play: 1, rules: 1, settings: 1, review: 1, free: 1 } ? page : "about";
$main.className = at === "free" || (at === "review" && arg === "board" && Lab.load()) ? "game" : at;
$main.replaceChildren();
App.page = make();
document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === (at === "free" ? "play" : at)));
header(); wayBack();
window.scrollTo(0, 0);
}
(async () => {
try { const d = await http("site"); SKINS = d.skins; App.bots = d.bots; } catch (e) { $main.append(h("p", { class: "empty" }, "The page could not be loaded. Try again in a moment.")); return; }
wearSkin(); Card.check();
window.addEventListener("hashchange", route);
route();
})();
const Fresh = {
last: 0,
async look(first) {
if (!first && (App.page instanceof Game || Date.now() - Fresh.last < 60000)) return;
Fresh.last = Date.now();
try {
const own = document.querySelector('script[src*="app.js"]').getAttribute("src"), r = await fetch("index.html", { cache: "no-store" }), now = r.ok && /static\/app\.js\?\w+/.exec(await r.text());
if (!now || now[0] === own || sessionStorage.getItem("emblem-fresh") === now[0] || (!first && App.page instanceof Game)) return;
sessionStorage.setItem("emblem-fresh", now[0]);
location.reload();
} catch (e) {  }
},
};
Fresh.look(true);
window.addEventListener("hashchange", () => setTimeout(() => Fresh.look()));
document.addEventListener("visibilitychange", () => { if (!document.hidden) Fresh.look(); });
