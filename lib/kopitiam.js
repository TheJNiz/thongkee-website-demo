// The busy kopitiam: one long street-to-street scene, drawn and animated on a canvas.
// World units: 900 tall, W wide. Feet stand on y; everything is drawn upwards from there.
window.Kopitiam = function (cv, { still }) {
  const c = cv.getContext('2d'), TAU = Math.PI * 2, W = 4400, H = 900;
  const INK = '#43101e', WOOD = '#8b4a2b', MINT = '#d5ecdc', TEAL = '#2f9c86', SKIN = ['#f4caa3', '#dfa273', '#a9683f'];
  let k = 1, vw = 1440, cam = 0, p = 0, T = 0;
  const pics = {}; for (const [n, f] of Object.entries({ cup: 'cup.webp', ckt: 'ckt.webp', muffin: 'muffin.webp', lemon: 'lemon-tea.webp', pot: 'claypot.webp', donut: 'bagel.webp', kaya: 'croissant.webp', logo: 'logo.webp', pack: 'pack-kopio.webp', pack2: 'pack-classic.webp', old: 'old-shop.webp', founder: 'founder.webp', table: 'table-sm.webp' })) { const i = new Image(); i.src = 'images/' + f; i.onload = () => still && draw(); pics[n] = i; }

  /* Tools */
  const fill = (s) => { c.fillStyle = s; c.fill(); };
  const circ = (x, y, r, s) => { c.beginPath(); c.arc(x, y, r, 0, TAU); fill(s); };
  const ell = (x, y, a, b, s, rot = 0) => { c.beginPath(); c.ellipse(x, y, a, b, rot, 0, TAU); fill(s); };
  const box = (x, y, w, h, r, s) => { c.beginPath(); c.roundRect(x, y, w, h, r); fill(s); };
  const line = (pts, w, s, cap = 'round') => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.lineWidth = w; c.strokeStyle = s; c.lineCap = cap; c.lineJoin = 'round'; c.stroke(); };
  const poly = (pts, s) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); fill(s); };
  const pic = (n, x, y, w, h, mode = 'contain') => { const i = pics[n]; if (!i.naturalWidth) return; const r = i.naturalWidth / i.naturalHeight; if (mode === 'contain') { let a = w, b = w / r; if (b > h) { b = h; a = h * r; } c.drawImage(i, x + (w - a) / 2, y + (h - b) / 2, a, b); } else { let sw = i.naturalWidth, sh = sw * h / w; if (sh > i.naturalHeight) { sh = i.naturalHeight; sw = sh * w / h; } c.drawImage(i, (i.naturalWidth - sw) / 2, (i.naturalHeight - sh) / 2, sw, sh, x, y, w, h); } };
  const memo = {}, dark = (h, f = .84) => memo[h + f] ||= '#' + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
  const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const limb = (x1, y1, x2, y2, l, bend, w, a, b) => { let dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1; if (d > 2 * l - .5) { const f = (2 * l - .5) / d; dx *= f; dy *= f; d *= f; x2 = x1 + dx; y2 = y1 + dy; } const an = Math.atan2(dy, dx) + bend * Math.acos(d / (2 * l)), mx = x1 + Math.cos(an) * l, my = y1 + Math.sin(an) * l; line([[mx, my], [x2, y2]], w * .82, b); line([[x1, y1], [mx, my]], w, a); return [x2, y2]; };

  /* People */
  const person = (o) => ({ skin: SKIN[0], hair: '#2b1a1a', style: 'short', top: '#e8622c', bot: '#2d3b5e', s: 1, w: 56, act: 'talk', hold: 'cup', ph: rnd() * 20, T: 7 + rnd() * 5, ...o });
  function mood(q) { const t = T + q.ph, u = (t % q.T) / q.T; return { lift: q.act === 'read' || q.act === 'phone' ? 0 : ease((u - .05) / .09) * (1 - ease((u - .26) / .09)), talk: u > .45 && u < .85 && q.act !== 'read', laugh: u > .85, blink: (t * 1.1 + q.ph) % 3.7 < .13, sway: Math.sin(t * 1.3), t }; }
  function head(q, x, y, d, m, tilt = 0) {
    c.save(); c.translate(x, y); c.rotate(tilt + (m.laugh ? Math.sin(m.t * 9) * .05 : m.sway * .025)); c.scale(q.s * (q.kid ? 1.16 : 1), q.s * (q.kid ? 1.16 : 1));
    const f = d * 8, hair = q.hair, st = q.style;
    if (st === 'long') box(-29, -26, 58, 78, 27, hair); if (st === 'bob') box(-30, -28, 60, 58, 25, hair); if (st === 'bun') circ(-d * 14, -31, 14, hair); if (st === 'pony') ell(-(d || 1) * 31, 2, 11, 25, hair, (d || 1) * .35); if (st === 'pigs') { ell(-31, 8, 9, 18, hair, .3); ell(31, 8, 9, 18, hair, -.3); }
    if (st === 'scarf') { ell(0, 1, 33, 35, hair); box(-34, 14, 68, 42, 24, hair); }
    if (!d) { circ(-25, 3, 7, q.skin); circ(25, 3, 7, q.skin); }
    ell(0, 0, 25, st === 'scarf' ? 26 : 28, q.skin);
    if (d && st !== 'scarf' && st !== 'bob') { ell(-d * 19, 4, 6, 8, dark(q.skin, .93)); }
    c.beginPath();
    if (st === 'bald') { c.ellipse(-d * 19, -3, 9, 14, 0, 0, TAU); if (!d) c.ellipse(21, -3, 6, 13, 0, 0, TAU); fill(hair); }
    else if (st === 'scarf') { c.moveTo(-27, 2); c.ellipse(0, -3, 28, 28, 0, Math.PI, 0); c.quadraticCurveTo(16, -18, f, -18); c.quadraticCurveTo(-16, -18, -27, 2); fill(hair); }
    else { c.moveTo(-27, 2); c.ellipse(0, -4, 27, st === 'curly' ? 31 : 27, 0, Math.PI, 0); c.lineTo(27, 2); c.quadraticCurveTo(24 + Math.min(0, f), -11, 13 + f * .6, -13); c.quadraticCurveTo(f * .5, st === 'short' ? -19 : -13, -11 + f * .6, -12); c.quadraticCurveTo(-24 + Math.max(0, f), -11, -27, 2); fill(hair); if (st === 'curly') for (let i = -2; i < 3; i++) circ(i * 11, -27 + Math.abs(i) * 5, 11, hair); }
    if (q.cap) { c.beginPath(); c.ellipse(0, -8, 28, 24, 0, Math.PI, 0); fill(q.cap); box(d >= 0 ? -4 : -34, -13, 38, 8, 4, dark(q.cap)); }
    c.globalAlpha = .28; circ(f - 13, 10, 6, '#e0543c'); circ(f + 13, 10, 6, '#e0543c'); c.globalAlpha = 1;
    c.strokeStyle = '#2a1318'; c.fillStyle = '#2a1318'; c.lineWidth = 2.6; c.lineCap = 'round';
    for (const e of [-9, 9]) { c.beginPath(); if (m.laugh) { c.arc(f + e, 3, 4.4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else if (m.blink || m.down) { c.arc(f + e, -1, 4, .4, Math.PI - .4); c.stroke(); } else { c.ellipse(f + e, 0, 2.9, 3.6, 0, 0, TAU); c.fill(); } }
    if (q.specs) { c.lineWidth = 2; for (const e of [-10, 10]) { c.beginPath(); c.arc(f + e, 0, 8, 0, TAU); c.stroke(); } }
    c.beginPath(); c.lineWidth = 2.6;
    if (m.lift > .6) { c.moveTo(f - 2, 13); c.lineTo(f + 2, 13); c.stroke(); } else if (m.laugh) { c.arc(f, 10, 8, 0, Math.PI); c.closePath(); fill('#8e2431'); } else if (m.talk) { c.ellipse(f, 13, 5, 2 + 3.5 * Math.abs(Math.sin(m.t * 8)), 0, 0, TAU); fill('#8e2431'); } else { c.arc(f, 8, 7, .35, Math.PI - .35); c.stroke(); }
    if (q.tash) { line([[f - 8, 10], [f, 8], [f + 8, 10]], 4, hair); }
    c.restore();
  }
  const SLOT = { L: [-124, -70, 1], R: [124, -70, -1], B: [0, -86, 0], BL: [-46, -86, .55], BR: [46, -86, -.55] };
  function chair(x, y, d) { line([[x - d * 32, y - 72], [x - d * 34, y - 30], [x - d * 22, y + 14], [x - d * 32, 0]], 8, WOOD); line([[x + d * 24, y + 16], [x + d * 28, 0]], 8, dark(WOOD)); c.beginPath(); c.ellipse(x - d * 33, y - 52, 5, 34, 0, 0, TAU); c.lineWidth = 6; c.strokeStyle = WOOD; c.stroke(); ell(x, y + 15, 36, 9, dark(WOOD, .9)); }
  function stool(x, y, d, col) { poly([[x - 26, y + 12], [x + 26, y + 12], [x + 33, 0], [x - 33, 0]], dark(col, .86)); ell(x, y + 12, 28, 8, col); }
  function pose(q) { const [x, y, d] = SLOT[q.slot], s = q.s, m = mood(q), lean = m.lift * 3 + m.sway * 1.4; const side = Math.abs(d) === 1, sx = x + (side ? d * 8 : 0) + lean * (d || .5), sy = y - 80 * s; return { x, y, d, s, m, side, sx, sy, hx: sx + (side ? d * 7 : 0), hy: sy - 41 * s }; }
  function sit(q) {
    const o = q._ = pose(q), { x, y, d, s, side } = o;
    if (side) { const L = Math.max(58, 62 * s); if (q.red) stool(x, y, d, q.red); else chair(x, y, d); const far = dark(q.bot, .8);
      line([[x + 4 * d, y + 2], [x + d * 44 * s, y + 4], [x + d * 52 * s, y + L * s]], 23 * s, far); line([[x, y + 2], [x + d * 48 * s, y + 4], [x + d * 40 * s, y + L * s]], 24 * s, q.bot);
      line([[x + d * 40 * s, y + L * s + 2], [x + d * 54 * s, y + L * s + 4]], 14 * s, q.shoe || '#43303a'); }
    const w = q.w * s * (side ? 1 : 1.12); line([[x, y - 12 * s], [o.sx, o.sy + 14 * s]], w, q.top);
    if (q.stripe) for (let i = 0; i < 4; i++) line([[x - w * .4, y - 8 - i * 17 * s], [x + w * .4, y - 8 - i * 17 * s]], 5 * s, q.stripe, 'butt');
    line([[o.sx, o.sy], [o.hx, o.hy + 16 * s]], 17 * s, dark(q.skin, .9)); if (q.collar) line([[o.sx - 12, o.sy - 6], [o.sx, o.sy + 6], [o.sx + 12, o.sy - 6]], 5, q.collar);
    if (q.act === 'phone' || q.act === 'read') o.m.down = !o.m.laugh;
    head(q, o.hx, o.hy, d, o.m, q.act === 'phone' ? d * .14 : 0);
  }
  function hands(q) {
    const { x, d, s, m, side, sx, sy, hx, hy } = q._, slv = dark(q.top, .9), w = 19 * s, l = 46 * s, sk = q.skin;
    if (side) {
      const rx = -d * 62, ry = -102, mx = hx + d * 25 * s, my = hy + 18 * s;
      if (q.act === 'read') { const px = hx + d * 46, py = sy + 2; c.save(); c.translate(px, py); c.rotate(d * .12 + m.sway * .015); box(-17, -46, 50, 72, 3, '#f7f4ea'); box(-34, -42, 26, 70, 3, '#e4dfd0'); c.globalAlpha = .55; for (let i = 0; i < 6; i++) box(-9, -36 + i * 10, i % 3 ? 36 : 24, 4, 1, '#6a5a58'); c.globalAlpha = 1; c.restore(); limb(sx, sy + 8, px, py + 18, l, d, w, slv, sk); circ(px, py + 18, 9, sk); return; }
      if (q.act === 'phone') { const [a, b] = limb(sx, sy + 8, sx + d * 46, sy + 34, l, d, w, slv, sk); box(a - 7, b - 26, 15, 27, 4, '#22161b'); box(a - 5, b - 23, 11, 19, 2, '#9fe0d0'); circ(a, b, 9 * s, sk); return; }
      const g = m.talk ? Math.sin(m.t * 4) * 12 : 0, up = m.lift; let tx = rx + (mx - rx) * up, ty = ry + (my - ry) * up;
      limb(sx - d * 4, sy + 8, rx - d * 10, ry + 2 - Math.abs(g), l, d, w, dark(q.top, .78), dark(sk, .92)); circ(rx - d * 10, ry + 2 - Math.abs(g), 8 * s, dark(sk, .92));
      if (q.hold && q.hold !== 'sticks') thing(q.hold, tx + d * 7, ty + 6, up);
      if (q.hold === 'sticks') { line([[tx - d * 2, ty], [tx + d * 26 * (1 - up) + d * 4, ty + 6 - up * 16]], 3, '#c23a1e'); }
      limb(sx, sy + 8, tx, ty, l, d, w, slv, sk); circ(tx, ty, 9.5 * s, sk);
    } else {
      const up = m.lift, ry = -100, g = m.talk ? Math.sin(m.t * 4.4) * 9 : 0, dir = d >= 0 ? 1 : -1;
      limb(sx - 28 * s, sy + 10 * s, x - 24 * s, ry - Math.max(0, g), l * .78, 1, w, slv, sk); circ(x - 24 * s, ry - Math.max(0, g), 9 * s, sk);
      const tx = x + 24 * s + (hx + 14 - x - 24 * s) * up, ty = ry + (hy + 24 * s - ry) * up; if (q.hold && q.hold !== 'sticks') thing(q.hold, tx - 4, ty + 6, up);
      limb(sx + 28 * s, sy + 10 * s, tx, ty, l * .78, -1, w, slv, sk); circ(tx, ty, 9 * s, sk); void dir;
    }
  }
  function walker(q, x, y, d, S) { // standing or walking
    c.save(); c.translate(x, y); c.scale(S * q.s, S * q.s); const a = (T + q.ph) * (q.rate || 5.4), mv = q.still ? 0 : 1, bob = mv * Math.abs(Math.cos(a)) * 5, hip = -116 - bob, sh = hip - 84, m = mood(q); m.lift = 0; const K = { ...q, s: 1 };
    const leg = (f, col) => { const sw = Math.sin(a + f) * 38 * mv + (mv ? 0 : (f ? 11 : -9)), up = Math.max(0, Math.cos(a + f)) * 22 * mv; const [fx, fy] = limb(f ? -3 : 3, hip, sw * d, -8 - up, 57, -d, 25, col, q.shorts ? q.skin : col); line([[fx, fy + 2], [fx + d * 15, fy + 3]], 14, q.shoe || '#3a2730'); };
    const arm = (f, col, sk, t) => { const [hx, hy] = t || [Math.sin(a + f) * 34 * mv * d + d * 4, sh + 84]; limb(0, sh + 8, hx, hy, 47, d, 19, col, sk); circ(hx, hy, 9.5, sk); return [hx, hy]; };
    const pr = q.prop; arm(0, dark(q.top, .76), dark(q.skin, .9)); leg(Math.PI, dark(q.bot, .8)); leg(0, q.bot);
    if (pr === 'backpack') box(d > 0 ? -50 : 14, sh + 6, 36, 62, 14, '#f2b632');
    line([[0, hip - 8], [d * 4, sh + 12]], q.w, q.top); if (q.skirt) poly([[-27, hip - 20], [27, hip - 20], [40, hip + 62], [-40, hip + 62]], q.skirt);
    if (q.stripe) for (let i = 0; i < 4; i++) line([[-q.w * .42, hip - 10 - i * 19], [q.w * .42, hip - 10 - i * 19]], 5, q.stripe, 'butt'); if (q.apron) box(d > 0 ? -8 : -30, sh + 34, 38, 88, 8, q.apron);
    line([[d * 4, sh], [d * 9, sh - 26]], 17, dark(q.skin, .9)); head(K, d * 10, sh - 41, d, m);
    if (pr === 'cup') { const h = [d * 36, sh + 40]; thing('ice', h[0] + d * 4, h[1] + 12, 1); arm(0, dark(q.top, .9), q.skin, h); }
    else if (pr === 'phone') { const h = [d * 40, sh + 34]; box(h[0] - 7, h[1] - 26, 15, 27, 4, '#22161b'); arm(0, dark(q.top, .9), q.skin, h); }
    else if (pr === 'tray') { const h = [d * 46, sh + 22]; thing('cup', h[0] - 14, h[1] - 12, 1); thing('ice', h[0] + 14, h[1] - 12, 1); ell(h[0], h[1] - 9, 46, 8, '#c8452c'); arm(0, dark(q.top, .9), q.skin, h); }
    else if (pr === 'tap') arm(0, dark(q.top, .9), q.skin, [d * (54 + Math.sin(T * 3) * 8), sh + 18 + Math.sin(T * 2) * 14]);
    else { const [hx, hy] = arm(Math.PI, dark(q.top, .9), q.skin, pr === 'pull' ? [Math.sin(a) * 4, sh + 84] : null); if (pr === 'pack' || pr === 'pack2') { const n = pr; c.save(); c.translate(hx, hy); line([[-10, 18], [0, 0], [10, 18]], 3, '#fff'); pic(n, -24, 12, 48, 72); c.restore(); } if (pr === 'bag') { line([[hx - 12, hy + 22], [hx, hy], [hx + 12, hy + 22]], 3, '#fff'); box(hx - 22, hy + 20, 44, 48, 9, q.bagc || '#e94f37'); } }
    if (q.name) { c.font = '700 24px "Nunito Sans", sans-serif'; c.textAlign = 'center'; box(-30, sh - 116, 60, 36, 18, INK); c.fillStyle = '#fff'; c.fillText(q.name, 0, sh - 90); }
    c.restore();
  }
  /* Food and things. (x, y) is the bottom */
  function thing(n, x, y, held) {
    if (n === 'cup') { if (!held) ell(x, y, 22, 6, '#e9efe7'); c.beginPath(); c.moveTo(x - 14, y - 22); c.lineTo(x + 14, y - 22); c.quadraticCurveTo(x + 13, y - 2, x + 7, y); c.lineTo(x - 7, y); c.quadraticCurveTo(x - 13, y - 2, x - 14, y - 22); fill('#fff'); line([[x - 12, y - 13], [x - 4, y - 10], [x + 4, y - 13], [x + 11, y - 11]], 3, '#2f7d4f'); ell(x, y - 22, 14, 4, '#6b3419'); if (held < .3) steam(x, y - 28); }
    if (n === 'ice') { poly([[x - 13, y - 46], [x + 13, y - 46], [x + 9, y], [x - 9, y]], '#c98a52'); poly([[x - 13, y - 46], [x + 13, y - 46], [x + 12, y - 34], [x - 12, y - 34]], '#f0d6b2'); poly([[x - 11, y - 24], [x + 11, y - 24], [x + 9, y], [x - 9, y]], '#7c3f1f'); line([[x + 3, y - 34], [x + 8, y - 62]], 4, '#e94f37'); }
    if (n === 'toast') { ell(x, y - 3, 32, 8, '#fff'); box(x - 23, y - 16, 22, 12, 3, '#c87f33'); box(x - 23, y - 12, 22, 4, 1, '#f9d65c'); box(x + 1, y - 17, 22, 12, 3, '#b97029'); box(x + 1, y - 13, 22, 4, 1, '#f9d65c'); }
    if (n === 'bowl') { c.beginPath(); c.ellipse(x, y - 20, 28, 20, 0, 0, Math.PI); fill('#fff'); ell(x, y - 20, 28, 8, '#e0a648'); line([[x - 14, y - 21], [x - 4, y - 24], [x + 6, y - 20], [x + 15, y - 23]], 4, '#f6e1a8'); circ(x + 8, y - 21, 4, '#d8472a'); line([[x - 18, y - 8], [x + 16, y - 8]], 3, '#d8472a'); steam(x, y - 30); }
    if (n === 'kway') { ell(x, y - 3, 34, 9, '#fff'); ell(x, y - 8, 25, 9, '#8a4a20'); line([[x - 16, y - 9], [x - 4, y - 14], [x + 8, y - 8], [x + 17, y - 11]], 4, '#c98444'); circ(x - 5, y - 14, 4, '#ef7b50'); circ(x + 9, y - 13, 4, '#ef7b50'); line([[x - 3, y - 8], [x + 4, y - 13]], 3, '#6ca544'); }
    if (n === 'eggs') { c.beginPath(); c.ellipse(x, y - 11, 19, 12, 0, 0, Math.PI); fill('#e6f0ee'); ell(x, y - 11, 19, 5, '#fff7e2'); circ(x - 5, y - 12, 4.5, '#f29a1f'); circ(x + 6, y - 12, 4.5, '#f29a1f'); }
    if (n === 'donut') { ell(x, y - 3, 30, 7, '#fff'); ell(x, y - 13, 22, 11, '#d08a42'); ell(x, y - 16, 20, 8, '#e9a95f'); ell(x, y - 16, 6, 3, '#9a5a28'); }
    if (n === 'qr') { poly([[x - 13, y], [x + 13, y], [x + 11, y - 35], [x - 11, y - 35]], '#e94f37'); box(x - 8, y - 31, 17, 17, 1, '#fff'); for (let i = 0; i < 9; i++) if ([1, 0, 1, 1, 1, 0, 0, 1, 1][i]) box(x - 6 + (i % 3) * 5, y - 29 + ((i / 3) | 0) * 5, 4, 4, 0, '#2a1318'); }
    if (n === 'laptop') { poly([[x - 34, y], [x + 34, y], [x + 28, y - 44], [x - 28, y - 44]], '#59606c'); circ(x, y - 22, 5, '#c9d2da'); }
  }
  function steam(x, y) { c.globalAlpha = .55; for (let i = 0; i < 2; i++) { const u = (T * .45 + i * .5 + x * .013) % 1; c.globalAlpha = .6 * Math.sin(u * Math.PI); c.beginPath(); for (let j = 0; j < 7; j++) { const yy = y - u * 18 - j * 4; c.lineTo(x - 4 + i * 9 + Math.sin(j * .9 + T * 2.4 + i) * 4, yy); } c.lineWidth = 3; c.strokeStyle = '#fff'; c.lineCap = 'round'; c.stroke(); } c.globalAlpha = 1; }
  function bike(x, y, d, S, o) { c.save(); c.translate(x, y); c.scale(S * d, S); for (const w of [-62, 64]) { circ(w, -30, 30, '#2a2228'); circ(w, -30, 15, '#c9cdd1'); circ(w, -30, 5, '#2a2228'); } line([[-62, -30], [-20, -46], [30, -46], [56, -96]], 12, '#40363c'); poly([[-80, -76], [0, -76], [26, -50], [-40, -40]], o.col); line([[26, -50], [44, -96]], 22, o.col); box(-74, -90, 84, 18, 9, '#2a2228'); line([[44, -108], [62, -114]], 8, '#2a2228'); circ(58, -98, 9, '#ffe9a8'); if (o.basket) { box(46, -92, 38, 36, 5, '#7fc0d8'); for (let i = 0; i < 3; i++) line([[56 + i * 9, -90], [56 + i * 9, -58]], 2, '#e8f5f8'); } if (o.box) { box(-104, -146, 62, 62, 8, '#e8622c'); pic('logo', -98, -138, 50, 46); }
    if (o.rider) { const q = o.rider, m = mood(q); m.lift = 0; line([[-18, -92], [26, -86], [18, -42]], 24, q.bot); line([[-20, -98], [-6, -158]], q.w, q.top); limb(-4, -164, 48, -112, 44, 1, 19, dark(q.top, .9), q.skin); c.save(); head({ ...q, s: q.kid ? .92 : 1 }, 4, -208 + (q.kid ? 8 : 0), 1, m); c.restore(); } c.restore(); }
  function cat(x, y, d) { const a = T * 7, tail = Math.sin(T * 2) * 10; c.save(); c.translate(x, y); c.scale(d * 1.15, 1.15); for (const [lx, f] of [[-18, 0], [-10, 3], [14, 3], [22, 0]]) line([[lx, -20], [lx + Math.sin(a + f) * 8, -2]], 7, '#d9822b'); c.beginPath(); c.moveTo(-26, -30); c.quadraticCurveTo(-48, -40, -44, -66 + tail); c.lineWidth = 8; c.strokeStyle = '#e8963a'; c.lineCap = 'round'; c.stroke(); line([[-18, -30], [18, -32]], 27, '#e8963a'); circ(36, -44, 16, '#e8963a'); poly([[24, -52], [27, -68], [36, -58]], '#e8963a'); poly([[38, -58], [46, -68], [49, -52]], '#e8963a'); circ(34, -46, 2, INK); circ(44, -46, 2, INK); circ(40, -40, 2, '#c5523f'); for (let i = 0; i < 3; i++) line([[-14 + i * 12, -43], [-14 + i * 12, -34]], 4, '#c26d1c'); c.restore(); }
  function table(g) {
    c.save(); c.translate(g.x, g.y); c.scale(g.S, g.S); ell(0, 2, 170, 15, 'rgba(60,20,20,.13)'); if (g.hot) c.translate(0, -6);
    const by = g.people.filter((q) => q.slot[0] === 'B'), sd = g.people.filter((q) => q.slot[0] !== 'B'); by.forEach(sit);
    for (const s of g.empty || []) { const [x, y, d] = SLOT[s]; chair(x, y, d); }
    sd.forEach(sit); poly([[-9, -88], [9, -88], [15, -10], [-15, -10]], '#5c3424'); ell(0, -6, 48, 9, '#5c3424'); ell(0, -82, 102, 22, '#7a4630'); ell(0, -88, 102, 22, '#f4f3ef'); c.globalAlpha = .5; line([[-60, -92], [-30, -84], [-6, -93]], 2, '#b9bfc0'); line([[18, -80], [44, -90], [70, -84]], 2, '#b9bfc0'); c.globalAlpha = 1;
    (g.items || []).forEach(([n, x, y = -84]) => thing(n, x, y, 0)); by.forEach(hands); sd.forEach(hands); c.restore();
  }

  /* Who's here */
  const S = SKIN, G = [];
  const add = (id, x, row, people, items, more = {}) => G.push({ id, x, y: row ? 818 : 706, S: row ? 1.2 : .98, row, people: people.map(person), items, ...more });
  add('friends', 238, 1, [{ slot: 'L', top: '#2c62b8', skin: S[1], style: 'curly', hold: 'ice' }, { slot: 'B', top: '#f2b632', style: 'bob', skin: S[0] }], [['qr', 12, -92], ['toast', -8, -78]], { empty: ['R'] });
  add('uncles', 672, 1, [{ slot: 'L', act: 'read', top: '#fbf7ee', bot: '#7a6a58', style: 'bald', hair: '#b9b4b0', specs: 1 }, { slot: 'R', top: '#4f9d8a', bot: '#4c4a44', hair: '#8f8a88', skin: S[2], tash: 1, w: 62 }], [['cup', -44], ['toast', 8, -78], ['qr', 20, -94]]);
  add('family', 1345, 1, [{ slot: 'L', top: '#7d3b8c', style: 'bun', hair: '#a9a3a6', specs: 1 }, { slot: 'BL', top: '#fff4dc', stripe: '#e8622c', bot: '#333', w: 58, skin: S[0] }, { slot: 'BR', top: '#f58fa0', s: .74, kid: 1, style: 'pigs', hold: 'ice' }, { slot: 'R', top: '#2f8f5b', style: 'long', hold: 'cup' }], [['eggs', -16, -80], ['toast', 28, -78], ['qr', 0, -98]]);
  add('office', 1915, 1, [{ slot: 'L', top: '#f6f4f0', collar: '#1f3d7a', hold: 'sticks', hair: '#1c1416' }, { slot: 'B', top: '#c4d7ee', style: 'pony', skin: S[1], collar: '#fff' }, { slot: 'R', top: '#1f3d7a', hold: 'ice', skin: S[2], specs: 1 }], [['kway', -22, -80], ['bowl', 34, -78], ['qr', 4, -98]]);
  add('grandparents', 2490, 1, [{ slot: 'L', top: '#8fb3cf', style: 'bald', hair: '#d0ccca', bot: '#5f5a55', hold: 'cup' }, { slot: 'B', top: '#f2b632', s: .72, kid: 1, hold: null, skin: S[0] }, { slot: 'R', top: '#d8472a', style: 'bun', hair: '#8d868a', hold: 'cup' }], [['bowl', 0, -76], ['qr', 34, -92]]);
  add('teens', 3075, 1, [{ slot: 'L', top: '#fbf7ee', act: 'phone', style: 'long', bot: '#3c6e8f' }, { slot: 'R', top: '#e8622c', hold: 'ice', skin: S[1], style: 'curly' }], [['ice', 4, -84], ['donut', -28, -80], ['qr', 34, -92]]);
  add('couple', 1075, 0, [{ slot: 'L', top: '#e94f37', style: 'bob', hold: 'cup' }, { slot: 'R', top: '#4a5560', skin: S[1], hold: 'cup' }], [['donut', 0, -82]]);
  add('laptop', 1640, 0, [{ slot: 'B', top: '#5b4a8a', specs: 1, hold: 'cup', hair: '#3a2420' }], [['laptop', -12, -72], ['cup', 54]], {});
  add('students', 2205, 0, [{ slot: 'L', top: '#f4f4f1', style: 'pony', bot: '#2e6f73', hold: 'ice' }, { slot: 'B', top: '#f4f4f1', hold: 'sticks', skin: S[2] }, { slot: 'R', top: '#f4f4f1', hold: 'ice' }], [['bowl', -20, -80], ['qr', 24, -94]]);
  add('night', 3800, 1, [{ slot: 'L', top: '#2c62b8', w: 60, hold: 'cup', skin: S[0] }, { slot: 'BL', top: '#f2b632', s: .72, kid: 1, hold: null }, { slot: 'BR', top: '#f58fa0', s: .66, kid: 1, style: 'pigs', hold: null }, { slot: 'R', top: '#f3efe6', style: 'long', hair: '#4a2a20', hold: 'cup' }], [['kway', -20, -78], ['toast', 34, -80], ['qr', 4, -98]]);
  const one = (o) => person(o);
  // lane, speed and people walking past. Offsets keep families together
  const walks = [
    [-260, 1, 52, [[0, { top: '#e8622c', skin: S[1], prop: 'cup' }], [64, { top: '#f2b632', s: .66, kid: 1, shorts: 1, rate: 7 }], [124, { top: '#2f8f5b', style: 'long', prop: 'bag' }]]],
    [820, -1, 64, [[0, { top: '#1f3d7a', style: 'bob', prop: 'phone', bot: '#1f2433' }]]],
    [1300, 1, 70, [[0, { top: '#f4f4f1', bot: '#2e6f73', s: .8, kid: 1, prop: 'backpack', rate: 6.4 }], [74, { top: '#f4f4f1', bot: '#2e6f73', s: .8, kid: 1, style: 'pony', prop: 'cup', rate: 6.2 }]]],
    [1800, -1, 44, [[0, { top: '#d8472a', style: 'curly', hair: '#8d868a', prop: 'pack', skirt: '#3a5f8f', rate: 4.6 }], [84, { top: '#8a5fb0', style: 'bun', hair: '#a9a3a6', prop: 'bag', bagc: '#2f8f5b', rate: 4.5 }]]],
    [2900, -1, 150, [[0, { top: '#f04f5f', shorts: 1, bot: '#22242c', cap: '#ffffff', rate: 10, skin: S[2] }]]],
    [3300, 1, 50, [[0, { top: '#fbf7ee', style: 'bald', hair: '#b9b4b0', shorts: 1, bot: '#7a6a58', prop: 'pack2', rate: 4.4 }]]],
    [3900, -1, 56, [[0, { top: '#f58fa0', style: 'long', prop: 'cup' }], [78, { top: '#4a5560', skin: S[1] }]]],
    [4500, 1, 60, [[0, { top: '#2c62b8', skin: S[2], prop: 'bag', bagc: '#f2b632', tash: 1 }]]],
  ].map(([x, d, v, ps]) => ({ x, d, v, ps: ps.map(([o, q]) => [o, one(q)]) }));
  const span = W + 700, at = (w) => ((w.x + w.d * w.v * T) % span + span) % span - 350;
  const far = [[100, 1, 40, { top: '#8fb3cf', prop: 'bag' }], [600, -1, 34, { top: '#e2a6a0', style: 'long' }], [900, 1, 46, { top: '#f2b632', skin: S[1] }], [300, 1, 42, { top: '#4f9d8a', style: 'scarf', hair: '#c96a86', skirt: '#4a3566', bot: '#4a3566', skin: S[1], prop: 'bag' }], [360, 1, 42, { top: '#e7d7c2', style: 'scarf', hair: '#3f7d91', skirt: '#6d4034', bot: '#6d4034' }]].map(([x, d, v, q]) => ({ x, d, v, q: one(q) }));
  const waiters = [one({ top: '#1d1a1c', bot: '#c7b38f', prop: 'tray', cap: '#1d1a1c', rate: 6.4 }), one({ top: '#1d1a1c', bot: '#c7b38f', prop: 'tray', style: 'pony', rate: 6 })];
  const queue = [one({ top: '#e94f37', still: 1, prop: 'tap', skin: S[1] }), one({ top: '#fff4dc', stripe: '#2f8f5b', still: 1, style: 'bob', prop: 'phone' }), one({ top: '#5b4a8a', still: 1, s: .95 })];
  const uncle = one({ top: '#fbf7ee', hair: '#8f8a88', style: 'short', w: 64 }), staff = one({ top: '#1d1a1c', cap: '#1d1a1c', style: 'pony', apron: '#e8622c', still: 1 });
  const boy = one({ top: '#fdf6e2', bot: '#e9dcc2', kid: 1, s: .9 }), rider = one({ top: '#e8622c', cap: '#e8622c', still: 1, prop: 'pack', skin: S[1] });
  let you = null;
  const spots = [['boy', 900, 620, 95], ['uncle', 2730, 480, 100], ['screen', 2990, 430, 110], ['kiosk', 3345, 560, 130], ['rider', 4160, 660, 150]];
  // Small talk. [group, seat, words]
  const talk = [['friends', 0, 'My treat lah!'], ['friends', 1, 'Where’s the last one?'], ['uncles', 1, 'Eh, what’s in the news?'], ['uncles', 0, 'Same as yesterday.'], ['family', 0, 'Eat more, so thin.'], ['family', 2, 'One more bite!'], ['family', 3, 'Egg first, then drink.'], ['office', 2, 'Back at two ah?'], ['office', 1, 'Two thirty lah.'], ['grandparents', 2, 'Blow first, hot.'], ['grandparents', 0, 'I raced your father here.'], ['teens', 1, 'Scan already?'], ['couple', 0, 'You said you weren’t hungry.'], ['students', 1, 'Who did the homework?'], ['students', 2, 'Not me.'], ['night', 3, 'Share with your sister.'], ['night', 0, 'Boss, kira!']];

  /* The place */
  function sky(x, w, a, b) { const g = c.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(x, 0, w, 640); }
  function shops(x0, n, night) { const cols = night ? ['#6b4a7a', '#4a5f8a', '#8a4f63'] : ['#f6c08f', '#a8d8c9', '#f5d98b', '#efa99a']; for (let i = 0; i < n; i++) { const x = x0 + i * 214, col = cols[i % cols.length]; box(x, 352 + (i % 2) * 22, 208, 280, 2, col); poly([[x - 6, 354 + (i % 2) * 22], [x + 104, 322 + (i % 2) * 22], [x + 214, 354 + (i % 2) * 22]], dark(col)); for (let j = 0; j < 3; j++) { box(x + 22 + j * 60, 402, 44, 78, [22, 22, 2, 2], night ? (j + i) % 2 ? '#ffd98a' : '#43355c' : '#fbf6e8'); line([[x + 44 + j * 60, 404], [x + 44 + j * 60, 478]], 3, dark(col)); } box(x, 500, 208, 14, 0, dark(col, .75)); box(x + 10, 530, 188, 90, 2, night ? '#ffbf69' : dark(col, .62)); for (let j = 0; j < 10; j++) box(x, 508 + (j % 1), 0, 0, 0, col); for (let j = 0; j < 7; j++) poly([[x + j * 30, 500], [x + j * 30 + 30, 500], [x + j * 30 + 26, 530], [x + j * 30 + 4, 530]], j % 2 ? '#fff' : (night ? '#b5445a' : '#e4573d')); } }
  function floor(x0, x1, a, b) { const rows = [612, 642, 682, 732, 794, 900]; for (let r = 0; r < 5; r++) { const sz = 104; for (let x = x0, i = 0; x < x1; x += sz, i++) { if (x + sz < cam - 200 || x > cam + vw + 200) continue; const f = (y) => (y - 612) / 288, sh = (x - cam - vw / 2); const px = (xx, y) => xx + (xx - cam - vw / 2) * f(y) * .0; void sh; c.fillStyle = (i + r) % 2 ? a : b; c.fillRect(px(x, 0), rows[r], Math.min(sz, x1 - x) + .6, rows[r + 1] - rows[r] + .6); } } }
  function frame(n, x, y, w, h) { box(x - 9, y - 9, w + 18, h + 18, 2, '#5c2f1e'); box(x, y, w, h, 0, '#fff'); pic(n, x, y, w, h, 'cover'); }
  function fan(x) { line([[x, 40], [x, 96]], 6, '#9dbfae'); const a = T * 5; for (let i = 0; i < 4; i++) { const q = Math.cos(a + i * TAU / 4); ell(x + q * 46, 104, Math.abs(q) * 46 + 3, 6, '#aac9b9'); } ell(x, 102, 18, 10, '#8fb3a1'); }
  function lamp(x, y) { line([[x, 40], [x, y]], 4, '#6d4a3c'); poly([[x - 30, y + 24], [x + 30, y + 24], [x + 12, y], [x - 12, y]], '#2f9c86'); circ(x, y + 26, 10, '#fff2c2'); }
  const num = () => 140 + Math.floor(T / 5);
  function back() {
    if (cam < 1030) {
    sky(0, 1020, '#8fd0e6', '#fbe7c0'); circ(820 + cam * .3, 250, 58, '#fff3c4'); c.globalAlpha = .4; [[90, 180], [170, 90], [300, 150], [560, 120], [700, 200]].forEach(([x, h], i) => box(x + cam * .35, 560 - h - 120, 76, h + 120, 4, '#7fb2c4')); [430, 474].forEach((x) => { box(x + cam * .35, 260, 30, 330, 8, '#7fb2c4'); poly([[x + cam * .35, 262], [x + 15 + cam * .35, 190], [x + 30 + cam * .35, 262]], '#7fb2c4'); }); c.globalAlpha = 1; shops(-30, 5); box(0, 612, 1020, 70, 0, '#8d8a91'); for (let x = 20; x < 1000; x += 120) box(x, 644, 60, 6, 0, '#f5efe2'); box(0, 680, 1020, 230, 0, '#e3a98c'); for (let x = 0; x < 1020; x += 102) line([[x, 684], [x, 900]], 2, '#cf8f72', 'butt'); line([[0, 770], [1020, 770]], 2, '#cf8f72', 'butt'); box(0, 676, 1020, 10, 0, '#f6f0e4');
    }
    if (cam + vw > 3550) {
    sky(3560, 900, '#2b2358', '#f08a5d'); circ(4330 - (W - vw - cam) * .12, 150, 34, '#ffe9b0'); shops(3600, 4, 1); box(3560, 612, 900, 70, 0, '#4a3f5c'); for (let x = 3580; x < 4400; x += 120) box(x, 644, 60, 6, 0, '#d9c7a8'); box(3560, 680, 900, 230, 0, '#8f5a5e'); for (let x = 3560; x < 4400; x += 102) line([[x, 684], [x, 900]], 2, '#7a474e', 'butt'); box(3560, 676, 900, 10, 0, '#d8b9a0');
    // street lights and bulbs at night
    for (let x = 3640; x < 4400; x += 46) { const y = 300 + Math.sin((x - 3640) / 92 * Math.PI) ** 2 * 26; circ(x, y, 12 + Math.sin(T * 3 + x) * 1.5, 'rgba(255,214,120,.28)'); circ(x, y, 5, '#ffe9a8'); }
    }
    // room
    box(1020, 0, 2540, 620, 0, MINT); box(1020, 452, 2540, 170, 0, TEAL); box(1020, 446, 2540, 10, 0, '#f4f7ee'); for (let x = 1020; x < 3560; x += 64) line([[x, 458], [x, 600]], 2, '#2b8f7b', 'butt'); box(1020, 600, 2540, 14, 0, '#20705f'); floor(1020, 3560, '#f2e6cf', '#cf5b3c'); box(1020, 0, 2540, 40, 0, '#b9dac6');
    [1270, 1800, 2330, 2860, 3390].forEach(fan); 
    frame('old', 1150, 330, 168, 126); frame('founder', 1360, 300, 120, 158);
    // a clock that tells the real time
    const now = new Date(), hh = (now.getHours() % 12 + now.getMinutes() / 60) / 12 * TAU, mm = now.getMinutes() / 60 * TAU; circ(1580, 370, 50, '#5c2f1e'); circ(1580, 370, 42, '#fffaf0'); for (let i = 0; i < 12; i++) circ(1580 + Math.sin(i / 12 * TAU) * 35, 370 - Math.cos(i / 12 * TAU) * 35, 2.4, INK); line([[1580, 370], [1580 + Math.sin(hh) * 20, 370 - Math.cos(hh) * 20]], 6, INK); line([[1580, 370], [1580 + Math.sin(mm) * 31, 370 - Math.cos(mm) * 31]], 4, INK); circ(1580, 370, 4, '#e94f37');
    // digital menu
    const dish = [['cup', 'TK 1+1', '5.70'], ['ckt', 'Char Kueh Teow', '10.90'], ['kaya', 'Croissant Kaya', '7.90'], ['donut', 'XL Donut', '8.90'], ['muffin', 'Spicy Muffin', '9.90'], ['pot', 'Lau Shu Fun', '10.90']]; box(1715, 296, 404, 176, 12, '#241a20'); for (let i = 0; i < 3; i++) { const [n, t, rm] = dish[(Math.floor(T / 4) * 1 + i) % 6], x = 1725 + i * 129; box(x, 306, 124, 156, 6, ['#f2b632', '#f7ead2', '#e94f37'][i]); pic(n, x + 14, 312, 96, 94); c.textAlign = 'center'; c.fillStyle = i === 2 ? '#fff' : INK; c.font = '700 14px "Nunito Sans", sans-serif'; c.fillText(t, x + 62, 426); c.font = '900 20px "Nunito Sans", sans-serif'; c.fillText('RM' + rm, x + 62, 450); }
    frame('table', 2230, 316, 190, 130);
    // counter
    box(2580, 300, 300, 12, 2, WOOD); box(2580, 372, 300, 12, 2, WOOD); for (let i = 0; i < 6; i++) pic(i % 2 ? 'pack' : 'pack2', 2590 + i * 48, 224, 44, 78); for (let i = 0; i < 8; i++) { box(2592 + i * 36, 340, 26, 32, 5, ['#c8452c', '#f2b632', '#f7f2e4', '#5c2f1e'][i % 4]); box(2595 + i * 36, 334, 20, 8, 2, '#8b4a2b'); }
    walker({ ...staff, still: 1 }, 2905, 726, -1, 1.04); walker({ ...uncle, still: 1, prop: 'pull' }, 2740, 722, 1, 1.08);
    { const a = (Math.sin(T * 1.6) + 1) / 2, x = 2772, top = 548 - a * 130, low = 590; limb(2748, 520, x + 12, top, 50, -1, 20, '#e6e0d2', S[0]); circ(x + 12, top, 10, S[0]); limb(2748, 528, x + 34, low, 50, 1, 20, '#fbf7ee', S[0]); line([[x + 24, top + 8], [x + 36, (top + low) / 2 + 4], [x + 38, low + 6]], 6, '#b9763f'); box(x + 2, top - 16, 34, 34, 5, '#b9c2c6'); box(x + 22, low - 6, 36, 36, 5, '#aab4b9'); steam(x + 40, low - 12); }
    box(2560, 596, 470, 124, 4, '#f7f2e4'); for (let y = 0; y < 3; y++) for (let x = 0; x < 13; x++) if ((x + y) % 2) box(2563 + x * 36, 612 + y * 36, 34, 34, 2, y % 2 ? '#e94f37' : '#f2b632'); box(2545, 586, 500, 20, 4, '#fafaf7'); box(2545, 604, 500, 5, 0, '#cfd3d0'); box(2600, 500, 56, 88, 10, '#b9c2c6'); box(2606, 486, 44, 18, 8, '#8e989d'); line([[2656, 560], [2674, 560], [2674, 572]], 6, '#8e989d'); steam(2628, 480); for (let i = 0; i < 4; i++) thing('cup', 2940 + (i % 2) * 34, 588 - ((i / 2) | 0) * 22, 1); thing('ice', 2870, 588, 1);
    // order display
    box(2945, 290, 250, 150, 10, '#1d1519'); c.textAlign = 'left'; c.font = '700 16px "Nunito Sans", sans-serif'; c.fillStyle = '#f2b632'; c.fillText('Preparing', 2962, 318); box(3073, 298, 114, 134, 6, Math.sin(T * 4) > 0 && T % 5 < 1.6 ? '#3cc48e' : '#2f9c86'); c.fillStyle = '#fff'; c.fillText('Ready', 3088, 322); c.font = '900 38px "Nunito Sans", sans-serif'; c.fillText(num(), 3086, 372); c.font = '700 22px "Nunito Sans", sans-serif'; c.fillText(num() - 1, 3088, 410); c.fillStyle = '#f7ead2'; for (let i = 1; i < 5; i++) c.fillText(num() + i, 2962 + ((i - 1) % 2) * 54, 356 + ((i - 1) >> 1) * 38);
    // kiosk and its queue
    box(3296, 700, 96, 12, 4, '#3b2b31'); box(3330, 560, 28, 144, 4, '#54434a'); box(3290, 396, 108, 190, 14, '#241a20'); box(3298, 404, 92, 174, 8, '#fff7e6'); box(3298, 404, 92, 34, [8, 8, 0, 0], '#e94f37'); pic('logo', 3320, 406, 48, 30); ['cup', 'ckt', 'donut', 'kaya'].forEach((n, i) => { box(3304 + (i % 2) * 42, 444 + ((i / 2) | 0) * 46, 38, 42, 5, '#f4e3c3'); pic(n, 3307 + (i % 2) * 42, 447 + ((i / 2) | 0) * 46, 32, 34); }); box(3304, 540, 80, 28, 8, '#2f9c86'); c.fillStyle = '#fff'; c.font = '700 15px "Nunito Sans", sans-serif'; c.textAlign = 'center'; c.fillText('Order', 3344, 560);
    queue.map((q, i) => [q, 3424 + i * 76]).forEach(([q, x]) => walker(q, x, 742, -1, 1.04));
  }
  function pillar(x) { box(x - 48, 0, 96, 800, 0, '#f0884f'); box(x - 48, 0, 20, 800, 0, '#dd7238'); box(x - 58, 560, 116, 250, 4, '#c8452c'); for (let y = 0; y < 5; y++) for (let i = 0; i < 2; i++) box(x - 50 + i * 52, 568 + y * 47, 48, 43, 3, (i + y) % 2 ? '#f7ead2' : '#2f9c86'); box(x - 64, 806, 128, 20, 3, '#8c2d1c'); box(x - 60, 0, 120, 40, 0, '#c8452c'); }
  function sign(x, y) { line([[x - 60, y - 20], [x + 110, y - 20]], 8, '#5c2f1e'); c.save(); c.translate(x + 30, y - 16); c.rotate(Math.sin(T * 1.1) * .035); line([[-50, 0], [-50, 18]], 4, '#5c2f1e'); line([[50, 0], [50, 18]], 4, '#5c2f1e'); box(-78, 16, 156, 128, 14, '#5c2f1e'); box(-70, 24, 140, 112, 9, '#fff7e6'); pic('logo', -60, 30, 120, 100); c.restore(); }
  let say = null, nextSay = 1;
  function bubble() {
    if (still) return; if (T > nextSay) { const vis = talk.filter(([id]) => { const g = G.find((v) => v.id === id); return g.x > cam + 110 && g.x < cam + vw - 110; }); if (vis.length) say = { v: vis[Math.floor(Math.random() * vis.length)], t: T }; nextSay = T + 2.9; }
    if (!say || T - say.t > 2.5) return; const [id, i, words] = say.v, g = G.find((v) => v.id === id), q = g.people[i]; if (!q._ || g.x < cam || g.x > cam + vw) return; const x = g.x + q._.hx * g.S, y = g.y + (q._.hy - 42 * q.s) * g.S, a = ease((T - say.t) * 5) * (1 - ease((T - say.t - 2.2) * 4)); c.font = '700 25px "Nunito Sans", sans-serif'; const w = c.measureText(words).width + 40; c.save(); c.globalAlpha = a; c.translate(x, y + (1 - a) * 10); const bx = Math.max(cam + 12 + w / 2, Math.min(cam + vw - 12 - w / 2, x)) - x; box(bx - w / 2, -58, w, 46, 23, '#fff'); poly([[-9, -14], [11, -14], [0, 2]], '#fff'); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(words, bx, -27); c.restore();
  }
  function draw() {
    c.setTransform(k, 0, 0, k, -cam * k, 0); back();
    far.forEach((w) => { const x = ((w.x + w.d * w.v * T) % 1200 + 1200) % 1200 - 100; if (x < 1030) { c.save(); c.beginPath(); c.rect(-100, 0, 1120, 900); c.clip(); walker(w.q, x, 690, w.d, .62); c.restore(); } });
    { const x = 4600 - (T * 190 + 500) % 1500; c.save(); c.beginPath(); c.rect(3560, 0, 900, 900); c.clip(); bike(x, 676, -1, .72, { col: '#e94f37', box: 1, rider: rider }); c.restore(); } { const x = (T * 170) % 1700 - 300; c.save(); c.beginPath(); c.rect(0, 0, 1020, 900); c.clip(); bike(x, 676, 1, .7, { col: '#2c62b8', rider: boyDad }); c.restore(); }
    const on = (x, m = 330) => x > cam - m && x < cam + vw + m;
    G.filter((g) => !g.row && on(g.x)).forEach(table);
    waiters.forEach((q, i) => { const u = (T * (i ? 62 : 70) + i * 1400) % 3000, x = u < 1500 ? 1120 + u : 4120 - u, d = u < 1500 ? 1 : -1; if (on(x)) walker(q, x, 752, d, 1.08); });
    if (on(905)) bike(905, 748, 1, 1, { col: '#c23a1e', basket: 1, rider: boy }); if (on(1010)) { pillar(1020); sign(1096, 200); } if (on(3560)) pillar(3560);
    if (on(4160)) { bike(4205, 800, -1, 1.18, { col: '#2f9c86', box: 1 }); walker(rider, 4090, 802, 1, 1.18); }
    const late = []; if (you) { const g = G[0]; if (!you.sat) { you.x += still ? 999 : Math.min(150 * (T - you.t), Math.abs(you.to - you.x)); you.t = T; if (you.x >= you.to - 1) { you.sat = 1; g.empty = []; g.people.push(person({ slot: 'R', top: '#e94f37', hold: 'ice', style: you.q.style, skin: you.q.skin, w: 56, ph: 3 })); you.done(); } else late.push(() => walker(you.q, you.x, 826, 1, 1.2)); } }
    G.filter((g) => g.row && on(g.x)).forEach(table); late.forEach((f) => f());
    walks.forEach((w) => w.ps.forEach(([o, q]) => { const x = at(w) + o * 1.3; if (on(x, 120)) walker(q, x, 892, w.d, 1.26); })); { const x = ((T * 66 + 500) % span) - 350; spots.cat = x; if (on(x)) cat(x, 884, 1); }
    // the day gets later as you walk
    const n = ease((p - .45) / .55); if (n) { c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(${Math.round(255 - 42 * n)},${Math.round(255 - 74 * n)},${Math.round(255 - 62 * n)},1)`; c.fillRect(cam, 0, vw, H); c.globalCompositeOperation = 'lighter'; [2100, 2660, 3230, 3800, 4200].forEach((x) => { if (!on(x, 420)) return; const g = c.createRadialGradient(x, 330, 10, x, 420, 430); g.addColorStop(0, `rgba(255,180,90,${.34 * n})`); g.addColorStop(1, 'rgba(255,150,60,0)'); c.fillStyle = g; c.fillRect(x - 430, 0, 860, H); }); c.globalCompositeOperation = 'source-over'; }
    bubble();
  }
  const boyDad = one({ top: '#4f9d8a', cap: '#f2b632' });

  /* Outside world */
  let last = 0, live = true, raf;
  const tick = (ms) => { raf = 0; if (!live) return; const dt = Math.min(.05, (ms - last) / 1000 || 0); last = ms; T += dt; draw(); raf = requestAnimationFrame(tick); };
  const size = () => { const b = cv.getBoundingClientRect(), r = Math.min(devicePixelRatio || 1, 2); cv.width = b.width * r; cv.height = b.height * r; k = cv.height / H; vw = cv.width / k; pan(p); };
  const pan = (v) => { p = v; cam = Math.max(0, W - vw) * p; if (still) draw(); };
  const toWorld = (e) => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * vw + cam, (e.clientY - b.top) / b.height * H]; };
  function hit(e) { const [x, y] = toWorld(e); if (Math.abs(x - (spots.cat + 20)) < 60 && y > 800) return { id: 'cat', x, y: 800 }; for (const g of [...G].sort((a, b) => b.row - a.row)) if (Math.abs(x - g.x) < 170 * g.S && y < g.y + 10 && y > g.y - 235 * g.S) return { id: g.id, x: g.x, y: g.y - 240 * g.S }; for (const [id, sx, sy, r] of spots) if (Math.hypot(x - sx, y - sy) < r) return { id, x: sx, y: sy - r * .8 }; return null; }
  addEventListener('resize', size); size(); T = 3; draw(); document.fonts?.ready.then(draw);
  return {
    draw, pan, hit, get cam() { return cam; }, get k() { const b = cv.getBoundingClientRect(); return b.height / H; },
    hover(id) { G.forEach((g) => { g.hot = g.id === id; }); if (still) draw(); },
    spot(id) { const g = G.find((v) => v.id === id); if (g) return { id, x: g.x, y: g.y - 240 * g.S }; const s = spots.find((v) => v[0] === id); return { id, x: s[1], y: s[2] - s[3] * .8 }; },
    at(x) { return Math.max(0, Math.min(1, (x - vw / 2) / Math.max(1, W - vw))); },
    play(v) { live = v && !still; if (live && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } },
    sit(done) { if (you) return false; you = { x: -80, to: 238 + 122 * 1.2, t: T, q: person({ top: '#e94f37', style: ['short', 'bob', 'curly', 'pony'][Math.floor(Math.random() * 4)], skin: S[Math.floor(Math.random() * 3)], name: 'You' }), done }; if (still) { draw(); draw(); } return true; },
  };
};
