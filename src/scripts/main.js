{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const B = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v => (v + .5) / 16);

// visibility gate: animations pause off-screen
const vis = new WeakMap(), waiters = new WeakMap();
const io = new IntersectionObserver(es => es.forEach(e => {
  vis.set(e.target, e.isIntersecting);
  if (e.isIntersecting) (waiters.get(e.target) || []).splice(0).forEach(r => r());
}));
const seen = el => vis.get(el) ? Promise.resolve() : new Promise(r => { if (!waiters.has(el)) waiters.set(el, []); waiters.get(el).push(r); });

function mask(cols, rows, src) {
  if (cols < 1 || rows < 1) return new Float32Array(0);
  const c = document.createElement('canvas'); c.width = cols; c.height = rows;
  const g = c.getContext('2d'); g.fillStyle = '#000';
  if (typeof src === 'function') src(g, cols, rows);
  else if (src) {
    let s = rows * 1.25; g.font = `800 ${s}px Inter, sans-serif`;
    const w = g.measureText(src).width; if (w > cols * .98) s *= cols * .98 / w;
    g.font = `800 ${s}px Inter, sans-serif`;
    g.fillText(src, 0, rows * .5 + s * .36);
  }
  const d = g.getImageData(0, 0, cols, rows).data, m = new Float32Array(cols * rows);
  for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] / 255;
  return m;
}

// dithered field: target mask mixed with noise; heat (cursor) and col (ambient band) re-noise
function field(cv, src, cell) {
  const f = { cv, src, cell, a: 0 };
  f.size = () => {
    const r = cv.getBoundingClientRect(), dpr = devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    f.ctx = cv.getContext('2d'); f.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    f.cols = Math.floor(r.width / cell); f.rows = Math.floor(r.height / cell);
    f.m = mask(f.cols, f.rows, f.src); f.heat = new Float32Array(f.cols * f.rows); f.col = new Float32Array(f.cols);
  };
  f.set = src => { f.src = src; f.m = mask(f.cols, f.rows, src); };
  f.draw = () => {
    const { ctx, cols, rows, m, heat, col } = f, cs = getComputedStyle(cv);
    const gr = ctx.createLinearGradient(0, 0, cols * cell, rows * cell);
    gr.addColorStop(0, cs.color); gr.addColorStop(1, cs.caretColor);
    ctx.clearRect(0, 0, cv.width, cv.height); ctx.fillStyle = gr; ctx.beginPath();
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = y * cols + x, mix = (f.ax ? f.ax(x / cols) : f.a) * (1 - Math.max(heat[i], col[x]));
      const v = m[i] * mix + Math.random() * (1 - mix) * .85;
      if (v > B[(x & 3) + (y & 3) * 4]) ctx.rect(x * cell, y * cell, cell - .6, cell - .6);
    }
    ctx.fill();
  };
  f.size();
  return f;
}

function denoise(f, ms, onStep, from = 0) {
  if (reduce) { f.a = 1; f.draw(); onStep?.(30); return Promise.resolve(); }
  return new Promise(done => {
    const t0 = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - t0) / ms);
      f.a = from + (1 - from) * (1 - (1 - t) ** 3); f.draw(); onStep?.(Math.round(t * 30));
      t < 1 ? requestAnimationFrame(tick) : done();
    };
    requestAnimationFrame(tick);
  });
}

function addHeat(f, e) {
  const r = f.cv.getBoundingClientRect(), cx = (e.clientX - r.left) / f.cell, cy = (e.clientY - r.top) / f.cell, R = 9;
  for (let y = Math.max(0, cy - R | 0); y < Math.min(f.rows, cy + R); y++)
    for (let x = Math.max(0, cx - R | 0); x < Math.min(f.cols, cx + R); x++) {
      const d = Math.hypot(x - cx, y - cy) / R, i = y * f.cols + x;
      if (d < 1) f.heat[i] = Math.max(f.heat[i], 1 - d);
    }
}

// cursor stirs noise, which then settles back on its own
function stir(f) {
  if (reduce) return;
  let run = false;
  const loop = () => { let m = 0; for (let i = 0; i < f.heat.length; i++) { f.heat[i] *= .9; if (f.heat[i] > m) m = f.heat[i]; } f.draw(); run = m > .01; if (run) requestAnimationFrame(loop); };
  f.cv.addEventListener('pointermove', e => { addHeat(f, e); if (!run) { run = true; requestAnimationFrame(loop); } });
}

// hero: denoise once, then breathe forever (a resampling band sweeps across) at ~30fps
function hero() {
  const cv = document.getElementById('noise');
  const f = field(cv, 'dmlx', 5); io.observe(cv);
  cv.addEventListener('pointermove', e => addHeat(f, e));
  denoise(f, 1800).then(async () => {
    if (reduce) return;
    let last = 0;
    while (true) {
      await seen(cv);
      const now = await new Promise(requestAnimationFrame);
      if (now - last < 33) continue; last = now;
      const p = (now % 9000) / 6000, bx = p * (f.cols + 60) - 30;
      for (let x = 0; x < f.cols; x++) f.col[x] = p <= 1 ? .7 * Math.exp(-(((x - bx) / 7) ** 2)) : 0;
      for (let i = 0; i < f.heat.length; i++) f.heat[i] *= .9;
      f.draw();
    }
  });
  return f;
}

// difflx: chat → agent plan → denoise into image 1 → "remove the boat" → partial re-noise into v2
const lake = boat => (g, w, h) => {
  let s = g.createLinearGradient(0, 0, 0, h * .55); s.addColorStop(0, 'rgba(0,0,0,.04)'); s.addColorStop(1, 'rgba(0,0,0,.4)');
  g.fillStyle = s; g.fillRect(0, 0, w, h * .55);
  let r = g.createRadialGradient(w * .32, h * .5, 1, w * .32, h * .5, h * .26); r.addColorStop(0, '#000'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, w, h * .55);
  g.fillStyle = '#000'; g.globalAlpha = .6; g.beginPath(); g.moveTo(0, h * .55);
  for (let x = 0; x <= w; x += 4) g.lineTo(x, h * (.47 + .04 * Math.sin(x / w * 7) + .02 * Math.sin(x / w * 19)));
  g.lineTo(w, h * .55); g.fill();
  for (let y = h * .58; y < h; y += 3) { g.globalAlpha = .12 + (y / h) * .35; g.fillRect(0, y, w, 1.4); }
  g.globalAlpha = .55; g.fillRect(w * .26, h * .58, w * .12, 1); g.fillRect(w * .23, h * .63, w * .18, 1);
  if (boat) {
    g.globalAlpha = 1; g.beginPath(); g.moveTo(w * .55, h * .7); g.lineTo(w * .8, h * .7); g.lineTo(w * .76, h * .77); g.lineTo(w * .59, h * .77); g.fill();
    g.fillRect(w * .66, h * .56, 1.5, h * .14);
    g.globalAlpha = .3; g.fillRect(w * .57, h * .8, w * .22, 1.5);
  }
};

function macDemo() {
  const stage = document.getElementById('macstage'), chat = document.getElementById('chat');
  const meta = document.getElementById('macstep'), ver = document.getElementById('macver');
  const f = field(document.getElementById('macimg'), null, 4); io.observe(stage); f.a = 1;
  stir(f);
  const say = async (who, text) => {
    const m = document.createElement('div'); m.className = 'msg ' + who; chat.append(m);
    if (who === 'b' || reduce) { m.textContent = text; return; }
    for (const ch of text) { m.textContent += ch; await sleep(28); }
  };
  if (reduce) { say('u', 'a rowboat on a calm lake at dawn'); f.set(lake(true)); f.a = 1; f.draw(); meta.textContent = 'image 1'; ver.textContent = 'v1'; return f; }
  (async () => {
    while (true) {
      await seen(stage);
      chat.innerHTML = ''; f.set(null); f.a = 1; f.draw(); meta.textContent = 'ready'; ver.textContent = '';
      await sleep(600);
      await say('u', 'a rowboat on a calm lake at dawn');
      await sleep(400); await say('b', 'new image · FLUX.2 Klein 4B · memory ok');
      f.set(lake(true)); f.a = 0;
      await denoise(f, 2600, s => meta.textContent = `step ${s}/30`);
      meta.textContent = 'image 1'; ver.textContent = 'v1';
      await sleep(1800); await seen(stage);
      await say('u', 'remove the boat');
      await sleep(400); await say('b', 'edit image 1 · FLUX.2 Klein 4B');
      f.set(lake(false));
      await denoise(f, 2000, s => meta.textContent = `step ${s}/30`, .3);
      meta.textContent = 'image 1'; ver.textContent = 'v1 · v2';
      await sleep(3400);
    }
  })();
  return f;
}

// Topokkey: type in the draft box → Check → verdict + fixes → Insert → message lands in the chat
function phoneDemo() {
  const stage = document.getElementById('phonestage'), dbox = document.getElementById('dbox'), cbtn = document.getElementById('cbtn');
  const kb = document.getElementById('kb'), rv = document.getElementById('review'), host = document.getElementById('host');
  io.observe(stage);
  const key = (k, c = '') => `<span class="k ${c}" data-k="${k}">${k}</span>`;
  kb.innerHTML = `<div class="kr">${[...'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ'].map(k => key(k)).join('')}</div>
    <div class="kr"><span class="k pad"></span>${[...'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ'].map(k => key(k)).join('')}<span class="k pad"></span></div>
    <div class="kr"><span class="k fn">⇧</span>${[...'ㅋㅌㅊㅍㅠㅜㅡ'].map(k => key(k)).join('')}<span class="k fn">⌫</span></div>
    <div class="kr"><span class="k fn">123</span><span class="k fn">🌐</span><span class="k sp" data-k=" ">한국어</span><span class="k fn" style="flex:1.9">return</span></div>`;
  const I = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', F = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
  const jamo = ch => { const c = ch.charCodeAt(0) - 0xAC00; if (c < 0 || c > 11171) return [ch]; return [I[c / 588 | 0], V[(c % 588) / 28 | 0], F[c % 28]].filter(j => j.trim()); };
  const S = '친구을 만나러 학교에 가는중이에요', FIXED = '친구를 만나러 학교에 가는 중이에요';
  const caret = '<span class="caret"></span>';
  const press = async k => { const el = kb.querySelector(`[data-k="${k}"]`); if (el) { el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); } await sleep(75); };
  const tap = async el => { el.classList.add('tap'); await sleep(220); el.classList.remove('tap'); };
  const issues = `
    <div class="issue"><i>을/를</i><span class="del">친구을</span> → <span class="add">친구를</span><p>친구 ends in a vowel, so the object particle is 를.</p></div>
    <div class="issue"><i>␣</i><span class="del">가는중이에요</span> → <span class="add">가는 중이에요</span><p>중 is a dependent noun here. Write it as its own word.</p></div>`;
  if (reduce) { dbox.textContent = S; rv.className = 'review on'; rv.innerHTML = `<div class="rhead"><span class="vchip">! Needs fixing</span><span class="pill">Keyboard</span></div>${issues}`; return; }
  (async () => {
    while (true) {
      await seen(stage);
      host.querySelectorAll('.out').forEach(b => b.remove());
      dbox.innerHTML = ''; rv.className = 'review'; await sleep(800);
      let s = '';
      for (const ch of S) { for (const j of jamo(ch)) await press(j); s += ch; dbox.innerHTML = s + caret; }
      await sleep(500); await tap(cbtn);
      rv.innerHTML = `<div class="rhead"><span class="vchip busy">Checking your sentence…</span><span class="pill">Keyboard</span></div><div class="skel"></div><div class="skel"></div>`;
      rv.className = 'review on'; await sleep(1100);
      rv.innerHTML = `<div class="rhead"><span class="vchip">! Needs fixing</span><span class="pill">Keyboard</span></div>${issues}
        <div class="rfoot"><span>2 of 2 fixes</span><span class="cbtn" id="ins">Insert</span></div>`;
      await sleep(2600); await seen(stage);
      await tap(document.getElementById('ins'));
      rv.className = 'review'; dbox.innerHTML = '';
      const b = document.createElement('div'); b.className = 'bub out'; b.textContent = FIXED; host.append(b);
      await sleep(3200);
    }
  })();
}

const fields = [];

// text denoise: glyph noise resolves into the real characters; layout never shifts
const GL = '░▒▓█▚▞▖▗▘▝▙▟';
function prep(el) {
  if (el._ch) return el._ch;
  const t = el.textContent; el.setAttribute('aria-label', t);
  el.innerHTML = [...t].map(c => c === ' ' ? ' ' : `<span class="ch" aria-hidden="true">${c.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join('');
  return el._ch = [...el.querySelectorAll('.ch')];
}
function textDenoise(el, ms = 900) {
  if (reduce || el._busy) return;
  const ch = prep(el), n = ch.length, r = ch.map((_, i) => Math.random() * .55 + i / n * .45);
  el._busy = true; const t0 = performance.now();
  const tick = now => {
    const p = Math.min(1, (now - t0) / ms);
    ch.forEach((c, i) => p < r[i] ? c.dataset.g = GL[Math.random() * GL.length | 0] : delete c.dataset.g);
    p < 1 ? requestAnimationFrame(tick) : el._busy = false;
  };
  requestAnimationFrame(tick);
}
const tio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { textDenoise(e.target, 1000); tio.unobserve(e.target); } }), { threshold: .6 });
document.querySelectorAll('h1').forEach(h => tio.observe(h));
document.querySelectorAll('.links a, .mark, .mail a').forEach(a => a.addEventListener('pointerenter', () => textDenoise(a, 450)));

// nav strip: scroll progress drawn as dithered noise with a fuzzy leading edge
{
  const cv = document.getElementById('strip'), ctx = cv.getContext('2d'), C = 3;
  const draw = () => {
    const w = cv.clientWidth, dpr = devicePixelRatio || 1; cv.width = w * dpr; cv.height = C * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight), cols = w / C | 0, cs = getComputedStyle(cv);
    const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, cs.color); g.addColorStop(1, cs.caretColor);
    ctx.fillStyle = g; ctx.beginPath();
    for (let x = 0; x < cols; x++) { const d = x / cols - p, v = d < 0 ? 1 : Math.max(0, 1 - d * 12); if (Math.random() < v * .9 + .04) ctx.rect(x * C, 0, C - .5, C); }
    ctx.fill();
  };
  const heroEl = document.querySelector('.hero');
  const update = () => { const on = heroEl.getBoundingClientRect().bottom < 60; cv.classList.toggle('on', on); if (on) draw(); };
  let q = 0; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; update(); }); }, { passive: true });
  addEventListener('resize', update); update();
}

document.fonts.ready.then(() => {
  fields.push(hero(), macDemo());
  // Work band: a signal line, noisy on the left (week 0), clean on the right (ship)
  {
    const cv = document.getElementById('signal');
    const wave = (g, w, h) => { g.strokeStyle = '#000'; g.lineWidth = Math.max(3, h * .07); g.lineJoin = 'round'; g.beginPath();
      for (let x = 0; x <= w; x++) { const t = x / w, y = h * .5 + h * .26 * Math.sin(t * 9.5) * (0.55 + .45 * Math.sin(t * 2.3)); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
    const f = field(cv, wave, 4); f.ax = t => Math.min(1, Math.max(0, (t - .08) / .62)) ** 1.4;
    fields.push(f); io.observe(cv); stir(f); f.draw();
  }
  phoneDemo();
  const ro = new ResizeObserver(() => fields.forEach(f => { f.size(); f.draw(); }));
  fields.forEach(f => ro.observe(f.cv));
});

document.getElementById('theme').addEventListener('click', () => {
  const r = document.documentElement, dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  r.dataset.theme = dark ? 'light' : 'dark';
  fields.forEach(f => f.draw());
});

document.getElementById('copy').addEventListener('click', async e => {
  try { await navigator.clipboard.writeText('hello@dmlx.app'); e.target.textContent = e.target.dataset.copied || 'Copied'; }
  catch { e.target.textContent = e.target.dataset.copyFail || 'Select & copy'; }
});
}
