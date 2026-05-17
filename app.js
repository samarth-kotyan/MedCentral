/* ============================================================
   MedCentral — app.js
   Dynamic UI from medicinesData, Modal controller,
   Performance-optimized particle cursor system.
   ============================================================ */

'use strict';

// ─────────────────────────────────────────────────────────────
// 1. PARTICLE ENGINE
// ─────────────────────────────────────────────────────────────
const ParticleEngine = (() => {
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');
  const pool   = [];                          // live particles
  const COLORS = [
    '#38bdf8','#7dd3fc','#22d3ee',
    '#67e8f9','#818cf8','#a5f3fc','#0ea5e9'
  ];

  // Keep canvas full-viewport
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize);

  // ── Star path helper ───────────────────────────────────────
  function traceStar(cx, cy, spikes, outerR, innerR) {
    let angle = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR);
      angle += step;
      ctx.lineTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
      angle += step;
    }
    ctx.lineTo(cx, cy - outerR);
    ctx.closePath();
  }

  // ── Particle class ─────────────────────────────────────────
  class Particle {
    constructor(x, y, burst = false) {
      const scatter = burst ? 14 : 8;
      this.x     = x + (Math.random() - 0.5) * scatter;
      this.y     = y + (Math.random() - 0.5) * scatter;
      this.size  = Math.random() * (burst ? 4.5 : 2.2) + (burst ? 2 : 0.7);
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];

      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * (burst ? 4.8 : 2) + (burst ? 1.5 : 0.4);
      this.vx      = Math.cos(angle) * speed;
      this.vy      = Math.sin(angle) * speed - (burst ? 3.2 : 0.9);
      this.alpha   = 1;
      this.decay   = Math.random() * 0.022 + (burst ? 0.02 : 0.013);
      this.gravity = 0.085;
      this.isStar  = Math.random() > 0.45;
      this.rot     = Math.random() * Math.PI * 2;
      this.rotSpd  = (Math.random() - 0.5) * 0.17;
    }

    update() {
      this.vx  *= 0.97;
      this.vy  += this.gravity;
      this.x   += this.vx;
      this.y   += this.vy;
      this.alpha -= this.decay;
      this.size  *= 0.982;
      this.rot   += this.rotSpd;
    }

    draw() {
      if (this.alpha <= 0 || this.size < 0.15) return;
      ctx.save();
      ctx.globalAlpha  = Math.max(0, this.alpha);
      ctx.shadowBlur   = 10;
      ctx.shadowColor  = this.color;
      ctx.fillStyle    = this.color;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);

      if (this.isStar) {
        traceStar(ctx, 0, 0, 4, this.size, this.size * 0.44);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    get alive() { return this.alpha > 0 && this.size > 0.15; }
  }

  // ── RAF animation loop ─────────────────────────────────────
  (function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = pool.length - 1; i >= 0; i--) {
      pool[i].update();
      pool[i].draw();
      if (!pool[i].alive) pool.splice(i, 1);
    }
    requestAnimationFrame(loop);
  })();

  // ── Public API ─────────────────────────────────────────────
  return {
    spawn(x, y, count = 4, burst = false) {
      for (let i = 0; i < count; i++) pool.push(new Particle(x, y, burst));
    }
  };
})();


// ─────────────────────────────────────────────────────────────
// 2. CUSTOM CURSOR
// ─────────────────────────────────────────────────────────────
const CursorController = (() => {
  const el = document.getElementById('customCursor');
  let isHovering = false;

  document.addEventListener('mousemove', e => {
    el.style.left = e.clientX + 'px';
    el.style.top  = e.clientY + 'px';
    // Spawn trail only while hovering a card (throttled by rAF naturally)
    if (isHovering) ParticleEngine.spawn(e.clientX, e.clientY, 2);
  });

  return {
    setHover(state) {
      isHovering = state;
      document.body.classList.toggle('card-hover', state);
    }
  };
})();


// ─────────────────────────────────────────────────────────────
// 3. FORM-FACTOR ICONS
//    Minimalist SVG icons keyed by medicine form type.
//    FORM_FACTOR maps each medicine ID → its physical form.
// ─────────────────────────────────────────────────────────────
const FORM_ICONS = {
  tablet: `<svg class="form-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="9" width="20" height="6" rx="3"/><line x1="12" y1="9" x2="12" y2="15"/></svg>`,
  capsule: `<svg class="form-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a5 5 0 0 0-5 5v6a5 5 0 0 0 10 0V9a5 5 0 0 0-5-5z"/><line x1="7" y1="12" x2="17" y2="12"/></svg>`,
  liquid: `<svg class="form-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2h4v3l2 3v11a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V8l2-3V2z"/><path d="M8 14h8"/></svg>`,
  cream: `<svg class="form-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h8l2 4H6L8 3z"/><rect x="6" y="7" width="12" height="13" rx="2"/><path d="M10 13h4"/></svg>`,
  effervescent: `<svg class="form-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="5" rx="2.5"/><circle cx="8" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="5" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="7" r="1" fill="currentColor" stroke="none"/></svg>`,
  softgel: `<svg class="form-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="5" ry="8"/><line x1="7" y1="12" x2="17" y2="12"/></svg>`,
  injection: `<svg class="form-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 9.5L9.5 14.5"/><path d="M12 7L17 12"/><path d="M18.5 5.5l-1.5 1.5"/><path d="M16 3l5 5"/><path d="M9.5 14.5L5 19l-3 3 3-3"/><path d="M3 21l3-3"/><path d="M7 12l5 5"/></svg>`,
  gene_therapy: `<svg class="form-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4c2.5 0 4.5 2 4.5 4.5S6.5 13 4 13"/><path d="M20 4c-2.5 0-4.5 2-4.5 4.5S17.5 13 20 13"/><path d="M4 20c2.5 0 4.5-2 4.5-4.5S6.5 11 4 11"/><path d="M20 20c-2.5 0-4.5-2-4.5-4.5S17.5 11 20 11"/><path d="M8.5 8.5L15.5 15.5"/><path d="M15.5 8.5L8.5 15.5"/></svg>`
};

/** Map each medicine ID to its physical form factor */
const FORM_FACTOR = {
  1:  'tablet',       // Paracetamol
  2:  'tablet',       // Ibuprofen
  3:  'tablet',       // Aspirin
  4:  'tablet',       // Cetirizine
  5:  'tablet',       // Loratadine
  6:  'capsule',      // Omeprazole
  7:  'tablet',       // Antacid Tablets
  8:  'liquid',       // Cough Syrup
  9:  'cream',        // Antiseptic Cream
  10: 'effervescent', // Vitamin C
  11: 'softgel',      // Vitamin D3
  12: 'softgel',      // Omega-3 Fish Oil
  13: 'tablet',       // Zinc Supplement
  14: 'tablet',       // Multivitamin
  15: 'tablet',       // Calcium + Vit D
  16: 'tablet'        // Vitamin B Complex
};

/** Return the SVG icon string for a medicine's form factor */
function getFormIcon(med) {
  let f = med.form || FORM_FACTOR[med.id] || 'tablet';
  return FORM_ICONS[f] || FORM_ICONS['tablet'];
}

function getFormClass(med) {
  return med.form || FORM_FACTOR[med.id] || 'tablet';
}


// ─────────────────────────────────────────────────────────────
// 4. CARD TEMPLATE ENGINE
//    Loops through medicinesData and generates DOM cards.
// ─────────────────────────────────────────────────────────────
const CardRenderer = (() => {

  /** Map category → display label */
  const BADGE_LABEL = { otc: 'OTC', vitamins: 'Supplement', prescription: 'Rx' };

  /**
   * Build the full card HTML from a medicine object.
   * @param {Object} med  - A single entry from medicinesData
   * @returns {string}    - Completed HTML string
   */
  function buildCardTemplate(med) {
    const formClass = getFormClass(med);
    // Beautiful SVG image/photo placeholder icon with custom design
    const imageIconSVG = `
      <svg class="med-pack-img-placeholder" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    `;
    return `
      <div class="card-img-wrap">
        <div class="fallback-icon" id="fallback-${med.id}">
          <div class="med-pack med-pack--${med.category}">
            <div class="med-pack-holo"></div>
            <div class="med-pack-header">
              <span class="med-pack-brand">MEDCENTRAL</span>
              <span class="med-pack-header-badge">${formClass}</span>
            </div>
            <div class="med-pack-body">
              <div class="med-pack-visual-wrap">
                ${imageIconSVG}
              </div>
              <div class="med-pack-name">${med.name}</div>
              <div class="med-pack-use">${med.primaryUse}</div>
            </div>
            <div class="med-pack-footer">
              <div class="med-pack-barcode"></div>
              <div class="med-pack-details">
                <div class="med-pack-icon">${getFormIcon(med)}</div>
                <span>FORMULA RX</span>
              </div>
            </div>
          </div>
        </div>
        <img
          src="${med.img}"
          alt="${med.name} — ${med.primaryUse}"
          loading="lazy"
          onerror="this.style.display='none'; document.getElementById('fallback-${med.id}')?.classList.add('visible')"
          onload="document.getElementById('fallback-${med.id}')?.classList.remove('visible')"
        />
        <div class="card-img-overlay"></div>
        <span class="card-badge badge-${med.category}">
          ${BADGE_LABEL[med.category] || 'OTC'}
        </span>
      </div>
      <div class="card-body">
        <div class="card-name">
          <span class="form-icon form-icon--${formClass}">${getFormIcon(med)}</span>
          <span class="card-name-text">${med.name}</span>
        </div>
        <div class="card-use">${med.primaryUse}</div>
        <div class="card-footer">
          <span class="card-generic">${med.genericName}</span>
          <span class="card-btn">
            Details
            <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/>
            </svg>
          </span>
        </div>
      </div>`;
  }

  /**
   * Attach all events to a single card element.
   * Sparkle trail → mouseenter/mousemove/mouseleave
   * Burst + modal open → click
   */
  function attachCardEvents(cardEl, med) {
    // ── Sparkle trail on hover ─────────────────────────────
    cardEl.addEventListener('mouseenter', () => CursorController.setHover(true));
    cardEl.addEventListener('mouseleave', () => CursorController.setHover(false));

    // ── Click: burst + open modal ──────────────────────────
    cardEl.addEventListener('click', e => {
      ParticleEngine.spawn(e.clientX, e.clientY, 24, true);
      ModalController.open(med);
    });
  }

  /** Public: render filtered cards into the grid container */
  function render(filtered, append = false) {
    const grid       = document.getElementById('medicineGrid');
    const noResults  = document.getElementById('noResults');
    const countEl    = document.getElementById('resultCount');

    if (!append) grid.innerHTML = '';

    if (!filtered.length && !append) {
      noResults.classList.remove('hidden');
      countEl.textContent = '';
      return;
    }

    noResults.classList.add('hidden');

    filtered.forEach((med, i) => {
      const card = document.createElement('div');
      card.className          = 'med-card';
      card.dataset.id         = med.id;       // unique ID on element
      card.style.animationDelay = append ? '0ms' : `${i * 55}ms`;
      card.innerHTML          = buildCardTemplate(med);
      attachCardEvents(card, med);
      grid.appendChild(card);
    });
  }

  function renderSkeletons(count = 20) {
    const grid = document.getElementById('medicineGrid');
    grid.innerHTML = '';
    document.getElementById('noResults').classList.add('hidden');
    for (let i = 0; i < count; i++) {
      const skel = document.createElement('div');
      skel.className = 'skeleton-card';
      grid.appendChild(skel);
    }
  }

  return { render, renderSkeletons };
})();


// ─────────────────────────────────────────────────────────────
// 4. MODAL CONTROLLER
//    Populates modal fields from a medicine object's data.
//    Warning section uses dark-mode red alert (#1a0505 bg).
// ─────────────────────────────────────────────────────────────
const ModalController = (() => {

  const modal   = document.getElementById('modal');
  const overlay = document.getElementById('modalOverlay');
  const box     = document.getElementById('modalContent');

  const FULL_BADGE = {
    otc:          'Over The Counter',
    vitamins:     'Vitamin / Supplement',
    prescription: 'Prescription Only'
  };

  /** Build the <li> list for uses */
  function buildUsesList(uses) {
    return uses.map(u => `<li>${u}</li>`).join('');
  }

  /** Build side-effect pills with severity class */
  function buildSideEffects(effects) {
    return effects.map(se =>
      `<span class="se-pill${se.severe ? ' severe' : ''}">${se.name}</span>`
    ).join('');
  }

  /** Open and animate the modal with bouncy entry */
  function open(med) {
    // ── Reset to collapsed state BEFORE showing ─────────────
    box.style.transition  = 'none';
    box.style.opacity     = '0';
    box.style.transform   = 'translateY(30px) scale(0.9)';
    overlay.style.opacity = '0';

    // ── Populate header ─────────────────────────────────────
    const img = document.getElementById('modalImg');
    img.src = med.img;
    img.alt = med.name;

    document.getElementById('modalBadge').textContent   = FULL_BADGE[med.category] || 'Over The Counter';

    // Form icon injected inline next to the modal medicine name
    const nameEl = document.getElementById('modalName');
    nameEl.innerHTML =
      `<span class="modal-form-icon form-icon--${getFormClass(med)}">${getFormIcon(med)}</span>` +
      `<span>${med.name}</span>`;

    document.getElementById('modalGeneric').textContent = med.genericName;

    // ── Warning — red alert styling ─────────────────────────
    const warningEl = document.querySelector('.modal-warning');
    warningEl.style.background = 'rgba(239, 68, 68, 0.09)';
    warningEl.style.border     = '1px solid rgba(239, 68, 68, 0.38)';
    document.getElementById('modalWarningText').textContent = med.warning;

    // ── Body fields ─────────────────────────────────────────
    document.getElementById('modalComposition').textContent = med.composition;
    document.getElementById('modalDosage').textContent      = med.dosage;
    document.getElementById('modalUses').innerHTML          = buildUsesList(med.uses);
    document.getElementById('modalSideEffects').innerHTML   = buildSideEffects(med.sideEffects);

    // ── Make visible, then on next frame apply transitions ──
    // Two rAF calls ensure the browser paints the reset state
    // before the transition kicks in (avoids FOUC).
    modal.classList.remove('hidden');
    box.scrollTop = 0;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // Overlay: simple fade-in 0.3s ease
        overlay.style.transition = 'opacity 0.3s ease';
        overlay.style.opacity    = '1';

        // Modal box: scale + float up with premium bounce easing 0.35s
        box.style.transition = 'opacity 0.3s ease, transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
        box.style.opacity    = '1';
        box.style.transform  = 'translateY(0) scale(1)';
      });
    });

    document.body.style.overflow = 'hidden';
  }

  /** Close — reverse: fade-out overlay + scale-down/sink modal */
  function close() {
    // Overlay fades out in 0.3s
    overlay.style.transition = 'opacity 0.3s ease';
    overlay.style.opacity    = '0';

    // Box sinks away: scale down + drop — mirror of entry
    box.style.transition = 'opacity 0.28s ease, transform 0.28s cubic-bezier(0.4, 0, 1, 1)';
    box.style.opacity    = '0';
    box.style.transform  = 'translateY(30px) scale(0.9)';

    // After animation completes, truly hide the modal
    setTimeout(() => {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }, 310);
  }

  // ── Wire close triggers ──────────────────────────────────
  document.getElementById('closeModal').addEventListener('click', close);
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  return { open, close };
})();


// ─────────────────────────────────────────────────────────────
// 5. SEARCH & FILTER CONTROLLER
// ─────────────────────────────────────────────────────────────
const FilterController = (() => {

  let activeCategory = 'all';
  let searchQuery    = '';
  let currentPage    = 1;
  let hasMore        = false;
  let isLoading      = false;
  let debounceTimer  = null;

  const btnLoadMore = document.getElementById('btnLoadMore');
  const loadMoreContainer = document.getElementById('loadMoreContainer');
  const resultCount = document.getElementById('resultCount');

  async function fetchAndRender(append = false) {
    if (isLoading) return;
    isLoading = true;

    if (!append) {
      CardRenderer.renderSkeletons(20);
      loadMoreContainer.classList.add('hidden');
    } else {
      btnLoadMore.disabled = true;
      btnLoadMore.textContent = 'Loading...';
    }

    try {
      const response = await MedAPI.search(searchQuery, activeCategory, currentPage, 20);
      
      CardRenderer.render(response.results, append);
      hasMore = response.hasMore;
      
      if (!append || currentPage === 1) {
        resultCount.textContent = `${response.total} medicine${response.total !== 1 ? 's' : ''} found`;
      }

      if (hasMore) {
        loadMoreContainer.classList.remove('hidden');
      } else {
        loadMoreContainer.classList.add('hidden');
      }
    } catch (error) {
      console.error("Error fetching medicines:", error);
    } finally {
      isLoading = false;
      btnLoadMore.disabled = false;
      btnLoadMore.textContent = 'Load More';
    }
  }

  function refresh() {
    currentPage = 1;
    fetchAndRender(false);
  }

  function loadMore() {
    if (hasMore && !isLoading) {
      currentPage++;
      fetchAndRender(true);
    }
  }

  /** Sync both desktop + mobile search boxes */
  function syncSearchBoxes(source, value) {
    document.querySelectorAll('#searchInput, #mobileSearch').forEach(el => {
      if (el !== source) el.value = value;
    });
  }

  function handleSearch(e) {
    searchQuery = e.target.value;
    syncSearchBoxes(e.target, searchQuery);
    
    // Debounce search
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      refresh();
    }, 300);
  }

  function handleFilter(categoryValue) {
    activeCategory = categoryValue;
    // Update active pill styling
    document.querySelectorAll('.filter-pill').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === categoryValue);
    });
    refresh();
  }

  // ── Bind filter pills (hero + nav) ───────────────────────
  document.querySelectorAll('.filter-pill, .nav-link').forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      if (f) handleFilter(f);
    });
  });

  // ── Bind search inputs ───────────────────────────────────
  document.getElementById('searchInput').addEventListener('input', handleSearch);
  document.getElementById('mobileSearch').addEventListener('input', handleSearch);

  // ── Bind Load More button ────────────────────────────────
  btnLoadMore.addEventListener('click', loadMore);

  // ── Navbar scroll shadow ─────────────────────────────────
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
  });

  // ── Public reset (called by "Clear Search" button) ───────
  function reset() {
    searchQuery    = '';
    activeCategory = 'all';
    document.querySelectorAll('#searchInput, #mobileSearch').forEach(el => el.value = '');
    handleFilter('all');
  }

  return { reset, refresh };
})();

// Expose reset for the inline HTML onclick
window.resetSearch = FilterController.reset;

// ─────────────────────────────────────────────────────────────
// 6. INIT — Kick off first render
// ─────────────────────────────────────────────────────────────
FilterController.refresh();
