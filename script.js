'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pick = a => a[Math.floor(Math.random() * a.length)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const page = document.body.dataset.page;
const profile = () => store.get('lu_profile', { you: '', them: '', since: '' });
const EMOS = [
  { id: 'love', e: '❤️', n: 'Love', c: '#ff4d8d', s: ['I love you more than I know how to say.', 'Every day with you feels like my favourite day.', 'You are my home, my peace, my person.'] },
  { id: 'happy', e: '😊', n: 'Happy', c: '#ffb02e', s: ['You make me smile for no reason at all.', 'Today is beautiful because you are in it.', 'Being with you feels like sunshine.'] },
  { id: 'miss', e: '🥺', n: 'Missing you', c: '#a78bfa', s: ['I miss you so much it hurts a little.', 'Every minute without you feels too long.', 'Come back soon, my heart is waiting.'] },
  { id: 'grateful', e: '🙏', n: 'Grateful', c: '#34d399', s: ['Thank you for choosing me, every single day.', 'Thank you for being patient with my heart.', 'I am so lucky to have you.'] },
  { id: 'excited', e: '🥳', n: 'Excited', c: '#fb7185', s: ['I cannot wait to see you again!', 'Our next adventure is going to be perfect.', 'My heart is dancing just thinking of you.'] },
  { id: 'sad', e: '😢', n: 'Sad', c: '#60a5fa', s: ['I am feeling low today, and I need you close.', 'Sometimes my heart feels heavy. Stay with me?', 'Your voice is all I need right now.'] },
  { id: 'sorry', e: '💔', n: 'Sorry', c: '#f87171', s: ['I am sorry. I never want to hurt you.', 'Please forgive me, I love you too much to lose you.', 'I was wrong, and I want to make it right.'] },
  { id: 'hug', e: '🤗', n: 'Need a hug', c: '#f472b6', s: ['I just need one of your warm hugs right now.', 'Hold me tight and tell me it is okay.', 'Your hug is my safest place.'] }
];
const emoOf = id => EMOS.find(x => x.id === id) || EMOS[0];
const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_');
const dec = s => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));
const shareLink = m => new URL('reveal.html', location.href).href + '#' + enc({ e: m.emo, l: m.level, m: m.msg, f: m.from, t: m.to, d: m.date });

function layer() {
  let l = $('.float-layer');
  if (!l) { l = document.createElement('div'); l.className = 'float-layer'; document.body.prepend(l); }
  return l;
}
const SYMS = ['💖', '💕', '💗', '💓', '✨', '🌸', '💞'];
function floater() {
  if (document.hidden) return;
  const s = document.createElement('span');
  s.textContent = pick(SYMS);
  s.style.left = Math.random() * 100 + 'vw';
  s.style.fontSize = 14 + Math.random() * 26 + 'px';
  s.style.animationDuration = 8 + Math.random() * 10 + 's';
  s.style.setProperty('--dx', Math.random() * 160 - 80 + 'px');
  layer().appendChild(s);
  setTimeout(() => s.remove(), 19000);
}
function stars() {
  for (let i = 0; i < 32; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    s.style.left = Math.random() * 100 + 'vw';
    s.style.top = Math.random() * 100 + 'vh';
    s.style.animationDelay = Math.random() * 3 + 's';
    layer().appendChild(s);
  }
}
function burst(x, y, emoji = '💖', n = 12) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.className = 'pop'; s.textContent = emoji;
    s.style.left = x + 'px'; s.style.top = y + 'px';
    s.style.fontSize = 16 + Math.random() * 16 + 'px';
    document.body.appendChild(s);
    const a = Math.PI * 2 * i / n + Math.random() * .5, d = 60 + Math.random() * 90;
    s.animate([
      { transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d}px)) scale(1.2) rotate(${Math.random() * 80 - 40}deg)`, opacity: 0 }
    ], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => s.remove();
  }
}
function rain(emoji, n = 40) {
  for (let i = 0; i < n; i++) {
    setTimeout(() => {
      const s = document.createElement('span');
      s.className = 'pop'; s.textContent = emoji;
      s.style.left = Math.random() * 100 + 'vw'; s.style.top = '-40px';
      s.style.fontSize = 18 + Math.random() * 24 + 'px';
      document.body.appendChild(s);
      s.animate([
        { transform: 'translateY(0) rotate(0)', opacity: 1 },
        { transform: `translateY(${innerHeight + 80}px) rotate(${Math.random() * 720 - 360}deg)`, opacity: .9 }
      ], { duration: 2500 + Math.random() * 2500, easing: 'ease-in' }).onfinish = () => s.remove();
    }, i * 70);
  }
}
let lastTrail = 0;
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const now = Date.now(); if (now - lastTrail < 70) return; lastTrail = now;
  const s = document.createElement('span');
  s.className = 'pop'; s.textContent = '💗';
  s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.style.fontSize = '14px';
  document.body.appendChild(s);
  s.animate([{ transform: 'translate(-50%,-50%)', opacity: .9 }, { transform: 'translate(-50%,-60px) scale(.4)', opacity: 0 }], { duration: 900 }).onfinish = () => s.remove();
});
addEventListener('pointerdown', e => {
  if (e.target.closest('input,textarea,.music')) return;
  burst(e.clientX, e.clientY, '💖', 8);
});
function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2200);
  setTimeout(() => t.remove(), 2700);
}
async function typeInto(el, text, speed = 40) {
  el.textContent = '';
  for (const ch of text) { el.textContent += ch; await sleep(speed); }
}
async function eraseInto(el, speed = 18) {
  while (el.textContent.length) { el.textContent = el.textContent.slice(0, -1); await sleep(speed); }
}

const MUSIC_FILE = '';
const Music = (() => {
  let ctx, master, timer, step = 0, next = 0, on = false, audio;
  const BPM = 72, SD = 60 / BPM / 2;
  const chords = [[48, 60, 64, 67], [45, 57, 60, 64], [41, 53, 57, 60], [43, 55, 59, 62]]; // C Am F G
  const PENT = [72, 74, 76, 79, 81, 84];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = .5;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
    const dly = ctx.createDelay(); dly.delayTime.value = .38;
    const fb = ctx.createGain(); fb.gain.value = .35;
    const wet = ctx.createGain(); wet.gain.value = .5;
    master.connect(lp); lp.connect(ctx.destination);
    lp.connect(dly); dly.connect(fb); fb.connect(dly); dly.connect(wet); wet.connect(ctx.destination);
  }
  function tone(f, t, d, v, type) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + .015);
    g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + d + .05);
  }
  function sched() {
    while (next < ctx.currentTime + .25) {
      const ch = chords[Math.floor(step / 8) % 4], i = step % 8;
      tone(hz(ch[[0, 1, 2, 3, 2, 1, 2, 3][i]] + 12), next, 1.4, .15, 'triangle');
      if (i === 0) {
        tone(hz(ch[0] - 12), next, 3.4, .22, 'sine');
        tone(hz(ch[1]), next, 3.4, .06, 'sine');
        tone(hz(ch[2]), next, 3.4, .06, 'sine');
      }
      if (i % 2 === 0 && Math.random() < .45) tone(hz(pick(PENT)), next, 1.8, .11, 'sine');
      next += SD; step++;
    }
  }
  async function start() {
    try {
      if (MUSIC_FILE) {
        audio = audio || new Audio(MUSIC_FILE);
        audio.loop = true; audio.volume = .6; audio.currentTime = store.get('lu_mt', 0);
        await audio.play();
      } else {
        if (!ctx) init();
        ctx.resume();
        await sleep(150);
        if (ctx.state !== 'running') return false;
        clearInterval(timer);
        next = ctx.currentTime + .05;
        timer = setInterval(sched, 100);
      }
      on = true; return true;
    } catch (e) { return false; }
  }
  function stop() {
    clearInterval(timer);
    if (audio) { store.set('lu_mt', audio.currentTime); audio.pause(); }
    if (ctx) ctx.suspend();
    on = false;
  }
  addEventListener('beforeunload', () => { if (audio && on) store.set('lu_mt', audio.currentTime); });
  return { start, stop, get on() { return on; } };
})();

function mountMusicButton() {
  const b = document.createElement('button');
  b.className = 'music'; b.type = 'button';
  document.body.appendChild(b);
  let wanted = store.get('lu_music', true), busy = false;
  const paint = () => {
    b.classList.toggle('on', Music.on);
    b.textContent = Music.on ? '🔊' : '🔇';
    b.title = Music.on ? 'Turn music off' : 'Turn music on';
    b.setAttribute('aria-label', b.title);
    b.setAttribute('aria-pressed', String(Music.on));
  };
  const start = async () => {
    if (!wanted || busy || Music.on) return;
    busy = true;
    await Music.start(); busy = false;
    if (!wanted) Music.stop();
    paint();
  };
  b.onclick = () => {
    if (Music.on || (busy && wanted)) { wanted = false; Music.stop(); }
    else { wanted = true; start(); }
    store.set('lu_music', wanted); paint();
  };
  const unlock = e => { if (!e.target.closest?.('.music')) start(); };
  document.addEventListener('click', unlock, true);
  document.addEventListener('keydown', unlock, true);
  paint(); start();
}

let leaving = false;
function buildOverlay() {
  let o = $('#tr');
  if (o) return o;
  o = document.createElement('div'); o.id = 'tr';
  o.innerHTML =
    '<div class="tr-fill"></div>' +
    '<div class="tr-heart"><svg viewBox="0 0 32 29"><path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z"/></svg></div>' +
    '<div class="tr-curtain">' + '<i></i>'.repeat(8) + '</div>' +
    '<div class="tr-circle"></div>';
  document.body.appendChild(o);
  return o;
}
const TR_MS = { heart: 800, curtain: 520, circle: 800 };
function runTr(type, dir, x, y, dur) {
  const o = buildOverlay();
  if (o.getAnimations) o.getAnimations({ subtree: true }).forEach(a => a.cancel());
  const parts = { fill: $('.tr-fill', o), heart: $('.tr-heart', o), curtain: $('.tr-curtain', o), circle: $('.tr-circle', o) };
  const shown = { fill: type === 'heart', heart: type === 'heart', curtain: type === 'curtain', circle: type === 'circle' };
  Object.keys(parts).forEach(k => parts[k].style.display = shown[k] ? (k === 'curtain' ? 'flex' : 'block') : 'none');
  x = x ?? innerWidth / 2; y = y ?? innerHeight / 2;
  const inn = dir === 'in', D = dur ?? TR_MS[type] ?? 800;
  const opt = (delay = 0) => ({ duration: D, delay, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
  const anims = [];
  if (type === 'heart') {
    const s0 = 'translate(-50%,-50%) scale(0)', s1 = 'translate(-50%,-50%) scale(18)';
    anims.push(parts.heart.animate({ transform: inn ? [s0, s1] : [s1, s0] }, opt()));
    // solid layer fades in at the end so the corners are always covered
    anims.push(parts.fill.animate(inn ? { opacity: [0, 0, 1], offset: [0, .6, 1] } : { opacity: [1, 1, 0], offset: [0, .4, 1] }, opt()));
  } else if (type === 'curtain') {
    $$('i', parts.curtain).forEach((s, i) => {
      const k = inn ? ['translateY(-101%)', 'translateY(0)'] : ['translateY(0)', 'translateY(101%)'];
      anims.push(s.animate({ transform: k }, opt(D === 0 ? 0 : i * 45)));
    });
  } else {
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const sc = Math.ceil(R * 2 / 100) + 2;
    parts.circle.style.left = x + 'px'; parts.circle.style.top = y + 'px';
    anims.push(parts.circle.animate({ transform: inn ? ['scale(0)', `scale(${sc})`] : [`scale(${sc})`, 'scale(0)'] }, opt()));
  }
  return Promise.all(anims.map(a => a.finished)).then(() => {
    if (!inn) { anims.forEach(a => a.cancel()); Object.values(parts).forEach(p => p.style.display = 'none'); }
  });
}
function go(url, type, x, y) {
  if (leaving) return;
  leaving = true;
  if (type === 'random') type = pick(['heart', 'curtain', 'circle']);
  sessionStorage.setItem('tr', JSON.stringify({ type, x, y }));
  document.body.classList.add('leaving');
  runTr(type, 'in', x, y).then(() => { location.href = url; });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-transition]');
  if (!a || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  go(a.href, a.dataset.transition, e.clientX, e.clientY);
});
/* warm the next page while the pointer is over the link */
const prefetched = new Set();
document.addEventListener('pointerover', e => {
  const a = e.target.closest && e.target.closest('a[data-transition]');
  if (!a) return;
  const u = a.href.split('#')[0];
  if (prefetched.has(u)) return;
  prefetched.add(u);
  const l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.appendChild(l);
});
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
(function arrive() {
  const raw = sessionStorage.getItem('tr');
  setTimeout(() => document.documentElement.classList.remove('covering'), 2500); // safety net
  if (!raw) return;
  sessionStorage.removeItem('tr');
  let d; try { d = JSON.parse(raw); } catch (e) { document.documentElement.classList.remove('covering'); return; }
  document.body.classList.add('leaving'); // keep the page quiet while we reveal it
  const ready = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), sleep(350)]);
  runTr(d.type, 'in', d.x, d.y, 0)
    .then(() => ready)
    .then(() => { document.documentElement.classList.remove('covering'); return sleep(80); })
    .then(() => runTr(d.type, 'out', d.x, d.y))
    .then(() => document.body.classList.remove('leaving'));
})();

$$('.gif-slot').forEach(slot => {
  const fb = document.createElement('span');
  fb.className = 'fb'; fb.textContent = slot.dataset.fb || '💗';
  slot.appendChild(fb);
  const img = new Image(); img.alt = '';
  img.onload = () => slot.replaceChildren(img);
  img.src = slot.dataset.src;
});

function shoot() {
  if (document.hidden || leaving) return;
  const s = document.createElement('i');
  s.className = 'shoot';
  s.style.left = Math.random() * 70 + '%';
  s.style.top = Math.random() * 40 + '%';
  layer().appendChild(s);
  setTimeout(() => s.remove(), 1500);
}
let tiltEl = null;
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || leaving) return;
  const t = e.target.closest && e.target.closest('[data-tilt]');
  if (tiltEl && tiltEl !== t) { tiltEl.style.transform = ''; tiltEl = null; }
  if (!t) return;
  tiltEl = t;
  const r = t.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
  t.style.transform = `perspective(700px) rotateX(${-py * 10}deg) rotateY(${px * 12}deg) translateY(-6px) scale(1.03)`;
});
document.addEventListener('pointerdown', e => {
  const b = e.target.closest && e.target.closest('.btn');
  if (!b) return;
  const r = b.getBoundingClientRect();
  const s = document.createElement('span');
  s.className = 'ripple';
  s.style.left = e.clientX - r.left - 60 + 'px';
  s.style.top = e.clientY - r.top - 60 + 'px';
  b.appendChild(s);
  setTimeout(() => s.remove(), 650);
});

stars();
for (let i = 0; i < 8; i++) setTimeout(floater, i * 250);
setInterval(floater, 700);
setInterval(shoot, 3800);
mountMusicButton();

if (page === 'home') {
  const you = $('#you'), them = $('#them'), since = $('#since');
  const p = profile();
  you.value = p.you; them.value = p.them; since.value = p.since;
  const counter = () => {
    const q = profile(), c = $('#counter');
    const d = q.since ? Math.floor((Date.now() - new Date(q.since)) / 864e5) : -1;
    c.textContent = d >= 0 ? `💞 ${d.toLocaleString()} days of loving ${q.them || 'you'}` : '';
  };
  const save = () => { store.set('lu_profile', { you: you.value.trim(), them: them.value.trim(), since: since.value }); counter(); };
  [you, them, since].forEach(i => i.addEventListener('input', save));
  counter();
  $('#enter').addEventListener('click', () => {
    if (store.get('lu_music', null) === null) store.set('lu_music', true);
  });
  (async () => {
    const el = $('#typed');
    while (true) {
      const n = profile().them || 'my love';
      for (const t of [`Hey ${n}, this little corner of the internet is all yours.`, 'Tell me how you feel. I will always listen.', 'Every heartbeat here belongs to you.']) {
        await typeInto(el, t, 45); await sleep(1800); await eraseInto(el);
      }
    }
  })();
}

if (page === 'feelings') {
  const grid = $('#grid');
  let sel = null, level = 3, auto = false;
  const ta = $('#msg');
  const suggest = m => (profile().them ? profile().them + ' 💕\n' : '') + pick(m.s);
  ta.addEventListener('input', () => { auto = false; });
  EMOS.forEach((m, i) => {
    const d = document.createElement('button');
    d.className = 'emo glass rise'; d.setAttribute('data-tilt', '');
    d.style.setProperty('--c', m.c); d.style.setProperty('--d', i * .06 + 's');
    d.innerHTML = `<span class="e">${m.e}</span><span class="n">${m.n}</span>`;
    d.onclick = () => {
      sel = m;
      $$('.emo').forEach(x => x.classList.remove('active'));
      d.classList.add('active');
      document.documentElement.style.setProperty('--accent', m.c);
      const r = d.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, m.e, 14);
      $('#picked').textContent = `${m.e} I'm feeling ${m.n.toLowerCase()}…`;
      ta.placeholder = 'Write from your heart…';
      if (!ta.value.trim() || auto) { ta.value = suggest(m); auto = true; } // never overwrite what they typed
      $('#composer').scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    grid.appendChild(d);
  });

  const hearts = $$('#level span');
  const paint = () => hearts.forEach((h, i) => h.classList.toggle('on', i < level));
  hearts.forEach((h, i) => h.onclick = () => { level = i + 1; paint(); const r = h.getBoundingClientRect(); burst(r.left + 15, r.top + 15, '❤️', 6); });
  paint();

  $('#words').onclick = () => {
    if (!sel) return toast('Pick a feeling first 💗');
    ta.value = suggest(sel); auto = true;
  };

  const modal = $('#modal');
  $('#send').onclick = () => {
    const msg = $('#msg').value.trim();
    if (!sel) return toast('Pick a feeling first 💗');
    if (!msg) { toast('Write a few words from your heart 💌'); return $('#msg').focus(); }
    const p = profile();
    const entry = { id: Date.now(), emo: sel.id, level, msg, date: new Date().toISOString(), from: p.you, to: p.them };
    const list = store.get('lu_moments', []); list.push(entry); store.set('lu_moments', list);
    const link = shareLink(entry);
    $('#link').value = link;
    $('#preview').href = link;
    $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent('💌 I wrote something for you: ' + link);
    modal.classList.add('show');
    rain(sel.e, 32);
    ta.value = ''; auto = false;
  };
  $('#close').onclick = () => modal.classList.remove('show');
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('show'); });
  $('#copy').onclick = async () => {
    const i = $('#link');
    try { await navigator.clipboard.writeText(i.value); } catch (e) { i.select(); document.execCommand('copy'); }
    toast('Link copied 💗');
  };
}

if (page === 'wall') {
  const box = $('#timeline');
  const list = store.get('lu_moments', []).slice().reverse();
  const checkEmpty = () => { $('#empty').hidden = $$('.moment').length > 0; };
  list.forEach((m, i) => {
    const e = emoOf(m.emo);
    const c = document.createElement('article');
    c.className = 'moment glass rise'; c.setAttribute('data-tilt', '');
    c.style.setProperty('--c', e.c); c.style.setProperty('--d', i * .08 + 's');
    c.innerHTML = '<div class="mi"></div><div class="mb"><div class="mh"></div><p class="mt"></p><div class="mf"><span class="lv"></span><span class="bt"></span></div></div>';
    $('.mi', c).textContent = e.e;
    $('.mh', c).textContent = `${e.n} · ${new Date(m.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}`;
    $('.mt', c).textContent = m.msg;
    $('.lv', c).textContent = '❤️'.repeat(m.level);
    const open = document.createElement('a');
    open.className = 'mini'; open.textContent = '💌 Open as letter';
    open.href = shareLink(m); open.dataset.transition = 'random';
    const del = document.createElement('button');
    del.className = 'mini'; del.textContent = '🗑';
    del.onclick = () => {
      store.set('lu_moments', store.get('lu_moments', []).filter(x => x.id !== m.id));
      c.classList.add('leaving');
      setTimeout(() => { c.remove(); checkEmpty(); }, 500);
      toast('Moment released 🕊️');
    };
    $('.bt', c).append(open, ' ', del);
    box.appendChild(c);
  });
  checkEmpty();
}

if (page === 'reveal') {
  let d;
  try {
    const o = dec(location.hash.slice(1));
    d = { emo: o.e, level: Math.min(5, Math.max(1, +o.l || 3)), msg: String(o.m).slice(0, 2000), from: String(o.f || '').slice(0, 60), to: String(o.t || '').slice(0, 60) };
    if (!d.msg || d.msg === 'undefined') throw 0;
  } catch (e) {
    d = { emo: 'love', level: 5, msg: 'This is how a love note looks when it is opened.\nGo write one and send it to your person ❤️', from: '', to: '' };
  }
  const m = emoOf(d.emo);
  document.documentElement.style.setProperty('--accent', m.c);
  $('#envTo').textContent = d.to ? 'For ' + d.to : 'For you';
  $('#seal').textContent = m.e;
  $('#pTitle').textContent = d.to ? `Dear ${d.to},` : 'Dear you,';
  $('#pEmo').textContent = m.e;
  $('#pFoot').textContent = `— ${d.from || 'Someone who loves you'} · feeling ${m.n.toLowerCase()} ${'❤️'.repeat(d.level)}`;
  const env = $('#env');
  env.onclick = async () => {
    if (env.classList.contains('open')) return;
    env.classList.add('open'); $('#hint').remove();
    const r = env.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + 60, m.e, 16);
    $('.opening-heart').classList.add('play');
    env.classList.add('gone');
    await sleep(matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 1250);
    $('.opening-heart').classList.remove('play');
    env.hidden = true;
    $('#paper').classList.add('show');
    rain(m.e, 36);
    $('#pMsg').textContent = d.msg;
    $('#pFoot').classList.add('show');
    $('#reply').classList.add('show');
    for (let i = 0; i < 6; i++) setTimeout(() => burst(innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .6), pick(['💖', '✨', '💕', '🌸', m.e]), 14), i * 280);
  };
}
