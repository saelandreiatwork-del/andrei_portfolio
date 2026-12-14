/* Andrei Sael — Portfolio v2
   Shared behaviour for every page + page logic for home, work and project. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CATS = window.CATEGORIES || [];
  const PROJECTS = window.PROJECTS || [];
  const PAGE = document.body.dataset.page;
  const EMAIL = 'saelandreiatwork@gmail.com';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- data helpers ---------- */
  const catOf = p => CATS.find(c => c.id === p.cat) || { id: '', name: '', short: '' };
  const itemsOf = p => p.sections.flatMap(s => s.items);
  const piecesOf = p => itemsOf(p).length;
  const byCat = id => PROJECTS.filter(p => p.cat === id);
  const projectUrl = id => `project.html?id=${encodeURIComponent(id)}`;
  const workUrl = cat => cat ? `work.html?cat=${encodeURIComponent(cat)}` : 'work.html';
  const firstVideo = p => itemsOf(p).find(i => i.video);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const TOTAL = PROJECTS.reduce((n, p) => n + piecesOf(p), 0);

  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  requestAnimationFrame(() => document.body.classList.add('is-loaded'));

  /* ---------- toast ---------- */
  let toastT;
  const toast = msg => {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
  };

  /* ---------- nav ---------- */
  const nav = $('.nav'), progress = $('.progress');
  let lastY = 0;
  const onScroll = () => {
    const sy = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('is-scrolled', sy > 20);
    nav.classList.toggle('is-hidden', sy > 400 && sy > lastY && !$('.mobile-menu:not([hidden])'));
    progress.style.transform = `scaleX(${h > 0 ? sy / h : 0})`;
    lastY = sy;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const links = $$('.nav-links a');
  if (PAGE === 'home') {
    const secObs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(a => { const h = a.getAttribute('href'); if (h.startsWith('#')) { const s = $(h); s && secObs.observe(s); } });
  } else {
    links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === 'work.html'));
  }

  const menuBtn = $('.menu-btn'), mobile = $('#mobile-menu');
  const setMenu = open => { menuBtn.setAttribute('aria-expanded', open); mobile.hidden = !open; };
  menuBtn.addEventListener('click', () => setMenu(mobile.hidden));
  mobile.addEventListener('click', e => e.target.closest('a') && setMenu(false));

  /* ---------- reveal ---------- */
  const revObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); }
  }), { threshold: .12 });
  const addReveal = el => { el.classList.add('reveal'); revObs.observe(el); };
  const revealAll = (root = document) => $$('.section-head, .svc, .plan, .tile, .faq details, .stack, .about-copy, .stat, .disc, .g-sec, .p-header, .p-cover, .pager, .cta-band', root)
    .filter(el => !el.classList.contains('reveal')).forEach(addReveal);
  $$('.reveal').forEach(el => revObs.observe(el));

  /* ---------- counters ---------- */
  const cntObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
    cntObs.unobserve(el);
    if (reduceMotion) { el.textContent = end + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = t => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))) + suf;
      p < 1 && requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cntObs.observe(el));

  /* ---------- hero: spotlight + tilt ---------- */
  const hero = $('.hero'), visual = $('[data-tilt]');
  if (hero && visual && finePointer && !reduceMotion) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', e.clientX - r.left + 'px');
      hero.style.setProperty('--my', e.clientY - r.top + 'px');
      const vr = visual.getBoundingClientRect();
      const dx = (e.clientX - (vr.left + vr.width / 2)) / innerWidth;
      const dy = (e.clientY - (vr.top + vr.height / 2)) / innerHeight;
      visual.style.transform = `perspective(1000px) rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg)`;
    });
    hero.addEventListener('pointerleave', () => visual.style.transform = '');
  }

  /* ---------- spotlight cards ---------- */
  document.addEventListener('pointermove', e => {
    const c = e.target.closest?.('.spotlight');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--x', e.clientX - r.left + 'px');
    c.style.setProperty('--y', e.clientY - r.top + 'px');
  }, { passive: true });

  /* ---------- magnetic buttons ---------- */
  if (finePointer && !reduceMotion) {
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .28}px)`;
      });
      b.addEventListener('pointerleave', () => b.style.transform = '');
    });
  }

  /* ---------- custom cursor ---------- */
  const cursor = $('.cursor');
  if (finePointer && !reduceMotion) {
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      const t = e.target;
      const view = !!t.closest?.('.item, .tile, .proj-card, .disc, .p-cover');
      cursor.classList.toggle('is-view', view);
      cursor.classList.toggle('is-hover', !view && !!t.closest?.('a, button, summary, label, input, textarea'));
    });
    const loop = () => { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cursor.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); };
    loop();
  } else cursor.remove();

  /* ---------- lightbox ---------- */
  const lb = $('#lightbox'), stage = $('#lb-stage');
  let lbList = [], lbIdx = 0, lastFocus;
  const openLB = (list, idx) => {
    lbList = list; lbIdx = idx; lastFocus = document.activeElement;
    lb.hidden = false; document.body.style.overflow = 'hidden';
    renderLB(); $('.lb-close').focus();
  };
  const closeLB = () => {
    lb.hidden = true; stage.innerHTML = ''; document.body.style.overflow = '';
    lastFocus?.focus();
  };
  const renderLB = () => {
    const w = lbList[lbIdx];
    stage.innerHTML = w.video
      ? `<video src="${esc(w.video)}" poster="${esc(w.img)}" controls autoplay playsinline></video>`
      : `<img src="${esc(w.img)}" alt="${esc(w.alt || w.title)}">`;
    $('#lb-title').textContent = w.title;
    $('#lb-sub').textContent = w.sub;
    $('#lb-count').textContent = `${String(lbIdx + 1).padStart(2, '0')} / ${String(lbList.length).padStart(2, '0')}`;
  };
  const stepLB = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; renderLB(); };
  $('.lb-close').addEventListener('click', closeLB);
  $('.lb-prev').addEventListener('click', () => stepLB(-1));
  $('.lb-next').addEventListener('click', () => stepLB(1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target === stage) closeLB(); });
  let tsx = 0;
  lb.addEventListener('touchstart', e => tsx = e.touches[0].clientX, { passive: true });
  lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tsx; Math.abs(d) > 50 && stepLB(d < 0 ? 1 : -1); });

  /* ---------- hover video previews (desktop) ---------- */
  // el: the hovered card; src: video to play; host: where to insert the <video>
  const hoverPreview = (root, selector, getSrc) => {
    if (!finePointer || reduceMotion) return;
    root.addEventListener('pointerover', e => {
      const card = e.target.closest(selector); if (!card) return;
      const host = card.querySelector('[data-preview-host]') || card;
      if (host.querySelector('video.preview')) return;
      const src = getSrc(card); if (!src) return;
      const v = document.createElement('video');
      v.className = 'preview';
      Object.assign(v, { src, muted: true, loop: true, playsInline: true });
      host.prepend(v);
      v.play().then(() => card.classList.add('is-playing')).catch(() => {});
      card.addEventListener('pointerleave', () => { card.classList.remove('is-playing'); setTimeout(() => v.remove(), 300); }, { once: true });
    });
  };

  /* ---------- copy email ---------- */
  const bindCopy = (root = document) => $$('[data-copy]', root).forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy || EMAIL); toast('Email copied to clipboard'); }
    catch { location.href = 'mailto:' + (b.dataset.copy || EMAIL); }
  }));
  bindCopy();

  /* ---------- shared markup ---------- */
  const itemHTML = (w, i) => `
    <button type="button" class="item${w.video ? ' is-video' : ''}" data-i="${i}" aria-label="${esc(w.title)}, ${esc(w.sub)}">
      <img src="${esc(w.img)}" width="${w.w}" height="${w.h}" alt="${esc(w.alt || w.title)}" loading="lazy" decoding="async">
      ${w.video ? `<span class="item-badge">${esc(w.dur || 'Video')}</span>` : ''}
      <span class="item-cap"><strong>${esc(w.title)}</strong><span>${esc(w.sub)}</span></span>
    </button>`;

  const projectCard = p => {
    const c = catOf(p), v = firstVideo(p);
    return `<a class="proj-card" href="${projectUrl(p.id)}"${v ? ` data-video="${esc(v.video)}"` : ''}>
      <div class="proj-thumb" data-preview-host>
        <img src="${esc(p.cover)}" alt="${esc(p.title)} — ${esc(p.kind)}" loading="lazy" decoding="async">
        <span class="tile-tag">${esc(c.short)}</span>
        ${v ? '<span class="item-badge">Video</span>' : ''}
      </div>
      <div class="proj-meta">
        <h3>${esc(p.title)}</h3>
        <span class="mono xs muted">${plural(piecesOf(p), 'piece')}</span>
      </div>
      <p>${esc(p.kind)} · ${esc(p.client)}</p>
    </a>`;
  };

  /* =========================================================
     HOME
     ========================================================= */
  if (PAGE === 'home') {
    const wc = $('#work-count'); if (wc) wc.textContent = TOTAL;

    // featured bento: projects with `featured`, linked to their pages
    const TILE = ['t-a', 't-b', 't-c', 't-d', 't-e'];
    const featured = PROJECTS.filter(p => p.featured).sort((a, b) => a.featured - b.featured).slice(0, TILE.length);
    const fg = $('#featured-grid');
    fg.innerHTML = featured.map((p, i) => {
      // `featuredPiece` shows one named piece of the project on its tile
      const piece = p.featuredPiece && itemsOf(p).find(it => it.title === p.featuredPiece);
      const v = piece ? (piece.video ? piece : null) : firstVideo(p);
      const cover = piece ? piece.img : p.cover, useVideo = v && cover === v.img;
      const title = piece ? piece.title : p.title, kind = piece ? `${p.title} · ${p.kind}` : p.kind;
      return `<a class="tile ${TILE[i]}" href="${projectUrl(p.id)}" aria-label="${esc(title)}, ${esc(p.title)} project">
        <div class="tile-media"><img class="tile-bg" src="${esc(cover)}" alt="" aria-hidden="true" loading="lazy">${useVideo
          ? `<video data-src="${esc(v.video)}" poster="${esc(cover)}" muted loop playsinline preload="none"></video>`
          : `<img src="${esc(cover)}" alt="${esc(title)}" loading="lazy">`}</div>
        <div class="tile-info"><div><h3>${esc(title)}</h3><p>${esc(kind)}</p></div><span class="tile-tag">${esc(catOf(p).short)}</span></div>
      </a>`;
    }).join('');
    const vidObs = new IntersectionObserver(entries => entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!reduceMotion) v.play().catch(() => {}); }
      else v.pause();
    }), { threshold: .35 });
    $$('video[data-src]', fg).forEach(v => vidObs.observe(v));

    // disciplines
    const dg = $('#disc-grid');
    if (dg) dg.innerHTML = CATS.map(c => {
      const ps = byCat(c.id), cover = (ps.find(p => p.featured) || ps[0])?.cover;
      const n = ps.reduce((m, p) => m + piecesOf(p), 0);
      return `<a class="disc spotlight" href="${workUrl(c.id)}">
        <div class="disc-thumb"><img src="${esc(cover)}" alt="" loading="lazy"></div>
        <div class="disc-body">
          <h3>${esc(c.name)}</h3>
          <p>${esc(c.desc)}</p>
          <span class="mono xs muted">${plural(ps.length, 'project')} · ${n} pieces</span>
        </div>
        <span class="disc-arrow" aria-hidden="true">→</span>
      </a>`;
    }).join('');

    // plan buttons prefill
    $$('[data-plan]').forEach(a => a.addEventListener('click', () => {
      const m = $('#contact-form [name=message]');
      if (!m.value) m.value = `Hi Andrei, I'm interested in the "${a.dataset.plan}" option. `;
    }));

    // contact form → mailto
    const form = $('#contact-form');
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      $$('[required]', form).forEach(f => { const bad = !f.checkValidity(); f.classList.toggle('invalid', bad); if (bad && ok) { f.focus(); ok = false; } });
      if (!ok) { toast('Please fill in the highlighted fields'); return; }
      const d = new FormData(form);
      const services = d.getAll('service').join(', ') || 'Not specified';
      const subject = `Project inquiry from ${d.get('name')}`;
      const body = `Name: ${d.get('name')}\nEmail: ${d.get('email')}\nServices: ${services}\n\n${d.get('message')}`;
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      toast('Opening your email app…');
    });
    form.addEventListener('input', e => e.target.classList?.remove('invalid'));
  }

  /* =========================================================
     WORK — all projects, filter by discipline + search, synced to the URL
     ========================================================= */
  if (PAGE === 'work') {
    const params = new URLSearchParams(location.search);
    const validCat = c => CATS.some(x => x.id === c) ? c : 'all';
    let cat = validCat(params.get('cat')), q = params.get('q') || '';
    const tabsEl = $('#cat-tabs'), grid = $('#proj-grid'), search = $('#work-search');
    search.value = q;
    $('#work-intro').textContent = `${PROJECTS.length} projects and ${TOTAL} pieces across ${CATS.length} disciplines. Filter by discipline or search by brand, then open a project to see every piece.`;

    tabsEl.innerHTML = [{ id: 'all', short: 'All', n: PROJECTS.length }, ...CATS.map(c => ({ ...c, n: byCat(c.id).length }))]
      .map(c => `<button type="button" role="tab" class="tab" data-cat="${c.id}">${esc(c.short)}<small>${c.n}</small></button>`).join('');

    const haystack = p => [p.title, p.client, p.kind, p.desc, catOf(p).name, ...p.sections.flatMap(s => [s.label, s.note, ...s.items.map(i => i.title + ' ' + i.sub)])].join(' ').toLowerCase();

    const render = push => {
      const term = q.trim().toLowerCase();
      const list = PROJECTS.filter(p => (cat === 'all' || p.cat === cat) && (!term || haystack(p).includes(term)));
      const c = CATS.find(x => x.id === cat);
      $$('.tab', tabsEl).forEach(t => t.setAttribute('aria-selected', t.dataset.cat === cat));
      const note = $('#cat-note');
      note.hidden = !c;
      if (c) note.innerHTML = `${esc(c.desc)} <span class="mono xs muted">${esc(c.tools)}</span>`;
      $('#work-eyebrow').textContent = c ? 'Work · ' + c.short : 'Work';
      $('#work-title').innerHTML = c ? `${esc(c.name)}<span class="accent">.</span>` : 'Selected <em>projects</em>.';
      grid.innerHTML = list.map(projectCard).join('');
      $('#proj-empty').hidden = !!list.length;
      document.title = (c ? c.name : 'Work') + ' — Andrei Sael';
      const url = new URL(location.href);
      cat === 'all' ? url.searchParams.delete('cat') : url.searchParams.set('cat', cat);
      term ? url.searchParams.set('q', q.trim()) : url.searchParams.delete('q');
      history[push ? 'pushState' : 'replaceState'](null, '', url);
    };
    tabsEl.addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) { cat = t.dataset.cat; render(true); } });
    let qT;
    search.addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => { q = e.target.value; render(false); }, 120); });
    $('#proj-reset').addEventListener('click', () => { cat = 'all'; q = ''; search.value = ''; render(true); });
    addEventListener('popstate', () => { const p = new URLSearchParams(location.search); cat = validCat(p.get('cat')); q = p.get('q') || ''; search.value = q; render(false); });
    hoverPreview(grid, '.proj-card[data-video]', card => card.dataset.video);
    render(false);
  }

  /* =========================================================
     PROJECT — one client/project with facts, sections, gallery and pager
     ========================================================= */
  if (PAGE === 'project') {
    const root = $('#project');
    const id = new URLSearchParams(location.search).get('id');
    const p = PROJECTS.find(x => x.id === id);
    if (!p) {
      root.innerHTML = `<div class="section-head"><div><p class="eyebrow">404</p><h1 class="h2 big">Project not <em>found</em>.</h1></div>
        <p class="section-lead">That project doesn't exist or was moved. <a class="link" href="work.html">Browse all work</a></p></div>`;
    } else {
      const c = catOf(p), i = PROJECTS.indexOf(p);
      const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
      const next = PROJECTS[(i + 1) % PROJECTS.length];
      const gallery = itemsOf(p);
      document.title = `${p.title} — Andrei Sael`;
      $('meta[name="description"]').content = p.desc;

      let n = 0;
      const sections = p.sections.map((s, si) => `
        <section class="g-sec" id="s-${si + 1}">
          <div class="g-head"><h2>${esc(s.label)}</h2><span class="mono xs muted">${s.note ? esc(s.note) + ' · ' : ''}${plural(s.items.length, 'piece')}</span></div>
          <div class="g ${esc(s.layout || 'grid3')}">${s.items.map(it => itemHTML(it, n++)).join('')}</div>
        </section>`).join('');
      const cv = firstVideo(p), coverIsVideo = cv && p.cover === cv.img;
      const coverItem = gallery.find(g => g.img === p.cover), coverTall = coverItem && coverItem.h > coverItem.w * .9;

      root.innerHTML = `
        <a class="back" href="${workUrl(c.id)}">← ${esc(c.name)}</a>
        <header class="p-header">
          <div>
            <p class="eyebrow">${esc(c.name)}</p>
            <h1 class="h2 big">${esc(p.title)}<span class="accent">.</span></h1>
            <p class="p-desc">${esc(p.desc)}</p>
            <div class="hero-ctas">
              <a class="btn btn-primary magnetic" href="index.html#contact" data-similar>Discuss a similar project</a>
              <a class="btn btn-ghost" href="work.html">All work</a>
            </div>
          </div>
          <dl class="facts">
            <div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
            <div><dt>Deliverable</dt><dd>${esc(p.kind)}</dd></div>
            <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
            <div><dt>Format</dt><dd>${esc(p.format)}</dd></div>
            <div><dt>Pieces</dt><dd>${gallery.length}</dd></div>
          </dl>
        </header>

        <button type="button" class="p-cover${coverTall ? ' is-tall' : ''}" id="p-cover" aria-label="View cover full screen">
          ${coverTall ? `<img class="p-cover-bg" src="${esc(p.cover)}" alt="" aria-hidden="true">` : ''}
          ${coverIsVideo
            ? `<video src="${esc(cv.video)}" poster="${esc(p.cover)}" muted loop playsinline autoplay preload="metadata"></video>`
            : `<img src="${esc(p.cover)}" alt="${esc(p.title)} — cover">`}
        </button>

        ${p.sections.length > 1 ? `<nav class="chips sec-nav" aria-label="Sections">${p.sections.map((s, si) => `<a class="chip" href="#s-${si + 1}">${esc(s.label)}<small>${s.items.length}</small></a>`).join('')}</nav>` : ''}
        ${sections}

        <nav class="pager" aria-label="More projects">
          <a href="${projectUrl(prev.id)}"><img src="${esc(prev.cover)}" alt="" loading="lazy"><div><small class="mono xs muted">← Previous</small><b>${esc(prev.title)}</b></div></a>
          <a class="next" href="${projectUrl(next.id)}"><div><small class="mono xs muted">Next →</small><b>${esc(next.title)}</b></div><img src="${esc(next.cover)}" alt="" loading="lazy"></a>
        </nav>`;

      $$('.g', root).forEach(g => g.addEventListener('click', e => { const it = e.target.closest('.item'); it && openLB(gallery, +it.dataset.i); }));
      hoverPreview(root, '.item.is-video', it => gallery[+it.dataset.i].video);
      const coverIdx = Math.max(0, gallery.findIndex(g => g.img === p.cover));
      $('#p-cover').addEventListener('click', () => openLB(gallery, coverIdx));
      $('[data-similar]', root).addEventListener('click', () => sessionStorage.setItem('similar', p.title));
      revealAll(root);
    }
  }

  // homepage: prefill message after "Discuss a similar project"
  if (PAGE === 'home') {
    const sim = sessionStorage.getItem('similar');
    if (sim) {
      sessionStorage.removeItem('similar');
      const m = $('#contact-form [name=message]');
      if (m && !m.value) m.value = `Hi Andrei, I'd like something similar to your "${sim}" project. `;
    }
  }

  revealAll();

  /* ---------- command palette ---------- */
  const pal = $('#palette'), pIn = $('#palette-input'), pList = $('#palette-list');
  const goSection = sel => () => {
    if (PAGE === 'home') $(sel)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    else location.href = 'index.html' + (sel === '#top' ? '' : sel);
  };
  const go = url => () => { location.href = url; };
  const CMDS = [
    ...[['Home', '#top'], ['Featured work', '#featured'], ['Services', '#services'], ['Process', '#process'], ['About & toolkit', '#about'], ['Ways to work together', '#plans'], ['FAQ', '#faq'], ['Contact', '#contact']]
      .map(([l, s]) => ({ g: 'Pages', l, run: goSection(s) })),
    { g: 'Pages', l: 'All work', hint: plural(PROJECTS.length, 'project'), run: go('work.html') },
    ...CATS.map(c => ({ g: 'Disciplines', l: c.name, hint: plural(byCat(c.id).length, 'project'), run: go(workUrl(c.id)) })),
    ...PROJECTS.map(p => ({ g: 'Projects', l: p.title, hint: catOf(p).short + ' · ' + p.client, run: go(projectUrl(p.id)) })),
    { g: 'Actions', l: 'Copy email address', run: () => $('[data-copy]')?.click() },
    { g: 'Actions', l: 'Open Instagram', hint: '@andrei.sael', run: () => open('https://www.instagram.com/andrei.sael', '_blank', 'noopener') },
    { g: 'Actions', l: 'Open TikTok', run: () => open('https://www.tiktok.com/@..dreii', '_blank', 'noopener') },
    { g: 'Actions', l: 'Open Facebook', run: () => open('https://www.facebook.com/andreijoshua.sael', '_blank', 'noopener') },
  ];
  let pItems = [], pSel = 0;
  const renderPal = () => {
    const q = pIn.value.trim().toLowerCase();
    pItems = CMDS.filter(c => !q || (c.l + ' ' + (c.hint || '') + ' ' + c.g).toLowerCase().includes(q)).slice(0, 40);
    pSel = Math.min(pSel, Math.max(0, pItems.length - 1));
    let g = '';
    pList.innerHTML = pItems.length ? pItems.map((c, i) => {
      const head = c.g !== g ? `<li class="grp" role="presentation">${(g = c.g)}</li>` : '';
      return `${head}<li role="option" id="po-${i}" data-i="${i}" aria-selected="${i === pSel}">${esc(c.l)}${c.hint ? ` <span>${esc(c.hint)}</span>` : ''}</li>`;
    }).join('') : '<li class="grp" role="presentation">No results</li>';
    pIn.setAttribute('aria-activedescendant', pItems.length ? 'po-' + pSel : '');
    $(`#po-${pSel}`)?.scrollIntoView({ block: 'nearest' });
  };
  const openPal = () => { lastFocus = document.activeElement; pal.hidden = false; pIn.value = ''; pSel = 0; renderPal(); pIn.focus(); };
  const closePal = () => { pal.hidden = true; lastFocus?.focus(); };
  const runPal = i => { const c = pItems[i]; if (!c) return; closePal(); c.run(); };
  $$('[data-open-palette]').forEach(b => b.addEventListener('click', openPal));
  pIn.addEventListener('input', () => { pSel = 0; renderPal(); });
  pList.addEventListener('click', e => { const o = e.target.closest('[role=option]'); o && runPal(+o.dataset.i); });
  pList.addEventListener('pointermove', e => {
    const o = e.target.closest('[role=option]'); if (!o || +o.dataset.i === pSel) return;
    pSel = +o.dataset.i; $$('[role=option]', pList).forEach(x => x.setAttribute('aria-selected', +x.dataset.i === pSel));
  });
  pal.addEventListener('click', e => e.target === pal && closePal());

  /* ---------- global keys ---------- */
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPal() : closePal(); return; }
    if (!pal.hidden) {
      if (e.key === 'Escape') closePal();
      else if (e.key === 'ArrowDown') { e.preventDefault(); pSel = (pSel + 1) % pItems.length; renderPal(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); pSel = (pSel - 1 + pItems.length) % pItems.length; renderPal(); }
      else if (e.key === 'Enter') { e.preventDefault(); runPal(pSel); }
      return;
    }
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLB();
      else if (e.key === 'ArrowRight') stepLB(1);
      else if (e.key === 'ArrowLeft') stepLB(-1);
      else if (e.key === 'Tab') {
        const f = $$('button', lb); const i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
      return;
    }
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openPal(); }
    if (e.key === 'Escape' && !mobile.hidden) setMenu(false);
  });
})();
