/* PORTFOLIO PAGE (pages/portfolio.html)
   - Introduction / Experience: tabs, experience log, constellation, live hex
   - Work: horizontal mosaic + same-size gallery, built from
       assets/js/portfolio-data.js  (projects, achievements)
       assets/js/archive-data.js    (photos / videos, one block per album)           */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const pad = (n, l) => String(n).padStart(l || 2, '0');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = $('#pfRoot'), scroller = $('#pfScroll'), wk = $('#wk'), tools = $('#wkTools');
  const tabs = $$('#pfTabs .pf-main a');
  const mobile = () => matchMedia('(max-width: 900px)').matches;
  try { $('#yr').textContent = new Date().getFullYear(); } catch (e) {}

  /* ───────────── Introduction + Experience ───────────── */
  $$('.lg li').forEach(li => {
    const btn = $('.hd', li);
    btn.addEventListener('click', () => {
      const was = li.classList.contains('open');
      $$('.lg li').forEach(x => { x.classList.remove('open'); $('.hd', x).setAttribute('aria-expanded', 'false'); });
      if (!was) { li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
  const hn = $$('.hn');
  hn.forEach(n => {
    const on = () => $$('.cn line').forEach(l => l.classList.toggle('hot', l.dataset.a === n.dataset.i || l.dataset.b === n.dataset.i));
    n.addEventListener('mouseenter', on); n.addEventListener('mouseleave', () => $$('.cn line').forEach(l => l.classList.remove('hot')));
  });
  if (!reduce) $$('[data-hex]').forEach(e => setInterval(() => {
    if (document.hidden) return;
    e.textContent = [0, 1, 2].map(() => Math.floor(Math.random() * 256).toString(16).toUpperCase().padStart(2, '0')).join('·');
  }, 1400));

  /* ───────────── view switching: intro / experience / work ───────────── */
  let view = 'intro';
  function setView(v, instant) {
    const w = v === 'work';
    view = v;
    root.classList.toggle('work', w);
    scroller.hidden = w; wk.hidden = !w; tools.hidden = !w;
    if (w) { sizeWork(); ensureWork(); upd(); }
    markTabs();
  }
  function markTabs() {
    let cur = view === 'work' ? 2 : 0;
    if (view !== 'work') {
      const inner = scroller.scrollHeight > scroller.clientHeight + 2;
      const sec = $('#experience'), y = inner ? scroller.scrollTop + 80 : scrollY, top = inner ? sec.offsetTop : sec.getBoundingClientRect().top + scrollY - 120;
      if (y >= top - 1) cur = 1;
    }
    tabs.forEach((a, i) => a.classList.toggle('on', i === cur));
  }
  function goSection(id) {
    const el = document.getElementById(id), inner = scroller.scrollHeight > scroller.clientHeight + 2;
    if (inner) scroller.scrollTo({ top: el.offsetTop - 8, behavior: reduce ? 'auto' : 'smooth' });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  function open(id) {
    if (id === 'work') { setView('work'); return; }
    setView('intro');
    requestAnimationFrame(() => goSection(id));
  }
  tabs.forEach(a => a.addEventListener('click', e => { e.preventDefault(); const id = a.getAttribute('href').slice(1); open(id); history.replaceState(null, '', '#' + id); }));
  $('.open-work a').addEventListener('click', e => { e.preventDefault(); open('work'); history.replaceState(null, '', '#work'); });
  scroller.addEventListener('scroll', markTabs, { passive: true }); addEventListener('scroll', markTabs, { passive: true });

  /* ───────────── Work: data ───────────── */
  const SRC = p => '../' + String(p).replace(/^\/+/, '');
  const isVid = s => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(s);
  const fixItem = it => (typeof it === 'string' ? { src: it } : it);
  function sections() {
    const W = window.PORTFOLIO_WORK || { projects: [], achievements: [] }, out = [];
    const mk = it => { const o = fixItem(it), v = isVid(o.src); return { src: SRC(o.src), poster: o.poster ? SRC(o.poster) : '', video: v, ar: o.w && o.h ? o.w / o.h : (v ? 16 / 9 : 1.3), cap: o.caption || '' }; };
    out.push({ id: 'projects', name: 'PROJECTS', sub: 'Proyek', pre: 'FILE', cap: 1.75, items: (W.projects || []).map(p => Object.assign(mk(p.shots[0]), {
      name: p.name, desc: p.desc, rows: p.rows || [], link: p.link, label: p.label, shots: p.shots.map(mk) })) });
    out.push({ id: 'achievements', name: 'ACHIEVEMENTS', sub: 'Pencapaian', pre: 'ACH', cap: 1.3, items: (W.achievements || []).map((a, i) => Object.assign(mk(a), { name: 'Capture ' + pad(i + 1) })) });
    (window.ARCHIVE || []).forEach(al => { if ((al.items || []).length) out.push({ id: al.id, name: String(al.name).toUpperCase(), sub: 'Arsip', pre: String(al.name).slice(0, 3).toUpperCase(), cap: 1.3, items: al.items.map((a, i) => Object.assign(mk(a), { name: mk(a).cap || (al.name + ' ' + pad(i + 1)) })) }); });
    if ((window.ARCHIVE_UNSORTED || []).length) out.push({ id: 'other', name: 'OTHER', sub: 'Arsip', pre: 'OTH', cap: 1.3, items: window.ARCHIVE_UNSORTED.map((a, i) => Object.assign(mk(a), { name: mk(a).cap || ('Frame ' + pad(i + 1)) })) });
    let g = 0;
    out.forEach(s => s.items.forEach((x, i) => { x.g = g++; x.code = s.pre + '—' + pad(i + 1, 3); x.ar = Math.min(x.ar, s.cap); }));
    return out;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PATS = [[['e', 1], ['i', 2], ['e', 1]], [['i', 1], ['e', 1], ['i', 1], ['e', 1]], [['e', 1], ['m', 1], ['e', 2]], [['m', 1], ['i', 1], ['i', 2]], [['e', 2], ['i', 1], ['e', 1]], [['i', 1], ['e', 2], ['i', 1]], [['m', 1], ['i', 2], ['e', 1]], [['e', 1], ['i', 2], ['m', 1]]];
  const MAINI = { 0: 1, 1: 0, 3: 2, 4: 1, 5: 0, 6: 1, 7: 1 };
  const need = p => p.filter(c => c[0] === 'i').length;
  let SEC = [], TOTAL = 0, built = false, galBuilt = false;
  const mos = $('#mos'), gal = $('#gal');

  function media(x, lazy) {
    if (x.video) return '<video muted loop playsinline preload="metadata" src="' + esc(x.src) + '#t=0.1"' + (x.poster ? ' poster="' + esc(x.poster) + '"' : '') + '></video><span class="vid">VIDEO</span>';
    return '<img src="' + esc(x.src) + '" alt="' + esc(x.cap || x.name) + '" decoding="async"' + (lazy ? ' loading="lazy"' : '') + '>';
  }
  const mqText = (name, n) => '<div class="mq" data-r="' + (n % 2) + '" style="--d:' + (90 + n * 10) + 's"><span>' + esc((name + '  ·  ').repeat(8)) + '</span><span>' + esc((name + '  ·  ').repeat(8)) + '</span></div>';
  const hdr = s => '<div class="sh"><b>' + s.name + '</b><i class="k">' + s.sub + ' · ' + pad(s.items.length) + '</i></div>';

  function buildMosaic() {
    let html = '';
    SEC.forEach((s, si) => {
      const rib = (s.name + '  ·  ' + pad(s.items.length) + '  ·  ').repeat(10);
      html += '<div class="sc" data-s="' + si + '">' + hdr(s) + '<div class="cols"><div class="rib"><div class="mq" data-r="0" style="--d:160s"><span>' + rib + '</span><span>' + rib + '</span></div></div><div class="cr">';
      const seq = s.id === 'projects' ? [6, 7, 6] : [1, 0, 2, 3, 5, 4, 2, 0, 1, 3];
      let j = 0, n = 0;
      while (j < s.items.length) {
        let pid = seq[n % seq.length]; n++;
        let p = PATS[pid];
        if (need(p) > s.items.length - j) { pid = 0; p = PATS[0]; }
        const empty = (k, r) => '<div class="ec' + (k === 'm' ? ' mv' : '') + '" style="flex:' + r + ' 1 0">' + (k === 'm' ? mqText(s.name, n) : '') + '</div>';
        if (pid === 2) { html += '<div class="cl" style="--w:.55">' + p.map(c => empty(c[0], c[1])).join('') + '</div>'; continue; }
        let cells = '', main = null;
        p.forEach((c, idx) => {
          if (c[0] === 'i') {
            const x = s.items[j];
            cells += '<button class="ic" type="button" style="flex:' + c[1] + ' 1 0" data-g="' + x.g + '" aria-label="' + esc(x.name) + '">' + media(x, true) + '<span class="k cd">' + x.code + '</span></button>';
            if (idx === (MAINI[pid] || 0)) main = [c[1], x.ar];
            j++;
          } else cells += empty(c[0], c[1]);
        });
        if (!main) main = [1, 1.3];
        html += '<div class="cl" style="--w:' + (main[0] * main[1]).toFixed(3) + '">' + cells + '</div>';
      }
      html += '</div></div></div>';
    });
    mos.innerHTML = html;
    mos.querySelectorAll('video').forEach(v => { const b = v.closest('.ic'); b.addEventListener('mouseenter', () => v.play().catch(() => {})); b.addEventListener('mouseleave', () => { v.pause(); v.currentTime = .1; }); });
  }
  function buildGallery() {
    let html = '';
    SEC.forEach((s, si) => {
      html += '<div class="sc" data-s="' + si + '">' + hdr(s);
      s.items.forEach(x => {
        let info = '';
        if (x.desc) info = '<aside class="cb inf"><div class="in"><span class="k">MISSION RECORD</span><h4>' + esc(x.name) + '</h4><p>' + esc(x.desc) + '</p><dl class="kv">' + x.rows.map(r => '<div><dt class="k">' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('') + '</dl>' +
          (x.shots.length > 1 ? '<div class="st">' + x.shots.map((sh, k) => '<img src="' + esc(sh.src) + '" data-k="' + k + '" class="' + (k ? '' : 'on') + '" alt="' + esc(x.name) + ' screenshot ' + (k + 1) + '" loading="lazy">').join('') + '</div>' : '') +
          '<a class="go" href="' + esc(x.link) + '" target="_blank" rel="noopener">' + esc(x.label) + ' ↗</a></div></aside>';
        const fit = x.desc || x.ar < 1.1 || x.ar > 1.65;
        html += '<div class="gi' + (fit ? ' fit' : '') + '" data-g="' + x.g + '" style="--im:url(\'' + x.src.replace(/'/g, '%27') + '\')">' + (x.video ? '<video muted loop playsinline controls preload="metadata" src="' + esc(x.src) + '#t=0.1"' + (x.poster ? ' poster="' + esc(x.poster) + '"' : '') + '></video>' : '<img src="' + esc(x.src) + '" alt="' + esc(x.cap || x.name) + '" decoding="async" loading="lazy">') + info + '<span class="k cd">' + x.code + '</span></div><div class="gd"><span class="vl k">' + x.code + '</span></div>';
      });
      html += '</div>';
    });
    gal.innerHTML = html;
    $$('.inf .st img', gal).forEach(t => t.addEventListener('click', () => {
      const gi = t.closest('.gi'), x = SEC.reduce((a, s) => a.concat(s.items), [])[+gi.dataset.g], sh = x.shots[+t.dataset.k];
      gi.firstElementChild.src = sh.src; gi.style.setProperty('--im', "url('" + sh.src.replace(/'/g, '%27') + "')");
      $$('.st img', gi).forEach(o => o.classList.toggle('on', o === t));
    }));
    galBuilt = true;
  }
  function buildChips() {
    $('#wkChips').innerHTML = SEC.map((s, i) => '<a data-s="' + i + '" href="#' + s.id + '"' + (i ? '' : ' class="on"') + '>' + s.name.charAt(0) + s.name.slice(1).toLowerCase() + '<sup>' + pad(s.items.length) + '</sup></a>').join('');
    $$('#wkChips a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); jump(+a.dataset.s); history.replaceState(null, '', '#' + SEC[+a.dataset.s].id); }));
  }
  function ensureWork() {
    if (built) return;
    built = true; SEC = sections(); TOTAL = SEC.reduce((n, s) => n + s.items.length, 0);
    buildMosaic(); buildChips(); bindWork(); sizeWork();
  }

  /* ───────────── Work: behaviour ───────────── */
  const pg = $('.pgb u'), cnt = $('#wkCnt'), btn = $('#wkMode');
  const cur = () => (wk.dataset.m === 'm' ? mos : gal);
  function sizeWork() { const h = wk.clientHeight || wk.getBoundingClientRect().height || 0; if (h > 120) wk.style.setProperty('--H', h + 'px'); }
  addEventListener('resize', sizeWork); addEventListener('load', sizeWork);
  if (window.ResizeObserver) new ResizeObserver(sizeWork).observe(wk);
  const left = (el, c) => el.getBoundingClientRect().left - c.getBoundingClientRect().left + c.scrollLeft;   // robust against offsetParent chains
  function itemIndexAt(c, sel, frac) {
    let n = 0;
    $$(sel, c).forEach((g, i) => { if (g.getBoundingClientRect().left - c.getBoundingClientRect().left < c.clientWidth * frac) n = i; });
    return n;
  }
  function galIndex() { const r = gal.getBoundingClientRect(), x = r.left + gal.clientWidth * .3; let n = 0; $$('.gi', gal).forEach((g, i) => { if (g.getBoundingClientRect().left <= x) n = i; }); return n; }
  function upd() {
    if (!built) return;
    const c = cur(), m = c.scrollWidth - c.clientWidth;
    pg.style.width = (m > 0 ? c.scrollLeft / m * 100 : 0) + '%';
    let a = 0; $$('.sc', c).forEach((s, i) => { if (s.getBoundingClientRect().left - c.getBoundingClientRect().left < c.clientWidth * .5) a = i; });
    $$('#wkChips a').forEach((x, i) => x.classList.toggle('on', i === a));
    const n = c === gal ? galIndex() : itemIndexAt(mos, '.ic', .2);
    cnt.textContent = pad(n + 1) + ' / ' + pad(TOTAL);
  }
  function jump(si) { const c = cur(), s = $$('.sc', c)[si]; if (s) c.scrollTo({ left: left(s, c), behavior: reduce ? 'auto' : 'smooth' }); }
  function setMode(m, g) {
    if (m === 'g' && !galBuilt) buildGallery();
    wk.dataset.m = m;
    if (m === 'g') { const el = $('.gi[data-g="' + g + '"]', gal); if (el) gal.scrollLeft = Math.max(0, left(el, gal) - gal.clientWidth * .04); }
    else { const el = $$('.ic', mos)[g || 0]; if (el) mos.scrollLeft = Math.max(0, left(el.parentElement, mos) - mos.clientWidth * .1); }
    btn.innerHTML = m === 'm' ? '▤ <span>Gallery</span>' : '▦ <span>Mosaic</span>';
    upd();
  }
  function bindWork() {
    [mos, gal].forEach(c => {
      c.addEventListener('scroll', upd, { passive: true });
      c.addEventListener('wheel', e => { if (mobile()) return; if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); c.scrollLeft += e.deltaY; } }, { passive: false });
      let d = 0, sx = 0, sl = 0, mv = 0;
      c.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.button) return; d = 1; mv = 0; sx = e.clientX; sl = c.scrollLeft; });
      addEventListener('pointermove', e => { if (!d || cur() !== c) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { mv = 1; c.classList.add('dragging'); } if (mv) c.scrollLeft = sl - dx; });
      addEventListener('pointerup', () => { if (!d) return; d = 0; setTimeout(() => c.classList.remove('dragging'), 0); });
      c.addEventListener('click', e => { if (mv) { e.stopPropagation(); e.preventDefault(); mv = 0; } }, true);
    });
    mos.addEventListener('click', e => { const b = e.target.closest('.ic'); if (b) setMode('g', +b.dataset.g); });
    btn.addEventListener('click', () => {
      if (wk.dataset.m === 'm') setMode('g', itemIndexAt(mos, '.ic', .2));
      else setMode('m', galIndex());
    });
    gal.addEventListener('click', e => { const v = e.target.closest('.gi > video'); if (v && v.paused && e.target === v) v.play().catch(() => {}); });
    addEventListener('keydown', e => {
      if (view !== 'work') return;
      const t = e.target; if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      const c = cur();
      if (e.key === 'Escape' && wk.dataset.m === 'g') btn.click();
      else if (e.key === 'ArrowRight') { e.preventDefault(); c.scrollBy({ left: c.clientWidth * .5, behavior: reduce ? 'auto' : 'smooth' }); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); c.scrollBy({ left: -c.clientWidth * .5, behavior: reduce ? 'auto' : 'smooth' }); }
    });
  }

  /* ───────────── start: honour #hash ───────────── */
  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h || h === 'intro') { setView('intro'); return; }
    if (h === 'experience') { setView('intro'); requestAnimationFrame(() => goSection('experience')); return; }
    if (h === 'work') { setView('work'); return; }
    setView('work');                                     // #projects, #achievements, #jepang ... jump straight to that block
    const i = SEC.findIndex(s => s.id === h || (h === 'archive' && s.sub === 'Arsip'));
    if (i > -1) requestAnimationFrame(() => jump(i));
  }
  addEventListener('hashchange', fromHash);
  fromHash(); markTabs();
})();
