/* LITTLE ENGLISH ADVENTURE — art.js (generated from art-src/, do not edit by hand)
   All pictures are hand-built SVG. window.LEA_ART: word(id), sticker(id), island(id), scene(id), ui(name). */
(function (root) {
"use strict";
// ===== 00-core.js
// ---- core helpers -------------------------------------------------------
var O = '#3B2F2A', SW = 2.6;
var W = {};          // word art: id -> function returning inner svg (viewBox 0 0 100 100)
var STK = {};        // sticker art
var UI = {};         // ui icons
function st(fill, w) { return 'fill="' + (fill || 'none') + '" stroke="' + O + '" stroke-width="' + (w == null ? SW : w) + '" stroke-linejoin="round" stroke-linecap="round"'; }
function nf(fill) { return 'fill="' + fill + '"'; }
function C(cx, cy, r, f, w) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" ' + (f === null ? '' : st(f, w)) + '/>'; }
function Cf(cx, cy, r, f, op) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }
function E(cx, cy, rx, ry, f, w) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" ' + st(f, w) + '/>'; }
function Ef(cx, cy, rx, ry, f, op) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }
function R(x, y, w, h, rx, f, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" ' + st(f, sw) + '/>'; }
function Rf(x, y, w, h, rx, f, op) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }
function P(d, f, w) { return '<path d="' + d + '" ' + st(f, w) + '/>'; }
function Pf(d, f, op) { return '<path d="' + d + '" fill="' + f + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }
function S(d, col, w) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
function L(x1, y1, x2, y2, w, col) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (col || O) + '" stroke-width="' + (w || SW) + '" stroke-linecap="round"/>'; }
function PL(pts, w, col) {
  if (pts.indexOf('M') >= 0) {
    var d = pts.split('M').map(function (seg) { var ps = seg.trim().split(/\s+/).filter(Boolean); return ps.length ? 'M' + ps.map(function (q) { return q.replace(',', ' '); }).join(' L') : ''; }).join(' ');
    return S(d, col || O, w || SW);
  }
  return '<polyline points="' + pts + '" fill="none" stroke="' + (col || O) + '" stroke-width="' + (w || SW) + '" stroke-linecap="round" stroke-linejoin="round"/>';
}
function T(txt, x, y, size, f, sw) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-family="Nunito, \'Trebuchet MS\', system-ui, sans-serif" font-weight="900" text-anchor="middle" fill="' + (f || '#fff') + '"' + (sw ? ' stroke="' + O + '" stroke-width="' + sw + '" paint-order="stroke" stroke-linejoin="round"' : '') + '>' + txt + '</text>'; }
function G(inner, tr) { return '<g transform="' + tr + '">' + inner + '</g>'; }
function shine(cx, cy, rx, ry, rot) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (ry || rx * 0.55) + '" fill="#fff" opacity=".55"' + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>'; }
function shadow(cx, cy, rx) { return Ef(cx, cy, rx, rx * 0.16, '#3B2F2A', 0.12); }
function eyes(x1, x2, y, r) { r = r || 3.6; return Cf(x1, y, r, O) + Cf(x2, y, r, O) + Cf(x1 + r * 0.35, y - r * 0.4, r * 0.38, '#fff') + Cf(x2 + r * 0.35, y - r * 0.4, r * 0.38, '#fff'); }
function smile(cx, cy, w, sw) { w = w || 6; return P('M' + (cx - w) + ' ' + cy + ' Q' + cx + ' ' + (cy + w * 0.9) + ' ' + (cx + w) + ' ' + cy, 'none', sw); }
function blush(x1, x2, y, r) { r = r || 3.5; return Ef(x1, y, r, r * 0.6, '#FF8FA3', 0.6) + Ef(x2, y, r, r * 0.6, '#FF8FA3', 0.6); }
function kawaii(cx, cy, s) { s = s || 1; return eyes(cx - 7 * s, cx + 7 * s, cy, 3 * s) + smile(cx, cy + 5 * s, 3.5 * s, 2.2) + blush(cx - 12 * s, cx + 12 * s, cy + 5 * s, 3 * s); }
function star5(cx, cy, R1, r1, rot) {
  var p = [], i, a; rot = rot || -90;
  for (i = 0; i < 10; i++) { a = (rot + i * 36) * Math.PI / 180; var rr = i % 2 ? r1 : R1; p.push((cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1)); }
  return 'M' + p.join(' L') + 'Z';
}
function heartPath(cx, cy, s) {
  return 'M' + cx + ' ' + (cy + 14 * s) + ' C' + (cx - 26 * s) + ' ' + (cy - 2 * s) + ' ' + (cx - 14 * s) + ' ' + (cy - 22 * s) + ' ' + cx + ' ' + (cy - 10 * s) +
    ' C' + (cx + 14 * s) + ' ' + (cy - 22 * s) + ' ' + (cx + 26 * s) + ' ' + (cy - 2 * s) + ' ' + cx + ' ' + (cy + 14 * s) + 'Z';
}
function poly(cx, cy, r, n, rot) { var p = [], i, a; rot = rot || -90; for (i = 0; i < n; i++) { a = (rot + i * 360 / n) * Math.PI / 180; p.push((cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1)); } return 'M' + p.join(' L') + 'Z'; }
function cloudPath(cx, cy, s) {
  s = s || 1;
  return 'M' + (cx - 26 * s) + ' ' + (cy + 10 * s) + ' a10 10 0 0 1 2 -19 a14 14 0 0 1 24 -8 a12 12 0 0 1 22 6 a10 10 0 0 1 4 21 Z';
}
function cloud(cx, cy, s, f) { s = s || 1; return G(P(cloudPath(0, 0, 1), f || '#fff', SW / s), 'translate(' + cx + ' ' + cy + ') scale(' + s + ') translate(-1.3 6.2)'); }
function leaf(cx, cy, len, ang, f) { return G(P('M0 0 Q' + len * 0.5 + ' ' + (-len * 0.35) + ' ' + len + ' 0 Q' + len * 0.5 + ' ' + (len * 0.35) + ' 0 0Z', f || '#7CC36E', 2), 'translate(' + cx + ' ' + cy + ') rotate(' + ang + ')'); }
function sparkle(cx, cy, s, f) { s = s || 1; return Pf('M' + cx + ' ' + (cy - 6 * s) + ' Q' + (cx + 1 * s) + ' ' + (cy - 1 * s) + ' ' + (cx + 6 * s) + ' ' + cy + ' Q' + (cx + 1 * s) + ' ' + (cy + 1 * s) + ' ' + cx + ' ' + (cy + 6 * s) + ' Q' + (cx - 1 * s) + ' ' + (cy + 1 * s) + ' ' + (cx - 6 * s) + ' ' + cy + ' Q' + (cx - 1 * s) + ' ' + (cy - 1 * s) + ' ' + cx + ' ' + (cy - 6 * s) + 'Z', f || '#FFD45C'); }
function wrap(inner, vb) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (vb || '0 0 100 100') + '">' + inner + '</svg>'; }
function sc(inner, s, cx, cy) { cx = cx == null ? 50 : cx; cy = cy == null ? 50 : cy; return G(inner, 'translate(' + cx + ' ' + cy + ') scale(' + s + ') translate(' + (-cx) + ' ' + (-cy) + ')'); }

// ===== 10-animals.js
// ---- animals --------------------------------------------------------------
function faceBase(fur, opts) {
  opts = opts || {};
  var cy = opts.cy || 55, r = opts.r || 30, s = '';
  s += shadow(50, 94, 26);
  if (opts.behind) s += opts.behind;
  s += C(50, cy, r, fur);
  if (opts.after) s += opts.after;
  return s;
}
function catEars(f, inn, cy) { cy = cy || 55; return P('M24 ' + (cy - 12) + ' L22 ' + (cy - 40) + ' L44 ' + (cy - 27) + 'Z', f) + P('M76 ' + (cy - 12) + ' L78 ' + (cy - 40) + ' L56 ' + (cy - 27) + 'Z', f) + Pf('M27 ' + (cy - 17) + ' L26 ' + (cy - 33) + ' L39 ' + (cy - 26) + 'Z', inn) + Pf('M73 ' + (cy - 17) + ' L74 ' + (cy - 33) + ' L61 ' + (cy - 26) + 'Z', inn); }
function roundEars(f, inn, r, dx, dy) { r = r || 10; dx = dx || 24; dy = dy || 26; return C(50 - dx, 55 - dy, r, f) + C(50 + dx, 55 - dy, r, f) + Cf(50 - dx, 55 - dy, r * 0.55, inn) + Cf(50 + dx, 55 - dy, r * 0.55, inn); }
function whiskers() { return L(20, 62, 33, 64, 1.6) + L(20, 69, 33, 68, 1.6) + L(80, 62, 67, 64, 1.6) + L(80, 69, 67, 68, 1.6); }
function catMouth(y) { return P('M44 ' + y + ' Q47 ' + (y + 5) + ' 50 ' + y + ' Q53 ' + (y + 5) + ' 56 ' + y, 'none', 2.2); }

W.cat = function () {
  return faceBase('#F6B26B', { behind: catEars('#F6B26B', '#FFC9C9') }) +
    P('M38 30 Q40 36 38 40 M50 26 L50 36 M62 30 Q60 36 62 40', 'none', 2.4) +
    E(50, 66, 12, 8, '#FFF3E3', 0) + eyes(39, 61, 54, 4) + Pf('M46 60 L54 60 L50 65Z', '#F48FB1') + catMouth(65) + whiskers() + blush(32, 68, 64) + shine(38, 36, 8, 4, -20);
};
W.dog = function () {
  return faceBase('#D9A066', {
    behind: '', after: P('M24 40 Q12 46 16 70 Q24 74 30 62 Q30 48 24 40Z', '#8B5E3C') + P('M76 40 Q88 46 84 70 Q76 74 70 62 Q70 48 76 40Z', '#8B5E3C')
  }) + E(50, 67, 14, 10, '#FFF0DC') + eyes(39, 61, 52, 4) + E(50, 61, 6, 4.5, O, 0) + shine(48.5, 59.5, 2, 1.2) +
    P('M44 70 Q50 75 56 70', 'none', 2.2) + P('M47 72 Q50 82 53 72', '#F27E8C', 2) + Ef(64, 46, 7, 6, '#8B5E3C', 0.6) + shine(38, 36, 8, 4, -20);
};
W.bird = function () {
  return shadow(50, 92, 22) + P('M70 50 L92 44 L84 60Z', '#5FB7E8') + E(50, 56, 28, 26, '#5FB7E8') + E(50, 66, 16, 14, '#DFF1FB', 0) +
    P('M44 52 Q30 62 42 72 Q54 66 44 52Z', '#3E95CC') + eyes(42, 58, 46, 3.6) + P('M46 54 L54 54 L50 60Z', '#FFB347') +
    L(44, 82, 42, 92, 2.4) + L(56, 82, 58, 92, 2.4) + P('M46 30 Q50 22 54 30', 'none', 2.4) + shine(38, 38, 7, 4, -25);
};
W.fish = function () {
  return shadow(50, 90, 30) + P('M72 52 L92 36 L90 68Z', '#FF9F43') + E(46, 52, 32, 22, '#FFB347') + P('M40 32 Q50 20 60 32', '#FF9F43') +
    P('M36 54 Q46 62 36 70', 'none', 2.2) + P('M48 40 Q56 52 48 64', 'none', 2) + P('M58 42 Q64 52 58 62', 'none', 2) +
    eyes(28, 28, 48, 4.4) + P('M18 58 Q22 61 26 58', 'none', 2) + shine(34, 40, 8, 4, -15) + C(84, 22, 3, '#DFF1FB', 1.6) + C(90, 12, 2, '#DFF1FB', 1.4);
};
W.rabbit = function () {
  return shadow(50, 94, 24) + E(37, 26, 8, 22, '#F2F2F2') + E(63, 26, 8, 22, '#F2F2F2') + Ef(37, 27, 4, 15, '#FFC9D6') + Ef(63, 27, 4, 15, '#FFC9D6') +
    C(50, 62, 28, '#F2F2F2') + eyes(40, 60, 58, 4) + Pf('M46 65 L54 65 L50 69Z', '#F48FB1') + P('M50 69 L50 73 M44 74 Q50 78 56 74', 'none', 2) +
    R(46, 75, 8, 7, 2, '#fff', 1.8) + blush(31, 69, 68) + shine(40, 44, 7, 4, -20);
};
W.mouse = function () {
  return shadow(50, 94, 24) + roundEars('#B7B7C9', '#FFC9D6', 16, 26, 22) + C(50, 60, 26, '#C8C8D8') + eyes(41, 59, 56, 3.8) +
    C(50, 68, 4, '#F48FB1') + L(30, 66, 42, 68, 1.6) + L(30, 72, 42, 71, 1.6) + L(70, 66, 58, 68, 1.6) + L(70, 72, 58, 71, 1.6) +
    smile(50, 74, 4) + shine(40, 46, 6, 3.5, -20);
};
W.cow = function () {
  return shadow(50, 94, 26) + P('M30 30 Q24 16 32 14', 'none', 4) + P('M70 30 Q76 16 68 14', 'none', 4) + P('M30 30 Q24 16 32 14', 'none', 0) +
    P('M28 30 Q26 18 33 15', '#FFF3D6') + P('M72 30 Q74 18 67 15', '#FFF3D6') +
    E(20, 42, 12, 6, '#fff') + E(80, 42, 12, 6, '#fff') + E(50, 50, 28, 26, '#fff') + Pf('M30 34 Q40 30 42 42 Q34 48 28 42Z', O, 0.9) + Pf('M62 30 Q72 32 72 42 Q64 44 60 36Z', O, 0.9) +
    eyes(40, 60, 48, 3.6) + E(50, 72, 22, 14, '#FFB6C1') + Cf(42, 72, 3, O) + Cf(58, 72, 3, O) + P('M44 80 Q50 84 56 80', 'none', 2);
};
W.pig = function () {
  return faceBase('#FFB6C8', { behind: P('M26 36 L24 18 L42 28Z', '#FF9DB5') + P('M74 36 L76 18 L58 28Z', '#FF9DB5') }) +
    eyes(39, 61, 50, 3.8) + E(50, 64, 12, 9, '#FF9DB5') + E(46, 64, 2.2, 3.4, O, 0) + E(54, 64, 2.2, 3.4, O, 0) + smile(50, 75, 5) + blush(30, 70, 62) + shine(38, 38, 8, 4, -20);
};
W.horse = function () {
  return shadow(50, 94, 22) + P('M36 22 L34 8 L44 16Z', '#B97A4A') + P('M60 20 L64 6 L68 18Z', '#B97A4A') +
    P('M32 26 Q50 10 68 24 Q74 50 66 70 Q60 88 50 88 Q38 88 34 70 Q26 50 32 26Z', '#C98B55') +
    P('M42 14 Q50 6 60 14 Q56 26 58 36 Q50 30 46 36 Q46 24 42 14Z', '#5B3A24') +
    E(50, 74, 16, 12, '#E8C49F') + E(44, 74, 2.4, 3.2, O, 0) + E(56, 74, 2.4, 3.2, O, 0) + eyes(40, 60, 46, 3.8) + P('M45 82 Q50 85 55 82', 'none', 2) + shine(40, 30, 6, 3, -30);
};
W.sheep = function () {
  var wool = '', i, a;
  for (i = 0; i < 10; i++) { a = i * 36 * Math.PI / 180; wool += C((50 + 26 * Math.cos(a)).toFixed(1), (54 + 24 * Math.sin(a)).toFixed(1), 12, '#fff'); }
  return shadow(50, 94, 28) + wool + Cf(50, 54, 26, '#fff') + E(24, 50, 9, 5, '#5C4A42') + E(76, 50, 9, 5, '#5C4A42') + E(50, 58, 16, 19, '#5C4A42') +
    Cf(44, 54, 3.6, '#fff') + Cf(56, 54, 3.6, '#fff') + Cf(44.6, 54.4, 2, O) + Cf(56.6, 54.4, 2, O) + P('M46 68 Q50 72 54 68', 'none', 2, '#fff') +
    PL('46,68 50,71 54,68', 2, '#fff') + C(40, 34, 8, '#fff') + C(52, 31, 9, '#fff') + C(62, 35, 7, '#fff');
};
W.duck = function () {
  return shadow(50, 92, 28) + P('M22 62 Q22 86 50 86 Q80 86 82 62 Q82 50 70 52 L36 54 Q22 52 22 62Z', '#FFD45C') + P('M58 64 Q66 56 76 64 Q68 72 58 64Z', '#F5BE33') +
    C(36, 38, 18, '#FFD45C') + P('M16 40 Q8 44 16 48 Q24 48 22 42Z', '#FF9F43') + eyes(32, 32, 34, 3.6) + shine(40, 30, 5, 3, -20) + Pf('M70 34 Q72 28 78 30', 'none') + P('M80 88 L86 92 M44 88 L40 93', 'none', 2.4);
};
W.chicken = function () {
  return shadow(50, 92, 22) + P('M44 18 Q46 8 52 14 Q56 6 60 16 Q64 12 62 22Z', '#EF5350') + E(52, 58, 26, 28, '#fff') + P('M70 50 Q88 40 82 60 Q78 68 72 64Z', '#fff') +
    P('M30 46 L20 50 L30 54Z', '#FF9F43') + Pf('M32 56 Q28 64 34 66 Q38 60 32 56Z', '#EF5350') + eyes(40, 40, 42, 3.6) + P('M48 58 Q60 70 70 58', 'none', 2.2) +
    L(46, 86, 44, 94, 2.4) + L(58, 86, 60, 94, 2.4) + PL('40,94 44,94 48,94', 2.4) + PL('56,94 60,94 64,94', 2.4);
};
W.bear = function () {
  return faceBase('#A66E44', { behind: roundEars('#A66E44', '#E3B98C', 11, 24, 26) }) +
    E(50, 66, 14, 11, '#E3B98C') + eyes(39, 61, 52, 4) + E(50, 61, 5.5, 4, O, 0) + P('M50 65 L50 69 M44 70 Q50 75 56 70', 'none', 2.2) + blush(30, 70, 62) + shine(38, 38, 8, 4, -20);
};
W.lion = function () {
  var mane = '', i, a;
  for (i = 0; i < 14; i++) { a = i * (360 / 14) * Math.PI / 180; mane += C((50 + 32 * Math.cos(a)).toFixed(1), (54 + 32 * Math.sin(a)).toFixed(1), 11, '#D9822B'); }
  return shadow(50, 96, 30) + mane + Cf(50, 54, 33, '#D9822B') + C(30, 32, 7, '#F6C26B') + C(70, 32, 7, '#F6C26B') + C(50, 56, 24, '#F6C26B') +
    E(50, 66, 11, 8, '#FFE7C2', 0) + eyes(41, 59, 51, 3.8) + Pf('M45 60 L55 60 L50 66Z', '#8B4A2B') + catMouth(66) + blush(34, 66, 64, 3) + shine(42, 40, 6, 3, -20);
};
W.tiger = function () {
  return faceBase('#F28A2E', { behind: roundEars('#F28A2E', '#FFF1DC', 10, 23, 25) }) +
    P('M28 42 L36 46 M26 52 L35 53 M72 42 L64 46 M74 52 L65 53 M44 26 L46 34 M50 25 L50 34 M56 26 L54 34', 'none', 3) +
    E(50, 67, 15, 10, '#FFF1DC', 0) + eyes(39, 61, 52, 4.2) + Pf('M45 61 L55 61 L50 66Z', '#F48FB1') + catMouth(66) + whiskers() + shine(38, 38, 7, 4, -20);
};
W.elephant = function () {
  return shadow(50, 94, 28) + E(20, 52, 16, 22, '#A9B8D0') + E(80, 52, 16, 22, '#A9B8D0') + Ef(22, 52, 9, 14, '#F7C6D0') + Ef(78, 52, 9, 14, '#F7C6D0') +
    C(50, 48, 26, '#B8C6DD') + P('M42 60 Q40 80 48 90 Q54 94 58 88 Q52 84 52 70 L56 60Z', '#B8C6DD') + eyes(40, 60, 44, 3.8) + blush(34, 66, 56, 3) + shine(42, 34, 8, 4, -20) +
    P('M38 66 Q34 72 38 76', 'none', 2.4) + P('M62 66 Q66 72 62 76', 'none', 2.4);
};
W.monkey = function () {
  return shadow(50, 94, 26) + C(20, 52, 10, '#8A5A3B') + C(80, 52, 10, '#8A5A3B') + Cf(20, 52, 5.5, '#F2C9A0') + Cf(80, 52, 5.5, '#F2C9A0') +
    C(50, 52, 28, '#8A5A3B') + P('M30 50 Q30 34 42 36 Q50 40 58 36 Q70 34 70 50 Q74 64 64 74 Q50 82 36 74 Q26 64 30 50Z', '#F2C9A0') +
    eyes(41, 59, 48, 3.8) + Cf(46, 60, 1.5, O) + Cf(54, 60, 1.5, O) + P('M40 66 Q50 74 60 66', 'none', 2.4) + shine(40, 32, 7, 3.5, -20);
};
W.frog = function () {
  return shadow(50, 92, 30) + C(32, 32, 12, '#7CC36E') + C(68, 32, 12, '#7CC36E') + E(50, 60, 34, 26, '#7CC36E') +
    Cf(32, 32, 7.5, '#fff') + Cf(68, 32, 7.5, '#fff') + Cf(33, 33, 4, O) + Cf(69, 33, 4, O) + Cf(34.5, 31.5, 1.4, '#fff') + Cf(70.5, 31.5, 1.4, '#fff') +
    P('M30 60 Q50 76 70 60', 'none', 2.6) + blush(26, 74, 60, 4) + E(50, 72, 16, 8, '#B5E3A5', 0) + shine(40, 46, 8, 3, -10) +
    P('M18 82 Q24 76 30 84', '#7CC36E', 2) + P('M82 82 Q76 76 70 84', '#7CC36E', 2);
};
W.snake = function () {
  var d = 'M86 84 Q88 70 72 72 Q52 74 52 62 Q52 50 66 50 Q78 50 76 38 Q74 30 60 32';
  return shadow(54, 90, 34) + S(d, O, 17) + S(d, '#8BD17C', 12) + S('M84 80 Q86 72 74 74', '#5FA052', 0) +
    Cf(74, 72, 2.4, '#5FA052') + Cf(56, 64, 2.4, '#5FA052') + Cf(64, 51, 2.4, '#5FA052') + Cf(76, 42, 2.4, '#5FA052') +
    E(46, 32, 17, 12, '#8BD17C') + eyes(41, 52, 28, 3.2) + S('M30 36 L22 40 M22 40 L18 37 M22 40 L19 44', '#EF5350', 2) + smile(42, 36, 4, 2) + shine(48, 24, 6, 2.5);
};
W.giraffe = function () {
  return shadow(50, 96, 22) + P('M42 96 L44 50 L58 50 L60 96Z', '#F6C452') + Cf(48, 64, 4, '#C98B2E') + Cf(54, 78, 4.5, '#C98B2E') + Cf(48, 88, 3.5, '#C98B2E') +
    L(40, 10, 42, 22, 3) + L(56, 8, 54, 22, 3) + Cf(40, 9, 3.6, '#C98B2E') + Cf(56, 7, 3.6, '#C98B2E') + E(30, 26, 8, 4, '#F6C452') +
    P('M34 22 Q48 12 62 24 Q72 36 66 48 Q58 58 44 54 Q30 48 34 22Z', '#F6C452') + E(60, 46, 10, 8, '#FFE2A6') + Cf(57, 45, 1.6, O) + Cf(63, 45, 1.6, O) +
    eyes(44, 52, 30, 3.4) + Cf(40, 40, 3, '#C98B2E') + P('M56 51 Q60 54 64 51', 'none', 2);
};

// ===== 20-fruit.js
// ---- fruit ----------------------------------------------------------------
function stalk(x, y, h) { return P('M' + x + ' ' + y + ' Q' + (x + 2) + ' ' + (y - h * 0.6) + ' ' + (x + 6) + ' ' + (y - h), 'none', 3); }
W.apple = function () {
  return shadow(50, 92, 28) + stalk(48, 30, 14) + leaf(54, 20, 20, -25, '#7CC36E') +
    P('M50 32 C40 22 16 26 18 54 C20 78 36 92 50 86 C64 92 80 78 82 54 C84 26 60 22 50 32Z', '#EF5350') + shine(34, 46, 8, 5, -40) + kawaii(50, 60, 0.9);
};
W.banana = function () {
  return shadow(50, 90, 30) + P('M20 30 Q14 70 50 82 Q80 88 88 66 Q60 74 44 58 Q30 44 30 26Z', '#FFD45C') + P('M30 26 L28 18 L22 20 L20 30Z', '#8B6A3E') +
    P('M86 66 L90 70 L86 72Z', '#6B4E2E') + P('M28 40 Q32 62 54 72', 'none', 2) + shine(26, 52, 4, 10, -20) + eyes(48, 60, 70, 2.6) + smile(54, 74, 3, 2);
};
W.orange = function () {
  return shadow(50, 92, 28) + C(50, 56, 31, '#FFA53C') + leaf(52, 25, 18, -30, '#7CC36E') + Cf(50, 26, 2.4, '#6B8E3E') +
    Cf(38, 40, 1.4, '#E88A20') + Cf(64, 44, 1.4, '#E88A20') + Cf(70, 62, 1.4, '#E88A20') + Cf(30, 64, 1.4, '#E88A20') + shine(36, 42, 9, 5, -35) + kawaii(50, 60, 0.9);
};
W.grapes = function () {
  var g = '', pts = [[38, 36], [52, 34], [66, 38], [32, 50], [46, 49], [60, 50], [72, 52], [40, 63], [54, 63], [66, 66], [47, 77], [60, 78], [53, 90]];
  pts.forEach(function (p) { g += C(p[0], p[1] - 2, 8, '#9B6FD0') + shine(p[0] - 2.5, p[1] - 5, 2.5, 1.5); });
  return shadow(52, 96, 22) + P('M52 26 Q52 14 58 8', 'none', 3) + leaf(56, 18, 20, -20, '#7CC36E') + g + eyes(48, 58, 62, 2.4) + smile(53, 66, 2.6, 1.8);
};
W.pear = function () {
  return shadow(50, 94, 26) + stalk(50, 22, 12) + leaf(54, 14, 16, -20) +
    P('M50 20 C40 20 38 34 38 42 C24 52 22 72 30 82 C38 92 62 92 70 82 C78 72 76 52 62 42 C62 34 60 20 50 20Z', '#C8DC5A') + shine(40, 52, 5, 9, -10) + kawaii(50, 68, 0.85);
};
W.strawberry = function () {
  var seeds = '', pts = [[36, 46], [50, 44], [64, 46], [42, 58], [58, 58], [50, 70], [36, 62], [64, 62], [44, 78], [56, 78]];
  pts.forEach(function (p) { seeds += Ef(p[0], p[1], 1.3, 2, '#FFE38A'); });
  return shadow(50, 94, 24) + P('M50 92 C30 84 18 62 22 44 C26 32 40 30 50 34 C60 30 74 32 78 44 C82 62 70 84 50 92Z', '#F24E5E') + seeds +
    P('M30 36 L38 28 L44 34 L50 22 L56 34 L62 28 L70 36 Q50 44 30 36Z', '#5FB35A') + shine(34, 50, 4, 8, -10) + eyes(43, 57, 56, 2.8) + smile(50, 62, 3, 2);
};
W.lemon = function () {
  return shadow(50, 92, 30) + P('M14 56 Q12 50 18 48 C24 28 76 28 82 48 Q88 50 86 56 Q88 62 82 64 C76 84 24 84 18 64 Q12 62 14 56Z', '#FFE45C') +
    leaf(56, 32, 16, -40) + shine(32, 46, 10, 4, -15) + kawaii(50, 56, 0.9);
};
W.cherry = function () {
  return shadow(50, 94, 30) + P('M32 64 Q38 30 60 14 M68 66 Q64 36 60 14', 'none', 3) + leaf(60, 14, 18, 10) +
    C(32, 70, 16, '#D7263D') + C(68, 72, 16, '#D7263D') + shine(26, 64, 4, 3, -30) + shine(62, 66, 4, 3, -30) + eyes(28, 37, 72, 2.2) + eyes(64, 73, 74, 2.2);
};
W.watermelon = function () {
  var s = '', i; for (i = 0; i < 7; i++) s += Ef(26 + i * 8, 56 + Math.abs(3 - i) * -2 + 6, 1.6, 2.6, O);
  return shadow(50, 88, 36) + P('M8 40 Q50 104 92 40Z', '#4CA64C') + P('M14 42 Q50 94 86 42Z', '#E8F5C8', 0) + P('M18 42 Q50 88 82 42Z', '#F2546A', 0) + L(8, 40, 92, 40, SW) + s +
    eyes(42, 58, 48, 2.6) + smile(50, 54, 3, 2);
};
W.pineapple = function () {
  var d = '', r, c;
  for (r = 0; r < 4; r++) for (c = 0; c < 3; c++) d += P('M' + (38 + c * 12) + ' ' + (52 + r * 10) + ' l4 4 l-4 4 l-4 -4Z', 'none', 1.6);
  return shadow(50, 96, 24) + P('M50 40 L36 10 L46 22 L50 4 L54 22 L64 10Z', '#5FB35A') + P('M50 40 L30 22 L44 30 M50 40 L70 22 L56 30', '#5FB35A') +
    E(50, 68, 22, 28, '#FFC23C') + d + shine(38, 56, 4, 9, -10);
};
W.peach = function () {
  return shadow(50, 92, 28) + stalk(50, 28, 10) + leaf(54, 20, 18, -10) + P('M50 30 C24 22 16 52 24 70 C32 88 68 88 76 70 C84 52 76 22 50 30Z', '#FFB38A') +
    P('M50 32 Q42 56 50 84', 'none', 2) + Ef(64, 60, 12, 14, '#FF8F7A', 0.35) + shine(34, 46, 6, 4, -40) + eyes(38, 62, 60, 2.6);
};
W.plum = function () {
  return shadow(50, 92, 26) + stalk(50, 26, 10) + leaf(54, 18, 16, -30) + E(50, 58, 28, 32, '#7B4FA8') + P('M50 28 Q58 56 50 88', 'none', 2) + shine(38, 44, 5, 8, -15) + eyes(40, 60, 58, 2.8) + smile(50, 64, 3, 2);
};
W.mango = function () {
  return shadow(50, 92, 30) + P('M60 22 C80 28 88 54 76 74 C64 92 30 90 22 70 C16 54 28 48 40 42 C48 38 46 20 60 22Z', '#FFB43C') +
    Pf('M62 24 C80 30 88 54 76 74 C70 82 60 86 50 86 C66 72 72 46 62 24Z', '#F57F3C', 0.6) + leaf(58, 22, 18, -60) + shine(36, 58, 6, 4, -30) + eyes(42, 58, 62, 2.8) + smile(50, 68, 3, 2);
};
W.kiwi = function () {
  var s = '', i, a;
  for (i = 0; i < 12; i++) { a = i * 30 * Math.PI / 180; s += Ef((50 + 14 * Math.cos(a)).toFixed(1), (54 + 14 * Math.sin(a)).toFixed(1), 1.4, 2.6, O); }
  return shadow(50, 92, 30) + C(50, 54, 34, '#8B6A3E') + Cf(50, 54, 29, '#8BD17C') + Cf(50, 54, 22, '#A8E08A') + s + Cf(50, 54, 8, '#F4F9E8');
};
W.coconut = function () {
  return shadow(50, 92, 40) + C(36, 54, 26, '#7A5232') + Cf(28, 44, 2.6, O) + Cf(36, 40, 2.6, O) + Cf(32, 50, 2.6, O) + shine(26, 62, 5, 3, 30) +
    P('M46 64 L96 64 A25 25 0 0 1 46 64Z', '#7A5232') + Pf('M51 64 L91 64 A20 20 0 0 1 51 64Z', '#FFFDF5') + L(46, 64, 96, 64) + eyes(64, 78, 72, 2.4) + smile(71, 77, 2.6, 1.8);
};
W.melon = function () {
  return shadow(50, 92, 32) + E(50, 56, 34, 28, '#F2D16B') + P('M24 44 Q30 56 24 70 M38 34 Q44 56 38 80 M62 34 Q56 56 62 80 M76 44 Q70 56 76 70', 'none', 1.8) +
    P('M50 28 Q52 20 58 18', 'none', 3) + shine(32, 44, 8, 4, -30) + eyes(42, 58, 58, 2.8) + smile(50, 64, 3, 2);
};
W.apricot = function () {
  return shadow(50, 92, 26) + stalk(50, 30, 10) + leaf(54, 22, 16, -20) + C(50, 58, 28, '#FFB05C') + Ef(62, 64, 10, 10, '#FF8F5C', 0.4) + P('M50 32 Q44 58 50 86', 'none', 2) + shine(38, 46, 6, 4, -40) + eyes(40, 60, 58, 2.6) + smile(50, 64, 3, 2);
};
W.lime = function () {
  var seg = '', i, a;
  for (i = 0; i < 8; i++) { a = (i * 45 + 22.5) * Math.PI / 180; seg += L(50, 52, (50 + 26 * Math.cos(a)).toFixed(1), (52 + 26 * Math.sin(a)).toFixed(1), 2, '#D9F2B0'); }
  return shadow(50, 92, 30) + C(50, 52, 34, '#5DB043') + Cf(50, 52, 28, '#B5E37A') + seg + Cf(50, 52, 3, '#E9F8D4') + shine(36, 38, 8, 3, -35);
};
W.raspberry = function () {
  var g = '', r, c;
  for (r = 0; r < 5; r++) for (c = 0; c <= 4 - Math.abs(r - 1.5) | 0; c++) { var w = 5 - Math.abs(r - 1.5) | 0; g += C((50 - (w - 1) * 5 + c * 10).toFixed(1), 40 + r * 10, 6.5, '#E2456B', 2); }
  return shadow(50, 94, 22) + g + P('M38 34 L44 26 L50 32 L56 26 L62 34 Q50 38 38 34Z', '#5FB35A') + eyes(44, 56, 56, 2.4) + smile(50, 61, 2.6, 1.8);
};
W.blueberry = function () {
  return shadow(50, 92, 34) + C(34, 62, 18, '#4B6CC1') + C(66, 64, 18, '#5A7BD0') + C(50, 42, 20, '#4B6CC1') +
    P('M44 26 L50 22 L56 26 L52 30 L48 30Z', '#2F4A8A') + shine(42, 36, 5, 3, -30) + shine(28, 56, 4, 2.5, -30) + shine(60, 58, 4, 2.5, -30) + eyes(43, 57, 44, 2.6) + smile(50, 50, 3, 2);
};

// ===== 30-toys-colors.js
// ---- toys -----------------------------------------------------------------
W.ball = function () {
  return shadow(50, 92, 28) + C(50, 54, 32, '#fff') + P('M50 22 A32 32 0 0 1 82 54 L50 54Z', '#EF5350', 0) + P('M18 54 A32 32 0 0 0 50 86 L50 54Z', '#5FB7E8', 0) +
    P('M50 22 A32 32 0 0 0 18 54 L50 54Z', '#FFD45C', 0) + P('M82 54 A32 32 0 0 1 50 86 L50 54Z', '#7CC36E', 0) + C(50, 54, 32, 'none') + C(50, 54, 8, '#fff') + shine(36, 38, 8, 4, -40);
};
W.doll = function () {
  return shadow(50, 96, 22) + P('M28 92 L36 58 L64 58 L72 92Z', '#F28FA6') + P('M36 70 L64 70', 'none', 2) + Cf(50, 78, 2, O) +
    P('M24 40 Q22 70 34 66 L34 34Z', '#E8A23A') + P('M76 40 Q78 70 66 66 L66 34Z', '#E8A23A') +
    C(50, 38, 20, '#FFD9BE') + P('M30 36 Q32 14 50 16 Q68 14 70 36 Q60 26 50 28 Q40 24 30 36Z', '#E8A23A') + kawaii(50, 40, 0.75) + C(66, 18, 5, '#F28FA6');
};
W.teddy = function () {
  return shadow(50, 96, 26) + C(30, 64, 9, '#C8915E') + C(70, 64, 9, '#C8915E') + E(50, 74, 20, 18, '#C8915E') + Ef(50, 76, 11, 10, '#EBC9A0') +
    C(36, 90, 8, '#C8915E') + C(64, 90, 8, '#C8915E') + roundEars('#C8915E', '#EBC9A0', 9, 18, 34).replace(/cy="21"/g, 'cy="20"') +
    C(50, 40, 21, '#C8915E') + E(50, 47, 9, 7, '#EBC9A0') + eyes(42, 58, 38, 3) + Cf(50, 44, 3, O) + smile(50, 49, 3, 2) + P('M40 58 L50 62 L60 58 L56 66 L50 62 L44 66Z', '#EF5350', 2);
};
W.kite = function () {
  return shadow(64, 96, 16) + P('M50 8 L78 36 L50 70 L22 36Z', '#5FB7E8') + Pf('M50 8 L78 36 L50 36Z', '#FFD45C') + Pf('M22 36 L50 70 L50 36Z', '#F28FA6') + L(50, 8, 50, 70, 2) + L(22, 36, 78, 36, 2) + P('M50 8 L78 36 L50 70 L22 36Z', 'none') +
    P('M50 70 Q42 80 54 84 Q66 88 58 96', 'none', 2) + P('M48 78 l-6 -3 l1 6Z M58 88 l6 -4 l0 7Z', '#EF5350', 1.6);
};
W.robot = function () {
  return shadow(50, 96, 24) + L(50, 14, 50, 6) + C(50, 5, 3.5, '#EF5350') + R(28, 14, 44, 32, 10, '#A9C7E8') + Rf(34, 20, 32, 20, 6, '#E8F4FF') +
    Cf(42, 30, 4, '#5FB7E8') + Cf(58, 30, 4, '#5FB7E8') + Cf(43, 29, 1.4, '#fff') + Cf(59, 29, 1.4, '#fff') + R(44, 36, 12, 3, 1.5, '#fff', 1.6) +
    R(30, 50, 40, 32, 8, '#8FB3DC') + C(50, 64, 6, '#FFD45C') + R(16, 54, 10, 22, 5, '#A9C7E8') + R(74, 54, 10, 22, 5, '#A9C7E8') + R(34, 82, 12, 12, 3, '#6F95C4') + R(54, 82, 12, 12, 3, '#6F95C4');
};
W.blocks = function () {
  return shadow(50, 94, 38) + R(14, 58, 34, 34, 4, '#EF5350') + T('A', 31, 85, 26, '#fff') + R(52, 58, 34, 34, 4, '#5FB7E8') + T('B', 69, 85, 26, '#fff') +
    R(33, 22, 34, 34, 4, '#FFD45C') + T('C', 50, 49, 26, '#fff', 0) + Pf('M34 23 h33 v4 h-33Z', '#fff', 0.35);
};
W.drum = function () {
  return shadow(50, 94, 34) + L(26, 8, 40, 26, 4) + L(74, 8, 60, 26, 4) + C(24, 7, 4, '#FFD45C') + C(76, 7, 4, '#FFD45C') +
    P('M18 40 L18 76 Q50 92 82 76 L82 40Z', '#EF5350') + PL('18,46 34,74 50,48 66,74 82,46', 2.4, '#FFD45C') + E(50, 40, 32, 10, '#FFF6E6') + shine(40, 38, 10, 2.5);
};
W.balloon = function () {
  return P('M50 70 Q46 80 54 88 Q58 94 52 98', 'none', 2) + P('M50 6 C26 6 20 30 26 46 C32 62 44 68 50 70 C56 68 68 62 74 46 C80 30 74 6 50 6Z', '#EF5350') +
    P('M46 70 L54 70 L50 76Z', '#EF5350', 2) + shine(38, 24, 5, 9, 20) + kawaii(50, 38, 0.9);
};
W.yoyo = function () {
  return P('M50 4 L50 30', 'none', 2) + Cf(50, 4, 3, O) + shadow(50, 94, 26) + C(50, 58, 30, '#9B6FD0') + C(50, 58, 20, '#B48CE0') + C(50, 58, 7, '#FFD45C') + shine(36, 44, 6, 3, -40) + L(50, 30, 50, 51, 2);
};
W.puzzle = function () {
  var p = 'M20 30 h18 a7 7 0 1 1 14 0 h18 v18 a7 7 0 1 0 0 14 v18 h-18 a7 7 0 1 0 -14 0 h-18 v-18 a7 7 0 1 1 0 -14Z';
  return shadow(50, 94, 30) + P(p, '#7CC36E') + shine(32, 40, 6, 3, -30) + kawaii(45, 56, 0.85);
};
W.top = function () {
  return shadow(50, 94, 20) + L(50, 6, 50, 22, 4) + P('M50 92 L20 46 Q50 14 80 46Z', '#5FB7E8') + Pf('M50 92 L28 52 Q50 40 72 52Z', '#FFD45C') + Pf('M50 92 L38 62 Q50 56 62 62Z', '#EF5350') +
    P('M50 92 L20 46 Q50 14 80 46Z', 'none') + E(50, 32, 22, 6, 'none', 2) + P('M10 50 Q6 60 12 70 M90 50 Q94 60 88 70', 'none', 2);
};
W.crayons = function () {
  function cr(x, col, rot) { return G(R(-7, -26, 14, 50, 3, col) + P('M-7 -26 L0 -40 L7 -26Z', col) + Rf(-7, -14, 14, 6, 0, '#fff', 0.6) + Rf(-7, 10, 14, 6, 0, '#fff', 0.6), 'translate(' + x + ' 58) rotate(' + rot + ')'); }
  return shadow(50, 92, 32) + cr(32, '#EF5350', -14) + cr(50, '#5FB7E8', 0) + cr(68, '#7CC36E', 14);
};
W.bubbles = function () {
  return C(62, 36, 22, '#DFF1FB', 2) + shine(54, 28, 6, 3, -40) + Pf('M70 42 a10 10 0 0 0 4 -8', 'none') + C(30, 30, 12, '#F3E6FF', 2) + shine(26, 26, 3.5, 2, -40) + C(34, 66, 15, '#E3F5DA', 2) + shine(29, 61, 4, 2.4, -40) +
    C(70, 74, 9, '#FFF4D2', 2) + C(84, 58, 5, '#FDE4EA', 1.8) + L(10, 96, 26, 80, 4) + C(30, 76, 7, 'none', 3);
};
W.slide = function () {
  return shadow(50, 94, 40) + L(18, 92, 18, 26, 4) + L(30, 92, 30, 26, 4) + L(18, 40, 30, 40, 3) + L(18, 54, 30, 54, 3) + L(18, 68, 30, 68, 3) + L(18, 82, 30, 82, 3) +
    P('M28 24 Q34 22 44 34 L86 86 L94 86 L94 92 L82 92 L40 40 L28 30Z', '#FFD45C') + R(14, 20, 20, 8, 4, '#EF5350');
};
W.swing = function () {
  return shadow(50, 94, 36) + L(14, 94, 26, 10, 5) + L(86, 94, 74, 10, 5) + R(18, 6, 64, 8, 4, '#C8915E') + L(38, 14, 36, 66, 2.4) + L(62, 14, 64, 66, 2.4) + R(30, 64, 40, 8, 3, '#EF5350') + shine(40, 66, 6, 1.5);
};
W.whistle = function () {
  return shadow(50, 92, 32) + P('M14 44 L56 44 L56 40 L72 40 Q90 40 90 60 Q90 80 70 80 Q50 80 50 62 L14 62Z', '#5FB7E8') + C(70, 60, 8, '#2F7DB5') + R(26, 38, 12, 6, 2, '#5FB7E8', 2) +
    P('M10 30 Q16 24 22 30 M6 20 Q16 10 26 20', 'none', 2) + shine(76, 48, 6, 3);
};
W.trumpet = function () {
  return shadow(50, 92, 36) + P('M10 50 L52 46 L52 58 L10 54Z', '#FFC23C') + P('M52 46 Q72 42 88 26 L88 78 Q72 62 52 58Z', '#FFC23C') + E(88, 52, 6, 26, '#FFDF7A') +
    R(26, 30, 6, 16, 2, '#FFC23C', 2) + R(36, 30, 6, 16, 2, '#FFC23C', 2) + R(8, 46, 6, 12, 2, '#E8A23A', 2) + P('M26 62 Q40 76 52 58', 'none', 3) + shine(70, 40, 6, 2, -30);
};
W.guitar = function () {
  return shadow(50, 96, 26) + G(R(-5, -48, 10, 50, 3, '#8B5E3C') + R(-8, -60, 16, 14, 4, '#6B4226') +
    P('M0 0 C-22 -6 -26 14 -16 22 C-28 30 -24 52 0 52 C24 52 28 30 16 22 C26 14 22 -6 0 0Z', '#F6A04D') + C(0, 22, 7, O) + R(-10, 38, 20, 5, 2, '#6B4226', 2) + L(-2, -50, -2, 40, 1) + L(2, -50, 2, 40, 1) + shine(-12, 6, 5, 3, -30), 'translate(50 44) rotate(25)');
};
W.rockinghorse = function () {
  return shadow(50, 96, 38) + P('M8 80 Q50 100 92 80', 'none', 6) + P('M8 80 Q50 100 92 80', 'none', 0) + S('M8 80 Q50 100 92 80', '#EF5350', 3) +
    L(30, 66, 26, 86, 4) + L(66, 66, 72, 86, 4) + R(24, 50, 50, 20, 10, '#F6C26B') + P('M64 52 L70 26 Q72 18 82 20 L92 30 L86 36 L78 34 L76 56Z', '#F6C26B') +
    P('M70 26 Q60 34 64 50 L68 30Z', '#8B5E3C') + Cf(80, 26, 2, O) + P('M24 54 Q12 56 14 70', 'none', 4) + R(36, 46, 18, 6, 3, '#5FB7E8', 2);
};
W.toybox = function () {
  return shadow(50, 94, 40) + P('M24 24 l12 18 M54 18 l-4 22 M74 26 l-10 16', 'none', 0) + C(36, 30, 10, '#EF5350') + C(60, 26, 8, '#5FB7E8') + R(62, 20, 14, 14, 2, '#FFD45C') +
    R(12, 40, 76, 50, 8, '#B48CE0') + R(8, 36, 84, 12, 6, '#9B6FD0') + T('TOYS', 50, 76, 18, '#fff', 0) + shine(26, 56, 8, 2);
};

// ---- colours & shapes ------------------------------------------------------
function blob(col, light) {
  return shadow(50, 92, 30) + P('M50 14 C62 12 66 24 76 24 C90 24 92 40 84 50 C78 58 92 66 84 78 C76 90 60 82 50 88 C40 94 26 90 20 78 C14 66 8 58 16 48 C24 38 10 26 24 20 C34 16 40 16 50 14Z', col) +
    Ef(38, 34, 10, 5, light || '#fff', 0.45) + C(84, 90, 6, col, 2) + C(14, 92, 4, col, 2);
}
W.red = function () { return blob('#EF5350') + kawaii(50, 54, 0.9); };
W.blue = function () { return blob('#3E8EDE') + kawaii(50, 54, 0.9); };
W.green = function () { return blob('#5DB043') + kawaii(50, 54, 0.9); };
W.yellow = function () { return blob('#FFD93D') + kawaii(50, 54, 0.9); };
W.c_orange = function () { return blob('#FF9A2E') + kawaii(50, 54, 0.9); };
W.pink = function () { return blob('#FF8FB8') + kawaii(50, 54, 0.9); };
W.purple = function () { return blob('#9B5FD0') + kawaii(50, 54, 0.9); };
W.brown = function () { return blob('#8B5A33') + kawaii(50, 54, 0.9); };
W.black = function () { return blob('#2E2A28', '#888') + eyes(43, 57, 54, 3).replace(/fill="#3B2F2A"/g, 'fill="#fff"').replace(/fill="#fff" r/g, 'r') + S('M46.5 59 Q50 62 53.5 59', '#fff', 2.2); };
W.white = function () { return blob('#FFFFFF', '#E8EEF5') + kawaii(50, 54, 0.9); };
W.grey = function () { return blob('#A0A4AB') + kawaii(50, 54, 0.9); };
W.gold = function () {
  return shadow(50, 92, 26) + C(50, 52, 32, '#F5C242') + C(50, 52, 24, '#FFDA6A', 2) + Pf(star5(50, 52, 14, 6), '#F5C242') + P(star5(50, 52, 14, 6), 'none', 2) + shine(36, 36, 8, 4, -40) + sparkle(84, 20, 1.4, '#FFD45C') + sparkle(16, 78, 1, '#FFD45C');
};
W.silver = function () {
  return shadow(50, 92, 26) + C(50, 52, 32, '#C3C9D3') + C(50, 52, 24, '#E4E8EE', 2) + Pf(star5(50, 52, 14, 6), '#C3C9D3') + P(star5(50, 52, 14, 6), 'none', 2) + shine(36, 36, 8, 4, -40) + sparkle(84, 20, 1.4, '#DDE3EA') + sparkle(16, 78, 1, '#DDE3EA');
};
W.heart = function () { return shadow(50, 92, 26) + P(heartPath(50, 54, 2.3), '#F2546A') + shine(30, 34, 8, 5, -40) + kawaii(50, 50, 0.95); };
W.circle = function () { return shadow(50, 92, 28) + C(50, 52, 33, '#5FB7E8') + shine(34, 36, 9, 4, -40) + kawaii(50, 54, 0.9); };
W.square = function () { return shadow(50, 92, 30) + R(18, 18, 64, 64, 6, '#7CC36E') + shine(32, 28, 9, 3.5, -20) + kawaii(50, 52, 0.9); };
W.triangle = function () { return shadow(50, 92, 34) + P('M50 12 L88 84 L12 84Z', '#FFD45C') + shine(42, 34, 3, 7, 30) + kawaii(50, 62, 0.85); };
W.rectangle = function () { return shadow(50, 90, 40) + R(8, 30, 84, 46, 6, '#B48CE0') + shine(22, 40, 9, 3, -10) + kawaii(50, 54, 0.9); };
W.oval = function () { return shadow(50, 92, 34) + E(50, 52, 40, 26, '#FF9A2E') + shine(30, 40, 9, 4, -25) + kawaii(50, 54, 0.9); };
W.diamond = function () { return shadow(50, 94, 26) + P('M50 8 L84 50 L50 92 L16 50Z', '#F28FA6') + shine(38, 34, 3, 8, 40) + kawaii(50, 52, 0.85); };

// ===== 40-people.js
// ---- people / child figure generator --------------------------------------
var SKIN = '#FFD9BE', SKIN2 = '#E8B48C';
function limb(x, y, segs, col, w, endCol, endR) {
  // segs: [[len, angleDeg], ...] angle 0 = down, 90 = right, -90 = left, 180 = up
  var pts = [[x, y]], cx = x, cy = y, i;
  for (i = 0; i < segs.length; i++) {
    var a = segs[i][1] * Math.PI / 180;
    cx += segs[i][0] * Math.sin(a); cy += segs[i][0] * Math.cos(a);
    pts.push([cx, cy]);
  }
  var d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L');
  return { s: S(d, O, w + 5) + S(d, col, w) + (endCol ? C(cx.toFixed(1), cy.toFixed(1), endR || w * 0.62, endCol, 2.2) : ''), x: cx, y: cy };
}
function hairBack(o, hx, hy, r) {
  var c = o.hair;
  if (o.hs === 'long') return P('M' + (hx - r - 2) + ' ' + (hy - 2) + ' Q' + (hx - r - 6) + ' ' + (hy + r + 14) + ' ' + (hx - r + 6) + ' ' + (hy + r + 12) + ' L' + (hx + r - 6) + ' ' + (hy + r + 12) + ' Q' + (hx + r + 6) + ' ' + (hy + r + 14) + ' ' + (hx + r + 2) + ' ' + (hy - 2) + 'Z', c);
  if (o.hs === 'bun') return C(hx, hy - r - 3, r * 0.45, c);
  if (o.hs === 'pony') return C(hx - r - 3, hy + 2, r * 0.42, c) + C(hx + r + 3, hy + 2, r * 0.42, c);
  if (o.hs === 'curly') { var s = '', i; for (i = 0; i < 9; i++) { var a = (200 + i * 17.5) * Math.PI / 180; s += C((hx + (r + 1) * Math.cos(a)).toFixed(1), (hy + (r + 1) * Math.sin(a)).toFixed(1), r * 0.34, c, 2); } return s; }
  return '';
}
function hairFront(o, hx, hy, r) {
  var c = o.hair;
  switch (o.hs) {
    case 'bald': return P('M' + (hx - r + 1) + ' ' + (hy + 2) + ' Q' + (hx - r - 2) + ' ' + (hy - 6) + ' ' + (hx - r + 6) + ' ' + (hy - 6) + 'Z', c, 2) + P('M' + (hx + r - 1) + ' ' + (hy + 2) + ' Q' + (hx + r + 2) + ' ' + (hy - 6) + ' ' + (hx + r - 6) + ' ' + (hy - 6) + 'Z', c, 2);
    case 'baby': return P('M' + (hx - 3) + ' ' + (hy - r + 1) + ' Q' + hx + ' ' + (hy - r - 7) + ' ' + (hx + 4) + ' ' + (hy - r - 2), 'none', 2.2);
    case 'spiky': return P('M' + (hx - r) + ' ' + (hy - 2) + ' L' + (hx - r + 2) + ' ' + (hy - r - 2) + ' L' + (hx - r / 2) + ' ' + (hy - r + 2) + ' L' + (hx - 2) + ' ' + (hy - r - 6) + ' L' + (hx + 3) + ' ' + (hy - r + 1) + ' L' + (hx + r / 2 + 2) + ' ' + (hy - r - 4) + ' L' + (hx + r - 1) + ' ' + (hy - r + 4) + ' L' + (hx + r) + ' ' + (hy - 2) + ' Q' + hx + ' ' + (hy - r * 0.55) + ' ' + (hx - r) + ' ' + (hy - 2) + 'Z', c);
    default: // short, long, bun, pony, curly share a fringe cap
      return P('M' + (hx - r - 1) + ' ' + (hy + 1) + ' Q' + (hx - r) + ' ' + (hy - r - 3) + ' ' + hx + ' ' + (hy - r - 2) + ' Q' + (hx + r) + ' ' + (hy - r - 3) + ' ' + (hx + r + 1) + ' ' + (hy + 1) + ' Q' + (hx + r * 0.4) + ' ' + (hy - r * 0.55) + ' ' + (hx - r * 0.1) + ' ' + (hy - r * 0.35) + ' Q' + (hx - r * 0.6) + ' ' + (hy - r * 0.5) + ' ' + (hx - r - 1) + ' ' + (hy + 1) + 'Z', c);
  }
}
function headFace(o, hx, hy, r) {
  var s = hairBack(o, hx, hy, r) + C(hx, hy, r, o.skin || SKIN);
  var ey = hy + r * 0.12, ex = r * 0.38, er = r * 0.17;
  if (o.face === 'sleep') s += P('M' + (hx - ex - er) + ' ' + ey + ' Q' + (hx - ex) + ' ' + (ey + er * 1.5) + ' ' + (hx - ex + er) + ' ' + ey + ' M' + (hx + ex - er) + ' ' + ey + ' Q' + (hx + ex) + ' ' + (ey + er * 1.5) + ' ' + (hx + ex + er) + ' ' + ey, 'none', 2);
  else if (o.face === 'laugh') s += P('M' + (hx - ex - er) + ' ' + (ey + 1) + ' Q' + (hx - ex) + ' ' + (ey - er * 1.6) + ' ' + (hx - ex + er) + ' ' + (ey + 1) + ' M' + (hx + ex - er) + ' ' + (ey + 1) + ' Q' + (hx + ex) + ' ' + (ey - er * 1.6) + ' ' + (hx + ex + er) + ' ' + (ey + 1), 'none', 2);
  else s += eyes(hx - ex, hx + ex, ey, er);
  var my = hy + r * 0.5;
  if (o.face === 'cry') s += P('M' + (hx - r * 0.22) + ' ' + (my + 3) + ' Q' + hx + ' ' + (my - 2) + ' ' + (hx + r * 0.22) + ' ' + (my + 3), 'none', 2) + Pf('M' + (hx - ex) + ' ' + (ey + er + 1) + ' q-2 5 0 7 q2 -2 0 -7Z', '#5FB7E8') + E(hx + ex, ey + er + 5, 1.8, 3, '#7FCBF5', 1.2);
  else if (o.face === 'laugh' || o.face === 'open' || o.face === 'sing') s += P('M' + (hx - r * 0.25) + ' ' + my + ' Q' + hx + ' ' + (my + r * 0.4) + ' ' + (hx + r * 0.25) + ' ' + my + 'Z', '#C0394B', 2);
  else if (o.face !== 'none') s += smile(hx, my, r * 0.2, 2);
  if (o.face !== 'cry') s += blush(hx - r * 0.62, hx + r * 0.62, my - 1, r * 0.16);
  s += hairFront(o, hx, hy, r);
  if (o.glasses) s += C(hx - ex, ey, er * 2, 'none', 1.8) + C(hx + ex, ey, er * 2, 'none', 1.8) + L(hx - ex + er * 2, ey, hx + ex - er * 2, ey, 1.6);
  if (o.beard) s += P('M' + (hx - r * 0.5) + ' ' + (my - 2) + ' Q' + hx + ' ' + (my - 6) + ' ' + (hx + r * 0.5) + ' ' + (my - 2) + ' Q' + hx + ' ' + (my + 2) + ' ' + (hx - r * 0.5) + ' ' + (my - 2) + 'Z', o.beard, 1.8);
  if (o.hat === 'crown') s += P('M' + (hx - r * 0.7) + ' ' + (hy - r + 4) + ' L' + (hx - r * 0.8) + ' ' + (hy - r - 10) + ' L' + (hx - r * 0.35) + ' ' + (hy - r - 3) + ' L' + hx + ' ' + (hy - r - 13) + ' L' + (hx + r * 0.35) + ' ' + (hy - r - 3) + ' L' + (hx + r * 0.8) + ' ' + (hy - r - 10) + ' L' + (hx + r * 0.7) + ' ' + (hy - r + 4) + 'Z', '#FFC93C', 2) + Cf(hx, hy - r - 4, 1.8, '#EF5350');
  if (o.hat === 'tiara') s += P('M' + (hx - r * 0.6) + ' ' + (hy - r + 3) + ' L' + (hx - r * 0.3) + ' ' + (hy - r - 4) + ' L' + hx + ' ' + (hy - r - 9) + ' L' + (hx + r * 0.3) + ' ' + (hy - r - 4) + ' L' + (hx + r * 0.6) + ' ' + (hy - r + 3) + 'Z', '#FFD45C', 2) + Cf(hx, hy - r - 3, 1.8, '#F28FA6');
  if (o.hat === 'chef') s += C(hx - r * 0.55, hy - r - 7, r * 0.5, '#fff', 2) + C(hx + r * 0.55, hy - r - 7, r * 0.5, '#fff', 2) + C(hx, hy - r - 11, r * 0.6, '#fff', 2) + R(hx - r * 0.85, hy - r - 6, r * 1.7, 9, 3, '#fff', 2);
  if (o.hat === 'straw') s += E(hx, hy - r + 3, r * 1.45, 4, '#F2C94C', 2) + P('M' + (hx - r * 0.7) + ' ' + (hy - r + 2) + ' Q' + hx + ' ' + (hy - r - 14) + ' ' + (hx + r * 0.7) + ' ' + (hy - r + 2) + 'Z', '#F2C94C', 2) + Rf(hx - r * 0.7, hy - r - 2, r * 1.4, 3, 0, '#EF5350');
  if (o.hat === 'woolly') s += P('M' + (hx - r - 1) + ' ' + (hy - 1) + ' Q' + hx + ' ' + (hy - r * 2.1) + ' ' + (hx + r + 1) + ' ' + (hy - 1) + 'Z', o.hatCol || '#EF5350', 2) + C(hx, hy - r - 5, 4, '#fff', 2) + R(hx - r - 2, hy - 4, 2 * r + 4, 6, 3, '#fff', 2);
  if (o.hat === 'cap') s += P('M' + (hx - r) + ' ' + (hy - 2) + ' Q' + hx + ' ' + (hy - r * 1.9) + ' ' + (hx + r) + ' ' + (hy - 2) + 'Z', o.hatCol || '#5FB7E8', 2) + P('M' + (hx + r - 2) + ' ' + (hy - 3) + ' L' + (hx + r + 10) + ' ' + (hy - 1) + ' L' + (hx + r - 2) + ' ' + (hy + 1) + 'Z', o.hatCol || '#5FB7E8', 2);
  return s;
}
// full figure: o = {skin,hair,hs,top,bottom,dress,face,glasses,beard,hat, arms:{l:[[len,ang],...],r:...}, legs:{l:..,r:..}, extra, extraBack, x,y,s}
function figure(o) {
  var hx = 50, hy = 26, hr = 15, s = '';
  var top = o.top || '#5FB7E8', bottom = o.bottom || '#3E6FB0';
  var armL = o.arms && o.arms.l || [[13, -20], [11, -10]], armR = o.arms && o.arms.r || [[13, 20], [11, 10]];
  var legL = o.legs && o.legs.l || [[22, -4]], legR = o.legs && o.legs.r || [[22, 4]];
  if (o.extraBack) s += o.extraBack;
  // legs
  var ll = limb(45, 70, legL, o.dress ? SKIN : bottom, 7.5), lr = limb(55, 70, legR, o.dress ? SKIN : bottom, 7.5);
  s += ll.s + lr.s + E(ll.x - 2, ll.y + 2, 6, 3.6, o.shoe || '#5C4A42', 2) + E(lr.x + 2, lr.y + 2, 6, 3.6, o.shoe || '#5C4A42', 2);
  // body
  if (o.dress) s += P('M40 44 Q50 40 60 44 L68 74 Q50 80 32 74Z', o.dress);
  else s += P('M38 46 Q50 40 62 46 L62 72 Q50 75 38 72Z', top);
  if (o.apron) s += P('M43 50 L57 50 L59 72 L41 72Z', '#fff', 2);
  if (o.coat) s += P('M38 46 Q50 40 62 46 L64 76 L36 76Z', o.coat) + L(50, 46, 50, 76, 1.8);
  // arms
  var al = limb(38, 48, armL, top, 6.5, o.skin || SKIN, 4.2);
  var ar = limb(62, 48, armR, top, 6.5, o.skin || SKIN, 4.2);
  s += al.s + ar.s;
  s += headFace(o, hx, hy, hr);
  if (o.extra) s += o.extra;
  return s;
}
// arms helper: angles relative to "down" (0). Left arm: positive = outward to the left. Right arm: positive = outward to the right.
function A(l, r) { return { l: l.map(function (s) { return [s[0], -s[1]]; }), r: r }; }

// ---- family ------------------------------------------------------------------
W.mum = function () { return shadow(50, 96, 22) + figure({ hair: '#8B4A2B', hs: 'long', dress: '#F28FA6', arms: A([[13, 25], [12, 15]], [[13, 25], [12, 15]]) }) + P(heartPath(84, 22, 0.45), '#EF5350', 1.8); };
W.dad = function () { return shadow(50, 96, 22) + figure({ hair: '#5B3A24', hs: 'short', top: '#5FB7E8', bottom: '#3E5E8C', beard: null, arms: A([[13, 25], [12, 15]], [[13, 25], [12, 15]]) }) + R(46, 44, 8, 3, 1, '#EF5350', 1.6); };
W.baby = function () {
  return shadow(50, 94, 28) + E(50, 74, 22, 18, '#FFF0A8') + C(32, 86, 7, SKIN) + C(68, 86, 7, SKIN) + C(30, 64, 6, SKIN) + C(70, 64, 6, SKIN) +
    headFace({ hs: 'baby', hair: '#E8A23A' }, 50, 40, 22) + C(50, 56, 4.5, '#5FB7E8', 2) + Cf(50, 56, 1.8, '#fff');
};
W.brother = function () { return G(figure({ hair: '#5B3A24', hs: 'spiky', top: '#7CC36E', bottom: '#3E6FB0', arms: A([[12, 35], [10, 70]], [[13, 15], [11, 5]]) }), 'translate(6 8) scale(.88)') + shadow(50, 96, 20) + C(84, 84, 9, '#EF5350') + P('M75 84 Q84 78 93 84', 'none', 2); };
W.sister = function () { return G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#B48CE0', arms: A([[13, 15], [11, 5]], [[12, 35], [10, 70]]) }), 'translate(6 8) scale(.88)') + shadow(50, 96, 20) + P('M62 12 l8 -5 l0 10Z M62 12 l-8 -5 l0 10Z', '#F28FA6', 1.8); };
W.grandma = function () { return shadow(50, 96, 22) + figure({ hair: '#D8D8E0', hs: 'bun', glasses: true, dress: '#9B6FD0', arms: A([[13, 20], [11, 5]], [[13, 20], [11, 5]]) }) + P('M38 48 Q50 56 62 48', 'none', 0) + L(80, 56, 80, 96, 3.5) + P('M80 56 Q80 50 74 50', 'none', 3.5); };
W.grandad = function () { return shadow(50, 96, 22) + figure({ hair: '#D8D8E0', hs: 'bald', glasses: true, beard: '#E8E8EE', top: '#8B6A3E', bottom: '#5C4A42', arms: A([[13, 20], [11, 5]], [[13, 30], [10, 10]]) }) + L(80, 58, 80, 96, 3.5) + P('M80 58 Q80 52 74 52', 'none', 3.5); };
W.family = function () {
  return shadow(50, 96, 40) + G(figure({ hair: '#5B3A24', hs: 'short', top: '#5FB7E8', bottom: '#3E5E8C' }), 'translate(-6 6) scale(.62)') +
    G(figure({ hair: '#8B4A2B', hs: 'long', dress: '#F28FA6' }), 'translate(42 6) scale(.62)') +
    G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#FFD45C' }), 'translate(26 40) scale(.45)') + P(heartPath(50, 14, 0.4), '#EF5350', 1.8);
};
W.boy = function () { return shadow(50, 96, 22) + figure({ hair: '#5B3A24', hs: 'short', top: '#F6A04D', bottom: '#3E6FB0', hat: 'cap', hatCol: '#5FB7E8' }); };
W.girl = function () { return shadow(50, 96, 22) + figure({ hair: '#8B4A2B', hs: 'pony', dress: '#F28FA6' }) + C(36, 20, 3.5, '#FFD45C', 1.8) + C(64, 20, 3.5, '#FFD45C', 1.8); };
W.man = function () { return shadow(50, 96, 22) + figure({ hair: '#3B2F2A', hs: 'short', top: '#7CC36E', bottom: '#5C4A42', beard: '#5B3A24', skin: '#E8B48C' }); };
W.woman = function () { return shadow(50, 96, 22) + figure({ hair: '#3B2F2A', hs: 'bun', dress: '#5FB7E8', skin: '#E8B48C' }) + C(42, 34, 1.6, '#FFD45C', 1) + C(58, 34, 1.6, '#FFD45C', 1); };
W.friend = function () {
  return shadow(50, 96, 40) + G(figure({ hair: '#5B3A24', hs: 'spiky', top: '#F6A04D', bottom: '#3E6FB0', arms: A([[13, 20], [11, 10]], [[12, 70], [10, 80]]) }), 'translate(-12 10) scale(.8)') +
    G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#7CC36E', skin: '#E8B48C', arms: A([[12, 70], [10, 80]], [[13, 20], [11, 10]]) }), 'translate(32 10) scale(.8)') + P(heartPath(50, 12, 0.35), '#EF5350', 1.6);
};
W.teacher = function () {
  return shadow(44, 96, 22) + G(figure({ hair: '#8B4A2B', hs: 'bun', glasses: true, dress: '#B48CE0', arms: A([[13, 20], [11, 10]], [[12, 110], [11, 150]]) }), 'translate(-10 0)') +
    R(64, 12, 32, 24, 3, '#4C7A5A') + T('ABC', 80, 29, 11, '#fff') ;
};
W.doctor = function () {
  return shadow(50, 96, 22) + figure({ hair: '#5B3A24', hs: 'short', top: '#fff', bottom: '#5FB7E8', coat: '#fff', glasses: false }) + P('M42 46 Q40 62 50 64 Q60 62 58 46', 'none', 2.2) + C(50, 66, 3.5, '#C3C9D3', 2) +
    R(55, 52, 8, 8, 1, '#fff', 1.6) + Rf(58, 53.5, 2, 5, 0, '#EF5350') + Rf(56.5, 55, 5, 2, 0, '#EF5350');
};
W.king = function () { return shadow(50, 96, 22) + figure({ hair: '#8B4A2B', hs: 'short', beard: '#8B4A2B', hat: 'crown', top: '#C0394B', bottom: '#5C4A42', extraBack: P('M34 46 Q26 80 30 92 L70 92 Q74 80 66 46Z', '#9B2B3B') }); };
W.queen = function () { return shadow(50, 96, 22) + figure({ hair: '#E8A23A', hs: 'long', hat: 'crown', dress: '#9B6FD0' }) + Cf(50, 50, 2, '#FFD45C'); };
W.princess = function () { return shadow(50, 96, 22) + figure({ hair: '#F2C94C', hs: 'long', hat: 'tiara', dress: '#FF9CC2' }) + sparkle(82, 30, 1.2, '#FFD45C') + sparkle(18, 50, 0.9, '#FFD45C'); };
W.farmer = function () { return shadow(50, 96, 22) + figure({ hair: '#8B4A2B', hs: 'short', hat: 'straw', top: '#EF5350', bottom: '#3E6FB0', arms: A([[13, 20], [11, 10]], [[13, 30], [11, 30]]) }) + L(82, 30, 76, 96, 3) + P('M74 26 L90 26 M78 20 L78 32 M86 20 L86 32', 'none', 2.4) + R(40, 54, 20, 18, 3, '#3E6FB0', 2); };
W.cook = function () { return shadow(50, 96, 22) + figure({ hair: '#5B3A24', hs: 'short', hat: 'chef', top: '#fff', bottom: '#5C4A42', apron: true, arms: A([[13, 20], [11, 10]], [[12, 60], [10, 100]]) }) + L(82, 44, 92, 24, 3) + E(93, 21, 4, 6, '#C3C9D3', 2); };

// ===== 50-food-body-num.js
// ---- food -----------------------------------------------------------------
function glass(fill, lvl) {
  return shadow(50, 94, 22) + P('M28 18 L72 18 L66 88 Q50 92 34 88Z', '#EAF6FD') + Pf('M' + (30 + (18 - lvl) * 0.1) + ' ' + lvl + ' L' + (70 - (18 - lvl) * 0.1) + ' ' + lvl + ' L66 88 Q50 92 34 88Z', fill) + P('M28 18 L72 18 L66 88 Q50 92 34 88Z', 'none') + shine(36, 46, 2.5, 16);
}
W.milk = function () {
  return shadow(50, 96, 26) + P('M30 34 L50 16 L70 34 L70 92 L30 92Z', '#fff') + P('M30 34 L50 16 L70 34Z', '#5FB7E8') + R(42, 8, 16, 10, 2, '#5FB7E8') +
    R(30, 50, 40, 26, 0, '#DFF1FB', 0) + P('M30 34 L70 34', 'none') + T('MILK', 50, 68, 13, '#3E8EDE') + eyes(43, 57, 82, 2.4) + E(76, 80, 10, 7, '#fff', 2) + Pf('M74 72 q4 -6 6 0Z', '#fff');
};
W.water = function () { return glass('#7FCBF5', 34) + sparkle(80, 30, 1, '#7FCBF5') + Pf('M82 50 q-5 8 0 10 q5 -2 0 -10Z', '#5FB7E8') + eyes(43, 57, 62, 2.4) + smile(50, 68, 3, 2); };
W.bread = function () {
  return shadow(50, 92, 34) + P('M14 50 Q10 26 34 26 Q50 16 66 26 Q90 26 86 50 L82 84 Q50 92 18 84Z', '#E8A65A') + P('M22 50 Q20 36 34 36 Q50 28 66 36 Q80 36 78 50 L76 80 Q50 86 24 80Z', '#FFE3B3', 0) + eyes(42, 58, 56, 2.8) + smile(50, 62, 3, 2) + shine(30, 32, 8, 3, -15);
};
W.cheese = function () {
  return shadow(50, 90, 36) + P('M12 76 L12 48 L84 30 L88 76Z', '#FFD45C') + P('M12 48 L84 30 L60 22 Z', '#FFE58A') + Cf(30, 64, 6, '#F5BE33') + Cf(60, 56, 5, '#F5BE33') + Cf(72, 68, 4, '#F5BE33') + Cf(44, 50, 3, '#F5BE33') + P('M12 76 L12 48 L84 30 L88 76Z', 'none');
};
W.egg = function () {
  return shadow(50, 92, 32) + P('M14 60 Q8 44 22 40 Q30 28 46 34 Q60 22 74 34 Q92 34 88 54 Q94 72 76 78 Q60 90 40 82 Q16 82 14 60Z', '#fff') + C(52, 56, 15, '#FFC233') + shine(46, 50, 4, 2.5, -30) + eyes(47, 57, 56, 2.2) + smile(52, 60, 2.4, 1.8);
};
W.cake = function () {
  return shadow(50, 94, 36) + R(16, 50, 68, 38, 8, '#F7C9D6') + P('M16 58 Q24 66 32 58 Q40 66 50 58 Q60 66 68 58 Q76 66 84 58 L84 52 Q84 46 78 46 L22 46 Q16 46 16 52Z', '#fff') +
    R(46, 26, 8, 20, 2, '#5FB7E8') + Pf('M50 12 Q57 20 50 25 Q43 20 50 12Z', '#FFB347') + C(30, 44, 4, '#EF5350', 2) + C(70, 44, 4, '#EF5350', 2) + Rf(22, 72, 56, 4, 2, '#F28FA6');
};
W.juice = function () { return glass('#FFA53C', 30) + C(68, 20, 10, '#FFA53C') + Cf(68, 20, 7, '#FFD08A') + L(56, 6, 46, 50, 3.4, '#EF5350'); };
W.tea = function () {
  return shadow(50, 92, 32) + P('M30 6 Q24 14 30 22 M44 4 Q38 12 44 20', 'none', 2.2) + P('M16 40 L72 40 L66 78 Q44 88 22 78Z', '#fff') + P('M70 48 Q90 46 86 62 Q82 72 66 70', 'none', 4.5) +
    Ef(44, 42, 26, 4, '#B5793F') + E(44, 86, 34, 6, '#DFF1FB', 2) + Rf(22, 56, 46, 6, 0, '#5FB7E8', 0.6);
};
W.pizza = function () {
  return shadow(50, 92, 32) + P('M50 92 L14 22 Q50 6 86 22Z', '#FFD45C') + P('M14 22 Q50 6 86 22 L82 30 Q50 16 18 30Z', '#E8A65A') +
    C(46, 38, 6, '#E2483B', 2) + C(62, 46, 6, '#E2483B', 2) + C(50, 62, 5.5, '#E2483B', 2) + C(36, 50, 3, '#7CC36E', 1.6) + C(58, 30, 3, '#7CC36E', 1.6);
};
W.icecream = function () {
  return shadow(50, 96, 14) + P('M32 50 L50 94 L68 50Z', '#E8A65A') + L(38, 60, 60, 54, 1.6) + L(42, 72, 64, 58, 1.6) + L(34, 54, 54, 84, 1.6) +
    C(40, 44, 14, '#F7A8C8') + C(60, 44, 14, '#FFF0C2') + C(50, 30, 15, '#C8915E') + C(50, 14, 4, '#EF5350', 2) + shine(44, 24, 4, 2.5, -30) + eyes(44, 34, 2.2).slice(0, 0);
};
W.carrot = function () {
  return shadow(48, 94, 22) + P('M50 22 L42 6 L50 14 L54 2 L56 16 L66 8 L58 24Z', '#5FB35A') + P('M36 26 Q50 16 64 26 L52 92 Q48 96 46 90Z', '#FF8A2E') + P('M42 40 L50 40 M46 56 L54 56 M48 72 L54 72', 'none', 2) + eyes(44, 56, 32, 2.4);
};
W.soup = function () {
  return shadow(50, 94, 38) + P('M30 22 Q24 14 30 6 M50 22 Q44 14 50 6 M70 22 Q64 14 70 6', 'none', 2.2) + E(50, 46, 40, 10, '#F6A04D') + P('M10 46 Q12 86 50 88 Q88 86 90 46', '#5FB7E8') + E(50, 46, 40, 10, 'none') +
    C(36, 46, 4, '#7CC36E', 1.6) + C(56, 44, 3.4, '#FF8A2E', 1.6) + C(66, 48, 3, '#FFD45C', 1.6) + L(74, 40, 92, 14, 4) + shine(26, 62, 4, 8, 20);
};
W.rice = function () {
  var g = '', i; for (i = 0; i < 16; i++) g += E(24 + (i * 37) % 52, 36 + (i * 13) % 18, 3.4, 1.8, '#fff', 1.2);
  return shadow(50, 94, 38) + P('M24 40 Q50 6 76 40Z', '#fff') + g + P('M10 46 Q12 86 50 88 Q88 86 90 46Z', '#F28FA6') + E(50, 46, 40, 6, 'none') + L(70, 32, 94, 10, 3) + L(76, 36, 98, 16, 3) + kawaii(50, 64, 0.8);
};
W.biscuit = function () {
  return shadow(50, 92, 30) + C(50, 52, 32, '#E8A65A') + C(50, 52, 26, '#F2BE7A', 1.6) + Cf(38, 42, 3, '#8B5A33') + Cf(62, 40, 3, '#8B5A33') + Cf(50, 56, 3, '#8B5A33') + Cf(36, 64, 3, '#8B5A33') + Cf(64, 64, 3, '#8B5A33') + Cf(52, 30, 2.4, '#8B5A33') + Cf(30, 52, 2.4, '#8B5A33') + Cf(72, 52, 2.4, '#8B5A33');
};
W.chocolate = function () {
  var g = '', r, c; for (r = 0; r < 3; r++) for (c = 0; c < 2; c++) g += R(34 + c * 16, 26 + r * 16, 14, 14, 2, '#7A4A2A', 1.8) + Rf(36 + c * 16, 28 + r * 16, 10, 3, 1, '#A06A42');
  return shadow(50, 94, 30) + R(30, 22, 40, 52, 4, '#6B3E22') + g + P('M26 60 L74 60 L74 92 L26 92Z', '#EF5350') + T('CHOC', 50, 82, 11, '#fff') + P('M26 60 L34 54 L42 60 L50 54 L58 60 L66 54 L74 60', 'none', 2);
};
W.sandwich = function () {
  return shadow(50, 92, 38) + P('M10 66 L50 40 L90 66 L50 88Z', '#F2BE7A') + P('M10 60 L50 34 L90 60 L50 82Z', '#7CC36E', 2) + P('M10 56 L50 30 L90 56 L50 78Z', '#EF5350', 2) + P('M12 50 L50 26 L88 50 L50 74Z', '#FFE58A', 2) + P('M10 44 L50 18 L90 44 L50 68Z', '#F2BE7A') + Pf('M18 44 L50 24 L82 44 L50 62Z', '#FFE3B3');
};
W.honey = function () {
  return shadow(50, 94, 30) + P('M26 30 Q16 30 18 54 Q18 90 50 90 Q82 90 82 54 Q84 30 74 30Z', '#F5B026') + R(24, 18, 52, 14, 5, '#C8915E') + R(30, 46, 40, 26, 6, '#FFF4D2', 2) + T('HONEY', 50, 64, 10, '#C77A12') +
    Pf('M26 30 Q30 40 34 32 Q38 44 44 32 L26 32Z', '#F5B026') + G(E(0, 0, 7, 5, '#FFD45C', 2) + L(-2, -5, -2, 5, 2) + L(2, -5, 2, 5, 2) + E(-2, -7, 4, 3, '#DFF1FB', 1.5) + E(3, -7, 4, 3, '#DFF1FB', 1.5), 'translate(82 18)');
};
W.potato = function () {
  return shadow(50, 92, 34) + P('M18 52 Q14 28 42 26 Q66 20 80 36 Q92 54 76 72 Q58 88 34 80 Q18 74 18 52Z', '#D6A266') + Cf(34, 44, 1.8, '#9B6A3A') + Cf(66, 40, 1.8, '#9B6A3A') + Cf(70, 66, 1.8, '#9B6A3A') + Cf(30, 66, 1.8, '#9B6A3A') + kawaii(50, 54, 0.85);
};
W.tomato = function () {
  return shadow(50, 92, 30) + P('M50 26 C22 20 14 50 20 66 C28 88 72 88 80 66 C86 50 78 20 50 26Z', '#EF4A3C') + P('M50 30 L40 20 L48 24 L50 14 L52 24 L60 20 L58 30 Q50 34 50 30Z', '#5FB35A', 2) + shine(32, 42, 6, 4, -40) + kawaii(50, 58, 0.85);
};
W.cucumber = function () {
  return shadow(50, 90, 36) + G(R(-40, -14, 80, 28, 14, '#5DB043') + Rf(-30, -9, 50, 5, 3, '#8BD17C') + Cf(-20, 4, 1.6, '#3E8A33') + Cf(0, 6, 1.6, '#3E8A33') + Cf(20, 2, 1.6, '#3E8A33') + Cf(-10, -2, 1.6, '#3E8A33'), 'translate(46 50) rotate(-25)') +
    C(78, 74, 12, '#5DB043') + Cf(78, 74, 9, '#D9F2B0') + Cf(78, 74, 2, '#B5E37A') + eyes(40, 52, 50, 2.4);
};

// ---- body ------------------------------------------------------------------
function bigFace(extra, o) { o = o || {}; return shadow(50, 96, 26) + headFace({ hair: o.hair || '#8B4A2B', hs: o.hs || 'short', face: o.face, skin: o.skin }, 50, 52, 34) + (extra || ''); }
function pointer(x, y) { return G(Pf('M0 0 L-9 -6 L-6 0 L-9 6Z', '#EF5350') + P('M0 0 L-9 -6 L-6 0 L-9 6Z', 'none', 1.6) + L(-6, 0, -18, 0, 3, '#EF5350'), 'translate(' + x + ' ' + y + ')'); }
function ring(x, y, r) { return C(x, y, r, 'none', 3).replace('stroke="' + O + '"', 'stroke="#EF5350"'); }
W.head = function () { return bigFace(ring(50, 50, 42)); };
W.face = function () { return bigFace('', { face: 'open' }) + sparkle(90, 16, 1.2) + sparkle(10, 22, 1); };
W.hair = function () { return shadow(50, 96, 26) + headFace({ hair: '#E8A23A', hs: 'curly' }, 50, 56, 28) + ring(50, 30, 24) + sparkle(84, 16, 1.2); };
W.eye = function () {
  return shadow(50, 90, 30) + P('M8 52 Q50 8 92 52 Q50 96 8 52Z', '#fff') + C(50, 52, 18, '#5FB7E8') + Cf(50, 52, 9, O) + Cf(55, 47, 4, '#fff') + P('M20 30 L14 22 M36 20 L34 10 M50 17 L50 7 M64 20 L66 10 M80 30 L86 22', 'none', 2.6);
};
W.ear = function () { return shadow(50, 94, 22) + P('M36 20 Q72 6 74 44 Q76 64 60 72 Q56 90 42 86 Q34 82 38 74', SKIN) + P('M48 34 Q62 28 62 44 Q62 54 54 58 Q50 62 52 68', 'none', 2.4) + P('M84 40 Q90 50 84 60 M90 34 Q100 50 90 66', 'none', 2); };
W.nose = function () { return bigFace(ring(50, 60, 12) + Ef(50, 62, 5, 3, '#E8B48C')); };
W.mouth = function () {
  return shadow(50, 90, 30) + P('M12 50 Q50 18 88 50 Q50 96 12 50Z', '#E2576A') + P('M20 52 Q50 44 80 52 Q50 84 20 52Z', '#8B2B3B', 2) + R(32, 46, 36, 9, 3, '#fff', 2) + E(50, 72, 14, 7, '#F28FA6', 0) + L(41, 46, 41, 55, 1.4) + L(50, 46, 50, 55, 1.4) + L(59, 46, 59, 55, 1.4);
};
W.teeth = function () {
  return shadow(50, 90, 30) + P('M14 40 Q50 22 86 40 Q90 72 50 78 Q10 72 14 40Z', '#E2576A') + R(24, 34, 52, 16, 6, '#fff') + L(37, 34, 37, 50, 1.6) + L(50, 34, 50, 50, 1.6) + L(63, 34, 63, 50, 1.6) +
    R(28, 56, 44, 12, 5, '#fff') + L(42, 56, 42, 68, 1.6) + L(58, 56, 58, 68, 1.6) + sparkle(82, 20, 1.3, '#7FCBF5') + sparkle(18, 18, 1, '#7FCBF5');
};
function handShape(col) { return P('M30 92 L30 56 Q30 50 26 46 L14 34 Q10 28 16 26 Q20 24 26 30 L32 38 L32 18 Q32 12 37 12 Q42 12 42 18 L42 40 L43 12 Q43 6 48 6 Q53 6 53 12 L53 40 L55 16 Q55 10 60 10 Q65 10 65 16 L64 42 L67 24 Q67 18 72 18 Q77 18 77 24 L74 60 Q72 74 66 80 L66 92Z', col || SKIN); }
W.hand = function () { return shadow(48, 96, 24) + handShape() + P('M38 70 Q48 76 58 70', 'none', 2); };
W.finger = function () { return shadow(50, 96, 22) + P('M34 92 L34 62 Q28 56 32 50 Q38 46 44 52 L44 14 Q44 6 51 6 Q58 6 58 14 L58 50 Q66 46 70 52 Q74 58 68 64 L66 92Z', SKIN) + E(51, 16, 4, 5, '#FFF0E6', 1.6) + ring(51, 22, 15); };
W.thumb = function () { return shadow(50, 96, 26) + P('M24 92 L24 54 Q24 46 32 44 L44 42 L46 18 Q46 8 55 8 Q64 10 62 22 L60 44 L74 44 Q84 46 82 56 L80 84 Q78 92 70 92Z', SKIN) + P('M60 44 L74 44 M58 58 L80 58 M58 70 L80 70', 'none', 2) + E(54, 18, 5, 6, '#FFF0E6', 1.6) + sparkle(84, 18, 1.3); };
W.foot = function () { return shadow(50, 92, 36) + P('M22 20 L46 20 L48 60 Q60 62 76 66 Q90 70 88 82 Q86 90 74 90 L26 90 Q16 90 16 78Z', SKIN) + C(78, 68, 4, '#FFF0E6', 1.6) + C(68, 64, 3.4, '#FFF0E6', 1.6) + C(60, 62, 3, '#FFF0E6', 1.6); };
W.toes = function () { return shadow(50, 92, 36) + P('M10 80 Q10 50 40 50 L74 50 Q92 50 92 68 Q92 84 76 86 L20 88 Q10 88 10 80Z', SKIN) + C(84, 54, 7, SKIN, 2) + C(72, 46, 6, SKIN, 2) + C(61, 44, 5.5, SKIN, 2) + C(51, 44, 5, SKIN, 2) + C(42, 46, 4.5, SKIN, 2) + ring(64, 48, 26); };
W.leg = function () { return shadow(50, 96, 26) + P('M36 6 L60 6 L60 56 Q60 66 56 74 L58 84 Q78 82 82 90 L82 94 L36 94 L38 70 Q34 60 36 50Z', SKIN) + R(32, 4, 32, 18, 4, '#3E6FB0') + P('M36 94 L82 94 Q80 84 58 84 L38 84Z', '#EF5350') + E(50, 58, 6, 4, '#FFE3D0', 0); };
W.arm = function () { return shadow(50, 96, 30) + P('M12 30 Q30 24 46 34 L60 46 Q66 34 74 30 Q80 24 86 30 Q90 36 84 44 L78 58 Q70 70 58 64 L40 52 Q24 46 14 46Z', SKIN) + R(4, 26, 18, 22, 6, '#F6A04D') + P('M66 40 Q72 40 74 48', 'none', 2); };
W.knee = function () { return shadow(50, 96, 26) + P('M20 10 L46 10 Q66 30 70 50 L74 92 L52 92 L48 62 Q40 46 22 36Z', SKIN) + R(14, 6, 36, 14, 4, '#3E6FB0') + C(56, 52, 9, '#FFE3D0', 0) + ring(56, 50, 14) + E(62, 92, 18, 5, '#EF5350'); };
W.tummy = function () { return shadow(50, 96, 26) + E(50, 58, 32, 34, SKIN) + Cf(50, 62, 2.6, '#C98B6A') + P('M44 62 Q50 68 56 62', 'none', 0) + R(18, 76, 64, 16, 8, '#3E6FB0') + P('M18 34 Q50 22 82 34 L82 44 Q50 34 18 44Z', '#F6A04D') + P(heartPath(50, 52, 0.3), '#F28FA6', 1.4); };
W.neck = function () { return shadow(50, 96, 26) + P('M14 96 Q14 74 34 70 L38 52 L62 52 L66 70 Q86 74 86 96Z', '#7CC36E') + R(38, 40, 24, 34, 8, SKIN) + headFace({ hair: '#8B4A2B', hs: 'short' }, 50, 30, 20) + ring(50, 58, 15); };
W.shoulders = function () { return shadow(50, 96, 30) + P('M8 94 Q6 62 30 58 L42 54 L58 54 L70 58 Q94 62 92 94Z', '#B48CE0') + R(43, 44, 14, 14, 4, SKIN) + headFace({ hair: '#E8A23A', hs: 'short' }, 50, 30, 18) + ring(24, 66, 12) + ring(76, 66, 12); };
W.chin = function () { return bigFace(ring(50, 82, 10)); };

// ---- numbers ----------------------------------------------------------------
var NUMCOL = ['#EF5350', '#F6A04D', '#F3C64B', '#7CC36E', '#5FB7E8', '#9B6FD0', '#F28FA6', '#6CC5D6', '#EE7F6B', '#8A9BE8'];
function numArt(n) {
  var col = NUMCOL[(n - 1) % 10], dots = '', i;
  var cols = n <= 5 ? n : (n <= 10 ? 5 : 10), rows = Math.ceil(n / cols), sz = n <= 10 ? 7 : 4.4, gap = n <= 10 ? 16 : 8.6;
  var y0 = 82 - (rows - 1) * gap * 0.5;
  for (i = 0; i < n; i++) {
    var c = i % cols, r = Math.floor(i / cols);
    var inRow = Math.min(cols, n - r * cols); var x = 50 + (c - (inRow - 1) / 2) * gap, y = y0 + r * gap;
    dots += Pf(star5(x, y, sz, sz * 0.45), (n > 10 && i >= 10) ? '#F6A04D' : '#FFD45C') + P(star5(x, y, sz, sz * 0.45), 'none', 1.4);
  }
  var fs = n >= 10 ? 46 : 56;
  return R(10, 6, 80, 62, 18, col, 2.6) + shine(26, 14, 10, 3, -10) + T(String(n), 50, n >= 10 ? 54 : 58, fs, '#fff', 4) + dots;
}
['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'].forEach(function (nm, i) {
  W[nm] = function () { return numArt(i + 1); };
});

// ===== 60-weather-adv-home.js
// ---- weather --------------------------------------------------------------
function sunArt(cx, cy, r, face) {
  var rays = '', i, a;
  for (i = 0; i < 12; i++) { a = i * 30 * Math.PI / 180; rays += L((cx + (r + 5) * Math.cos(a)).toFixed(1), (cy + (r + 5) * Math.sin(a)).toFixed(1), (cx + (r + 14) * Math.cos(a)).toFixed(1), (cy + (r + 14) * Math.sin(a)).toFixed(1), 4, '#F5B026'); }
  return rays + C(cx, cy, r, '#FFD45C') + shine(cx - r * 0.35, cy - r * 0.4, r * 0.3, r * 0.16, -30) + (face === false ? '' : kawaii(cx, cy, r / 26));
}
function drops(xs, y0, col) { var s = ''; xs.forEach(function (x, i) { var y = y0 + (i % 2) * 10; s += P('M' + x + ' ' + y + ' q-5 8 0 11 q5 -3 0 -11Z', col || '#5FB7E8', 2); }); return s; }
W.sun = function () { return sunArt(50, 50, 26); };
W.rain = function () { return cloud(50, 40, 1.2, '#C9D6E8') + eyes(43, 57, 38, 2.6) + P('M45 46 Q50 43 55 46', 'none', 2) + drops([26, 40, 54, 68, 80], 62); };
W.snow = function () {
  function flake(x, y, r) { return G(L(0, -r, 0, r, 2.4) + L(-r * 0.87, -r / 2, r * 0.87, r / 2, 2.4) + L(-r * 0.87, r / 2, r * 0.87, -r / 2, 2.4) + C(0, 0, r * 0.25, '#fff', 1.6), 'translate(' + x + ' ' + y + ')'); }
  return cloud(50, 30, 1.1, '#E6EEF8') + flake(26, 66, 9) + flake(52, 76, 11) + flake(76, 62, 8) + flake(38, 90, 6) + flake(68, 90, 6);
};
W.cloud = function () { return shadow(50, 82, 30) + cloud(50, 54, 1.35, '#fff') + kawaii(50, 56, 1); };
W.rainbow = function () {
  var cols = ['#EF5350', '#FF9A2E', '#FFD93D', '#5DB043', '#3E8EDE', '#9B5FD0'], s = '', i;
  for (i = 0; i < 6; i++) s += S('M' + (10 + i * 5.5) + ' 78 A' + (40 - i * 5.5) + ' ' + (40 - i * 5.5) + ' 0 0 1 ' + (90 - i * 5.5) + ' 78', cols[i], 6);
  return S('M10 78 A40 40 0 0 1 90 78', O, 1.6) + s + S('M43 78 A7 7 0 0 1 57 78', O, 1.6) + cloud(16, 78, 0.6, '#fff') + cloud(84, 78, 0.6, '#fff');
};
W.umbrella = function () {
  return shadow(50, 96, 22) + P('M8 50 Q10 14 50 12 Q90 14 92 50 Q84 44 76 50 Q68 44 60 50 Q52 44 44 50 Q36 44 28 50 Q20 44 12 50Z', '#F28FA6') + Pf('M44 14 Q30 30 28 50 Q36 44 44 50 Q46 30 50 13Z', '#FFD45C') + Pf('M56 14 Q70 30 72 50 Q64 44 56 50 Q54 30 50 13Z', '#5FB7E8') +
    P('M8 50 Q10 14 50 12 Q90 14 92 50 Q84 44 76 50 Q68 44 60 50 Q52 44 44 50 Q36 44 28 50 Q20 44 12 50Z', 'none') + L(50, 12, 50, 8, 3) + P('M50 50 L50 84 Q50 92 42 92 Q36 92 36 86', 'none', 3.6) + drops([20, 82], 6, '#7FCBF5');
};
W.hat = function () { return shadow(50, 90, 34) + P('M22 74 Q18 30 50 26 Q82 30 78 74Z', '#EF5350') + P('M30 40 L70 40 M26 54 L74 54', 'none', 0) + PL('28,46 34,40 40,46 46,40 52,46 58,40 64,46 70,40 76,46', 2, '#fff') + R(16, 68, 68, 16, 8, '#fff') + C(50, 22, 9, '#fff'); };
W.wind = function () { return S('M10 36 L60 36 Q74 36 74 26 Q74 16 64 16 Q56 16 56 24', O, 5) + S('M10 36 L60 36 Q74 36 74 26 Q74 16 64 16 Q56 16 56 24', '#B7E3F5', 2.5) + S('M6 54 L76 54 Q90 54 90 66 Q90 78 78 78 Q70 78 70 70', O, 5) + S('M6 54 L76 54 Q90 54 90 66 Q90 78 78 78 Q70 78 70 70', '#B7E3F5', 2.5) + S('M18 72 L48 72', O, 5) + S('M18 72 L48 72', '#B7E3F5', 2.5) + leaf(30, 22, 14, 20, '#7CC36E') + leaf(46, 86, 12, -30, '#F6A04D'); };
W.storm = function () { return cloud(50, 34, 1.3, '#8A94A8') + P('M50 46 L38 70 L50 70 L42 94 L66 62 L54 62 L62 46Z', '#FFD45C') + drops([22, 80], 56, '#5FB7E8') + P('M38 32 L44 36 M62 32 L56 36', 'none', 2.4) + P('M44 42 Q50 38 56 42', 'none', 2); };
W.lightning = function () { return shadow(50, 96, 18) + P('M58 4 L22 54 L46 54 L34 96 L80 38 L54 38 L66 4Z', '#FFD45C') + shine(52, 20, 3, 8, 30) + sparkle(84, 20, 1.3) + sparkle(16, 80, 1.2); };
W.fog = function () { return sunArt(50, 36, 16, false) + Rf(4, 34, 92, 66, 0, '#fff', 0.55) + S('M10 52 L90 52 M18 66 L82 66 M8 80 L74 80 M26 94 L92 94', '#B7C4D8', 6) + S('M10 52 L90 52 M18 66 L82 66 M8 80 L74 80 M26 94 L92 94', '#E6EEF8', 3); };
W.hot = function () { return sunArt(36, 34, 17) + R(40, 70, 20, 24, 8, '#EF5350') + R(44, 52, 12, 30, 6, '#fff') + Rf(47, 60, 6, 22, 3, '#EF5350') + C(50, 84, 9, '#EF5350') + drops([20, 80], 70, '#7FCBF5'); };
W.cold = function () {
  return shadow(50, 96, 24) + C(50, 50, 30, '#BFE3F7') + P('M20 46 Q50 34 80 46 L80 36 Q50 20 20 36Z', '#5FB7E8') + C(50, 20, 6, '#fff') + eyes(40, 60, 52, 3.4) + PL('38,66 44,62 50,66 56,62 62,66', 2.2) + R(20, 76, 60, 12, 6, '#EF5350') + R(58, 84, 12, 14, 4, '#EF5350') +
    sparkle(86, 20, 1.2, '#7FCBF5') + sparkle(12, 30, 1, '#7FCBF5');
};
W.snowman = function () { return shadow(50, 96, 26) + C(50, 72, 24, '#fff') + C(50, 36, 17, '#fff') + R(36, 10, 28, 8, 2, '#3B2F2A', 0) + R(40, -2, 20, 14, 2, '#3B2F2A', 0) + eyes(44, 56, 33, 2.4) + P('M50 38 L64 42 L50 42Z', '#FF8A2E', 1.8) + Cf(50, 64, 2.4, O) + Cf(50, 74, 2.4, O) + Cf(50, 84, 2.4, O) + R(34, 48, 32, 7, 3.5, '#EF5350') + L(28, 64, 10, 52, 2.6) + L(72, 64, 90, 52, 2.6); };
W.coat = function () { return shadow(50, 96, 30) + P('M30 14 L44 10 Q50 18 56 10 L70 14 L90 40 L80 50 L76 44 L76 92 L24 92 L24 44 L20 50 L10 40Z', '#F6A04D') + L(50, 18, 50, 92, 2) + C(44, 40, 3, '#fff', 1.6) + C(44, 56, 3, '#fff', 1.6) + C(44, 72, 3, '#fff', 1.6) + R(56, 60, 14, 10, 3, '#F6A04D', 2) + P('M44 10 L50 26 L56 10', 'none', 2); };
W.scarf = function () { return shadow(50, 96, 26) + P('M16 30 Q50 46 84 30 L84 44 Q50 60 16 44Z', '#EF5350') + P('M60 46 L58 90 L74 90 L76 44Z', '#EF5350') + S('M60 56 L76 56 M60 70 L76 70', '#fff', 3) + PL('58,90 58,96 M62,90 62,96 M66,90 66,96 M70,90 70,96 M74,90 74,96', 2.2) + S('M30 36 L30 48 M50 40 L50 52 M70 36 L70 48', '#fff', 3); };
W.boots = function () { function b(x) { return G(P('M0 0 L20 0 L20 40 Q36 42 38 52 L38 58 L-2 58 L-2 50Z', '#5FB7E8') + R(-3, 54, 42, 6, 3, '#3E6FB0', 2) + R(-2, -2, 24, 8, 3, '#fff', 2), 'translate(' + x + ' 28)'); } return shadow(50, 94, 40) + b(10) + b(52); };
W.gloves = function () { function g(x, col, flip) { return G(P('M-14 40 L-14 6 Q-14 0 -9 0 Q-4 0 -4 6 L-4 -8 Q-4 -14 1 -14 Q6 -14 6 -8 L6 2 Q8 -4 12 -2 Q16 0 14 8 L12 40Z', col) + R(-16, 36, 30, 12, 4, '#fff', 2) + P('M-22 22 Q-26 12 -18 10 L-14 14', col, 2), 'translate(' + x + ' 40)' + (flip ? ' scale(-1 1)' : '')); } return shadow(50, 94, 38) + g(30, '#B48CE0') + g(70, '#B48CE0', true); };
W.sunglasses = function () { return shadow(50, 88, 36) + R(8, 38, 36, 26, 12, '#3B2F2A') + R(56, 38, 36, 26, 12, '#3B2F2A') + P('M44 46 Q50 40 56 46', 'none', 3) + L(8, 44, 2, 36, 3) + L(92, 44, 98, 36, 3) + shine(18, 46, 6, 3, -20) + shine(66, 46, 6, 3, -20) + sunArt(84, 14, 8, false); };
W.puddle = function () { return E(50, 76, 42, 14, '#7FCBF5') + E(50, 76, 30, 8, 'none', 1.6) + E(50, 76, 16, 4, 'none', 1.4) + G(P('M0 0 L18 0 L18 22 Q30 24 30 32 L-2 32Z', '#FFD45C'), 'translate(34 34)') + drops([20, 80], 20, '#5FB7E8') + Pf('M18 66 q-4 -6 -10 -4 M82 64 q4 -6 10 -4', 'none'); };

// ---- adventure --------------------------------------------------------------
W.book = function () { return shadow(50, 92, 36) + P('M50 26 Q32 16 10 22 L10 82 Q32 76 50 86Z', '#5FB7E8') + P('M50 26 Q68 16 90 22 L90 82 Q68 76 50 86Z', '#7CC36E') + P('M16 30 Q32 26 44 32 L44 76 Q32 70 16 74Z', '#fff', 1.6) + P('M84 30 Q68 26 56 32 L56 76 Q68 70 84 74Z', '#fff', 1.6) + S('M22 40 L38 42 M22 50 L38 52 M22 60 L34 61 M62 42 L78 40 M62 52 L78 50 M62 62 L74 61', '#B7C4D8', 2); };
W.bag = function () { return shadow(50, 96, 30) + P('M36 24 Q36 8 50 8 Q64 8 64 24', 'none', 4) + R(18, 22, 64, 70, 16, '#EF5350') + R(28, 50, 44, 30, 8, '#F28A7E') + R(18, 22, 64, 22, 14, '#D84A44') + C(50, 42, 4, '#FFD45C', 2) + shine(28, 32, 6, 2.5); };
W.key = function () { return shadow(50, 92, 30) + C(30, 40, 20, '#FFC93C') + Cf(30, 40, 8, '#fff') + C(30, 40, 8, 'none', 2) + P('M48 36 L90 36 L90 46 L84 46 L84 56 L76 56 L76 46 L70 46 L70 54 L62 54 L62 46 L48 46Z', '#FFC93C') + shine(22, 30, 5, 2.5, -40); };
W.door = function () { return shadow(50, 96, 30) + R(22, 8, 56, 88, 6, '#C8915E') + R(30, 16, 40, 30, 4, '#D9A577', 2) + R(30, 52, 40, 36, 4, '#D9A577', 2) + C(64, 54, 4, '#FFD45C', 2) + R(18, 90, 64, 6, 2, '#8B5E3C', 2); };
W.box = function () { return shadow(50, 94, 38) + P('M12 38 L50 26 L88 38 L88 80 L50 92 L12 80Z', '#D9A066') + P('M12 38 L50 50 L88 38 M50 50 L50 92', 'none') + P('M12 38 L2 24 L40 12 L50 26Z', '#E8B884') + P('M88 38 L98 24 L60 12 L50 26Z', '#E8B884') + R(26, 58, 14, 10, 1, '#fff', 1.6); };
W.clock = function () { var t = '', i, a; for (i = 0; i < 12; i++) { a = i * 30 * Math.PI / 180; t += Cf((50 + 25 * Math.cos(a)).toFixed(1), (54 + 25 * Math.sin(a)).toFixed(1), i % 3 ? 1.6 : 2.6, O); } return shadow(50, 96, 28) + C(28, 16, 9, '#FFD45C') + C(72, 16, 9, '#FFD45C') + C(50, 54, 33, '#EF5350') + C(50, 54, 28, '#fff', 2) + t + L(50, 54, 50, 36, 3.4) + L(50, 54, 64, 60, 3) + Cf(50, 54, 3, O) + L(36, 86, 30, 94, 3) + L(64, 86, 70, 94, 3); };
W.phone = function () { return shadow(50, 96, 22) + R(28, 6, 44, 86, 10, '#3B2F2A', 2) + R(32, 14, 36, 64, 4, '#7FCBF5', 0) + C(50, 84, 3.4, '#888', 1.4) + Rf(36, 20, 12, 12, 3, '#FFD45C') + Rf(52, 20, 12, 12, 3, '#F28FA6') + Rf(36, 36, 12, 12, 3, '#7CC36E') + Rf(52, 36, 12, 12, 3, '#fff') + Rf(36, 52, 12, 12, 3, '#B48CE0') + Rf(52, 52, 12, 12, 3, '#F6A04D') + shine(38, 66, 5, 2); };
W.pencil = function () { return shadow(50, 92, 34) + G(R(-34, -8, 58, 16, 3, '#FFD45C') + Rf(-34, -8, 58, 5, 0, '#FFE58A') + R(-44, -8, 12, 16, 3, '#F28FA6') + R(-34, -8, 6, 16, 0, '#C3C9D3', 2) + P('M24 -8 L42 0 L24 8Z', '#F2C99A') + P('M36 -3 L42 0 L36 3Z', O, 1), 'translate(50 50) rotate(-30)'); };
W.present = function () { return shadow(50, 96, 36) + R(16, 42, 68, 50, 6, '#F28FA6') + R(10, 30, 80, 16, 5, '#F7A8C8') + R(44, 30, 12, 62, 0, '#FFD45C', 2) + P('M50 30 Q30 6 28 22 Q28 32 50 30 Q70 32 72 22 Q70 6 50 30Z', '#FFD45C'); };
W.map = function () { return shadow(50, 94, 38) + P('M8 24 L36 16 L64 24 L92 16 L92 80 L64 88 L36 80 L8 88Z', '#FFF1C9') + P('M36 16 L36 80 M64 24 L64 88', 'none', 1.8) + S('M18 70 Q30 56 42 62 Q56 70 60 52 Q64 40 76 40', '#EF5350', 2.4) + P('M72 34 L82 44 M82 34 L72 44', 'none', 3.2).replace('stroke="' + O + '"', 'stroke="#EF5350"') + Pf('M20 36 q6 -8 12 0 q-6 6 -12 0Z', '#7CC36E') + Pf('M46 34 q4 -6 8 0Z', '#5FB7E8'); };
W.treasure = function () { return shadow(50, 94, 40) + R(10, 46, 80, 44, 6, '#B5793F') + P('M10 48 Q10 20 50 20 Q90 20 90 48Z', '#C98B55') + R(10, 44, 80, 8, 2, '#FFC93C', 2) + R(44, 40, 12, 18, 3, '#FFC93C', 2) + Cf(50, 50, 2.4, O) + R(24, 48, 6, 42, 0, '#FFC93C', 1.6) + R(70, 48, 6, 42, 0, '#FFC93C', 1.6) + sparkle(20, 14, 1.4) + sparkle(80, 10, 1.2) + C(30, 18, 5, '#FFC93C', 1.6) + C(66, 16, 4, '#FFC93C', 1.6); };
W.torch = function () { return Pf('M60 30 L100 4 L100 60Z', '#FFE58A', 0.7) + shadow(40, 94, 30) + G(R(-34, -11, 50, 22, 6, '#5FB7E8') + P('M16 -14 L30 -18 L30 18 L16 14Z', '#C3C9D3') + E(30, 0, 4, 18, '#FFF6C2', 2) + R(-14, -14, 10, 6, 2, '#EF5350', 1.6), 'translate(40 50) rotate(-30)'); };
W.crown = function () { return shadow(50, 90, 36) + P('M14 80 L10 30 L32 50 L50 20 L68 50 L90 30 L86 80Z', '#FFC93C') + R(12, 74, 76, 12, 4, '#F5B026') + C(50, 60, 6, '#EF5350', 2) + C(28, 64, 4, '#5FB7E8', 2) + C(72, 64, 4, '#7CC36E', 2) + C(10, 28, 4, '#FFC93C', 2) + C(50, 18, 4, '#FFC93C', 2) + C(90, 28, 4, '#FFC93C', 2) + shine(30, 56, 4, 7, 20); };
W.castle = function () { function tw(x, w, h) { return R(x, 96 - h, w, h, 0, '#D6CFF0') + P('M' + (x - 3) + ' ' + (96 - h) + ' L' + (x + w / 2) + ' ' + (96 - h - 18) + ' L' + (x + w + 3) + ' ' + (96 - h) + 'Z', '#9B6FD0'); } return tw(8, 22, 60) + tw(70, 22, 60) + R(26, 44, 48, 52, 0, '#E6E0F8') + PL('26,44 26,36 34,36 34,44 42,44 42,36 50,36 50,44 58,44 58,36 66,36 66,44 74,44 74,36', 2.4) + P('M40 96 L40 74 Q50 62 60 74 L60 96Z', '#8B5E3C') + R(14, 54, 10, 12, 5, '#5FB7E8', 2) + R(76, 54, 10, 12, 5, '#5FB7E8', 2) + L(19, 18, 19, 6, 2) + Pf('M19 6 L30 9 L19 12Z', '#EF5350'); };
W.tent = function () { return shadow(50, 94, 42) + P('M6 88 L50 14 L94 88Z', '#7CC36E') + P('M50 14 L30 88 L70 88Z', '#5DB043') + P('M50 50 L40 88 L60 88Z', '#3B5E36') + L(50, 14, 50, 6, 3) + Pf('M50 6 L62 9 L50 12Z', '#FFD45C') + L(4, 92, 96, 92, 2.4); };
W.camera = function () { return shadow(50, 92, 38) + R(10, 30, 80, 56, 12, '#5C6B80') + R(30, 20, 26, 14, 4, '#5C6B80') + C(50, 58, 20, '#3B2F2A') + C(50, 58, 13, '#5FB7E8', 2) + shine(45, 52, 5, 3, -30) + R(70, 38, 12, 8, 3, '#FFD45C', 2) + R(14, 36, 10, 8, 3, '#EF5350', 2); };
W.bell = function () { return shadow(50, 94, 30) + C(50, 12, 5, '#FFC93C') + P('M50 16 Q26 18 26 50 Q26 66 14 76 L86 76 Q74 66 74 50 Q74 18 50 16Z', '#FFC93C') + C(50, 82, 8, '#F5B026') + shine(38, 34, 4, 9, 15) + P('M10 30 Q6 40 10 50 M90 30 Q94 40 90 50', 'none', 2.4); };
W.rope = function () { var d = 'M14 80 Q14 50 40 50 Q66 50 66 30 Q66 14 50 14 Q36 14 38 28 Q40 40 60 40 Q86 40 86 66 Q86 86 66 86'; return shadow(50, 94, 38) + S(d, O, 13) + S(d, '#D9A066', 8.5) + S(d, '#B5793F', 2) + PL('14,80 10,90 M14,80 18,90', 2); };
W.compass = function () { return shadow(50, 94, 30) + C(50, 52, 36, '#FFC93C') + C(50, 52, 29, '#fff', 2) + P('M50 26 L58 52 L50 52Z', '#EF5350', 1.6) + P('M50 26 L42 52 L50 52Z', '#F28A7E', 1.6) + P('M50 78 L42 52 L58 52Z', '#C3C9D3', 1.6) + Cf(50, 52, 3, O) + T('N', 50, 22, 9, O) + C(50, 12, 4, '#FFC93C', 2); };
W.ladder = function () { var r = '', i; for (i = 0; i < 6; i++) r += L(32, 18 + i * 14, 68, 18 + i * 14, 5); return shadow(50, 96, 30) + L(30, 4, 30, 96, 6) + L(70, 4, 70, 96, 6) + r + S('M30 4 L30 96 M70 4 L70 96', '#D9A066', 2.5); };

// ---- home -------------------------------------------------------------------
W.house = function () { return shadow(50, 96, 40) + R(18, 46, 64, 48, 2, '#FFE3B3') + P('M8 50 L50 12 L92 50Z', '#EF5350') + R(62, 18, 10, 20, 1, '#B5793F') + P('M40 94 L40 66 Q50 58 60 66 L60 94Z', '#8B5E3C') + R(24, 56, 12, 12, 2, '#7FCBF5', 2) + R(66, 56, 12, 12, 2, '#7FCBF5', 2) + Cf(56, 80, 1.6, '#FFD45C'); };
W.bed = function () { return shadow(50, 94, 42) + R(6, 34, 10, 58, 3, '#C8915E') + R(84, 50, 10, 42, 3, '#C8915E') + R(14, 58, 72, 22, 4, '#fff') + R(30, 52, 56, 28, 6, '#5FB7E8') + Cf(46, 64, 2, '#fff') + Cf(62, 70, 2, '#fff') + Cf(76, 62, 2, '#fff') + R(16, 46, 22, 14, 6, '#fff') + Rf(14, 80, 72, 4, 0, '#C8915E'); };
W.chair = function () { return shadow(50, 96, 30) + R(28, 8, 40, 46, 6, '#F6A04D') + R(36, 16, 24, 30, 4, '#FFC48A', 2) + R(22, 52, 54, 10, 4, '#F28A2E') + L(28, 62, 26, 94, 5) + L(70, 62, 72, 94, 5) + L(40, 62, 40, 86, 4) + L(58, 62, 58, 86, 4); };
W.table = function () { return shadow(50, 96, 40) + R(6, 40, 88, 12, 4, '#C8915E') + L(16, 52, 16, 92, 6) + L(84, 52, 84, 92, 6) + C(30, 32, 7, '#EF5350', 2) + R(56, 24, 14, 16, 3, '#5FB7E8', 2) + P('M70 28 Q78 28 76 36 L70 36', 'none', 2); };
W.window = function () { return R(14, 10, 72, 80, 6, '#fff') + R(20, 16, 60, 68, 2, '#BFE3F7', 2) + cloud(40, 34, 0.5, '#fff') + sunArt(64, 30, 7, false) + L(50, 16, 50, 84, 3) + L(20, 50, 80, 50, 3) + P('M14 10 Q4 50 10 90 L20 90 Q16 50 22 10Z', '#F28FA6', 2) + P('M86 10 Q96 50 90 90 L80 90 Q84 50 78 10Z', '#F28FA6', 2); };
W.cup = function () { return shadow(50, 94, 32) + P('M18 30 L74 30 L68 84 Q46 92 24 84Z', '#5FB7E8') + P('M72 40 Q92 40 88 58 Q84 70 68 68', 'none', 5) + E(46, 30, 28, 5, '#fff') + P(heartPath(46, 58, 0.45), '#fff', 2) + P('M34 20 Q30 12 34 4 M52 20 Q48 12 52 4', 'none', 2); };
W.spoon = function () { return shadow(50, 92, 30) + G(E(0, -26, 12, 16, '#C3C9D3') + shine(-4, -32, 4, 6, 0) + R(-4, -12, 8, 50, 4, '#C3C9D3'), 'translate(50 52) rotate(35)'); };
W.fork = function () { return shadow(50, 92, 30) + G(P('M-12 -42 L-12 -24 Q-12 -12 -4 -10 L-4 40 Q-4 44 0 44 Q4 44 4 40 L4 -10 Q12 -12 12 -24 L12 -42 L7 -42 L7 -24 L2 -24 L2 -42 L-2 -42 L-2 -24 L-7 -24 L-7 -42Z', '#C3C9D3'), 'translate(50 50) rotate(35)'); };
W.sofa = function () { return shadow(50, 94, 44) + R(14, 26, 72, 36, 10, '#B48CE0') + R(4, 44, 20, 38, 8, '#9B6FD0') + R(76, 44, 20, 38, 8, '#9B6FD0') + R(20, 54, 60, 24, 6, '#C9B8F0') + L(50, 54, 50, 78, 2) + L(14, 82, 14, 92, 4) + L(86, 82, 86, 92, 4) + R(28, 32, 16, 16, 4, '#FFD45C', 2); };
W.lamp = function () { return Pf('M30 44 L70 44 L86 92 L14 92Z', '#FFF6C2', 0.6) + shadow(50, 94, 22) + P('M30 12 L70 12 L80 44 L20 44Z', '#FFD45C') + L(50, 44, 50, 86, 4) + R(32, 84, 36, 8, 4, '#F6A04D') + L(60, 44, 60, 56, 1.8) + Cf(60, 58, 2.6, '#F6A04D'); };
W.plate = function () { return shadow(50, 88, 40) + E(50, 54, 44, 30, '#fff') + E(50, 54, 30, 19, '#EAF6FD', 2) + C(40, 50, 7, '#EF5350', 2) + leaf(54, 54, 14, -20, '#7CC36E') + C(60, 60, 5, '#FFD45C', 2); };
W.bath = function () { return shadow(50, 94, 44) + C(34, 30, 8, '#DFF1FB', 2) + C(56, 26, 10, '#DFF1FB', 2) + C(72, 34, 7, '#DFF1FB', 2) + P('M6 44 L94 44 L88 78 Q86 86 76 86 L24 86 Q14 86 12 78Z', '#fff') + Rf(10, 44, 80, 8, 0, '#7FCBF5') + L(4, 44, 96, 44, 4) + P('M84 44 L84 18 Q84 10 76 10 L70 10 L70 16', 'none', 3.4) + L(24, 86, 22, 94, 4) + L(76, 86, 78, 94, 4) + G(E(0, 0, 8, 6, '#FFD45C', 2) + C(6, -6, 5, '#FFD45C', 2) + P('M10 -6 L15 -5 L10 -3Z', '#FF8A2E', 1.4), 'translate(40 38)'); };
W.towel = function () { return shadow(50, 96, 30) + L(10, 16, 90, 16, 4) + P('M22 16 L78 16 L78 88 L22 88Z', '#F28FA6') + S('M22 70 L78 70 M22 78 L78 78', '#fff', 3) + P('M22 16 L78 16 L78 88 L22 88Z', 'none') + PL('24,88 24,94 M32,88 32,94 M40,88 40,94 M48,88 48,94 M56,88 56,94 M64,88 64,94 M72,88 72,94', 2); };
W.soap = function () { return shadow(50, 90, 36) + R(16, 46, 68, 36, 14, '#B5E3A5') + T('SOAP', 50, 70, 13, '#4E9A4E') + C(30, 32, 9, '#DFF1FB', 2) + C(50, 24, 12, '#DFF1FB', 2) + C(70, 34, 7, '#DFF1FB', 2) + shine(46, 18, 3, 2, -30) + shine(26, 28, 2, 1.4, -30); };
W.toothbrush = function () { return shadow(50, 92, 36) + G(R(-40, -6, 60, 12, 6, '#5FB7E8') + R(18, -10, 24, 10, 3, '#fff') + S('M20 -10 L20 -20 M24 -10 L24 -20 M28 -10 L28 -20 M32 -10 L32 -20 M36 -10 L36 -20 M40 -10 L40 -20', O, 2.4) + P('M16 -26 Q26 -34 36 -28 Q46 -30 44 -22 L16 -20Z', '#fff', 2), 'translate(46 60) rotate(-20)'); };
W.tv = function () { return shadow(50, 96, 38) + L(36, 14, 46, 24, 2.4) + L(64, 12, 54, 24, 2.4) + R(8, 24, 84, 58, 10, '#5C6B80') + R(16, 32, 68, 42, 6, '#7FCBF5', 2) + kawaii(50, 52, 0.9) + L(30, 82, 26, 94, 4) + L(70, 82, 74, 94, 4); };
W.fridge = function () { return shadow(50, 96, 28) + R(24, 4, 52, 90, 8, '#EAF6FD') + L(24, 36, 76, 36, 2.6) + L(32, 14, 32, 28, 4) + L(32, 46, 32, 64, 4) + C(60, 18, 4, '#EF5350', 1.6) + R(50, 50, 16, 12, 2, '#FFD45C', 1.6) + shine(66, 60, 3, 14) + R(28, 92, 8, 4, 1, '#C3C9D3', 1.4) + R(64, 92, 8, 4, 1, '#C3C9D3', 1.4); };
W.pillow = function () { return shadow(50, 88, 40) + P('M12 30 Q50 22 88 30 Q94 52 88 74 Q50 82 12 74 Q6 52 12 30Z', '#F7C9D6') + P('M12 30 L4 24 M88 30 L96 24 M12 74 L4 80 M88 74 L96 80', 'none', 2.6) + P('M40 52 Q44 56 48 52 M56 52 Q60 56 64 52', 'none', 2) + P('M30 14 l4 -6 l4 6 M66 12 l3 -4 l3 4', 'none', 0) + T('z', 76, 20, 12, '#9B6FD0') + T('z', 86, 10, 9, '#9B6FD0'); };
W.mirror = function () { return shadow(50, 96, 24) + E(50, 44, 30, 38, '#F6C26B') + E(50, 44, 23, 31, '#DFF1FB', 2) + P('M36 30 L48 22 M36 40 L58 24', 'none', 0) + S('M36 32 L50 20 M38 44 L60 26', '#fff', 4) + R(44, 82, 12, 12, 2, '#F6C26B'); };
W.kettle = function () { return shadow(50, 94, 34) + P('M22 88 Q14 56 30 38 L70 38 Q86 56 78 88Z', '#EF5350') + P('M22 54 L8 40 Q4 36 8 34 L12 34 L26 48', '#EF5350', 2.4) + P('M32 38 Q32 20 50 20 Q68 20 68 38', 'none', 4.5) + R(42, 30, 16, 8, 3, '#FFD45C', 2) + P('M50 14 Q44 6 50 0 M60 14 Q54 6 60 0', 'none', 2) + shine(36, 52, 4, 9, 10); };

// ===== 70-trans-ocean-nature.js
// ---- transport ---------------------------------------------------------------
function wheel(x, y, r) { return C(x, y, r, '#3B2F2A') + Cf(x, y, r * 0.45, '#C3C9D3'); }
function win(x, y, w, h) { return R(x, y, w, h, 3, '#BFE3F7', 2) + shine(x + w * 0.3, y + h * 0.3, w * 0.15, h * 0.15, -30); }
W.car = function () { return shadow(50, 90, 42) + P('M8 70 L8 56 Q8 48 18 46 L28 44 L38 28 Q42 24 50 24 L66 24 Q72 24 76 30 L84 44 Q94 46 94 56 L94 70Z', '#EF5350') + P('M42 30 L36 44 L56 44 L56 30Z', '#BFE3F7', 2) + P('M62 30 L62 44 L78 44 L70 30Z', '#BFE3F7', 2) + wheel(28, 72, 10) + wheel(74, 72, 10) + R(86, 52, 8, 6, 2, '#FFD45C', 1.6) + shine(22, 52, 6, 2); };
W.bus = function () { return shadow(50, 92, 44) + R(4, 22, 92, 56, 10, '#FFC93C') + win(12, 30, 16, 16) + win(32, 30, 16, 16) + win(52, 30, 16, 16) + R(74, 30, 14, 36, 3, '#BFE3F7', 2) + Rf(4, 56, 92, 4, 0, '#F6A04D') + wheel(24, 80, 9) + wheel(76, 80, 9) + R(88, 64, 8, 6, 2, '#fff', 1.6) + T('BUS', 32, 72, 10, '#fff', 0); };
W.train = function () { return shadow(50, 92, 44) + L(2, 92, 98, 92, 3) + R(40, 26, 50, 50, 6, '#5FB7E8') + win(50, 34, 30, 18) + R(8, 46, 36, 30, 4, '#EF5350') + R(14, 26, 12, 22, 2, '#3B2F2A', 0) + C(20, 20, 8, '#E6EEF8', 2) + C(30, 10, 6, '#E6EEF8', 2) + P('M8 76 L2 86 L12 86Z', '#FFD45C', 2) + wheel(22, 82, 8) + wheel(52, 82, 8) + wheel(76, 82, 8) + R(84, 50, 8, 6, 2, '#FFD45C', 1.6); };
W.plane = function () { return shadow(50, 92, 36) + P('M10 50 Q10 40 22 40 L80 40 Q96 42 96 50 Q96 58 80 60 L22 60 Q10 60 10 50Z', '#fff') + P('M40 50 L58 50 L46 82 L36 82Z', '#5FB7E8') + P('M44 42 L56 42 L46 18 L38 18Z', '#5FB7E8') + P('M14 44 L8 26 L20 26 L26 42Z', '#EF5350') + Cf(64, 48, 3, '#7FCBF5') + Cf(72, 48, 3, '#7FCBF5') + Cf(56, 48, 3, '#7FCBF5') + P('M84 44 Q92 46 94 50 L84 50Z', '#7FCBF5', 1.6); };
W.boat = function () { return S('M2 86 Q14 80 26 86 Q38 92 50 86 Q62 80 74 86 Q86 92 98 86', '#5FB7E8', 4) + P('M10 64 L90 64 L76 84 L24 84Z', '#EF5350') + L(50, 64, 50, 10, 3) + P('M52 12 L84 58 L52 58Z', '#fff') + P('M48 18 L22 58 L48 58Z', '#FFD45C') + Rf(16, 70, 68, 4, 0, '#fff') ; };
W.bike = function () { return shadow(50, 92, 44) + C(24, 66, 18, 'none', 4) + C(76, 66, 18, 'none', 4) + Cf(24, 66, 3, O) + Cf(76, 66, 3, O) + PL('24,66 42,42 68,42 76,66', 3.6, '#EF5350') + PL('42,42 52,66 68,42', 3.6, '#EF5350') + PL('24,66 52,66', 3.6, '#EF5350') + L(40, 36, 44, 42, 3) + R(32, 32, 14, 5, 2.5, '#3B2F2A', 0) + L(68, 42, 64, 28, 3) + L(58, 28, 70, 28, 3.4); };
W.lorry = function () { return shadow(50, 92, 46) + R(4, 26, 60, 50, 4, '#7CC36E') + P('M66 40 L84 40 L96 56 L96 76 L66 76Z', '#F6A04D') + P('M72 44 L84 44 L92 56 L72 56Z', '#BFE3F7', 2) + wheel(20, 80, 9) + wheel(46, 80, 9) + wheel(80, 80, 9) + S('M12 40 L56 40 M12 52 L56 52', '#5DB043', 2); };
W.taxi = function () { return W.car().replace(/#EF5350/g, '#FFC93C') + R(42, 14, 20, 10, 3, '#fff') + T('TAXI', 52, 22, 7, O) + PL('14,62 90,62', 0) + Rf(10, 58, 84, 5, 0, '#3B2F2A', 0.8); };
W.ship = function () { return S('M2 88 Q14 82 26 88 Q38 94 50 88 Q62 82 74 88 Q86 94 98 88', '#5FB7E8', 4) + P('M4 58 L96 58 L84 84 L14 84Z', '#3E6FB0') + R(22, 40, 56, 18, 3, '#fff') + Cf(32, 49, 3, '#7FCBF5') + Cf(44, 49, 3, '#7FCBF5') + Cf(56, 49, 3, '#7FCBF5') + Cf(68, 49, 3, '#7FCBF5') + R(34, 24, 12, 16, 2, '#EF5350') + R(54, 24, 12, 16, 2, '#EF5350') + Rf(34, 24, 12, 4, 0, '#3B2F2A') + Rf(54, 24, 12, 4, 0, '#3B2F2A') + C(46, 14, 6, '#E6EEF8', 2) + Rf(4, 66, 92, 4, 0, '#fff'); };
W.helicopter = function () { return shadow(50, 94, 34) + L(14, 14, 86, 14, 4) + L(50, 14, 50, 26, 4) + P('M20 54 Q20 28 46 28 Q74 28 74 54 Q74 72 48 72 Q20 72 20 54Z', '#F6A04D') + P('M72 46 L94 40 L94 50 L72 56Z', '#F6A04D') + C(93, 42, 6, 'none', 2) + P('M28 50 Q28 34 46 34 L46 52Z', '#BFE3F7', 2) + L(30, 72, 30, 84, 3) + L(62, 72, 62, 84, 3) + L(20, 84, 72, 84, 4); };
W.rocket = function () { return Pf('M40 82 Q50 104 60 82Z', '#FF8A2E') + Pf('M44 82 Q50 96 56 82Z', '#FFD45C') + P('M50 4 Q74 26 70 74 L30 74 Q26 26 50 4Z', '#fff') + P('M50 4 Q62 14 66 26 L34 26 Q38 14 50 4Z', '#EF5350') + C(50, 42, 9, '#5FB7E8') + shine(47, 39, 3, 2) + P('M30 56 L14 76 L30 74Z', '#EF5350') + P('M70 56 L86 76 L70 74Z', '#EF5350') + R(40, 74, 20, 8, 2, '#C3C9D3') + sparkle(14, 20, 1.2) + sparkle(86, 34, 1); };
W.tractor = function () { return shadow(50, 92, 44) + R(8, 46, 54, 24, 4, '#5DB043') + R(44, 18, 26, 36, 3, '#5DB043') + R(48, 24, 18, 18, 2, '#BFE3F7', 2) + L(18, 46, 18, 26, 4) + C(70, 70, 22, '#3B2F2A') + Cf(70, 70, 10, '#FFC93C') + C(20, 78, 12, '#3B2F2A') + Cf(20, 78, 5, '#FFC93C') + R(4, 54, 10, 8, 2, '#FFD45C', 1.6); };
W.scooter = function () { return shadow(50, 92, 40) + C(18, 80, 9, '#3B2F2A') + Cf(18, 80, 4, '#C3C9D3') + C(82, 80, 9, '#3B2F2A') + Cf(82, 80, 4, '#C3C9D3') + R(16, 70, 60, 7, 3, '#5FB7E8') + L(76, 74, 68, 14, 4.5) + L(58, 14, 78, 14, 5) + S('M68 14 L76 74', '#5FB7E8', 2); };
W.motorbike = function () { return shadow(50, 92, 44) + C(20, 72, 14, '#3B2F2A') + Cf(20, 72, 6, '#C3C9D3') + C(80, 72, 14, '#3B2F2A') + Cf(80, 72, 6, '#C3C9D3') + P('M20 72 L36 50 L66 50 L80 72', 'none', 4) + P('M32 52 Q36 38 52 40 L66 40 Q74 42 72 52Z', '#EF5350') + R(36, 34, 22, 7, 3.5, '#3B2F2A', 0) + L(70, 44, 78, 28, 4) + L(72, 28, 86, 28, 4) + C(84, 44, 4, '#FFD45C', 1.6); };
W.fireengine = function () { return shadow(50, 92, 46) + R(4, 34, 70, 42, 4, '#E53935') + P('M74 46 L90 46 Q96 48 96 56 L96 76 L74 76Z', '#E53935') + R(78, 50, 12, 12, 2, '#BFE3F7', 2) + L(8, 26, 62, 18, 4) + L(8, 32, 62, 24, 4) + L(16, 25, 16, 31, 2.4) + L(28, 23, 28, 29, 2.4) + L(40, 21, 40, 27, 2.4) + L(52, 19, 52, 25, 2.4) + R(70, 26, 10, 8, 3, '#5FB7E8', 2) + wheel(22, 80, 9) + wheel(54, 80, 9) + wheel(84, 80, 8) + Rf(4, 58, 70, 4, 0, '#fff'); };
W.ambulance = function () { return shadow(50, 92, 46) + R(4, 30, 64, 46, 5, '#fff') + P('M68 42 L86 42 Q96 46 96 58 L96 76 L68 76Z', '#fff') + R(72, 46, 12, 12, 2, '#BFE3F7', 2) + Rf(30, 42, 10, 26, 1, '#E53935') + Rf(22, 50, 26, 10, 1, '#E53935') + R(28, 22, 14, 8, 3, '#5FB7E8', 2) + Rf(4, 64, 92, 4, 0, '#E53935') + wheel(22, 80, 9) + wheel(80, 80, 9); };
W.policecar = function () { return W.car().replace(/#EF5350/g, '#3E6FB0') + Rf(10, 56, 82, 6, 0, '#fff') + R(44, 14, 8, 10, 2, '#EF5350') + R(52, 14, 8, 10, 2, '#5FB7E8') + T('POLICE', 50, 62, 6, '#3E6FB0'); };
W.van = function () { return shadow(50, 92, 44) + P('M4 74 L4 30 Q4 22 12 22 L66 22 Q72 22 76 28 L94 50 L96 74Z', '#B48CE0') + P('M70 30 L86 50 L70 50Z', '#BFE3F7', 2) + R(12, 30, 20, 16, 3, '#BFE3F7', 2) + L(62, 30, 62, 72, 2) + wheel(24, 78, 10) + wheel(78, 78, 10) + R(88, 58, 8, 6, 2, '#FFD45C', 1.6); };
W.submarine = function () { return Rf(0, 0, 100, 100, 0, '#DFF1FB', 0.5) + C(84, 20, 4, '#fff', 1.6) + C(90, 10, 3, '#fff', 1.4) + P('M10 60 Q10 40 34 40 L74 40 Q94 42 94 60 Q94 78 74 80 L34 80 Q10 80 10 60Z', '#FFC93C') + R(40, 24, 22, 18, 4, '#FFC93C') + L(54, 24, 54, 10, 3) + L(54, 10, 64, 10, 3) + C(36, 60, 7, '#7FCBF5') + C(56, 60, 7, '#7FCBF5') + C(76, 60, 7, '#7FCBF5') + P('M10 60 L2 48 L2 72Z', '#F6A04D'); };
W.airballoon = function () { return P('M50 6 C22 6 16 32 26 50 C34 62 42 66 44 72 L56 72 C58 66 66 62 74 50 C84 32 78 6 50 6Z', '#EF5350') + Pf('M50 6 C40 6 36 32 40 50 C42 62 46 66 47 72 L53 72 C54 66 58 62 60 50 C64 32 60 6 50 6Z', '#FFD45C') + P('M50 6 C22 6 16 32 26 50 C34 62 42 66 44 72 L56 72 C58 66 66 62 74 50 C84 32 78 6 50 6Z', 'none') + L(44, 72, 42, 82, 1.8) + L(56, 72, 58, 82, 1.8) + R(40, 82, 20, 12, 3, '#C8915E') + cloud(16, 82, 0.4, '#fff') + cloud(86, 30, 0.35, '#fff'); };

// ---- ocean -----------------------------------------------------------------
function waterBg() { return Rf(0, 0, 100, 100, 18, '#DCEEFB', 0.65); }
function bub(x, y, r) { return C(x, y, r, '#fff', 1.4); }
W.sea = function () { return Rf(4, 30, 92, 64, 14, '#4FA3E0') + S('M4 44 Q16 36 28 44 Q40 52 52 44 Q64 36 76 44 Q88 52 96 44', '#fff', 3) + S('M4 62 Q16 54 28 62 Q40 70 52 62 Q64 54 76 62 Q88 70 96 62', '#9ED3F5', 3) + R(4, 30, 92, 64, 14, 'none') + sunArt(76, 16, 8, false) + cloud(28, 18, 0.45, '#fff'); };
W.whale = function () { return S('M50 20 Q44 8 36 10 M50 20 Q56 8 64 10 M50 20 L50 6', '#5FB7E8', 3) + shadow(50, 92, 40) + P('M8 60 Q8 30 46 28 Q76 28 82 52 L94 40 Q98 52 92 64 Q98 74 94 82 L80 70 Q70 86 42 86 Q8 86 8 60Z', '#5B8DEF') + P('M12 68 Q30 80 56 76 Q72 72 78 66 Q70 84 42 84 Q16 84 12 68Z', '#DFEBFF', 0) + eyes(26, 26, 54, 3.4) + P('M14 64 Q22 70 32 66', 'none', 2.2) + blush(34, 34, 62, 3) + shine(36, 38, 8, 3, -15); };
W.dolphin = function () { return S('M4 88 Q16 82 28 88 Q40 94 52 88', '#5FB7E8', 3) + P('M14 70 Q20 30 60 26 Q80 26 90 36 L80 40 Q84 52 70 60 Q60 68 42 70 L36 84 L28 72 Q18 74 14 70Z', '#7FA8D8') + P('M54 26 L50 12 L66 26Z', '#7FA8D8') + P('M90 36 Q96 38 98 42 L86 42Z', '#7FA8D8', 2) + eyes(74, 74, 36, 2.8) + P('M80 44 Q84 46 88 44', 'none', 1.8) + P('M24 66 Q46 64 64 54', 'none', 0) + shine(46, 36, 8, 3, -20) + bub(20, 30, 3) + bub(28, 20, 2); };
W.shark = function () { return waterBg() + P('M6 58 Q20 36 54 36 Q82 38 94 54 Q80 70 50 70 Q22 70 6 58Z', '#8A9BB0') + P('M10 60 Q40 70 90 56 Q76 70 50 70 Q22 70 10 60Z', '#fff', 0) + P('M44 38 L54 14 L64 38Z', '#8A9BB0') + P('M6 58 L0 40 L16 52 M6 58 L0 76 L16 64', '#8A9BB0') + eyes(78, 78, 48, 2.8) + PL('64,60 68,56 72,60 76,56 80,60', 1.8) + P('M56 46 L56 54 M60 46 L60 54', 'none', 1.6); };
W.octopus = function () { var t = '', i; for (i = 0; i < 6; i++) { var x = 22 + i * 11.2; t += S('M' + x + ' 56 Q' + (x - 6) + ' 74 ' + (x + (i % 2 ? 6 : -6)) + ' 90', O, 11) + S('M' + x + ' 56 Q' + (x - 6) + ' 74 ' + (x + (i % 2 ? 6 : -6)) + ' 90', '#B48CE0', 7); } return shadow(50, 96, 34) + t + C(50, 40, 28, '#B48CE0') + Rf(24, 48, 52, 12, 0, '#B48CE0') + kawaii(50, 42, 1) + Cf(36, 24, 3, '#9B6FD0') + Cf(64, 26, 2.4, '#9B6FD0') + shine(40, 24, 7, 3, -25); };
W.crab = function () { return shadow(50, 94, 38) + L(20, 72, 8, 86, 3.4) + L(28, 76, 20, 92, 3.4) + L(80, 72, 92, 86, 3.4) + L(72, 76, 80, 92, 3.4) + L(28, 54, 16, 34, 4) + L(72, 54, 84, 34, 4) + P('M8 30 Q4 14 16 12 Q24 12 22 22 L14 22 Q14 28 22 28 Q20 36 8 30Z', '#EF5350') + P('M92 30 Q96 14 84 12 Q76 12 78 22 L86 22 Q86 28 78 28 Q80 36 92 30Z', '#EF5350') + E(50, 66, 30, 20, '#EF5350') + L(42, 46, 40, 36, 2.4) + L(58, 46, 60, 36, 2.4) + C(40, 34, 5, '#fff', 2) + C(60, 34, 5, '#fff', 2) + Cf(40, 34, 2.4, O) + Cf(60, 34, 2.4, O) + smile(50, 68, 5); };
W.turtle = function () { return shadow(50, 92, 40) + E(84, 58, 10, 8, '#8BD17C') + eyes(86, 86, 55, 2.2) + E(24, 82, 8, 5, '#8BD17C') + E(70, 82, 8, 5, '#8BD17C') + E(12, 66, 6, 4, '#8BD17C') + P('M14 72 Q14 30 50 30 Q86 30 86 72Z', '#5DB043') + P('M50 30 L50 72 M30 40 L38 54 L30 72 M70 40 L62 54 L70 72 M38 54 L62 54', 'none', 2) + R(10, 70, 80, 8, 4, '#C8E89A') + shine(36, 38, 8, 3, -20); };
W.penguin = function () { return shadow(50, 96, 26) + E(50, 56, 28, 36, '#3B3F52') + E(50, 62, 19, 28, '#fff', 0) + E(22, 58, 6, 18, '#3B3F52') + E(78, 58, 6, 18, '#3B3F52') + eyes(42, 58, 40, 3) + P('M45 46 L55 46 L50 54Z', '#FF9F43', 1.8) + E(40, 92, 8, 4, '#FF9F43') + E(60, 92, 8, 4, '#FF9F43') + blush(36, 64, 50, 3) + shine(38, 28, 6, 3, -20); };
W.shell = function () { var r = '', i; for (i = -3; i <= 3; i++) r += L(50, 84, 50 + i * 11, 24 + Math.abs(i) * 5, 2); return shadow(50, 94, 34) + P('M50 84 L18 44 Q20 16 50 14 Q80 16 82 44Z', '#F7C9D6') + r + P('M40 84 L60 84 L56 92 L44 92Z', '#F28FA6') + P('M50 84 L18 44 Q20 16 50 14 Q80 16 82 44Z', 'none'); };
W.starfish = function () { return shadow(50, 94, 32) + P(star5(50, 54, 42, 20), '#FF9A5C') + Cf(50, 28, 2, '#FFD08A') + Cf(28, 48, 2, '#FFD08A') + Cf(72, 48, 2, '#FFD08A') + Cf(36, 74, 2, '#FFD08A') + Cf(64, 74, 2, '#FFD08A') + kawaii(50, 54, 0.75); };
W.jellyfish = function () { var t = '', i; for (i = 0; i < 5; i++) { var x = 28 + i * 11; t += S('M' + x + ' 54 Q' + (x + 6) + ' 66 ' + x + ' 78 Q' + (x - 6) + ' 88 ' + x + ' 96', '#C9A8F0', 3.4); } return waterBg() + t + P('M14 56 Q14 14 50 14 Q86 14 86 56 Q78 50 70 56 Q62 50 54 56 Q46 50 38 56 Q30 50 22 56Z', '#E6B8F0') + kawaii(50, 38, 0.9) + shine(36, 26, 7, 3, -25); };
W.seahorse = function () { return waterBg() + P('M46 14 Q66 10 66 28 Q66 40 56 44 Q70 52 66 68 Q62 86 46 86 Q36 86 38 78 Q40 72 48 74 Q56 74 54 62 Q50 50 40 46 Q30 40 32 30 L18 30 Q14 26 18 22 L34 22 Q38 16 46 14Z', '#FFC93C') + PL('64,20 72,22 66,26 74,30 66,34 72,40', 2) + eyes(48, 48, 24, 3) + P('M48 54 L54 50 M50 62 L56 60 M48 70 L54 70', 'none', 1.6) + bub(80, 60, 4) + bub(84, 48, 2.6); };
W.seal = function () { return shadow(50, 92, 40) + P('M14 76 Q4 50 30 36 Q48 26 62 40 Q80 58 92 62 Q98 70 88 76 Q80 82 60 82 L24 82 Q14 82 14 76Z', '#A9B4C2') + P('M58 78 L70 92 L78 80Z', '#A9B4C2') + E(26, 70, 8, 4, '#A9B4C2') + eyes(30, 46, 46, 3) + Cf(38, 54, 2.6, O) + L(30, 56, 22, 54, 1.4) + L(46, 56, 54, 54, 1.4) + C(36, 14, 9, '#EF5350') + P('M28 12 Q36 18 44 12', 'none', 1.6).replace('stroke="' + O + '"', 'stroke="#fff"'); };
W.wave = function () { return P('M4 92 L4 60 Q10 30 40 24 Q70 20 82 40 Q88 52 78 58 Q68 62 64 52 Q62 42 52 44 Q40 48 44 62 Q48 78 66 78 L96 78 L96 92Z', '#4FA3E0') + S('M20 60 Q24 40 44 34', '#fff', 3) + Pf('M72 48 q4 -8 8 -2 q-2 6 -8 2Z', '#fff') + bub(86, 20, 3) + bub(92, 30, 2); };
W.beach = function () { return Rf(0, 0, 100, 56, 0, '#BFE3F7') + sunArt(80, 18, 8, false) + Pf('M0 56 Q50 48 100 56 L100 70 L0 70Z', '#4FA3E0') + Pf('M0 68 Q50 58 100 70 L100 100 L0 100Z', '#FFE3A0') + L(30, 92, 38, 46, 2.6) + P('M14 52 Q36 26 62 46Z', '#EF5350', 2) + Pf('M28 40 Q36 30 44 40Z', '#fff') + C(72, 84, 6, '#5FB7E8', 2) + R(52, 78, 10, 10, 2, '#FFD45C', 1.6); };
W.sand = function () { var g = '', i; for (i = 0; i < 18; i++) g += Cf(14 + (i * 41) % 74, 66 + (i * 17) % 22, 1.3, '#C9A25A'); return P('M4 92 L4 72 Q20 56 40 62 Q60 50 80 60 Q92 64 96 72 L96 92Z', '#F2D08A') + g + P('M30 58 L30 36 L46 36 L46 44', 'none', 0) + P('M26 62 L28 40 L44 40 L46 62Z', '#EF5350') + P('M44 44 Q56 40 56 52', 'none', 3) + L(64, 62, 78, 30, 3) + P('M74 28 L86 26 L84 38 L76 36Z', '#5FB7E8', 2) + G(P(star5(0, 0, 8, 4), '#FF9A5C', 1.8), 'translate(16 76)'); };
W.island = function () { return Rf(4, 4, 92, 92, 18, '#BFE3F7') + sunArt(78, 22, 8, false) + Pf('M4 70 L96 70 L96 96 L4 96Z', '#4FA3E0') + E(50, 72, 34, 10, '#FFE3A0') + S('M50 70 Q46 44 54 24', O, 6) + S('M50 70 Q46 44 54 24', '#B5793F', 3) + leaf(54, 24, 22, -150, '#5DB043') + leaf(54, 24, 22, -30, '#5DB043') + leaf(54, 24, 20, -100, '#7CC36E') + leaf(54, 24, 18, 20, '#7CC36E') + C(52, 30, 3.4, '#8B5E3C', 1.6) + C(58, 30, 3.4, '#8B5E3C', 1.6); };
W.lobster = function () { return shadow(50, 96, 26) + P('M42 30 L30 6 M58 30 L70 6', 'none', 2) + P('M38 36 Q22 30 18 18 Q14 6 24 8 L28 18 L34 12 Q38 20 40 30Z', '#E53935') + P('M62 36 Q78 30 82 18 Q86 6 76 8 L72 18 L66 12 Q62 20 60 30Z', '#E53935') + E(50, 44, 14, 16, '#E53935') + R(40, 56, 20, 9, 4, '#E53935') + R(41, 64, 18, 8, 4, '#E53935') + R(42, 71, 16, 8, 4, '#E53935') + P('M38 78 L50 94 L62 78Z', '#E53935') + eyes(44, 56, 40, 2.6) + L(36, 48, 26, 56, 2.6) + L(64, 48, 74, 56, 2.6); };
W.coral = function () { var d = 'M50 92 L50 50 M50 70 Q34 64 32 44 M32 54 Q20 50 20 34 M50 60 Q66 56 68 38 M68 48 Q80 44 82 28 M50 50 Q46 34 50 20'; return waterBg() + S(d, O, 11) + S(d, '#FF8A8A', 7) + Pf('M24 92 Q50 84 76 92Z', '#F2D08A') + bub(80, 70, 3) + bub(20, 70, 2.4) + G(P(star5(0, 0, 6, 3), '#FFD45C', 1.6), 'translate(32 86)'); };
W.seaweed = function () { function sw(x, h, col) { var d = 'M' + x + ' 94 Q' + (x - 10) + ' ' + (94 - h * 0.3) + ' ' + x + ' ' + (94 - h * 0.55) + ' Q' + (x + 10) + ' ' + (94 - h * 0.8) + ' ' + x + ' ' + (94 - h); return S(d, O, 10) + S(d, col, 6); } return waterBg() + sw(28, 64, '#5DB043') + sw(50, 82, '#7CC36E') + sw(72, 58, '#4CA64C') + Pf('M10 94 Q50 84 90 94Z', '#F2D08A') + bub(62, 22, 3) + bub(68, 12, 2); };

// ---- nature ----------------------------------------------------------------
function treeArt(x, y, s) { return G(R(-6, 0, 12, 34, 3, '#A66E44') + C(0, -12, 20, '#5DB043') + C(-16, -2, 14, '#5DB043') + C(16, -2, 14, '#5DB043') + Cf(0, -4, 18, '#5DB043') + shine(-8, -22, 6, 3, -25), 'translate(' + x + ' ' + y + ') scale(' + s + ')'); }
function flowerArt(x, y, s, col) { var p = '', i, a; for (i = 0; i < 6; i++) { a = i * 60 * Math.PI / 180; p += C((10 * Math.cos(a)).toFixed(1), (-30 + 10 * Math.sin(a)).toFixed(1), 8, col || '#F28FA6'); } return G(S('M0 -22 Q-2 0 0 30', O, 6) + S('M0 -22 Q-2 0 0 30', '#5DB043', 3) + leaf(0, 10, 16, -30, '#7CC36E') + leaf(0, 16, 14, -150, '#7CC36E') + p + C(0, -30, 7, '#FFD45C') + kawaii(0, -31, 0.4), 'translate(' + x + ' ' + y + ') scale(' + s + ')'); }
W.tree = function () { return shadow(50, 94, 30) + treeArt(50, 58, 1.35) + C(40, 36, 3, '#EF5350', 1.6) + C(62, 44, 3, '#EF5350', 1.6) + C(52, 26, 3, '#EF5350', 1.6); };
W.flower = function () { return shadow(50, 94, 22) + flowerArt(50, 62, 1.35); };
W.grass = function () { var g = '', i; for (i = 0; i < 9; i++) { var x = 12 + i * 9.5, h = 34 + (i % 3) * 12; g += P('M' + (x - 5) + ' 92 Q' + (x - 2) + ' ' + (92 - h * 0.6) + ' ' + (x + (i % 2 ? 4 : -4)) + ' ' + (92 - h) + ' Q' + (x + 2) + ' ' + (92 - h * 0.5) + ' ' + (x + 5) + ' 92Z', i % 2 ? '#7CC36E' : '#5DB043', 2); } return shadow(50, 94, 42) + g + flowerArt(78, 72, 0.45, '#FFD45C'); };
W.leaf = function () { return shadow(50, 92, 26) + G(P('M0 0 Q30 -34 70 -6 Q34 26 0 0Z', '#7CC36E') + S('M0 0 Q36 -6 62 -6 M24 -4 L34 -16 M38 -6 L48 -18 M24 -4 L36 6 M40 -6 L50 4', '#4E9A3E', 2), 'translate(18 66) rotate(-25)') + S('M18 66 L10 78', O, 3) + kawaii(52, 46, 0.6); };
W.moon = function () { return P('M62 10 Q24 14 22 52 Q24 88 62 92 Q36 80 36 52 Q36 24 62 10Z', '#FFE070') + P('M62 10 Q76 30 76 52 Q76 74 62 92 Q36 80 36 52 Q36 24 62 10Z', '#FFE070', 0).slice(0, 0) + Cf(32, 40, 3, '#F5C242') + Cf(30, 64, 4, '#F5C242') + P('M30 50 Q34 54 38 50', 'none', 2) + Cf(34, 46, 1.8, O) + sparkle(76, 30, 1.4, '#FFD45C') + sparkle(86, 62, 1.1, '#FFD45C') + sparkle(66, 82, 0.9, '#FFD45C'); };
W.star = function () { return shadow(50, 94, 28) + P(star5(50, 54, 42, 19), '#FFD45C') + shine(38, 40, 6, 3, -30) + kawaii(50, 56, 0.85) + sparkle(88, 14, 1.2) + sparkle(12, 20, 0.9); };
W.butterfly = function () { return P('M50 48 Q30 10 12 20 Q4 30 18 46 Q4 58 16 72 Q30 80 50 56Z', '#B48CE0') + P('M50 48 Q70 10 88 20 Q96 30 82 46 Q96 58 84 72 Q70 80 50 56Z', '#F28FA6') + Cf(26, 32, 5, '#FFD45C') + Cf(74, 32, 5, '#FFD45C') + Cf(26, 62, 4, '#fff') + Cf(74, 62, 4, '#fff') + E(50, 54, 5, 20, '#5C4A42') + P('M48 36 Q42 22 36 20 M52 36 Q58 22 64 20', 'none', 2) + eyes(48, 52, 42, 1.3); };
W.sky = function () { return Rf(4, 4, 92, 92, 18, '#9ED3F5') + R(4, 4, 92, 92, 18, 'none') + sunArt(74, 30, 10, false) + cloud(34, 36, 0.7, '#fff') + cloud(56, 70, 0.6, '#fff') + G(P('M0 0 Q4 -4 8 0 Q12 -4 16 0', 'none', 2), 'translate(20 62)') + G(P('M0 0 Q3 -3 6 0 Q9 -3 12 0', 'none', 2), 'translate(70 52)'); };
W.mountain = function () { return shadow(50, 94, 44) + P('M2 90 L36 30 L54 56 L66 40 L98 90Z', '#8A9BB0') + P('M36 30 L28 44 L34 42 L38 48 L44 40Z', '#fff', 2) + P('M66 40 L60 50 L66 48 L72 50Z', '#fff', 2) + Pf('M2 90 L36 30 L30 90Z', '#6F7F96', 0.4) + sunArt(84, 16, 7, false); };
W.river = function () { return Rf(4, 4, 92, 92, 18, '#B5E3A5') + R(4, 4, 92, 92, 18, 'none') + P('M40 4 Q30 30 50 50 Q70 70 56 96 L80 96 Q92 70 72 48 Q52 28 62 4Z', '#5FB7E8', 2) + S('M52 30 Q58 36 60 40 M64 66 Q70 72 70 78', '#fff', 2.4) + treeArt(20, 54, 0.6) + flowerArt(86, 40, 0.35, '#FFD45C'); };
W.rock = function () { return shadow(50, 90, 42) + P('M10 84 Q8 56 30 44 Q44 30 64 38 Q86 44 92 70 Q94 84 84 86Z', '#A0A4AB') + P('M30 50 Q40 46 46 52 M62 46 Q72 50 74 58', 'none', 2) + shine(34, 50, 8, 3, -15) + kawaii(56, 66, 0.8) + leaf(14, 86, 12, -60); };
W.bee = function () { return shadow(50, 94, 26) + E(38, 30, 14, 10, '#DFF1FB', 2) + E(62, 30, 14, 10, '#DFF1FB', 2) + E(50, 58, 30, 24, '#FFD45C') + Pf('M34 38 Q30 58 34 78 L44 81 Q40 58 44 35Z', O) + Pf('M56 35 Q60 58 56 81 L66 78 Q70 58 66 38Z', O) + E(50, 58, 30, 24, 'none') + P('M80 58 L92 58 L80 62Z', O, 1.6) + C(24, 52, 12, '#FFD45C').slice(0, 0) + eyes(24, 24, 54, 0).slice(0, 0) + Cf(30, 52, 3, O) + Cf(31, 51, 1, '#fff') + P('M24 60 Q28 63 32 60', 'none', 1.8) + P('M34 36 Q28 24 22 22 M40 34 Q38 22 32 16', 'none', 1.8); };
W.ant = function () { return shadow(50, 90, 40) + L(30, 64, 22, 84, 2.4) + L(46, 66, 46, 86, 2.4) + L(62, 64, 70, 84, 2.4) + L(30, 64, 16, 76, 2.4).slice(0, 0) + C(74, 58, 16, '#8B3A2A') + C(46, 60, 10, '#8B3A2A') + C(22, 52, 12, '#8B3A2A') + eyes(18, 26, 50, 2.6) + P('M18 42 Q12 28 6 26 M26 42 Q30 28 36 24', 'none', 2) + smile(22, 57, 3, 1.6); };
W.ladybird = function () { return shadow(50, 92, 36) + C(50, 30, 13, '#3B2F2A') + P('M44 20 Q38 10 32 10 M56 20 Q62 10 68 10', 'none', 2) + E(50, 58, 34, 30, '#EF5350') + L(50, 30, 50, 88, 2.4) + Cf(34, 50, 6, O) + Cf(66, 50, 6, O) + Cf(36, 72, 5, O) + Cf(64, 72, 5, O) + Cf(50, 58, 3, O).slice(0, 0) + Cf(45, 28, 3, '#fff') + Cf(55, 28, 3, '#fff') + Cf(45.5, 28.5, 1.5, O) + Cf(55.5, 28.5, 1.5, O) + shine(36, 40, 6, 3, -30); };
W.spider = function () { var l = '', i; for (i = 0; i < 4; i++) { l += P('M40 ' + (52 + i * 6) + ' Q22 ' + (40 + i * 10) + ' 10 ' + (60 + i * 10), 'none', 2.6) + P('M60 ' + (52 + i * 6) + ' Q78 ' + (40 + i * 10) + ' 90 ' + (60 + i * 10), 'none', 2.6); } return L(50, 0, 50, 40, 1.4) + l + C(50, 62, 18, '#5C4A6E') + C(50, 42, 12, '#5C4A6E') + kawaii(50, 43, 0.7) + shine(44, 56, 5, 3, -30); };
W.snail = function () { return shadow(50, 92, 40) + P('M8 84 Q8 70 22 70 L80 70 Q94 72 92 84Z', '#F2C99A') + P('M20 72 Q14 48 16 30 Q18 20 26 22', 'none', 0) + L(20, 72, 14, 44, 3).slice(0, 0) + P('M18 70 Q12 50 16 40', 'none', 6) + S('M18 70 Q12 50 16 40', '#F2C99A', 2.5) + L(14, 40, 10, 28, 2) + L(18, 40, 22, 28, 2) + Cf(10, 27, 2.4, O) + Cf(22, 27, 2.4, O) + C(58, 50, 24, '#F6A04D') + S('M58 50 m-4 0 a4 4 0 1 1 8 0 a9 9 0 1 1 -16 0 a14 14 0 1 1 26 0 a18 18 0 1 1 -34 2', O, 2.4) + smile(18, 58, 3, 1.6).slice(0, 0); };
W.mushroom = function () { return shadow(50, 94, 26) + P('M36 52 L34 88 Q50 94 66 88 L64 52Z', '#FFF3E3') + eyes(44, 56, 72, 2.6) + smile(50, 78, 3, 1.8) + P('M8 56 Q8 14 50 12 Q92 14 92 56 Q50 64 8 56Z', '#EF5350') + Cf(30, 34, 6, '#fff') + Cf(58, 26, 7, '#fff') + Cf(74, 44, 5, '#fff') + Cf(44, 48, 4, '#fff'); };
W.owl = function () { return shadow(50, 96, 26) + P('M22 26 L18 8 L34 18Z', '#A66E44') + P('M78 26 L82 8 L66 18Z', '#A66E44') + E(50, 56, 32, 38, '#A66E44') + E(50, 66, 20, 24, '#E8C49F', 0) + PL('40,62 44,66 48,62', 1.6) + PL('52,62 56,66 60,62', 1.6) + PL('44,72 48,76 52,72 56,76', 1.6) + C(36, 38, 12, '#fff') + C(64, 38, 12, '#fff') + Cf(37, 38, 6, O) + Cf(63, 38, 6, O) + Cf(39, 36, 2, '#fff') + Cf(65, 36, 2, '#fff') + P('M46 48 L54 48 L50 56Z', '#FFB347', 1.8) + E(20, 58, 6, 16, '#8B5A33') + E(80, 58, 6, 16, '#8B5A33') + PL('40,94 42,88 44,94', 2) + PL('56,94 58,88 60,94', 2); };
W.nest = function () { return shadow(50, 92, 42) + C(36, 52, 10, '#DFF1FB') + C(52, 48, 11, '#DFF1FB') + C(66, 54, 9, '#DFF1FB') + P('M8 56 Q12 88 50 88 Q88 88 92 56 Q50 66 8 56Z', '#C8915E') + S('M14 64 Q50 76 86 64 M18 74 Q50 84 82 74 M24 60 L36 82 M76 60 L64 82 M50 66 L50 86', '#8B5E3C', 2) + Cf(48, 44, 1.6, '#7FA8D8') + Cf(56, 50, 1.6, '#7FA8D8'); };
W.worm = function () { var d = 'M14 76 Q24 56 36 72 Q48 88 60 70 Q70 54 80 60'; return shadow(48, 90, 40) + S(d, O, 15) + S(d, '#F7A8B8', 10.5) + C(82, 54, 11, '#F7A8B8') + eyes(78, 87, 52, 2.4) + smile(83, 58, 3, 1.6) + S('M30 64 L32 70 M46 76 L48 82 M62 66 L64 72', '#E57A92', 2) + Pf('M0 92 Q50 84 100 92 L100 100 L0 100Z', '#B5793F', 0.5); };

// ===== 75-actions-phrases.js
// ---- actions (child figure in poses) --------------------------------------------
var KID = { hair: '#5B3A24', hs: 'spiky', top: '#F6A04D', bottom: '#3E6FB0' };
function kid(o) { var k = {}, p; for (p in KID) k[p] = KID[p]; for (p in o) k[p] = o[p]; return figure(k); }
function motion(x, y, flip) { var s = flip ? -1 : 1; return S('M' + x + ' ' + y + ' l' + (-10 * s) + ' 0 M' + x + ' ' + (y + 8) + ' l' + (-14 * s) + ' 0 M' + x + ' ' + (y + 16) + ' l' + (-8 * s) + ' 0', '#B7C4D8', 3); }
function note(x, y, s) { return G(Cf(0, 0, 4, O) + L(3.6, 0, 3.6, -14, 2.2) + P('M3.6 -14 Q10 -12 10 -6', 'none', 2.2), 'translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')'); }
function bubble(x, y, w, h, txt, fs) { return P('M' + x + ' ' + y + ' h' + w + ' a6 6 0 0 1 6 6 v' + (h - 12) + ' a6 6 0 0 1 -6 6 h-' + (w - 14) + ' l-8 8 l1 -8 h-' + 7 + ' a6 6 0 0 1 -6 -6 v-' + (h - 12) + ' a6 6 0 0 1 6 -6Z', '#fff', 2.2) + T(txt, x + w / 2 + 3, y + h / 2 + fs * 0.36, fs, O); }
W.run = function () { return shadow(54, 96, 22) + motion(24, 40) + G(kid({ arms: { l: [[12, -60], [10, -10]], r: [[12, 70], [10, 150]] }, legs: { l: [[12, -45], [11, -100]], r: [[12, 45], [11, 0]] } }), 'translate(6 0)'); };
W.jump = function () { return shadow(50, 96, 14) + G(kid({ face: 'open', arms: { l: [[13, -150], [11, -170]], r: [[13, 150], [11, 170]] }, legs: { l: [[11, -40], [10, 20]], r: [[11, 40], [10, -20]] } }), 'translate(0 -4) scale(.94) translate(3 0)') + S('M30 92 Q34 86 38 92 M62 92 Q66 86 70 92', '#B7C4D8', 2.4); };
W.walk = function () { return shadow(50, 96, 22) + kid({ arms: { l: [[13, -30], [11, -15]], r: [[13, 30], [11, 50]] }, legs: { l: [[22, -20]], r: [[22, 20]] } }) + S('M8 96 l10 0 M82 96 l10 0', '#B7C4D8', 2.4); };
W.swim = function () { return Rf(0, 52, 100, 48, 14, '#7FCBF5') + G(kid({ arms: { l: [[13, -140], [11, -160]], r: [[13, 70], [10, 80]] }, hs: 'short', hair: '#5B3A24' }), 'translate(0 8)') + Pf('M0 60 Q12 54 24 60 Q36 66 48 60 Q60 54 72 60 Q84 66 100 60 L100 100 L0 100Z', '#5FB7E8', 0.85) + S('M0 60 Q12 54 24 60 Q36 66 48 60 Q60 54 72 60 Q84 66 100 60', '#fff', 3) + bub(86, 40, 3) + bub(92, 32, 2); };
W.eat = function () { return shadow(50, 96, 22) + kid({ face: 'open', arms: { l: [[13, -20], [11, -10]], r: [[13, 20], [22.5, 200.8]] } }) + G(W.apple(), 'translate(50 22) scale(.2)'); };
W.drink = function () { return shadow(50, 96, 22) + kid({ face: 'none', arms: { l: [[13, -20], [11, -10]], r: [[13, 20], [22.5, 200.8]] } }) + G(P('M0 0 L14 0 L12 18 L2 18Z', '#EAF6FD', 2) + Rf(2, 6, 10, 11, 0, '#7FCBF5'), 'translate(54 24) rotate(-25)'); };
W.sleep = function () { return shadow(50, 94, 42) + R(6, 40, 10, 52, 3, '#C8915E') + R(84, 52, 10, 40, 3, '#C8915E') + R(14, 60, 72, 20, 4, '#fff') + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'sleep' }, 30, 52, 12) + R(36, 54, 50, 26, 6, '#5FB7E8') + Cf(50, 66, 2, '#fff') + Cf(66, 72, 2, '#fff') + T('Z', 58, 32, 14, '#9B6FD0', 2) + T('z', 72, 20, 11, '#9B6FD0', 2) + T('z', 82, 10, 8, '#9B6FD0', 2); };
W.dance = function () { return shadow(50, 96, 22) + kid({ face: 'open', top: '#B48CE0', arms: { l: [[13, -130], [11, -100]], r: [[13, 60], [11, 20]] }, legs: { l: [[22, -10]], r: [[12, 60], [11, -10]] } }) + note(16, 30) + note(84, 22, 0.8) + note(86, 64, 0.7); };
W.clap = function () { return shadow(50, 96, 22) + kid({ face: 'open', arms: { l: [[10, -12], [19.8, 135]], r: [[10, 12], [19.8, -135]] } }) + S('M38 36 l-6 -6 M62 36 l6 -6 M50 30 l0 -6', '#F6A04D', 0) + sparkle(36, 38, 0.9) + sparkle(64, 38, 0.9) + S('M40 40 l-8 -4 M60 40 l8 -4', '#FFB347', 2.4); };
W.sing = function () { return shadow(50, 96, 22) + kid({ face: 'sing', top: '#F28FA6', arms: { l: [[13, -20], [11, -10]], r: [[13, 30], [16, 190]] } }) + C(58, 40, 4, '#5C6B80', 1.8) + note(16, 26) + note(84, 18, 0.8) + note(88, 52, 0.7); };
W.read = function () { return shadow(50, 96, 22) + kid({ top: '#7CC36E', arms: { l: [[12, -10], [12, 60]], r: [[12, 10], [12, -60]] } }) + P('M50 52 Q40 46 30 50 L30 70 Q40 66 50 72Z', '#fff') + P('M50 52 Q60 46 70 50 L70 70 Q60 66 50 72Z', '#fff') + S('M34 56 L46 58 M34 62 L46 64 M54 58 L66 56 M54 64 L66 62', '#B7C4D8', 1.6) + R(29, 49, 42, 24, 2, 'none', 0); };
W.write = function () { return shadow(50, 96, 36) + G(kid({ arms: { l: [[13, -20], [11, 30]], r: [[13, 30], [14, 70]] } }), 'translate(-14 0)') + R(52, 58, 40, 30, 3, '#fff') + S('M58 66 L86 66 M58 74 L80 74', '#B7C4D8', 2) + S('M58 82 Q62 78 66 82 T74 82', '#3E8EDE', 2) + G(R(-2, -14, 4, 18, 1, '#FFD45C', 1.6) + P('M-2 4 L0 8 L2 4Z', O, 1), 'translate(70 70) rotate(30)'); };
W.draw = function () { return shadow(50, 96, 40) + L(62, 34, 56, 94, 3) + L(88, 34, 94, 94, 3) + R(56, 18, 38, 44, 3, '#fff') + sunArt(70, 32, 5, false) + Pf('M58 58 Q74 44 92 58Z', '#7CC36E') + G(kid({ arms: { l: [[13, -20], [11, -10]], r: [[13, 60], [12, 130]] } }), 'translate(-14 0)') + G(L(0, 0, 0, -12, 2.4) + Cf(0, -13, 2.6, '#EF5350'), 'translate(54 32) rotate(30)'); };
W.sit = function () { return shadow(50, 96, 34) + R(30, 16, 8, 50, 3, '#C8915E') + R(30, 60, 46, 8, 3, '#F6A04D') + L(34, 68, 34, 94, 4) + L(72, 68, 72, 94, 4) + G(kid({ arms: { l: [[13, -10], [11, 10]], r: [[13, 30], [11, 30]] }, legs: { l: [[12, 80], [14, 0]], r: [[12, 85], [14, 5]] } }), 'translate(4 -8)') + S('M86 30 L86 52 M80 46 L86 54 L92 46', '#5FB7E8', 4); };
W.stand = function () { return shadow(50, 96, 34) + R(70, 54, 24, 8, 3, '#F6A04D') + L(74, 62, 74, 94, 4) + L(90, 62, 90, 94, 4) + R(88, 22, 6, 34, 3, '#C8915E') + G(kid({}), 'translate(-12 0)') + S('M62 54 L62 20 M56 26 L62 18 L68 26', '#7CC36E', 4); };
W.wave_hi = function () { return shadow(50, 96, 22) + kid({ face: 'open', arms: { l: [[13, -20], [11, -10]], r: [[13, 120], [12, 170]] } }) + S('M78 10 Q86 16 84 26 M84 6 Q94 14 92 28', '#F6A04D', 2.6); };
W.cry = function () { return shadow(50, 96, 26) + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'cry' }, 50, 58, 28) + Pf('M24 62 q-6 12 -2 20 q6 -6 2 -20Z', '#7FCBF5') + Pf('M76 62 q6 12 2 20 q-6 -6 -2 -20Z', '#7FCBF5'); };
W.laugh = function () { return shadow(50, 96, 26) + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'laugh' }, 50, 58, 28) + T('ha', 16, 22, 14, '#F6A04D', 2.4) + T('ha!', 82, 16, 14, '#F6A04D', 2.4); };
W.play = function () { return shadow(50, 96, 34) + G(kid({ face: 'open', top: '#5FB7E8', arms: { l: [[13, -50], [11, -30]], r: [[13, 40], [11, 60]] }, legs: { l: [[22, -6]], r: [[12, 70], [11, 40]] } }), 'translate(-12 0)') + G(W.ball(), 'translate(66 66) scale(.28)') + motion(64, 70); };
W.climb = function () { var r = '', i; for (i = 0; i < 7; i++) r += L(62, 8 + i * 13, 92, 8 + i * 13, 4); return L(62, 2, 62, 98, 5) + L(92, 2, 92, 98, 5) + r + G(kid({ arms: { l: [[12, -120], [10, -160]], r: [[12, 140], [12, 130]] }, legs: { l: [[12, -20], [12, 10]], r: [[12, 50], [10, -20]] } }), 'translate(16 4) scale(.9)'); };

// ---- phrases (small scenes) ---------------------------------------------------
W.hello = function () { return shadow(50, 96, 22) + kid({ face: 'open', top: '#5FB7E8', arms: { l: [[13, -20], [11, -10]], r: [[13, 120], [12, 170]] } }) + S('M78 10 Q86 16 84 26 M84 6 Q94 14 92 28', '#F6A04D', 2.6) + bubble(4, 4, 30, 18, 'Hi!', 11); };
W.goodbye = function () { return shadow(40, 96, 22) + R(72, 20, 26, 76, 3, '#C8915E') + C(78, 60, 2.4, '#FFD45C', 1.4) + G(kid({ face: 'smile', top: '#7CC36E', arms: { l: [[13, -120], [12, -170]], r: [[13, 20], [11, 10]] }, extraBack: R(56, 46, 14, 22, 4, '#EF5350') }), 'translate(-8 0)') + S('M12 8 Q4 14 6 24 M6 4 Q-2 12 0 26', '#F6A04D', 2.6); };
W.thankyou = function () { return shadow(50, 96, 30) + G(kid({ face: 'open', top: '#F28FA6', arms: { l: [[13, 20], [10, 80]], r: [[13, -20], [10, -80]] } }), 'translate(-14 0)') + G(W.present(), 'translate(36 42) scale(.36)') + P(heartPath(80, 20, 0.5), '#EF5350', 2) + sparkle(90, 40, 1); };
W.please = function () { return shadow(50, 96, 22) + kid({ face: 'smile', top: '#B48CE0', arms: { l: [[10, -12], [19.8, 135]], r: [[10, 12], [19.8, -135]] } }) + P(heartPath(80, 20, 0.45), '#F28FA6', 2) + P(heartPath(20, 26, 0.35), '#F28FA6', 2); };
W.yes = function () { return shadow(50, 94, 30) + C(50, 50, 38, '#8BD17C') + S('M30 52 L44 66 L72 36', O, 11) + S('M30 52 L44 66 L72 36', '#fff', 6) + shine(30, 26, 8, 3, -30); };
W.no = function () { return shadow(50, 94, 30) + C(50, 50, 38, '#FF8A80') + S('M34 34 L66 66 M66 34 L34 66', O, 11) + S('M34 34 L66 66 M66 34 L34 66', '#fff', 6) + shine(30, 26, 8, 3, -30); };
W.goodmorning = function () { return Rf(4, 4, 92, 92, 18, '#FFE9B8') + sunArt(50, 62, 18) + Pf('M4 70 Q30 56 52 70 Q74 82 96 66 L96 96 L4 96Z', '#8BD17C') + P('M4 70 Q30 56 52 70 Q74 82 96 66', 'none', 2.4) + R(4, 4, 92, 92, 18, 'none') + cloud(22, 20, 0.4, '#fff') + G(P('M0 0 Q4 -4 8 0 Q12 -4 16 0', 'none', 2), 'translate(70 18)'); };
W.goodnight = function () { return Rf(4, 4, 92, 92, 18, '#3E4A7A') + G(W.moon(), 'translate(44 6) scale(.5)') + sparkle(20, 20, 1.2) + sparkle(36, 40, 0.8) + sparkle(84, 72, 0.9) + R(14, 64, 72, 26, 8, '#fff') + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'sleep' }, 32, 62, 11) + R(42, 60, 44, 30, 8, '#F28FA6') + T('z', 56, 46, 12, '#FFD45C') + T('z', 66, 36, 9, '#FFD45C'); };
W.howareyou = function () { return shadow(50, 96, 40) + G(kid({ top: '#5FB7E8', face: 'open' }), 'translate(-14 14) scale(.82)') + G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#7CC36E' }), 'translate(34 14) scale(.82)') + bubble(6, 2, 34, 20, '?', 16) + T('🙂', 0, 0, 1).slice(0, 0); };
W.imfine = function () { return shadow(50, 96, 22) + kid({ face: 'open', top: '#7CC36E', arms: { l: [[13, -20], [11, -10]], r: [[13, 100], [8, 175]] } }) + G(P('M0 10 L0 -2 Q0 -6 4 -6 L6 -6 L6 -16 Q6 -20 10 -20 Q13 -20 13 -16 L12 -6 L18 -6 Q22 -6 22 -2 L20 10Z', SKIN, 2), 'translate(70 30) scale(.8)') + sparkle(90, 12, 1.2); };
W.whatsyourname = function () { return shadow(50, 96, 22) + kid({ face: 'open', top: '#F6A04D' }) + R(40, 50, 20, 12, 3, '#fff', 2) + T('?', 50, 60, 10, O) + bubble(62, 4, 30, 20, '?', 16); };
W.letsplay = function () { return shadow(50, 96, 40) + G(kid({ face: 'open', arms: { l: [[13, -130], [11, -160]], r: [[13, 40], [11, 20]] } }), 'translate(-18 10) scale(.8)') + G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#F28FA6', face: 'open', arms: { l: [[13, -40], [11, -20]], r: [[13, 130], [11, 160]] } }), 'translate(38 10) scale(.8)') + G(W.ball(), 'translate(38 64) scale(.26)'); };
W.comehere = function () { return shadow(40, 96, 22) + G(kid({ face: 'open', arms: { l: [[13, -20], [11, -10]], r: [[13, 80], [10, 160]] } }), 'translate(-14 0)') + S('M92 56 L62 56 M70 48 L62 56 L70 64', '#7CC36E', 5); };
W.sitdown = function () { return W.sit(); };
W.imhappy = function () { return shadow(50, 96, 26) + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'laugh' }, 50, 58, 28) + sparkle(14, 18, 1.4) + sparkle(86, 16, 1.2) + P(heartPath(86, 82, 0.35), '#F28FA6', 1.8) + P(heartPath(14, 82, 0.3), '#F28FA6', 1.8); };
W.imhungry = function () { return shadow(50, 96, 34) + G(kid({ face: 'open', top: '#F6A04D', arms: { l: [[12, -10], [12, 60]], r: [[12, 10], [12, -60]] } }), 'translate(-14 0)') + E(76, 76, 20, 8, '#fff') + E(76, 76, 12, 4, '#EAF6FD', 1.6) + L(54, 70, 58, 86, 2.4) + L(96, 70, 94, 86, 2.4) + S('M34 58 q4 -3 8 0 q4 3 8 0', '#EF5350', 0) + bubble(58, 4, 34, 20, '...', 14); };
W.iseeacat = function () { return G(W.eye(), 'translate(0 18) scale(.5)') + S('M50 44 L58 44 M54 40 L58 44 L54 48', '#B7C4D8', 3) + G(W.cat(), 'translate(48 14) scale(.55)'); };
W.ilikeapples = function () { return P(heartPath(26, 46, 0.9), '#F28FA6') + G(W.apple(), 'translate(44 12) scale(.6)') + G(W.apple(), 'translate(60 52) scale(.4)'); };
W.itsred = function () { return G(W.red(), 'translate(-4 4) scale(.62)') + G(W.ball().replace(/#5FB7E8|#FFD45C|#7CC36E|#fff/g, '#EF5350'), 'translate(48 34) scale(.52)') + S('M40 30 L56 42', '#B7C4D8', 0); };
W.iloveyou = function () { return shadow(50, 96, 40) + G(figure({ hair: '#8B4A2B', hs: 'long', dress: '#F28FA6', arms: { l: [[13, -20], [11, -10]], r: [[13, 40], [12, 80]] } }), 'translate(-6 0) scale(.95)') + G(kid({ face: 'open', arms: { l: [[12, -70], [10, -90]], r: [[13, 20], [11, 10]] } }), 'translate(44 30) scale(.62)') + P(heartPath(50, 10, 0.4), '#EF5350', 1.8) + P(heartPath(84, 22, 0.3), '#EF5350', 1.8); };

// ===== 80-places.js
// ---- stickers -----------------------------------------------------------------
function stickerBase(bg, inner, ring) {
  return Cf(50, 53, 45, '#3B2F2A', 0.12) + C(50, 50, 45, '#fff', 2.4) + Cf(50, 50, 39, bg) + C(50, 50, 39, 'none', 0).slice(0, 0) + inner +
    S('M18 30 A36 36 0 0 1 40 13', '#fff', 3).replace('stroke="#fff"', 'stroke="#fff" opacity=".7"') + (ring ? C(50, 50, 39, 'none', 2) : '');
}
function inS(fn, s, dx, dy) { s = s || 0.66; return G(fn(), 'translate(' + (50 - 50 * s + (dx || 0)) + ' ' + (50 - 50 * s + (dy || 0)) + ') scale(' + s + ')'); }
function stickerFallback(id) { return stickerBase('#FFE7C7', T('★', 50, 64, 40, '#FFD45C', 3)); }
function trophy(s) { return G(P('M30 16 L70 16 L68 44 Q66 60 50 62 Q34 60 32 44Z', '#FFC93C') + P('M30 22 Q16 22 18 34 Q20 44 32 44', 'none', 4) + P('M70 22 Q84 22 82 34 Q80 44 68 44', 'none', 4) + R(44, 62, 12, 12, 2, '#FFC93C') + R(32, 74, 36, 12, 4, '#F5B026') + Pf(star5(50, 36, 9, 4), '#fff', 0.85) + shine(38, 26, 3, 8, 10), s); }
STK.happy_tiger = function () { return stickerBase('#FFE7C7', inS(W.tiger, 0.7, 0, 2)) + sparkle(80, 22, 1.2); };
STK.little_apple = function () { return stickerBase('#E3F5DA', inS(W.apple, 0.68)); };
STK.happy_banana = function () { return stickerBase('#FFF4D2', inS(W.banana, 0.7)); };
STK.super_cat = function () { return stickerBase('#DFF1FB', P('M30 64 Q20 86 36 90 L64 90 Q80 86 70 64Z', '#EF5350', 2) + inS(W.cat, 0.6, 0, -4) + Pf(star5(50, 80, 5, 2.2), '#FFD45C')); };
STK.butterfly = function () { return stickerBase('#EFE4FB', inS(W.butterfly, 0.7)); };
STK.sunny = function () { return stickerBase('#DFF1FB', inS(W.sun, 0.64)); };
STK.rainbow = function () { return stickerBase('#FDE4EA', inS(W.rainbow, 0.72, 0, 6)); };
STK.dinosaur = function () { return stickerBase('#E3F5DA', P('M20 74 Q18 56 34 52 L52 50 Q56 28 70 26 Q84 26 84 38 Q84 46 74 46 L70 46 L70 60 Q72 74 62 80 L60 88 L52 88 L52 80 L40 80 L40 88 L32 88 L32 80 Q24 80 20 74Z', '#8BD17C') + PL('36,52 40,44 44,52 48,44 52,50', 2) + Cf(76, 34, 2.4, O) + P('M74 40 Q78 42 82 40', 'none', 1.8) + Cf(44, 64, 3, '#5DB043') + Cf(56, 60, 2.4, '#5DB043')); };
STK.little_star = function () { return stickerBase('#ECE9FB', inS(W.star, 0.68)); };
STK.teddy_bear = function () { return stickerBase('#FDE6DE', inS(W.teddy, 0.68)); };
STK.explorer = function () { return stickerBase('#F8EBD7', inS(W.compass, 0.62)) + sparkle(80, 24, 1); };
STK.gold_medal = function () { return stickerBase('#FDE4EA', P('M36 14 L46 44 L54 44 L44 14Z', '#5FB7E8', 2) + P('M64 14 L54 44 L46 44 L56 14Z', '#EF5350', 2) + C(50, 60, 18, '#FFC93C') + C(50, 60, 12, '#FFDA6A', 1.8) + T('1', 50, 66, 16, '#E8A23A')); };
STK.rocket = function () { return stickerBase('#E6EAFB', inS(W.rocket, 0.66)); };
STK.treasure_chest = function () { return stickerBase('#DFF1FB', inS(W.treasure, 0.66)); };
STK.memory_owl = function () { return stickerBase('#E3F5DA', inS(W.owl, 0.66)); };
STK.super_week = function () { var s = '', i; for (i = 0; i < 7; i++) s += Pf(star5(28 + (i % 4) * 14.5, i < 4 ? 50 : 66, 5.5, 2.4), '#FFC93C') + P(star5(28 + (i % 4) * 14.5 + (i >= 4 ? 7 : 0), i < 4 ? 50 : 66, 5.5, 2.4), 'none', 1.2).slice(0, 0); var t = ''; for (i = 0; i < 7; i++) { var x = i < 4 ? 28 + i * 14.5 : 35 + (i - 4) * 14.5, y = i < 4 ? 52 : 68; t += Pf(star5(x, y, 5.5, 2.4), '#FFC93C') + P(star5(x, y, 5.5, 2.4), 'none', 1.2); } return stickerBase('#FFF4D2', R(18, 24, 64, 56, 8, '#fff') + Rf(18, 24, 64, 14, 6, '#EF5350') + R(18, 24, 64, 56, 8, 'none') + L(32, 18, 32, 30, 3) + L(68, 18, 68, 30, 3) + t); };
STK.ocean_friend = function () { return stickerBase('#DCEEFB', inS(W.whale, 0.68)); };
STK.big_moon = function () { return stickerBase('#3E4A7A', inS(W.moon, 0.7)); };
STK.super_brain = function () { return stickerBase('#FFF4D2', P('M50 18 Q26 18 26 42 Q26 54 36 62 L38 72 L62 72 L64 62 Q74 54 74 42 Q74 18 50 18Z', '#FFE070') + R(38, 72, 24, 12, 3, '#C3C9D3') + S('M44 60 L44 46 Q50 40 56 46 L56 60', '#F5B026', 2.4) + S('M20 26 L14 20 M80 26 L86 20 M50 10 L50 4 M16 46 L8 46 M84 46 L92 46', '#F5B026', 3)); };
STK.magic_crown = function () { return stickerBase('#EFE4FB', inS(W.crown, 0.68)) + sparkle(78, 26, 1.1); };
STK.island_master = function () { return stickerBase('#DCEEFB', inS(W.island, 0.66) + L(68, 26, 68, 46, 2) + Pf('M68 26 L80 30 L68 34Z', '#EF5350')); };
STK.golden_trophy = function () { return stickerBase('#FDE4EA', trophy('translate(10 8) scale(.8)')) + sparkle(78, 24, 1.2) + sparkle(22, 30, 0.9); };
STK.unicorn = function () { return stickerBase('#FDE4EA', P('M36 80 Q24 50 40 36 Q52 26 66 34 L74 44 Q80 52 72 56 L64 54 Q66 70 60 80Z', '#fff') + P('M58 30 L66 8 L64 32Z', '#FFD45C', 2) + P('M40 36 Q30 30 30 46 Q26 60 34 70 Q30 52 42 42Z', '#F28FA6', 2) + P('M44 34 Q40 26 46 24 Q50 30 48 36', '#B48CE0', 2) + Cf(60, 44, 2.6, O) + Cf(70, 52, 1.6, '#F28FA6') + P('M52 32 L50 24 L56 30Z', '#fff', 2)); };
STK.world_star = function () { return stickerBase('#DCEEFB', C(50, 52, 26, '#5FB7E8') + Pf('M34 40 Q42 34 48 40 Q46 50 38 52 Q30 50 34 40Z', '#7CC36E') + Pf('M56 56 Q66 50 72 58 Q68 70 58 70 Q52 64 56 56Z', '#7CC36E') + C(50, 52, 26, 'none') + Pf(star5(70, 26, 12, 5), '#FFC93C') + P(star5(70, 26, 12, 5), 'none', 2)); };

// ---- UI icons -------------------------------------------------------------------
UI.speaker = function () { return P('M14 38 L32 38 L54 18 L54 82 L32 62 L14 62Z', '#5FB7E8') + S('M66 34 Q76 50 66 66 M76 24 Q92 50 76 76', O, 5); };
UI.sound = UI.speaker;
UI.soundOff = function () { return P('M14 38 L32 38 L54 18 L54 82 L32 62 L14 62Z', '#C3C9D3') + S('M66 36 L90 64 M90 36 L66 64', O, 5); };
UI.star = function () { return P(star5(50, 54, 44, 20), '#FFD45C') + shine(38, 42, 6, 3, -30); };
UI.starEmpty = function () { return P(star5(50, 54, 44, 20), '#EDE6DC'); };
UI.map = function () { return W.map(); };
UI.games = function () { return P('M14 42 Q14 30 28 30 L72 30 Q86 30 86 42 L90 66 Q92 80 80 80 Q72 80 66 70 L34 70 Q28 80 20 80 Q8 80 10 66Z', '#B48CE0') + R(24, 46, 18, 6, 2, '#fff', 0) + R(30, 40, 6, 18, 2, '#fff', 0) + C(66, 44, 4.5, '#FFD45C', 2) + C(74, 54, 4.5, '#7CC36E', 2) + C(58, 54, 4.5, '#EF5350', 2) + C(66, 62, 4.5, '#5FB7E8', 2); };
UI.collection = function () { return R(14, 14, 72, 74, 8, '#F28FA6') + R(22, 22, 56, 58, 4, '#fff', 2) + C(38, 40, 9, '#FFD45C', 2) + C(62, 40, 9, '#7CC36E', 2) + C(38, 64, 9, '#5FB7E8', 2) + C(62, 64, 9, '#F6A04D', 2) + L(14, 14, 14, 88, 5); };
UI.progress = function () { return R(14, 58, 16, 28, 4, '#7CC36E') + R(42, 38, 16, 48, 4, '#FFD45C') + R(70, 18, 16, 68, 4, '#F6A04D') + L(8, 88, 92, 88, 4); };
UI.settings = function () { var t = '', i; for (i = 0; i < 8; i++) t += G(R(-7, -44, 14, 16, 3, '#A9B8D0'), 'translate(50 50) rotate(' + i * 45 + ')'); return t + C(50, 50, 30, '#A9B8D0') + C(50, 50, 12, '#fff'); };
UI.home = function () { return P('M10 50 L50 14 L90 50 L80 50 L80 88 L20 88 L20 50Z', '#F6A04D') + P('M40 88 L40 64 Q50 56 60 64 L60 88Z', '#fff'); };
UI.lock = function () { return P('M30 44 L30 32 Q30 12 50 12 Q70 12 70 32 L70 44', 'none', 7) + R(20, 42, 60, 46, 10, '#FFC93C') + C(50, 62, 6, O) + R(47, 62, 6, 14, 3, '#3B2F2A', 0); };
UI.paw = function () { return E(50, 64, 22, 18, '#F28A2E') + E(24, 40, 9, 11, '#F28A2E') + E(40, 24, 9, 11, '#F28A2E') + E(60, 24, 9, 11, '#F28A2E') + E(76, 40, 9, 11, '#F28A2E') + Ef(50, 66, 12, 9, '#FFD9BE'); };
UI.play = function () { return C(50, 50, 42, '#7CC36E') + P('M40 30 L72 50 L40 70Z', '#fff'); };
UI.back = function () { return C(50, 50, 42, '#fff') + S('M56 28 L34 50 L56 72 M36 50 L72 50', O, 9); };
UI.check = function () { return C(50, 50, 42, '#7CC36E') + S('M28 52 L44 66 L72 36', '#fff', 9); };
UI.trophy = function () { return trophy('translate(0 4)'); };
UI.gift = function () { return W.present(); };
UI.chest = function () { return W.treasure(); };
UI.door = function () { return W.door(); };
UI.parent = function () { return G(figure({ hair: '#5B3A24', hs: 'short', top: '#8A9BE8', bottom: '#5C4A42' }), 'translate(-14 2) scale(.9)') + G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#F28FA6' }), 'translate(48 40) scale(.55)'); };

// ---- islands (200 x 140) ---------------------------------------------------------
var ISL = {
  animals: { g: '#B5D96A', s: '#F2D38A', items: [['lion', 30, 34, 0.42], ['giraffe', 108, 6, 0.5], ['elephant', 62, 40, 0.42]] },
  fruit: { g: '#8BD17C', s: '#F2D38A', items: [['apple', 36, 34, 0.4], ['banana', 72, 42, 0.38], ['pineapple', 108, 14, 0.48]] },
  toys: { g: '#C9B8F0', s: '#F2D38A', items: [['teddy', 34, 26, 0.46], ['balloon', 76, 4, 0.44], ['blocks', 108, 34, 0.4]] },
  colors: { g: '#9ED3F5', s: '#F2D38A', items: [['rainbow', 46, 6, 0.6], ['red', 40, 50, 0.3], ['blue', 104, 48, 0.3]] },
  family: { g: '#F7B9C8', s: '#F2D38A', items: [['house', 30, 20, 0.5], ['family', 92, 22, 0.5]] },
  food: { g: '#FFE08A', s: '#F2D38A', items: [['cake', 32, 30, 0.44], ['icecream', 78, 10, 0.48], ['pizza', 112, 34, 0.4]] },
  body: { g: '#F9C4B0', s: '#F2D38A', items: [['hand', 40, 18, 0.48], ['eye', 92, 34, 0.4], ['foot', 120, 30, 0.38]] },
  numbers: { g: '#B9C3F2', s: '#F2D38A', items: [['mountain', 50, 0, 0.7], ['one', 36, 46, 0.3], ['two', 120, 46, 0.3]] },
  weather: { g: '#A8E0EA', s: '#F2D38A', items: [['sun', 30, 4, 0.42], ['cloud', 84, 6, 0.46], ['umbrella', 108, 32, 0.42]] },
  adventure: { g: '#E8C98F', s: '#F2D38A', items: [['castle', 34, 4, 0.56], ['treasure', 104, 38, 0.38], ['map', 74, 46, 0.3]] },
  home: { g: '#F2C2DA', s: '#F2D38A', items: [['house', 46, 2, 0.6], ['sofa', 106, 40, 0.36]] },
  transport: { g: '#F6B2A6', s: '#F2D38A', items: [['bus', 34, 30, 0.44], ['plane', 98, 0, 0.42], ['car', 104, 44, 0.34]] },
  ocean: { g: '#9ED3F5', s: '#F2D38A', items: [['whale', 32, 30, 0.46], ['shell', 92, 46, 0.3], ['starfish', 118, 36, 0.32]] },
  nature: { g: '#8BD17C', s: '#F2D38A', items: [['tree', 30, 4, 0.56], ['flower', 84, 26, 0.42], ['butterfly', 116, 10, 0.34]] },
  action: { g: '#FFC48A', s: '#F2D38A', items: [['jump', 40, 6, 0.54], ['ball', 98, 44, 0.3], ['run', 108, 12, 0.48]] },
  phrases: { g: '#C9B8F0', s: '#F2D38A', items: [['hello', 70, 2, 0.6]] }
};
function islandArt(id) {
  var c = ISL[id] || { g: '#8BD17C', s: '#F2D38A', items: [] }, s = '';
  s += Ef(100, 112, 92, 22, '#7FCBF5', 0.55) + S('M22 112 Q40 104 58 112 M142 114 Q160 106 178 114', '#fff', 2.4);
  s += P('M14 96 Q8 74 30 66 Q60 54 100 58 Q150 56 176 70 Q194 82 184 98 Q170 116 100 118 Q30 118 14 96Z', c.s);
  s += P('M22 86 Q20 68 42 64 Q70 54 104 58 Q146 56 168 68 Q182 78 174 90 Q150 100 100 100 Q42 102 22 86Z', c.g, 2.2);
  s += shine(64, 66, 22, 4, -4);
  c.items.forEach(function (it) { var fn = W[it[0]]; if (fn) s += G(fn(), 'translate(' + it[1] + ' ' + it[2] + ') scale(' + it[3] + ')'); });
  if (id === 'phrases') s += R(30, 30, 12, 48, 3, '#fff') + Rf(30, 42, 12, 8, 0, '#EF5350') + Rf(30, 60, 12, 8, 0, '#EF5350') + P('M28 30 L36 18 L44 30Z', '#EF5350') + Cf(36, 26, 3, '#FFD45C') + R(132, 86, 46, 8, 2, '#C8915E') + S('M140 94 L140 106 M170 94 L170 106', '#8B5E3C', 4);
  return s;
}

// ---- scenes (400 x 240) -----------------------------------------------------------
var SCN = {
  animals: ['#CDEBFA', '#C8E59A', '#A5D06A', 'savanna'], fruit: ['#D6F0FB', '#B5E3A5', '#8BD17C', 'orchard'], toys: ['#F3EAFD', '#E7D9FB', '#D8C4F5', 'room'],
  colors: ['#DFF1FB', '#B9E0A4', '#8BD17C', 'colorforest'], family: ['#E3F4FC', '#F7DCE4', '#B5E3A5', 'village'], food: ['#FFF7E3', '#FFE7B8', '#F6D7A0', 'kitchen'],
  body: ['#FDF0EA', '#FBE1D6', '#F6C9B4', 'room'], numbers: ['#E6EBFB', '#C8D0F2', '#AAB6EA', 'mountains'], weather: ['#CFEAF7', '#BEE3C9', '#9ED39A', 'hills'],
  adventure: ['#E2F2F7', '#D8C59A', '#C4A671', 'jungle'], home: ['#FBEFF5', '#F5DCE8', '#E9C8A6', 'room'], transport: ['#DDF0FA', '#C9CED8', '#9AA3B2', 'city'],
  ocean: ['#7FC6EE', '#5FB0E4', '#F2D38A', 'underwater'], nature: ['#D6F0FB', '#A8DB98', '#7CC36E', 'hills'], action: ['#E4F4FC', '#CDEBB8', '#A9D98E', 'playground'],
  phrases: ['#E8E4FB', '#7FC6EE', '#E9D2A0', 'harbour']
};
function sceneArt(id) {
  var c = SCN[id] || SCN.nature, sky = c[0], mid = c[1], gr = c[2], t = c[3], s = '', i;
  s += '<rect width="400" height="240" fill="' + sky + '"/>';
  if (t === 'room' || t === 'kitchen') {
    for (i = 0; i < 20; i++) s += Rf(i * 20, 0, 10, 160, 0, mid, 0.5);
    if (t === 'kitchen') { for (i = 0; i < 20; i++) s += Rf(i * 20 + 1, 120, 18, 18, 3, '#fff', 0.6); s += Rf(0, 140, 400, 14, 0, '#E9B97A'); }
    s += Rf(0, 160, 400, 80, 0, gr) + S('M0 160 L400 160', '#3B2F2A', 2).replace('stroke="#3B2F2A"', 'stroke="#3B2F2A" opacity=".25"');
    for (i = 0; i < 8; i++) s += L(i * 56 + 20, 160, i * 56 - 10, 240, 2, 'rgba(59,47,42,.12)');
    s += Ef(200, 206, 120, 22, '#fff', 0.35);
    return s;
  }
  if (t === 'underwater') {
    s += Rf(0, 0, 400, 240, 0, mid, 0.5) + Pf('M0 0 L400 0 L400 30 Q300 50 200 30 Q100 10 0 30Z', '#BFE6FA', 0.6);
    for (i = 0; i < 6; i++) s += Pf('M' + (40 + i * 70) + ' 0 L' + (60 + i * 70) + ' 0 L' + (30 + i * 70) + ' 200 L' + (10 + i * 70) + ' 200Z', '#fff', 0.08);
    s += Pf('M0 200 Q100 180 200 196 Q300 210 400 190 L400 240 L0 240Z', gr);
    for (i = 0; i < 12; i++) s += C(20 + i * 33 + (i % 3) * 5, 40 + (i * 47) % 140, 2 + (i % 3), 'none', 1.2).replace('stroke="' + O + '"', 'stroke="#fff"');
    for (i = 0; i < 14; i++) s += Cf(14 + i * 29, 214 + (i % 3) * 6, 2.2, '#D9B66A');
    return s;
  }
  // outdoor
  if (id !== 'weather') s += Ef(330, 50, 28, 28, '#FFF4C2', 0.9) + Ef(330, 50, 40, 40, '#FFF4C2', 0.35);
  if (id !== 'weather') s += G(Pf(cloudPath(0, 0, 1), '#fff', 0.9), 'translate(90 44) scale(1.2)') + G(Pf(cloudPath(0, 0, 1), '#fff', 0.8), 'translate(230 30) scale(.9)');
  if (t === 'mountains') s += Pf('M0 170 L70 60 L120 120 L190 40 L260 130 L320 70 L400 160 L400 240 L0 240Z', mid) + Pf('M190 40 L176 62 L190 58 L204 64Z', '#fff') + Pf('M70 60 L60 76 L72 72 L82 78Z', '#fff');
  else if (t === 'city') { s += Pf('M0 150 L0 100 L30 100 L30 80 L60 80 L60 120 L90 120 L90 70 L130 70 L130 110 L160 110 L160 90 L200 90 L200 130 L230 130 L230 76 L270 76 L270 116 L300 116 L300 96 L340 96 L340 124 L370 124 L370 88 L400 88 L400 150Z', mid); for (i = 0; i < 12; i++) s += Rf(8 + i * 33, 104 + (i % 3) * 10, 8, 8, 1, '#fff', 0.6); }
  else s += Pf('M0 140 Q60 96 130 128 Q200 92 270 124 Q340 96 400 120 L400 240 L0 240Z', mid);
  s += Pf('M0 170 Q100 150 200 166 Q300 182 400 160 L400 240 L0 240Z', gr);
  if (t === 'city') s += Rf(0, 186, 400, 34, 0, '#6F7A8A') + S('M0 203 L400 203', '#fff', 3).replace('stroke-linecap="round"', 'stroke-dasharray="18 14"');
  if (t === 'village' || t === 'savanna') { for (i = 0; i < 14; i++) s += Rf(i * 30 + 4, 150, 5, 28, 2, '#D9A066'); s += Rf(0, 156, 400, 4, 0, '#D9A066') + Rf(0, 168, 400, 4, 0, '#D9A066'); }
  if (t === 'playground' || t === 'village' || t === 'jungle') s += Pf('M170 240 Q190 200 220 180 Q250 166 300 170 L320 176 Q260 180 240 200 Q220 220 230 240Z', '#F2E0B0');
  if (t === 'orchard' || t === 'hills' || t === 'colorforest' || t === 'jungle') {
    var cols = t === 'colorforest' ? ['#EF5350', '#FFD93D', '#5FB7E8', '#B48CE0', '#FF9A2E', '#F28FA6'] : (t === 'jungle' ? ['#4CA64C', '#5DB043', '#3E8A33'] : ['#6BBF5E', '#5DB043', '#7CC36E']);
    for (i = 0; i < 7; i++) { var x = 20 + i * 62, y = 132 + (i % 2) * 10; s += Ef(x, y, 26, 18, cols[i % cols.length], 0.85) + Ef(x - 8, y - 6, 8, 4, '#fff', 0.3); }
  }
  if (t === 'harbour') { s += Rf(0, 120, 400, 70, 0, '#7FC6EE') + S('M0 140 Q20 134 40 140 T80 140 T120 140 T160 140 T200 140 T240 140 T280 140 T320 140 T360 140 T400 140', '#fff', 2.4) + Rf(250, 150, 150, 14, 0, '#C8915E') + S('M270 164 L270 196 M310 164 L310 196 M350 164 L350 196 M390 164 L390 196', '#8B5E3C', 6); }
  for (i = 0; i < 18; i++) s += Ef(12 + i * 22 + (i % 2) * 7, 212 + (i % 3) * 8, 3, 1.6, '#fff', 0.35);
  return s;
}

// ===== 99-api.js
// ---- public API ------------------------------------------------------------
var PALETTE = ['#F6A04D', '#7CC36E', '#B48CE0', '#5FB7E8', '#F28FA6', '#F3C64B', '#6CC5D6', '#EE7F6B'];
function fallback(id) {
  var s = String(id || '?'), ch = s.charAt(0).toUpperCase(), h = 0, i;
  for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  var col = PALETTE[h % PALETTE.length];
  return R(14, 14, 72, 72, 20, col) + shine(32, 26, 12, 5, -15) + T(ch.replace(/[<&>]/g, ''), 50, 66, 44, '#fff', 3) + sparkle(78, 20, 1.2);
}
var cache = {};
var api = {
  word: function (id) {
    if (cache['w' + id]) return cache['w' + id];
    var f = W[id], inner;
    try { inner = f ? f() : fallback(id); } catch (e) { inner = fallback(id); }
    return (cache['w' + id] = wrap(inner));
  },
  has: function (id) { return !!W[id]; },
  sticker: function (id) {
    var f = STK[id], inner;
    try { inner = f ? f() : stickerFallback(id); } catch (e) { inner = stickerFallback(id); }
    return wrap(inner);
  },
  island: function (id) { return wrap(islandArt(id), '0 0 200 140'); },
  scene: function (id) { return wrap(sceneArt(id), '0 0 400 240'); },
  ui: function (name) { var f = UI[name]; return wrap(f ? f() : fallback(name)); },
  ids: function () { return Object.keys(W); },
  _W: W
};

root.LEA_ART = api;
})(typeof window !== "undefined" ? window : globalThis);
