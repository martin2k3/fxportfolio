/* Martín Cid — FX Artist · interacción
   Vanilla JS, sin dependencias. Algunos componentes están portados de
   React Bits (ClickSpark, Magnet, SpotlightCard, ScrollReveal, DecryptedText,
   Noise) y de 21st.dev (Hero Video Dialog, Image Comparison) a JS sin React. */

const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const FPS = 24;
const EN = document.documentElement.lang === 'en';
const TX = EN
  ? { on: 'Sound on', off: 'Turn sound on', copied: 'Copied', copy: 'Click to copy', pp: 'Play or pause', pos: 'Video position', snd: 'Sound', fs: 'Fullscreen' }
  : { on: 'Sonido activado', off: 'Activar sonido', copied: 'Copiado', copy: 'Clic para copiar', pp: 'Reproducir o pausar', pos: 'Posición del vídeo', snd: 'Sonido', fs: 'Pantalla completa' };

/* ------------------------------------------------------------------ */
/* Texto partido en letras para el revelado de títulos                 */
function splitChars(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = '';
  let i = 0;
  words.forEach(w => {
    const wd = document.createElement('span');
    wd.className = 'word';
    wd.setAttribute('aria-hidden', 'true');
    [...w].forEach(c => {
      const ch = document.createElement('span');
      ch.className = 'ch';
      ch.textContent = c;
      ch.style.transitionDelay = (0.04 * i++ + 0.05) + 's';
      wd.appendChild(ch);
    });
    el.appendChild(wd);
    el.appendChild(document.createTextNode(' '));
  });
}
$$('[data-split]').forEach(splitChars);

/* Títulos grandes: la palabra más larga tiene que caber entera (en móvil, «INTEGRATION» no se parte). */
function fitTitle(el) {
  el.style.fontSize = '';
  const w = el.clientWidth;
  const widest = Math.max(...$$('.word', el).map(s => s.scrollWidth));
  if (widest > w) el.style.fontSize = Math.floor(parseFloat(getComputedStyle(el).fontSize) * w / widest * 0.98) + 'px';
}
const titles = $$('.p-title[data-split]');
const fitAll = () => titles.forEach(fitTitle);
fitAll();
document.fonts && document.fonts.ready.then(fitAll);
let fitW = innerWidth;
addEventListener('resize', () => { if (innerWidth !== fitW) { fitW = innerWidth; fitAll(); } }, { passive: true });

/* ------------------------------------------------------------------ */
/* Revelado inicial del hero */
function ready() { document.documentElement.classList.add('ready'); }
requestAnimationFrame(ready);

/* ------------------------------------------------------------------ */
/* Navegación: fondo al bajar, se esconde al bajar y vuelve al subir,  */
/* y un contador de frames ligado al scroll (la página es un plano)    */
(function nav() {
  const nav = $('.nav'); if (!nav) return;
  const fc = $('.frame-counter b');
  let last = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('solid', y > 40);
    if (!document.body.classList.contains('menu-open')) nav.classList.toggle('hide', y > last && y > 400);
    last = y;
    if (fc) {
      const max = document.documentElement.scrollHeight - innerHeight;
      const f = 1001 + Math.round((y / Math.max(1, max)) * 239);
      fc.textContent = String(f).padStart(4, '0');
    }
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const btn = $('.menu-btn');
  if (btn) btn.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', open);
  });
  $$('.mobile-menu a').forEach(a => a.addEventListener('click', () => {
    document.body.classList.remove('menu-open'); btn && btn.setAttribute('aria-expanded', 'false');
  }));
})();

/* ------------------------------------------------------------------ */
/* Scroll a anclas con rAF (sin scroll-behavior: smooth)               */
function scrollToY(target, dur = 1000) {
  if (RM) { scrollTo(0, target); return; }
  const start = scrollY, d = target - start, t0 = performance.now();
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  (function step(now) {
    const p = Math.min(1, (now - t0) / dur);
    scrollTo(0, start + d * ease(p));
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const t = $(id); if (!t) return;
  e.preventDefault();
  scrollToY(t.getBoundingClientRect().top + scrollY - (id === '#reel' ? 0 : 20));
  history.replaceState(null, '', id);
}));

/* ------------------------------------------------------------------ */
/* Revelados al entrar en pantalla                                     */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
$$('.rv').forEach(el => io.observe(el));

/* ------------------------------------------------------------------ */
/* ScrollReveal (React Bits): las palabras se encienden al leer         */
(function scrollWords() {
  const el = $('[data-words]'); if (!el) return;
  const html = el.innerHTML;
  el.innerHTML = html.split(/(\s+)/).map(t => /\s+/.test(t) || !t ? t : `<span class="w">${t}</span>`).join('');
  const ws = $$('.w', el);
  if (RM) { ws.forEach(w => w.classList.add('on')); return; }
  const upd = () => {
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35)));
    const n = Math.round(p * ws.length);
    ws.forEach((w, i) => w.classList.toggle('on', i < n));
  };
  addEventListener('scroll', upd, { passive: true }); upd();
})();

/* ------------------------------------------------------------------ */
/* Reproductor propio con timecode a 24 fps                            */
const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
  off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>'
};
function tc(s) {
  s = Math.max(0, s || 0);
  const m = Math.floor(s / 60), sec = Math.floor(s % 60), fr = Math.floor((s % 1) * FPS);
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}:${String(fr).padStart(2, '0')}`;
}
const players = [];
function pauseOthers(except) {
  players.forEach(p => { if (p !== except && !p.v.muted && !p.v.paused) { p.v.pause(); } });
}
/* En pantallas pequeñas, los vídeos más pesados cargan su versión de 720p */
const SMALL = matchMedia('(max-width: 800px)').matches;
const pickSrc = src => SMALL && /\/(reel|brainrot-final|ramen-fxreel|ramen-fire)\.mp4$/.test(src) ? src.replace(/\.mp4$/, '-sm.mp4') : src;
function buildPlayer(root) {
  const src = SMALL && root.dataset.srcSm ? root.dataset.srcSm : pickSrc(root.dataset.src), poster = root.dataset.poster || '';
  const mode = root.dataset.mode || 'ambient'; // ambient | preview | click
  const label = root.dataset.label || (EN ? 'Play with sound' : 'Ver con sonido');
  const hasSound = root.dataset.sound !== 'none';
  root.innerHTML = `
    <video playsinline preload="${mode === 'click' ? 'none' : 'metadata'}" ${poster ? `poster="${poster}"` : ''} muted ${mode !== 'click' ? 'loop' : ''}>
      <source src="${src}" type="video/mp4">
    </video>
    ${mode !== 'ambient' ? `<button class="player-big"><span class="pi">${ICON.play}</span><span>${label}</span></button>` : ''}
    ${mode === 'ambient' && hasSound ? `<button class="sound-chip" aria-pressed="false"><span class="bars"><i></i><i></i><i></i><i></i></span><span class="st">${TX.off}</span></button>` : ''}
    <div class="player-ui">
      <button class="pbtn pp" aria-label="${TX.pp}">${ICON.play}</button>
      <div class="ptrack" role="slider" aria-label="${TX.pos}" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <div class="ptrack-bar"><div class="ptrack-fill"></div><div class="ptrack-head"></div></div>
      </div>
      <span class="ptime">00:00:00</span>
      ${hasSound ? `<button class="pbtn mute" aria-label="${TX.snd}">${ICON.off}</button>` : ''}
      <button class="pbtn fs" aria-label="${TX.fs}">${ICON.full}</button>
    </div>`;
  const v = $('video', root), pp = $('.pp', root), track = $('.ptrack', root), fill = $('.ptrack-fill', root),
    head = $('.ptrack-head', root), time = $('.ptime', root), mute = $('.mute', root), fs = $('.fs', root),
    big = $('.player-big', root), chip = $('.sound-chip', root);
  const P = { root, v, mode };
  players.push(P);
  var scrubbing = false;

  const syncIcons = () => {
    pp.innerHTML = v.paused ? ICON.play : ICON.pause;
    if (mute) mute.innerHTML = v.muted ? ICON.off : ICON.on;
    if (chip) { chip.classList.toggle('on', !v.muted); chip.setAttribute('aria-pressed', !v.muted); $('.st', chip).textContent = v.muted ? TX.off : TX.on; }
    root.classList.toggle('paused-ui', v.paused && root.classList.contains('playing'));
  };
  const setSound = on => { v.muted = !on; if (on) { pauseOthers(P); if (v.paused) v.play().catch(() => {}); } syncIcons(); };

  v.addEventListener('timeupdate', () => {
    if (scrubbing) return;
    const p = v.duration ? v.currentTime / v.duration : 0;
    fill.style.width = (p * 100) + '%'; head.style.left = (p * 100) + '%';
    time.innerHTML = tc(v.currentTime) + (v.duration ? '<span class="tot"> / ' + tc(v.duration) + '</span>' : '');
    track.setAttribute('aria-valuenow', Math.round(p * 100));
  });
  ['play', 'pause', 'volumechange'].forEach(ev => v.addEventListener(ev, syncIcons));
  v.addEventListener('ended', () => { if (mode === 'click') root.classList.remove('playing'); });

  pp.addEventListener('click', () => { if (v.paused) { v.play(); root.classList.add('playing'); } else v.pause(); });
  if (mute) mute.addEventListener('click', () => setSound(v.muted));
  if (chip) chip.addEventListener('click', () => setSound(v.muted));
  fs.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (v.requestFullscreen) v.requestFullscreen(); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  });
  if (big) big.addEventListener('click', () => {
    v.loop = false; v.currentTime = 0; root.classList.add('playing');
    pauseOthers(P); v.muted = false; v.play(); syncIcons();
  });
  v.addEventListener('click', () => { if (big && !root.classList.contains('playing')) big.click(); else pp.click(); });

  // Arrastrar en la barra: la barra se mueve al instante y el vídeo salta al soltar o mientras arrastras
  let wasPlaying = false;
  const paint = p => { fill.style.width = (p * 100) + '%'; head.style.left = (p * 100) + '%'; };
  const pos = e => { const r = track.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); };
  const seekTo = p => {
    if (!v.duration) return;
    root.classList.add('playing');
    paint(p);
    v.currentTime = p * v.duration;
    time.innerHTML = tc(v.currentTime) + '<span class="tot"> / ' + tc(v.duration) + '</span>';
  };
  track.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation();
    if (!v.duration) { v.preload = 'auto'; v.load(); v.addEventListener('loadedmetadata', () => seekTo(pos(e)), { once: true }); return; }
    scrubbing = true; wasPlaying = !v.paused; v.pause();
    track.setPointerCapture(e.pointerId); seekTo(pos(e)); root.classList.add('scrubbing');
  });
  track.addEventListener('pointermove', e => { if (scrubbing) seekTo(pos(e)); });
  const endScrub = () => {
    if (!scrubbing) return; scrubbing = false; root.classList.remove('scrubbing');
    if (wasPlaying) v.play().catch(() => {});
  };
  track.addEventListener('pointerup', endScrub); track.addEventListener('pointercancel', endScrub);
  track.addEventListener('click', e => e.stopPropagation());
  $('.player-ui', root).addEventListener('pointerdown', e => e.stopPropagation());
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') v.currentTime = Math.min(v.duration, v.currentTime + 1 / FPS * (e.shiftKey ? 24 : 1));
    if (e.key === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - 1 / FPS * (e.shiftKey ? 24 : 1));
  });

  // Reproducción automática en silencio solo mientras está en pantalla
  if (mode !== 'click') {
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { if (v.muted || mode === 'ambient') { if (RM && mode === 'preview') return; v.play().catch(() => {}); } }
      else if (v.muted) v.pause();
      else if (!e.isIntersecting && !document.fullscreenElement) v.pause();
    }), { threshold: .25 }).observe(root);
  }
  syncIcons();
  return P;
}
$$('[data-player]').forEach(buildPlayer);

/* ------------------------------------------------------------------ */
/* Reel que crece al hacer scroll                                      */
(function reelScale() {
  const st = $('.reel-stage'); if (!st || RM) return;
  const upd = () => {
    const r = st.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, 1 - (r.top - innerHeight * .12) / (innerHeight * .75)));
    const s = .84 + .16 * p;
    st.style.transform = `scale(${s})`;
  };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
})();

/* ------------------------------------------------------------------ */
/* Modal del reel (Hero Video Dialog)                                  */
(function modal() {
  const m = $('#reel-modal'); if (!m) return;
  const pl = $('[data-player]', m);
  let P = players.find(p => p.root === pl), lastFocus;
  const open = () => {
    lastFocus = document.activeElement;
    m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    pauseOthers(P); players.forEach(p => { if (p !== P) p.v.pause(); });
    P.v.currentTime = 0; P.v.muted = false; P.v.play(); P.root.classList.add('playing');
    setTimeout(() => $('.modal-close', m).focus(), 50);
  };
  const close = () => {
    m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
    P.v.pause(); lastFocus && lastFocus.focus();
  };
  $$('[data-open-reel]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(); }));
  $$('[data-close]', m).forEach(b => b.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) close(); });
})();

/* Planos de Ramen: cuadrícula que abre cada plano en grande */
(function shotModal() {
  const m = $('#shot-modal'); if (!m) return;
  const v = $('.shot-video', m), title = $('.shot-title', m), desc = $('.shot-desc .d', m);
  let lastFocus;
  const open = b => {
    lastFocus = b;
    v.src = SMALL && b.dataset.srcSm ? b.dataset.srcSm : b.dataset.src;
    title.textContent = b.dataset.title || '';
    desc.textContent = b.dataset.desc || '';
    m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    players.forEach(p => p.v.pause());
    v.muted = false; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
    setTimeout(() => $('.modal-close', m).focus(), 50);
  };
  const close = () => {
    m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
    v.pause(); v.removeAttribute('src'); v.load(); lastFocus && lastFocus.focus();
  };
  $$('[data-open-shot]').forEach(b => b.addEventListener('click', () => open(b)));
  $$('[data-close]', m).forEach(b => b.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) close(); });
})();

/* Mascota de NODAL: el mismo comportamiento que en nodalagency.es.
   Sola flota, gira las antenas, mira alrededor y parpadea. Al mover el cursor (o tocar)
   se sorprende: termina el giro, se posa y la pupila lo sigue. Tras un rato quieto vuelve
   al modo automático. Al pasar por «Visitar la web» la pupila se agranda.
   El bucle solo corre cuando la mascota está en pantalla y la pestaña visible. */
(function mascot() {
  const box = $('[data-mascot]'); if (!box) return;
  const svg = $('svg', box), pupila = $('.mp-pupil', box), grupo = $('.mp-group', box), antenas = $('.mp-ant', box);
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tactil = matchMedia('(pointer: coarse)').matches;
  const PERIODO_GIRO = 12000, centro = { x: 200, y: 190 }, reposo = { x: 185, y: 180 }, maxDist = 62;
  const INACTIVO_MS = tactil ? 5000 : 3200, RADIO = 24, gradosPorMs = 360 / PERIODO_GIRO;
  let modo = 'auto', temporizador = null, t = Math.random() * 10;
  const meta = { ...reposo }, actual = { ...reposo };
  let giro = 0, giroMeta = 0, asentando = false, ultimo = null, flote = 0, parpadeo = 0;
  let proximoParpadeo = performance.now() + 2200 + Math.random() * 2600;
  let atentaMeta = 0, atenta = 1;
  $$('.visit .btn').forEach(b => {
    b.addEventListener('pointerenter', () => { atentaMeta = 1; });
    b.addEventListener('pointerleave', () => { atentaMeta = 0; });
    b.addEventListener('focus', () => { atentaMeta = 1; });
    b.addEventListener('blur', () => { atentaMeta = 0; });
  });
  const armarInactivo = () => { clearTimeout(temporizador); temporizador = setTimeout(() => cambiarModo('auto'), INACTIVO_MS); };
  function cambiarModo(sig) {
    if (modo === sig && sig === 'auto') return;
    modo = sig;
    if (sig === 'cursor') { giroMeta = Math.ceil((giro - 0.001) / 360) * 360; asentando = Math.abs(giroMeta - giro) > 0.01; armarInactivo(); }
    else { clearTimeout(temporizador); asentando = false; }
  }
  let caja = null;
  const medir = () => { caja = svg.getBoundingClientRect(); };
  function seguir(cx, cy) {
    if (quieto || !bucle) return;
    if (modo !== 'cursor') cambiarModo('cursor');
    armarInactivo();
    if (!caja) medir();
    const px = (cx - caja.left) / caja.width * 500 - 50, py = (cy - caja.top) / caja.height * 520 - 60;
    const dx = px - centro.x, dy = py - centro.y, dist = Math.min(Math.hypot(dx, dy), maxDist), ang = Math.atan2(dy, dx);
    meta.x = centro.x + Math.cos(ang) * dist; meta.y = centro.y + Math.sin(ang) * dist;
  }
  addEventListener('pointermove', e => seguir(e.clientX, e.clientY), { passive: true });
  addEventListener('pointerdown', e => seguir(e.clientX, e.clientY), { passive: true });
  addEventListener('touchmove', e => { const k = e.touches[0]; if (k) seguir(k.clientX, k.clientY); }, { passive: true });
  addEventListener('scroll', () => { caja = null; }, { passive: true });
  addEventListener('resize', () => { caja = null; });
  function fotograma(ahora) {
    if (ultimo === null) ultimo = ahora;
    const dt = Math.min(ahora - ultimo, 50); ultimo = ahora;
    if (!quieto && modo === 'auto') { t += 0.012; meta.x = centro.x + Math.cos(t) * 38; meta.y = centro.y + Math.sin(t * 0.72) * 24; }
    const sv = quieto ? 1 : 0.14;
    actual.x += (meta.x - actual.x) * sv; actual.y += (meta.y - actual.y) * sv;
    pupila.setAttribute('cx', actual.x.toFixed(2)); pupila.setAttribute('cy', actual.y.toFixed(2));
    const objetivo = modo === 'cursor' && atentaMeta ? 1.4 : 1;
    atenta = quieto ? objetivo : atenta + (objetivo - atenta) * 0.16;
    const base = RADIO * atenta;
    pupila.setAttribute('rx', base.toFixed(2)); pupila.setAttribute('ry', base.toFixed(2));
    if (!quieto) {
      if (ahora > proximoParpadeo) { parpadeo = 0.0001; proximoParpadeo = ahora + 3200 + Math.random() * 3600; }
      if (parpadeo > 0) {
        parpadeo += 0.16;
        const sc = parpadeo <= 1 ? 1 - Math.sin(Math.min(parpadeo, 1) * Math.PI) * 0.92 : 1;
        pupila.setAttribute('ry', (base * sc).toFixed(2));
        if (parpadeo > 1.4) parpadeo = 0;
      }
      const flotar = Math.sin(ahora * 0.000698) * 7 + Math.sin(ahora * 0.000483 + 1.7) * 3 + Math.sin(ahora * 0.001257 + 0.4) * 1.5;
      flote += ((modo === 'auto' ? flotar : 0) - flote) * 0.08;
      grupo.setAttribute('transform', 'translate(0 ' + flote.toFixed(2) + ')');
      if (modo === 'auto') giro += dt * gradosPorMs;
      else if (asentando) { giro += (giroMeta - giro) * 0.06; if (Math.abs(giroMeta - giro) < 0.05) { giro = giroMeta % 360; asentando = false; } }
      antenas.setAttribute('transform', 'rotate(' + giro.toFixed(2) + ' 200 190)');
    }
    bucle = requestAnimationFrame(fotograma);
  }
  let bucle = null, visible = false;
  const puede = () => visible && !document.hidden;
  function revisar() {
    if (puede() && !bucle) { ultimo = null; caja = null; bucle = requestAnimationFrame(fotograma); }
    else if (!puede() && bucle) { cancelAnimationFrame(bucle); bucle = null; }
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; revisar(); }).observe(box);
  document.addEventListener('visibilitychange', revisar);
})();

/* ------------------------------------------------------------------ */
/* Vista previa en vídeo que sigue al cursor en la lista de trabajos   */
(function hoverPreview() {
  const box = $('.hover-preview'); if (!box || !FINE) return;
  const vids = {};
  $$('video', box).forEach(v => vids[v.dataset.key] = v);
  let x = 0, y = 0, cx = 0, cy = 0, on = false, raf;
  const loop = () => { cx += (x - cx) * .14; cy += (y - cy) * .14; box.style.left = cx + 'px'; box.style.top = cy + 'px'; raf = requestAnimationFrame(loop); };
  $$('.work-row').forEach(row => {
    const k = row.dataset.key;
    row.addEventListener('mouseenter', e => {
      if (!on) { cx = x = e.clientX; cy = y = e.clientY; raf = requestAnimationFrame(loop); }
      on = true; box.classList.add('on');
      Object.entries(vids).forEach(([kk, v]) => { if (kk === k) { v.classList.add('on'); v.play().catch(() => {}); } else { v.classList.remove('on'); v.pause(); } });
    });
    row.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
    row.addEventListener('mouseleave', () => {
      on = false; box.classList.remove('on'); cancelAnimationFrame(raf);
      Object.values(vids).forEach(v => v.pause());
    });
  });
})();

/* ------------------------------------------------------------------ */
/* SpotlightCard (React Bits)                                          */
$$('.spot').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  c.style.setProperty('--my', (e.clientY - r.top) + 'px');
}));

/* ------------------------------------------------------------------ */
/* Magnet (React Bits)                                                 */
if (FINE && !RM) $$('.magnet').forEach(m => {
  const inner = m.firstElementChild; const pad = 60, str = 4;
  let raf;
  addEventListener('pointermove', e => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = m.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = e.clientX - cx, dy = e.clientY - cy;
      const near = Math.abs(dx) < r.width / 2 + pad && Math.abs(dy) < r.height / 2 + pad;
      inner.style.transition = near ? 'transform .3s cubic-bezier(.16,1,.3,1)' : 'transform .6s cubic-bezier(.16,1,.3,1)';
      inner.style.transform = near ? `translate(${dx / str}px,${dy / str}px)` : 'translate(0,0)';
    });
  }, { passive: true });
});

/* ------------------------------------------------------------------ */
/* ClickSpark (React Bits) con los colores de la rampa de cuerpo negro */
(function sparks() {
  if (RM) return;
  const c = document.createElement('canvas'); c.className = 'spark-canvas'; document.body.appendChild(c);
  const ctx = c.getContext('2d'); let W, H, dpr = Math.min(devicePixelRatio || 1, 2);
  const size = () => { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const cols = ['#fff3dc', '#ffd58a', '#ff9a3d', '#ff5c26', '#d63a16'];
  let parts = [], running = false;
  addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    const n = 9;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + (Math.random() - .5) * .5;
      parts.push({ x: e.clientX, y: e.clientY, a, v: 2.6 + Math.random() * 2.2, life: 0, col: cols[i % cols.length], len: 9 + Math.random() * 7 });
    }
    if (!running) { running = true; requestAnimationFrame(draw); }
  });
  function draw() {
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter(p => p.life < 1);
    parts.forEach(p => {
      p.life += .045;
      const e = 1 - Math.pow(1 - p.life, 2);
      const d = e * p.v * 14;
      const x1 = p.x + Math.cos(p.a) * d, y1 = p.y + Math.sin(p.a) * d + e * e * 10;
      const l = p.len * (1 - p.life);
      ctx.strokeStyle = p.col; ctx.globalAlpha = 1 - p.life; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + Math.cos(p.a) * l, y1 + Math.sin(p.a) * l); ctx.stroke();
    });
    ctx.globalAlpha = 1;
    if (parts.length) requestAnimationFrame(draw); else { running = false; ctx.clearRect(0, 0, W, H); }
  }
})();

/* ------------------------------------------------------------------ */
/* DecryptedText (React Bits) en los enlaces de la navegación           */
(function decrypt() {
  if (RM) return;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*';
  $$('[data-decrypt]').forEach(el => {
    const orig = el.textContent; let t;
    el.addEventListener('mouseenter', () => {
      let i = 0; clearInterval(t);
      t = setInterval(() => {
        el.textContent = [...orig].map((ch, k) => k < i || ch === ' ' ? ch : chars[Math.floor(Math.random() * chars.length)]).join('');
        i += .5; if (i > orig.length) { clearInterval(t); el.textContent = orig; }
      }, 28);
    });
    el.addEventListener('mouseleave', () => { clearInterval(t); el.textContent = orig; });
  });
})();

/* ------------------------------------------------------------------ */
/* Comparador de dos vídeos sincronizados                              */
$$('.compare').forEach(cmp => {
  const [a, b] = $$('video', cmp);
  const set = clientX => {
    const r = cmp.getBoundingClientRect();
    const p = Math.min(98, Math.max(2, ((clientX - r.left) / r.width) * 100));
    cmp.style.setProperty('--pos', p + '%');
  };
  cmp.addEventListener('pointerdown', e => {
    cmp.setPointerCapture(e.pointerId); set(e.clientX);
    const mv = ev => set(ev.clientX), up = () => { cmp.removeEventListener('pointermove', mv); cmp.removeEventListener('pointerup', up); };
    cmp.addEventListener('pointermove', mv); cmp.addEventListener('pointerup', up);
  });
  cmp.addEventListener('keydown', e => {
    const cur = parseFloat(getComputedStyle(cmp).getPropertyValue('--pos')) || 50;
    if (e.key === 'ArrowLeft') cmp.style.setProperty('--pos', Math.max(2, cur - 4) + '%');
    if (e.key === 'ArrowRight') cmp.style.setProperty('--pos', Math.min(98, cur + 4) + '%');
  });
  // b sigue a a
  const sync = () => { if (Math.abs(b.currentTime - a.currentTime) > 1 / FPS * 1.5) b.currentTime = a.currentTime; };
  a.addEventListener('timeupdate', sync);
  a.addEventListener('seeked', () => b.currentTime = a.currentTime);
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { a.play().catch(() => {}); b.play().catch(() => {}); } else { a.pause(); b.pause(); }
  }), { threshold: .3 }).observe(cmp);
  a.addEventListener('play', () => { b.currentTime = a.currentTime; b.play().catch(() => {}); });
});

/* ------------------------------------------------------------------ */
/* Visor de proceso con pestañas                                        */
$$('.process').forEach(pr => {
  const tabs = $$('.ptab', pr), vids = $$('.process-stage video', pr);
  let cur = 0, visible = false;
  const show = i => {
    cur = i;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; $('.bar i', t).style.transform = 'scaleX(0)'; });
    vids.forEach((v, k) => {
      v.classList.toggle('on', k === i);
      if (k === i) { v.currentTime = 0; if (visible) v.play().catch(() => {}); } else v.pause();
    });
  };
  vids.forEach((v, k) => v.addEventListener('timeupdate', () => {
    if (k !== cur || !v.duration) return;
    $('.bar i', tabs[k]).style.transform = `scaleX(${v.currentTime / v.duration})`;
  }));
  vids.forEach((v, k) => v.addEventListener('ended', () => { if (k === cur) show((cur + 1) % vids.length); }));
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); show((cur + 1) % tabs.length); tabs[cur].focus(); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); show((cur - 1 + tabs.length) % tabs.length); tabs[cur].focus(); }
    });
  });
  new IntersectionObserver(es => es.forEach(e => {
    visible = e.isIntersecting;
    if (visible) vids[cur].play().catch(() => {}); else vids.forEach(v => v.pause());
  }), { threshold: .3 }).observe(pr);
  show(0);
});

/* ------------------------------------------------------------------ */
/* Botones de "ir al plano" dentro del reel de Ramen                   */
$$('[data-seek]').forEach(b => b.addEventListener('click', () => {
  const P = players.find(p => p.root.id === b.dataset.target); if (!P) return;
  P.root.scrollIntoView({ block: 'center' });
  P.v.currentTime = parseFloat(b.dataset.seek); P.v.muted = false; pauseOthers(P); P.v.play(); P.root.classList.add('playing');
}));

/* ------------------------------------------------------------------ */
/* Copiar email                                                        */
$$('[data-copy]').forEach(b => b.addEventListener('click', async e => {
  e.preventDefault();
  const st = $('.copy-state', b.parentElement) || $('.copy-state');
  try { await navigator.clipboard.writeText(b.dataset.copy); if (st) { st.textContent = TX.copied; st.classList.add('ok'); } }
  catch { location.href = 'mailto:' + b.dataset.copy; }
  setTimeout(() => { if (st) { st.textContent = TX.copy; st.classList.remove('ok'); } }, 2200);
}));

/* ------------------------------------------------------------------ */
/* Cortinilla entre páginas internas                                   */
(function curtain() {
  const c = document.createElement('div'); c.className = 'curtain'; document.body.appendChild(c);
  if (RM) return;
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || a.target === '_blank' || a.hasAttribute('download') || /^(mailto|tel|https?):/.test(href) || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); c.classList.add('in');
    setTimeout(() => location.href = href, 520);
  });
  addEventListener('pageshow', () => c.classList.remove('in'));
})();

/* Año del pie */
$$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

/* Zorbo: los puntos de color siguen al vídeo de la demo del alien */
(function colorSync() {
  const row = $('[data-color-sync]'); if (!row) return;
  const fig = row.closest('figure'); const dots = $$('i', row);
  const at = t => t < 0.3 ? 1 : t < 0.75 ? 0 : t < 1.2 ? 7 : 1;
  let last = -1;
  (function tick() {
    const v = $('video', fig);
    const i = v ? at(v.currentTime) : 1;
    if (i !== last) { dots.forEach((d, k) => d.classList.toggle('on', k === i)); last = i; }
    requestAnimationFrame(tick);
  })();
})();
