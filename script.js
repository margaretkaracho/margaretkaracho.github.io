/* script.js: builds the project cards, the Engineering Journey, the lab notes and the
   pop-ups from projects.js and journey.js, and handles navigation. You should not need to
   edit this file. Change the content in projects.js, journey.js and index.html instead. */
(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ENTITIES[c]);
  const slug = (value) => String(value || '').toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-+|-+$/g, '');
  const pad = (n) => String(n).padStart(2, '0');
  const isExternal = (href) => /^https?:\/\//i.test(href || '');
  const linkAttrs = (href) => (isExternal(href) || /\.pdf$/i.test(href || '')) ? ' target="_blank" rel="noopener"' : '';
  const linkMark = (href) => (isExternal(href) ? ' <span aria-hidden="true">↗</span>' : '');
  const PLACEHOLDER_ICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="10" width="32" height="28" rx="3"/><circle cx="18" cy="20" r="3"/><path d="M8 32l10-9 7 6 6-5 9 8"/></svg>';
  const CATEGORY_ORDER = ['Academic', 'Personal', 'Attachment', 'Research', 'Learning', 'RUGE LABS'];
  const CORE_ORDER = ['Systems Engineering', 'Embedded Systems', 'Electrical Engineering', 'Linux & Infrastructure', 'IoT & Connectivity', 'Software Development', 'Fabrication & Manufacturing'];

  const hasProjects = () => typeof PROJECTS !== 'undefined' && Array.isArray(PROJECTS);
  const hasJourney = () => typeof JOURNEY !== 'undefined' && Array.isArray(JOURNEY);
  const projectById = (id) => (hasProjects() ? PROJECTS.find((p) => p.id === id) : undefined);
  const stopById = (id) => (hasJourney() ? JOURNEY.find((s) => s.id === id) : undefined);

  /* Clickable names. Wherever JKUAT, Paul McWhorter, RUGE LABS or the attachment organisations
     appear as plain text (cards, modals, journey, lab notes), they are wrapped in external links.
     Text already inside a link or control is left alone. */
  const MENTION_URLS = {
    'Lectrotel Microsystems': 'https://www.lectrotel.com/',
    'Lectrotel': 'https://www.lectrotel.com/',
    'Simple Electrics': 'https://www.simpleelectrics.co.ke/',
    'Kenya Power': 'https://www.kplc.co.ke/',
    'JKUAT': 'https://www.jkuat.ac.ke/',
    'Paul McWhorter': 'https://www.youtube.com/playlist?list=PLGs0VKk2DiYx6CMdOQR_hmJ2NbB4mZQn-',
    'RUGE LABS': 'http://rugelabs.com',
    'Ruge Labs': 'http://rugelabs.com',
    'Ruge labs': 'http://rugelabs.com',
    'ruge labs': 'http://rugelabs.com',
    'rugelabs.com': 'http://rugelabs.com',
    'Nakuja Project': 'https://nakujaproject.com/',
    'Nakuja': 'https://nakujaproject.com/',
    'nakuja': 'https://nakujaproject.com/',
    'N4 flight computer': 'https://github.com/nakujaproject/N4-Flight-Software',
    'N4 Flight Computer': 'https://github.com/nakujaproject/N4-Flight-Software',
    'N4 Flight computer': 'https://github.com/nakujaproject/N4-Flight-Software',
    'HVDC Suswa KETRACO': 'https://share.google/bRsZFYtLjEpup3ByF',
    'HVDC Suswa': 'https://share.google/bRsZFYtLjEpup3ByF',
    'Suswa HVDC': 'https://share.google/bRsZFYtLjEpup3ByF',
    'Suswa KETRACO': 'https://share.google/bRsZFYtLjEpup3ByF',
    'HVDC KETRACO': 'https://share.google/bRsZFYtLjEpup3ByF',
    'KETRACO': 'https://share.google/bRsZFYtLjEpup3ByF',
    'Suswa': 'https://share.google/bRsZFYtLjEpup3ByF'
  };
  const MENTION_RE = /(Lectrotel Microsystems|Lectrotel|Simple Electrics|Kenya Power|JKUAT|Paul McWhorter|RUGE LABS|Ruge Labs|Ruge labs|ruge labs|rugelabs\.com|N4 [Ff]light [Cc]omputer|Nakuja Project|Nakuja|nakuja|HVDC Suswa KETRACO|HVDC Suswa|Suswa HVDC|Suswa KETRACO|HVDC KETRACO|KETRACO|Suswa)/g;
  const MENTION_TEST = /Lectrotel|Simple Electrics|Kenya Power|JKUAT|Paul McWhorter|RUGE LABS|Ruge Labs|Ruge labs|ruge labs|rugelabs\.com|N4 [Ff]light [Cc]omputer|Nakuja|nakuja|HVDC Suswa KETRACO|HVDC Suswa|Suswa HVDC|Suswa KETRACO|HVDC KETRACO|KETRACO|Suswa/;
  function linkifyMentions(root) {
    if (!root || typeof NodeFilter === 'undefined') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !MENTION_TEST.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        const el = node.parentElement;
        if (!el || el.closest('a, script, style, noscript, button, textarea, select, option, [role="button"]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const targets = [];
    while (walker.nextNode()) targets.push(walker.currentNode);
    targets.forEach((node) => {
      const frag = document.createDocumentFragment();
      const text = node.nodeValue;
      let last = 0;
      MENTION_RE.lastIndex = 0;
      let m;
      while ((m = MENTION_RE.exec(text)) !== null) {
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const a = document.createElement('a');
        a.href = MENTION_URLS[m[0]];
        a.textContent = m[0];
        a.target = '_blank';
        a.rel = 'noopener';
        a.className = 'mention-link';
        frag.appendChild(a);
        last = m.index + m[0].length;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      if (node.parentNode) node.parentNode.replaceChild(frag, node);
    });
  }

  /* Maps a status word to a CSS class: "Completed" -> s-completed, "In development" -> s-progress.
     "Product built" -> s-product.
     "To be confirmed" uses the dashed planned style: it is a placeholder, not a claim. */
  function statusClass(status) {
    const s = String(status || '').toLowerCase();
    if (s.startsWith('product')) return 's-product';
    if (s.startsWith('complet')) return 's-completed';
    if (s.startsWith('prototype')) return 's-prototype';
    if (s.startsWith('in dev') || s.startsWith('in prog')) return 's-progress';
    if (s.startsWith('plan') || s.startsWith('propos') || s.startsWith('to be') || s.startsWith('awaiting')) return 's-planned';
    return 's-other';
  }

  /* Cover photo for a card: explicit image, else first gallery photo, else "". */
  function coverOf(p) {
    if (p.image) return p.image;
    if (Array.isArray(p.gallery) && p.gallery.length && p.gallery[0].src) return p.gallery[0].src;
    return '';
  }

  /* All photos for the pop-up gallery: cover first (if set), then gallery entries.
     Gallery entries may be { src, alt, caption } objects or plain path strings. */
  function photosOf(p) {
    const out = [];
    const seen = new Set();
    const push = (src, alt, caption) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      out.push({ src, alt: alt || p.title, caption: caption || '' });
    };
    if (p.image) push(p.image, p.title, '');
    (Array.isArray(p.gallery) ? p.gallery : []).forEach((g) => {
      if (typeof g === 'string') push(g, p.title, '');
      else if (g && g.src) push(g.src, g.alt || p.title, g.caption || '');
    });
    return out;
  }

  /* ---------- Project cards ---------- */
  function visual(p) {
    const cover = coverOf(p);
    const hint = cover ? '' : `<div class="edit-hint">projects.js → image: "images/${esc(p.id)}.jpg"</div>`;
    if (cover) {
      return `<img src="${esc(cover)}" alt="${esc(p.title)}" loading="lazy" data-fallback="1">${hint}`;
    }
    return `<div class="ph">${PLACEHOLDER_ICON}<span>Photo coming soon</span></div>${hint}`;
  }

  function card(p) {
    const status = p.status ? `<span class="pstatus ${statusClass(p.status)}">${esc(p.status)}</span>` : '';
    const category = p.category ? `<span class="pcat" data-cat="${esc(p.category)}">${esc(p.category)}</span>` : '';
    const cores = Array.isArray(p.cores) && p.cores.length
      ? `<p class="pcores">${p.cores.map(esc).join(' · ')}</p>` : '';
    const photoCount = photosOf(p).length;
    const galleryBadge = photoCount > 1
      ? `<span class="pgallery-badge" aria-label="${photoCount} photos">▦ ${photoCount}</span>` : '';
    return `<article class="pcard" data-id="${esc(p.id)}" id="project-${esc(p.id)}" tabindex="0" role="button" aria-label="Open details: ${esc(p.title)}">
  <div class="pvisual">${visual(p)}${category}${galleryBadge}</div>
  <div class="pbody">${status}<h3>${esc(p.title)}</h3>${cores}<p>${esc(p.summary)}</p><div class="pfoot"><span>${esc(p.date || '')}</span><b aria-hidden="true">→</b></div></div>
</article>`;
  }

  /* If a photo path is wrong, show the placeholder instead of a broken image */
  function wireFallbacks() {
    $$('img[data-fallback]').forEach((img) => {
      const swap = () => {
        const box = document.createElement('div');
        box.className = 'ph';
        box.innerHTML = PLACEHOLDER_ICON + '<span>Image not found</span>';
        img.replaceWith(box);
      };
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) swap();
      else img.addEventListener('error', swap, { once: true });
    });
  }

  function renderProjects() {
    if (!hasProjects()) return;
    const featured = $('#featured-grid');
    const all = $('#all-grid');
    /* Story order, oldest first so the cards read like the journey chapters.
       Roadmap items (Ventoy, NAS, Ubuntu Server) stay at the end. */
    const story = ['arduino-fundamentals', 'ac-wiring', 'dual-boot', 'kicad-pcb', 'nakuja',
      'malito', 'oil-atm', 'kids-tracker', 'ventoy-usb', 'nas', 'ubuntu-server'];
    const rank = (p) => { const i = story.indexOf(p.id); return i === -1 ? 999 : i; };
    const ordered = PROJECTS.slice().sort((a, b) => rank(a) - rank(b));
    /* Featured Projects run in this order, whatever the story order says. */
    const FEATURED_ORDER = ['malito', 'oil-atm', 'kids-tracker', 'dual-boot'];
    const frank = (p) => { const i = FEATURED_ORDER.indexOf(p.id); return i === -1 ? 999 : i; };
    if (featured) featured.innerHTML = ordered.filter((p) => p.featured)
      .sort((a, b) => frank(a) - frank(b)).slice(0, 4).map(card).join('');
    if (all) all.innerHTML = ordered.map(card).join('');
    const count = $('#project-count');
    if (count) count.textContent = `${PROJECTS.length} projects`;
    wireFallbacks();
    renderFilters();
  }

  /* ---------- Filtering: by category (context) AND by Technical Core (field) ---------- */
  let activeCat = 'all';
  let activeCore = '';

  function applyFilters() {
    let shown = 0;
    $$('#all-grid .pcard').forEach((el) => {
      const p = projectById(el.dataset.id);
      const catMatch = activeCat === 'all' || (p && p.category === activeCat);
      const coreMatch = !activeCore || (p && Array.isArray(p.cores) && p.cores.includes(activeCore));
      const match = catMatch && coreMatch;
      el.classList.toggle('hide', !match);
      if (match) shown += 1;
    });
    const count = $('#project-count');
    if (count) {
      const parts = [];
      if (activeCat !== 'all') parts.push(activeCat);
      if (activeCore) parts.push(activeCore);
      count.textContent = parts.length
        ? `${shown} of ${PROJECTS.length} projects · ${parts.join(' + ')}`
        : `${PROJECTS.length} projects`;
    }
    const bar = $('#core-filter-bar');
    if (bar) {
      bar.hidden = !activeCore;
      if (activeCore) {
        const label = $('#core-filter-label');
        if (label) label.textContent = `Showing Technical Core: ${activeCore}`;
      }
    }
    const empty = $('#no-results');
    if (empty) {
      empty.hidden = shown !== 0;
      if (shown === 0) {
        const catTotal = activeCat === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === activeCat).length;
        if (catTotal === 0) {
          empty.innerHTML = `No <strong>${esc(activeCat)}</strong> projects are documented yet. <button type="button" class="textlink" data-reset="all">Show all projects</button>`;
        } else {
          const catLabel = activeCat === 'all' ? 'projects' : `${esc(activeCat)} projects`;
          const fabNote = activeCore === 'Fabrication & Manufacturing'
            ? ' The 3D-printing work so far is documented in <a href="#note-first-3d-print">Lab Notes</a>; no project has been tagged with this core yet.'
            : '';
          empty.innerHTML = `No ${catLabel} use the <strong>${esc(activeCore)}</strong> core yet. <button type="button" class="textlink" data-reset="core">Clear the Technical Core filter</button> or choose a different category.${fabNote}`;
        }
      }
    }
    $$('[data-core]').forEach((btn) => {
      const on = btn.dataset.core === activeCore;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function renderFilters() {
    const box = $('#filters');
    if (!box || !hasProjects()) return;
    const counts = {};
    PROJECTS.forEach((p) => { if (p.category) counts[p.category] = (counts[p.category] || 0) + 1; });
    /* The six approved categories always appear, in their fixed order, even before a
       project exists in one of them (the count then shows 0). */
    const categories = CATEGORY_ORDER.slice();
    box.innerHTML = `<button type="button" class="active" data-cat="all" aria-pressed="true">All<small>${PROJECTS.length}</small></button>` +
      categories.map((c) => {
        const n = counts[c] || 0;
        const empty = n === 0 ? ' class="is-empty" data-count="0" title="No projects documented in this category yet"' : ` data-count="${n}"`;
        return `<button type="button" data-cat="${esc(c)}"${empty} aria-pressed="false">${esc(c)}<small>${n}</small></button>`;
      }).join('');
    const coreBox = $('#core-filters');
    if (coreBox) {
      const coreCounts = {};
      PROJECTS.forEach((p) => (Array.isArray(p.cores) ? p.cores : []).forEach((core) => { coreCounts[core] = (coreCounts[core] || 0) + 1; }));
      coreBox.innerHTML = `<button type="button" data-core="" class="active" aria-pressed="true">All Cores<small>${PROJECTS.length}</small></button>` +
        CORE_ORDER.map((core) => `<button type="button" data-core="${esc(core)}" aria-pressed="false">${esc(core)}<small>${coreCounts[core] || 0}</small></button>`).join('');
    }
    box.addEventListener('click', (e) => {
      const button = e.target.closest('button');
      if (!button) return;
      /* Clicking the active chip again clears the filter back to All, the same
         toggle-off behaviour the Technical Core chips have. */
      activeCat = (button.dataset.cat === activeCat) ? 'all' : button.dataset.cat;
      $$('button', box).forEach((b) => {
        const on = b.dataset.cat === activeCat;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applyFilters();
    });
    const clearBtn = $('#core-filter-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => {
      activeCore = '';
      applyFilters();
      const grid = $('#all-grid');
      if (grid) grid.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
    /* Buttons inside the empty state reset whatever caused no results. */
    const emptyBox = $('#no-results');
    if (emptyBox) emptyBox.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-reset]');
      if (!btn) return;
      if (btn.dataset.reset === 'all') {
        activeCat = 'all';
        activeCore = '';
        $$('button', box).forEach((b) => {
          const on = b.dataset.cat === 'all';
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
      } else {
        activeCore = '';
      }
      applyFilters();
    });
    /* Technical Core buttons act as field filters for the All Projects grid. */
    $$('[data-core]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCore = btn.dataset.core || '';
        activeCore = activeCore === nextCore ? '' : nextCore;
        applyFilters();
        if (!btn.closest('#core-filters')) {
          const target = $('#all-grid');
          if (target) target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });
    applyFilters();
  }

  /* ---------- Project pop-up ---------- */
  const modal = $('#modal');
  const modalBody = $('#modal-body');
  let lastTrigger = null;

  function galleryHTML(p) {
    const photos = photosOf(p);
    if (!photos.length) return '';
    if (photos.length === 1) {
      const ph = photos[0];
      return `<figure class="modal-photo"><img src="${esc(ph.src)}" alt="${esc(ph.alt)}" loading="lazy" data-fallback="1">${ph.caption ? `<figcaption>${esc(ph.caption)}</figcaption>` : ''}</figure>`;
    }
    const items = photos.map((ph, i) =>
      `<figure class="gal-item">${ph.video ? `<a class="gal-btn" href="${esc(ph.video)}" target="_blank" rel="noopener" aria-label="Watch the video: ${esc(ph.alt)}"><img src="${esc(ph.src)}" alt="${esc(ph.alt)}" loading="lazy" data-fallback="1"></a>` : `<button type="button" class="gal-btn" data-gal-index="${i}" aria-label="Enlarge photo ${i + 1}: ${esc(ph.alt)}"><img src="${esc(ph.src)}" alt="${esc(ph.alt)}" loading="lazy" data-fallback="1"></button>`}${ph.caption ? `<figcaption>${esc(ph.caption)}</figcaption>` : ''}</figure>`
    ).join('');
    return `<div class="gallery" role="group" aria-label="Project photographs">${items}</div>`;
  }

  function openProject(id, trigger) {
    const p = projectById(id);
    if (!p || !modal || !modalBody) return;
    lastTrigger = trigger || document.activeElement;
    const stop = p.journey ? stopById(p.journey) : null;
    const statusLower = String(p.status || '').toLowerCase();
    const planned = statusLower.startsWith('plan') || statusLower.startsWith('propos');
    const tbc = statusLower.startsWith('to be') || statusLower.startsWith('awaiting');
    const coresLine = Array.isArray(p.cores) && p.cores.length
      ? `<p class="meta-cores"><strong>Technical Cores:</strong> ${p.cores.map(esc).join(' · ')}</p>` : '';
    const contextLine = p.context
      ? `<p class="meta-context"><strong>Context:</strong> ${esc(p.context)}</p>` : '';
    modalBody.innerHTML = `${galleryHTML(p)}
      <div class="modal-content">
        <h2 id="modal-title">${esc(p.title)}</h2>
        <p class="meta">${[p.category, p.date, p.status].filter(Boolean).map(esc).join(' · ')}</p>
        ${contextLine}
        ${coresLine}
        <p>${esc(p.summary)}</p>
        ${planned ? '<p class="planned-note"><strong>Proposed.</strong> This entry will be updated once the work is verified.</p>' : ''}
        ${tbc ? '<p class="planned-note"><strong>To be confirmed.</strong> Details are awaiting my information. No dates, results or achievements are claimed here yet.</p>' : ''}
        ${p.details && p.details.length ? `<ul>${p.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
        ${p.stack && p.stack.length ? `<p class="chips">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</p>` : ''}
        ${stop ? `<p class="journey-link">Part of the journey: <a href="#stop-${esc(stop.id)}" data-close-modal>${esc(stop.chapter)} · ${esc(stop.stop)}</a></p>` : ''}
        <div class="actions">
          ${p.link ? `<a class="btn-dark" href="${esc(p.link)}">Full write-up →</a>` : ''}
          ${p.repo ? `<a class="btn-outline flush" href="${esc(p.repo)}" target="_blank" rel="noopener">GitHub repo ↗</a>` : ''}
        </div>
      </div>`;
    linkifyMentions(modalBody);
    wireFallbacks();
    if (modal.open) modal.close();
    modal.showModal();
    modal.scrollTop = 0;
  }

  /* ---------- Lightbox for gallery photos ---------- */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  const lightboxCap = $('#lightbox-caption');
  let lightboxTrigger = null;

  function openLightbox(src, alt, caption, trigger) {
    if (!lightbox || !lightboxImg) return;
    lightboxTrigger = trigger || document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    if (lightboxCap) lightboxCap.textContent = caption || '';
    if (lightbox.open) lightbox.close();
    lightbox.showModal();
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
    const lbClose = $('#lightbox-close');
    if (lbClose) lbClose.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('close', () => {
      if (lightboxTrigger && document.contains(lightboxTrigger)) lightboxTrigger.focus({ preventScroll: true });
      lightboxTrigger = null;
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
    const closeButton = $('#modal-close');
    if (closeButton) closeButton.addEventListener('click', () => modal.close());
    modal.addEventListener('close', () => {
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
      lastTrigger = null;
    });
  }

  /* ---------- Request a copy ----------
     A document shared on request opens this dialog. The visitor says where the
     copy should reach them, their email or their WhatsApp number, and a request
     is prepared in their mail app, ready to send. */
  (function setupRequestCopy() {
    const dialog = document.createElement('dialog');
    dialog.id = 'request-modal';
    dialog.innerHTML = `<div class="request-box">
  <h2 id="request-title">Request a copy</h2>
  <p class="request-doc" id="request-doc"></p>
  <p class="request-to">To: <strong>karachomargaret@gmail.com</strong></p>
  <label class="request-label" for="request-text">The message is drafted for you. Edit it as you like:</label>
  <textarea id="request-text" rows="8"></textarea>
  <label class="request-label" for="request-contact">Your email address, where the copy should be sent:</label>
  <div class="request-channels" role="group" aria-label="Contact channel">
    <button type="button" class="chip req-chip is-on" data-channel="email">Email</button>
    <button type="button" class="chip req-chip" data-channel="whatsapp">WhatsApp</button>
  </div>
  <input type="text" id="request-contact" placeholder="your@email.com" aria-label="Your email or WhatsApp number" autocomplete="email">
  <div class="request-actions">
    <button class="btn-dark" id="request-send" type="button">Send the request</button>
    <button class="textlink" id="request-cancel" type="button">Cancel</button>
  </div>
  <p class="muted request-hint">Your mail app opens with the request ready to send.</p>
</div>`;
    document.body.appendChild(dialog);
    const docEl = $('#request-doc', dialog);
    const input = $('#request-contact', dialog);
    const textEl = $('#request-text', dialog);
    const draftFor = (name) => 'Hello Margaret,\n\nI would like to request a copy of the following document from your portfolio:\n\n  ' +
      name + '\n\nPlease send the copy to the contact details I enter on the site.\n\nThank you,';
    let channel = 'email';
    let docName = '';

    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    $('#request-cancel', dialog).addEventListener('click', () => dialog.close());
    dialog.querySelectorAll('.req-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        channel = chip.dataset.channel;
        dialog.querySelectorAll('.req-chip').forEach((c) => c.classList.toggle('is-on', c === chip));
        input.placeholder = channel === 'email' ? 'your@email.com' : '+254 7XX XXX XXX';
      });
    });
    $('#request-send', dialog).addEventListener('click', () => {
      const contact = input.value.trim();
      if (!contact) { input.focus(); return; }
      const subject = 'Request: ' + docName;
      const body = (textEl.value.trim() || draftFor(docName)) + '\n\nSend the copy to my ' +
        (channel === 'email' ? 'email' : 'WhatsApp') + ': ' + contact + '\n';
      window.location.href = 'mailto:karachomargaret@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      dialog.close();
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-request-copy]');
      if (!trigger) return;
      e.preventDefault();
      docName = trigger.getAttribute('data-request-copy') || 'the document';
      docEl.textContent = docName;
      textEl.value = draftFor(docName);
      input.value = '';
      channel = 'email';
      dialog.querySelectorAll('.req-chip').forEach((c) => c.classList.toggle('is-on', c.dataset.channel === 'email'));
      input.placeholder = 'your@email.com';
      dialog.showModal();
      input.focus();
    });
  })();

  /* ---------- Engineering Journey ---------- */
  function setStopOpen(li, open) {
    if (!li) return;
    li.classList.toggle('is-open', open);
    const head = li.querySelector('.stop-head');
    if (head) head.setAttribute('aria-expanded', String(open));
    const toggleText = li.querySelector('.stop-toggle-text');
    if (toggleText) toggleText.textContent = open ? 'Show less' : 'Read more';
  }

  function openStop(id, scroll) {
    const li = document.getElementById('stop-' + id);
    if (!li || !li.classList.contains('stop')) return;
    setStopOpen(li, true);
    if (scroll) li.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }

  /* ===== Journey photo groups, landscape slideshow with ONE label per group ===== */
  const PHOTO_GROUPS = {};
  let photoGroupSeq = 0;

  function photoGroupsHTML(s) {
    const groups = Array.isArray(s.photoGroups) && s.photoGroups.length
      ? s.photoGroups
      : (Array.isArray(s.photos) && s.photos.length ? [{ label: '', layout: 'slideshow', photos: s.photos }] : []);
    if (!groups.length) return '';
    return groups.map((g) => {
      const photos = (g.photos || []).filter((ph) => ph && ph.src);
      if (!photos.length) return '';
      const capOf = (ph) => ph.caption || ph.alt || '';
      const label = esc(g.label || '');
      const uid = 'pg' + (photoGroupSeq++);
      PHOTO_GROUPS[uid] = { photos: photos.map((ph) => ({ src: ph.src, alt: ph.alt || '', caption: capOf(ph), video: ph.video || '' })), label: g.label || '' };
      const single = photos.length === 1;
      return `<figure class="photo-group jslide" id="${uid}" data-index="0" data-count="${photos.length}">
  <div class="jslide-viewport">
    <a class="ph-video"${photos[0].video ? ` href="${esc(photos[0].video)}" target="_blank" rel="noopener" aria-label="Watch the video"` : ''}><img class="jslide-img" src="${esc(photos[0].src)}" alt="${esc(photos[0].alt || '')}" loading="lazy"></a>
    <button class="jslide-zoom" type="button" data-jslide-zoom aria-label="Enlarge photo 1 of ${photos.length}"></button>
    ${single ? '' : `<button class="jslide-btn jslide-prev" type="button" data-jslide-nav="-1" aria-label="Previous photo">‹</button>
    <button class="jslide-btn jslide-next" type="button" data-jslide-nav="1" aria-label="Next photo">›</button>
    <span class="jslide-count" aria-live="polite">1 / ${photos.length}</span>`}
  </div>
  ${capOf(photos[0]) ? `<p class="jslide-cap" aria-live="polite">${esc(capOf(photos[0]))}</p>` : '<p class="jslide-cap" aria-live="polite" hidden></p>'}
  ${label ? `<figcaption class="photo-group-label">${label}</figcaption>` : ''}
</figure>`;
    }).join('');
  }

  function cycleJslide(groupEl, dir) {
    const uid = groupEl.id;
    const group = PHOTO_GROUPS[uid];
    if (!group) return;
    const count = group.photos.length;
    if (count < 2) return;
    let index = Number(groupEl.dataset.index || 0);
    index = (index + dir + count) % count;
    groupEl.dataset.index = String(index);
    const img = groupEl.querySelector('.jslide-img');
    const item = group.photos[index];
    if (img) { img.src = item.src; img.alt = item.alt; }
    const pv = groupEl.querySelector('.ph-video');
    if (pv) {
      if (item.video) { pv.setAttribute('href', item.video); pv.setAttribute('target', '_blank'); pv.setAttribute('rel', 'noopener'); }
      else { pv.removeAttribute('href'); pv.removeAttribute('target'); pv.removeAttribute('rel'); }
    }
    const counter = groupEl.querySelector('.jslide-count');
    if (counter) counter.textContent = (index + 1) + ' / ' + count;
    const cap = groupEl.querySelector('.jslide-cap');
    if (cap) {
      cap.textContent = item.caption || '';
      cap.hidden = !item.caption;
    }
    const zoom = groupEl.querySelector('[data-jslide-zoom]');
    if (zoom) zoom.setAttribute('aria-label', 'Enlarge photo ' + (index + 1) + ' of ' + count);
    /* Warm the neighbour so the next tap is instant on slow networks */
    const neighbour = group.photos[(index + dir + count) % count];
    if (neighbour) { const pre = new Image(); pre.src = neighbour.src; }
  }

  function jslideCurrent(groupEl) {
    const group = PHOTO_GROUPS[groupEl.id];
    const index = Number(groupEl.dataset.index || 0);
    return group ? { item: group.photos[index], group, index } : null;
  }

  function stopHTML(s, index) {
    const id = esc(s.id);
    const status = statusClass(s.status);
    const projectChips = (s.projects || []).map((pid) => {
      const p = projectById(pid);
      /* The journey names this one on its own terms. */
      const JOURNEY_CHIP_LABELS = { malito: 'My first project' };
      return p ? `<button class="chip" type="button" data-open-project="${esc(pid)}">${esc(JOURNEY_CHIP_LABELS[pid] || p.title)} <span aria-hidden="true">↗</span></button>` : '';
    }).join('');
    const chipLink = (l) => `<a class="chip" href="${esc(l.href)}"${linkAttrs(l.href)}>${esc(l.label)}${linkMark(l.href)}</a>`;
    const journeyLinks = Array.isArray(s.links) ? s.links : [];
    const externalChips = journeyLinks.filter((l) => /^https?:\/\//i.test(l.href || '')).map(chipLink).join('');
    const internalChips = journeyLinks.filter((l) => !/^https?:\/\//i.test(l.href || '')).map(chipLink).join('');
    const labChip = s.lab ? `<a class="chip" href="#note-${esc(s.lab.id)}">${esc(s.lab.label)}</a>` : '';
    const labChips = internalChips + labChip;
    const stopGallery = photoGroupsHTML(s);
    const docs = (s.documents || []).map((d) => {
      const isRequest = /^mailto:/.test(d.href || '');
      const docName = d.label.replace(/^Request a copy:\s*/, '');
      return `<a class="doc-link" href="${esc(d.href)}"${linkAttrs(d.href)}${isRequest ? ` data-request-copy="${esc(docName)}"` : ''}>${esc(d.label)}${d.note ? `<small>${esc(d.note)}</small>` : ''}</a>`;
    }).join('');
    const context = (s.context || []).map((x) => `<li>${esc(x)}</li>`).join('');
    const lessons = (s.lessons || []).map((x) => `<li>${esc(x)}</li>`).join('');
    const org = s.orgUrl
      ? `<a href="${esc(s.orgUrl)}" target="_blank" rel="noopener">${esc(s.org)} <span aria-hidden="true">↗</span></a>`
      : esc(s.org);
    return `<li class="stop" id="stop-${id}" data-status="${status}">
  <h3 class="stop-h">
    <button class="stop-head" type="button" aria-expanded="false" aria-controls="stop-panel-${id}">
      <span class="stop-num" aria-hidden="true">${pad(index + 1)}</span>
      <span class="stop-main">
        <span class="stop-top"><span class="stop-chapter">${esc(s.chapter)} · ${esc(s.chapterTitle)}</span>${s.kind ? `<span class="kind-pill">${esc(s.kind)}</span>` : ''}<span class="pill ${status}">${esc(s.status)}</span></span>
        <span class="stop-title">${esc(s.stop)}</span>
        <span class="stop-sub">${esc(s.title)}</span>
        <span class="stop-when">${esc(s.when)}</span>
        <span class="stop-summary">${esc(s.summary)}</span>
      </span>
      <span class="stop-toggle"><span class="stop-toggle-text">Read more</span></span>
    </button>
  </h3>
  <div class="stop-panel" id="stop-panel-${id}">
    <div class="stop-inner">
      <div class="stop-grid">
        <div class="stop-text">
          <p>${esc(s.story)}</p>
          ${s.where ? `<p class="stop-where"><strong>Where:</strong> ${esc(s.where)}</p>` : ''}
          ${s.note ? `<p class="stop-note">${esc(s.note)}</p>` : ''}
          ${context ? `<h4>Technical context</h4><ul>${context}</ul>` : ''}
          ${lessons ? `<h4>What I took from it</h4><ul>${lessons}</ul>` : ''}
          ${stopGallery}
        </div>
        <aside class="stop-side">
          <p class="org-line">${org}</p>
          ${projectChips ? `<h4>Related projects</h4><div class="chips">${projectChips}</div>` : ''}
          ${labChips ? `<h4>Related lab notes</h4><div class="chips">${labChips}</div>` : ''}
          ${externalChips ? `<h4>External link</h4><div class="chips">${externalChips}</div>` : ''}
          ${docs ? `<h4>Supporting documents</h4><div class="doc-links">${docs}</div>` : ''}
        </aside>
      </div>
    </div>
  </div>
</li>`;
  }

  function renderJourney() {
    const list = $('#journey-list');
    const map = $('#journey-map');
    if (!list || !hasJourney()) return;
    list.innerHTML = JOURNEY.map(stopHTML).join('');
    if (map) {
      map.innerHTML = JOURNEY.map((s, i) => `<li><a class="map-stop" href="#stop-${esc(s.id)}" data-status="${statusClass(s.status)}"><span class="map-num" aria-hidden="true">${pad(i + 1)}</span><span>${esc(s.stop)}</span><span class="sr-only"> (${esc(s.status)})</span></a></li>`).join('');
    }
    /* Photographs keep their own shape. Portrait groups move into a right-hand
       rail so the paragraphs wrap around them, landscape groups drop to the foot
       of the text at full width. Decided once per group, from the first slide. */
    list.querySelectorAll('.stop-text').forEach((textEl) => {
      const rail = document.createElement('div');
      rail.className = 'pg-rail';
      textEl.insertBefore(rail, textEl.firstChild);
    });
    list.querySelectorAll('.photo-group .jslide-img').forEach((img) => {
      const mark = () => {
        const fig = img.closest('.photo-group');
        if (!fig || fig.dataset.shape) return;
        const textEl = fig.closest('.stop-text');
        if (img.naturalHeight > img.naturalWidth) {
          fig.dataset.shape = 'portrait';
          textEl.querySelector('.pg-rail').appendChild(fig);
        } else {
          fig.dataset.shape = 'landscape';
          textEl.appendChild(fig);
        }
      };
      if (img.complete && img.naturalWidth) mark();
      else img.addEventListener('load', mark, { once: true });
    });
  }

  /* ---------- Lab notes ---------- */
  const BLURB_LIMIT = 200;
  function blurbHTML(text) {
    const t = text || '';
    if (t.length <= BLURB_LIMIT) return esc(t);
    let cut = t.slice(0, BLURB_LIMIT);
    const sp = cut.lastIndexOf(' ');
    if (sp > 140) cut = cut.slice(0, sp);
    return `<span class="blurb-part">${esc(cut)}…</span><span class="blurb-full" hidden>${esc(t)}</span><button type="button" class="blurb-more" aria-expanded="false">more</button>`;
  }

  function renderNotes() {
    const box = $('#notes-grid');
    if (!box) return;
    if (typeof LAB_NOTES === 'undefined' || !Array.isArray(LAB_NOTES) || !LAB_NOTES.length) {
      box.innerHTML = '<p class="muted">Lab notes coming soon.</p>';
      return;
    }
    box.innerHTML = LAB_NOTES.map((n) => {
      const photos = Array.isArray(n.photos) ? n.photos : [];
      const main = photos.find((ph) => ph.src === n.thumb) || photos[0] || (n.thumb ? { src: n.thumb, alt: '' } : null);
      const thumb = main ? `
  <figure class="gal-item note-thumb-wrap">
    ${main.video
      ? `<a class="gal-btn note-thumb-btn" href="${esc(main.video)}" target="_blank" rel="noopener" aria-label="Watch the video: ${esc(main.alt || n.title)}"><img class="note-thumb" src="${esc(main.src)}" alt="${esc(main.alt || '')}" loading="lazy"></a>`
      : `<button type="button" class="gal-btn note-thumb-btn" aria-label="Enlarge photo: ${esc(main.alt || n.title)}"><img class="note-thumb" src="${esc(main.src)}" alt="${esc(main.alt || '')}" loading="lazy"></button>`}
  </figure>` : '';
      return `<article class="note" id="note-${esc(n.id)}">
  <h3 class="note-title">${esc(n.title)}</h3>
  ${thumb}
  <div class="note-top"><span class="note-type t-${slug(n.type)}">${esc(n.type)}</span><time>${esc(n.date)}</time></div>
  <p class="note-blurb">${blurbHTML(n.blurb)}</p>
  ${n.link ? `<a class="textlink" href="${esc(n.link)}">${esc(n.linkLabel || 'Read write-up →')}</a>` : ''}
</article>`;
    }).join('');
  }

  /* ---------- Navigation ---------- */
  const nav = $('#nav');

  if (nav && 'IntersectionObserver' in window) {
    const links = $$('a[href^="#"]', nav);
    const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || !byId.has(entry.target.id)) return;
        links.forEach((a) => a.classList.toggle('active', a === byId.get(entry.target.id)));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    $$('main [id]').forEach((el) => { if (byId.has(el.id)) observer.observe(el); });
  }

  /* Side menu: one burger (three lines) opens a full list of every section on the page. */
  const navToggle = $('#nav-toggle');
  const sidebar = $('#site-sidebar');
  const sidebarBackdrop = $('#sidebar-backdrop');
  const sidebarClose = $('#sidebar-close');

  if (navToggle && sidebar && sidebarBackdrop) {
    const closeSidebar = (returnFocus) => {
      sidebar.classList.remove('open');
      sidebarBackdrop.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
      if (returnFocus !== false) navToggle.focus();
    };
    const openSidebar = () => {
      sidebar.classList.add('open');
      sidebarBackdrop.classList.add('open');
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.setAttribute('aria-label', 'Close menu');
      document.body.style.overflow = 'hidden';
      if (sidebarClose) sidebarClose.focus();
    };
    const isOpen = () => sidebar.classList.contains('open');
    navToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      if (isOpen()) closeSidebar(false);
      else openSidebar();
    });
    if (sidebarClose) sidebarClose.addEventListener('click', () => closeSidebar(true));
    sidebarBackdrop.addEventListener('click', () => closeSidebar(true));
    $$('a[href^="#"]', sidebar).forEach((link) => link.addEventListener('click', () => closeSidebar(false)));
    document.addEventListener('click', (event) => {
      if (isOpen() && !sidebar.contains(event.target) && !navToggle.contains(event.target)) closeSidebar(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) closeSidebar(true);
    });
  }

  /* ---------- Global interactions ---------- */
  document.addEventListener('click', (e) => {
    const moreBtn = e.target.closest('.blurb-more');
    if (moreBtn) {
      const wrap = moreBtn.closest('.note-blurb');
      const part = wrap && wrap.querySelector('.blurb-part');
      const full = wrap && wrap.querySelector('.blurb-full');
      if (part && full) {
        const opening = full.hidden;
        full.hidden = !opening;
        part.hidden = opening;
        moreBtn.textContent = opening ? 'less' : 'more';
        moreBtn.setAttribute('aria-expanded', String(opening));
      }
      return;
    }
    const certBtn = e.target.closest('.cert-thumb');
    if (certBtn) {
      const img = certBtn.querySelector('img');
      if (img) openLightbox(img.getAttribute('src'), img.getAttribute('alt'), 'Society of Engineering Students (SES) Editorial Committee certificate, BEST 2023 Award, year 2023.', certBtn);
      return;
    }
    const galBtn = e.target.closest('.gal-btn');
    if (galBtn) {
      if (galBtn.tagName === 'A' && galBtn.target === '_blank') return; /* video links navigate */
      const fig = galBtn.closest('.gal-item');
      const img = fig ? fig.querySelector('img') : null;
      const cap = fig ? fig.querySelector('figcaption') : null;
      if (img) openLightbox(img.getAttribute('src'), img.getAttribute('alt'), cap ? cap.textContent : '', galBtn);
      return;
    }
    const jslide = e.target.closest('.jslide');
    if (jslide) {
      const navBtn = e.target.closest('[data-jslide-nav]');
      if (navBtn) { e.preventDefault(); e.stopPropagation(); cycleJslide(jslide, Number(navBtn.getAttribute('data-jslide-nav'))); return; }
      const zoomBtn = e.target.closest('[data-jslide-zoom]');
      if (zoomBtn) {
        e.preventDefault();
        const cur = jslideCurrent(jslide);
        if (cur && cur.item) openLightbox(cur.item.src, cur.item.alt, cur.group.label, zoomBtn);
        return;
      }
    }
    const stopHead = e.target.closest('.stop-head');
    if (stopHead) {
      const li = stopHead.closest('.stop');
      setStopOpen(li, !li.classList.contains('is-open'));
      return;
    }
    const card = e.target.closest('.pcard');
    if (card) { openProject(card.dataset.id, card); return; }
    const opener = e.target.closest('[data-open-project]');
    if (opener) { e.preventDefault(); openProject(opener.dataset.openProject, opener); return; }
    if (e.target.closest('[data-close-modal]') && modal && modal.open) modal.close();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target.closest && e.target.closest('.jslide')) {
      const jslide = e.target.closest('.jslide');
      e.preventDefault();
      cycleJslide(jslide, e.key === 'ArrowLeft' ? -1 : 1);
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('pcard')) {
      e.preventDefault();
      openProject(e.target.dataset.id, e.target);
    }
  });

  /* Deep links: #stop-<id> opens a journey stop; #project-<id> opens a project pop-up */
  function handleHash() {
    const hash = location.hash.slice(1);
    if (hash.startsWith('stop-')) {
      openStop(hash.slice(5), true);
    } else if (hash.startsWith('project-') && hasProjects() && projectById(hash.slice(8))) {
      const card = document.getElementById(hash);
      if (card) setTimeout(() => openProject(hash.slice(8), card), reducedMotion ? 0 : 150);
    }
  }
  window.addEventListener('hashchange', handleHash);

  /* ---------- Start ---------- */
  /* ---------- SKILL MAP: eight disciplines per page ---------- */
  function paginateSkillTable() {
    const table = document.querySelector('.skill-table');
    if (!table || !table.tBodies.length) return;
    const tbody = table.tBodies[0];
    const rows = Array.from(tbody.rows);
    const PER_PAGE = 8;
    const pages = Math.ceil(rows.length / PER_PAGE);
    if (pages < 2) return;
    const wrap = table.closest('.table-wrap');
    if (!wrap) return;
    const pager = document.createElement('div');
    pager.className = 'table-pager';
    pager.setAttribute('aria-label', 'Skill map pages');
    pager.innerHTML = '<span class="pager-status" aria-live="polite"></span><span class="pager-buttons"></span>';
    const status = pager.querySelector('.pager-status');
    const buttonsBox = pager.querySelector('.pager-buttons');
    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'pager-btn';
    prev.textContent = 'Prev';
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'pager-btn';
    next.textContent = 'Next';
    const pageButtons = [];
    buttonsBox.appendChild(prev);
    for (let i = 0; i < pages; i += 1) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pager-btn';
      b.textContent = String(i + 1);
      b.setAttribute('aria-label', 'Page ' + (i + 1) + ' of ' + pages);
      pageButtons.push(b);
      buttonsBox.appendChild(b);
    }
    buttonsBox.appendChild(next);
    let current = 0;
    function show() {
      rows.forEach((row, i) => {
        row.hidden = i < current * PER_PAGE || i >= (current + 1) * PER_PAGE;
      });
      const from = current * PER_PAGE + 1;
      const to = Math.min((current + 1) * PER_PAGE, rows.length);
      status.textContent = 'Disciplines ' + from + '-' + to + ' of ' + rows.length;
      pageButtons.forEach((b, i) => b.setAttribute('aria-current', i === current ? 'true' : 'false'));
      prev.disabled = current === 0;
      next.disabled = current === pages - 1;
    }
    prev.addEventListener('click', () => { if (current > 0) { current -= 1; show(); } });
    next.addEventListener('click', () => { if (current < pages - 1) { current += 1; show(); } });
    pageButtons.forEach((b, i) => b.addEventListener('click', () => { current = i; show(); }));
    wrap.insertAdjacentElement('afterend', pager);
    show();
  }

  /* ---------- Photo framing (photo-crops.json) ----------
     photo-tuner.html writes { "images/path.jpg": { x, y, zoom, rotate } }.
     Keys are paths relative to the site root, so leading ../ and ./ are
     stripped before matching. Framing is applied again to anything rendered
     later (project cards, galleries, journey slides). */
  const normalisePhotoKey = (src) => String(src || '')
    .trim()
    .replace(/^(?:\.\.?\/)+/, '')
    .replace(/^\/+/, '');
  let photoCrops = {};

  function applyCrop(img) {
    if (!img || img.tagName !== 'IMG') return;
    const key = normalisePhotoKey(img.getAttribute('src'));
    const crop = key ? photoCrops[key] : null;
    if (!crop) {
      if (img.dataset.cropApplied) {
        img.style.transform = '';
        delete img.dataset.cropApplied;
      }
      return;
    }
    const x = Number(crop.x) || 0;
    const y = Number(crop.y) || 0;
    const zoom = Number(crop.zoom) || 1;
    const rotate = Number(crop.rotate) || 0;
    img.style.transform = `translate(${x}%, ${y}%) scale(${zoom}) rotate(${rotate}deg)`;
    img.dataset.cropApplied = '1';
  }

  function applyPhotoCrops(root = document) {
    if (root.tagName === 'IMG') { applyCrop(root); return; }
    if (!root.querySelectorAll) return;
    root.querySelectorAll('img').forEach(applyCrop);
  }

  function loadPhotoCrops() {
    const scriptEl = document.currentScript
      || Array.from(document.scripts).find((s) => /(?:^|\/)script\.js(?:\?|$)/.test(s.src));
    const base = scriptEl && scriptEl.src ? new URL('.', scriptEl.src) : new URL('./', location.href);
    fetch(new URL('photo-crops.json', base).href, { cache: 'no-cache' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data || typeof data !== 'object' || Array.isArray(data)) return;
        photoCrops = {};
        Object.keys(data).forEach((key) => {
          const value = data[key];
          if (value && typeof value === 'object') photoCrops[normalisePhotoKey(key)] = value;
        });
        applyPhotoCrops(document);
      })
      .catch(() => { /* a missing or invalid crops file never blocks the page */ });
  }

  function watchPhotoCrops() {
    if (!('MutationObserver' in window) || !document.body) return;
    let queued = false;
    const flush = () => { queued = false; applyPhotoCrops(document); };
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes') { applyCrop(mutation.target); return; }
        if (mutation.addedNodes && mutation.addedNodes.length) queued = true;
      });
      if (queued) requestAnimationFrame(flush);
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  }

  /* ---------- Download CV: open the PDF in a tab and download it ---------- */
  document.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a[href*="Margaret-Karacho-CV.pdf"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href) return;
    e.preventDefault();
    window.open(href, '_blank');
    const temp = document.createElement('a');
    temp.href = href;
    temp.download = 'Margaret-Karacho-CV.pdf';
    temp.style.display = 'none';
    document.body.appendChild(temp);
    temp.click();
    temp.remove();
  });

  function init() {
    renderProjects();
    renderJourney();
    renderNotes();
    loadPhotoCrops();
    watchPhotoCrops();
    linkifyMentions(document.body);
    paginateSkillTable();
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
    if (location.search.includes('edit')) document.body.classList.add('edit-mode'); // ?edit shows photo hints
    handleHash();
  }

  init();
})();
